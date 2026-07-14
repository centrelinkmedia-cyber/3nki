import { 
  Music, Film, PenTool, Megaphone, Terminal, Cpu
} from 'lucide-react';
import { motion } from 'framer-motion';

const services = [
  {
    category: 'Music',
    icon: Music,
    items: ['Producers', 'Mixing', 'Mastering', 'Songwriters', 'Vocalists', 'Session Musicians', 'Sample Packs']
  },
  {
    category: 'Film & Media',
    icon: Film,
    items: ['Voice Actors', 'Script Writers', 'Screenwriters', 'Editors', 'Directors', 'Sound Design', 'Foley']
  },
  {
    category: 'Design',
    icon: PenTool,
    items: ['Graphic Design', 'Logos', 'UI/UX', 'Branding', 'Illustration', 'Animation', '3D Artists']
  },
  {
    category: 'Marketing',
    icon: Megaphone,
    items: ['Social Media', 'PR', 'Advertising', 'Email Marketing', 'Copywriting', 'Community Managers']
  },
  {
    category: 'Development',
    icon: Terminal,
    items: ['Website Development', 'Mobile Apps', 'AI Automation', 'Game Development', 'Discord Setup', 'Backend Engineers']
  }
];

const ServicesView = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-12 pb-24">
      {/* Header */}
      <div className="max-w-3xl">
        <h2 className="text-4xl font-extrabold tracking-tighter text-white mb-4 uppercase">Creative Services</h2>
        <p className="text-enki-text-dim text-lg">Browse world-class talent across every creative vertical. Hire individual specialists or complete agencies.</p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((group, i) => (
          <motion.section 
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-8 rounded-[2rem] bg-enki-surface border border-enki-border hover:border-enki-blue/30 transition-all group"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-enki-blue/10 flex items-center justify-center text-enki-blue group-hover:bg-enki-blue group-hover:text-white transition-all">
                <group.icon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight">{group.category}</h3>
            </div>
            
            <div className="space-y-2">
              {group.items.map(item => (
                <div key={item} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-all cursor-pointer border border-transparent hover:border-enki-border">
                  <span className="text-sm font-medium text-enki-text-dim group-hover:text-white transition-colors">{item}</span>
                  <div className="w-2 h-2 rounded-full bg-enki-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              ))}
            </div>
          </motion.section>
        ))}
      </div>

      {/* Featured Agency Section */}
      <section className="p-12 rounded-[2.5rem] bg-enki-blue overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-black/10 skew-x-12 translate-x-32" />
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 space-y-4">
            <span className="px-3 py-1 rounded-full bg-white/20 border border-white/30 text-[10px] font-bold text-white tracking-widest uppercase">ENKI Verified</span>
            <h3 className="text-4xl font-extrabold tracking-tighter text-white uppercase">Build your team with Verified Agencies</h3>
            <p className="text-white/80 text-lg">Scale your project faster by hiring specialized agencies vetted for quality, reliability, and technical excellence.</p>
            <button className="bg-white text-enki-blue px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white/90 transition-all mt-4">Browse Agencies</button>
          </div>
          <div className="w-full md:w-1/3 aspect-video bg-enki-dark/20 rounded-3xl border border-white/20 backdrop-blur-xl flex items-center justify-center">
            <Cpu className="w-20 h-20 text-white opacity-20" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServicesView;
