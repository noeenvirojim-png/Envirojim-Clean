import { Sidebar } from '@/components/layout/sidebar';
import { MobileNav } from '@/components/layout/mobile-nav';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen w-full bg-slate-50 dark:bg-slate-950">
            {/* Desktop Sidebar */}
            <div className="hidden md:flex flex-col w-64 fixed inset-y-0 z-50">
                <Sidebar className="w-full h-full" />
            </div>

            {/* Main Content Area */}
            <main className="md:pl-64 flex flex-col min-h-screen w-full transition-all">
                {/* Mobile Header */}
                <div className="md:hidden flex items-center p-4 border-b bg-white dark:bg-slate-900 sticky top-0 z-40">
                    <MobileNav />
                    <span className="ml-4 font-bold text-lg">EnviroJim Pro</span>
                </div>

                {/* Page Content */}
                <div className="flex-1 p-4 md:p-8 overflow-y-auto">
                    {children}
                </div>
            </main>
        </div>
    );
}
