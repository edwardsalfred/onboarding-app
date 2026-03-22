export default function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans">
      <main className="flex flex-1 p-4">
        {children}
      </main>
    </div>
  );
}
