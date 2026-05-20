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

      <div className="sticky top-0 z-50 bg-white border-b">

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
                className={`px-5 py-3 rounded-2xl whitespace-nowrap text-sm font-semibold transition-all ${
                  activeTab === tab
                    ? 'bg-[#092E20] text-white shadow'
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

              <div className="bg-white rounded-3xl shadow-sm p-5">
                <p className="text-sm text-gray-500">
                  Total Leads
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  {totalLeads}
                </h2>
              </div>

              <div className="bg-white rounded-3xl shadow-sm p-5">
                <p className="text-sm text-gray-500">
                  Closed Deals
                </p>

                <h2 className="text-3xl font-bold mt-2 text-green-600">
                  {closedLeads}
                </h2>
              </div>

              <div className="bg-white rounded-3xl shadow-sm p-5">
                <p className="text-sm text-gray-500">
                  Follow-Ups
                </p>

                <h2 className="text-3xl font-bold mt-2 text-yellow-600">
                  {followupLeads}
                </h2>
              </div>

              <div className="bg-white rounded-3xl shadow-sm p-5">
                <p className="text-sm text-gray-500">
                  Quotations
                </p>

                <h2 className="text-3xl font-bold mt-2 text-purple-600">
                  {quotationSent}
                </h2>
              </div>

            </div>

          </div>

        )}

        {/* CALLING */}

        {activeTab === 'Calling' && (

          <div>

            <div className="bg-white rounded-3xl shadow-sm p-6 mb-8">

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
                  className="border p-3 rounded-2xl"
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

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

              {assignedLeads.map((lead) => (

                <div
                  key={lead.id}
                  className="bg-white rounded-3xl shadow-sm p-5 border border-gray-100"
                >

                  <div className="flex items-start justify-between">

                    <div>

                      <h3 className="text-lg font-bold">
                        {lead.name}
                      </h3>

                      <p className="text-gray-600 text-sm mt-1">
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

                  <p className="mt-4 text-gray-700">
                    {lead.phone}
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    {lead.industry}
                  </p>

                  <div className="flex gap-2 mt-5 flex-wrap">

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

                    <div className="mt-5 bg-gray-50 rounded-2xl p-4 space-y-2 text-sm">

                      <p>
                        <strong>Email:</strong>{' '}
                        {lead.email ||
                          'Not Added'}
                      </p>

                      <p>
                        <strong>Address:</strong>{' '}
                        {lead.address ||
                          'Not Added'}
                      </p>

                      <p>
                        <strong>Follow-Up:</strong>{' '}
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

      </div>

    </div>
  );
}
