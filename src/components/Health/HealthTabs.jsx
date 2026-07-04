import { HeartPulse, BrainCircuit } from 'lucide-react';

export const HealthTabs = ({ state, actions }) => (
  <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-gray-100 w-fit">
    {[
      { id: 'medical', label: 'النصائح الطبية', icon: HeartPulse },
      { id: 'psychological', label: 'الدعم النفسي', icon: BrainCircuit }
    ].map((tab) => (
      <button 
        key={tab.id}
        onClick={() => actions.setActiveTab(tab.id)}
        className={`flex items-center gap-3 px-6 py-3 rounded-xl font-black transition-all ${
          state.activeTab === tab.id 
          ? 'bg-[#F0F7FF] text-[#25527E]' 
          : 'text-gray-400 hover:bg-gray-50'
        }`}
      >
        <tab.icon className="w-5 h-5" />
        {tab.label}
      </button>
    ))}
  </div>
);