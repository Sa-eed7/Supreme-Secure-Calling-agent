import React, { useState } from 'react';
import { Menu, Phone, Mail, MapPin } from 'lucide-react';
import Hero from './components/Hero';
import Services from './components/Services';
import ChatWidget from './components/ChatWidget';
import LiveAgentModal from './components/LiveAgentModal';
import { COMPANY_NAME, EMAIL_ADDRESS, PHONE_NUMBER } from './constants';

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLiveAgentOpen, setIsLiveAgentOpen] = useState(false);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-900 rounded-md flex items-center justify-center text-amber-500 font-bold text-xl border border-amber-500">
                  SS
                </div>
                <span className="font-bold text-xl tracking-tight text-slate-900 uppercase">
                  {COMPANY_NAME}
                </span>
              </div>
            </div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#" className="text-slate-600 hover:text-amber-600 font-medium transition-colors">Home</a>
              <a href="#services" className="text-slate-600 hover:text-amber-600 font-medium transition-colors">Services</a>
              <a href="#about" className="text-slate-600 hover:text-amber-600 font-medium transition-colors">About</a>
              <button 
                onClick={scrollToContact}
                className="bg-slate-900 text-white px-5 py-2.5 rounded-lg hover:bg-amber-600 transition-colors font-medium text-sm"
              >
                Contact Us
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-md text-slate-600 hover:bg-slate-100 transition-colors"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 shadow-lg">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a href="#" className="block px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-amber-600 rounded-md">Home</a>
              <a href="#services" className="block px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-amber-600 rounded-md">Services</a>
              <a href="#about" className="block px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-amber-600 rounded-md">About</a>
              <button 
                onClick={() => { scrollToContact(); setMobileMenuOpen(false); }}
                className="w-full mt-4 bg-slate-900 text-white px-5 py-3 rounded-lg font-medium text-sm"
              >
                Contact Us
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <Hero 
          onContactClick={scrollToContact} 
          onLiveAgentClick={() => setIsLiveAgentOpen(true)}
        />
        <Services />

        {/* About / Trust Section */}
        <section id="about" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              <div className="mb-10 lg:mb-0">
                <img 
                  src="https://picsum.photos/id/1015/800/600" 
                  alt="Security team meeting" 
                  className="rounded-xl shadow-2xl ring-1 ring-slate-900/10 grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <div>
                <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl mb-6">
                  Experience You Can Trust
                </h2>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Semper Secure brings the discipline and integrity of the U.S. Marine Corps to the private security sector. Our team is largely composed of veterans and retired law enforcement officers who understand what it means to protect and serve.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="border-l-4 border-amber-500 pl-4">
                    <h4 className="font-bold text-slate-900">Proven Leadership</h4>
                    <p className="text-sm text-slate-600 mt-1">Founded by a USMC Officer.</p>
                  </div>
                  <div className="border-l-4 border-amber-500 pl-4">
                    <h4 className="font-bold text-slate-900">Rigorous Training</h4>
                    <p className="text-sm text-slate-600 mt-1">Constant skill development.</p>
                  </div>
                  <div className="border-l-4 border-amber-500 pl-4">
                    <h4 className="font-bold text-slate-900">Local Expertise</h4>
                    <p className="text-sm text-slate-600 mt-1">Deep roots in New Jersey.</p>
                  </div>
                  <div className="border-l-4 border-amber-500 pl-4">
                    <h4 className="font-bold text-slate-900">Adaptable Tactics</h4>
                    <p className="text-sm text-slate-600 mt-1">Custom plans for every client.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA Section */}
        <section id="contact" className="bg-slate-900 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">
              Secure Your Assets Today
            </h2>
            <p className="text-slate-300 max-w-2xl mx-auto mb-10 text-lg">
              Ready to discuss your security needs? Contact us for a consultation or use our virtual assistant to get started immediately.
            </p>
            
            <div className="flex flex-col md:flex-row justify-center gap-8 mb-12">
              <div className="bg-slate-800 p-6 rounded-lg flex flex-col items-center min-w-[200px]">
                <Phone className="w-8 h-8 text-amber-500 mb-3" />
                <span className="text-white font-medium">{PHONE_NUMBER}</span>
                <span className="text-xs text-slate-400 mt-1">Call for immediate assistance</span>
              </div>
              <div className="bg-slate-800 p-6 rounded-lg flex flex-col items-center min-w-[200px]">
                <Mail className="w-8 h-8 text-amber-500 mb-3" />
                <span className="text-white font-medium">{EMAIL_ADDRESS}</span>
                <span className="text-xs text-slate-400 mt-1">Email for general inquiries</span>
              </div>
              <div className="bg-slate-800 p-6 rounded-lg flex flex-col items-center min-w-[200px]">
                <MapPin className="w-8 h-8 text-amber-500 mb-3" />
                <span className="text-white font-medium">New Jersey</span>
                <span className="text-xs text-slate-400 mt-1">Serving the Tri-State Area</span>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-8 max-w-2xl mx-auto border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4">Send us a message</h3>
              <form className="space-y-4 text-left" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-amber-500" />
                  <input type="text" placeholder="Last Name" className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-amber-500" />
                </div>
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-amber-500" />
                <textarea rows={4} placeholder="How can we help you?" className="w-full px-4 py-3 bg-slate-900 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-amber-500"></textarea>
                <button className="w-full py-4 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg transition-colors">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
               <div className="w-8 h-8 bg-slate-800 rounded flex items-center justify-center text-amber-500 font-bold text-sm border border-amber-500/50">
                  SS
                </div>
              <span className="text-slate-300 font-semibold">{COMPANY_NAME}</span>
            </div>
            <div className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} {COMPANY_NAME}, LLC. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Chat Widget Overlay */}
      <ChatWidget />
      
      {/* Live Agent Modal */}
      <LiveAgentModal 
        isOpen={isLiveAgentOpen} 
        onClose={() => setIsLiveAgentOpen(false)} 
      />
    </div>
  );
};

export default App;
