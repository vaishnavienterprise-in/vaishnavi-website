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

      return (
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

      </div>

      {expandedLead === lead.id && (
        <div className="mt-5 bg-gray-50 rounded-2xl p-4 text-sm space-y-3">

          <p>
            <strong>Email:</strong>{' '}
            {lead.email || 'Not Added'}
          </p>

          <p>
            <strong>Address:</strong>{' '}
            {lead.address || 'Not Added'}
          </p>

          <p>
            <strong>Industry:</strong>{' '}
            {lead.industry || 'Not Added'}
          </p>

          <p>
            <strong>Follow-Up:</strong>{' '}
            {lead.followup || 'Not Set'}
          </p>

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

        {activeTab === 'Dashboard' && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

            <div className="bg-white rounded-3xl p-5">
              <p className="text-sm text-gray-500">
                Today Calls
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {todayCalls.length}
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-5">
              <p className="text-sm text-gray-500">
                Follow-Ups
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {todayFollowups.length}
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-5">
              <p className="text-sm text-gray-500">
                Overdue
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {overdueLeads.length}
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-5">
              <p className="text-sm text-gray-500">
                Quotations
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {quotations.length}
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-5">
              <p className="text-sm text-gray-500">
                Closed
              </p>

              <h2 className="text-3xl font-bold mt-2">
                {closedDeals.length}
              </h2>
            </div>

          </div>
        )}

        {activeTab === 'Calling' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {todayCalls.map(renderLeadCard)}
          </div>
        )}

        {activeTab === 'Follow-Ups' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {todayFollowups.map(renderLeadCard)}
          </div>
        )}

        {activeTab === 'Leads' && (
          <div>

            <input
              placeholder="Search Leads..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="border p-3 rounded-2xl w-full mb-6"
            />

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

              {leads
                .filter((lead) =>
                  lead.name
                    .toLowerCase()
                    .includes(
                      search.toLowerCase()
                    )
                )
                .map(renderLeadCard)}

            </div>

          </div>
        )}

        {activeTab === 'Add Lead' && (
          <div className="bg-white rounded-3xl p-6 shadow-sm">

            <div className="grid md:grid-cols-2 gap-4">

              <input
                placeholder="Customer Name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                className="border p-3 rounded-2xl"
              />

              <input
                placeholder="Company Name"
                value={company}
                onChange={(e) =>
                  setCompany(e.target.value)
                }
                className="border p-3 rounded-2xl"
              />

              <input
                placeholder="Phone"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                className="border p-3 rounded-2xl"
              />

              <input
                placeholder="Email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="border p-3 rounded-2xl"
              />

              <select
                value={industry}
                onChange={(e) =>
                  setIndustry(e.target.value)
                }
                className="border p-3 rounded-2xl"
              >
                <option>
                  Select Industry
                </option>

                {industries.map((item) => (
                  <option key={item}>
                    {item}
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={followup}
                onChange={(e) =>
                  setFollowup(e.target.value)
                }
                className="border p-3 rounded-2xl"
              />

            </div>

            <button
              onClick={addLead}
              className="mt-6 bg-[#092E20] text-white px-6 py-3 rounded-2xl"
            >
              Add Lead
            </button>

          </div>
        )}

      </div>

    </div>
  );
}
