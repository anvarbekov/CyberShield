import DashboardSidebar from '@/components/layout/DashboardSidebar';

export const metadata = {
  title: 'Dashboard | CyberShield',
};

export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen bg-[#030305] overflow-hidden">
      <DashboardSidebar />
      <div className="flex-1 overflow-hidden flex flex-col">
        {children}
      </div>
    </div>
  );
}
