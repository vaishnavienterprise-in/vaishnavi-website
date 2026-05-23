'use client';

import { useLeads } from '@/hooks/use-leads';
import { format } from 'date-fns';
import Link from 'next/link';
import { Phone, CheckCircle2, Circle } from 'lucide-react';
import { updateLead } from '@/services/leadService';
import { useState } from 'react';

import { CompanyProfileButton } from '@/components/company-profile-button';

export default function CallingPage() {
  const { leads, loading } = useLeads();
  const [updating, setUpdating] = useState<string | null>(null);

  if (loading) return <div className="text-center py-20 text-gray-500">Loading your calling list...</div>;

  const todayStr = format(new Date(), 'EEEE');
  
  const todayCalls = leads.filter(l => l.assignedDay === todayStr);

  const pendingCalls = todayCalls.filter(l => l.status !== 'Closed');
  const completedCalls = todayCalls.filter(l => l.status === 'Closed');

  const markCompleted = async (id: string) => {
     if(!id) return;
     setUpdating(id);
     await updateLead(id, { status: 'Closed' });
     setUpdating(null);
  }

  return (
    <div className="space-y-6 pb-20 md:pb-0 animate-in fade-in duration-300">
      <div>
        <h1 className="text-3xl font-bold text-[#092E20]">Today's Calling List</h1>
        <p className="text-gray-500 text-lg">It's {todayStr}. You have {pendingCalls.length} calls pending.</p>
      </div>

      <div className="space-y-4">
         {pendingCalls.length === 0 ? (
            <div className="py-12 text-center text-[#092E20] bg-white border border-dashed border-[#092E20]/30 rounded-2xl">
               <h3 className="text-xl font-bold mb-1">All caught up!</h3>
               <p className="text-gray-500">No more scheduled calls for today.</p>
            </div>
         ) : pendingCalls.map(lead => (
            <div key={lead.id} className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
               <div className="flex items-start gap-4 flex-1">
                  <button 
                     disabled={updating === lead.id}
                     onClick={() => lead.id && markCompleted(lead.id)}
                     className="mt-1 text-gray-300 hover:text-green-500 transition-colors disabled:opacity-50"
                     title="Mark as closed"
                  >
                     <Circle size={24} />
                  </button>
                  <Link href={`/leads/${lead.id}`} className="flex-1 hover:opacity-80 transition-opacity">
                     <h3 className="font-bold text-xl text-[#092E20]">{lead.companyName}</h3>
                     <p className="text-gray-500 font-medium">{lead.customerName}</p>
                     <span className="inline-block mt-2 px-2.5 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold">{lead.industry}</span>
                  </Link>
               </div>
               
               <div className="flex gap-2 w-full md:w-auto mt-2 md:mt-0">
                  <CompanyProfileButton 
                     lead={lead} 
                     isIconOnly={true} 
                     className="flex-initial flex items-center justify-center p-3 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-100 transition-colors"
                  />
                  <a href={`tel:${lead.phoneNumber}`} className="flex-1 md:flex-initial flex items-center justify-center gap-2 bg-[#092E20] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#092E20]/90 transition-colors active:scale-95">
                     <Phone size={18} /> Call
                  </a>
               </div>
            </div>
         ))}
      </div>

      {completedCalls.length > 0 && (
         <div className="pt-8">
            <h2 className="text-lg font-bold text-gray-500 mb-4 flex items-center gap-2">
               <CheckCircle2 size={18} /> Completed Today ({completedCalls.length})
            </h2>
            <div className="space-y-3 opacity-70">
               {completedCalls.map(lead => (
                  <div key={lead.id} className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex items-center justify-between">
                     <div>
                        <h3 className="font-bold text-gray-900 line-through">{lead.companyName}</h3>
                     </div>
                     <Link href={`/leads/${lead.id}`} className="text-[#092E20] text-sm hover:underline">View Details</Link>
                  </div>
               ))}
            </div>
         </div>
      )}
    </div>
  );
}
