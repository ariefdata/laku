"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDiscovery } from "@/context/DiscoveryContext";
import { ArrowRight } from "lucide-react";

export default function BirthdateInput() {
  const router = useRouter();
  const { setBirthdate } = useDiscovery();
  const [day, setDay] = useState("");
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [error, setError] = useState("");

  const getFullDate = () => {
    if (!day || !month || !year) return null;
    const d = parseInt(day);
    const m = parseInt(month) - 1;
    const y = parseInt(year);
    const date = new Date(y, m, d);
    
    // Validate if the date is real (e.g., not Feb 31)
    if (date.getFullYear() === y && date.getMonth() === m && date.getDate() === d) {
      return date;
    }
    return null;
  };

  const selectedDate = getFullDate();

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    const dateObj = getFullDate();
    
    if (!dateObj) {
      setError("Silakan masukkan tanggal lahir yang valid.");
      return;
    }
    
    // Basic year range validation for realistic birthdates
    if (dateObj.getFullYear() < 1900 || dateObj.getFullYear() > new Date().getFullYear()) {
      setError("Tahun tidak valid.");
      return;
    }

    setBirthdate(dateObj);
    router.push("/discover/questions");
  };

  return (
    <div className="w-full h-full flex flex-col justify-center max-w-md mx-auto min-h-[60vh] px-4">
        <h2 className="font-serif text-3xl md:text-4xl tracking-wide mb-12 text-center text-white/90">
          Kapan Perjalananmu Dimulai?
        </h2>
        
        <form onSubmit={handleContinue} className="flex flex-col gap-12">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-1 text-center mb-2">
                  <label className="text-[10px] tracking-[0.3em] uppercase text-gray-500 font-sans">
                      Tanggal Lahir
                  </label>
                  <p className="text-[10px] text-gray-600 font-sans opacity-60">TGL / BLN / THN</p>
                </div>
                
                <div className="flex items-center justify-center gap-4">
                  <input 
                    type="number"
                    placeholder="17"
                    value={day}
                    onChange={(e) => {
                      setDay(e.target.value.slice(0, 2));
                      setError("");
                    }}
                    className="w-16 bg-transparent border-b border-white/20 pb-2 text-2xl md:text-3xl focus:outline-none focus:border-white transition-all duration-300 font-serif text-center placeholder:text-white/10"
                    required
                  />
                  <span className="text-white/20 text-xl">/</span>
                  <input 
                    type="number"
                    placeholder="08"
                    value={month}
                    onChange={(e) => {
                      setMonth(e.target.value.slice(0, 2));
                      setError("");
                    }}
                    className="w-16 bg-transparent border-b border-white/20 pb-2 text-2xl md:text-3xl focus:outline-none focus:border-white transition-all duration-300 font-serif text-center placeholder:text-white/10"
                    required
                  />
                  <span className="text-white/20 text-xl">/</span>
                  <input 
                    type="number"
                    placeholder="1998"
                    value={year}
                    onChange={(e) => {
                      setYear(e.target.value.slice(0, 4));
                      setError("");
                    }}
                    className="w-24 bg-transparent border-b border-white/20 pb-2 text-2xl md:text-3xl focus:outline-none focus:border-white transition-all duration-300 font-serif text-center placeholder:text-white/10"
                    required
                  />
                </div>

                <div className="h-12 flex flex-col items-center justify-center">
                  {selectedDate && (
                    <div className="text-center animate-in fade-in slide-in-from-top-2 duration-700">
                      <p className="text-[9px] uppercase tracking-[0.2em] text-gray-500 mb-1">Terbaca sebagai:</p>
                      <p className="text-base text-gray-300 font-serif italic text-white/80">
                        {selectedDate.toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </p>
                    </div>
                  )}
                  {error && <p className="text-red-400/80 text-xs tracking-wide text-center">{error}</p>}
                </div>
              </div>

            <button 
              type="submit"
              className="mt-4 self-center group inline-flex items-center gap-3 px-10 py-4 bg-white text-black hover:bg-gray-200 transition-all duration-500 rounded-sm font-medium tracking-[0.2em] text-xs uppercase"
            >
              Lanjutkan
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
        </form>
    </div>
  );
}

