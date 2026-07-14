import { ArrowRight, Zap, Trophy, Users, Star, Music, Film, Monitor } from 'lucide-react';
import { motion } from 'framer-motion';

const HomeView = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-16 pb-24">
      {/* Hero Section */}
      <section className="relative rounded-[2rem] overflow-hidden bg-enki-surface border border-enki-border p-12 md:p-20">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <div className="absolute top-[-20%] right-[-10%] w-[80%] h-[80%] enki-gradient rounded-full blur-[120px]" />
        </div>
        
        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-enki-blue/10 border border-enki-blue/20 text-enki-blue text-xs font-bold uppercase tracking-widest mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-enki-blue animate-pulse" />
            V1.0 is Live
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white mb-6 leading-[0.9]"
          >
            THE CREATIVE <br />
            <span className="text-enki-blue">OPERATING SYSTEM</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-enki-text-dim max-w-md leading-relaxed mb-8"
          >
            ENKI is where music, film, design, and tech converge. Build your legacy, collaborate with the best, and own your future.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <button className="bg-enki-blue hover:bg-enki-blue/80 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center gap-2 shadow-xl shadow-enki-blue/30">
              Join the Network <ArrowRight className="w-5 h-5" />
            </button>
            <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all">
              Explore Projects
            </button>
          </motion.div>
        </div>
      </section>

      {/* What ENKI Is */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { icon: Music, title: 'Music First', desc: 'From bedroom producers to record labels, we provide the tools to scale your sound.' },
          { icon: Film, title: 'Multi-Media', desc: 'Comprehensive ecosystems for film, design, and development teams.' },
          { icon: Monitor, title: 'Digital OS', desc: 'Manage contracts, royalties, and roadmaps in a single, unified workspace.' },
        ].map((item, i) => (
          <div key={i} className="p-8 rounded-3xl bg-enki-surface border border-enki-border hover:border-enki-blue/50 transition-all group">
            <div className="w-12 h-12 rounded-2xl bg-enki-blue/10 flex items-center justify-center text-enki-blue mb-6 group-hover:scale-110 transition-transform">
              <item.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3">{item.title}</h3>
            <p className="text-enki-text-dim text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      {/* Featured Opportunities */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Featured Opportunities</h2>
            <p className="text-enki-text-dim mt-1">Hiring, casting, and funding requests today.</p>
          </div>
          <button className="text-enki-blue font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all">
            View All <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[
            { tag: 'FUNDING', title: 'Seed Round: Independent Film Studio', reward: '$250k Equity', icon: Zap },
            { tag: 'HIRING', title: 'Lead Designer for Web3 Music App', reward: '$120k + Tokens', icon: Trophy },
            { tag: 'CASTING', title: 'Voice Actor Needed: Cyberpunk RPG', reward: 'Revenue Share', icon: Users },
            { tag: 'CREDITS', title: 'Ghostwriter: Platinum Rap Project', reward: '$10k Advance', icon: Star },
          ].map((op, i) => (
            <div key={i} className="flex items-center gap-6 p-6 rounded-2xl bg-enki-surface border border-enki-border hover:bg-white/5 transition-all cursor-pointer group">
              <div className="w-14 h-14 rounded-xl bg-enki-dark border border-enki-border flex items-center justify-center text-enki-blue group-hover:border-enki-blue/30 transition-all">
                <op.icon className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-bold text-enki-blue tracking-widest">{op.tag}</span>
                <h3 className="font-bold text-white truncate">{op.title}</h3>
                <p className="text-xs text-enki-text-dim">{op.reward}</p>
              </div>
              <button className="p-3 rounded-full bg-enki-blue/10 text-enki-blue opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Completed */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold tracking-tight">Recently Completed Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="space-y-4 group">
              <div className="aspect-square rounded-3xl overflow-hidden border border-enki-border bg-enki-surface relative">
                <img 
                  src={`https://images.unsplash.com/photo-${1500000000000 + i}?auto=format&fit=crop&q=80&w=600`} 
                  alt="" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-110 group-hover:scale-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-enki-dark via-transparent to-transparent opacity-60" />
              </div>
              <div>
                <h4 className="font-bold text-white group-hover:text-enki-blue transition-colors">Project Velocity</h4>
                <p className="text-xs text-enki-text-dim font-medium uppercase tracking-wider">Music Video • LA Studio</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomeView;
