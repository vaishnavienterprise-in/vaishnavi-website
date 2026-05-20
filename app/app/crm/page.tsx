'use client';

import { useState, useEffect } from 'react';

import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  setDoc,
  deleteDoc,
  updateDoc,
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

  const [noteInput, setNoteInput] =
    useState('');

  const [selectedDay, setSelectedDay] =
    useState('Monday');

  const [search, setSearch] = useState('');

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [address, setAddress] = useState('');
  const [industry, setIndustry] = useState('');
  const [assignedDay, setAssignedDay] =
    useState('Monday');

  const [status, setStatus] =
    useState('New');

  const [followup, setFollowup] =
    useState('');

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'leads'),
      (snapshot) => {
        const leadsData: Lead[] =
          snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<
              Lead,
              'id'
            >),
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
    setAssignedDay('Monday');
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
    if (!lead.id || !noteInput) return;

    const currentNotes =
      lead.notes || [];

    const newNote = `${new Date().toLocaleString()} - ${noteInput}`;

    await updateDoc(
      doc(db, 'leads', lead.id),
      {
        notes: [...currentNotes, newNote],
      }
    );

    setNoteInput('');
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

  const totalLeads = leads.length;

  const followupLeads = leads.filter(
    (lead) => lead.followup
  );

  const assignedLeads = leads.filter(
    (lead) =>
      lead.assignedDay === selectedDay
  );

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="sticky top-0 bg-white border-b z-50">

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
                className={`px-5 py-3 rounded-2xl text-sm whitespace-nowrap font-semibold ${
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

      <div className="max-w-7xl mx-auto p-4">

        {activeTab === 'Dashboard' && (

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            <div className="bg-white p-6 rounded-3xl shadow">
              <p>Total Leads</p>
              <h2 className="text-3xl font-bold mt-2">
                {totalLeads}
              </h2>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow">
              <p>Follow-Ups</p>
              <h2 className="text-3xl font-bold mt-2">
                {followupLeads.length}
              </h2>
            </div>

          </div>

        )}

        {activeTab === 'Calling' && (

          <div>

            <div className="bg-white p-6 rounded-3xl shadow mb-8">

              <select
                value={selectedDay}
                onChange={(e) =>
                  setSelectedDay(
                    e.target.value
                  )
                }
                className="border p-3 rounded-2xl"
              >
                {weekdays.map((day) => (
                  <option key={day}>
                    {day}
                  </option>
                ))}
              </select>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

              {assignedLeads.map((lead) => (

                <div
                  key={lead.id}
                  className="bg-white rounded-3xl p-5 shadow"
                >

                  <div className="flex items-start justify-between">

                    <div>

                      <h2 className="text-xl font-bold">
                        {lead.name}
                      </h2>

                      <p className="text-sm text-gray-500">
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

                  <div className="flex gap-2 flex-wrap mt-5">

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
                          expandedLead ===
                            lead.id
                            ? null
                            : lead.id ||
                                null
                        )
                      }
                      className="bg-[#092E20] text-white px-4 py-2 rounded-xl text-sm"
                    >
                      Details
                    </button>

                  </div>

                  {expandedLead ===
                    lead.id && (

                    <div className="mt-5 bg-gray-50 rounded-2xl p-4 space-y-3">

                      <p>
                        <strong>Email:</strong>{' '}
                        {lead.email ||
                          'Not Added'}
                      </p>

                      <p>
                        <strong>Website:</strong>{' '}
                        {lead.website ||
                          'Not Added'}
                      </p>

                      <p>
                        <strong>Address:</strong>{' '}
                        {lead.address ||
                          'Not Added'}
                      </p>

                      <p>
                        <strong>Industry:</strong>{' '}
                        {lead.industry ||
                          'Not Added'}
                      </p>

                      <p>
                        <strong>Follow-Up:</strong>{' '}
                        {lead.followup ||
                          'Not Set'}
                      </p>

                      <div className="border-t pt-4">

                        <h3 className="font-bold mb-3">
                          Communication Notes
                        </h3>

                        <div className="space-y-2">

                          {lead.notes &&
                          lead.notes.length >
                            0 ? (
                            lead.notes.map(
                              (
                                note,
                                index
                              ) => (

                                <div
                                  key={index}
                                  className="bg-white border rounded-xl p-3 text-sm"
                                >
                                  {note}
                                </div>

                              )
                            )
                          ) : (
                            <p className="text-sm text-gray-500">
                              No notes yet
                            </p>
                          )}

                        </div>

                        <textarea
                          placeholder="Add communication note..."
                          value={noteInput}
                          onChange={(e) =>
                            setNoteInput(
                              e.target.value
                            )
                          }
                          className="border rounded-xl p-3 w-full mt-4"
                        />

                        <button
                          onClick={() =>
                            addNote(
                              lead
                            )
                          }
                          className="mt-3 bg-[#092E20] text-white px-4 py-2 rounded-xl"
                        >
                          Save Note
                        </button>

                      </div>

                    </div>

                  )}

                </div>

              ))}

            </div>

          </div>

        )}

      </div>

    </div>
  );
}
