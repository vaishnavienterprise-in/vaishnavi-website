'use client';

import { useLeads } from '@/hooks/use-leads';
import { format, isPast, isToday } from 'date-fns';
import Link from 'next/link';
import { CalendarClock, AlertCircle, Phone } from 'lucide-react';

export default function FollowUpsPage() {
  const { leads, loading } = useLeads();

  if (loading) return <div className="text-center py-20 text-gray-500">Loading follow-ups...</div>;

  const followUpLeads = leads.filter(l => l.status === 'Follow Up' || l.followUpDate);
  
  const overdue = followUpLeads.filter(l => l.followUpDate && isPast(l.followUpDate) && !isToday(l.followUpDate) && l.status !== 'Closed');
  const today = followUpLeads.filter(l => l.followUpDate && isToday(l.followUpDate) && l.status !== 'Closed');
  const upcoming = followUpLeads.filter(l => l.followUpDate && !isPast(l.followUpDate) && !isToday(l.followUpDate) && l.status !== 'Closed');

  const Section = ({ title, data, isOverdue = false }: {title: string, data: any[], isOverdue?: boolean}) => {
     if(data.length === 0) return null;
     
     return (
        <div className="mb-8">
           <h2 className={`text-lg font-bold mb-4 flex items-center gap-2 ${isOverdue ? 'text-red-600' : 'text-gray-900'}`}>
              {isOverdue ? <AlertCircle size={20} /> : <CalendarClock size={20} />}
              {title} ({data.length})
           </h2>
           <div className="space-y-3">
              {data.map(lead => (
                 <div key={lead.id} className={`p-5 rounded-2xl border flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all ${
                     isOverdue ? 'bg-red-50/50 border-red-100 hover:border-red-300' : 'bg-white border-gray-100 hover:border-yellow-500 hover:shadow-sm'
                 }`}>
                     <Link href={`/leads/${lead.id}`} className="flex-1">
                        <div className="flex justify-between items-start">
                           <div>
                              <h3 className={`font-bold text-lg ${isOverdue ? 'text-red-900' : 'text-[#092E20]'}`}>{lead.companyName}</h3>
                              <p className={`${isOverdue ? 'text-red-700/80' : 'text-gray-500'}`}>{lead.customerName}</p>
                           </div>
                           {lead.followUpDate && (
                              <span className={`px-2.5 py-1 text-xs font-semibold rounded-lg ${isOverdue ? 'bg-red-100 text-red-700' : 'bg-yellow-50 text-yellow-700'}`}>
                                 {format(lead.followUpDate, 'MMM d, yyyy')}
                              </span>
                           )}
                        </div>
                     </Link>
                     <div className="flex w-full md:w-auto">
                        <a href={`tel:${lead.phoneNumber}`} className={`flex-1 flex justify-center items-center gap-2 px-4 py-2.5 rounded-xl font-medium transition-colors ${
                           isOverdue ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-[#092E20] hover:bg-[#092E20]/90 text-white'
                        }`}>
                           <Phone size={16} /> Call Now
                        </a>
                     </div>
                 </div>
              ))}
           </div>
        </div>
     );
  }

  return (
    <div className="space-y-6 pb-20 md:pb-0 animate-in fade-in duration-300">
      <div>
        <h1 className="text-3xl font-bold text-[#092E20]">Follow-Ups Tracker</h1>
        <p className="text-gray-500">Track and manage your scheduled call-backs.</p>
      </div>

      <div>
         {overdue.length === 0 && today.length === 0 && upcoming.length === 0 ? (
            <div className="py-12 text-center text-gray-500 bg-white border border-dashed border-gray-300 rounded-2xl">
               No pending follow-ups. You're all caught up!
            </div>
         ) : (
            <>
               <Section title="Overdue Follow-Ups" data={overdue} isOverdue={true} />
               <Section title="Today's Follow-Ups" data={today} />
               <Section title="Upcoming" data={upcoming} />
            </>
         )}
      </div>
    </div>
  );
}
