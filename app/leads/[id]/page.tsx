export const runtime = 'edge';

'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Lead, Note } from '@/types';
import { getLead, subscribeToNotes, addNote, updateLead, deleteLead } from '@/services/leadService';
import { ArrowLeft, Phone, Mail, Globe, MessageCircle, MapPin, Building, Calendar, Edit, Trash2, Calculator } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { QuotationModal } from '@/components/quotation-modal';
import { CompanyProfileButton } from '@/components/company-profile-button';

export default function LeadDetailPage() {
  const { id } = useParams() as { id: string };
  const router = useRouter();

  const [lead, setLead] = useState<Lead | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  const [newNote, setNewNote] = useState('');
  const [addingNote, setAddingNote] = useState(false);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [noteFollowUpDate, setNoteFollowUpDate] = useState('');

  useEffect(() => {
    getLead(id).then(data => {
      setLead(data);
      setLoading(false);
    });

    const unsub = subscribeToNotes(id, (fetchedNotes) => {
      setNotes(fetchedNotes);
    });

    return unsub;
  }, [id]);

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-500">
        Loading lead details...
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="p-8 text-center text-red-500 font-medium">
        Lead not found.
      </div>
    );
  }

  const handleStatusChange = async (newStatus: any) => {
    if (!lead.id) return;

    await updateLead(lead.id, { status: newStatus });

    setLead({
      ...lead,
      status: newStatus,
    });
  };

  const handleAddNote = async () => {
    if (!newNote.trim() || !lead.id) return;

    setAddingNote(true);

    await addNote(lead.id, newNote);

    if (noteFollowUpDate) {
      const followUpTimestamp = new Date(noteFollowUpDate).getTime();

      await updateLead(lead.id, {
        followUpDate: followUpTimestamp,
        status: 'Follow Up',
      });

      setLead(prev =>
        prev
          ? {
              ...prev,
              followUpDate: followUpTimestamp,
              status: 'Follow Up',
            }
          : prev
      );

      setNoteFollowUpDate('');
    }

    setNewNote('');
    setAddingNote(false);
  };

  const handleDelete = async () => {
    if (confirm('Are you sure you want to delete this lead?')) {
      await deleteLead(id);
      router.push('/leads');
    }
  };

  const contactButtonClass =
    'flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-colors shadow-sm active:scale-95';

  const totalCallsMade = notes.filter(n => {
    const text = n.text.toLowerCase();

    return ['called', 'talked', 'call', 'spoke', 'conversation', 'reached'].some(
      kw => text.includes(kw)
    );
  }).length;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in pb-24 md:pb-8">
      <div className="flex items-center justify-between mb-2">
        <Link
          href="/leads"
          className="inline-flex items-center gap-2 text-[#092E20] font-medium hover:underline"
        >
          <ArrowLeft size={16} />
          Back to Leads
        </Link>
      </div>

      <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl flex items-center justify-between shadow-sm mt-4">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
            <Phone size={24} />
          </div>

          <div>
            <p className="font-bold text-blue-900">Total Calls Made</p>

            <p className="text-sm text-blue-700/80 font-medium">
              Extracted from {notes.length} notes
            </p>
          </div>
        </div>

        <div className="text-3xl font-black text-blue-700 px-4">
          {totalCallsMade}
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 relative">
        <div className="absolute top-6 right-6 flex gap-2">
          <Link
            href={`/leads/${id}/edit`}
            className="p-2 text-gray-400 hover:text-blue-600 bg-gray-50 rounded-xl"
          >
            <Edit size={18} />
          </Link>

          <button
            onClick={handleDelete}
            className="p-2 text-gray-400 hover:text-red-600 bg-gray-50 rounded-xl"
          >
            <Trash2 size={18} />
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-6 md:items-start mb-8">
          <div className="w-16 h-16 bg-[#092E20]/10 text-[#092E20] rounded-2xl flex items-center justify-center font-bold text-2xl uppercase">
            {lead.companyName.charAt(0)}
          </div>

          <div className="flex-1 pr-16">
            <h1 className="text-2xl md:text-3xl font-bold text-[#092E20] mb-1">
              {lead.companyName}
            </h1>

            <p className="text-gray-500 text-lg flex items-center gap-2">
              <UserIcon />
              {lead.customerName}
            </p>
          </div>
        </div>
      </div>

      {showQuoteModal && lead.id && (
        <QuotationModal
          leadId={lead.id}
          currentAmount={lead.quotationAmount}
          onClose={() => setShowQuoteModal(false)}
          onSuccess={(amount) => {
            setLead({
              ...lead,
              quotationAmount: amount,
              status: 'Quotation Sent',
              quotationSentDate: Date.now(),
            });

            setShowQuoteModal(false);
          }}
        />
      )}
    </div>
  );
}

function UserIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}
