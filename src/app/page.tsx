import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, Zap, Lock, Terminal } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-[#0c0c0f] text-zinc-50 font-sans selection:bg-[#e8b86d] selection:text-[#0c0c0f]">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/[0.06] bg-[#0c0c0f]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-[#e8b86d] grid place-items-center">
              <Zap className="w-3.5 h-3.5 text-[#0c0c0f] fill-current" />
            </div>
            <span className="text-sm font-bold tracking-tight text-white">Story-Log Hub</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/blog" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
              The Vault (Blog)
            </Link>
            <a href="#waitlist" className="px-4 py-2 rounded-md bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] text-sm font-medium transition-all">
              Join Waitlist
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto px-6 pt-40 pb-24 grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#e8b86d]/10 border border-[#e8b86d]/20">
            <div className="w-1.5 h-1.5 rounded-full bg-[#e8b86d] animate-pulse"></div>
            <span className="text-xs font-semibold tracking-widest uppercase text-[#e8b86d]">Vanguard Protocol V2</span>
          </div>
          
          <h1 className="text-[clamp(40px,5vw,64px)] font-extrabold leading-[1.05] tracking-tight">
            당신의 <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-100 to-zinc-500">대화</span>가<br/>
            잠들지 않는 <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e8b86d] to-[#d69f45]">자산</span>으로.
          </h1>
          
          <p className="text-lg text-zinc-400 leading-relaxed max-w-lg">
            로컬 환경에서 AI와 나눈 모든 고민과 발견을 수집하여, 인간의 개입 없이 Vercel 블로그와 X(Twitter), LinkedIn으로 자동 직행하는 무인 자산화 엔진.
          </p>
          
          <div className="flex items-center gap-4 pt-4">
            <a href="#waitlist" className="group relative px-6 py-3.5 bg-[#e8b86d] text-[#0c0c0f] font-bold rounded-lg overflow-hidden transition-transform hover:scale-[0.98]">
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              <span className="relative flex items-center gap-2">
                Get Lifetime Access <ArrowRight className="w-4 h-4" />
              </span>
            </a>
            <Link href="/blog" className="px-6 py-3.5 bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] font-medium rounded-lg transition-colors">
              Read the Log
            </Link>
          </div>
        </div>

        {/* Hero Visual Mockup */}
        <div className="relative isolate">
          <div className="absolute -inset-x-20 -inset-y-20 bg-gradient-to-r from-[#e8b86d]/20 to-transparent blur-[120px] -z-10 rounded-full opacity-50"></div>
          <div className="relative rounded-2xl bg-[#141418] border border-white/[0.08] overflow-hidden shadow-2xl">
            <div className="h-10 border-b border-white/[0.06] flex items-center px-4 gap-2 bg-[#1c1c22]">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="mx-auto text-xs font-mono text-zinc-500 flex items-center gap-2">
                <Terminal className="w-3 h-3" /> watcher.py --mode live
              </div>
            </div>
            <div className="p-6 font-mono text-[13px] leading-relaxed text-zinc-300">
              <div className="text-zinc-500">2026-04-15 18:32:15 [INFO] Session detected: 3B9E508...</div>
              <div className="text-[#e8b86d]">2026-04-15 18:32:18 [LLM] Transforming raw logs...</div>
              <div className="text-zinc-300">2026-04-15 18:32:21 [GitOps] Copied 1 MD file. Pushed to remote.</div>
              <div className="text-green-400">2026-04-15 18:32:25 [Buffer] GraphQL publish success (X, LinkedIn).</div>
              <div className="mt-4 text-white">✅ Autonomous pipeline cycle complete.</div>
              <div className="animate-pulse mt-2 px-1 py-0.5 bg-white/10 inline-block">_</div>
            </div>
          </div>
        </div>
      </main>

      {/* Waitlist / Pricing Section */}
      <section id="waitlist" className="border-t border-white/[0.06] bg-[#141418] py-32 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#e8b86d]/10 blur-[150px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-xl mx-auto px-6 relative z-10 text-center">
          <Sparkles className="w-8 h-8 text-[#e8b86d] mx-auto mb-6" />
          <h2 className="text-3xl font-bold text-white mb-4">The ultimate leverage protocol.</h2>
          <p className="text-zinc-400 mb-10 text-lg">
            얼리 액세스에 등록하고 $149 라이프타임 딜을 확보하세요.
          </p>

          <form 
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              const input = e.currentTarget.elements.namedItem('email') as HTMLInputElement;
              const btn = e.currentTarget.querySelector('button');
              if(btn) {
                btn.innerHTML = 'Secured.';
                btn.classList.add('bg-green-500', 'text-white');
              }
              fetch('http://localhost:8765/api/waitlist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: input.value })
              }).catch(console.error);
            }}
          >
            <div className="relative">
              <input 
                type="email" 
                name="email"
                required
                placeholder="founder@vanguard.com" 
                className="w-full bg-[#1c1c22] border border-white/[0.08] text-white px-5 py-4 rounded-xl focus:outline-none focus:border-[#e8b86d]/50 focus:ring-1 focus:ring-[#e8b86d]/50 transition-all font-mono text-sm"
              />
            </div>
            <button 
              type="submit" 
              className="w-full bg-white text-[#0c0c0f] font-bold py-4 rounded-xl hover:bg-zinc-200 transition-colors flex justify-center items-center gap-2"
            >
              <Lock className="w-4 h-4" /> Secure Lifetime Access ($149)
            </button>
          </form>
          <div className="mt-8 text-xs text-zinc-500 text-center">
            * 100% 로컬 프라이버시 보장. 데이터는 당신의 데스크탑을 벗어나지 않습니다.
          </div>
        </div>
      </section>
    </div>
  );
}
