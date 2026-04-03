# Implementierungsplan V3: High-End Mobile Verfeinerung (Stellar Property Solutions)

Dieser Plan verfeinert die Mobile-Ansicht basierend auf Nutzerfeedback zum Samsung Galaxy S24. Ziel ist maximale Selbsterklärbarkeit (Sliders) und eine saubere, ruhige Ästhetik (Cleaning).

---

## 1. Verfeinerte Design-Ziele
*   **Auto-Motion:** Automatische Indikation von Interaktivität durch sanftes Gleiten (Sliders).
*   **Sektions-Hygiene:** Entfernung von unnötigen Elementen (Zahlen, Hover) zugunsten von automatischen, scroll-basierten Effekten.
*   **Typografischer Fokus:** Maximierung der Lesbarkeit durch Optimierung von Zeilenhöhen und Weißraum.

---

## 2. Geplante Änderungen (Mobile-First)

### A. Auto-Slider (Social Proof & Referenzen)
*   **Komponente:** Umstellung der manuellen Snap-Slider auf einen sanften **Auto-Slider (Infinite/Slow-Pan)**.
*   **Peek-Effekt:** Anpassung der Karussell-Karten auf `min-w-[75%]`. Dadurch ragt die nächste Karte zu 25% ins Bild und fordert zum Wischen auf.
*   **Indikator:** Implementierung subtiler Pagination-Dots unterhalb der Slider für bessere Orientierung.

### B. Ablauf / Prozess (Cleaning & Glow Focus)
*   **Reduktion:** Entfernung der Zahlen-Badges (1, 2, 3...) an den Icons. Die Symbole stehen für sich.
*   **Interaktion:** Deaktivierung von `group-hover` Klassen für Mobilgeräte.
*   **Living Timeline:** Der Fokus liegt auf dem automatischen Glow-Effekt, wenn die Scroll-Linie ein Icon erreicht.

### C. USP "Limitierte Mandatsaufnahme" (Lesbarkeit)
*   **Typografie:** Reduktion der Textgröße auf `text-[13px]` für die Text-Area. Erhöhung der Zeilenhöhe (`leading-relaxed`) für besseren Atemraum.
*   **Padding:** Prüfung und Anpassung des Card-Pads auf Mobile (`p-5` statt flex-p).

### D. Navigation (Subtiler Call-to-Action)
*   **Animation:** Implementierung einer sanften Puls-Animation (`animate-pulse-subtle`) für den Nav-Button ("Checken"), um die Click-Through-Rate dezent zu steigern.

---

## 3. Checkliste für die Umsetzung

### Phase 1: Slider-Optimierung & Peek-Effekt
- [x] Social Proof: Auto-Slider (Slow-Pan) mit `min-w-[75%]` und Dots implementieren
- [x] Referenzen: Auto-Slider (Slow-Pan) mit `min-w-[75%]` und Dots implementieren

### Phase 2: Sektions-Hygiene & Layout
- [x] Ablauf: Zahlen-Badges entfernen und Hover-Effekte auf Mobile deaktivieren
- [x] USP Section: Textgröße und Zeilenabstände für die Mandatsaufnahme Card optimieren
- [x] Überprüfung: `overflow-hidden` Fallstricke auf Mobile beseitigen

### Phase 3: UX-Finesse
- [x] Navigations-Button: Puls-Animation hinzufügen
- [x] Abschlusstest auf S24-Simulator: Selbsterklärbarkeit der Slider prüfen

---

## 4. Akzeptanzkriterien
1.  **Interaktivitäts-Signal:** Die Slider bewegen sich beim Laden der Seite ganz leicht von selbst.
2.  **Ruhe:** Die Sektion "Ablauf" wirkt clean und fokussiert sich rein auf die Icons und den Glow.
3.  **Lesbarkeit:** Alle USP-Texte sind ohne Anstrengung lesbar (Kein Clipping).
4.  **Flow:** Das Swipen zwischen Karten fühlt sich intuitiv an (Kein "Verstecken" mehr).
