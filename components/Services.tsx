import React from 'react';
import { Shield, Users, Eye, MapPin, Lock, AlertTriangle } from 'lucide-react';
import { ServiceItem } from '../types';
import { SERVICES } from '../constants';

const iconMap = {
  Shield,
  Users,
  Eye,
  MapPin,
  Lock,
  AlertTriangle
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-amber-600 font-semibold tracking-wide uppercase">Our Capabilities</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Professional Security Solutions
          </p>
          <p className="mt-4 max-w-2xl text-xl text-slate-500 mx-auto">
            From large-scale events to discreet executive protection, our team brings military precision to every assignment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const IconComponent = iconMap[service.iconName];
            return (
              <div key={service.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 hover:shadow-md transition-shadow group">
                <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors duration-300">
                  <IconComponent className="w-6 h-6 text-slate-700 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;