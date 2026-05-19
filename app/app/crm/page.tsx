'use client';

import { useState, useEffect } from 'react';

import {
  collection,
  addDoc,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc,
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
  status: string;
  followup: string;
  notes?: string[];
}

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
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState('');

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [address, setAddress] = useState('');
  const [industry, setIndustry] = useState('');
  const [status, setStatus] = useState('New');
  const [followup, setFollowup] = useState('');
  const [note, setNote] = useState('');

  const [editingLead, setEditingLead] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'leads'),
      (snapshot) => {
        const leadsData: Lead[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...(doc.data() as Omit<Lead, 'id'>),
        }));

        setLeads(leadsData);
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
    setStatus('New');
    setFollowup('');
  };

  const deleteLead = async (id?: string) => {
    if (!id) return;

    await deleteDoc(doc(db, 'leads', id));
  };

  const updateLead = async (lead: Lead) => {
    if (!lead.id) return;

    await setDoc(doc(db, 'leads', lead.id), lead);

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
          ? { ...lead, [field]: value }
          : lead
      )
    );
  };

  const addNote = async (lead: Lead) => {
    if (!note || !lead.id) return;

    const currentNotes = lead.notes || [];

    const newNote = `${new Date().toLocaleDateString()} - ${note}`;

    await updateDoc(doc(db, 'leads', lead.id), {
      notes: [...currentNotes, newNote],
    });

    setNote('');
  };

  const filteredLeads = leads.filter((lead) =>
    lead.name.toLowerCase().includes(search.toLowerCase()) ||
    lead.company.toLowerCase().includes(search.toLowerCase()) ||
    lead.phone.includes(search) ||
    (lead.email || '').toLowerCase().includes(search.toLowerCase()) ||
    (lead.website || '').toLowerCase().includes(search.toLowerCase()) ||
    (lead.address || '').toLowerCase().includes(search.toLowerCase()) ||
    (lead.industry || '').toLowerCase().includes(search.toLowerCase())
  );

  const totalLeads = leads.length;

  const newLeads = leads.filter(
    (lead) => lead.status === 'New'
  ).length;

  const quotationLeads = leads.filter(
    (lead) => lead.status === 'Quotation Sent'
  ).length;

  const followupLeads = leads.filter(
    (lead) => lead.status === 'Follow Up'
  ).length;

  const closedLeads = leads.filter(
    (lead) => lead.status === 'Closed'
  ).length;

  const today = new Date().toISOString().split('T')[0];

  const overdueLeads = leads.filter(
    (lead) =>
      lead.followup &&
      lead.followup < today &&
      lead.status !== 'Closed'
  ).length;

  const todayFollowups = leads.filter(
    (lead) =>
      lead.followup === today &&
      lead.status !== 'Closed'
  ).length;

  const getLeadCardColor = (lead: Lead) => {
    if (
      lead.followup &&
      lead.followup < today &&
      lead.status !== 'Closed'
    ) {
      return 'border-l-8 border-red-500 bg-red-50';
    }

    if (
      lead.followup === today &&
      lead.status !== 'Closed'
    ) {
      return 'border-l-8 border-yellow-500 bg-yellow-50';
    }

    return 'bg-white';
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-[#092E20] mb-8">
          Vaishnavi Enterprise CRM
        </h1>

        {/* DASHBOARD */}

        <div className="grid md:grid-cols-7 gap-4 mb-8">

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-gray-500 text-sm">
              Total Leads
            </h2>

            <p className="text-3xl font-bold mt-2">
              {totalLeads}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-gray-500 text-sm">
              New Leads
            </h2>

            <p className="text-3xl font-bold mt-2">
              {newLeads}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-gray-500 text-sm">
              Follow Up
            </h2>

            <p className="text-3xl font-bold mt-2">
              {followupLeads}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-gray-500 text-sm">
              Quotation Sent
            </h2>

            <p className="text-3xl font-bold mt-2">
              {quotationLeads}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-6">
            <h2 className="text-gray-500 text-sm">
              Closed Deals
            </h2>

            <p className="text-3xl font-bold mt-2">
              {closedLeads}
            </p>
          </div>

          <div className="bg-red-100 rounded-2xl shadow p-6">
            <h2 className="text-red-700 text-sm font-semibold">
              Overdue
            </h2>

            <p className="text-3xl font-bold mt-2 text-red-700">
              {overdueLeads}
            </p>
          </div>

          <div className="bg-yellow-100 rounded-2xl shadow p-6">
            <h2 className="text-yellow-700 text-sm font-semibold">
              Today
            </h2>

            <p className="text-3xl font-bold mt-2 text-yellow-700">
              {todayFollowups}
            </p>
          </div>

        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-6">

          <input
            placeholder="Search Leads..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border p-3 rounded-xl"
          />

        </div>

        <div className="bg-white rounded-2xl shadow p-6 mb-10">

          <div className="grid md:grid-cols-2 gap-4">

            <input
              placeholder="Customer Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="border p-3 rounded-xl"
            />

            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="border p-3 rounded-xl"
            >
              <option value="">Select Industry</option>

              {industries.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}

            </select>

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="border p-3 rounded-xl"
            >
              <option>New</option>
              <option>Quotation Sent</option>
              <option>Follow Up</option>
              <option>Closed</option>
            </select>

            <input
              type="date"
              value={followup}
              onChange={(e) => setFollowup(e.target.value)}
              className="border p-3 rounded-xl"
            />

          </div>

          <button
            onClick={addLead}
            className="mt-6 bg-[#092E20] text-white px-6 py-3 rounded-xl"
          >
            Add Lead
          </button>

        </div>

        <div className="space-y-4">

          {filteredLeads.map((lead) => (

            <div
              key={lead.id}
              className={`rounded-2xl shadow p-6 ${getLeadCardColor(lead)}`}
            >

              <div className="flex justify-between items-center mb-4">

                <div className="flex gap-2 flex-wrap">

                  {lead.followup &&
                    lead.followup < today &&
                    lead.status !== 'Closed' && (
                      <span className="bg-red-600 text-white px-3 py-1 rounded-full text-sm">
                        Overdue Follow-Up
                      </span>
                    )}

                  {lead.followup === today &&
                    lead.status !== 'Closed' && (
                      <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm">
                        Follow-Up Today
                      </span>
                    )}

                </div>

              </div>

              <div className="grid md:grid-cols-2 gap-4">

                <input
                  value={lead.name}
                  disabled={editingLead !== lead.id}
                  onChange={(e) =>
                    updateLeadField(lead.id, 'name', e.target.value)
                  }
                  className="border p-3 rounded-xl"
                />

                <input
                  value={lead.company}
                  disabled={editingLead !== lead.id}
                  onChange={(e) =>
                    updateLeadField(lead.id, 'company', e.target.value)
                  }
                  className="border p-3 rounded-xl"
                />

                <input
                  value={lead.phone}
                  disabled={editingLead !== lead.id}
                  onChange={(e) =>
                    updateLeadField(lead.id, 'phone', e.target.value)
                  }
                  className="border p-3 rounded-xl"
                />

                <input
                  value={lead.email || ''}
                  disabled={editingLead !== lead.id}
                  onChange={(e) =>
                    updateLeadField(lead.id, 'email', e.target.value)
                  }
                  className="border p-3 rounded-xl"
                />

                <input
                  value={lead.website || ''}
                  disabled={editingLead !== lead.id}
                  onChange={(e) =>
                    updateLeadField(lead.id, 'website', e.target.value)
                  }
                  className="border p-3 rounded-xl"
                />

                <input
                  value={lead.address || ''}
                  disabled={editingLead !== lead.id}
                  onChange={(e) =>
                    updateLeadField(lead.id, 'address', e.target.value)
                  }
                  className="border p-3 rounded-xl"
                />

                <select
                  value={lead.industry || ''}
                  disabled={editingLead !== lead.id}
                  onChange={(e) =>
                    updateLeadField(lead.id, 'industry', e.target.value)
                  }
                  className="border p-3 rounded-xl"
                >
                  <option value="">Select Industry</option>

                  {industries.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}

                </select>

                <select
                  value={lead.status}
                  disabled={editingLead !== lead.id}
                  onChange={(e) =>
                    updateLeadField(lead.id, 'status', e.target.value)
                  }
                  className="border p-3 rounded-xl"
                >
                  <option>New</option>
                  <option>Quotation Sent</option>
                  <option>Follow Up</option>
                  <option>Closed</option>
                </select>

                <input
                  type="date"
                  value={lead.followup}
                  disabled={editingLead !== lead.id}
                  onChange={(e) =>
                    updateLeadField(lead.id, 'followup', e.target.value)
                  }
                  className="border p-3 rounded-xl"
                />

              </div>

              <div className="flex flex-wrap gap-3 mt-6">

                <a
                  href={`tel:${lead.phone}`}
                  className="bg-green-600 text-white px-4 py-2 rounded-xl"
                >
                  Call
                </a>

                <a
                  href={`https://wa.me/91${lead.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-green-500 text-white px-4 py-2 rounded-xl"
                >
                  WhatsApp
                </a>

                {editingLead === lead.id ? (

                  <button
                    onClick={() => updateLead(lead)}
                    className="bg-blue-600 text-white px-4 py-2 rounded-xl"
                  >
                    Save
                  </button>

                ) : (

                  <button
                    onClick={() => setEditingLead(lead.id || null)}
                    className="bg-yellow-500 text-white px-4 py-2 rounded-xl"
                  >
                    Edit
                  </button>

                )}

                <button
                  onClick={() => deleteLead(lead.id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-xl"
                >
                  Delete
                </button>

              </div>

              <div className="border-t pt-4 mt-6">

                <h3 className="font-bold mb-3">
                  Notes History
                </h3>

                <div className="space-y-2 mb-4">

                  {lead.notes && lead.notes.length > 0 ? (
                    lead.notes.map((n, index) => (
                      <div
                        key={index}
                        className="bg-gray-100 p-3 rounded-xl text-sm"
                      >
                        {n}
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">
                      No notes added
                    </p>
                  )}

                </div>

                <div className="flex gap-3">

                  <input
                    placeholder="Add call notes..."
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    className="flex-1 border p-3 rounded-xl"
                  />

                  <button
                    onClick={() => addNote(lead)}
                    className="bg-[#092E20] text-white px-4 py-2 rounded-xl"
                  >
                    Save Note
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}
