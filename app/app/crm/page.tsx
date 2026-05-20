'use client';

import { useEffect, useState } from 'react';

import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  deleteDoc,
  setDoc,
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
  'Food & Beverage Industry',
  'Chemical Industry',
  'Manufacturing Industry',
  'Healthcare Industry',
];

export default function CRMPage() {
  const [activeTab, setActiveTab] =
    useState('Dashboard');

  const [leads, setLeads] = useState<Lead[]>([]);

  const [expandedLead, setExpandedLead] =
    useState<string | null>(null);

  const [editingLead, setEditingLead] =
    useState<string | null>(null);

  const [search, setSearch] = useState('');

  const [selectedDay, setSelectedDay] =
    useState('Monday');

  const [noteInput, setNoteInput] =
    useState('');

  const [name, setName] = useState('');
  const [company, setCompany] =
    useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] =
    useState('');
  const [address, setAddress] =
    useState('');
  const [industry, setIndustry] =
    useState('');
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

  const assignedLeads = leads.filter(
    (lead) =>
      lead.assignedDay === selectedDay
  );

  const followupLeads = leads.filter(
    (lead) => lead.followup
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
                {leads.length}
              </h2>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow">
              <p>Follow Ups</p>
              <h2 className="text-3xl font-bold mt-2">
                {followupLeads.length}
              </h2>
            </div>

          </div>

        )}

        {activeTab === 'Calling' && (

          <div>

            <select
              value={selectedDay}
              onChange={(e) =>
                setSelectedDay(
                  e.target.value
                )
              }
              className="border p-3 rounded-xl mb-6"
            >
              {weekdays.map((day) => (
                <option key={day}>
                  {day}
                </option>
              ))}
            </select>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

              {assignedLeads.map((lead) => (

                <LeadCard
                  key={lead.id}
                  lead={lead}
                  expandedLead={expandedLead}
                  setExpandedLead={
                    setExpandedLead
                  }
                  editingLead={editingLead}
                  setEditingLead={
                    setEditingLead
                  }
                  updateLeadField={
                    updateLeadField
                  }
                  updateLead={updateLead}
                  deleteLead={deleteLead}
                  addNote={addNote}
                  noteInput={noteInput}
                  setNoteInput={setNoteInput}
                  getStatusColor={
                    getStatusColor
                  }
                />

              ))}

            </div>

          </div>

        )}

        {activeTab === 'Follow-Ups' && (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

            {followupLeads.map((lead) => (

              <LeadCard
                key={lead.id}
                lead={lead}
                expandedLead={expandedLead}
                setExpandedLead={
                  setExpandedLead
                }
                editingLead={editingLead}
                setEditingLead={
                  setEditingLead
                }
                updateLeadField={
                  updateLeadField
                }
                updateLead={updateLead}
                deleteLead={deleteLead}
                addNote={addNote}
                noteInput={noteInput}
                setNoteInput={setNoteInput}
                getStatusColor={
                  getStatusColor
                }
              />

            ))}

          </div>

        )}

        {activeTab === 'Leads' && (

          <div>

            <input
              placeholder="Search leads..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="border p-3 rounded-xl w-full mb-6"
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
                .map((lead) => (

                  <LeadCard
                    key={lead.id}
                    lead={lead}
                    expandedLead={
                      expandedLead
                    }
                    setExpandedLead={
                      setExpandedLead
                    }
                    editingLead={
                      editingLead
                    }
                    setEditingLead={
                      setEditingLead
                    }
                    updateLeadField={
                      updateLeadField
                    }
                    updateLead={
                      updateLead
                    }
                    deleteLead={
                      deleteLead
                    }
                    addNote={addNote}
                    noteInput={
                      noteInput
                    }
                    setNoteInput={
                      setNoteInput
                    }
                    getStatusColor={
                      getStatusColor
                    }
                  />

                ))}

            </div>

          </div>

        )}

        {activeTab === 'Add Lead' && (

          <div className="bg-white rounded-3xl shadow p-6">

            <div className="grid md:grid-cols-2 gap-4">

              <input
                placeholder="Customer Name"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                className="border p-3 rounded-xl"
              />

              <input
                placeholder="Company"
                value={company}
                onChange={(e) =>
                  setCompany(
                    e.target.value
                  )
                }
                className="border p-3 rounded-xl"
              />

              <input
                placeholder="Phone"
                value={phone}
                onChange={(e) =>
                  setPhone(
                    e.target.value
                  )
                }
                className="border p-3 rounded-xl"
              />

              <input
                placeholder="Email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                className="border p-3 rounded-xl"
              />

              <input
                placeholder="Website"
                value={website}
                onChange={(e) =>
                  setWebsite(
                    e.target.value
                  )
                }
                className="border p-3 rounded-xl"
              />

              <input
                placeholder="Address"
                value={address}
                onChange={(e) =>
                  setAddress(
                    e.target.value
                  )
                }
                className="border p-3 rounded-xl"
              />

              <select
                value={industry}
                onChange={(e) =>
                  setIndustry(
                    e.target.value
                  )
                }
                className="border p-3 rounded-xl"
              >
                <option>
                  Select Industry
                </option>

                {industries.map(
                  (item) => (
                    <option
                      key={item}
                    >
                      {item}
                    </option>
                  )
                )}

              </select>

              <select
                value={assignedDay}
                onChange={(e) =>
                  setAssignedDay(
                    e.target.value
                  )
                }
                className="border p-3 rounded-xl"
              >
                {weekdays.map((day) => (
                  <option key={day}>
                    {day}
                  </option>
                ))}
              </select>

              <select
                value={status}
                onChange={(e) =>
                  setStatus(
                    e.target.value
                  )
                }
                className="border p-3 rounded-xl"
              >
                <option>New</option>
                <option>
                  Follow Up
                </option>
                <option>
                  Quotation Sent
                </option>
                <option>Closed</option>
              </select>

              <input
                type="date"
                value={followup}
                onChange={(e) =>
                  setFollowup(
                    e.target.value
                  )
                }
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

        )}

      </div>

    </div>
  );
}

function LeadCard({
  lead,
  expandedLead,
  setExpandedLead,
  editingLead,
  setEditingLead,
  updateLeadField,
  updateLead,
  deleteLead,
  addNote,
  noteInput,
  setNoteInput,
  getStatusColor,
}: any) {
  return (
    <div className="bg-white rounded-3xl shadow p-5">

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
              expandedLead === lead.id
                ? null
                : lead.id
            )
          }
          className="bg-[#092E20] text-white px-4 py-2 rounded-xl text-sm"
        >
          Details
        </button>

        <button
          onClick={() =>
            setEditingLead(lead.id)
          }
          className="bg-yellow-500 text-white px-4 py-2 rounded-xl text-sm"
        >
          Edit
        </button>

      </div>

      {expandedLead === lead.id && (

        <div className="mt-5 border-t pt-4 space-y-3">

          <p>Email: {lead.email}</p>
          <p>Website: {lead.website}</p>
          <p>Industry: {lead.industry}</p>
          <p>Address: {lead.address}</p>
          <p>Follow Up: {lead.followup}</p>

          <div>

            <h3 className="font-bold mb-2">
              Notes
            </h3>

            <div className="space-y-2">

              {lead.notes?.map(
                (
                  note: string,
                  index: number
                ) => (

                  <div
                    key={index}
                    className="bg-gray-100 rounded-xl p-3 text-sm"
                  >
                    {note}
                  </div>

                )
              )}

            </div>

            <textarea
              placeholder="Add note..."
              value={noteInput}
              onChange={(e) =>
                setNoteInput(
                  e.target.value
                )
              }
              className="border p-3 rounded-xl w-full mt-3"
            />

            <button
              onClick={() =>
                addNote(lead)
              }
              className="bg-[#092E20] text-white px-4 py-2 rounded-xl mt-3"
            >
              Save Note
            </button>

          </div>

        </div>

      )}

      {editingLead === lead.id && (

        <div className="mt-5 border-t pt-4 space-y-3">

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

          <button
            onClick={() =>
              updateLead(lead)
            }
            className="bg-blue-600 text-white px-4 py-2 rounded-xl"
          >
            Save Changes
          </button>

          <button
            onClick={() =>
              deleteLead(lead.id)
            }
            className="bg-red-600 text-white px-4 py-2 rounded-xl ml-3"
          >
            Delete
          </button>

        </div>

      )}

    </div>
  );
}
