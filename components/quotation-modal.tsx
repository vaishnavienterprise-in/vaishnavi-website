'use client';

import { useState, useEffect } from 'react';
import { X, Calculator, Zap, Download } from 'lucide-react';
import { updateLead, getLead } from '@/services/leadService';
import { format } from 'date-fns';

interface QuotationModalProps {
  leadId: string;
  currentAmount?: number | null;
  onClose: () => void;
  onSuccess: (newAmount: number) => void;
}

const TEMPLATES = [
  { name: 'Standard (1000 @ ₹4.50)', qty: 1000, rate: 4.50, description: 'Sticker Labels', paper: 'Chromo', size: '100x50' },
  { name: 'Bulk (5000 @ ₹4.00)', qty: 5000, rate: 4.00, description: 'Product Labels', paper: 'Mirror Coated', size: '50x50' },
  { name: 'Sample Kit (100 @ ₹15.00)', qty: 100, rate: 15.00, description: 'Sample Run', paper: 'Transparent', size: 'Custom' },
];

const PAYMENT_TERMS_OPTIONS = [
  '30 Days Against Delivery',
  '50% Advance & 50% Against Delivery',
  '100% Advance Payment',
  '45 Days Against Delivery'
];

export function QuotationModal({ leadId, currentAmount, onClose, onSuccess }: QuotationModalProps) {
  const [description, setDescription] = useState('');
  const [paper, setPaper] = useState('');
  const [size, setSize] = useState('');
  const [quantity, setQuantity] = useState<number | ''>('');
  const [rate, setRate] = useState<number | ''>('');
  
  const [paymentTerms, setPaymentTerms] = useState('');
  const [additionalItems, setAdditionalItems] = useState<{itemName: string, itemRate: number}[]>([]);
  
  const [subTotal, setSubTotal] = useState<number>(0);
  const [gst, setGst] = useState<number>(0);
  const [totalAmount, setTotalAmount] = useState<number | ''>(currentAmount || '');
  
  const [saving, setSaving] = useState(false);
  const [leadData, setLeadData] = useState<any>(null);

  useEffect(() => {
    getLead(leadId).then((data) => {
      setLeadData(data);
      if (data?.paymentTerms) setPaymentTerms(data.paymentTerms);
      if (data?.additionalItems) setAdditionalItems(data.additionalItems);
    });
  }, [leadId]);

  useEffect(() => {
    if (typeof quantity === 'number' && typeof rate === 'number') {
      const sub = quantity * rate;
      const additionalItemsTotal = additionalItems.reduce((acc, item) => acc + (item.itemRate || 0), 0);
      const totalSub = sub + additionalItemsTotal;
      const calcGst = totalSub * 0.18;
      setSubTotal(totalSub);
      setGst(calcGst);
      setTotalAmount(totalSub + calcGst);
    }
  }, [quantity, rate, additionalItems]);

  const generatePDF = async () => {
    if (!leadData) return;
    const { jsPDF } = await import('jspdf');
    const autoTable = (await import('jspdf-autotable')).default;

    const doc = new jsPDF();
    
    // Header
    doc.setTextColor('#092E20');
    doc.setFontSize(24);
    doc.setFont("helvetica", "bold");
    doc.text("VAISHNAVI ENTERPRISE", 105, 20, { align: "center" });
    
    doc.setFontSize(12);
    doc.setTextColor('#709B42');
    doc.setFont("helvetica", "italic");
    doc.text("Grow Beyond Limit", 105, 28, { align: "center" });

    doc.setFontSize(9);
    doc.setTextColor('#444444');
    doc.setFont("helvetica", "normal");
    doc.text("315, Suncorr Complex, Nr. Jashodanagar BRTS, Jashodanagar, Gujarat, India - 380026", 105, 34, { align: "center" });
    doc.text("Email: vaishnavienterprise.print@gmail.com | Phone: 8238290762 / 8200223356", 105, 39, { align: "center" });

    // Title
    doc.setFontSize(22);
    doc.setTextColor('#709B42');
    doc.setFont("helvetica", "bold");
    doc.text("Quotation", 160, 50);

    // Metadata
    doc.setFontSize(10);
    doc.setTextColor('#000000');
    doc.setFont("helvetica", "normal");
    doc.text(`Date: ${format(new Date(), 'dd-MM-yyyy')}`, 150, 60);
    doc.text(`Quotation No: QTN-${Date.now().toString().slice(-6)}`, 150, 65);

    // Bill To
    doc.setFont("helvetica", "bold");
    doc.text("Bill To:", 14, 55);
    doc.setFont("helvetica", "normal");
    doc.text(`Name: ${leadData.customerName}`, 14, 62);
    doc.text(`Company Name: ${leadData.companyName}`, 14, 67);
    doc.text(`Phone: ${leadData.phoneNumber}`, 14, 72);
    if(leadData.email) doc.text(`Email: ${leadData.email}`, 14, 77);
    if(leadData.address) {
       const splitAddress = doc.splitTextToSize(`Address: ${leadData.address}`, 80);
       doc.text(splitAddress, 14, 82);
    }

    // Table
    const tableBody: any[] = [
      [description || '-', paper || '-', size || '-', quantity.toString(), (rate || 0).toString()]
    ];
    
    additionalItems.forEach(item => {
       if(item.itemName && item.itemRate) {
          tableBody.push([item.itemName, '-', '-', '-', `Rs ${item.itemRate}`]);
       }
    });

    autoTable(doc, {
      startY: 95,
      head: [['Description', 'Paper', 'Size (mm)', 'Quantity (Nos.)', 'Rate/Label']],
      body: tableBody,
      headStyles: { fillColor: [112, 155, 66], textColor: 255 },
      theme: 'grid',
    });

    const finalY = (doc as any).lastAutoTable.finalY + 10;
    
    // Totals
    doc.setFont("helvetica", "bold");
    doc.text(`Sub Total: Rs ${subTotal.toFixed(2)}`, 140, finalY);
    doc.text(`GST (18%): Rs ${gst.toFixed(2)}`, 140, finalY + 7);
    doc.text(`Total Amount: Rs ${(typeof totalAmount === 'number' ? totalAmount : 0).toFixed(2)}`, 140, finalY + 14);

    // Terms
    doc.setFontSize(9);
    doc.text("Note: Rate for the Sticker label are Subject Current Price of the Papers, it may vary at the time of Order.", 14, finalY + 25);
    doc.text("Delivery: 10-15 Working Days", 14, finalY + 30);
    doc.text(`Payment: ${paymentTerms ? (paymentTerms === '100% Advance Payment' ? '1. 100% Advance.' : paymentTerms) : '1. 100% Advance.'}`, 14, finalY + 35);
    
    doc.text("Services:", 14, finalY + 45);
    doc.setFont("helvetica", "normal");
    doc.text("1. Time to Time follow-ups.\n2. Daily Updates regarding your order after Confirmation.\n3. On-time Delivery (If Delayed you will be notified via E-mail or Phone).\n4. Best Quality in the market.", 14, finalY + 50);

    doc.setFont("helvetica", "bold");
    doc.text("Prepared by:", 30, 270);
    doc.text("Approved by:", 160, 270);
    doc.setFont("helvetica", "normal");
    doc.text("Vaishnavi Enterprise", 25, 275);
    doc.text("Binoy Shah", 163, 275);

    doc.save(`Quotation_${leadData.companyName.replace(/\\s+/g, '_')}.pdf`);
  };

  const handleSave = async () => {
    if (typeof totalAmount !== 'number' || totalAmount <= 0) return;
    setSaving(true);
    try {
      await updateLead(leadId, { 
        quotationAmount: totalAmount, 
        quotationSentDate: Date.now(),
        paymentTerms: paymentTerms,
        additionalItems: additionalItems,
        status: 'Quotation Sent' 
      });
      generatePDF(); // Auto-download on save
      onSuccess(totalAmount);
    } catch (e) {
      console.error(e);
      alert('Failed to save quotation');
      setSaving(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]" 
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-6 pb-4 border-b border-gray-100">
          <h2 className="text-xl font-bold text-[#092E20] flex items-center gap-2">
            <Calculator size={20} /> Create Quotation
          </h2>
          <button 
            onClick={onClose} 
            className="p-2 text-gray-400 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        
        <div className="p-6 space-y-6 overflow-y-auto">
          <div className="space-y-3">
             <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1.5"><Zap size={14}/> Templates</label>
             <div className="flex flex-wrap gap-2">
                {TEMPLATES.map(t => (
                  <button 
                    key={t.name}
                    type="button"
                    onClick={() => {
                        setDescription(t.description);
                        setPaper(t.paper);
                        setSize(t.size);
                        setQuantity(t.qty);
                        setRate(t.rate);
                    }}
                    className="bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors border border-blue-200"
                  >
                    {t.name}
                   </button>
                ))}
             </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Description</label>
              <input 
                type="text" 
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none focus:border-[#092E20] focus:ring-1 focus:ring-[#092E20]"
                placeholder="Product description (e.g. Round Labels)"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
               <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Paper</label>
                  <input 
                    type="text" 
                    value={paper}
                    onChange={e => setPaper(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none focus:border-[#092E20]"
                    placeholder="e.g. Chromo"
                  />
               </div>
               <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Size (mm)</label>
                  <input 
                    type="text" 
                    value={size}
                    onChange={e => setSize(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none focus:border-[#092E20]"
                    placeholder="e.g. 50x50"
                  />
               </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Quantity</label>
                <input 
                  type="number" 
                  value={quantity}
                  onChange={e => setQuantity(e.target.value ? Number(e.target.value) : '')}
                  className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-gray-900 font-medium focus:outline-none focus:border-[#092E20] focus:ring-1 focus:ring-[#092E20] transition-colors"
                  placeholder="1000"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Rate/Item</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₹</span>
                  <input 
                    type="number" 
                    value={rate}
                    onChange={e => setRate(e.target.value ? Number(e.target.value) : '')}
                    className="w-full bg-gray-50 border border-gray-200 p-3 pl-8 rounded-xl text-gray-900 font-medium focus:outline-none focus:border-[#092E20] focus:ring-1 focus:ring-[#092E20] transition-colors"
                    placeholder="4.50"
                  />
                </div>
              </div>
            </div>
            
             <div className="space-y-4 pt-4 border-t border-gray-100">
               <div>
                   <h3 className="text-sm font-bold text-gray-900 mb-1">Additional Items</h3>
                   <p className="text-xs text-gray-500 mb-3">Add transport, design, plate charges, etc.</p>
               </div>
               
               {additionalItems.map((item, index) => (
                  <div key={index} className="flex gap-3 items-start">
                     <div className="flex-1">
                        <input 
                          type="text" 
                          value={item.itemName}
                          onChange={(e) => {
                             const newItems = [...additionalItems];
                             newItems[index].itemName = e.target.value;
                             setAdditionalItems(newItems);
                          }}
                          placeholder="Item Name"
                          className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl focus:outline-none focus:border-[#092E20]"
                        />
                     </div>
                     <div className="w-2/5 relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">₹</span>
                        <input 
                          type="number" 
                          value={item.itemRate || ''}
                          onChange={(e) => {
                             const newItems = [...additionalItems];
                             newItems[index].itemRate = parseFloat(e.target.value) || 0;
                             setAdditionalItems(newItems);
                          }}
                          className="w-full bg-gray-50 border border-gray-200 p-3 pl-8 rounded-xl focus:outline-none focus:border-[#092E20]"
                          placeholder="0.00"
                        />
                     </div>
                     <button 
                        type="button"
                        onClick={() => {
                           const newItems = [...additionalItems];
                           newItems.splice(index, 1);
                           setAdditionalItems(newItems);
                        }}
                        className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors shrink-0"
                     >
                        <X size={18} />
                     </button>
                  </div>
               ))}
               
               <button 
                  type="button"
                  onClick={() => setAdditionalItems([...additionalItems, { itemName: '', itemRate: 0 }])}
                  className="text-sm font-medium text-[#092E20] border border-[#092E20]/30 border-dashed rounded-xl w-full py-3 hover:bg-[#092E20]/5 transition-colors"
               >
                  + Add Item
               </button>
             </div>

            <div className="pt-4 border-t border-gray-100">
               <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Payment Terms</label>
               <select
                 value={paymentTerms}
                 onChange={e => setPaymentTerms(e.target.value)}
                 className="w-full bg-gray-50 border border-gray-200 p-3 rounded-xl text-gray-900 font-medium focus:outline-none focus:border-[#092E20] focus:ring-1 focus:ring-[#092E20] transition-colors"
               >
                 <option value="" disabled>Select Payment Terms</option>
                 {PAYMENT_TERMS_OPTIONS.map(opt => (
                   <option key={opt} value={opt}>{opt}</option>
                 ))}
               </select>
            </div>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 space-y-2 text-sm">
             <div className="flex justify-between text-gray-600">
               <span>Sub Total:</span>
               <span className="font-semibold text-gray-900">₹ {subTotal.toFixed(2)}</span>
             </div>
             <div className="flex justify-between text-gray-600">
               <span>GST (18%):</span>
               <span className="font-semibold text-gray-900">₹ {gst.toFixed(2)}</span>
             </div>
             <div className="flex justify-between font-bold text-lg text-[#092E20] pt-2 border-t border-gray-200">
               <span>Total Amount:</span>
               <span>₹ {(typeof totalAmount === 'number' ? totalAmount : 0).toFixed(2)}</span>
             </div>
          </div>
        </div>
        
        <div className="p-4 bg-white border-t border-gray-100 flex gap-3 shrink-0">
          <button 
            onClick={generatePDF}
            className="hidden md:flex flex-1 items-center justify-center gap-2 py-3.5 px-4 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-colors"
          >
            <Download size={18}/> Preview PDF
          </button>
          <button 
            onClick={handleSave}
            disabled={saving || totalAmount === '' || totalAmount <= 0}
            className="flex-[2] py-3.5 px-4 bg-[#092E20] text-white font-medium rounded-xl hover:bg-[#092E20]/90 transition-transform active:scale-[0.98] disabled:opacity-50 flex justify-center items-center gap-2"
          >
            {saving ? 'Saving...' : <><Download size={18} /> Save & Download</>}
          </button>
        </div>
      </div>
    </div>
  );
}
