import { useState } from 'react';
import { motion } from 'motion/react';
import { Rocket, Sparkles, CheckCircle, ChevronRight, Upload } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';

export default function Join() {
  const [step, setStep] = useState(1);

  const steps = [
    { title: 'Information', icon: <Sparkles size={20} /> },
    { title: 'Expertise', icon: <Rocket size={20} /> },
    { title: 'Verification', icon: <CheckCircle size={20} /> },
  ];

  return (
    <PageWrapper>
      <div className="min-h-screen bg-[#F8F7F4] flex items-center justify-center py-32">
        <div className="max-w-4xl w-full px-4">
          <div className="text-center mb-16">
             <h1 className="text-5xl font-serif-italic mb-4 text-[#1A1A1A]">Join the Guild</h1>
             <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">Your Journey to Elite Curation Begins Here</p>
          </div>

          <div className="bg-white rounded-[3rem] shadow-sm border border-slate-100 overflow-hidden flex flex-col md:flex-row">
            {/* Sidebar */}
            <div className="md:w-80 bg-slate-900 p-16 text-white">
              <div className="space-y-16">
                {steps.map((s, i) => (
                  <div key={s.title} className="flex gap-6 items-center">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold transition-all ${step === i + 1 ? 'bg-accent' : 'bg-white/10 text-white/40'}`}>
                      {step > i + 1 ? <CheckCircle size={22} /> : s.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Step 0{i + 1}</p>
                      <p className={`font-bold text-xs uppercase tracking-widest ${step === i + 1 ? 'text-white' : 'text-white/20'}`}>{s.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="flex-grow p-16 bg-white">
              <div className="max-w-md mx-auto">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-10"
                >
                  {step === 1 && (
                    <>
                      <div>
                        <h2 className="text-3xl font-display font-bold mb-4">Artisan Profile</h2>
                        <p className="text-slate-400 text-sm mb-10 font-medium">Introduce your craft to the Lumina curation team.</p>
                        
                        <div className="space-y-4">
                          <input type="text" placeholder="Full Professional Name" className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-accent transition-all font-medium placeholder:text-slate-300" />
                          <input type="email" placeholder="Professional Email Address" className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-accent transition-all font-medium placeholder:text-slate-300" />
                          <div className="flex gap-4 items-center p-8 border-2 border-dashed border-slate-100 rounded-[2rem] group cursor-pointer hover:border-accent/30 transition-all bg-slate-50/50">
                            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-slate-300 group-hover:text-accent transition-all shadow-sm">
                              <Upload size={24} />
                            </div>
                            <div>
                               <p className="text-xs font-bold uppercase tracking-widest">Self Portrait</p>
                               <p className="text-[10px] text-slate-300 uppercase tracking-widest font-bold">Max 5MB • JPG/PNG</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {step === 2 && (
                    <>
                      <div>
                        <h2 className="text-3xl font-display font-bold mb-4">Core Expertise</h2>
                        <p className="text-slate-400 text-sm mb-10 font-medium">Define your primary creative discipline.</p>
                        
                        <div className="space-y-4">
                          <select className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-accent transition-all font-bold text-xs uppercase tracking-widest">
                            <option>Select Primary Guild</option>
                            <option>Visual Arts & Design</option>
                            <option>Engineering & Systems</option>
                            <option>Motion & Animation</option>
                          </select>
                          <textarea placeholder="Describe your creative philosophy (150+ chars)..." rows={5} className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-100 outline-none focus:border-accent transition-all font-medium placeholder:text-slate-300" />
                        </div>
                      </div>
                    </>
                  )}

                  {step === 3 && (
                    <div className="text-center py-10">
                       <div className="w-32 h-32 bg-accent/5 text-accent rounded-full flex items-center justify-center mx-auto mb-8">
                         <Sparkles size={64} className="animate-pulse" />
                       </div>
                       <h2 className="text-4xl font-serif-italic mb-6">Review Pending.</h2>
                       <p className="text-slate-400 text-sm mb-10 max-w-xs mx-auto italic">"Our curation team reviews every application to ensure only the top 1% of global talent matures into the Lumina network."</p>
                       <button className="w-full py-5 bg-accent text-white rounded-[2rem] font-bold uppercase tracking-widest text-xs hover:bg-slate-900 transition-all shadow-xl shadow-accent/10">
                         Submit My Craft
                       </button>
                    </div>
                  )}

                  {step < 3 && (
                    <div className="flex justify-between items-center pt-10 border-t border-slate-50">
                      <button 
                        onClick={() => setStep(s => Math.max(1, s - 1))}
                        className={`text-slate-300 text-[10px] font-bold uppercase tracking-widest hover:text-slate-900 transition-colors ${step === 1 ? 'invisible' : ''}`}
                      >
                        Previous Step
                      </button>
                      <button 
                        onClick={() => setStep(s => s + 1)}
                        className="px-10 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-all flex items-center gap-2"
                      >
                        Next Step <ChevronRight size={14} />
                      </button>
                    </div>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
