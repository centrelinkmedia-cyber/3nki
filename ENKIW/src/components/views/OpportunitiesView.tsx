import { Search, Filter, Mic2, FileText, Code, Users, Wallet, Trophy, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const opportunities = [
  { id: 1, type: 'HIRING', title: 'Senior Backend Engineer', client: 'Sonic Labs', reward: '$140k - $180k', tags: ['Remote', 'Rust', 'AI'], icon: Code },
  { id: 2, type: 'CASTING', title: 'Lead Vocalist for Metalcore Project', client: 'Void Records', reward: 'Revenue Share', tags: ['In-Person', 'LA', 'Vocalist'], icon: Mic2 },
  { id: 3, type: 'BEAT REQUEST', title: 'Boom Bap Soul Beats', client: 'Vance', reward: '$500 per track', tags: ['Digital', 'Soul', '90s'], icon: Mic2 },
  { id: 4, type: 'GHOSTWRITING', title: 'Script Writer for Sci-Fi Short', client: 'Echo Studios', reward: '$5,000 Flat', tags: ['Script', 'Fiction'], icon: FileText },
  { id: 5, type: 'EQUITY', title: 'Co-Founder: AI Mastering Platform', client: 'NextGen Audio', reward: '15% Equity', tags: ['Equity', 'Startup'], icon: Users },
  { id: 6, type: 'GRANT', title: 'Emerging Artist Creative Fund', client: 'ENKI Foundation', reward: '$10,000 Grant', tags: ['Grant', 'Education'], icon: Wallet },
  { id: 7, type: 'CONTEST', title: 'Best Sound Design: Short Film', client: 'Adobe x ENKI', reward: '$2,500 + Gear', tags: ['Competition', 'Foley'], icon: Trophy },
];

const OpportunitiesView = () => {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 pb-24">
      {/* Stats Bar */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Active Opportunities', value: '1,284', change: '+12%' },
          { label: 'Total Funding', value: '$4.2M', change: '+8%' },
          { label: 'Success Rate', value: '84%', change: '+2%' },
          { label: 'New Today', value: '42', change: '+15%' },
        ].map((stat, i) => (
          <div key={i} className="p-6 rounded-2xl bg-enki-surface border border-enki-border">
            <p className="text-[10px] font-bold text-enki-text-dim tracking-widest uppercase mb-1">{stat.label}</p>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold text-white tracking-tighter">{stat.value}</span>
              <span className="text-xs font-bold text-green-500 mb-1">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-enki-text-dim absolute left-4 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search hiring, grants, contests..." 
            className="w-full bg-enki-surface border border-enki-border rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-enki-blue transition-all shadow-xl shadow-black/20"
          />
        </div>
        <button className="flex items-center gap-2 px-6 py-4 rounded-2xl bg-enki-surface border border-enki-border text-white font-bold hover:bg-white/5 transition-all">
          <Filter className="w-5 h-5" />
          Filters
        </button>
        <button className="px-8 py-4 rounded-2xl bg-enki-blue text-white font-bold hover:bg-enki-blue/80 transition-all shadow-lg shadow-enki-blue/20">
          Post Opportunity
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-enki-border pb-4 overflow-x-auto no-scrollbar">
        {['All', 'Hiring', 'Casting', 'Beat Requests', 'Grants', 'Contests', 'Equity'].map((tab, i) => (
          <button 
            key={tab} 
            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
              i === 0 ? 'bg-enki-blue text-white' : 'text-enki-text-dim hover:text-white hover:bg-white/5'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="grid grid-cols-1 gap-4">
        {opportunities.map((op, i) => (
          <motion.div
            key={op.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group p-6 rounded-2xl bg-enki-surface border border-enki-border hover:border-enki-blue/50 transition-all flex flex-col md:flex-row md:items-center gap-6 cursor-pointer"
          >
            <div className="w-16 h-16 rounded-2xl bg-enki-dark border border-enki-border flex items-center justify-center text-enki-blue group-hover:bg-enki-blue group-hover:text-white transition-all">
              <op.icon className="w-8 h-8" />
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-enki-blue tracking-widest uppercase">{op.type}</span>
                <span className="text-white/20">•</span>
                <span className="text-xs text-enki-text-dim font-bold">{op.client}</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-enki-blue transition-colors">
                {op.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {op.tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-md bg-white/5 border border-white/5 text-[10px] font-bold text-enki-text-dim uppercase">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between md:flex-col md:items-end gap-2 md:w-48 border-t md:border-t-0 md:border-l border-enki-border pt-4 md:pt-0 md:pl-6">
              <div className="text-right">
                <p className="text-[10px] font-bold text-enki-text-dim tracking-widest uppercase mb-1">REWARD / BUDGET</p>
                <p className="text-lg font-bold text-white tracking-tighter">{op.reward}</p>
              </div>
              <button className="hidden md:flex items-center gap-2 text-enki-blue font-bold text-xs uppercase tracking-widest group-hover:gap-3 transition-all">
                Details <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default OpportunitiesView;
