import { DashboardStats } from "@/components/admin/DashboardStats";
import { RevenueChart } from "@/components/admin/RevenueChart";

export default function DashboardPage() {
  return (
    <div className="flex flex-col flex-1">
      <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black mb-8">
        Admin Dashboard
      </h1>
      <DashboardStats />
      <div className="mt-8">
        <RevenueChart />
      </div>
    </div>
  );
}
