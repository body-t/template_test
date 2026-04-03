import { Star, MapPin, Phone, Mail, Clock, Award, Users, TrendingUp, Home, Building2, LandPlot, Store, ChevronRight, Shield, BarChart3, Handshake, X, Check, MessageSquare, Camera, Key } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useToast } from "@/hooks/use-toast";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import ScrollReveal from "@/components/ScrollReveal";
import BackgroundEffect from "@/components/BackgroundEffect";
import { useState, useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import ValuationTool from "@/components/ValuationTool";

const Counter = ({ value, duration = 2, suffix = "" }: { value: number; duration?: number; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const totalSteps = 60;
      const stepTime = (duration * 1000) / totalSteps;
      const increment = end / totalSteps;

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

const reviews = [
  { name: "Sandra M.", text: "Herr Berger hat unsere Wohnung in nur 3 Wochen verkauft – und das deutlich über dem erwarteten Preis!", rating: 5 },
  { name: "Thomas K.", text: "Professionell, transparent und immer erreichbar. Absolute Empfehlung für jeden Immobilienverkauf.", rating: 5 },
  { name: "Familie Weber", text: "Von der Bewertung bis zum Notar – alles aus einer Hand. So stressfrei hatten wir uns das nicht vorgestellt.", rating: 5 },
  { name: "Dr. Michael R.", text: "Exzellente Marktkenntnis und Verhandlungsgeschick. 12% über dem Schätzwert erzielt!", rating: 5 },
];

const problems = [
  { problem: "Den wahren Wert verschenken", solution: "Profit-Analyse: Unsichtbare Wertfaktoren aktivieren" },
  { problem: "Monate ohne ernsthaftes Kaufinteresse", solution: "Besucher-Filter: Nur qualifizierte Käufer sehen Ihr Heim" },
  { problem: "Stress durch Besichtigungstourismus", solution: "Vorqualifizierung – nur ernsthafte Interessenten" },
  { problem: "Unklare Rechtslage und versteckte Kosten", solution: "Vollständige Abwicklung mit rechtlicher Begleitung" },
  { problem: "Mangelnde Erreichbarkeit des Maklers", solution: "Persönlicher Fokus durch limitierte Mandatsaufnahme" },
];

const references = [
  { type: "Penthouse", location: "München-Bogenhausen", duration: "18 Tage", value: "1.250.000 €", overMarket: 14 },
  { type: "Einfamilienhaus", location: "Grünwald", duration: "25 Tage", value: "2.180.000 €", overMarket: 11 },
  { type: "Eigentumswohnung", location: "München-Schwabing", duration: "12 Tage", value: "685.000 €", overMarket: 9 },
  { type: "Doppelhaushälfte", location: "Starnberg", duration: "21 Tage", value: "1.450.000 €", overMarket: 16 },
];

const processSteps = [
  {
    title: "Strategie-Check",
    description: "15-minütige Analyse Ihrer Ziele. Risikofrei und diskret.",
    icon: MessageSquare,
  },
  {
    title: "Markt-Einstufung",
    description: "Exklusive Wertermittlung & Strategie für den Maximalpreis.",
    icon: BarChart3,
  },
  {
    title: "Sichtbarkeits-Boost",
    description: "Hochwertige Inszenierung für maximale Begehrlichkeit.",
    icon: Camera,
  },
  {
    title: "Buyer-Screening",
    description: "Selektion echter Interessenten & strukturierte Besichtigungen.",
    icon: Users,
  },
  {
    title: "Sicherer Abschluss",
    description: "Professionelle Verhandlung & Begleitung bis zum Notar.",
    icon: Key,
  },
];

const faqs = [
  { q: "Was kostet eine Immobilienbewertung bei Ihnen?", a: "Die Erstbewertung Ihrer Immobilie ist vollkommen kostenlos und unverbindlich. Ich erstelle eine fundierte Marktanalyse basierend auf aktuellen Vergleichsdaten, Lage und Zustand Ihrer Immobilie – ohne versteckte Kosten." },
  { q: "Wie lange dauert ein Immobilienverkauf in München?", a: "Im Durchschnitt verkaufe ich Immobilien innerhalb von 19 Tagen. Durch gezielte Vermarktung an mein Netzwerk vorqualifizierter Käufer und professionelles Marketing erreiche ich deutlich kürzere Verkaufszeiten als der Marktdurchschnitt." },
  { q: "Warum sollte ich einen Makler beauftragen statt privat zu verkaufen?", a: "Privatverkäufer erzielen statistisch 10-15% weniger als mit professioneller Begleitung. Ich übernehme die komplette Abwicklung – von der Bewertung über die Vermarktung bis zum Notartermin – und erziele regelmäßig Preise über dem Marktwert." },
  { q: "Welche Unterlagen brauche ich für den Immobilienverkauf?", a: "Grundbuchauszug, Energieausweis, Grundrisse und Wohnflächenberechnung sind die wichtigsten Dokumente. Keine Sorge – ich unterstütze Sie bei der Beschaffung aller notwendigen Unterlagen und kümmere mich um fehlende Dokumente." },
  { q: "Wie funktioniert die Zusammenarbeit mit Ihnen?", a: "Nach einem kostenlosen Erstgespräch erstelle ich eine Marktanalyse. Dann besprechen wir gemeinsam die Vermarktungsstrategie. Ich kümmere mich um professionelle Fotos, Exposé-Erstellung, Käufersuche, Besichtigungen und die gesamte Abwicklung bis zum Notar." },
];

const Index = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ propertyType: "", zip: "", info: "", name: "", phone: "", email: "" });
  const [activeReview, setActiveReview] = useState(0);
  const [activeRef, setActiveRef] = useState(0);
  
  const processRef = useRef<HTMLElement>(null);
  const reviewSliderRef = useRef<HTMLDivElement>(null);
  const refSliderRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: processRef,
    offset: ["start center", "end center"]
  });
  
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Auto-scroll logic for mobile sliders
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    if (!isMobile) return;

    const interval = setInterval(() => {
      if (reviewSliderRef.current) {
        const nextReview = (activeReview + 1) % reviews.length;
        const scrollAmount = reviewSliderRef.current.offsetWidth * 0.75 + 24; // 75% width + gap
        reviewSliderRef.current.scrollTo({ left: nextReview * scrollAmount, behavior: "smooth" });
        setActiveReview(nextReview);
      }
      if (refSliderRef.current) {
        const nextRef = (activeRef + 1) % references.length;
        const scrollAmount = refSliderRef.current.offsetWidth * 0.75 + 24;
        refSliderRef.current.scrollTo({ left: nextRef * scrollAmount, behavior: "smooth" });
        setActiveRef(nextRef);
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [activeReview, activeRef]);

  const scrollToForm = () => document.getElementById("kontakt")?.scrollIntoView({ behavior: "smooth" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      toast({ title: "Bitte füllen Sie alle Pflichtfelder aus.", variant: "destructive" });
      return;
    }
    toast({ title: "Vielen Dank!", description: "Wir melden uns innerhalb von 24 Stunden bei Ihnen." });
    setFormData({ propertyType: "", zip: "", info: "", name: "", phone: "", email: "" });
  };

  return (
    <div className="min-h-screen relative">
      <BackgroundEffect />
      {/* Sticky Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/30 backdrop-blur-sm border-b border-white/10 transition-colors duration-500">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight text-primary">BERGER <span className="text-accent">IMMOBILIEN</span></span>
          <Button onClick={scrollToForm} size="sm" className="bg-primary-gradient text-white hover:opacity-90 transition-opacity rounded-full px-5 md:px-6 text-xs md:text-sm animate-pulse-subtle shadow-lg shadow-accent/20">
            <span className="md:hidden">Checken</span>
            <span className="hidden md:inline">Kapazität prüfen</span>
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-24 md:pt-48 md:pb-48 overflow-hidden">
        {/* Background Luxury Image with Mask & Cinematic Motion */}
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            src="/luxury-hero.png" 
            alt="Luxury Property" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white via-white/60 to-white/30 md:via-white/40 md:to-white/10" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-transparent to-transparent md:from-white/60" />
          <div className="absolute inset-0 bg-tech-grid bg-[size:40px_40px] opacity-[0.05]" />
        </div>

        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[140px] animate-pulse z-10" />
        
        <div className="relative max-w-6xl mx-auto px-4 text-center z-20">
          <ScrollReveal>
            <div className="inline-flex flex-col md:flex-row items-center gap-1 md:gap-2 bg-white/60 text-accent border border-accent/20 rounded-2xl md:rounded-full px-5 py-3 md:px-4 md:py-1.5 text-xs md:text-sm font-bold mb-10 backdrop-blur-md shadow-lg shadow-accent/5">
              <Award className="w-5 h-5 md:w-4 md:h-4 text-accent animate-pulse" />
              <span className="text-center">Über <Counter value={200} /> erfolgreiche Verkäufe in München</span>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h1 className="text-3xl md:text-6xl lg:text-7xl font-bold tracking-tight text-primary leading-[1.15] md:leading-tight max-w-4xl mx-auto">
              Maximale Rendite. Voller Fokus.{" "}
              <span className="text-accent">+<Counter value={12} suffix="%" /> über Marktwert.</span>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Keine Massenabfertigung. Ich konzentriere mich ausschließlich auf exklusive Mandate für maximale Ergebnisse in München & Umgebung.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.3}>
            <Button onClick={scrollToForm} size="lg" className="mt-8 md:mt-10 bg-primary-gradient text-white hover:scale-105 transition-all text-base md:text-lg px-6 py-5 md:px-10 md:py-7 shadow-2xl shadow-accent/20 rounded-full group w-full sm:w-auto">
              <span className="md:hidden">Wertpotenzial jetzt prüfen</span>
              <span className="hidden md:inline">Ja, ich will das Potenzial meiner Immobilie erfahren</span>
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform shrink-0" />
            </Button>
          </ScrollReveal>
          <ScrollReveal delay={0.4}>
            <div className="mt-12 flex flex-col items-center justify-center gap-3 text-sm text-muted-foreground">
              <div className="flex gap-1 md:gap-0.5">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 md:w-4 md:h-4 fill-accent text-accent" />)}
              </div>
              <div className="flex flex-col md:flex-row items-center gap-1 md:gap-3">
                <span className="font-bold text-foreground text-base md:text-sm">4.9/5 Bewertung</span>
                <span className="hidden md:block w-1 h-1 rounded-full bg-muted-foreground" />
                <span className="text-xs md:text-sm uppercase tracking-wider font-medium">Das Vertrauen von über 200 Eigentümern</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 md:py-32 relative">
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Das sagen unsere Klienten</h2>
              <p className="text-muted-foreground mt-3">Echte Bewertungen von echten Eigentümern</p>
            </div>
          </ScrollReveal>
          <div className="relative group">
            <div ref={reviewSliderRef} className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pb-6 md:pb-0 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
              {reviews.map((r, i) => (
                <ScrollReveal key={i} delay={i * 0.1} className="min-w-[75%] md:min-w-0 snap-center">
                  <Card className="h-full bg-white/50 backdrop-blur-sm border-white/20 hover:shadow-xl md:hover:-translate-y-1 transition-all duration-300">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex mb-3 md:mb-4">
                        {[...Array(r.rating)].map((_, j) => <Star key={j} className="w-3 h-3 md:w-4 md:h-4 fill-accent text-accent" />)}
                      </div>
                      <p className="text-sm md:text-[15px] text-foreground/90 leading-relaxed italic">"{r.text}"</p>
                      <div className="mt-4 md:mt-6 pt-4 border-t border-muted flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">{r.name[0]}</div>
                        <p className="text-sm font-bold text-primary">{r.name}</p>
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
            {/* Pagination Dots (Mobile) */}
            <div className="flex justify-center gap-1.5 mt-2 md:hidden">
              {reviews.map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === activeReview ? "bg-accent w-4" : "bg-accent/20"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-16 md:py-32 relative">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-accent/5 rounded-full blur-[100px] -translate-y-1/2 -ml-32" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tight">Häufige Fehler beim Verkauf</h2>
              <p className="text-muted-foreground mt-4 text-lg">Und wie wir sie technologisch & strategisch lösen</p>
            </div>
          </ScrollReveal>
          <div className="space-y-6 max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 max-w-5xl mx-auto">
            {problems.slice(0, 3).map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <Card className="overflow-hidden border-white/20 bg-white shadow-xl relative group h-full">
                  {/* Mobile-First Matrix Design */}
                  <div className="p-4 bg-destructive/5 flex items-center gap-3 border-b border-destructive/5">
                    <div className="w-6 h-6 rounded-full bg-destructive/10 flex items-center justify-center shrink-0">
                      <X className="w-3 h-3 text-destructive" />
                    </div>
                    <span className="text-[11px] md:text-xs font-semibold text-destructive/80 uppercase tracking-tight">{item.problem}</span>
                  </div>
                  <div className="p-5 md:p-6 bg-primary-gradient text-white flex flex-col gap-3 relative overflow-hidden h-full">
                    <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none" />
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 backdrop-blur-md">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm md:text-base font-bold leading-tight">{item.solution}</span>
                    </div>
                    <div className="mt-auto pt-2">
                       <div className="h-1 w-12 bg-accent rounded-full shadow-[0_0_10px_rgba(5,174,204,0.5)]" />
                    </div>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
          </div>
        </div>
      </section>

      {/* References */}
      <section className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Erfolgreich verkauft</h2>
              <p className="text-muted-foreground mt-3">Ausgewählte Referenzen aus München & Umgebung</p>
            </div>
          </ScrollReveal>
          <div className="relative group">
            <div ref={refSliderRef} className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto pb-6 md:pb-0 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
              {references.map((ref, i) => (
                <ScrollReveal key={i} delay={i * 0.1} className="min-w-[75%] md:min-w-0 snap-center">
                  <Card className="overflow-hidden bg-white hover:shadow-2xl transition-all duration-500 border-white/20 group h-full">
                    <div className="h-40 md:h-48 bg-tech-grid bg-[size:20px_20px] bg-primary/5 flex items-center justify-center relative overflow-hidden">
                      <img 
                        src={
                          ref.type === "Penthouse" ? "/ref-penthouse.png" : 
                          ref.type === "Einfamilienhaus" ? "/ref-haus.png" : 
                          ref.type === "Eigentumswohnung" ? "/ref-wohnung.png" : 
                          ref.type === "Doppelhaushälfte" ? "/ref-doppelhaus.png" : ""
                        } 
                        alt={ref.type} 
                        className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-50 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <CardContent className="p-5 md:p-6">
                      <h3 className="font-bold text-primary text-base md:text-lg group-hover:text-accent transition-colors">{ref.type}</h3>
                      <div className="flex items-center gap-2 text-xs md:text-sm text-muted-foreground mt-2">
                        <MapPin className="w-3.5 h-3.5 md:w-4 md:h-4 text-accent" /> {ref.location}
                      </div>
                      <div className="mt-4 md:mt-6 grid grid-cols-2 gap-3 md:gap-4">
                        <div className="bg-muted/30 p-2 md:p-3 rounded-lg md:rounded-xl">
                          <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-1">Dauer</p>
                          <p className="font-bold text-primary text-sm md:text-base">{ref.duration}</p>
                        </div>
                        <div className="bg-muted/30 p-2 md:p-3 rounded-lg md:rounded-xl">
                          <p className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground mb-1">Preis</p>
                          <p className="font-bold text-primary text-sm md:text-base">{ref.value}</p>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="inline-flex items-center gap-1.5 bg-accent/10 text-accent rounded-full px-2.5 py-1 text-[10px] md:text-xs font-bold ring-1 ring-accent/20">
                          <TrendingUp className="w-3 h-3 md:w-3.5 md:h-3.5" />
                          +{ref.overMarket}%
                        </div>
                        <ChevronRight className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
            {/* Pagination Dots (Mobile) */}
            <div className="flex justify-center gap-1.5 mt-2 md:hidden">
              {references.map((_, i) => (
                <div key={i} className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === activeRef ? "bg-accent w-4" : "bg-accent/20"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section ref={processRef} className="py-16 md:py-32 relative">
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Vom Kontakt zum Notar</h2>
              <p className="text-muted-foreground mt-3">Ein strukturierter Ablauf für Ihren Erfolg</p>
            </div>
          </ScrollReveal>
          
          <div className="relative">
            {/* High-Tech Progress Line (Mobile Only) */}
            <div className="absolute left-8 md:hidden top-4 bottom-4 w-px bg-accent/20 -z-10" />
            <motion.div 
              style={{ scaleY }}
              className="absolute left-8 md:hidden top-4 bottom-4 w-px bg-accent shadow-[0_0_15px_rgba(5,174,204,0.8)] origin-top -z-10" 
            />
            
            <div className="flex flex-col md:grid md:grid-cols-5 gap-8 md:gap-12">
              {processSteps.map((step, i) => (
                <ScrollReveal key={i} delay={i * 0.15}>
                  <div className="flex md:flex-col items-center md:text-center group gap-6 md:gap-0">
                    <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl bg-white border border-white/50 shadow-xl flex items-center justify-center mb-0 md:mb-6 shrink-0 relative transition-all duration-500 overflow-hidden">
                      <step.icon className="w-7 h-7 md:w-10 md:h-10 text-primary md:group-hover:text-white transition-all duration-300 relative z-10" />
                      <div className="absolute inset-0 bg-accent opacity-0 md:group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-base md:text-lg text-primary mb-1 md:mb-3 md:group-hover:text-accent transition-colors">{step.title}</h3>
                      <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About / USP */}
      <section className="py-16 md:py-32 relative">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div className="aspect-square md:aspect-[4/5] bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl flex items-end justify-center overflow-hidden shadow-2xl border border-white/20 group">
                <img src="/makler-portrait.png" alt="Herr Berger – Ihr persönlicher Makler" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700" />
              </div>
            </ScrollReveal>
            <div>
              <ScrollReveal>
                <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tight leading-tight">Warum wir nur eine handverlesene Anzahl an Projekten betreuen</h2>
                <p className="text-accent font-bold mt-4 text-xl uppercase tracking-widest">Exzellenz durch Fokus</p>
              </ScrollReveal>
              <ScrollReveal delay={0.1}>
                <div className="mt-10 space-y-6">
                  {[
                    { icon: Clock, label: "Jahre Markterfahrung München", value: 12, suffix: "+", sub: "Tiefgreifende lokale Expertise" },
                    { icon: Award, label: "IHK-zertifizierter Experte", value: 1, suffix: "", sub: "Höchste professionelle Standards" },
                    { icon: BarChart3, label: "Ø über Marktwert", value: 12, suffix: "%", sub: "Durch datengetriebene Verhandlung" },
                    { icon: Handshake, label: "Transaktionen", value: 200, suffix: "+", sub: "Erfolgreich zum Notar begleitet" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-5 group">
                      <div className="w-14 h-14 rounded-2xl bg-white border border-accent/10 shadow-lg flex items-center justify-center shrink-0 group-hover:bg-primary-gradient group-hover:border-transparent transition-all duration-300">
                        <item.icon className="w-6 h-6 text-accent group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-base font-bold text-primary">
                          {item.value ? <Counter value={item.value} suffix={item.suffix} /> : ""} {item.label}
                        </p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
              <ScrollReveal delay={0.2}>
                <Card className="mt-8 border-accent/20 bg-accent/5 backdrop-blur-sm overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl -mr-16 -mt-16" />
                  <CardContent className="p-6 relative z-10">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                        <Users className="w-5 h-5 text-accent" />
                      </div>
                      <span className="font-bold text-primary text-lg">Streng limitierte Mandatsaufnahme</span>
                    </div>
                    <p className="text-[13px] md:text-sm text-muted-foreground leading-relaxed md:leading-relaxed">Qualität vor Quantität. Um jedem Objekt die volle Aufmerksamkeit und eine maßgeschneiderte Vermarktungsstrategie zu garantieren, nehme ich nur neue Mandate an, wenn ich 100% Fokus bieten kann.</p>
                    <button onClick={scrollToForm} className="mt-5 inline-flex items-center gap-2 bg-primary-gradient text-white border border-white/10 rounded-full px-4 py-1.5 text-xs font-bold animate-pulse hover:scale-[1.05] transition-transform cursor-pointer w-fit shadow-lg shadow-accent/20">
                      <Shield className="w-4 h-4" />
                      Aktuell fast vollständig ausgebucht – Jetzt Kapazität prüfen
                    </button>
                  </CardContent>
                </Card>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid bg-[size:40px_40px] opacity-[0.03]" />
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold text-primary tracking-tight">Häufig gestellte Fragen</h2>
              <p className="text-muted-foreground mt-4 text-lg">Alles, was Sie vor dem Verkauf wissen sollten</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="bg-white border border-white/20 rounded-2xl px-6 shadow-sm hover:shadow-md transition-shadow">
                  <AccordionTrigger className="text-left text-foreground font-semibold py-6 hover:no-underline">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed pb-6">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form */}
      <section id="kontakt" className="py-16 md:py-24">
        <div className="max-w-2xl mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-primary">Jetzt Potenzial-Analyse anfordern</h2>
              <p className="text-muted-foreground mt-3">Erfahren Sie in 15 Minuten, welches versteckte Potenzial in Ihrer Immobilie steckt.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <Card className="border-white/20 shadow-2xl bg-white/80 backdrop-blur-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-primary-gradient" />
              <CardContent className="p-5 md:p-12">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-bold text-primary mb-2 block uppercase tracking-wider">Immobilienart</label>
                      <Select value={formData.propertyType} onValueChange={(v) => setFormData({ ...formData, propertyType: v })}>
                        <SelectTrigger className="h-12 bg-white/50 border-muted-foreground/20 focus:ring-accent"><SelectValue placeholder="Bitte wählen" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="wohnung"><div className="flex items-center gap-2"><Building2 className="w-4 h-4" /> Wohnung</div></SelectItem>
                          <SelectItem value="haus"><div className="flex items-center gap-2"><Home className="w-4 h-4" /> Haus</div></SelectItem>
                          <SelectItem value="grundstueck"><div className="flex items-center gap-2"><LandPlot className="w-4 h-4" /> Grundstück</div></SelectItem>
                          <SelectItem value="gewerbe"><div className="flex items-center gap-2"><Store className="w-4 h-4" /> Gewerbe</div></SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-bold text-primary mb-2 block uppercase tracking-wider">PLZ</label>
                      <Input className="h-12 bg-white/50 border-muted-foreground/20 focus:ring-accent" placeholder="z.B. 80331" value={formData.zip} onChange={(e) => setFormData({ ...formData, zip: e.target.value })} maxLength={5} />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-bold text-primary mb-2 block uppercase tracking-wider">Weitere Informationen</label>
                    <Textarea className="bg-white/50 border-muted-foreground/20 focus:ring-accent" placeholder="Erzählen Sie mir kurz von Ihrer Immobilie..." value={formData.info} onChange={(e) => setFormData({ ...formData, info: e.target.value })} rows={3} />
                  </div>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <label className="text-sm font-bold text-primary mb-2 block uppercase tracking-wider">Name *</label>
                      <Input className="h-12 bg-white/50 border-muted-foreground/20 focus:ring-accent" placeholder="Ihr Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                    </div>
                    <div>
                      <label className="text-sm font-bold text-primary mb-2 block uppercase tracking-wider">Telefon *</label>
                      <Input className="h-12 bg-white/50 border-muted-foreground/20 focus:ring-accent" type="tel" placeholder="+49 ..." value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
                    </div>
                    <div>
                      <label className="text-sm font-bold text-primary mb-2 block uppercase tracking-wider">E-Mail *</label>
                      <Input className="h-12 bg-white/50 border-muted-foreground/20 focus:ring-accent" type="email" placeholder="ihre@email.de" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                    </div>
                  </div>
                  <Button type="submit" size="lg" className="w-full bg-primary-gradient text-white hover:scale-[1.02] active:scale-[0.98] transition-all text-lg md:text-xl py-5 md:py-8 shadow-2xl shadow-accent/30 rounded-xl md:rounded-2xl group">
                    <span className="md:hidden">Jetzt Kapazität prüfen</span>
                    <span className="hidden md:inline">Kapazität für meine Immobilie prüfen</span>
                    <ChevronRight className="ml-2 w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">Diskret. Unverbindlich. Professionell. Ihre Daten sind bei uns sicher.</p>
                </form>
              </CardContent>
            </Card>
          </ScrollReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-16 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-tech-grid bg-[size:30px_30px] opacity-[0.03]" />
        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <span className="text-2xl font-bold tracking-tight">BERGER <span className="text-accent underline decoration-2 underline-offset-4">IMMOBILIEN</span></span>
              <p className="text-primary-foreground/60 text-sm mt-6 leading-relaxed">
                Mit modernster Marktanalyse und einem exklusiven Netzwerk erzielen wir Spitzenpreise für Immobilien in München und Umgebung.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Kontakt</h4>
              <div className="space-y-4 text-sm text-primary-foreground/60">
                <div className="flex items-center gap-3 hover:text-accent transition-colors cursor-pointer"><Phone className="w-5 h-5 text-accent" /> +49 89 123 456 78</div>
                <div className="flex items-center gap-3 hover:text-accent transition-colors cursor-pointer"><Mail className="w-5 h-5 text-accent" /> kontakt@berger-immobilien.de</div>
                <div className="flex items-center gap-3 hover:text-accent transition-colors cursor-pointer"><MapPin className="w-5 h-5 text-accent" /> Maximilianstraße 42, 80539 München</div>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6">Rechtliches</h4>
              <div className="space-y-4 text-sm text-primary-foreground/60">
                <Link to="/impressum" className="hover:text-accent cursor-pointer transition-colors block">Impressum</Link>
                <Link to="/datenschutz" className="hover:text-accent cursor-pointer transition-colors block">Datenschutz</Link>
                <p className="hover:text-accent cursor-pointer transition-colors">Widerrufsbelehrung</p>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground/10 mt-16 pt-8 text-center text-xs text-primary-foreground/40 font-medium tracking-widest uppercase">
            © 2026 Berger Immobilien. Excellence in Real Estate.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
