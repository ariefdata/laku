"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDiscovery } from "@/context/DiscoveryContext";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const INDONESIAN_MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember"
];

const DAYS = Array.from({ length: 31 }, (_, i) => (i + 1).toString());
const YEARS = Array.from({ length: 2020 - 1970 + 1 }, (_, i) => (1970 + i).toString()).reverse();

export default function BirthdateInput() {
  const router = useRouter();
  const { setBirthdate } = useDiscovery();
  const [day, setDay] = useState("1");
  const [month, setMonth] = useState("1");
  const [year, setYear] = useState("1995");
  const [error, setError] = useState("");

  const getFullDate = () => {
    if (!day || !month || !year) return null;
    const d = parseInt(day);
    const m = parseInt(month) - 1;
    const y = parseInt(year);
    const date = new Date(y, m, d);
    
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
    
    setBirthdate(dateObj);
    router.push("/discover/questions");
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full h-full flex flex-col justify-center max-w-md mx-auto min-h-[60vh] px-4"
    >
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
                  <select 
                    value={day}
                    onChange={(e) => {
                      setDay(e.target.value);
                      setError("");
                    }}
                    className="w-16 bg-transparent border-b border-white/20 pb-2 text-2xl md:text-3xl focus:outline-none focus:border-white transition-all duration-300 font-serif text-center text-white/80"
                    required
                  >
                    {DAYS.map(d => (
                      <option key={d} value={d} className="bg-neutral-900 text-white">{d}</option>
                    ))}
                  </select>

                  <select 
                    value={month}
                    onChange={(e) => {
                      setMonth(e.target.value);
                      setError("");
                    }}
                    className="flex-1 bg-transparent border-b border-white/20 pb-2 text-lg md:text-xl focus:outline-none focus:border-white transition-all duration-300 font-serif text-center text-white/80"
                    required
                  >
                    {INDONESIAN_MONTHS.map((m, idx) => (
                      <option key={m} value={idx + 1} className="bg-neutral-900 text-white">
                        {m}
                      </option>
                    ))}
                  </select>

                  <select 
                    value={year}
                    onChange={(e) => {
                      setYear(e.target.value);
                      setError("");
                    }}
                    className="w-24 bg-transparent border-b border-white/20 pb-2 text-2xl md:text-3xl focus:outline-none focus:border-white transition-all duration-300 font-serif text-center text-white/80"
                    required
                  >
                    {YEARS.map(y => (
                      <option key={y} value={y} className="bg-neutral-900 text-white">{y}</option>
                    ))}
                  </select>
                </div>

                <div className="h-12 flex flex-col items-center justify-center">
                  {selectedDate && (
                    <div className="text-center animate-in fade-in slide-in-from-top-2 duration-700">
                      <p className="text-[9px] uppercase tracking-[0.2em] text-gray-500 mb-1">Tanggal yang kamu pilih:</p>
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
    </motion.div>
  );
}


