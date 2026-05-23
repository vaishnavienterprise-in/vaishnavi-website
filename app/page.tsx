'use client';

import { useLeads } from '@/hooks/use-leads';
import { isToday, isPast, format } from 'date-fns';
import { PhoneCall, CalendarClock, Target, Users, CheckCircle, Clock } from 'lucide-react';
import Link from 'next/link';

function StatCard({ title, value, icon: Icon, colorClass, link }: { title: string, value: number, icon: any, colorClass: string, link: string }) {
  return (
    <Link href={link} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between hover:shadow-md transition-shadow">
      <div>
        <p className="text-sm font-medium text-gray-500 mb-1">{title}</p>
        <p className={`text-3xl font-bold ${colorClass}`}>{value}</p>
      </div>
      <div className={`p-4 rounded-xl ${colorClass.replace('text-', 'bg-').replace('-600', '-100').replace('-500', '-50')} ${colorClass}`}>
        <Icon size={24} />
      </div>
    </Link>
  );
}

export default function Dashboard() {
  const { leads, loading } = useLeads();

  if (loading) return <div className="animate-pulse flex gap-4 flex-col"><div className="h-32 bg-gray-200 rounded-2xl w-full"></div></div>;

  const todayStr = format(new Date(), 'EEEE');

  const totalLeads = leads.length;
  const closedDeals = leads.filter(l => l.status === 'Closed').length;
  const followUps = leads.filter(l => l.status === 'Follow Up').length;
  const quotesSent = leads.filter(l => l.status === 'Quotation Sent').length;
  
  const overdueLeads = leads.filter(l => l.followUpDate && isPast(l.followUpDate) && !isToday(l.followUpDate) && l.status !== 'Closed').length;
  
  const todayFollowUps = leads.filter(l => l.followUpDate && isToday(l.followUpDate) && l.status !== 'Closed');
  const todayCalls = leads.filter(l => l.assignedDay === todayStr && l.status !== 'Closed');

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20 md:pb-0">
      <div>
        <h1 className="text-3xl font-bold text-[#092E20] mb-2">Dashboard</h1>
        <p className="text-gray-500">Welcome back. Here is your daily overview.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <StatCard title="Total Leads" value={totalLeads} icon={Users} colorClass="text-blue-600" link="/leads" />
        <StatCard title="Closed Deals" value={closedDeals} icon={CheckCircle} colorClass="text-green-600" link="/leads?status=Closed" />
        <StatCard title="Follow-Ups" value={followUps} icon={CalendarClock} colorClass="text-yellow-600" link="/follow-ups" />
        <StatCard title="Quotations" value={quotesSent} icon={Target} colorClass="text-purple-600" link="/leads?status=Quotation+Sent" />
        <StatCard title="Overdue" value={overdueLeads} icon={Clock} colorClass="text-red-500" link="/follow-ups?filter=overdue" />
        <StatCard title="Today's Calls" value={todayCalls.length} icon={PhoneCall} colorClass="text-[#092E20]" link="/calling" />
      </div>

      {todayCalls.length > 0 && (
         <div>
            <h2 className="text-xl font-bold text-[#092E20] mb-4 flex items-center gap-2"><PhoneCall size={20}/> Today's Calls ({todayStr})</h2>
            <div className="space-y-3">
               {todayCalls.slice(0, 3).map(lead => (
                 <Link key={lead.id} href={`/leads/${lead.id}`} className="block bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-[#092E20] transition-colors">
                    <div className="flex justify-between items-start">
                       <div>
                          <h3 className="font-bold text-lg text-gray-900">{lead.companyName}</h3>
                          <p className="text-gray-500">{lead.customerName}</p>
                       </div>
                       <span className={`px-3 py-1 rounded-lg text-sm font-medium ${
                         lead.status === 'New' ? 'bg-blue-50 text-blue-700' :
                         lead.status === 'Follow Up' ? 'bg-yellow-50 text-yellow-700' :
                         lead.status === 'Quotation Sent' ? 'bg-purple-50 text-purple-700' : 'bg-gray-100'
                       }`}>
                         {lead.status}
                       </span>
                    </div>
                 </Link>
               ))}
            </div>
         </div>
      )}

      {todayFollowUps.length > 0 && (
         <div>
            <h2 className="text-xl font-bold text-yellow-600 mb-4 flex items-center gap-2"><CalendarClock size={20}/> Today's Follow-Ups</h2>
            <div className="space-y-3">
               {todayFollowUps.slice(0, 3).map(lead => (
                 <Link key={lead.id} href={`/leads/${lead.id}`} className="block bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:border-yellow-600 transition-colors">
                    <div className="flex justify-between items-start">
                       <div>
                          <h3 className="font-bold text-lg text-gray-900">{lead.companyName}</h3>
                          <p className="text-gray-500">{lead.customerName}</p>
                       </div>
                       <span className="px-3 py-1 bg-yellow-50 text-yellow-700 rounded-lg text-sm font-medium">{lead.status}</span>
                    </div>
                 </Link>
               ))}
            </div>
         </div>
      )}
    </div>
  );
}
