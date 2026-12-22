# CAT & CRAWL — The Web Investigation Lab
Computer Science, FH Wien der WKW, Digital Business, Gruppe 12: Miriam, Julia & Simon.

## Starten
`index.html` lokal im Browser öffnen oder den Ordner mit einem statischen HTTP-Server bereitstellen (z. B. `python -m http.server 8000`). Keine Installation und kein Backend nötig. Die Google Fonts werden, wenn Internet verfügbar ist, geladen; andernfalls greifen Systemschrift-Fallbacks.

## GitHub Pages
1. Neues öffentliches Repository (z. B. `cat-and-crawl`) erstellen.
2. **Inhalt des Projektordners** (index.html, style.css, app.js, assets/, README.md, .nojekyll) in den Repository-Root committen.
3. Settings → Pages → Deploy from a branch → main → / (root) → Save.
4. Die angezeigte Pages-URL öffnen. Alle Assets haben relative Pfade, auch auf einer Projektseite.

## Präsentationsablauf (Vorschlag, 10 Minuten)
- 0:00–1:30 Theory: Grundprinzipien und die zwei Bots.
- 1:30–3:30 kittyhaben & MeowZon: Inspect öffnen; HTML, robots.txt, HTTP, Links vergleichen.
- 3:30–4:30 Predict: lokal oder über eine gemeinsame Slido-Umfrage.
- 4:30–7:30 Crawl: OAI-SearchBot; mit Weiter/Pause einzelne Schritte erklären. Bei Bedarf Tempo ändern / zum Ende springen.
- 7:30–8:30 Googlebot: auswählen, Vergleich mit OAI-SearchBot.
- 8:30–10:00 Fix: OAI-SearchBot auswählen, Disallow: / in MeowZon durch Disallow: (leer) ersetzen, speichern, erneut starten.

## Gemeinsame Abstimmung
Drei Fragen im Slido-Event CAT & CRAWL (OAI-SearchBot, Googlebot, Freitext). Teilnehmerlink: https://app.sli.do/event/73E8Q9uksGUtFJNqWb7crX. Der Predict-Tab lädt die Live-Abstimmung direkt beim Öffnen und bietet einen Teilnehmerlink als Alternative. Ergebnisse von Slido erscheinen je nach Einstellungen in der Teilnehmeransicht; die Moderation erfolgt separat über den Slido-Presenter-View. Eine anonym konfigurierte freiwillige Teilnahme und ein Test der Umfrage stehen vor dem Vortrag an. Der lokale Selbstlernmodus wird nicht mit Slido synchronisiert.
## Modell
- Die angezeigten Adressen kittyhaben.at und meowzon.com sind ausschließlich virtuelle Laboradressen. Die Anwendung ruft diese Domains nie auf und behauptet nicht, mit etwaigen realen Websites verbunden zu sein.
- HTML-Fix­turen und Navigationen liegen in app.js, die robots.txt ist je Host getrennt.
- FIFO-Queue, bekannte Start-URLs, Deduplizierung, pro Host einmalige robots-Prüfung im Cache; Linkextraktion aus den HTML-Fixtures. Prüft die Regeln vor jedem HTML-Request.
- Erwartung im Original: OAI-SearchBot liest 19 kittyhaben-Seiten, überspringt die bekannte MeowZon-Startseite (die übrigen 17 MeowZon-Seiten werden nicht als blockierte Requests gezählt). Googlebot liest 37 Seiten. Nach der Korrektur kann OAI-SearchBot 37 Seiten lesen.
- robots.txt ist keine Zugriffskontrolle für Menschen. Crawling-Erlaubnis ist keine Garantie für Indexierung oder Anzeige.
- Parser ist auf die wichtigsten Demonstrationsregeln beschränkt; Netzwerkfehler, vollständige URL-Normalisierung, Cache-Ablauf, Rendering, Ranking, Sitemap etc. werden nicht nachgebildet. Der Simulator ist keine Implementierung der echten Bots.
- Fiktive Kontakt-/Warenkorb-Schaltflächen übermitteln nichts.

Quellen: [OpenAI Crawlers](https://developers.openai.com/api/docs/bots), [Google robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro), [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309), [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages), [Slido Embed](https://community.slido.com/live-video-embedding-250/embed-slido-into-a-website-408).

## Bildmaterial
Sechs eigene KI-generierte Katalogbilder, erzeugt aus einem gemeinsamen Kontaktbogen mit dem integrierten Bildgenerator. Prompt: dreispaltiger, zweireihiger Fotobogen; drei süße Katzenbabys (Creme, schwarzweiß, rot) und drei luxuriös inszenierte fiktive Produkte (vergoldeter Kratzbaum, Karton auf Marmor, Miau-Übersetzer aus Holz und Gold), ohne Text.

Version 0.2: Sieben Katzenprofile, sieben Produkte, je fünf Kategorien und vier Poster in einer Galerie; rote/grüne Katzen-Signale im Radar. Zwölf weitere KI-generierte Bilder aus einem Kontaktbogen mit vier Katzenporträts, vier absurden Luxusprodukten und vier Katzenkunst-Postern.

Version 0.5: Zwölf Katzenprofile inklusive fünf neuer Straßenkatzen, sechs Rabauken-Profile in einem eigenen Menü, acht Produkte und flexible Kachelreihen. Sechs KI-generierte Fotos (fünf fiktive Straßenkatzen und eine dekorative Katzenkrone).

Version 0.6: Neutraler Theorie-Einstieg ohne vorweggenommene Lösung; zusätzliche Erklärung zu HTTP, User-Agent, Crawling, Indexierung und Ranking. Realistisch dargestellte virtuelle URLs (.at/.com); der Experimentbereich wird erst nach Abschluss eines Crawls freigeschaltet.

Version 0.7: Neues, vereinfachtes Katzenlogo im orangefarbenen Labor-Header.

Version 0.8: Freiwilliger Indexing-Bonus im Stil der Crawl-Simulation. Google-bezogenes Lernmodell mit fünf Beispieldokumenten, noindex/Crawl-Sperre, invertiertem Wortindex und einfacher Suchtreffer-Sortierung. Unabhängig vom Haupt-Experiment. Quellen: [Google Search: Funktionsweise](https://developers.google.com/search/docs/fundamentals/how-search-works), [noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

Version 0.9: Erweiterte Theory mit Crawler-Gruppen, Ablauf vom URL-Discovery über HTTP-Request und Response, Statuscodes, robots.txt und neutraler Einführung in Indexierung. Browser-Tabs bleiben beim Scrollen sichtbar. Bonus · Indexing verwendet MeowZon-Produktseiten.

Realitätsnäherer virtueller HTML-Source mit Metadaten, Navigation, Katalogeinträgen und Detailinhalt; HTTP-Darstellung mit Headern. Der virtuelle Quellcode wird aus denselben Daten erzeugt und dient nicht als Live-Website.

Version 1.0: MeowZon-Nahrung – eigene Kategorie, drei fiktive Luxus-Katzenfutterprodukte mit KI-generierten Produktfotos, eigene Produktseiten und interne Links.

Version 1.1: Katzenposter-Galerie mit neun Werken. Überarbeitete Meowna Lisa nach der Renaissance-Komposition von Leonardo da Vinci, neue KI-generierte Werke im Jugendstil, Impressionismus, Expressionismus, Barock und Ukiyo-e.

Version 1.2: Zentraler, reversibler Präsentationsmodus (Supabase, öffentlicher Lesezugriff auf presentation_control). Phasen: 1 = Theory, 2 = Theory + kittyhaben + MeowZon + Predict + Crawl, 3 = alle inklusive Bonus. Im Supabase-Table-Editor den Wert phase der einzigen Zeile (id=1) auf 1, 2 oder 3 setzen; Besucher fragen die Freigabe etwa jede Sekunde ab, ohne überlappende Anfragen. Rücknahme leitet gesperrte Tabs zur Theory um. Bei Fehler bleibt der letzte bekannte Stand aktiv; ohne erfolgreiche Verbindung startet die veröffentlichte Website mit Phase 1. Lokal geöffnete HTML-Dateien sind für die Vorschau frei, mit ?live=1 wird auch dort die Live-Synchronisation aktiviert. Die Sperre dient nur der didaktischen Navigation; der öffentliche Quellcode ist weiterhin einsehbar.
