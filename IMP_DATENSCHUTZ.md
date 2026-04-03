# Implementierungsplan: Datenschutzerklärung (Separat)

Dieses Dokument beschreibt die Schritte zur Erstellung einer separaten Datenschutz-Seite für den Prototyp von Stellar Property Solutions.

## 🎯 Zielsetzung
Erstellung einer rechtssicheren (Platzhalter) und nutzerfreundlichen Datenschutz-Seite, um die Professionalität zu erhöhen und DSGVO-Anforderungen für Lead-Generierung (Ads, Analytics, Formulare) abzudecken.

---

## 📝 Platzhalter-Text (DSGVO-Struktur)

*(Dieser Text dient als Entwurf für den Prototyp und sollte vor Livegang durch einen Anwalt oder Generator geprüft werden.)*

### 1. Datenschutz auf einen Blick
**Allgemeine Hinweise**
Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie unsere Website besuchen.

**Datenerfassung auf dieser Website**
Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem Impressum dieser Website entnehmen.

### 2. Hosting und Analytics
**Hosting durch Vercel**
Wir hosten unsere Website bei Vercel. Anbieter ist die Vercel Inc., 440 N Barranca Ave #4133 Covina, CA 91723, USA. Vercel ist ein Cloud-Plattform-Anbieter, über den die Website bereitgestellt wird.
**Vercel Analytics:** Wir nutzen die anonymisierte Analysefunktion von Vercel, um die Nutzererfahrung zu verbessern. Es werden keine personenbezogenen Daten ohne Einwilligung gespeichert.

### 3. Cookies und Marketing
**Cookies**
Unsere Internetseiten verwenden so genannte „Cookies“. Das sind kleine Textdateien, die auf Ihrem Endgerät gespeichert werden. Wir nutzen Cookies für die Funktionalität der Seite sowie für Marketing-Zwecke (Google Ads / Meta Ads).
**Einwilligung:** Tracking-Cookies werden erst nach Ihrer ausdrücklichen Zustimmung über den Cookie-Banner aktiviert.

### 4. Kontakt- und Wertermittlungstools
**Datenverarbeitung zur Lead-Generierung**
Wenn Sie uns Anfragen über das Kontaktformular oder das Wertermittlungs-Tool zukommen lassen, werden Ihre Angaben inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert.
**Rechtsgrundlage:** Art. 6 Abs. 1 lit. b DSGVO (Vertragsanbahnung).

### 5. Ihre Rechte
Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht auf Berichtigung oder Löschung dieser Daten.

---

## 🚀 Technische Schritte

| Schritt | Beschreibung | Status |
| :--- | :--- | :---: |
| 1 | **Routing erweitern** | Route `/datenschutz` in `App.tsx` hinzufügen. | [x] |
| 2 | **Komponente erstellen** | `src/pages/Datenschutz.tsx` mit dem oben stehenden Text anlegen. | [x] |
| 3 | **Styling & Layout** | Das Layout der Hauptseite (Header/Footer) übernehmen, aber Fokus auf Lesbarkeit legen. | [x] |
| 4 | **Footer-Link** | Den Link im Footer der `Index.tsx` von `#` auf `/datenschutz` anpassen. | [x] |
| 5 | **Mobile Optimierung** | Sicherstellen, dass der lange Text auf Mobilgeräten gut lesbar ist. | [x] |
| 6 | **Scroll-Fix** | `ScrollToTop`-Komponente implementiert, damit Navigation immer oben beginnt. | [x] |

---

## ✅ Checkliste vor Abschluss
- [x] Seite ist über den Footer erreichbar.
- [x] "Zurück zur Startseite"-Button ist vorhanden.
- [x] Vercel Analytics ist erwähnt.
- [x] Google/Meta Ads (Tracking) sind erwähnt.
- [x] Design passt zum Rest der Anwendung (Dark Mode / Glassmorphism).
- [x] Kontaktformular-Verweis ist enthalten.

---

> [!IMPORTANT]
> Da dies ein Prototyp ist, wurde der Text generisch erstellt. Für einen produktiven Einsatz muss ein rechtlich geprüfter Text (z.B. von e-recht24) eingefügt werden.
