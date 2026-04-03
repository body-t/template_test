# Implementierungsplan v2: Stellar Valuation Tool (Optimierung & Fixes)

Dieses Dokument beschreibt die Korrekturen am Layout, UX-Flow und Design, um die Professionalität und Conversion-Rate des Wertermittlungs-Tools zu perfektionieren.

## 1. UX-Konzept: "The Stacked Flow"
Anstatt zwischen Schritten hin- und herzuwechseln, nutzen wir ein vertikal wachsendes Formular:
- **Eingabe 1 (Wohnfläche):** Immer sichtbar.
- **Eingabe 2 (Baujahr):** Erscheint sanft darunter, sobald Schritt 1 ausgefüllt ist.
- **Eingabe 3 (Zustand):** Erscheint, sobald Schritt 2 ausgefüllt ist.
- **Ergebnis-Panel:** Erscheint am Ende unter den Eingaben.
- **Vorteil:** Der Nutzer sieht seine Daten im Kontext und fühlt sich nicht wie in einem Quiz.

---

## 2. Design & Branding (Professionalität)
- **Labeling:** Markante Überschrift oben im Tool: `WERT-CHECK: IMMOBILIEN-ANALYSE`.
- **Input-Styling:** 
  - Umlaufende, feine Borders (`border: 1px solid rgba(0,0,0,0.1)`).
  - Konsistente Rundungen (`rounded-2xl`).
  - Fokus-State: Sanfte blaue Glow-Border beim Reinklicken.
- **Vermeidung von Darstellungsfehlern:** Keine halben oder schwarzen Schattierungen an den Rändern.

---

## 3. Hero-Layout & Responsive Fixes
- **Desktop (12-Spalten-Grid):**
  - Textspalte (Links): 7 Spalten (mehr Weißraum).
  - Tool-Spalte (Rechts): 5 Spalten.
  - Ausrichtung: `items-start` (Tool und Text beginnen oben auf einer Linie).
- **Mobile (Zentriert):**
  - Tool hat eine feste maximale Breite (max-w-md), um auf kleinen Screens nicht "aufzublähen".
  - Abstände (Margin-Top) zwischen Text und Tool werden harmonisiert.
- **Navigations-Fix:** Sicherstellung, dass der Header (Stellar Logo) durch den Hero-Umbau nicht verschoben wird (`sticky padding`).

---

## 4. Fortschritts-Checkliste (v2)

### Phase 1: Layout & Core CSS Fixes
- [x] Umbau `Index.tsx` auf 12-Spalten-Grid (Items-Start).
- [x] Korrektur der Mobile-Paddings für den Hero.
- [x] CSS-Bereinigung der Borders für alle UI-Inputs.

### Phase 2: UX-Flow (Stacked Revelation)
- [x] Umstellung `ValuationTool.tsx` von Quiz-Logic auf Stack-Logic.
- [x] Sanfte Einblend-Animationen für neue Felder (`framer-motion`).
- [x] Hinzufügen der markanten Überschrift ("Wert-Check").

### Phase 3: Daten- & Feedback-Loop
- [ ] Live-Counter Anpassung (Berechnung aktualisiert sich bei jeder Eingabe sofort).
- [ ] Verknüpfung der finalen Daten mit dem Lead-Formular (Pre-fill).

### Phase 4: Qualitätskontrolle
- [ ] Test auf iPhone (Mobile Viewport Check).
- [ ] Test auf Desktop (Header-Alignment Check).

---

## Technischer Stack (unverändert)
- React, Tailwind CSS, Framer Motion, Lucide Icons.
