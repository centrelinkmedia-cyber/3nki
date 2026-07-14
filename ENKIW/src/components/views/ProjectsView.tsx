import { 
  GitBranch, Users, Calendar, Target, ListTodo, 
  DollarSign, Map, FileText, CheckCircle2, Circle, 
  ChevronRight, Play, LayoutGrid, ArrowUpRight
} from 'lucide-react';

const ProjectsView = () => {
  const activeProject = {
    title: 'Neon Odyssey - Original Motion Picture Soundtrack',
    status: 'In Progress',
    phase: 'Production',
    description: 'A high-concept synthwave soundtrack for the upcoming cyberpunk indie film "Neon Odyssey". Combining traditional orchestral arrangements with futuristic sound design.',
    team: [
      { name: 'John Doe', role: 'Lead Producer', avatar: 'JD' },
      { name: 'Sarah S.', role: 'Lead Designer', avatar: 'SS' },
      { name: 'Mike R.', role: 'Developer', avatar: 'MR' },
    ],
    roadmap: [
      { title: 'Composition', status: 'completed', date: 'Jan 2024' },
      { title: 'Recording', status: 'current', date: 'Feb 2024' },
      { title: 'Mixing & Mastering', status: 'pending', date: 'Mar 2024' },
      { title: 'Distribution', status: 'pending', date: 'Apr 2024' },
    ],
    tasks: [
      { title: 'Finalize track 4 arrangements', done: true, assignee: 'John Doe' },
      { title: 'Source vocal samples for cinematic intro', done: false, assignee: 'John Doe' },
      { title: 'Website UI for soundtrack landing page', done: false, assignee: 'Sarah S.' },
    ],
    budget: '$15,000 Total',
    openPositions: ['Foley Artist', 'Cello Player'],
    milestones: [
      { title: 'Phase 1 Delivery', reward: '$5,000', date: 'Feb 15' },
    ],
    revenueShare: '15% for primary contributors',
  };

  return (
    <div className="p-8 max-w-7xl mx-auto pb-24 space-y-8">
      {/* Project Header Card */}
      <section className="p-8 rounded-[2.5rem] bg-enki-surface border border-enki-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-enki-blue opacity-5 rounded-full blur-3xl -mr-32 -mt-32" />
        
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
          <div className="w-24 h-24 rounded-3xl bg-enki-blue flex items-center justify-center text-white shadow-2xl shadow-enki-blue/40">
            <Play className="w-10 h-10 fill-current" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-bold text-enki-blue tracking-widest uppercase bg-enki-blue/10 px-2 py-0.5 rounded">PROJECT</span>
              <span className="text-white/20">•</span>
              <span className="text-xs text-green-500 font-bold uppercase tracking-wider">{activeProject.status}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white">{activeProject.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-enki-text-dim">
              <div className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {activeProject.team.length} Contributors</div>
              <div className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Est. Completion April 2024</div>
              <div className="flex items-center gap-1.5"><Target className="w-4 h-4" /> Phase: {activeProject.phase}</div>
            </div>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-3 rounded-2xl bg-enki-blue text-white font-bold hover:bg-enki-blue/80 transition-all shadow-lg shadow-enki-blue/20 flex items-center gap-2">
              <GitBranch className="w-4 h-4" />
              Collaborate
            </button>
            <button className="p-3 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all">
              <LayoutGrid className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-8">
          <section className="p-8 rounded-[2rem] bg-enki-surface border border-enki-border space-y-6">
            <h3 className="font-bold text-xl flex items-center gap-2"><FileText className="w-5 h-5 text-enki-blue" /> Description</h3>
            <p className="text-enki-text-dim leading-relaxed">{activeProject.description}</p>
          </section>

          <section className="p-8 rounded-[2rem] bg-enki-surface border border-enki-border space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-xl flex items-center gap-2"><Map className="w-5 h-5 text-enki-blue" /> Roadmap</h3>
              <span className="text-xs font-bold text-enki-blue uppercase tracking-widest">Q1 - Q2 2024</span>
            </div>
            <div className="space-y-4">
              {activeProject.roadmap.map((step, i) => (
                <div key={i} className="flex items-center gap-4 group">
                  <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                    step.status === 'completed' ? 'bg-enki-blue border-enki-blue text-white' : 
                    step.status === 'current' ? 'border-enki-blue text-enki-blue shadow-[0_0_10px_rgba(0,71,255,0.4)]' : 
                    'border-white/10 text-white/10'
                  }`}>
                    {step.status === 'completed' ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                  </div>
                  <div className="flex-1">
                    <p className={`font-bold ${step.status === 'pending' ? 'text-white/20' : 'text-white'}`}>{step.title}</p>
                    <p className="text-[10px] text-enki-text-dim uppercase tracking-widest">{step.date}</p>
                  </div>
                  {step.status === 'current' && <ChevronRight className="w-4 h-4 text-enki-blue" />}
                </div>
              ))}
            </div>
          </section>

          <section className="p-8 rounded-[2rem] bg-enki-surface border border-enki-border space-y-6">
            <h3 className="font-bold text-xl flex items-center gap-2"><ListTodo className="w-5 h-5 text-enki-blue" /> Active Tasks</h3>
            <div className="space-y-3">
              {activeProject.tasks.map((task, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-enki-dark border border-enki-border group hover:border-enki-blue/30 transition-all">
                  {task.done ? <CheckCircle2 className="w-5 h-5 text-enki-blue" /> : <Circle className="w-5 h-5 text-enki-text-dim" />}
                  <span className={`flex-1 text-sm ${task.done ? 'text-enki-text-dim line-through' : 'text-white'}`}>{task.title}</span>
                  <div className="px-3 py-1 rounded-lg bg-white/5 text-[10px] font-bold text-enki-text-dim uppercase">{task.assignee}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar Info */}
        <div className="lg:col-span-1 space-y-8">
          <section className="p-8 rounded-[2rem] bg-enki-surface border border-enki-border space-y-6">
            <h3 className="font-bold text-xl flex items-center gap-2"><DollarSign className="w-5 h-5 text-enki-blue" /> Project Economy</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-enki-dark border border-enki-border">
                <p className="text-[10px] font-bold text-enki-text-dim tracking-widest uppercase mb-1">Total Budget</p>
                <p className="text-2xl font-bold text-white tracking-tighter">{activeProject.budget}</p>
              </div>
              <div className="p-4 rounded-2xl bg-enki-dark border border-enki-border">
                <p className="text-[10px] font-bold text-enki-text-dim tracking-widest uppercase mb-1">Revenue Share</p>
                <p className="text-2xl font-bold text-white tracking-tighter">{activeProject.revenueShare}</p>
              </div>
            </div>
          </section>

          <section className="p-8 rounded-[2rem] bg-enki-surface border border-enki-border space-y-6">
            <h3 className="font-bold text-xl flex items-center gap-2"><Users className="w-5 h-5 text-enki-blue" /> Team</h3>
            <div className="space-y-4">
              {activeProject.team.map((member, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-enki-blue/20 border border-enki-blue/30 flex items-center justify-center text-xs font-bold text-enki-blue">
                    {member.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{member.name}</p>
                    <p className="text-[10px] text-enki-text-dim uppercase tracking-widest">{member.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="p-8 rounded-[2rem] bg-enki-surface border border-enki-border space-y-6">
            <h3 className="font-bold text-xl text-enki-blue uppercase tracking-tight">Open Positions</h3>
            <div className="space-y-2">
              {activeProject.openPositions.map(pos => (
                <div key={pos} className="flex items-center justify-between p-3 rounded-xl bg-enki-blue/5 border border-enki-blue/10">
                  <span className="text-sm font-bold text-white">{pos}</span>
                  <ArrowUpRight className="w-4 h-4 text-enki-blue" />
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProjectsView;
