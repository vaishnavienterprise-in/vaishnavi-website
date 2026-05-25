'use client';

export const runtime = 'edge';

import { useLeads } from '@/hooks/use-leads';
import Link from 'next/link';
import {
  Download,
  Search,
  Plus,
  User,
  Building,
  Phone,
  DatabaseBackup,
} from 'lucide-react';
import { useState } from 'react';
import { format } from 'date-fns';
import { getFullBackup } from '@/services/leadService';

export default function LeadsPage() {
  const { leads, loading } = useLeads();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [exporting, setExporting] = useState(false);

  const exportJSON = async () => {
    setExporting(true);

    try {
      const backupData = await getFullBackup();

      if (backupData) {
        const dataStr =
          'data:text/json;charset=utf-8,' +
          encodeURIComponent(JSON.stringify(backupData, null, 2));

        const downloadAnchorNode = document.createElement('a');

        downloadAnchorNode.setAttribute('href', dataStr);

        downloadAnchorNode.setAttribute(
          'download',
          `Vaishnavi_Database_Backup_${format(
            new Date(),
            'yyyy-MM-dd'
          )}.json`
        );

        document.body.appendChild(downloadAnchorNode);

        downloadAnchorNode.click();

        downloadAnchorNode.remove();
      }
    } catch (e) {
      console.error('Backup failed', e);
    } finally {
      setExporting(false);
    }
  };

  const exportExcel = async () => {
    setExporting(true);

    try {
      const xlsx = await import('xlsx');

      const worksheet = xlsx.utils.json_to_sheet(
        leads.map((l) => ({
          Company: l.companyName,
          Customer: l.customerName,
          Phone: l.phoneNumber,
          Industry: l.industry,
          Status: l.status,
          AssignedDay: l.assignedDay,
          Email: l.email || '',
          Address: l.address || '',
          FollowUp: l.followUpDate
            ? format(l.followUpDate, 'yyyy-MM-dd')
            : '',
        }))
      );

      const workbook = xlsx.utils.book_new();

      xlsx.utils.book_append_sheet(workbook, worksheet, 'Leads');

      xlsx.writeFile(workbook, 'Vaishnavi_Leads.xlsx');
    } catch (e) {
      console.error('Excel export failed', e);
    } finally {
      setExporting(false);
    }
  };

  const exportPDF = async () => {
    setExporting(true);

    try {
      const { jsPDF } = await import('jspdf');

      const autoTable = (await import('jspdf-autotable')).default;

      const doc = new jsPDF();

      doc.text('Vaishnavi Enterprise - Leads', 14, 15);

      const tableData = leads.map((l) => [
        l.companyName,
        l.customerName,
        l.phoneNumber,
        l.status,
        l.industry,
      ]);

      autoTable(doc, {
        head: [['Company', 'Customer', 'Phone', 'Status', 'Industry']],
        body: tableData,
        startY: 20,
        styles: {
          fontSize: 8,
        },
        headStyles: {
          fillColor: [9, 46, 32],
        },
      });

      doc.save('Vaishnavi_Leads.pdf');
    } catch (e) {
      console.error('PDF export failed', e);
    } finally {
      setExporting(false);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-20 text-gray-500">
        Loading leads...
      </div>
    );
  }

  const filtered = leads.filter((l) => {
    const matchesSearch =
      l.companyName.toLowerCase().includes(search.toLowerCase()) ||
      l.customerName.toLowerCase().includes(search.toLowerCase()) ||
      l.phoneNumber.includes(search);

    const matchesStatus =
      statusFilter === 'All' || l.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 pb-20 md:pb-0 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#092E20]">
            Leads Database
          </h1>

          <p className="text-gray-500">
            Manage and track your entire sales pipeline.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportJSON}
            disabled={exporting}
            className="hidden lg:flex items-center gap-2 px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl text-sm font-medium transition-colors"
          >
            <DatabaseBackup size={16} />
            JSON Backup
          </button>

          <button
            onClick={exportExcel}
            disabled={exporting}
            className="hidden lg:flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-medium transition-colors"
          >
            <Download size={16} />
            Excel
          </button>

          <button
            onClick={exportPDF}
            disabled={exporting}
            className="hidden lg:flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-sm font-medium transition-colors"
          >
            <Download size={16} />
            PDF
          </button>

          <Link
            href="/add-lead"
            className="hidden md:flex bg-[#092E20] hover:bg-[#092E20]/90 text-white px-5 py-2.5 rounded-xl text-sm font-medium items-center gap-2 transition-colors"
          >
            <Plus size={18} />
            Add Lead
          </Link>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            size={20}
          />

          <input
            type="text"
            placeholder="Search by company, name, or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#092E20] focus:ring-1 focus:ring-[#092E20] transition-colors"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-white border border-gray-200 py-3 px-4 rounded-xl text-gray-700 outline-none focus:border-[#092E20]"
          >
            <option value="All">All Statuses</option>
            <option value="New">New</option>
            <option value="Follow Up">Follow Up</option>
            <option value="Quotation Sent">Quotation Sent</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((lead) => (
          <Link
            key={lead.id}
            href={`/leads/${lead.id}`}
            className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-[#092E20]/20 transition-all flex flex-col gap-4"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg text-[#092E20] leading-tight">
                  {lead.companyName}
                </h3>

                <div className="flex items-center gap-1.5 text-gray-500 text-sm mt-1">
                  <User size={14} />

                  <span>{lead.customerName}</span>
                </div>
              </div>

              <span
                className={`px-2.5 py-1 text-xs font-semibold rounded-lg shrink-0 ${
                  lead.status === 'New'
                    ? 'bg-blue-50 text-blue-700'
                    : lead.status === 'Follow Up'
                    ? 'bg-yellow-50 text-yellow-700'
                    : lead.status === 'Quotation Sent'
                    ? 'bg-purple-50 text-purple-700'
                    : 'bg-green-50 text-green-700'
                }`}
              >
                {lead.status}
              </span>
            </div>

            <div className="space-y-2 mt-auto pt-4 border-t border-gray-50">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <Building size={14} />
                  {lead.industry}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-gray-500 flex items-center gap-1.5">
                  <Phone size={14} />
                  {lead.phoneNumber}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
