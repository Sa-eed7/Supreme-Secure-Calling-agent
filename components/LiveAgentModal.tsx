import React, { useEffect, useRef, useState } from 'react';
import { X, Mic, MicOff, PhoneOff, Activity, Loader2 } from 'lucide-react';
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

interface LiveAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Audio helpers
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

function encode(bytes: Uint8Array) {
  let binary = '';
  const len = bytes.byteLength;
  for (let i = 0; i < len; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

function createBlob(data: Float32Array): { data: string; mimeType: string } {
  const l = data.length;
  const int16 = new Int16Array(l);
  for (let i = 0; i < l; i++) {
    int16[i] = data[i] * 32768;
  }
  return {
    data: encode(new Uint8Array(int16.buffer)),
    mimeType: 'audio/pcm;rate=16000',
  };
}

const LiveAgentModal: React.FC<LiveAgentModalProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<'connecting' | 'connected' | 'error' | 'closed'>('connecting');
  const [isMuted, setIsMuted] = useState(false);
  const [volumeLevel, setVolumeLevel] = useState(0);

  // Refs for audio context and session management
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  // Cleanup function
  const stopSession = () => {
    if (sessionRef.current) {
      // There is no explicit close() method on the session object returned by connect in the current SDK version
      // typically we just stop sending data and close audio contexts. 
      // However, if the SDK supports close, we call it.
      // Based on docs, we just handle the client side.
    }
    
    // Stop microphone stream
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }

    // Stop audio contexts
    if (inputAudioContextRef.current) {
      inputAudioContextRef.current.close();
      inputAudioContextRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }

    // Stop playing sources
    sourcesRef.current.forEach(source => {
      try { source.stop(); } catch (e) {}
    });
    sourcesRef.current.clear();
    
    setStatus('closed');
  };

  useEffect(() => {
    if (!isOpen) return;

    const startSession = async () => {
      setStatus('connecting');
      try {
        const apiKey = process.env.API_KEY;
        if (!apiKey) throw new Error("API Key missing");

        const ai = new GoogleGenAI({ apiKey });

        // Initialize Audio Contexts
        // Output (Speaker)
        const outputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        audioContextRef.current = outputAudioContext;
        const outputNode = outputAudioContext.createGain();
        outputNode.connect(outputAudioContext.destination);

        // Input (Mic)
        const inputAudioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
        inputAudioContextRef.current = inputAudioContext;

        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;

        // Connect to Gemini Live
        const sessionPromise = ai.live.connect({
          model: 'gemini-2.5-flash-native-audio-preview-09-2025',
          config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
              voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }, // Professional voice
            },
            systemInstruction: SYSTEM_INSTRUCTION + "\n\nIMPORTANT: You are speaking on a voice call. Keep responses concise, conversational, and encouraging. Avoid long lists.",
          },
          callbacks: {
            onopen: () => {
              console.log('Gemini Live Session Opened');
              setStatus('connected');

              // Setup Microphone Processing
              const source = inputAudioContext.createMediaStreamSource(stream);
              const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);
              scriptProcessorRef.current = scriptProcessor;

              scriptProcessor.onaudioprocess = (audioProcessingEvent) => {
                if (isMuted) return; // Don't send data if muted

                const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                
                // Simple volume meter logic
                let sum = 0;
                for(let i=0; i<inputData.length; i++) sum += inputData[i] * inputData[i];
                const rms = Math.sqrt(sum / inputData.length);
                setVolumeLevel(Math.min(rms * 5, 1)); // Scale for visualizer

                const pcmBlob = createBlob(inputData);
                
                sessionPromise.then((session) => {
                  session.sendRealtimeInput({ media: pcmBlob });
                });
              };

              source.connect(scriptProcessor);
              scriptProcessor.connect(inputAudioContext.destination);
            },
            onmessage: async (message: LiveServerMessage) => {
              // Handle Audio Output
              const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
              
              if (base64Audio) {
                const ctx = audioContextRef.current;
                if (!ctx) return;

                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);

                try {
                  const audioBuffer = await decodeAudioData(
                    decode(base64Audio),
                    ctx,
                    24000,
                    1
                  );

                  const source = ctx.createBufferSource();
                  source.buffer = audioBuffer;
                  source.connect(outputNode);
                  
                  source.addEventListener('ended', () => {
                    sourcesRef.current.delete(source);
                  });

                  source.start(nextStartTimeRef.current);
                  nextStartTimeRef.current += audioBuffer.duration;
                  sourcesRef.current.add(source);
                } catch (e) {
                  console.error("Error decoding audio", e);
                }
              }

              // Handle Interruption
              if (message.serverContent?.interrupted) {
                sourcesRef.current.forEach(source => source.stop());
                sourcesRef.current.clear();
                nextStartTimeRef.current = 0;
              }
            },
            onclose: () => {
              console.log('Session closed');
              stopSession();
            },
            onerror: (err) => {
              console.error('Session error', err);
              setStatus('error');
            }
          }
        });

        sessionRef.current = sessionPromise;

      } catch (err) {
        console.error("Failed to initialize live agent", err);
        setStatus('error');
      }
    };

    startSession();

    // Cleanup on unmount or close
    return () => {
      stopSession();
    };
  }, [isOpen]);

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleClose = () => {
    stopSession();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-3xl shadow-2xl overflow-hidden flex flex-col relative">
        
        {/* Header */}
        <div className="p-6 text-center border-b border-slate-800">
          <h3 className="text-xl font-bold text-white mb-1">Semper Secure Agent</h3>
          <p className="text-sm text-slate-400">
            {status === 'connecting' && 'Establishing secure connection...'}
            {status === 'connected' && 'Live Secure Line'}
            {status === 'error' && 'Connection interrupted'}
          </p>
        </div>

        {/* Visualizer Area */}
        <div className="h-64 flex items-center justify-center bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
          {status === 'connecting' && (
             <div className="flex flex-col items-center gap-4">
                <Loader2 className="w-12 h-12 text-amber-500 animate-spin" />
                <span className="text-amber-500 text-sm font-medium tracking-wider">CONNECTING</span>
             </div>
          )}
          
          {status === 'connected' && (
            <div className="relative flex items-center justify-center">
              {/* Pulsing Rings */}
              <div className={`absolute w-32 h-32 rounded-full border-2 border-amber-500/30 transition-all duration-100 ${volumeLevel > 0.1 ? 'scale-150 opacity-50' : 'scale-100 opacity-20'}`}></div>
              <div className={`absolute w-24 h-24 rounded-full border-2 border-amber-500/50 transition-all duration-100 ${volumeLevel > 0.2 ? 'scale-125 opacity-70' : 'scale-100 opacity-30'}`}></div>
              
              {/* Central Icon */}
              <div className="w-16 h-16 bg-amber-600 rounded-full flex items-center justify-center shadow-lg shadow-amber-600/20 z-10">
                <Activity className="w-8 h-8 text-white" />
              </div>
            </div>
          )}

          {status === 'error' && (
            <div className="text-red-400 flex flex-col items-center gap-2">
              <PhoneOff className="w-12 h-12" />
              <span>Connection Failed</span>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="p-6 bg-slate-800 flex items-center justify-center gap-6">
          <button 
            onClick={toggleMute}
            className={`p-4 rounded-full transition-all ${isMuted ? 'bg-red-500/20 text-red-500 hover:bg-red-500/30' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'}`}
            disabled={status !== 'connected'}
          >
            {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
          </button>
          
          <button 
            onClick={handleClose}
            className="p-4 bg-red-600 hover:bg-red-700 text-white rounded-full shadow-lg hover:shadow-red-600/30 transition-all transform hover:scale-105"
          >
            <PhoneOff className="w-6 h-6" />
          </button>
        </div>

        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default LiveAgentModal;
