import { 
  Home, ShoppingBag, Palette, Zap, Briefcase, GraduationCap, 
  Users, Layers, Compass, FolderKanban, Building2, Calendar, 
  UserCircle, MessageSquare, LayoutDashboard, Info, Settings
} from 'lucide-react';
import { cn } from '../utils/cn';

export type TabId = 
  | 'home' | 'marketplace' | 'services' | 'opportunities' 
  | 'business' | 'academy' | 'community' | 'resources' 
  | 'discover' | 'projects' | 'jobs' | 'events' 
  | 'profile' | 'messages' | 'dashboard' | 'about';

interface SidebarProps {
  activeTab: TabId;
  onTabChange: (id: TabId) => void;
}

const Sidebar = ({ activeTab, onTabChange }: SidebarProps) => {
  const groups = [
    {
      title: 'CORE',
      items: [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'discover', label: 'Discover', icon: Compass },
      ]
    },
    {
      title: 'ECOSYSTEM',
      items: [
        { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
        { id: 'opportunities', label: 'Opportunities', icon: Zap },
        { id: 'services', label: 'Creative Services', icon: Palette },
        { id: 'projects', label: 'Projects', icon: FolderKanban },
      ]
    },
    {
      title: 'GROWTH',
      items: [
        { id: 'business', label: 'Business Hub', icon: Building2 },
        { id: 'academy', label: 'Academy', icon: GraduationCap },
        { id: 'resources', label: 'Resources', icon: Layers },
      ]
    },
    {
      title: 'NETWORK',
      items: [
        { id: 'community', label: 'Community', icon: Users },
        { id: 'jobs', label: 'Jobs', icon: Briefcase },
        { id: 'events', label: 'Events', icon: Calendar },
      ]
    },
    {
      title: 'PERSONAL',
      items: [
        { id: 'messages', label: 'Messages', icon: MessageSquare },
        { id: 'profile', label: 'Profile', icon: UserCircle },
      ]
    },
    {
      title: 'SUPPORT',
      items: [
        { id: 'about', label: 'About ENKI', icon: Info },
      ]
    }
  ];

  return (
    <aside className="w-64 h-screen border-r border-enki-border bg-enki-dark flex flex-col fixed left-0 top-0 z-50 overflow-y-auto">
      {/* Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 enki-gradient rounded-lg flex items-center justify-center font-bold text-white shadow-lg shadow-enki-blue/20">
          E
        </div>
        <span className="font-jakarta font-extrabold text-xl tracking-tighter text-white">ENKI</span>
      </div>

      {/* Nav groups */}
      <nav className="flex-1 px-4 space-y-8 pb-10">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="text-[10px] font-bold text-enki-text-dim tracking-[0.2em] px-4 mb-3">
              {group.title}
            </h3>
            <div className="space-y-1">
              {group.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id as TabId)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all group",
                    activeTab === item.id 
                      ? "bg-enki-blue/10 text-enki-blue" 
                      : "text-enki-text-dim hover:text-white hover:bg-white/5"
                  )}
                >
                  <item.icon className={cn(
                    "w-4 h-4 transition-colors",
                    activeTab === item.id ? "text-enki-blue" : "group-hover:text-white"
                  )} />
                  {item.label}
                  {item.id === 'messages' && (
                    <span className="ml-auto w-2 h-2 rounded-full bg-enki-blue" />
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Action */}
      <div className="p-4 mt-auto border-t border-enki-border">
        <div className="flex items-center gap-3 p-2">
          <div className="w-8 h-8 rounded-full bg-enki-surface border border-enki-border flex items-center justify-center text-xs font-bold">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate">John Doe</p>
            <p className="text-[10px] text-enki-text-dim truncate">Pro Member</p>
          </div>
          <Settings className="w-4 h-4 text-enki-text-dim hover:text-white cursor-pointer" />
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
