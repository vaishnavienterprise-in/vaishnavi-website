'use client';

import { useEffect, useState } from 'react';

import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  deleteDoc,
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

  const [selectedLead, setSelectedLead] =
    useState<Lead | null>(null);

  const [selectedDay, setSelectedDay] =
    useState('Monday');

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
  };

  const deleteLead = async (
    id?: string
  ) => {
    if (!id) return;

    await deleteDoc(doc(db, 'leads', id));

    setSelectedLead(null);
  };

  const updateLead = async () => {
    if (!selectedLead?.id) return;

    await setDoc(
      doc(db, 'leads', selectedLead.id),
      selectedLead
    );

    alert('Lead Updated');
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

      {/* HEADER */}

      <div className="sticky top-0 z-40 bg-white border-b">

        <div className="max-w-7xl mx-auto p-4">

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
                    : 'bg-gray-200'
                }`}
              >
                {tab}
              </button>

            ))}

          </div>

        </div>

      </div>

      <div className="max-w-7xl mx-auto p-4">

        {/* DASHBOARD */}

        {activeTab === 'Dashboard' && (

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            <div className="bg-white rounded-3xl p-5 shadow-sm">
              <p className="text-gray-500">
                Total Leads
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {leads.length}
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm">
              <p className="text-gray-500">
                Follow-Ups
              </p>

              <h2 className="text-4xl font-bold mt-2 text-yellow-600">
                {
                  leads.filter(
                    (lead) =>
                      lead.status ===
                      'Follow Up'
                  ).length
                }
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm">
              <p className="text-gray-500">
                Quotations
              </p>

              <h2 className="text-4xl font-bold mt-2 text-purple-600">
                {
                  leads.filter(
                    (lead) =>
                      lead.status ===
                      'Quotation Sent'
                  ).length
                }
              </h2>
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm">
              <p className="text-gray-500">
                Closed
              </p>

              <h2 className="text-4xl font-bold mt-2 text-green-600">
                {
                  leads.filter(
                    (lead) =>
                      lead.status ===
                      'Closed'
                  ).length
                }
              </h2>
            </div>

          </div>

        )}

        {/* CALLING */}

        {activeTab === 'Calling' && (

          <div>

            <div className="bg-white rounded-3xl p-5 shadow-sm mb-6">

              <div className="flex items-center justify-between">

                <h2 className="text-2xl font-bold">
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
                  className="bg-white rounded-3xl p-5 shadow-sm border"
                >

                  <div className="flex items-start justify-between">

                    <div>

                      <h3 className="font-bold text-lg">
                        {lead.name}
                      </h3>

                      <p className="text-gray-500 text-sm">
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
                        setSelectedLead(
                          lead
                        )
                      }
                      className="bg-[#092E20] text-white px-4 py-2 rounded-xl text-sm"
                    >
                      Open
                    </button>

                  </div>

                </div>

              ))}

            </div>

          </div>

        )}

        {/* FOLLOW UPS */}

        {activeTab ===
          'Follow-Ups' && (

          <div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">

              {followupLeads.map((lead) => (

                <div
                  key={lead.id}
                  className="bg-white rounded-3xl p-5 shadow-sm border"
                >

                  <div className="flex items-start justify-between">

                    <div>

                      <h3 className="font-bold text-lg">
                        {lead.name}
                      </h3>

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
                    Follow-Up:
                    {' '}
                    {lead.followup}
                  </p>

                  <div className="flex gap-2 mt-5">

                    <button
                      onClick={() =>
                        setSelectedLead(
                          lead
                        )
                      }
                      className="bg-[#092E20] text-white px-4 py-2 rounded-xl text-sm"
                    >
                      Open
                    </button>

                  </div>

                </div>

              ))}

            </div>

          </div>

        )}

        {/* LEADS */}

        {activeTab === 'Leads' && (

          <div>

            <div className="bg-white rounded-3xl p-5 shadow-sm mb-6">

              <input
                placeholder="Search Leads..."
                value={search}
                onChange={(e) =>
                  setSearch(
                    e.target.value
                  )
                }
                className="w-full border p-4 rounded-2xl"
              />

            </div>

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

                  <div
                    key={lead.id}
                    className="bg-white rounded-3xl p-5 shadow-sm border"
                  >

                    <div className="flex items-start justify-between">

                      <div>

                        <h3 className="font-bold text-lg">
                          {lead.name}
                        </h3>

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
                          setSelectedLead(
                            lead
                          )
                        }
                        className="bg-[#092E20] text-white px-4 py-2 rounded-xl text-sm"
                      >
                        Open
                      </button>

                    </div>

                  </div>

                ))}

            </div>

          </div>

        )}

        {/* ADD LEAD */}

        {activeTab ===
          'Add Lead' && (

          <div className="bg-white rounded-3xl p-6 shadow-sm">

            <div className="grid md:grid-cols-2 gap-4">

              <input
                placeholder="Customer Name"
                value={name}
                onChange={(e) =>
                  setName(
                    e.target.value
                  )
                }
                className="border p-3 rounded-2xl"
              />

              <input
                placeholder="Company"
                value={company}
                onChange={(e) =>
                  setCompany(
                    e.target.value
                  )
                }
                className="border p-3 rounded-2xl"
              />

              <input
                placeholder="Phone"
                value={phone}
                onChange={(e) =>
                  setPhone(
                    e.target.value
                  )
                }
                className="border p-3 rounded-2xl"
              />

              <input
                placeholder="Email"
                value={email}
                onChange={(e) =>
                  setEmail(
                    e.target.value
                  )
                }
                className="border p-3 rounded-2xl"
              />

              <input
                placeholder="Website"
                value={website}
                onChange={(e) =>
                  setWebsite(
                    e.target.value
                  )
                }
                className="border p-3 rounded-2xl"
              />

              <input
                placeholder="Address"
                value={address}
                onChange={(e) =>
                  setAddress(
                    e.target.value
                  )
                }
                className="border p-3 rounded-2xl"
              />

              <select
                value={industry}
                onChange={(e) =>
                  setIndustry(
                    e.target.value
                  )
                }
                className="border p-3 rounded-2xl"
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
                value={assignedDay}
                onChange={(e) =>
                  setAssignedDay(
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

              <select
                value={status}
                onChange={(e) =>
                  setStatus(
                    e.target.value
                  )
                }
                className="border p-3 rounded-2xl"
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

      {/* LEAD MODAL */}

      {selectedLead && (

        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">

          <div className="bg-white rounded-3xl w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">

            <div className="flex items-center justify-between mb-6">

              <h2 className="text-2xl font-bold">
                Lead Details
              </h2>

              <button
                onClick={() =>
                  setSelectedLead(
                    null
                  )
                }
                className="text-gray-500 text-2xl"
              >
                ×
              </button>

            </div>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                value={selectedLead.name}
                onChange={(e) =>
                  setSelectedLead({
                    ...selectedLead,
                    name: e.target.value,
                  })
                }
                className="border p-3 rounded-2xl"
              />

              <input
                value={
                  selectedLead.company
                }
                onChange={(e) =>
                  setSelectedLead({
                    ...selectedLead,
                    company:
                      e.target.value,
                  })
                }
                className="border p-3 rounded-2xl"
              />

              <input
                value={selectedLead.phone}
                onChange={(e) =>
                  setSelectedLead({
                    ...selectedLead,
                    phone:
                      e.target.value,
                  })
                }
                className="border p-3 rounded-2xl"
              />

              <input
                value={
                  selectedLead.email ||
                  ''
                }
                onChange={(e) =>
                  setSelectedLead({
                    ...selectedLead,
                    email:
                      e.target.value,
                  })
                }
                className="border p-3 rounded-2xl"
              />

              <input
                value={
                  selectedLead.website ||
                  ''
                }
                onChange={(e) =>
                  setSelectedLead({
                    ...selectedLead,
                    website:
                      e.target.value,
                  })
                }
                className="border p-3 rounded-2xl"
              />

              <input
                value={
                  selectedLead.address ||
                  ''
                }
                onChange={(e) =>
                  setSelectedLead({
                    ...selectedLead,
                    address:
                      e.target.value,
                  })
                }
                className="border p-3 rounded-2xl"
              />

              <select
                value={
                  selectedLead.industry
                }
                onChange={(e) =>
                  setSelectedLead({
                    ...selectedLead,
                    industry:
                      e.target.value,
                  })
                }
                className="border p-3 rounded-2xl"
              >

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
                  selectedLead.assignedDay
                }
                onChange={(e) =>
                  setSelectedLead({
                    ...selectedLead,
                    assignedDay:
                      e.target.value,
                  })
                }
                className="border p-3 rounded-2xl"
              >
                {weekdays.map((day) => (
                  <option key={day}>
                    {day}
                  </option>
                ))}
              </select>

              <select
                value={
                  selectedLead.status
                }
                onChange={(e) =>
                  setSelectedLead({
                    ...selectedLead,
                    status:
                      e.target.value,
                  })
                }
                className="border p-3 rounded-2xl"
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
                value={
                  selectedLead.followup
                }
                onChange={(e) =>
                  setSelectedLead({
                    ...selectedLead,
                    followup:
                      e.target.value,
                  })
                }
                className="border p-3 rounded-2xl"
              />

            </div>

            <div className="flex gap-3 flex-wrap mt-8">

              <a
                href={`tel:${selectedLead.phone}`}
                className="bg-green-600 text-white px-5 py-3 rounded-2xl"
              >
                Call
              </a>

              <a
                href={`https://wa.me/91${selectedLead.phone}`}
                target="_blank"
                className="bg-green-500 text-white px-5 py-3 rounded-2xl"
              >
                WhatsApp
              </a>

              <button
                onClick={updateLead}
                className="bg-[#092E20] text-white px-5 py-3 rounded-2xl"
              >
                Save Changes
              </button>

              <button
                onClick={() =>
                  deleteLead(
                    selectedLead.id
                  )
                }
                className="bg-red-600 text-white px-5 py-3 rounded-2xl"
              >
                Delete
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}
