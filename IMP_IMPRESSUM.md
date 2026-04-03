# Implementierungsplan: Impressum (Separat)

Dieses Dokument beschreibt die Schritte zur Erstellung einer separaten Impressum-Seite für den Prototyp von Stellar Property Solutions (Berger Immobilien).

## 🎯 Zielsetzung
Erstellung eines vollständigen und rechtlich korrekt wirkenden (Platzhalter-) Impressums, um die Professionalität des Prototyps zu steigern und alle Makler-spezifischen Anforderungen (z.B. § 34c GewO) abzudecken.

---

## 📝 Platzhalter-Daten (Makler-Struktur)

*(Diese Daten dienen als Entwurf für den Prototyp und müssen vor einem echten Livegang durch reale Informationen ersetzt werden.)*

### Angaben gemäß § 5 TMG
**Berger Immobilien e.K.**  
Musterstraße 123  
10115 Berlin  

**Vertreten durch:**  
Maximilian Berger  

### Kontakt
**Telefon:** +49 (0) 30 12345678  
**E-Mail:** info@berger-immobilien-berlin.de  
**Website:** www.stellar-property-solutions.de  

### Register und Steuern
**Registergericht:** Amtsgericht Charlottenburg (Berlin)  
**Registernummer:** HRA 12345 B  
**Umsatzsteuer-ID:** DE 123 456 789  

### Aufsichtsbehörde (§ 34c GewO)
Bezirksamt Mitte von Berlin, Fachbereich Ordnung und Gewerbe  
Karl-Marx-Allee 31, 10178 Berlin  
*Gewerbeerlaubnis gemäß § 34c GewO erteilt durch das Bezirksamt Mitte von Berlin.*

### Berufshaftpflichtversicherung
Muster-Versicherung AG, Musterweg 1, 12345 Musterstadt.  
Geltungsraum: Deutschland.

---

## 🚀 Technische Schritte

| Schritt | Beschreibung | Status |
| :--- | :--- | :---: |
| 1 | **Routing erweitern** | Route `/impressum` in `App.tsx` hinzufügen. | [x] |
| 2 | **Komponente erstellen** | `src/pages/Impressum.tsx` mit dem oben stehenden Text anlegen. | [x] |
| 3 | **Design & Layout** | Layout an `Datenschutz.tsx` anlehnen (Glassmorphism, Back-Button, Sticky Header). | [x] |
| 4 | **Footer-Link** | Den Link im Footer der `Index.tsx` von `#` auf `/impressum` anpassen. | [x] |
| 5 | **Mobile Optimierung** | Lesbarkeit auf Smartphones sicherstellen. | [x] |

---

## ✅ Checkliste zur Abnahme

- [x] Seite ist über den Footer der Startseite erreichbar.
- [x] Name "Berger Immobilien" wird konsistent verwendet.
- [x] Aufsichtsbehörde (Bezirksamt Mitte) ist explizit genannt.
- [x] Link zur EU-Streitschlichtungsplattform ist enthalten.
- [x] Verweis auf § 34c GewO (Gewerbeerlaubnis) ist vorhanden.
- [x] Design fügt sich nahtlos in das restliche Projekt ein.

---

> [!IMPORTANT]
> Dies ist ein **Prototyp**. Die Daten sind frei erfunden (Maximilian Berger). Vor einer produktiven Schaltung müssen reale Firmendaten und eine rechtliche Prüfung erfolgen.
