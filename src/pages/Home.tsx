import { motion } from 'motion/react';
import { ArrowRight, Star, Shield, Zap } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { freelancers } from '../data';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <PageWrapper>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-10 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center py-20">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-bold uppercase tracking-[0.2em] mb-8"
            >
              Elite Creative Network
            </motion.div>
            <h1 className="text-7xl md:text-8xl font-serif-italic leading-[0.9] text-[#1A1A1A] mb-10">
              Curated Talent for <br/>Bold Visions.
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-12 max-w-sm font-medium">
              Connect with the world's most talented independent creators in design, development, and digital arts.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/explore" className="px-10 py-5 bg-accent text-white rounded-xl font-bold hover:bg-slate-900 transition-all flex items-center gap-3">
                Browse Services
              </Link>
              <Link to="/portfolio" className="px-10 py-5 bg-transparent border border-slate-200 text-slate-900 rounded-xl font-bold hover:border-accent transition-all">
                View Showcase
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="aspect-[3/4] bg-slate-100 rounded-[2.5rem] overflow-hidden shadow-sm"
              >
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&q=80" className="w-full h-full object-cover grayscale" alt="Talent" />
              </motion.div>
              <div className="space-y-6 pt-12">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="aspect-square bg-slate-200 rounded-[2.5rem] overflow-hidden shadow-sm"
                >
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80" className="w-full h-full object-cover grayscale" alt="Talent" />
                </motion.div>
                <div className="bg-slate-100 p-8 rounded-[2rem] space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest font-bold opacity-50">Trending</span>
                    <span className="w-2 h-2 rounded-full bg-accent"></span>
                  </div>
                  <div className="flex flex-wrap gap-2 text-[8px] font-bold uppercase tracking-widest">
                    <span className="px-3 py-1 bg-white rounded-full">UI/UX</span>
                    <span className="px-3 py-1 bg-white rounded-full">Web Dev</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Freelancers */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="flex justify-between items-center mb-20 border-b border-slate-100 pb-10">
            <div>
              <h2 className="text-4xl font-serif-italic text-[#1A1A1A]">Elite Artisans</h2>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-2">Vetted Storytellers & Creators</p>
            </div>
            <Link to="/explore" className="text-accent font-bold uppercase tracking-tighter text-sm hover:underline">View All Platform Artisans</Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {freelancers.slice(0, 3).map((f) => (
              <Link to={`/profile/${f.id}`} key={f.id} className="group">
                <div className="bg-white p-4 rounded-[2.5rem] border border-slate-100 hover:shadow-xl transition-all duration-500 flex flex-col gap-6">
                  <div className="h-64 bg-slate-100 rounded-[2rem] relative overflow-hidden">
                    <img src={f.avatar} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={f.name} />
                    <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/90 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      {f.role}
                    </div>
                  </div>
                  <div className="px-2 pb-2 flex justify-between items-end">
                    <div>
                      <h3 className="font-bold text-xl mb-1">{f.name}</h3>
                      <p className="text-[10px] text-accent font-bold uppercase tracking-widest">★ {f.rating} ({f.reviewsCount} Reviews)</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">From</p>
                      <p className="text-lg font-bold">${f.startingPrice}/hr</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
