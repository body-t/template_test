# Implementierungsplan V2: High-End Mobile-First Design (Stellar Property Solutions)

Dieser Plan erweitert und präzisiert die Mobile-Optimierung mit Fokus auf eine **High-Tech & Premium Ästhetik** für moderne Smartphones (z.B. Samsung Galaxy S24, iPhone 15/16).

---

## 1. Design-Sprache & Atmosphäre
*   **Interaktivität:** Einsatz von Framer Motion für sanfte Übergänge (Ease-in-out).
*   **Depth & Glow:** Subtile Glow-Effekte hinter wichtigen Icons und Buttons.
*   **Glassmorphism:** Verstärkter Einsatz von Backdrop-Blur auf Mobile-Karten für Tiefenwirkung.
*   **Micro-Interactions:** Jede Interaktion (Scroll, Swipe, Klick) wird durch kleine visuelle Feedbacks ("High-Tech Feel") untermalt.

---

## 2. Sektions-Spezifische Optimierungen (Mobile)

### A. Hero-Sektion (Prio 1)
*   **Top Badge:** Trennung von Icon und Text in zwei saubere Zeilen (stapeln). Zentrierung in einer harmonischen Pill-Form.
*   **Subheadline & Text:** Vertikale Zentrierung aller Elemente für einen symmetrischen Look.
*   **Star-Rating:** Vertikaler Stack: Sterne oben -> Rating mittig -> Beschreibung unten (alles zentriert).

### B. Social Proof (Auto-Slider)
*   **Komponente:** Implementierung eines Endlos-Sliders für Testimonials.
*   **Animation:** Sanftes Gleiten (Auto-Play) + Manuelles Swipen möglich.
*   **Visuelles Tagging:** Kleine Indikatoren (Dots oder Linien) für die Slide-Position.

### C. Problem & Lösung (Kompakte Matrix)
*   **Reduktion:** Fokus auf die 3 stärksten Punkte (Wertverlust, Zeitaufwand, Besichtigungs-Stress).
*   **Card-Design:** Eine kompakte Card pro Punkt: Oben Problem (rot/dezent), unten direkt die Lösung (blau/akzentuierte Glow-Zone).
*   **Interaktion:** Subtiles Aufleuchten der Card beim Scrollen in das Sichtfeld.

### D. Ablauf / Prozess (Living Timeline)
*   **Visuelles Leitsystem:** Eine schmale, leuchtende Neon-Linie verbindet die Schritte 1 bis 5 vertikal.
*   **Scroll-Trigger:** Die Linie "füllt" sich mit Licht (Glowing-Effekt), während der Nutzer nach unten scrollt.
*   **Focus-Icons:** Icons leuchten auf, sobald sie aktiv/im Sichtbereich sind.

### E. About Me (Face-Focus)
*   **Positionierung:** Umstellung auf `object-top` zur Sichtbarkeit des Gesichts.
*   **Layout:** Kreisförmiger oder quadratischer (`aspect-square`) Ausschnitt auf Mobile, um den Makler als Vertrauensperson in den Fokus zu rücken.

### F. Referenzen (Horizontal Swipe)
*   **Peek-Effect:** Nächste Referenz-Card ragt am rechten Rand leicht hinein (Aufforderung zum Swipen).
*   **Slider:** Horizontal scrollbare Liste statt untereinander gestapelter Bilder.

---

## 3. Checkliste für die Umsetzung

### Phase 1: Hero & Identität (Prio 1)
- [x] Hero-Badge auf Mobile zweizeilig & zentriert
- [x] Star-Rating in vertikalen, zentrierten Stack umwandeln
- [x] About-Me Bild auf `object-top` und Face-Focus umstellen

### Phase 2: Interaktive Sektionen (Slider)
- [x] Social Proof: Automatischen Testimonial-Slider (Infinite Loop) implementieren
- [x] Referenzen: Horizontalen Karten-Slider mit Peek-Effekt erstellen

### Phase 3: High-Tech Experience (Animations & Logic)
- [x] Problem/Lösung: Auf 3 Key-Items reduzieren und neues Matrix-Design anwenden
- [x] Prozess: Glow-Timeline mit Scroll-Trigger Implementierung
- [x] Design-Details: Subtile Glow-Effekte und Backdrop-Blur auf Mobile-Karten verfeinern

---

## 4. Akzeptanzkriterien (Mobile Check)
1.  **Makler-Face:** Das Gesicht des Maklers ist auf dem Handy sofort und vollständig erkennbar.
2.  **Symmetrie:** Hero-Header und Sterne wirken nicht mehr "gequetscht" oder unruhig.
3.  **Scroll-Länge:** Die Seite fühlt sich durch die Slider deutlich kürzer und interaktiver an.
4.  **Technik-Gefühl:** Die animierte Timeline vermittelt einen modernen "High-Tech" Eindruck.
