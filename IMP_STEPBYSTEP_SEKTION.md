# Implementierungsplan: "Der Weg zu Ihrem Verkaufserfolg" (Step-by-Step Sektion)

Dieser Plan beschreibt die Integration einer visuellen Ablauf-Sektion in die Landingpage, um den Verkaufsprozess transparent und vertrauenerweckend darzustellen.

## 1. Übersicht & Platzierung
- **Ziel:** Vertrauensaufbau durch Prozess-Klarheit.
- **Position:** Zwischen der Sektion "Häufige Fehler" und der "About / USP" Sektion (ca. Zeile 164 in `Index.tsx`).
- **Design:** Ein "interaktiver Pfad" mit Glasmorphismus-Karten und Fortschritts-Indikator.

## 2. Visuelles Konzept & Design-Token
- **Icons:** Nutzung von `lucide-react` (MessageSquare, BarChart3, Camera, Users, Key).
- **Farben:** Akzente in `accent` (Gold/Gelb) auf `card` oder `background` Untergrund.
- **Animationen:** Staggered reveal mit `ScrollReveal` für jede Karte.
- **Responsivität:**
  - **Desktop:** Horizontale Timeline (5 Spalten).
  - **Mobile:** Vertikale Liste mit linker Verbindungslinie.

## 3. Inhalt der 5 Schritte
1. **Erstgespräch:** Unverbindliches Kennenlernen & Zieldefinition.
2. **Wertermittlung:** Datenbasierte Marktanalyse & Strategie.
3. **Premium-Marketing:** Hochwertige Präsentation (Foto/Exposé).
4. **Qualifizierung:** Selektion ernsthafter Interessenten & Besichtigung.
5. **Abschluss:** Preisverhandlung & Begleitung zum Notartermin.

---

## 4. To-Do Liste & Tracking

- [x] **Phase 1: Vorbereitung**
    - [x] Definition der Datenstruktur (Array mit Icons und Texten) im Code.
    - [x] Import der benötigten Lucide-Icons (`MessageSquare`, `BarChart3`, `Camera`, `Users`, `Key`).

- [x] **Phase 2: UI-Komponenten Erstellung**
    - [x] Erstellung der Sektions-Hülle (`section`-Tag mit passenden Paddings).
    - [x] Design der "Prozess-Karte" (Card-Komponente mit Hover-Effekt).
    - [x] Implementierung der Verbindungslinie (CSS-pseudo-element oder SVG).
    - [x] Responsive Layout-Anpassung (Grid/Flexbox-Wechsel).

- [x] **Phase 3: Animationen & Interaktion**
    - [x] Integration von `ScrollReveal` mit individuellen Delays pro Schritt.
    - [x] (Optional) Interaktiver Hover-Effekt, der den aktuellen Schritt hervorhebt.

- [x] **Phase 4: Integration & Testing**
    - [x] Einfügen der Sektion in die `Index.tsx`.
    - [x] Visueller Check der Abstände zu den benachbarten Sektionen.
    - [x] Responsive Test (Mobile vs. Desktop).
    - [x] Finaler Review der Texte auf Tippfehler.

---

## 5. Technische Details (Vorschau)
Die Sektion wird in einem `grid md:grid-cols-5` Layout aufgebaut. Die Symbole werden in einem kreisförmigen Container mit `bg-accent/10` platziert, um Konsistenz zum Rest der Seite zu wahren.
