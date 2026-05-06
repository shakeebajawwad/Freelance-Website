import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, Star, MapPin } from 'lucide-react';
import PageWrapper from '../components/PageWrapper';
import { freelancers } from '../data';
import { Link } from 'react-router-dom';

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Design', 'Development', 'Video Editing', 'Writing', '3D Animation'];

  const filteredFreelancers = freelancers.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          f.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          f.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || f.role.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  return (
    <PageWrapper>
      <div className="bg-slate-50 min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="mb-16">
            <h1 className="text-5xl font-serif-italic text-[#1A1A1A] mb-4">Elite Artisan Network</h1>
            <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-[10px]">Filtering for the Bold & Visionary</p>
          </div>

          {/* Search & Filters */}
          <div className="flex flex-col md:flex-row gap-8 mb-20 items-end">
            <div className="relative flex-grow w-full">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search by skill or name..."
                className="w-full pl-16 pr-6 py-6 rounded-[2rem] bg-white border border-slate-100 outline-none focus:border-accent transition-all shadow-sm font-medium placeholder:text-slate-300"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar whitespace-nowrap w-full md:w-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-8 py-4 rounded-xl font-bold text-[10px] uppercase tracking-widest transition-all ${
                    selectedCategory === cat 
                      ? 'bg-accent text-white' 
                      : 'bg-white text-slate-400 border border-slate-100 hover:border-accent/50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Freelancers Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredFreelancers.map((f, i) => (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={`/profile/${f.id}`} className="block group">
                  <div className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 p-6 hover:shadow-2xl transition-all duration-500">
                    <div className="h-48 bg-slate-100 rounded-[2rem] relative overflow-hidden mb-6">
                      <img src={f.avatar} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt={f.name} />
                      <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/90 rounded-full text-[10px] font-bold uppercase tracking-widest">{f.role}</div>
                    </div>
                    
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-bold text-xl">{f.name}</h3>
                      <div className="text-[10px] text-amber-600 font-bold uppercase tracking-widest">★ {f.rating}</div>
                    </div>

                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-widest leading-relaxed mb-6 line-clamp-2">
                      {f.bio}
                    </p>

                    <div className="flex justify-between items-center pt-6 border-t border-slate-50">
                      <div>
                        <p className="text-[10px] font-bold text-slate-200 uppercase tracking-widest">Starting Price</p>
                        <p className="text-lg font-bold">${f.startingPrice}/hr</p>
                      </div>
                      <button className="px-6 py-2.5 bg-slate-100 group-hover:bg-accent group-hover:text-white rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all">
                        View Profile
                      </button>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredFreelancers.length === 0 && (
            <div className="text-center py-24">
              <h2 className="text-3xl font-serif-italic">No Artisans Found.</h2>
              <p className="text-slate-400 uppercase tracking-widest text-[10px] mt-4 font-bold transition-all">Try adjusting your filters or search keywords.</p>
            </div>
          )}
        </div>
      </div>
    </PageWrapper>
  );
}
