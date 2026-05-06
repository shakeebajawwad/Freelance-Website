import { Linkedin, Twitter, Instagram, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white text-slate-400 py-12 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">
          <div>© {new Date().getFullYear()} Lumina. Elite Network</div>
          <div className="flex gap-10">
            <a href="#" className="hover:text-accent transition-colors">Privacy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms</a>
            <a href="#" className="hover:text-accent transition-colors">Instagram</a>
            <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
          </div>
          <div className="hidden lg:block">Handcrafted for Visionaries</div>
        </div>
      </div>
    </footer>
  );
}
