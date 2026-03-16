const ANCHOR = Date.UTC(1970, 0, 1); // 1 January 1970 (Thursday Wage Tolu)
const DAY = 24 * 60 * 60 * 1000;

export const getHari = (date: Date): string => {
  const hari = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return hari[date.getDay()];
};

export const getPasaran = (date: Date): string => {
  const current = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  const diffDays = Math.floor((current - ANCHOR) / DAY);
  const pasaranList = ["Legi", "Pahing", "Pon", "Wage", "Kliwon"];
  
  // 31 Dec 1944 is Legi, mapped to index 0.
  // 17 Aug 1945 is Kliwon, mapped to index 4.
  // We use simple safe modulo.
  const ANCHOR_PASARAN_INDEX = 3; // Wage (1 Jan 1970)
  const pasaranIndex = ((ANCHOR_PASARAN_INDEX + diffDays) % 5 + 5) % 5;
  
  return pasaranList[pasaranIndex];
};

export const getWukuId = (date: Date): string => {
    const current = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
    const diffDays = Math.floor((current - ANCHOR) / DAY);
    
    // 1 Jan 1970 is Thursday. Wuku week starts on Sunday.
    // So 1 Jan 1970 is already 4 days deep into the Wuku week (Sun=0, Mon=1, Tue=2, Wed=3, Thu=4).
    const elapsedWeeks = Math.floor((diffDays + 4) / 7);

    const wukuList = [
        "sinta", "landep", "wukir", "kurantil", "tolu", 
        "gumbreg", "warigalit", "warigagung", "julungwangi", "sungsang",
        "galungan", "kuningan", "langkir", "mandasiya", "julungpujut",
        "pahang", "kuruwelut", "marakeh", "tambir", "medangkungan",
        "maktal", "wuye", "manahil", "prangbakat", "bala",
        "wugu", "wayang", "kulawu", "dukut", "watugunung"
    ];

    const ANCHOR_WUKU_INDEX = 4; // Tolu

    const wukuIndex = ((ANCHOR_WUKU_INDEX + elapsedWeeks) % 30 + 30) % 30;

    return wukuList[wukuIndex];
};

export const calculateWeton = (date: Date) => {
    const result = {
        hari: getHari(date),
        pasaran: getPasaran(date),
        wuku: getWukuId(date)
    };
    
    console.log("Weton calculation:", {
        date,
        ...result
    });
    
    return result;
}

export const getNextDayWeton = (date: Date) => {
    const next = new Date(date);
    next.setDate(date.getDate() + 1);
    
    return calculateWeton(next);
}

import { WETON_REFERENCE } from "./weton_reference";

export const validateWetonEngine = () => {
    console.log("--- Validating Weton Engine ---");
    let allPassed = true;
    
    WETON_REFERENCE.forEach(test => {
        const result = calculateWeton(test.date);
        const passed = 
            result.hari === test.expected.hari &&
            result.pasaran === test.expected.pasaran &&
            result.wuku === test.expected.wuku;
            
        console.log(`Reference test [${test.date.toISOString()}]:`);
        console.log(`  Expected:`, test.expected);
        console.log(`  Actual:  `, result);
        console.log(`  Status:  `, passed ? "✅ PASS" : "❌ FAIL");
        
        if (!passed) allPassed = false;
    });
    
    console.log("-------------------------------");
    return allPassed;
}
