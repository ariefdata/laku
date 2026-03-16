import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-6 md:p-12 text-center bg-[#000000] text-[#F0F0F0]">
      <div className="max-w-2xl mx-auto space-y-12">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-wide leading-tight">
          Temukan Arketipe Hidupmu
        </h1>
        
        <p className="text-sm md:text-base text-gray-400 font-sans tracking-widest leading-relaxed max-w-lg mx-auto">
          Laku adalah sistem identity discovery berbasis kalender Jawa yang membantu kamu memahami pola hidup dan energi dirimu.
        </p>

        <div className="pt-8">
          <Link 
            href="/discover/birthdate"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-white text-black hover:bg-gray-200 transition-all duration-300 rounded-sm font-medium tracking-wider text-sm uppercase"
          >
            Mulai Temukan Arketipemu
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </main>
  );
}
