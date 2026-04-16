"use client";

import { Lock } from "lucide-react";

export function WaitlistForm() {
  return (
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
          className="w-full bg-[#1c1c22] doppelrand text-white px-6 py-5 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#e8b86d]/50 transition-all font-mono text-sm"
        />
      </div>
      <button 
        type="submit" 
        className="w-full bg-white text-[#0c0c0f] font-bold py-5 rounded-xl hover:bg-zinc-200 transition-transform hover:scale-[0.98] trans-spring flex justify-center items-center gap-2 doppelrand"
      >
        <Lock className="w-4 h-4" /> Secure Lifetime Access ($149)
      </button>
    </form>
  );
}
