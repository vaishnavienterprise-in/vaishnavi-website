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
  assignedDay?: string;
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

const weekdays = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export default function CRMPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [search, setSearch] = useState('');

  const [selectedDay, setSelectedDay] =
    useState('Monday');

  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [address, setAddress] = useState('');
  const [industry, setIndustry] = useState('');
  const [assignedDay, setAssignedDay] =
    useState('Monday');
  const [status, setStatus] = useState('New');
  const [followup, setFollowup] = useState('');

  const [editingLead, setEditingLead] =
    useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(
      collection(db, 'leads'),
      (snapshot) => {
        const leadsData: Lead[] = snapshot.docs.map(
          (doc) => ({
            id: doc.id,
            ...(doc.data() as Omit<Lead, 'id'>),
          })
        );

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

  const markDone = async (lead: Lead) => {
    if (!lead.id) return;

    await updateDoc(doc(db, 'leads', lead.id), {
      status: 'Closed',
    });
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

  const getWeekday = (dateString: string) => {
    if (!dateString) return '';

    const date = new Date(dateString);

    return date.toLocaleDateString('en-US', {
      weekday: 'long',
    });
  };

  const today = new Date();

  const assignedLeads = leads.filter(
    (lead) =>
      lead.assignedDay === selectedDay &&
      lead.status !== 'Closed'
  );

  const followupLeads = leads.filter(
    (lead) =>
      getWeekday(lead.followup) === selectedDay &&
      lead.status !== 'Closed'
  );

  /* OVERDUE FOLLOWUPS */

  const overdueLeads = leads.filter((lead) => {
    if (!lead.followup) return false;

    const followupDate = new Date(lead.followup);

    return (
      followupDate < today &&
      lead.status !== 'Closed'
    );
  });

  const getDayCount = (day: string) => {
    return leads.filter(
      (lead) =>
        lead.assignedDay === day &&
        lead.status !== 'Closed'
    ).length;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-[#092E20] mb-8">
          Vaishnavi Enterprise CRM
        </h1>

        {/* DAY COUNTS */}

        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">

          {weekdays.map((day) => (

            <div
              key={day}
              className="bg-white rounded-2xl shadow p-4 text-center"
            >

              <h2 className="font-semibold text-gray-700">
                {day}
              </h2>

              <p className="text-3xl font-bold mt-2 text-[#092E20]">
                {getDayCount(day)}
              </p>

              <p className="text-sm text-gray-500 mt-1">
                Leads
              </p>

            </div>

          ))}

        </div>

        {/* OVERDUE FOLLOWUPS */}

        <div className="bg-red-100 border-2 border-red-400 rounded-2xl p-6 mb-10">

          <h2 className="text-3xl font-bold text-red-700 mb-6">
            Missed / Overdue Follow-Ups
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            {overdueLeads.length > 0 ? (
              overdueLeads.map((lead) => (

                <div
                  key={lead.id}
                  className="bg-white border-2 border-red-500 rounded-2xl p-5 shadow"
                >

                  <h3 className="text-xl font-bold text-red-700">
                    {lead.name}
                  </h3>

                  <p>{lead.company}</p>

                  <p>{lead.phone}</p>

                  <p className="mt-3 text-red-600 font-semibold">
                    Missed Follow-Up:
                    {' '}
                    {lead.followup}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-5">

                    <a
                      href={`tel:${lead.phone}`}
                      className="bg-red-600 text-white px-4 py-2 rounded-xl"
                    >
                      Call Now
                    </a>

                    <button
                      onClick={() =>
                        markDone(lead)
                      }
                      className="bg-blue-600 text-white px-4 py-2 rounded-xl"
                    >
                      Mark Done
                    </button>

                  </div>

                </div>

              ))
            ) : (
              <p className="text-gray-600">
                No overdue follow-ups
              </p>
            )}

          </div>

        </div>

        {/* DAY SELECTOR */}

        <div className="bg-white rounded-2xl shadow p-6 mb-8">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

            <h2 className="text-3xl font-bold text-[#092E20]">
              Calling Dashboard
            </h2>

            <select
              value={selectedDay}
              onChange={(e) =>
                setSelectedDay(e.target.value)
              }
              className="border p-3 rounded-xl w-full md:w-64"
            >
              {weekdays.map((day) => (
                <option key={day} value={day}>
                  {day}
                </option>
              ))}
            </select>

          </div>

        </div>

        {/* FOLLOWUP QUEUE */}

        <div className="bg-yellow-50 border border-yellow-300 rounded-2xl p-6 mb-10">

          <h2 className="text-2xl font-bold text-yellow-700 mb-6">
            Follow-Up Queue
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            {followupLeads.length > 0 ? (
              followupLeads.map((lead) => (

                <div
                  key={lead.id}
                  className="bg-white rounded-2xl p-5 shadow"
                >

                  <h3 className="text-xl font-bold">
                    {lead.name}
                  </h3>

                  <p>{lead.company}</p>

                  <p>{lead.phone}</p>

                  <p className="mt-2 text-yellow-700 font-semibold">
                    Callback:
                    {' '}
                    {lead.followup}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-5">

                    <a
                      href={`tel:${lead.phone}`}
                      className="bg-green-600 text-white px-4 py-2 rounded-xl"
                    >
                      Call
                    </a>

                    <button
                      onClick={() =>
                        markDone(lead)
                      }
                      className="bg-blue-600 text-white px-4 py-2 rounded-xl"
                    >
                      Done
                    </button>

                  </div>

                </div>

              ))
            ) : (
              <p className="text-gray-500">
                No follow-ups today
              </p>
            )}

          </div>

        </div>

        {/* MASTER CALLING LIST */}

        <div className="bg-white rounded-2xl shadow p-6 mb-10">

          <h2 className="text-2xl font-bold text-[#092E20] mb-6">
            {selectedDay} Calling List
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            {assignedLeads.length > 0 ? (
              assignedLeads.map((lead) => (

                <div
                  key={lead.id}
                  className="bg-gray-50 rounded-2xl p-5 border"
                >

                  <h3 className="text-xl font-bold">
                    {lead.name}
                  </h3>

                  <p>{lead.company}</p>

                  <p>{lead.phone}</p>

                  <p className="mt-2 text-sm text-gray-500">
                    {lead.industry}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-5">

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

                    <button
                      onClick={() =>
                        setEditingLead(
                          lead.id || null
                        )
                      }
                      className="bg-yellow-500 text-white px-4 py-2 rounded-xl"
                    >
                      Edit
                    </button>

                  </div>

                  {editingLead === lead.id && (

                    <div className="mt-5 space-y-3">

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
                        <option>Quotation Sent</option>
                        <option>Follow Up</option>
                        <option>Closed</option>
                      </select>

                      <button
                        onClick={() =>
                          updateLead(lead)
                        }
                        className="bg-[#092E20] text-white px-4 py-2 rounded-xl"
                      >
                        Save Changes
                      </button>

                    </div>

                  )}

                </div>

              ))
            ) : (
              <p className="text-gray-500">
                No assigned leads
              </p>
            )}

          </div>

        </div>

        {/* ADD LEAD */}

        <div className="bg-white rounded-2xl shadow p-6 mb-10">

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
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Company Name"
              value={company}
              onChange={(e) =>
                setCompany(e.target.value)
              }
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Phone Number"
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Website"
              value={website}
              onChange={(e) =>
                setWebsite(e.target.value)
              }
              className="border p-3 rounded-xl"
            />

            <input
              placeholder="Address"
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
              className="border p-3 rounded-xl"
            />

            <select
              value={industry}
              onChange={(e) =>
                setIndustry(e.target.value)
              }
              className="border p-3 rounded-xl"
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
                setAssignedDay(e.target.value)
              }
              className="border p-3 rounded-xl"
            >
              {weekdays.map((day) => (
                <option key={day} value={day}>
                  Assign To {day}
                </option>
              ))}
            </select>

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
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
              value={followup}
              onChange={(e) =>
                setFollowup(e.target.value)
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

      </div>

    </div>
  );
}
