import { HeartPulse, BrainCircuit } from 'lucide-react';

export const HealthEmpty = ({ activeTab }) => (
  <div className="col-span-full">
    <div className="w-full border border-dashed border-gray-200 rounded-[2.5rem] bg-gray-50/60 py-24 flex flex-col items-center justify-center text-center">
      <div className="w-20 h-20 flex items-center justify-center mb-6">
        {activeTab === "medical" ? (
          <HeartPulse className="text-[#25527E]/30" size={36} />
        ) : (
          <BrainCircuit className="text-purple-300" size={36} />
        )}
      </div>
      <h3 className="text-xl font-black text-[#25527E] mb-2">لا يوجد محتوى بعد</h3>
      <p className="text-gray-400 text-sm max-w-md leading-relaxed">
        {activeTab === "medical"
          ? "لم يتم إضافة أي نصائح طبية حتى الآن، يمكنك البدء بمشاركة نصائحك مع المرضى"
          : "لا يوجد محتوى دعم نفسي حالياً، ابدأ بإضافة محتوى يساعد المرضى نفسياً"}
      </p>
    </div>
  </div>
);