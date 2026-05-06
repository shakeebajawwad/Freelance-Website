import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Instagram, Twitter, Linkedin } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

export default function Contact() {
  return (
    <PageWrapper>
      <div className="py-32 bg-[#F8F7F4] min-h-screen">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            
            {/* Info */}
            <div>
              <h1 className="text-7xl font-serif-italic mb-12 text-[#1A1A1A] leading-[1]">
                Let's Build <br /> <span className="text-accent underline decoration-accent/10">Something Bold</span> Together.
              </h1>
              <p className="text-xl text-slate-500 mb-16 max-w-sm font-medium leading-relaxed italic">
                "Our team curation specialists are ready to help you assemble the perfect artisan collective for your visionary project."
              </p>

              <div className="space-y-12">
                <div className="flex gap-8 items-start">
                  <div className="w-14 h-14 bg-white rounded-[1.5rem] flex items-center justify-center text-accent shadow-sm">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-2">Electronic Mail</p>
                    <p className="text-lg font-bold">studio@lumina.art</p>
                  </div>
                </div>

                <div className="flex gap-8 items-start">
                  <div className="w-14 h-14 bg-white rounded-[1.5rem] flex items-center justify-center text-accent shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-2">Physical Studio</p>
                    <p className="text-lg font-bold">San Francisco • Barcelona • Tokyo</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="relative">
              <div className="bg-white p-16 rounded-[3rem] shadow-sm border border-slate-100">
                <h2 className="text-3xl font-display font-bold mb-10">Send a Query</h2>
                <form className="space-y-8">
                  <div className="space-y-3">
                     <label className="text-[10px] font-bold text-slate-300 uppercase tracking-widest ml-1">Your Full Identity</label>
                     <input type="text" className="w-full p-5 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:border-accent transition-all font-medium placeholder:text-slate-300" placeholder="Julianne Aris" />
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] font-bold text-slate-300 uppercase tracking-widest ml-1">Email Address</label>
                     <input type="email" className="w-full p-5 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:border-accent transition-all font-medium placeholder:text-slate-300" placeholder="julianne@brand.co" />
                  </div>
                  <div className="space-y-3">
                     <label className="text-[10px] font-bold text-slate-300 uppercase tracking-widest ml-1">The Vision</label>
                     <textarea rows={5} className="w-full p-5 bg-slate-50 rounded-2xl border border-slate-100 outline-none focus:border-accent transition-all font-medium placeholder:text-slate-300" placeholder="Tell us about your bold vision..." />
                  </div>
                  <button className="w-full py-6 bg-slate-900 text-white rounded-[2rem] font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-accent transition-all shadow-xl shadow-slate-200">
                    Dispatch Inquiry
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
