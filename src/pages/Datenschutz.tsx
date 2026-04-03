import { ChevronLeft, Shield, Lock, FileText, BarChart3, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import BackgroundEffect from "@/components/BackgroundEffect";
import ScrollReveal from "@/components/ScrollReveal";
import { motion } from "framer-motion";

const Datenschutz = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold text-primary mb-4 tracking-tight">Datenschutzerklärung</h1>
            <p className="text-muted-foreground text-lg">Rechtliche Hinweise und Informationen zur Datenverarbeitung von Stellar Property Solutions.</p>
            <div className="h-1.5 w-24 bg-primary-gradient rounded-full mt-6 shadow-lg shadow-accent/20" />
          </div>
        </ScrollReveal>

        <div className="space-y-12 text-foreground/80 leading-relaxed">
          <ScrollReveal delay={0.1}>
            <section className="bg-white/40 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-10 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -mr-16 -mt-16" />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-primary">1. Datenschutz auf einen Blick</h2>
              </div>
              <p className="mb-4 font-semibold text-primary/80">Allgemeine Hinweise</p>
              <p className="mb-6">
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie unsere Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              </p>
              <p className="mb-4 font-semibold text-primary/80">Datenerfassung auf dieser Website</p>
              <p>
                Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen. Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen (z. B. im Kontaktformular), zum anderen automatisch durch unsere IT-Systeme (z. B. IP-Adresse oder Browsertyp).
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <section className="bg-white/40 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-2xl font-bold text-primary">2. Hosting und Analytics</h2>
              </div>
              <p className="mb-4 font-semibold text-primary/80">Hosting durch Vercel</p>
              <p className="mb-6">
                Wir hosten unsere Website bei Vercel. Anbieter ist die Vercel Inc., 440 N Barranca Ave #4133 Covina, CA 91723, USA. Vercel ist ein Cloud-Plattform-Anbieter, über den die Website bereitgestellt wird. 
              </p>
              <p className="mb-4 font-semibold text-primary/80">Vercel Analytics</p>
              <p>
                Wir nutzen die anonymisierte Analysefunktion von Vercel, um die Nutzererfahrung auf unserer Landingpage zu verbessern. Hierbei werden keine IP-Adressen dauerhaft gespeichert oder Profile mit personenbezogenen Daten verknüpft. Die Erfassung dient rein statistischen Zwecken (z. B. Seitenaufrufe, Verweildauer).
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={0.3}>
            <section className="bg-white/40 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Lock className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-primary">3. Cookies und Marketing</h2>
              </div>
              <p className="mb-4 font-semibold text-primary/80">Cookies</p>
              <p className="mb-6">
                Unsere Internetseiten verwenden so genannte „Cookies“. Das sind kleine Textdateien, die auf Ihrem Endgerät gespeichert werden. Wir nutzen sowohl technisch notwendige Cookies als auch Marketing-Cookies für Analysen (Google Ads / Meta Ads).
              </p>
              <p className="mb-4 font-semibold text-primary/80">Marketing & Werbeanalyse</p>
              <p>
                Wir nutzen Werbertools, um den Erfolg unserer Anzeigen zu messen. Hierbei können Tracking-Cookies zum Einsatz kommen, die das Nutzerverhalten nach einem Klick auf eine Anzeige analysieren. Diese Cookies werden erst nach Ihrer ausdrücklichen Zustimmung über den Cookie-Banner aktiviert.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={0.4}>
            <section className="bg-white/40 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                  <FileText className="w-6 h-6 text-accent" />
                </div>
                <h2 className="text-2xl font-bold text-primary">4. Kontakt- und Wertermittlungstools</h2>
              </div>
              <p className="mb-4 font-semibold text-primary/80">Datenverarbeitung zur Lead-Generierung</p>
              <p className="mb-6">
                Wenn Sie uns Anfragen über das Kontaktformular oder das Wertermittlungs-Tool zukommen lassen, werden Ihre Angaben inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
              </p>
              <p className="mb-4 font-semibold text-primary/80">Rechtsgrundlage</p>
              <p>
                Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist.
              </p>
            </section>
          </ScrollReveal>

          <ScrollReveal delay={0.5}>
            <section className="bg-white/40 backdrop-blur-sm border border-white/20 rounded-3xl p-8 md:p-10 shadow-xl overflow-hidden relative">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <h2 className="text-2xl font-bold text-primary">5. Ihre Rechte</h2>
              </div>
              <p className="mb-6">
                Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten.
              </p>
              <Button asChild className="bg-primary-gradient text-white rounded-full">
                <Link to="/">Zurück zur Startseite</Link>
              </Button>
            </section>
          </ScrollReveal>
        </div>

        <footer className="mt-24 pt-10 border-t border-white/10 text-center text-sm text-muted-foreground font-medium uppercase tracking-widest">
          © 2026 Berger Immobilien. Datensicherheit & Transparenz.
        </footer>
      </main>
    </div>
  );
};

export default Datenschutz;
