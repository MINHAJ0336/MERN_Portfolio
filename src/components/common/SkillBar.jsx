const SkillBar = ({ name, icon: Icon, color, bg }) => (
  <div className="group flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-800/60 hover:border-indigo-500/40 hover:bg-slate-800/60 transition-all">
    {Icon && (
      <div className={`w-9 h-9 shrink-0 rounded-lg ${bg || 'bg-indigo-500/10'} flex items-center justify-center`}>
        <Icon className={`text-lg ${color || 'text-indigo-400'}`} />
      </div>
    )}
    <span className="font-medium text-slate-200 text-sm group-hover:text-white transition-colors">
      {name}
    </span>
  </div>
);

export default SkillBar;
