import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Ruler, Calendar, Star, ChevronRight, Award, Sparkles, Building, Home, Search } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent } from "./ui/card";

interface ValuationToolProps {
  onComplete?: (data: { area: string; year: string; condition: string }) => void;
}

const ValuationTool = ({ onComplete }: ValuationToolProps) => {
  const [area, setArea] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [condition, setCondition] = useState<string>("");
  const [displayPrice, setDisplayPrice] = useState(0);

  // Sichtbarkeits-Logik für den Stapel-Fluss
  const showYear = area.length > 0 && parseFloat(area) > 0;
  const showCondition = showYear && year.length === 4;
  const showResult = showCondition && condition !== "";

  const calculateRange = () => {
    const basePricePerM2 = 8200; 
    const areaNum = parseFloat(area) || 0;
    const yearNum = parseInt(year) || 1990;
    let conditionFactor = 1.0;
    if (condition === "basis") conditionFactor = 0.8;
    if (condition === "exklusiv") conditionFactor = 1.3;
    const yearFactor = yearNum > 2018 ? 1.2 : yearNum < 1965 ? 0.85 : 1.0;
    return areaNum * basePricePerM2 * conditionFactor * yearFactor;
  };

  useEffect(() => {
    if (showResult) {
      const targetValue = calculateRange();
      if (onComplete) onComplete({ area, year, condition });

      let start = displayPrice;
      const end = targetValue;
      const duration = 2000;
      const startTime = Date.now();

      const animate = () => {
        const now = Date.now();
        const progress = Math.min((now - startTime) / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * easeOut);
        setDisplayPrice(current);
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }
  }, [showResult, area, year, condition]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("de-DE", {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className="w-full max-w-lg mx-auto overflow-hidden bg-white/80 backdrop-blur-2xl border border-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[2.5rem] relative">
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-primary/5 pointer-events-none" />
      
      <CardContent className="p-8 md:p-10 relative z-10">
        {/* Tool Header */}
        <div className="flex items-center justify-between mb-8 border-b border-primary/5 pb-6">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-[10px] uppercase tracking-[0.3em] font-extrabold text-accent">Stellar Engine</span>
            </div>
            <h3 className="text-lg font-bold text-primary tracking-tight">WERT-CHECK: <span className="text-muted-foreground font-medium">MARKT-ANALYSE</span></h3>
          </div>
          <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
            <Search className="w-5 h-5 text-primary/40" />
          </div>
        </div>

        <div className="space-y-8">
          {/* Schritt 1: Fläche */}
          <div className="space-y-3">
            <label className="text-[11px] font-bold text-primary/40 uppercase tracking-widest flex items-center gap-2">
              <Ruler className="w-3 h-3" /> 1. Wohnfläche
            </label>
            <div className="relative group">
              <Input
                type="number"
                placeholder="m² eingeben"
                className="h-14 md:h-16 text-lg bg-white border-primary/10 focus:border-accent focus:ring-4 focus:ring-accent/5 transition-all rounded-2xl px-6"
                value={area}
                onChange={(e) => setArea(e.target.value)}
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">m²</span>
            </div>
          </div>

          {/* Schritt 2: Baujahr (Stacked Revelation) */}
          <AnimatePresence>
            {showYear && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <label className="text-[11px] font-bold text-primary/40 uppercase tracking-widest flex items-center gap-2">
                  <Calendar className="w-3 h-3" /> 2. Baujahr
                </label>
                <div className="relative">
                  <Input
                    type="number"
                    placeholder="z.B. 1998"
                    className="h-14 md:h-16 text-lg bg-white border-primary/10 focus:border-accent focus:ring-4 focus:ring-accent/5 transition-all rounded-2xl px-6"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    maxLength={4}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Schritt 3: Zustand */}
          <AnimatePresence>
            {showCondition && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <label className="text-[11px] font-bold text-primary/40 uppercase tracking-widest flex items-center gap-2">
                  <Star className="w-3 h-3" /> 3. Zustand
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "basis", label: "Basis", icon: Home },
                    { id: "standard", label: "Gepflegt", icon: Building },
                    { id: "exklusiv", label: "Luxus", icon: Award }
                  ].map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setCondition(c.id)}
                      className={`p-3 md:p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 ${
                        condition === c.id
                          ? "bg-primary text-white border-primary shadow-xl scale-[1.05]"
                          : "bg-white border-primary/10 text-primary hover:border-accent"
                      }`}
                    >
                      <c.icon className={`w-5 h-5 ${condition === c.id ? "text-accent" : "text-muted-foreground"}`} />
                      <span className="text-[10px] md:text-xs font-bold">{c.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Ergebnis-Panel */}
          <AnimatePresence>
            {showResult && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="pt-4"
              >
                <div className="bg-primary-gradient rounded-[2rem] p-6 md:p-8 text-white relative overflow-hidden shadow-2xl">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16" />
                  <p className="text-[10px] uppercase tracking-widest font-bold opacity-60 mb-4">Indikativer Marktwert</p>
                  
                  <div className="space-y-1 mb-8">
                    <p className="text-3xl md:text-4xl font-bold tracking-tighter">
                      {formatPrice(displayPrice * 0.95)}
                    </p>
                    <div className="flex items-center gap-2 opacity-40">
                      <div className="h-[1px] flex-1 bg-white" />
                      <span className="text-xs">bis</span>
                      <div className="h-[1px] flex-1 bg-white" />
                    </div>
                    <p className="text-xl md:text-2xl font-bold opacity-80">
                      {formatPrice(displayPrice * 1.05)}
                    </p>
                  </div>

                  <Button 
                    className="w-full bg-white text-primary hover:bg-accent hover:text-white h-14 md:h-16 rounded-2xl transition-all shadow-xl group border-none"
                    onClick={() => document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    <span className="font-bold">Analyse freischalten</span>
                    <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
};

export default ValuationTool;
