import { ChevronLeft, Shield, Mail, Phone, MapPin, FileText, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import BackgroundEffect from "@/components/BackgroundEffect";
import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";

const Impressum = () => {
  return (
    <div className="min-h-screen relative text-foreground selection:bg-accent/30">
      <BackgroundEffect />
      
      {/* Sticky Header with Back Button */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/30 backdrop-blur-md border-b border-white/10">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="group flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors">
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Zurück zur Startseite
          </Link>
          <span className="text-xl font-bold tracking-tight text-primary">
            BERGER <span className="text-accent">IMMOBILIEN</span>
          </span>
        </div>
      </nav>

      <main className="relative pt-32 pb-24 px-4 max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 tracking-tight">Impressum</h1>
            <p className="text-muted-foreground text-lg">Gesetzliche Anbieterkennung für Stellar Property Solutions.</p>
            <div className="h-1.5 w-24 bg-primary-gradient rounded-full mt-6 shadow-lg shadow-accent/20" />
          </div>
        </ScrollReveal>

        <div className="space-y-12 text-foreground/80 leading-relaxed">
          {/* Angaben gemäß § 5 TMG */}
          <ScrollReveal delay={0.1}>
            <section className="bg-white/40 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-16 -mt-16" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-primary">Angaben gemäß § 5 TMG</h2>
              </div>
              <div className="space-y-2 text-lg">
                <p className="font-bold text-primary/80">Berger Immobilien e.K.</p>
                <p>Musterstraße 123</p>
                <p>10115 Berlin</p>
                <div className="mt-6">
                  <p className="font-semibold text-primary/80">Vertreten durch:</p>
                  <p>Maximilian Berger</p>
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* Kontakt */}
          <ScrollReveal delay={0.2}>
            <section className="bg-white/40 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Mail className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-2xl font-bold text-primary">Kontakt</h2>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-white/30 rounded-2xl border border-white/20 w-fit">
                  <Phone className="w-5 h-5 text-accent" />
                  <span className="font-medium">+49 (0) 30 12345678</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-white/30 rounded-2xl border border-white/20 w-fit">
                  <Mail className="w-5 h-5 text-accent" />
                  <span className="font-medium">info@berger-immobilien-berlin.de</span>
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* Register & Steuern */}
          <ScrollReveal delay={0.3}>
            <section className="bg-white/40 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-primary">Registereintrag & Steuern</h2>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="font-semibold text-primary/80 uppercase text-xs tracking-wider mb-1">Handelsregister</p>
                  <p>Amtsgericht Charlottenburg (Berlin), HRA 12345 B</p>
                </div>
                <div>
                  <p className="font-semibold text-primary/80 uppercase text-xs tracking-wider mb-1">Umsatzsteuer-Identifikationsnummer</p>
                  <p>DE 123 456 789</p>
                </div>
              </div>
            </section>
          </ScrollReveal>

          {/* Aufsichtsbehörde */}
          <ScrollReveal delay={0.4}>
            <section className="bg-white/40 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden relative border-accent/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-16 -mt-16" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-2xl font-bold text-primary">Aufsichtsbehörde (§ 34c GewO)</h2>
              </div>
              <p className="mb-4">
                Bezirksamt Mitte von Berlin, Fachbereich Ordnung und Gewerbe<br />
                Karl-Marx-Allee 31, 10178 Berlin
              </p>
              <p className="p-4 bg-accent/5 rounded-2xl border border-accent/10 text-sm font-medium">
                Gewerbeerlaubnis gemäß § 34c GewO erteilt durch das Bezirksamt Mitte von Berlin.
              </p>
            </section>
          </ScrollReveal>

          {/* Haftung & Schlichtung */}
          <ScrollReveal delay={0.5}>
            <section className="bg-white/40 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-primary">Streitschlichtung</h2>
              </div>
              <div className="space-y-6">
                <div>
                  <p className="font-bold text-primary/80 mb-2">EU-Streitschlichtung</p>
                  <p className="mb-2">Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:</p>
                  <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-accent underline hover:text-primary transition-colors">
                    https://ec.europa.eu/consumers/odr/
                  </a>
                </div>
                <div>
                  <p className="font-bold text-primary/80 mb-2">Verbraucherstreitbeilegung</p>
                  <p>
                    Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
                  </p>
                </div>
              </div>
              <div className="mt-10 border-t border-white/20 pt-8 flex flex-col md:flex-row gap-6 md:items-center justify-between">
                <Button asChild className="bg-primary-gradient text-white rounded-full group">
                  <Link to="/" className="flex items-center gap-2">
                    <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    Zurück zur Startseite
                  </Link>
                </Button>
                <span className="text-xs text-muted-foreground uppercase tracking-widest">Stand: März 2026</span>
              </div>
            </section>
          </ScrollReveal>
        </div>

        <footer className="mt-24 pt-10 border-t border-white/10 text-center text-sm text-muted-foreground font-medium uppercase tracking-widest">
          © 2026 Berger Immobilien. Vertrauen & Transparenz.
        </footer>
      </main>
    </div>
  );
};

export default Impressum;
