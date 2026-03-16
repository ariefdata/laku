"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDiscovery } from "@/context/DiscoveryContext";
import { ArrowRight } from "lucide-react";

export default function BirthdateInput() {
  const router = useRouter();
  const { setBirthdate } = useDiscovery();
  const [dateStr, setDateStr] = useState("");
  const [error, setError] = useState("");

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dateStr) {
      setError("Silakan masukkan tanggal lahir Anda.");
      return;
    }
    
    const dateObj = new Date(dateStr);
    if (isNaN(dateObj.getTime())) {
      setError("Format tanggal lahir tidak valid.");
      return;
    }

    setBirthdate(dateObj);
    console.log("Saved birthdate:", dateObj);
    router.push("/discover/questions");
  };

  return (
    <div className="w-full h-full flex flex-col justify-center max-w-md mx-auto min-h-[60vh] px-4">
        <h2 className="font-serif text-3xl md:text-4xl tracking-wide mb-8 text-center">
          Kapan Anda Memulai Perjalanan Ini?
        </h2>
        
        <form onSubmit={handleContinue} className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <label htmlFor="birthdate" className="text-sm tracking-widest uppercase text-gray-500 font-sans">
                  Tanggal Lahir
              </label>
              <input 
                type="date" 
                id="birthdate"
                value={dateStr}
                onChange={(e) => {
                  setDateStr(e.target.value);
                  setError("");
                }}
                className="bg-transparent border-b border-white/20 pb-2 text-xl md:text-2xl focus:outline-none focus:border-white transition-colors duration-300 font-sans tracking-wide pt-2"
                required
              />
              {error && <p className="text-red-400 text-sm tracking-wide mt-2">{error}</p>}
            </div>

            <button 
              type="submit"
              className="mt-8 self-end group inline-flex items-center gap-3 px-8 py-3 bg-white text-black hover:bg-gray-200 transition-all duration-300 rounded-sm font-medium tracking-wider text-sm uppercase"
            >
              Lanjutkan
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
        </form>
    </div>
  );
}
