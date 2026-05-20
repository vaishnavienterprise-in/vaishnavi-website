'use client';

import { useState, useEffect } from 'react';

import {
  collection,
  addDoc,
  onSnapshot,
  doc,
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
    setActiveTab('Leads');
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

  const filteredLeads = leads.filter(
    (lead) =>
      lead.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      lead.company
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      lead.phone.includes(search)
  );

  return (
    <div className="min-h-screen bg-gray-100">

      {/* HEADER */}

      <div className="sticky top-0 z-50 bg-white border-b">

        <div className="max-w-7xl mx-auto px-4 py-4">

          <h1 className="text-2xl md:text-3xl font-bold text-[#092E20]">
            Vaishnavi CRM
          </h1>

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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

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

        )}

        {/* CALLING */}

        {activeTab === 'Calling' && (

          <div>

            <div className="bg-white rounded-3xl shadow-sm p-6 mb-8">

              <div className="flex justify-between items-center">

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
                    <option key={day}>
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
                  className="bg-white rounded-3xl shadow-sm p-5 border"
                >

                  <div className="flex justify-between items-start">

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

                    <div className="bg-gray-50 rounded-2xl p-4 mt-5 space-y-2 text-sm">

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
                        <strong>Assigned Day:</strong>{' '}
                        {lead.assignedDay}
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

        {/* FOLLOW UPS */}

        {activeTab === 'Follow-Ups' && (

          <div className="bg-white rounded-3xl shadow-sm p-6">

            <h2 className="text-2xl font-bold text-[#092E20] mb-6">
              Follow-Ups
            </h2>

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
                    className="border rounded-3xl p-5"
                  >

                    <h3 className="font-bold text-lg">
                      {lead.name}
                    </h3>

                    <p className="text-gray-600">
                      {lead.company}
                    </p>

                    <p className="mt-3">
                      {lead.phone}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                      Follow-Up:
                      {' '}
                      {lead.followup ||
                        'Not Set'}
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

                    </div>

                  </div>

                ))}

            </div>

          </div>

        )}

        {/* LEADS */}

        {activeTab === 'Leads' && (

          <div className="bg-white rounded-3xl shadow-sm p-6">

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">

              <h2 className="text-2xl font-bold text-[#092E20]">
                All Leads
              </h2>

              <input
                placeholder="Search leads..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="border p-3 rounded-2xl w-full md:w-80"
              />

            </div>

            <div className="grid md:grid-cols-2 gap-4">

              {filteredLeads.map((lead) => (

                <div
                  key={lead.id}
                  className="border rounded-3xl p-5"
                >

                  {editingLead === lead.id ? (

                    <div className="space-y-3">

                      <input
                        value={lead.name}
                        onChange={(e) =>
                          updateLeadField(
                            lead.id,
                            'name',
                            e.target.value
                          )
                        }
                        placeholder="Customer Name"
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
                        placeholder="Company"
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
                        placeholder="Phone"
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
                        placeholder="Email"
                        className="border p-3 rounded-xl w-full"
                      />

                      <input
                        value={lead.website || ''}
                        onChange={(e) =>
                          updateLeadField(
                            lead.id,
                            'website',
                            e.target.value
                          )
                        }
                        placeholder="Website"
                        className="border p-3 rounded-xl w-full"
                      />

                      <input
                        value={lead.address || ''}
                        onChange={(e) =>
                          updateLeadField(
                            lead.id,
                            'address',
                            e.target.value
                          )
                        }
                        placeholder="Address"
                        className="border p-3 rounded-xl w-full"
                      />

                      <select
                        value={lead.industry || ''}
                        onChange={(e) =>
                          updateLeadField(
                            lead.id,
                            'industry',
                            e.target.value
                          )
                        }
                        className="border p-3 rounded-xl w-full"
                      >
                        <option value="">
                          Select Industry
                        </option>

                        {industries.map((item) => (
                          <option
                            key={item}
                            value={item}
                          >
                            {item}
                          </option>
                        ))}

                      </select>

                      <select
                        value={lead.assignedDay || ''}
                        onChange={(e) =>
                          updateLeadField(
                            lead.id,
                            'assignedDay',
                            e.target.value
                          )
                        }
                        className="border p-3 rounded-xl w-full"
                      >
                        {weekdays.map((day) => (
                          <option
                            key={day}
                            value={day}
                          >
                            {day}
                          </option>
                        ))}
                      </select>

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
                        className="bg-[#092E20] text-white px-4 py-3 rounded-xl"
                      >
                        Save Changes
                      </button>

                    </div>

                  ) : (

                    <>

                      <div className="flex justify-between items-start">

                        <div>

                          <h3 className="text-lg font-bold">
                            {lead.name}
                          </h3>

                          <p className="text-gray-600">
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

                        <button
                          onClick={() =>
                            setEditingLead(
                              lead.id || null
                            )
                          }
                          className="bg-yellow-500 text-white px-4 py-2 rounded-xl text-sm"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            deleteLead(
                              lead.id
                            )
                          }
                          className="bg-red-600 text-white px-4 py-2 rounded-xl text-sm"
                        >
                          Delete
                        </button>

                      </div>

                      {expandedLead ===
                        lead.id && (

                        <div className="bg-gray-50 rounded-2xl p-4 mt-5 space-y-2 text-sm">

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
                            <strong>Assigned Day:</strong>{' '}
                            {lead.assignedDay}
                          </p>

                          <p>
                            <strong>Follow-Up:</strong>{' '}
                            {lead.followup ||
                              'Not Set'}
                          </p>

                        </div>

                      )}

                    </>

                  )}

                </div>

              ))}

            </div>

          </div>

        )}

        {/* ADD LEAD */}

        {activeTab === 'Add Lead' && (

          <div className="bg-white rounded-3xl shadow-sm p-6">

            <h2 className="text-2xl font-bold text-[#092E20] mb-6">
              Add New Lead
            </h2>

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
                placeholder="Phone Number"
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

              <input
                placeholder="Website"
                value={website}
                onChange={(e) =>
                  setWebsite(e.target.value)
                }
                className="border p-3 rounded-2xl"
              />

              <input
                placeholder="Address"
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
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
                <option value="">
                  Select Industry
                </option>

                {industries.map((item) => (
                  <option
                    key={item}
                    value={item}
                  >
                    {item}
                  </option>
                ))}

              </select>

              <select
                value={assignedDay}
                onChange={(e) =>
                  setAssignedDay(
                    e.target.value
                  )
                }
                className="border p-3 rounded-2xl"
              >
                {weekdays.map((day) => (
                  <option
                    key={day}
                    value={day}
                  >
                    {day}
                  </option>
                ))}
              </select>

              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value)
                }
                className="border p-3 rounded-2xl"
              >
                <option>New</option>
                <option>Follow Up</option>
                <option>Quotation Sent</option>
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
