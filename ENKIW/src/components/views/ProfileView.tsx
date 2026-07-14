import { Edit3, MapPin, Link as LinkIcon, Star, Award, Clock, CheckCircle2, Globe, MessageCircle, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';

const ProfileView = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto pb-24 space-y-8">
      {/* Cover and Profile Info */}
      <section className="relative rounded-[2.5rem] overflow-hidden bg-enki-surface border border-enki-border shadow-2xl">
        <div className="h-48 bg-gradient-to-r from-enki-blue to-purple-600 opacity-20" />
        <div className="px-8 pb-10">
          <div className="flex flex-col md:flex-row items-end gap-6 -mt-16 mb-8">
            <div className="w-40 h-40 rounded-[2.5rem] bg-enki-dark border-4 border-enki-surface overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 pb-2">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl font-extrabold tracking-tighter text-white">John Doe</h1>
                <CheckCircle2 className="w-6 h-6 text-enki-blue" />
                <span className="px-2 py-0.5 rounded-md bg-enki-blue/10 border border-enki-blue/20 text-[10px] font-bold text-enki-blue tracking-widest uppercase mt-1">
                  PRO
                </span>
              </div>
              <p className="text-enki-text-dim font-medium text-lg mb-4">Multi-Media Artist • Sound Designer • Developer</p>
              <div className="flex flex-wrap items-center gap-6 text-sm text-enki-text-dim">
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-enki-blue" />
                  Los Angeles, CA
                </div>
                <div className="flex items-center gap-1.5">
                  <LinkIcon className="w-4 h-4 text-enki-blue" />
                  johndoe.design
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
                  <MessageCircle className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
                  <Share2 className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 mb-2">
              <button className="px-6 py-2.5 rounded-xl bg-enki-blue text-white font-bold hover:bg-enki-blue/80 transition-all shadow-lg shadow-enki-blue/20">
                Hire Me
              </button>
              <button className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all">
                <Edit3 className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-3xl bg-enki-dark/50 border border-enki-border">
            {[
              { label: 'REPUTATION', value: '4.9/5', icon: Star },
              { label: 'PROJECTS', value: '124', icon: Award },
              { label: 'EARNINGS', value: '$84k', icon: Clock },
              { label: 'FOLLOWERS', value: '1.2k', icon: Clock },
            ].map((stat, i) => (
              <div key={i} className="text-center md:text-left">
                <p className="text-[10px] font-bold text-enki-text-dim tracking-widest uppercase mb-1">{stat.label}</p>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  <span className="text-xl font-bold text-white tracking-tighter">{stat.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs and Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Bio and Skills */}
        <div className="lg:col-span-1 space-y-8">
          <section className="p-8 rounded-[2rem] bg-enki-surface border border-enki-border space-y-6">
            <h3 className="font-bold text-xl uppercase tracking-tight">About</h3>
            <p className="text-enki-text-dim text-sm leading-relaxed">
              Pushing the boundaries of multi-media storytelling through a fusion of high-fidelity sound design, abstract visual arts, and modern full-stack development. I build experiences that bridge the gap between digital and physical.
            </p>
            <div className="space-y-4">
              <h4 className="text-[10px] font-bold text-enki-blue tracking-widest uppercase">Expertise</h4>
              <div className="flex flex-wrap gap-2">
                {['Ableton Live', 'React/TS', 'Unreal Engine', 'Cinema 4D', 'UI/UX', 'Mastering', 'Brand Strategy'].map(skill => (
                  <span key={skill} className="px-3 py-1.5 rounded-xl bg-enki-dark border border-enki-border text-xs font-bold text-white">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="p-8 rounded-[2rem] bg-enki-surface border border-enki-border space-y-6">
            <h3 className="font-bold text-xl uppercase tracking-tight">Reviews</h3>
            <div className="space-y-4">
              {[1, 2].map(i => (
                <div key={i} className="space-y-2 pb-4 border-b border-enki-border last:border-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Client Name</span>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 fill-enki-blue text-enki-blue" />)}
                    </div>
                  </div>
                  <p className="text-xs text-enki-text-dim italic">"Incredible work on the sound design for our last film project. Truly understood the vision."</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Portfolio / Discography */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex items-center gap-6 border-b border-enki-border pb-4 overflow-x-auto no-scrollbar">
            {['Portfolio', 'Discography', 'Filmography', 'Projects', 'Timeline'].map((tab, i) => (
              <button 
                key={tab} 
                className={`text-sm font-bold tracking-widest uppercase transition-all whitespace-nowrap ${
                  i === 0 ? 'text-enki-blue border-b-2 border-enki-blue pb-4 -mb-[18px]' : 'text-enki-text-dim hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="group p-4 rounded-3xl bg-enki-surface border border-enki-border hover:border-enki-blue/30 transition-all cursor-pointer"
              >
                <div className="aspect-[16/10] rounded-2xl overflow-hidden mb-4 bg-enki-dark border border-enki-border">
                  <img 
                    src={`https://images.unsplash.com/photo-${1500000000000 + (i * 1000)}?auto=format&fit=crop&q=80&w=600`} 
                    alt="" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <h4 className="font-bold text-white group-hover:text-enki-blue transition-colors">Digital Renaissance {i}</h4>
                <p className="text-xs text-enki-text-dim uppercase tracking-widest mt-1">Design • 2024</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileView;
