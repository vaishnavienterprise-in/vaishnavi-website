'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  leadSchema,
  Lead,
  industries,
  assignedDays,
  leadStatuses,
} from '@/types';

import { createLead } from '@/services/leadService';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

export default function AddLeadPage() {
  const router = useRouter();

  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Lead>({
    resolver: zodResolver(leadSchema),

    defaultValues: {
      status: 'New',
      notesHistory: [],
      industry: 'Manufacturing',
      assignedDay: 'Monday',
      email: '',
      website: '',
      address: '',
    },
  });

  const onSubmit = async (data: Lead) => {
    setSubmitting(true);

    try {
      const cleanedData = {
        customerName: data.customerName || '',
        companyName: data.companyName || '',
        phoneNumber: data.phoneNumber || '',
        email: data.email || '',
        website: data.website || '',
        address: data.address || '',
        industry: data.industry,
        assignedDay: data.assignedDay,
        status: data.status,
        followUpDate: data.followUpDate || null,
        quotationAmount: data.quotationAmount || null,
        paymentTerms: data.paymentTerms || '',
        additionalItems: data.additionalItems || [],
        companyProfileSentAt:
          data.companyProfileSentAt || null,
        companyProfileSentMethod:
          data.companyProfileSentMethod || '',
        quotationSentDate:
          data.quotationSentDate || null,
        expectedClosingDate:
          data.expectedClosingDate || null,
        notesHistory: [],
      };

      console.log('Submitting lead:', cleanedData);

      const newId = await createLead(cleanedData);

      console.log('Lead created:', newId);

      if (newId) {
        router.push(`/leads/${newId}`);
      } else {
        alert('Lead creation failed');
      }
    } catch (e: any) {
      console.error('FULL ERROR:', e);

      alert(
        e?.message ||
          JSON.stringify(e) ||
          'Failed to add lead'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClasses =
    'w-full bg-white border border-gray-200 p-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#092E20]/20 focus:border-[#092E20] transition-colors';

  const labelClasses =
    'block text-sm font-medium text-gray-700 mb-1.5';

  const errorClasses =
    'text-red-500 text-xs mt-1';

  return (
    <div className="max-w-2xl mx-auto pb-24 md:pb-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#092E20]">
          Add New Lead
        </h1>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6"
      >
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-5">
          
          <div>
            <label className={labelClasses}>
              Company Name *
            </label>

            <input
              {...register('companyName')}
              placeholder="e.g. Vaishnavi Enterprise"
              className={inputClasses}
            />

            {errors.companyName && (
              <p className={errorClasses}>
                {errors.companyName.message}
              </p>
            )}
          </div>

          <div>
            <label className={labelClasses}>
              Customer Name *
            </label>

            <input
              {...register('customerName')}
              placeholder="Contact Person Name"
              className={inputClasses}
            />

            {errors.customerName && (
              <p className={errorClasses}>
                {errors.customerName.message}
              </p>
            )}
          </div>

          <div>
            <label className={labelClasses}>
              Phone Number *
            </label>

            <input
              type="tel"
              {...register('phoneNumber')}
              placeholder="+91 xxxxxxxxxx"
              className={inputClasses}
            />

            {errors.phoneNumber && (
              <p className={errorClasses}>
                {errors.phoneNumber.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            <div>
              <label className={labelClasses}>
                Industry
              </label>

              <select
                {...register('industry')}
                className={
                  inputClasses + ' bg-transparent'
                }
              >
                {industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClasses}>
                Assigned Calling Day
              </label>

              <select
                {...register('assignedDay')}
                className={
                  inputClasses + ' bg-transparent'
                }
              >
                {assignedDays.map((day) => (
                  <option key={day} value={day}>
                    {day}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <div>
            <label className={labelClasses}>
              Email (Optional)
            </label>

            <input
              type="email"
              {...register('email')}
              placeholder="email@company.com"
              className={inputClasses}
            />
          </div>

          <div>
            <label className={labelClasses}>
              Initial Status
            </label>

            <select
              {...register('status')}
              className={
                inputClasses + ' bg-transparent'
              }
            >
              {leadStatuses.map((status) => (
                <option
                  key={status}
                  value={status}
                >
                  {status}
                </option>
              ))}
            </select>
          </div>

        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#092E20] hover:bg-[#092E20]/90 text-white font-medium py-4 rounded-xl transition-all shadow-md active:scale-[0.98] disabled:opacity-70 flex justify-center items-center"
        >
          {submitting
            ? 'Creating...'
            : 'Create Lead'}
        </button>
      </form>
    </div>
  );
}
