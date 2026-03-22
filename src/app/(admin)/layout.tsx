import { AdminNav } from "@/components/admin/AdminNav";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans">
      <header className="flex h-16 items-center border-b bg-white px-4">
        <AdminNav />
      </header>
      <main className="flex flex-1 p-4">
        {children}
      </main>
    </div>
  );
}
