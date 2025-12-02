export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: 'Shield' | 'Users' | 'Eye' | 'MapPin' | 'Lock' | 'AlertTriangle';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum Section {
  HOME = 'home',
  SERVICES = 'services',
  ABOUT = 'about',
  CONTACT = 'contact'
}