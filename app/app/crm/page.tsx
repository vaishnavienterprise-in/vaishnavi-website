'use client';

import { useState, useEffect } from 'react';

import {
  collection,
  addDoc,
  onSnapshot,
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
  const [selectedDay, setSelectedDay] =
    useState('Monday');

  const [selectedIndustry, setSelectedIndustry] =
    useState('');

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
      lead.status !== 'Closed' &&
      (selectedIndustry === '' ||
        lead.industry === selectedIndustry)
  );

  const followupLeads = leads.filter(
    (lead) =>
      getWeekday(lead.followup) === selectedDay &&
      lead.status !== 'Closed'
  );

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

  const totalLeads = leads.length;

  const closedLeads = leads.filter(
    (lead) => lead.status === 'Closed'
  ).length;

  const activeLeads = leads.filter(
    (lead) => lead.status !== 'Closed'
  ).length;

  const quotationSent = leads.filter(
    (lead) => lead.status === 'Quotation Sent'
  ).length;

  const followupPending = leads.filter(
    (lead) => lead.status === 'Follow Up'
  ).length;

  const conversionRate =
    totalLeads > 0
      ? ((closedLeads / totalLeads) * 100).toFixed(1)
      : 0;

  const overdueRate =
    totalLeads > 0
      ? (
          (overdueLeads.length / totalLeads) *
          100
        ).toFixed(1)
      : 0;

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-[#092E20] mb-8">
          Vaishnavi Enterprise CRM
        </h1>

        {/* KPI DASHBOARD */}

        <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">

          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-sm text-gray-500">
              Total Leads
            </h2>

            <p className="text-3xl font-bold mt-2">
              {totalLeads}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-sm text-gray-500">
              Active Leads
            </h2>

            <p className="text-3xl font-bold mt-2">
              {activeLeads}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-sm text-gray-500">
              Closed Deals
            </h2>

            <p className="text-3xl font-bold mt-2">
              {closedLeads}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-sm text-gray-500">
              Quotations Sent
            </h2>

            <p className="text-3xl font-bold mt-2">
              {quotationSent}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-sm text-gray-500">
              Follow-Ups Pending
            </h2>

            <p className="text-3xl font-bold mt-2">
              {followupPending}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow p-5">
            <h2 className="text-sm text-gray-500">
              Conversion Rate
            </h2>

            <p className="text-3xl font-bold mt-2">
              {conversionRate}%
            </p>
          </div>

        </div>

        {/* INDUSTRY FILTER */}

        <div className="bg-white rounded-2xl shadow p-6 mb-8">

          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">

            <h2 className="text-2xl font-bold text-[#092E20]">
              Industry Filter
            </h2>

            <select
              value={selectedIndustry}
              onChange={(e) =>
                setSelectedIndustry(e.target.value)
              }
              className="border p-3 rounded-xl w-full md:w-80"
            >

              <option value="">
                All Industries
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

          </div>

        </div>

      </div>

    </div>
  );
}
