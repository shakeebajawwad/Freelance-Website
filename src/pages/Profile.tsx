import { useParams, Navigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import PageWrapper from '../components/PageWrapper';
import { freelancers } from '../data';
import { Star, MapPin, Mail, MessageSquare, ExternalLink, Globe } from 'lucide-react';

export default function Profile() {
  const { id } = useParams();
  const f = freelancers.find(freelancer => freelancer.id === id);

  if (!f) return <Navigate to="/explore" />;

  return (
    <PageWrapper>
      <div className="bg-[#F8F7F4] min-h-screen">
        {/* Banner */}
        <div className="h-64 md:h-80 bg-slate-100 overflow-hidden relative">
          <img 
            src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=2000&q=80" 
            className="w-full h-full object-cover opacity-30 grayscale" 
            alt="Banner"
          />
          <div className="absolute inset-0 bg-linear-to-b from-transparent to-[#F8F7F4]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-10 -mt-32 relative z-10 pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Left Sidebar: Profile Info */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm sticky top-24">
                <div className="text-center mb-10">
                  <div className="w-40 h-40 rounded-[2rem] mx-auto mb-8 ring-8 ring-slate-50 shadow-sm overflow-hidden">
                    <img src={f.avatar} className="w-full h-full object-cover grayscale" alt={f.name} />
                  </div>
                  <h1 className="text-3xl font-bold mb-2">{f.name}</h1>
                  <p className="text-accent font-bold uppercase tracking-widest text-[10px]">{f.role}</p>
                </div>

                <div className="space-y-10">
                  <div>
                    <h3 className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-4">Artisan Bio</h3>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium italic">"{f.bio}"</p>
                  </div>

                  <div className="flex flex-col gap-4">
                    <button className="w-full py-5 bg-accent text-white rounded-2xl font-bold hover:bg-slate-900 transition-all text-xs uppercase tracking-widest">
                      Request Services
                    </button>
                    <button className="w-full py-5 bg-slate-50 text-slate-900 rounded-2xl font-bold hover:bg-slate-100 transition-all text-xs uppercase tracking-widest">
                       Contact Artisan
                    </button>
                  </div>

                  <div className="pt-8 border-t border-slate-50 space-y-6">
                    <div className="flex items-center justify-between text-[10px] font-bold tracking-widest uppercase">
                      <span className="text-slate-300">Studio Location</span>
                      <span className="text-slate-900">{f.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Tab Content */}
            <div className="lg:col-span-2 space-y-20">
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: 'Exhibitions', value: '428+' },
                  { label: 'Client Trust', value: '85%' },
                  { label: 'Punctuality', value: '100%' },
                  { label: 'Network', value: '2022' },
                ].map(stat => (
                  <div key={stat.label} className="bg-white p-8 rounded-[2rem] border border-slate-100 text-center">
                    <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Portfolio Grid */}
              <div>
                <h2 className="text-4xl font-serif-italic text-[#1A1A1A] mb-10">Portfolio Showcase</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {f.portfolio.map(item => (
                    <div key={item.id} className="group rounded-[2.5rem] bg-white p-4 border border-slate-100 cursor-pointer shadow-sm">
                      <div className="rounded-[2rem] overflow-hidden aspect-video relative bg-slate-50">
                        <img src={item.image} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={item.title} />
                      </div>
                      <div className="mt-6 px-2">
                         <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-1">{item.category}</p>
                         <h3 className="font-bold text-lg">{item.title}</h3>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Services Offered */}
              <div>
                <h2 className="text-4xl font-serif-italic text-[#1A1A1A] mb-10">Artisan Services</h2>
                <div className="space-y-6">
                  {f.services.map(service => (
                    <div key={service.id} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-10 hover:border-accent transition-colors group">
                      <div className="flex-grow">
                        <div className="flex items-center gap-4 mb-4">
                           <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-bold rounded-full uppercase tracking-widest">{service.category}</span>
                        </div>
                        <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                        <p className="text-slate-500 text-sm italic">"{service.description}"</p>
                      </div>
                      <div className="text-center md:text-right min-w-[180px]">
                        <p className="text-3xl font-bold text-slate-900">${service.price}</p>
                        <button className="mt-6 w-full py-4 bg-slate-900 group-hover:bg-accent text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest transition-all">
                          Select Service
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
