import { Search, Bell, Plus, Filter } from 'lucide-react';
import { TabId } from './Sidebar';

interface HeaderProps {
  activeTab: TabId;
}

const Header = ({ activeTab }: HeaderProps) => {
  const getTitle = () => {
    switch(activeTab) {
      case 'home': return 'Home';
      case 'marketplace': return 'Marketplace';
      case 'services': return 'Creative Services';
      case 'opportunities': return 'Opportunities';
      case 'business': return 'Business Hub';
      case 'academy': return 'Academy';
      case 'community': return 'Community';
      case 'resources': return 'Resources';
      case 'discover': return 'Discover';
      case 'projects': return 'Projects';
      case 'jobs': return 'Jobs';
      case 'events': return 'Events';
      case 'profile': return 'Profile';
      case 'messages': return 'Messages';
      case 'dashboard': return 'Dashboard';
      case 'about': return 'About ENKI';
      default: return 'ENKI';
    }
  };

  return (
    <header className="h-16 border-b border-enki-border bg-enki-dark/50 backdrop-blur-xl flex items-center justify-between px-8 sticky top-0 z-40 ml-64">
      <div className="flex items-center gap-4">
        <h1 className="font-jakarta font-bold text-lg text-white">{getTitle()}</h1>
        <div className="h-4 w-px bg-enki-border" />
        <div className="flex items-center gap-2 text-enki-text-dim text-xs font-medium">
          <span className="hover:text-white cursor-pointer">Explore</span>
          <span>/</span>
          <span className="text-white">{getTitle()}</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        {/* Global Search */}
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 text-enki-text-dim absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text" 
            placeholder="Search projects, talent, assets..." 
            className="bg-enki-surface border border-enki-border rounded-full py-1.5 pl-10 pr-4 text-sm w-64 focus:outline-none focus:border-enki-blue transition-all placeholder:text-enki-text-dim/50"
          />
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-white/5 text-enki-text-dim hover:text-white transition-colors">
            <Filter className="w-4 h-4" />
          </button>
          <button className="p-2 rounded-full hover:bg-white/5 text-enki-text-dim hover:text-white transition-colors relative">
            <Bell className="w-4 h-4" />
            <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-enki-blue rounded-full border border-enki-dark" />
          </button>
          <button className="bg-enki-blue hover:bg-enki-blue/80 text-white px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-enki-blue/20">
            <Plus className="w-4 h-4" />
            New
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
