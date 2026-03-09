import TriviaGame from './components/TriviaGame';
import questionsData from '../public/data/questions.json';

export default function Home() {
  return (
    <main className="h-[100dvh] w-full bg-[#050B14] text-slate-50 flex items-center justify-center p-4 selection:bg-cyan-500/30 overflow-hidden relative font-sans">

      {/* Background ambient lighting */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Pattern overlay */}
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay pointer-events-none" />

      {/* Grid effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Game Component */}
      <TriviaGame questions={questionsData} />
    </main>
  );
}
