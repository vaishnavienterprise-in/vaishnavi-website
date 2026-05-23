import { useState } from 'react';
import { updateLead } from '@/services/leadService';
import { MessageCircle, Mail, X, FileText } from 'lucide-react';
import { Lead } from '@/types';

interface CompanyProfileButtonProps {
  lead: Lead;
  onUpdate?: (updatedLead: Lead) => void;
  className?: string;
  isIconOnly?: boolean;
}

export function CompanyProfileButton({ lead, onUpdate, className, isIconOnly }: CompanyProfileButtonProps) {
  const [showModal, setShowModal] = useState(false);

  const handleShareProfile = async (method: 'whatsapp' | 'email') => {
    if (!lead || !lead.id) return;

    if (method === 'whatsapp' && lead.phoneNumber) {
        const text = encodeURIComponent(
`Hello ${lead.customerName || 'Customer'},

Thank you for your time.

We are Vaishnavi Enterprise, manufacturers of premium self-adhesive labels and packaging label solutions.

Please find our company profile below:

https://vaishnavienterprise.in/company-profile.pdf

Let us know your requirements.
We would be happy to assist you.

Regards,
Vaishnavi Enterprise`
        );
        window.open(`https://wa.me/${lead.phoneNumber.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
    } else if (method === 'email' && lead.email) {
        const subject = encodeURIComponent('Vaishnavi Enterprise Company Profile');
        const body = encodeURIComponent(
`Hello ${lead.customerName || 'Customer'},

Thank you for connecting with us.

Please find our company profile below:

https://vaishnavienterprise.in/company-profile.pdf

We specialize in premium self-adhesive label manufacturing solutions.

Looking forward to working with you.

Regards,
Vaishnavi Enterprise`
        );
        window.location.href = `mailto:${lead.email}?subject=${subject}&body=${body}`;
    }

    const now = Date.now();
    await updateLead(lead.id, {
        companyProfileSentAt: now,
        companyProfileSentMethod: method
    });
    
    if (onUpdate) {
        onUpdate({
            ...lead,
            companyProfileSentAt: now,
            companyProfileSentMethod: method
        });
    }
    
    setShowModal(false);
  };

  const handleButtonClick = (e: React.MouseEvent) => {
     e.preventDefault();
     e.stopPropagation();
     
     if (lead?.phoneNumber && lead?.email) {
        setShowModal(true);
     } else if (lead?.phoneNumber) {
        handleShareProfile('whatsapp');
     } else if (lead?.email) {
        handleShareProfile('email');
     } else {
        alert("No phone number or email available to share the profile.");
     }
  };

  return (
      <>
         <button 
           onClick={handleButtonClick} 
           className={className || `bg-indigo-600 text-white hover:bg-indigo-700 flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-colors shadow-sm active:scale-95`}
           title="Send Company Profile"
         >
            <FileText size={18} /> {isIconOnly ? null : 'Company Profile'}
         </button>

         {showModal && (
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
               <div className="bg-white max-w-sm w-full rounded-[2rem] shadow-2xl p-6" onClick={(e) => e.stopPropagation()}>
                 <div className="flex justify-between items-center mb-6">
                   <h3 className="text-xl font-bold text-[#092E20]">Share Profile</h3>
                   <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-gray-900 bg-gray-50 rounded-xl transition-colors">
                     <X size={20} />
                   </button>
                 </div>
                 <p className="text-gray-600 mb-6 text-sm">How would you like to send the company profile to {lead.customerName}?</p>
                 <div className="space-y-3">
                   <button 
                     onClick={() => handleShareProfile('whatsapp')}
                     className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-[#25D366] text-white font-bold rounded-xl hover:bg-[#1da851] transition-colors"
                   >
                     <MessageCircle size={20} /> Send via WhatsApp
                   </button>
                   <button 
                     onClick={() => handleShareProfile('email')}
                     className="w-full flex items-center justify-center gap-3 py-4 px-6 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
                   >
                     <Mail size={20} /> Send via Email
                   </button>
                 </div>
               </div>
            </div>
         )}
      </>
  );
}
