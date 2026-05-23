'use client';

export const runtime = 'edge';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function EditLeadPage() {
  const { id } = useParams() as { id: string };
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log('Editing lead:', id);
  }, [id]);

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-3xl font-bold text-[#092E20] mb-6">
          Edit Lead
        </h1>

        <p className="text-gray-600 mb-6">
          Lead ID: {id}
        </p>

        <button
          onClick={() => router.push('/leads')}
          className="bg-[#092E20] text-white px-6 py-3 rounded-xl"
        >
          Back to Leads
        </button>
      </div>
    </div>
  );
}
