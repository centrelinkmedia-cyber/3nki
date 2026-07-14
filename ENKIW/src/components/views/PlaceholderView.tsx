import { Construction, ArrowLeft } from 'lucide-react';
import { TabId } from '../Sidebar';

interface PlaceholderViewProps {
  tabId: TabId;
}

const PlaceholderView = ({ tabId }: PlaceholderViewProps) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center space-y-6">
      <div className="w-20 h-20 rounded-3xl bg-enki-blue/10 flex items-center justify-center text-enki-blue">
        <Construction className="w-10 h-10" />
      </div>
      <div className="space-y-2">
        <h2 className="text-3xl font-extrabold tracking-tighter uppercase">View Under Construction</h2>
        <p className="text-enki-text-dim max-w-md mx-auto">
          The <span className="text-enki-blue font-bold uppercase">{tabId}</span> module is currently being optimized for the Creative Operating System experience.
        </p>
      </div>
      <button className="flex items-center gap-2 text-enki-blue font-bold hover:underline">
        <ArrowLeft className="w-4 h-4" /> Return to Home
      </button>
    </div>
  );
};

export default PlaceholderView;
