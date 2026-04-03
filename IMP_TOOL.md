# Implementierungsplan: Stellar Valuation Tool (Hero-Integration)

Dieses Dokument beschreibt die Strategie, das Design und den technischen Ablauf für das interaktive Wertermittlungs-Tool von Stellar Property Solutions.

## 1. Zielsetzung
Maximierung der Lead-Conversion durch sofortige Wert-Gratifikation (ohne Paywall/Blur) und anschließende Überleitung zur exklusiven Experten-Analyse.

---

## 2. Visuelles Konzept & Design (UX)
- **Platzierung:** Rechter Bereich der Hero-Section (Split-Layout).
- **Stil:** Premium Glassmorphism.
  - Hintergrund: `rgba(255, 255, 255, 0.1)` mit `backdrop-filter: blur(12px)`.
  - Border: Subtiler linearer Gradient (Silber/Weiß).
- **Animationen:** 
  - Sanfte Einblendungen der Schritte.
  - **Live-Price-Counter:** Die Zahl oben rotiert sanft hoch/runter bei Input-Änderungen.

---

## 3. Tool-Logik (Eingabe-Schritte)

### Schritt 1: Objektdaten (Basis)
- **Wohnfläche (m²):** Slider oder modernisiertes Input-Feld.
- **Grundstück (m²):** (Nur bei Häusern relevant/optional).
- **Baujahr:** Dropdown oder Slider (1900 - 2024+).

### Schritt 2: Qualitäts-Faktor
- **Zustand:** 3 Kacheln (Cards) mit Icons:
  - *Basis* (Renovierungsbedürftig) -> Faktor 0.8
  - *Standard* (Gepflegt) -> Faktor 1.0
  - *Exklusiv* (Luxus/Saniert) -> Faktor 1.25

### Schritt 3: Das Live-Ergebnis
- **Transparenz-Modus:** Anzeige einer Range (z.B. +/- 10% vom berechneten Wert).
- Kein Blur-Effekt auf dem Preis.

---

## 4. Conversion (Der Hook)
Nachdem der Nutzer den Preis sieht, erscheint der „Deep-Dive“ Button:
- **Button:** „Präzisions-Analyse anfordern“
- **Subtext:** „Unsere Experten prüfen zusätzliche Faktoren wie Lage-Exzellenz & Käufer-Nachfrage, um Ihren Bestpreis zu ermitteln.“
- **Ziel:** Öffnet das Lead-Formular mit bereits vorausgefüllten Objektdaten.

---

## 5. Fortschritts-Checkliste

### Phase 1: Vorbereitung & Struktur
- [x] Responsive Layout Anpassung (Hero auf Flex/Grid umstellen)
- [x] Grundstruktur des Tool-Containers (Glass-Card) erstellen
- [x] State-Management für die Immobilien-Daten (Area, Year, Condition) aufsetzen

### Phase 2: Interaktivität & Logik
- [x] Bau der Multi-Step-Logik (Stepper-Animationen)
- [x] Implementierung der Bewertungs-Formel (Grobe Markt-Basis x Zustand-Faktor)
- [x] Integration des Animated-Counters für den Preis

### Phase 3: Design-Feinschliff
- [x] High-End Icons für "Zustand" einbinden
- [x] Micro-Interactions (Hover-Glow, sanfte Transitionen) hinzufügen
- [x] Responsive Prüfung (Mobile Bedienbarkeit der Slider)

### Phase 4: Conversion & Finalisierung
- [x] Verknüpfung der Tool-Daten mit dem finalen Lead-Formular
- [x] A/B Testing Vorbereitung (Textanpassungen im Subtext)
- [x] Finale Abnahme des Looks (Premium-Check)

---

## Technischer Stack (geplant)
- **Framework:** React / Vite
- **Styling:** CSS Modules / Vanilla CSS (Modern CSS Properties)
- **Icons:** Lucide React / Custom SVG
- **Animation:** CSS Transitions / Framer Motion (optional für den Counter)
