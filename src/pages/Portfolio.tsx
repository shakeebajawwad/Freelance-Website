import { motion } from 'motion/react';
import PageWrapper from '../components/PageWrapper';
import { freelancers } from '../data';
import { Eye, ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const allPortfolioItems = freelancers.flatMap(f => f.portfolio.map(p => ({ ...p, freelancerName: f.name, freelancerId: f.id })));

  return (
    <PageWrapper>
      <div className="py-20 bg-slate-50 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="mb-20 text-center max-w-2xl mx-auto">
            <h1 className="text-6xl font-serif-italic mb-6 tracking-tighter">Curation of Excellence</h1>
            <p className="text-slate-400 font-bold uppercase tracking-[0.3em] text-[10px]">Handcrafted for the Bold & Visionary</p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-10 space-y-10">
            {allPortfolioItems.map((item, i) => (
              <motion.div
                key={item.id + i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="relative group break-inside-avoid"
              >
                <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-4 border border-slate-100 shadow-sm cursor-pointer">
                  <div className="rounded-[2rem] overflow-hidden bg-slate-100 h-64 md:h-80 relative group">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-slate-900/20 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center">
                       <div className="w-12 h-12 rounded-full glass flex items-center justify-center text-slate-900">
                          <Eye size={20} />
                       </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex justify-between items-center px-2">
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{item.category}</p>
                      <h3 className="font-bold text-lg">{item.title}</h3>
                    </div>
                    <div className="text-right">
                      <p className="text-[8px] font-bold text-slate-300 uppercase tracking-widest mb-1">Creator</p>
                      <p className="text-[10px] font-bold text-slate-900 uppercase tracking-widest">{item.freelancerName}.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
