'use client';

import { useEffect, useState } from 'react';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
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

  const [selectedDay, setSelectedDay] =
    useState('Monday');

  const [search, setSearch] = useState('');

  const [expandedLead, setExpandedLead] =
    useState<string | null>(null);

  const [editingLead, setEditingLead] =
    useState<string | null>(null);

  const [noteText, setNoteText] =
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
    if (!lead.id || !noteText) return;

    const currentNotes =
      lead.notes || [];

    const newNote = `${new Date().toLocaleDateString()} - ${noteText}`;

    await updateDoc(
      doc(db, 'leads', lead.id),
      {
        notes: [
          ...currentNotes,
          newNote,
        ],
      }
    );

    setNoteText('');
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
      lead.assignedDay ===
      selectedDay
  );

  const followupLeads = leads.filter(
    (lead) => lead.followup
  );

  const renderLeadDetails = (
    lead: Lead
  ) => (
    <div className="mt-5 border-t pt-5">

      <div className="space-y-3">

        <p>
          <strong>Email:</strong>{' '}
          {lead.email || 'Not Added'}
        </p>

        <p>
          <strong>Website:</strong>{' '}
          {lead.website || 'Not Added'}
        </p>

        <p>
          <strong>Address:</strong>{' '}
          {lead.address || 'Not Added'}
        </p>

        <p>
          <strong>Industry:</strong>{' '}
          {lead.industry || 'Not Added'}
        </p>

      </div>

      <div className="mt-5">

        <label className="font-semibold block mb-2">
          Follow-Up Date
        </label>

        <input
          type="date"
          value={lead.followup || ''}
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
          className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-xl"
        >
          Save Follow-Up
        </button>

      </div>

      <div className="mt-6">

        <h3 className="font-bold mb-3">
          Notes History
        </h3>

        <div className="space-y-2 mb-4">

          {lead.notes &&
          lead.notes.length > 0 ? (
            lead.notes.map(
              (note, index) => (
                <div
                  key={index}
                  className="bg-gray-100 p-3 rounded-xl text-sm"
                >
                  {note}
                </div>
              )
            )
          ) : (
            <p className="text-gray-500">
              No Notes
            </p>
          )}

        </div>

        <input
          placeholder="Add call note..."
          value={noteText}
          onChange={(e) =>
            setNoteText(
              e.target.value
            )
          }
          className="border p-3 rounded-xl w-full mb-3"
        />

        <button
          onClick={() =>
            addNote(lead)
          }
          className="bg-[#092E20] text-white px-4 py-2 rounded-xl"
        >
          Save Note
        </button>

      </div>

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

      <div className="max-w-7xl mx-auto p-4">

        {activeTab === 'Dashboard' && (

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            <div className="bg-white rounded-3xl p-5">
              <p>Total Leads</p>
              <h2 className="text-3xl font-bold">
                {leads.length}
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-5">
              <p>Closed Deals</p>
              <h2 className="text-3xl font-bold text-green-600">
                {
                  leads.filter(
                    (l) =>
                      l.status ===
                      'Closed'
                  ).length
                }
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-5">
              <p>Follow Ups</p>
              <h2 className="text-3xl font-bold text-yellow-600">
                {followupLeads.length}
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-5">
              <p>Quotation Sent</p>
              <h2 className="text-3xl font-bold text-purple-600">
                {
                  leads.filter(
                    (l) =>
                      l.status ===
                      'Quotation Sent'
                  ).length
                }
              </h2>
            </div>

          </div>

        )}

        {activeTab === 'Calling' && (

          <div>

            <div className="bg-white rounded-3xl p-5 mb-6">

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

            <div className="grid md:grid-cols-2 gap-4">

              {assignedLeads.map((lead) => (

                <div
                  key={lead.id}
                  className="bg-white rounded-3xl p-5"
                >

                  <div className="flex justify-between">

                    <div>

                      <h2 className="text-xl font-bold">
                        {lead.name}
                      </h2>

                      <p className="text-gray-500">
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

                  <div className="flex gap-2 mt-5 flex-wrap">

                    <a
                      href={`tel:${lead.phone}`}
                      className="bg-green-600 text-white px-4 py-2 rounded-xl"
                    >
                      Call
                    </a>

                    <a
                      href={`https://wa.me/91${lead.phone}`}
                      target="_blank"
                      className="bg-green-500 text-white px-4 py-2 rounded-xl"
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
                      className="bg-[#092E20] text-white px-4 py-2 rounded-xl"
                    >
                      Details
                    </button>

                  </div>

                  {expandedLead ===
                    lead.id &&
                    renderLeadDetails(
                      lead
                    )}

                </div>

              ))}

            </div>

          </div>

        )}

        {activeTab === 'Follow-Ups' && (

          <div className="grid md:grid-cols-2 gap-4">

            {followupLeads.map((lead) => (

              <div
                key={lead.id}
                className="bg-white rounded-3xl p-5"
              >

                <div className="flex justify-between">

                  <div>

                    <h2 className="text-xl font-bold">
                      {lead.name}
                    </h2>

                    <p className="text-gray-500">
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

                <p className="mt-2 text-yellow-700 font-semibold">
                  Follow-Up:
                  {lead.followup}
                </p>

                <div className="flex gap-2 mt-5 flex-wrap">

                  <a
                    href={`tel:${lead.phone}`}
                    className="bg-green-600 text-white px-4 py-2 rounded-xl"
                  >
                    Call
                  </a>

                  <a
                    href={`https://wa.me/91${lead.phone}`}
                    target="_blank"
                    className="bg-green-500 text-white px-4 py-2 rounded-xl"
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
                    className="bg-[#092E20] text-white px-4 py-2 rounded-xl"
                  >
                    Details
                  </button>

                </div>

                {expandedLead ===
                  lead.id &&
                  renderLeadDetails(
                    lead
                  )}

              </div>

            ))}

          </div>

        )}

        {activeTab === 'Leads' && (

          <div>

            <input
              placeholder="Search Leads..."
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
              className="border p-3 rounded-2xl w-full mb-6"
            />

            <div className="grid md:grid-cols-2 gap-4">

              {leads
                .filter((lead) =>
                  lead.name
                    .toLowerCase()
                    .includes(
                      search.toLowerCase()
                    )
                )
                .map((lead) => (

                  <div
                    key={lead.id}
                    className="bg-white rounded-3xl p-5"
                  >

                    <div className="flex justify-between">

                      <div>

                        <h2 className="text-xl font-bold">
                          {lead.name}
                        </h2>

                        <p className="text-gray-500">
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

                    <div className="flex gap-2 mt-5 flex-wrap">

                      <a
                        href={`tel:${lead.phone}`}
                        className="bg-green-600 text-white px-4 py-2 rounded-xl"
                      >
                        Call
                      </a>

                      <a
                        href={`https://wa.me/91${lead.phone}`}
                        target="_blank"
                        className="bg-green-500 text-white px-4 py-2 rounded-xl"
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
                        className="bg-[#092E20] text-white px-4 py-2 rounded-xl"
                      >
                        Details
                      </button>

                      <button
                        onClick={() =>
                          setEditingLead(
                            lead.id ||
                              null
                          )
                        }
                        className="bg-yellow-500 text-white px-4 py-2 rounded-xl"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          deleteLead(
                            lead.id
                          )
                        }
                        className="bg-red-600 text-white px-4 py-2 rounded-xl"
                      >
                        Delete
                      </button>

                    </div>

                    {expandedLead ===
                      lead.id &&
                      renderLeadDetails(
                        lead
                      )}

                    {editingLead ===
                      lead.id && (

                      <div className="space-y-3 mt-5 border-t pt-5">

                        <input
                          value={
                            lead.name
                          }
                          onChange={(
                            e
                          ) =>
                            updateLeadField(
                              lead.id,
                              'name',
                              e.target
                                .value
                            )
                          }
                          className="border p-3 rounded-xl w-full"
                        />

                        <input
                          value={
                            lead.company
                          }
                          onChange={(
                            e
                          ) =>
                            updateLeadField(
                              lead.id,
                              'company',
                              e.target
                                .value
                            )
                          }
                          className="border p-3 rounded-xl w-full"
                        />

                        <input
                          value={
                            lead.phone
                          }
                          onChange={(
                            e
                          ) =>
                            updateLeadField(
                              lead.id,
                              'phone',
                              e.target
                                .value
                            )
                          }
                          className="border p-3 rounded-xl w-full"
                        />

                        <input
                          value={
                            lead.email ||
                            ''
                          }
                          onChange={(
                            e
                          ) =>
                            updateLeadField(
                              lead.id,
                              'email',
                              e.target
                                .value
                            )
                          }
                          className="border p-3 rounded-xl w-full"
                        />

                        <input
                          value={
                            lead.website ||
                            ''
                          }
                          onChange={(
                            e
                          ) =>
                            updateLeadField(
                              lead.id,
                              'website',
                              e.target
                                .value
                            )
                          }
                          className="border p-3 rounded-xl w-full"
                        />

                        <input
                          value={
                            lead.address ||
                            ''
                          }
                          onChange={(
                            e
                          ) =>
                            updateLeadField(
                              lead.id,
                              'address',
                              e.target
                                .value
                            )
                          }
                          className="border p-3 rounded-xl w-full"
                        />

                        <select
                          value={
                            lead.industry
                          }
                          onChange={(
                            e
                          ) =>
                            updateLeadField(
                              lead.id,
                              'industry',
                              e.target
                                .value
                            )
                          }
                          className="border p-3 rounded-xl w-full"
                        >
                          {industries.map(
                            (
                              item
                            ) => (
                              <option
                                key={
                                  item
                                }
                              >
                                {item}
                              </option>
                            )
                          )}
                        </select>

                        <input
                          type="date"
                          value={
                            lead.followup
                          }
                          onChange={(
                            e
                          ) =>
                            updateLeadField(
                              lead.id,
                              'followup',
                              e.target
                                .value
                            )
                          }
                          className="border p-3 rounded-xl w-full"
                        />

                        <button
                          onClick={() =>
                            updateLead(
                              lead
                            )
                          }
                          className="bg-[#092E20] text-white px-4 py-2 rounded-xl"
                        >
                          Save Changes
                        </button>

                      </div>

                    )}

                  </div>

                ))}

            </div>

          </div>

        )}

        {activeTab === 'Add Lead' && (

          <div className="bg-white rounded-3xl p-6">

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
                placeholder="Company Name"
                value={company}
                onChange={(e) =>
                  setCompany(
                    e.target.value
                  )
                }
                className="border p-3 rounded-xl"
              />

              <input
                placeholder="Phone Number"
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
                  <option
                    key={day}
                  >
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
                <option>
                  New
                </option>

                <option>
                  Follow Up
                </option>

                <option>
                  Quotation Sent
                </option>

                <option>
                  Closed
                </option>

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
