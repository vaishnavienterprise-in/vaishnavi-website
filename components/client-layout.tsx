'use client';

import { AuthProvider, useAuth } from '@/hooks/use-auth';
import { Home, PhoneCall, CalendarClock, Users, PlusCircle, LogOut } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Calling', href: '/calling', icon: PhoneCall },
  { name: 'Follow-Ups', href: '/follow-ups', icon: CalendarClock },
  { name: 'Leads', href: '/leads', icon: Users },
];

function Navigation() {
  const pathname = usePathname();
  const { signOut } = useAuth();
  
  return (
    <>
      <aside className="hidden md:flex flex-col w-64 bg-white border-r h-screen fixed left-0 top-0 z-40">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-[#092E20] tracking-tight">VAISHNAVI CRM</h1>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                  active ? 'bg-[#092E20] text-white' : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <item.icon size={20} className={active ? 'text-white' : 'text-gray-500'} />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t space-y-3">
           <Link href="/add-lead" className="flex items-center justify-center gap-2 bg-[#092E20] text-white px-4 py-3 rounded-xl hover:bg-[#092E20]/90 transition-colors">
             <PlusCircle size={20} />
             <span className="font-medium">Add Lead</span>
           </Link>
           <button onClick={signOut} className="flex w-full items-center justify-center gap-2 text-gray-600 hover:bg-gray-100 px-4 py-3 rounded-xl transition-colors">
             <LogOut size={20} />
             <span className="font-medium">Sign Out</span>
           </button>
        </div>
      </aside>

      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t pb-[env(safe-area-inset-bottom)] flex items-center justify-around z-50">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link 
              key={item.name} 
              href={item.href}
              className={`flex flex-col items-center gap-1 p-3 flex-1 transition-colors ${active ? 'text-[#092E20]' : 'text-gray-500'}`}
            >
              <item.icon size={24} strokeWidth={active ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          )
        })}
      </nav>

      <div className="md:hidden fixed bottom-20 right-4 z-40">
        <Link 
          href="/add-lead" 
          className="flex items-center justify-center w-14 h-14 bg-[#092E20] text-white rounded-full shadow-lg hover:bg-[#092E20]/90 transition-transform active:scale-95"
        >
          <PlusCircle size={28} />
        </Link>
      </div>
    </>
  );
}

function MainLayout({ children }: { children: React.ReactNode }) {
  const { user, loading, signIn } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><div className="w-8 h-8 border-4 border-[#092E20] border-t-transparent flex-shrink-0 animate-spin rounded-full"></div></div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
        <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl flex flex-col items-center m-auto mt-20">
          <div className="w-16 h-16 bg-[#092E20] rounded-2xl flex items-center justify-center text-white font-bold text-3xl mb-6">VE</div>
          <h1 className="text-2xl font-bold text-[#092E20] mb-2 text-center">Vaishnavi CRM</h1>
          <p className="text-gray-500 text-center mb-8">Sales Operating System</p>
          <button 
            onClick={signIn}
            className="w-full bg-[#092E20] text-white font-medium py-4 rounded-full text-lg hover:bg-[#092E20]/90 transition-transform active:scale-[0.98]"
          >
            Sign in with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Navigation />
      <main className="flex-1 md:ml-64 pb-24 md:pb-0 relative max-w-[100vw] overflow-x-hidden md:max-w-[calc(100vw-16rem)]">
         <div className="p-4 md:p-8 max-w-7xl mx-auto">
            {children}
         </div>
      </main>
    </div>
  );
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <MainLayout>{children}</MainLayout>
    </AuthProvider>
  );
}
