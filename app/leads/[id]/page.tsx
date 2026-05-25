'use client';

export const runtime = 'edge';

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

            <div className="mt-4 flex flex-wrap gap-2 text-sm">
              <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg flex items-center gap-1.5">
                <Building size={14} />
                {lead.industry}
              </span>

              <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg flex items-center gap-1.5">
                <Calendar size={14} />
                Calling: {lead.assignedDay}
              </span>

              <select
                value={lead.status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className={`px-3 py-1 rounded-lg font-semibold outline-none border-2 border-transparent focus:border-gray-200 cursor-pointer ${
                  lead.status === 'New'
                    ? 'bg-blue-50 text-blue-700'
                    : lead.status === 'Follow Up'
                    ? 'bg-yellow-50 text-yellow-700'
                    : lead.status === 'Quotation Sent'
                    ? 'bg-purple-50 text-purple-700'
                    : 'bg-green-50 text-green-700'
                }`}
              >
                <option value="New">New</option>
                <option value="Follow Up">Follow Up</option>
                <option value="Quotation Sent">Quotation Sent</option>
                <option value="Closed">Closed</option>
              </select>
            </div>

            {lead.quotationAmount && (
              <div className="mt-4 flex items-center gap-2 text-[#092E20] font-semibold bg-[#092E20]/10 px-4 py-2 rounded-xl w-fit">
                Quote Given: ₹{lead.quotationAmount.toLocaleString()}
              </div>
            )}

            {lead.companyProfileSentAt && (
              <div className="mt-2 text-sm text-gray-500 font-medium">
                Profile sent via{' '}
                {lead.companyProfileSentMethod === 'whatsapp'
                  ? 'WhatsApp'
                  : 'Email'}{' '}
                on {format(lead.companyProfileSentAt, 'MMM d, yyyy')}
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-3 flex-wrap">
          <a
            href={`tel:${lead.phoneNumber}`}
            className={`bg-[#092E20] text-white hover:bg-[#092E20]/90 ${contactButtonClass}`}
          >
            <Phone size={18} />
            Call
          </a>

          <a
            href={`https://wa.me/${lead.phoneNumber.replace(
              /[^0-9]/g,
              ''
            )}?text=${encodeURIComponent(
              'Hello from Vaishnavi Enterprise. \n\nHere is our company profile: https://vaishnavienterprise.in/company-profile.pdf'
            )}`}
            target="_blank"
            className={`bg-[#25D366] text-white hover:bg-[#25D366]/90 ${contactButtonClass}`}
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>

          {lead.email && (
            <a
              href={`mailto:${lead.email}`}
              className={`bg-blue-600 text-white hover:bg-blue-700 ${contactButtonClass}`}
            >
              <Mail size={18} />
              Email
            </a>
          )}

          <button
            onClick={() => setShowQuoteModal(true)}
            className={`bg-purple-600 text-white hover:bg-purple-700 ${contactButtonClass}`}
          >
            <Calculator size={18} />
            Quote
          </button>

          <CompanyProfileButton
            lead={lead}
            onUpdate={setLead}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white hover:bg-indigo-700 font-medium rounded-xl transition-colors shadow-sm active:scale-95"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4 mt-8 pt-8 border-t border-gray-100">
          <DetailItem
            icon={<Phone size={16} />}
            label="Phone"
            value={lead.phoneNumber}
          />

          {lead.email && (
            <DetailItem
              icon={<Mail size={16} />}
              label="Email"
              value={lead.email}
            />
          )}

          {lead.website && (
            <DetailItem
              icon={<Globe size={16} />}
              label="Website"
              value={
                <a
                  href={lead.website}
                  target="_blank"
                  className="text-blue-600 hover:underline"
                >
                  {lead.website}
                </a>
              }
            />
          )}

          {lead.address && (
            <DetailItem
              icon={<MapPin size={16} />}
              label="Address"
              value={lead.address}
            />
          )}
        </div>
      </div>

      <div className="bg-white p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-[#092E20] mb-6 flex items-center gap-2">
          Notes & Updates
        </h2>

        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <input
            type="text"
            value={newNote}
            onChange={e => setNewNote(e.target.value)}
            placeholder="Add a negotiation note, callback instruction..."
            className="flex-1 bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none focus:border-[#092E20] focus:ring-1 focus:ring-[#092E20]"
            onKeyDown={e => e.key === 'Enter' && handleAddNote()}
          />

          <div className="flex gap-3">
            <input
              type="date"
              value={noteFollowUpDate}
              onChange={e => setNoteFollowUpDate(e.target.value)}
              className="bg-gray-50 border border-gray-200 p-3 rounded-xl text-gray-500 text-sm focus:outline-none focus:border-[#092E20] focus:ring-1 focus:ring-[#092E20] w-[140px]"
              title="Schedule Follow-up Date"
            />

            <button
              onClick={handleAddNote}
              disabled={addingNote || !newNote.trim()}
              className="bg-[#092E20] text-white px-5 rounded-xl font-medium disabled:opacity-50 transition-colors"
            >
              Add
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {notes.length === 0 ? (
            <p className="text-gray-400 italic text-center py-4">
              No notes added yet.
            </p>
          ) : (
            notes.map(note => (
              <div
                key={note.id}
                className="p-4 bg-gray-50 rounded-xl border border-gray-100"
              >
                <p className="text-gray-900 whitespace-pre-wrap">
                  {note.text}
                </p>

                <p className="text-xs text-gray-500 mt-2">
                  {format(note.createdAt, 'MMM d, yyyy • h:mm a')}
                </p>
              </div>
            ))
          )}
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

function DetailItem({
  icon,
  label,
  value,
}: {
  icon: any;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-gray-400">{icon}</div>

      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">
          {label}
        </p>

        <div className="text-gray-900 font-medium">{value}</div>
      </div>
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
