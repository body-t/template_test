# Implementierungsplan: Mobile-First Optimierung (Stellar Property Solutions)

Dieser Plan beschreibt die notwendigen Änderungen, um die Landingpage von einer desktop-zentrierten zu einer voll optimierten mobilen Erfahrung ("Mobile-First") zu transformieren.

---

## 1. Globale Design-Ziele (Mobile-First)
*   **Base-Styles:** Alle Tailwind-Klassen ohne Präfix werden für Mobilgeräte ( < 768px) optimiert.
*   **Desktop-Styles:** Nutzen von `md:` und `lg:` für Anpassungen auf größeren Bildschirmen.
*   **Thumb-Friendly:** Alle interaktiven Elemente müssen eine angenehme Größe für die Bedienung mit dem Daumen haben.
*   **Vertical Space:** Reduktion von unnötigem vertikalem Platzverbrauch (Scrolling-Müdigkeit verhindern).

---

## 2. Detaillierte Sektions-Änderungen

### A. Navigation & Header
*   **Sticky Nav:** Logo und Button nebeneinander auf engstem Raum optimieren.
*   **Button-Text:** Kürzung des Textes im Header-CTA für Mobile (z.B. "Check" statt "Kapazität prüfen").

### B. Hero-Sektion (Prio 1)
*   **Headline:** Reduktion von `text-4xl` auf `text-3xl` (oder kleiner) für Mobile. Fokus auf Lesbarkeit ohne Umbrüche mitten im Wort.
*   **CTA Button:**
    *   Text-Kürzung für Mobile-Anzeige.
    *   Reduktion des Paddings (`py-7` -> `py-4`).
    *   Anpassung der Schriftgröße (`text-xl` -> `text-base`).
*   **Hero Image:** Erhöhung des Kontasts oder stärkerer Verlauf am unteren Rand zum Text hin.

### C. Problem & Lösung (Prio 1 - Komplette Neugestaltung)
*   **Kombiniertes Layout:** Pro Punkt eine einzige Card statt zwei separater Boxen.
*   **Visuelle Trennung:** Problem (links, rotes Icon) und Lösung (rechts davon, grüner Haken) direkt nebeneinander in einer Reihe pro Card.
*   **Padding:** Reduktion des Abstands zwischen den einzelnen Problem-Paaren.

### D. Prozess-Check (Mobile Flow)
*   **Icon-Scaling:** Verkleinerung der Icon-Boxen (`w-24` -> `w-16`).
*   **Timeline-Effekt:** Implementierung einer vertikalen Verbindungslinie an der Seite der Icons, um den Prozessfluss visuell zu führen.
*   **Text-Layout:** Linksbündige Ausrichtung von Icon und Text (statt zentriert) für bessere Scanbarkeit im Scroll-Fluss.

### E. Über Uns / USP
*   **Portrait-Handling:** Das Bild soll auf Mobile weniger Raum einnehmen (z.B. rundes Profilbild oder Header-Stil), damit der UVP-Text schneller sichtbar wird.
*   **UVP-Grid:** Die Counter-Zahlen paarweise (2 pro Zeile) statt alles untereinander.

### F. Kontaktformular
*   **Button-Scaling:** Dramatische Reduktion des massiven Paddings (`py-8` -> `py-5`).
*   **Input-Focus:** Sicherstellen, dass die Inputs auf Mobile eine angenehme Höhe haben (`h-12` beibehalten, aber Abstände oben/unten prüfen).

---

## 3. Checkliste für die Umsetzung

### Phase 1: Fundament & Hero (Mobile-First)
- [x] Navigations-Button für Mobile optimiert (Text & Größe)
- [x] Hero-Headline auf Mobile-Breite angepasst (Fluid Typography)
- [x] Hero-CTA Button massiv in Größe und Textlänge reduziert
- [x] Hero-Image Maskierung für bessere Text-Lesbarkeit auf Mobile geprüft

### Phase 2: Kerninhalte & UX
- [x] Problem/Lösung Sektion: Card-Layout statt Box-Stapelung implementiert
- [x] Prozess-Sektion: Symbole verkleinert und Timeline-Look erstellt
- [x] Social Proof: Padding und Font-Size der Testimonials für Mobile verfeinert
- [x] About-Me: Bildgröße/Layout für schnelleren Blick auf den Text optimiert

### Phase 3: Conversions & Kontakt
- [x] Kontakt-Button massiv in der Höhe reduziert (`py-5` max)
- [x] Formular-Abstände für Mobile optimiert
- [x] Globale `py-24` Sections auf Mobile leicht reduziert (`py-16` oft ausreichend)
- [x] Letzter Check: Alle Buttons auf dem Smartphone mit dem Daumen gut erreichbar?

---

## 4. Akzeptanzkriterien
1.  Der erste CTA Button im Hero ist auf einem Standard-Smartphone (375px Breite) komplett sichtbar ohne horizontales Scrollen.
2.  Die Problem/Lösung Sektion wirkt wie eine kohärente Einheit, nicht wie eine lose Liste von Boxen.
3.  Wichtige USPs (Counters) sind innerhalb der ersten 2-3 Scroll-Bewegungen sichtbar.
4.  Buttons wirken nicht mehr "aufgebläht" (max. 60-70px Höhe inkl. Padding).
