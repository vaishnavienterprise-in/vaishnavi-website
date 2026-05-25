'use client';

export const runtime = 'edge';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { leadSchema, Lead, industries, assignedDays, leadStatuses } from '@/types';
import { getLead, updateLead } from '@/services/leadService';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function EditLeadPage() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [fDateStr, setFDateStr] = useState('');
  
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Lead>({
    resolver: zodResolver(leadSchema)
  });

  useEffect(() => {
    getLead(id).then(data => {
      if(data) {
         reset({
            ...data,
         });
         if(data.followUpDate) {
            const d = new Date(data.followUpDate);
            setFDateStr(d.toISOString().split('T')[0]);
         }
      }
      setLoading(false);
    });
  }, [id, reset]);

  const onSubmit = async (data: Lead) => {
    setSubmitting(true);
    try {
      const { id: _, createdAt, updatedAt, userId, ...leadData } = data;
      
      const payload: Partial<Lead> = { ...leadData };
      if(fDateStr) {
         payload.followUpDate = new Date(fDateStr).getTime();
      } else {
         payload.followUpDate = null;
      }
      
      await updateLead(id, payload);
      router.push(`/leads/${id}`);
    } catch (e) {
      console.error(e);
      alert('Failed to update lead');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-500">Loading lead details...</div>;

  const inputClasses = "w-full bg-white border border-gray-200 p-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#092E20]/20 focus:border-[#092E20] transition-colors";
  const labelClasses = "block text-sm font-medium text-gray-700 mb-1.5";
  const errorClasses = "text-red-500 text-xs mt-1";

  return (
    <div className="max-w-2xl mx-auto pb-24 md:pb-8">
      <Link href={`/leads/${id}`} className="inline-flex items-center gap-2 text-[#092E20] font-medium hover:underline mb-6">
         <ArrowLeft size={16} /> Back to Lead
      </Link>

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#092E20]">Edit Lead</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-5">
           <div>
             <label className={labelClasses}>Company Name *</label>
             <input {...register('companyName')} className={inputClasses} />
             {errors.companyName && <p className={errorClasses}>{errors.companyName.message}</p>}
           </div>

           <div>
             <label className={labelClasses}>Customer Name *</label>
             <input {...register('customerName')} className={inputClasses} />
             {errors.customerName && <p className={errorClasses}>{errors.customerName.message}</p>}
           </div>

           <div>
             <label className={labelClasses}>Phone Number *</label>
             <input type="tel" {...register('phoneNumber')} className={inputClasses} />
             {errors.phoneNumber && <p className={errorClasses}>{errors.phoneNumber.message}</p>}
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
             <div>
               <label className={labelClasses}>Industry</label>
               <select {...register('industry')} className={inputClasses + " bg-transparent"}>
                 {industries.map(ind => <option key={ind} value={ind}>{ind}</option>)}
               </select>
             </div>
             
             <div>
               <label className={labelClasses}>Assigned Calling Day</label>
               <select {...register('assignedDay')} className={inputClasses + " bg-transparent"}>
                 {assignedDays.map(day => <option key={day} value={day}>{day}</option>)}
               </select>
             </div>
           </div>

           <div>
             <label className={labelClasses}>Status</label>
             <select {...register('status')} className={inputClasses + " bg-transparent"}>
               {leadStatuses.map(s => <option key={s} value={s}>{s}</option>)}
             </select>
           </div>
           
           <div>
             <label className={labelClasses}>Follow-Up Date</label>
             <input 
                type="date" 
                value={fDateStr}
                onChange={e => setFDateStr(e.target.value)}
                className={inputClasses} 
             />
           </div>

           <div>
             <label className={labelClasses}>Email</label>
             <input type="email" {...register('email')} className={inputClasses} />
           </div>

           <div>
             <label className={labelClasses}>Website</label>
             <input type="url" {...register('website')} className={inputClasses} />
           </div>

           <div>
             <label className={labelClasses}>Address</label>
             <textarea {...register('address')} className={inputClasses} rows={3} />
           </div>
        </div>

        <button 
          type="submit" 
          disabled={submitting}
          className="w-full bg-[#092E20] hover:bg-[#092E20]/90 text-white font-medium py-4 rounded-xl transition-all shadow-md active:scale-[0.98] disabled:opacity-70 flex justify-center items-center"
        >
          {submitting ? 'Updating...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
}
