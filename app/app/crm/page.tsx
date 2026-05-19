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

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-[#092E20] mb-8">
          Vaishnavi Enterprise CRM
        </h1>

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

            <input
              placeholder="Industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="border p-3 rounded-xl"
            />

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
              className="bg-white rounded-2xl shadow p-6"
            >

              <div className="flex flex-col gap-4">

                <div>

                  {editingLead === lead.id ? (

                    <input
                      value={lead.name}
                      onChange={(e) => {
                        setLeads((prev) =>
                          prev.map((l) =>
                            l.id === lead.id
                              ? { ...l, name: e.target.value }
                              : l
                          )
                        );
                      }}
                      className="border p-2 rounded-xl w-full"
                    />

                  ) : (

                    <h2 className="text-2xl font-semibold">
                      {lead.name}
                    </h2>

                  )}

                  <p>{lead.company}</p>

                  <p>{lead.phone}</p>

                  {lead.email && (
                    <p>Email: {lead.email}</p>
                  )}

                  {lead.website && (
                    <p>
                      Website:{' '}
                      <a
                        href={
                          lead.website.startsWith('http')
                            ? lead.website
                            : `https://${lead.website}`
                        }
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 underline"
                      >
                        {lead.website}
                      </a>
                    </p>
                  )}

                  {lead.address && (
                    <p>Address: {lead.address}</p>
                  )}

                  {lead.industry && (
                    <p>Industry: {lead.industry}</p>
                  )}

                  <p className="mt-2">
                    Status:
                    <span className="font-semibold ml-2">
                      {lead.status}
                    </span>
                  </p>

                  <p>
                    Follow Up:
                    <span className="font-semibold ml-2">
                      {lead.followup || 'Not Set'}
                    </span>
                  </p>

                </div>

                <div className="flex flex-wrap gap-3">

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

                  <a
                    href={`https://wa.me/91${lead.phone}?text=${encodeURIComponent(
                      `Hello ${lead.name},

Sharing Vaishnavi Enterprise company profile:

https://vaishnavienterprise.in/company-profile.pdf`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#092E20] text-white px-4 py-2 rounded-xl"
                  >
                    Send Intro
                  </a>

                  <a
                    href={`https://wa.me/91${lead.phone}?text=${encodeURIComponent(
                      `Hello ${lead.name},

Sharing your quotation from Vaishnavi Enterprise. Download here:

https://vaishnavienterprise.in/quotation-template.pdf`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white px-4 py-2 rounded-xl"
                  >
                    Send Quotation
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

                <div className="border-t pt-4">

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

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}
