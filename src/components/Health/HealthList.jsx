import { Loader2 } from 'lucide-react';
import { HealthCard } from './HealthCard';
import { HealthEmpty } from './HealthEmpty';

export const HealthList = ({ state, actions, openDialog }) => {
  const currentItems = state.activeTab === 'medical' ? state.advices : state.psychSupports;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      
      {state.loading ? (
        <div className="col-span-full">
          <div className="w-full border border-dashed border-gray-200 rounded-[2.5rem] bg-gray-50/60 py-24 flex flex-col items-center justify-center text-center">
            <Loader2 className="animate-spin text-[#25527E] mb-4" size={36} />
            <p className="text-[#25527E] font-bold text-sm">جاري تحميل البيانات...</p>
          </div>
        </div>
      ) : 

      currentItems.length === 0 ? (
        <HealthEmpty activeTab={state.activeTab} />
      ) : (

        currentItems.map((item) => (
          <HealthCard 
            key={item.id} 
            item={item} 
            state={state} 
            actions={actions} 
            openDialog={openDialog} 
          />
        ))
      )}
    </div>
  );
};