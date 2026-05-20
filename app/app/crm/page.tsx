'use client';

import { useEffect, useState } from 'react';

import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  setDoc,
} from 'firebase/firestore';

import { db } from '@/lib/firebase';

interface Lead {
  id?: string;
  name: string;
  company: string;
  phone: string;
  email?: string;
  website?: string;
  address?: string;
  industry?: string;
  assignedDay?: string;
  status: string;
  followup: string;
  notes?: string[];
}

const tabs = [
  'Dashboard',
  'Calling',
  'Follow-Ups',
  'Leads',
  'Add Lead',
];

const weekdays = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const industries = [
  'FMCG Industry',
  'Pharmaceutical Industry',
  'Cosmetic & Personal Care Industry',
  'Chemical Industry',
  'Food & Beverage Industry',
  'Retail & Supermarket Industry',
  'E-Commerce Industry',
  'Dairy Industry',
  'Agro & Pesticide Industry',
  'Jewelry & Luxury Packaging Industry',
  'Manufacturing Industry',
  'Healthcare & Medical Supplies Industry',
  'Stationery & Printing Industry',
  'Paint & Lubricant Industry',
  'Home Care & Cleaning Products Industry',
  'Beverage & Bottling Industry',
  'Plastic Products Industry',
];

export default function CRMPage() {
  const [activeTab, setActiveTab] =
    useState('Dashboard');

  const [leads, setLeads] = useState<Lead[]>([]);

  const [expandedLead, setExpandedLead] =
    useState<string | null>(null);

  const [editingLead, setEditingLead] =
    useState<string | null>(null);

  const [noteInputs, setNoteInputs] =
    useState<Record<string, string>>({});

  const todayDay =
    weekdays[new Date().getDay()];

  const [selectedDay, setSelectedDay] =
    useState(todayDay);

  const [search, setSearch] = useState('');

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [address, setAddress] = useState('');
  const [industry, setIndustry] =
    useState('');

  const [assignedDay, setAssignedDay] =
    useState(todayDay);

  const [status, setStatus] =
    useState('New');

  const [followup, setFollowup] =
    useState('');

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'leads'),
      (snapshot) => {
        const data: Lead[] =
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<
              Lead,
              'id'
            >),
          }));

        setLeads(data);
      }
    );

    return () => unsubscribe();
  }, []);

  const addLead = async () => {
    if (!name || !phone) return;

    await addDoc(collection(db, 'leads'), {
      name,
      company,
      phone,
      email,
      website,
      address,
      industry,
      assignedDay,
      status,
      followup,
      notes: [],
    });

    setName('');
    setCompany('');
    setPhone('');
    setEmail('');
    setWebsite('');
    setAddress('');
    setIndustry('');
    setAssignedDay(todayDay);
    setStatus('New');
    setFollowup('');
  };

  const deleteLead = async (
    id?: string
  ) => {
    if (!id) return;

    await deleteDoc(doc(db, 'leads', id));
  };

  const updateLead = async (
    lead: Lead
  ) => {
    if (!lead.id) return;

    await setDoc(
      doc(db, 'leads', lead.id),
      lead
    );

    setEditingLead(null);
  };

  const updateLeadField = (
    id: string | undefined,
    field: keyof Lead,
    value: string
  ) => {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === id
          ? {
              ...lead,
              [field]: value,
            }
          : lead
      )
    );
  };

  const addNote = async (
    lead: Lead
  ) => {
    if (!lead.id) return;

    const note =
      noteInputs[lead.id] || '';

    if (!note.trim()) return;

    const updatedNotes = [
      ...(lead.notes || []),
      `${new Date().toLocaleString()} - ${note}`,
    ];

    await setDoc(
      doc(db, 'leads', lead.id),
      {
        ...lead,
        notes: updatedNotes,
      }
    );

    setNoteInputs((prev) => ({
      ...prev,
      [lead.id!]: '',
    }));
  };

  const getStatusColor = (
    status: string
  ) => {
    switch (status) {
      case 'New':
        return 'bg-blue-100 text-blue-700';

      case 'Follow Up':
        return 'bg-yellow-100 text-yellow-700';

      case 'Quotation Sent':
        return 'bg-purple-100 text-purple-700';

      case 'Closed':
        return 'bg-green-100 text-green-700';

      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const todayCalls = leads.filter(
    (lead) =>
      lead.assignedDay === todayDay &&
      lead.status !== 'Closed'
  );

  const todayFollowups = leads.filter(
    (lead) => {
      if (!lead.followup) return false;

      const date = new Date(
        lead.followup
      );

      return (
        weekdays[date.getDay()] ===
          todayDay &&
        lead.status !== 'Closed'
      );
    }
  );

  const overdueLeads = leads.filter(
    (lead) => {
      if (!lead.followup) return false;

      return (
        new Date(lead.followup) <
          new Date() &&
        lead.status !== 'Closed'
      );
    }
  );

  const closedDeals = leads.filter(
    (lead) =>
      lead.status === 'Closed'
  );

  const quotations = leads.filter(
    (lead) =>
      lead.status ===
      'Quotation Sent'
  );

  const renderLeadCard = (
    lead: Lead
  ) => (
    <div
      key={lead.id}
      className="bg-white rounded-3xl p-5 shadow-sm border"
    >
      <div className="flex items-start justify-between">

        <div>
          <h3 className="text-lg font-bold">
            {lead.name}
          </h3>

          <p className="text-gray-600 text-sm">
            {lead.company}
          </p>
        </div>

        <span
          className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(
            lead.status
          )}`}
        >
          {lead.status}
        </span>

      </div>

      <p className="mt-4">
        {lead.phone}
      </p>

      <p className="text-xs text-gray-500 mt-2">
        {lead.industry}
      </p>

      <div className="flex flex-wrap gap-2 mt-5">

        <a
          href={`tel:${lead.phone}`}
          className="bg-green-600 text-white px-4 py-2 rounded-xl text-sm"
        >
          Call
        </a>

        <a
          href={`https://wa.me/91${lead.phone}`}
          target="_blank"
          className="bg-green-500 text-white px-4 py-2 rounded-xl text-sm"
        >
          WhatsApp
        </a>

        <button
          onClick={() =>
            setExpandedLead(
              expandedLead === lead.id
                ? null
                : lead.id || null
            )
          }
          className="bg-[#092E20] text-white px-4 py-2 rounded-xl text-sm"
        >
          Details
        </button>

        <button
          onClick={() =>
            setEditingLead(
              editingLead === lead.id
                ? null
                : lead.id || null
            )
          }
          className="bg-yellow-500 text-white px-4 py-2 rounded-xl text-sm"
        >
          Edit
        </button>

        <button
          onClick={() =>
            deleteLead(lead.id)
          }
          className="bg-red-600 text-white px-4 py-2 rounded-xl text-sm"
        >
          Delete
        </button>

      </div>

      {expandedLead === lead.id && (

        <div className="mt-5 bg-gray-50 rounded-2xl p-4 space-y-3 text-sm">

          <p><strong>Email:</strong> {lead.email || 'Not Added'}</p>

          <p><strong>Website:</strong> {lead.website || 'Not Added'}</p>

          <p><strong>Address:</strong> {lead.address || 'Not Added'}</p>

          <p><strong>Follow-Up:</strong> {lead.followup || 'Not Set'}</p>

          <div>

            <h4 className="font-bold mb-2">
              Notes History
            </h4>

            <div className="space-y-2 mb-3">

              {(lead.notes || []).map(
                (note, index) => (
                  <div
                    key={index}
                    className="bg-white p-3 rounded-xl border text-xs"
                  >
                    {note}
                  </div>
                )
              )}

            </div>

            <div className="flex gap-2">

              <input
                value={
                  noteInputs[
                    lead.id || ''
                  ] || ''
                }
                onChange={(e) =>
                  setNoteInputs(
                    (prev) => ({
                      ...prev,
                      [lead.id || '']:
                        e.target.value,
                    })
                  )
                }
                placeholder="Add note..."
                className="border p-2 rounded-xl flex-1"
              />

              <button
                onClick={() =>
                  addNote(lead)
                }
                className="bg-[#092E20] text-white px-4 rounded-xl"
              >
                Save
              </button>

            </div>

          </div>

        </div>

      )}

      {editingLead === lead.id && (

        <div className="mt-5 bg-gray-50 rounded-2xl p-4 space-y-3">

          <input
            value={lead.name}
            onChange={(e) =>
              updateLeadField(
                lead.id,
                'name',
                e.target.value
              )
            }
            className="border p-3 rounded-xl w-full"
          />

          <input
            value={lead.company}
            onChange={(e) =>
              updateLeadField(
                lead.id,
                'company',
                e.target.value
              )
            }
            className="border p-3 rounded-xl w-full"
          />

          <input
            value={lead.phone}
            onChange={(e) =>
              updateLeadField(
                lead.id,
                'phone',
                e.target.value
              )
            }
            className="border p-3 rounded-xl w-full"
          />

          <input
            value={lead.email || ''}
            onChange={(e) =>
              updateLeadField(
                lead.id,
                'email',
                e.target.value
              )
            }
            className="border p-3 rounded-xl w-full"
          />

          <input
            type="date"
            value={lead.followup}
            onChange={(e) =>
              updateLeadField(
                lead.id,
                'followup',
                e.target.value
              )
            }
            className="border p-3 rounded-xl w-full"
          />

          <select
            value={lead.status}
            onChange={(e) =>
              updateLeadField(
                lead.id,
                'status',
                e.target.value
              )
            }
            className="border p-3 rounded-xl w-full"
          >
            <option>New</option>
            <option>Follow Up</option>
            <option>Quotation Sent</option>
            <option>Closed</option>
          </select>

          <button
            onClick={() =>
              updateLead(lead)
            }
            className="bg-[#092E20] text-white px-4 py-3 rounded-xl w-full"
          >
            Save Changes
          </button>

        </div>

      )}

    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="sticky top-0 z-50 bg-white border-b">

        <div className="max-w-7xl mx-auto px-4 py-4">

          <h1 className="text-3xl font-bold text-[#092E20]">
            Vaishnavi CRM
          </h1>

          <div className="flex gap-3 overflow-x-auto mt-5 pb-2">

            {tabs.map((tab) => (

              <button
                key={tab}
                onClick={() =>
                  setActiveTab(tab)
                }
                className={`px-5 py-3 rounded-2xl whitespace-nowrap text-sm font-semibold ${
                  activeTab === tab
                    ? 'bg-[#092E20] text-white'
                    : 'bg-gray-200 text-gray-700'
                }`}
              >
                {tab}
              </button>

            ))}

          </div>

        </div>

      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-6">

        {activeTab ===
          'Dashboard' && (

          <div className="space-y-8">

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

              <div className="bg-white rounded-3xl p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                  Today Calls
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {todayCalls.length}
                </h2>
              </div>

              <div className="bg-white rounded-3xl p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                  Follow-Ups
                </p>

                <h2 className="text-3xl font-bold mt-2 text-yellow-600">
                  {todayFollowups.length}
                </h2>
              </div>

              <div className="bg-white rounded-3xl p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                  Overdue
                </p>

                <h2 className="text-3xl font-bold mt-2 text-red-600">
                  {overdueLeads.length}
                </h2>
              </div>

              <div className="bg-white rounded-3xl p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                  Quotations
                </p>

                <h2 className="text-3xl font-bold mt-2 text-purple-600">
                  {quotations.length}
                </h2>
              </div>

              <div className="bg-white rounded-3xl p-5 shadow-sm">
                <p className="text-sm text-gray-500">
                  Closed
                </p>

                <h2 className="text-3xl font-bold mt-2 text-green-600">
                  {closedDeals.length}
                </h2>
              </div>

            </div>

          </div>

        )}

      </div>

    </div>
  );
}
