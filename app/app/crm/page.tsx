'use client';

import { useState, useEffect } from 'react';

import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  updateDoc,
  setDoc,
  deleteDoc,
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

  const getDayCount = (day: string) => {
    return leads.filter(
      (lead) =>
        lead.assignedDay === day &&
        lead.status !== 'Closed'
    ).length;
  };

  const totalLeads = leads.length;

  const closedLeads = leads.filter(
    (lead) =>
      lead.status === 'Closed'
  ).length;

  const followupLeads = leads.filter(
    (lead) =>
      lead.status === 'Follow Up'
  ).length;

  const quotationSent = leads.filter(
    (lead) =>
      lead.status ===
      'Quotation Sent'
  ).length;

  const assignedLeads = leads.filter(
    (lead) =>
      lead.assignedDay ===
      selectedDay
  );

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}

      <div className="sticky top-0 z-50 bg-white shadow">

        <div className="max-w-7xl mx-auto px-4 py-4">

          <div className="flex items-center justify-between">

            <h1 className="text-2xl md:text-3xl font-bold text-[#092E20]">
              Vaishnavi CRM
            </h1>

          </div>

          {/* NAVIGATION */}

          <div className="flex gap-3 overflow-x-auto mt-5 pb-2">

            {tabs.map((tab) => (

              <button
                key={tab}
                onClick={() =>
                  setActiveTab(tab)
                }
                className={`px-5 py-3 rounded-xl whitespace-nowrap text-sm font-semibold transition-all ${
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

        {/* DASHBOARD */}

        {activeTab === 'Dashboard' && (

          <div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">

              <div className="bg-white rounded-2xl shadow p-5">
                <p className="text-sm text-gray-500">
                  Total Leads
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {totalLeads}
                </h2>
              </div>

              <div className="bg-white rounded-2xl shadow p-5">
                <p className="text-sm text-gray-500">
                  Closed Deals
                </p>

                <h2 className="text-3xl font-bold mt-2 text-green-600">
                  {closedLeads}
                </h2>
              </div>

              <div className="bg-white rounded-2xl shadow p-5">
                <p className="text-sm text-gray-500">
                  Follow-Ups
                </p>

                <h2 className="text-3xl font-bold mt-2 text-yellow-600">
                  {followupLeads}
                </h2>
              </div>

              <div className="bg-white rounded-2xl shadow p-5">
                <p className="text-sm text-gray-500">
                  Quotations
                </p>

                <h2 className="text-3xl font-bold mt-2 text-purple-600">
                  {quotationSent}
                </h2>
              </div>

            </div>

            <div className="bg-white rounded-2xl shadow p-6">

              <h2 className="text-2xl font-bold mb-6 text-[#092E20]">
                Weekly Calling Load
              </h2>

              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">

                {weekdays.map((day) => (

                  <div
                    key={day}
                    className="bg-gray-100 rounded-2xl p-4 text-center"
                  >

                    <p className="font-semibold">
                      {day}
                    </p>

                    <h3 className="text-3xl font-bold mt-2 text-[#092E20]">
                      {getDayCount(day)}
                    </h3>

                  </div>

                ))}

              </div>

            </div>

          </div>

        )}

        {/* CALLING */}

        {activeTab === 'Calling' && (

          <div>

            <div className="bg-white rounded-2xl shadow p-6 mb-8">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                <h2 className="text-2xl font-bold text-[#092E20]">
                  Calling Dashboard
                </h2>

                <select
                  value={selectedDay}
                  onChange={(e) =>
                    setSelectedDay(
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

              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-4">

              {assignedLeads.map((lead) => (

                <div
                  key={lead.id}
                  className="bg-white rounded-2xl shadow p-5"
                >

                  <h3 className="text-xl font-bold">
                    {lead.name}
                  </h3>

                  <p>{lead.company}</p>

                  <p>{lead.phone}</p>

                  <div className="flex gap-3 mt-5 flex-wrap">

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
                    lead.id && (

                    <div className="mt-5 bg-gray-100 rounded-2xl p-5 space-y-3">

                      <p>
                        <strong>
                          Email:
                        </strong>{' '}
                        {lead.email ||
                          'Not Added'}
                      </p>

                      <p>
                        <strong>
                          Industry:
                        </strong>{' '}
                        {lead.industry}
                      </p>

                      <p>
                        <strong>
                          Follow-Up:
                        </strong>{' '}
                        {lead.followup ||
                          'Not Set'}
                      </p>

                    </div>

                  )}

                </div>

              ))}

            </div>

          </div>

        )}

        {/* FOLLOWUPS */}

        {activeTab ===
          'Follow-Ups' && (

          <div>

            <div className="bg-white rounded-2xl shadow p-6 mb-8">

              <h2 className="text-2xl font-bold text-[#092E20]">
                Follow-Up Queue
              </h2>

            </div>

            <div className="grid md:grid-cols-2 gap-4">

              {leads
                .filter(
                  (lead) =>
                    lead.status ===
                    'Follow Up'
                )
                .map((lead) => (

                  <div
                    key={lead.id}
                    className="bg-yellow-50 border border-yellow-300 rounded-2xl p-5"
                  >

                    <h3 className="text-xl font-bold">
                      {lead.name}
                    </h3>

                    <p>
                      {lead.company}
                    </p>

                    <p>
                      {lead.phone}
                    </p>

                    <p className="mt-3 text-yellow-700 font-semibold">
                      Follow-Up:{' '}
                      {
                        lead.followup
                      }
                    </p>

                  </div>

                ))}

            </div>

          </div>

        )}

        {/* LEADS */}

        {activeTab === 'Leads' && (

          <div>

            <div className="bg-white rounded-2xl shadow p-6 mb-8">

              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                <h2 className="text-2xl font-bold text-[#092E20]">
                  All Leads
                </h2>

                <input
                  placeholder="Search leads..."
                  value={search}
                  onChange={(e) =>
                    setSearch(
                      e.target.value
                    )
                  }
                  className="border p-3 rounded-xl w-full md:w-80"
                />

              </div>

            </div>

            <div className="grid md:grid-cols-2 gap-4">

              {leads
                .filter(
                  (lead) =>
                    lead.name
                      .toLowerCase()
                      .includes(
                        search.toLowerCase()
                      ) ||
                    lead.company
                      .toLowerCase()
                      .includes(
                        search.toLowerCase()
                      )
                )
                .map((lead) => (

                  <div
                    key={lead.id}
                    className="bg-white rounded-2xl shadow p-5"
                  >

                    <h3 className="text-xl font-bold">
                      {lead.name}
                    </h3>

                    <p>
                      {lead.company}
                    </p>

                    <p>
                      {lead.phone}
                    </p>

                    <div className="flex gap-3 mt-5 flex-wrap">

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

                    {editingLead ===
                      lead.id && (

                      <div className="mt-5 space-y-3">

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

                        <button
                          onClick={() =>
                            updateLead(
                              lead
                            )
                          }
                          className="bg-[#092E20] text-white px-4 py-2 rounded-xl"
                        >
                          Save
                        </button>

                      </div>

                    )}

                  </div>

                ))}

            </div>

          </div>

        )}

        {/* ADD LEAD */}

        {activeTab ===
          'Add Lead' && (

          <div className="bg-white rounded-2xl shadow p-6">

            <h2 className="text-2xl font-bold text-[#092E20] mb-6">
              Add New Lead
            </h2>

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

              <select
                value={industry}
                onChange={(e) =>
                  setIndustry(
                    e.target.value
                  )
                }
                className="border p-3 rounded-xl"
              >

                <option value="">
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
                value={
                  assignedDay
                }
                onChange={(e) =>
                  setAssignedDay(
                    e.target.value
                  )
                }
                className="border p-3 rounded-xl"
              >

                {weekdays.map(
                  (day) => (
                    <option
                      key={day}
                    >
                      {day}
                    </option>
                  )
                )}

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
