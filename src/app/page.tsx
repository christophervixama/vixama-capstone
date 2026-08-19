import Playground from "@/components/Playground";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white p-8">
      <header className="max-w-4xl mx-auto mb-8 text-center space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Vixama Studio</h1>
        <p className="text-slate-400">
          Accessible AI Component Generator with Guaranteed Fallbacks
        </p>
      </header>
      <Playground />
    </main>
  );
}