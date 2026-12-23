# CAT & CRAWL — The Web Investigation Lab

Ein interaktives Lehrprojekt im Fach Computer Science, Studiengang Digital Business, FH Wien der WKW. Gruppe 12.

**Konzept & Idee:** Simon Almássy, Julia Geiter, Miriam Baumgartner.

**[Webanwendung öffnen](https://catcrawl-lab.github.io/botkit/)** · [Projekt-Disclaimer](DISCLAIMER.md)

## Über das Projekt

CAT & CRAWL vermittelt, wie Webcrawler Webseiten entdecken und abrufen, wie HTTP-Kommunikation funktioniert und welche Rolle die robots.txt spielt. Das Labor kombiniert eine Theorie-Einführung, zwei fiktive Katzenseiten, eine interaktive Untersuchung technischer Informationen, eine Crawler-Simulation, eine Abstimmung und zwei freiwillige Vertiefungsbereiche für Theorie und Indexierung.

Die virtuellen Websites **kittyhaben** und **MeowZon** sind für dieses Lehrprojekt erfunden. Der Crawler-Simulator illustriert allgemeine Prinzipien am Beispiel von OAI-SearchBot und Googlebot. Die Bonus-Bereiche vertiefen Theorie und ein vereinfachtes Modell der Google-Indexierung. Die Investigation kann eigenständig gelöst werden; die Readme nimmt die Lösung bewusst nicht vorweg.

V1.14 ergänzt eigenständige Anleitungen zur Crawler- und Indexierungssimulation, eine kompakte HTTP-Einführung und ein Fazit nach dem Crawl. Die Live-Abstimmungsfunktionen und das Datenbankschema bleiben unverändert.

## Technische Umsetzung

- HTML, CSS und JavaScript; statisch über GitHub Pages bereitgestellt.
- Simulierte Browser-Tabs und lokale Navigation zwischen den fiktiven Websites.
- Generierter, realitätsnaher HTML-Quellcode mit Metadaten, internen Links und virtuellen HTTP-Antworten.
- Deterministische Crawl-Simulation mit URL-Warteschlange, Regelprüfung, Linkextraktion, Fortschritt und Einzel­schritten.
- Supabase synchronisiert den Präsentations-Freigabestatus sowie die freiwillige Live-Abstimmung. Presenter Control steuert beide und moderiert Antworten nach Anmeldung über Supabase Auth. Die Navigation ist didaktisch gesteuert und keine Sicherheitsgrenze. Slido bleibt als optionales Backup.
- Google Fonts für die Typografie, mit Systemschrift-Fallbacks.
- Eigene KI-generierte Katzen-, Produkt- und Kunstbilder; Konzeption und technische Umsetzung in Zusammenarbeit mit ChatGPT.

## Nutzung und Betrieb

Die Webanwendung benötigt keine Installation. Für eine lokale Ausführung den gesamten Projektordner herunterladen und index.html öffnen; der lokale Vorschaumodus gibt alle Tabs frei. Für das veröffentlichte Labor ist Internetzugang erforderlich, um den zentralen Freigabestatus und die Live-Abstimmung abzurufen.

Die Anwendung ist kein reales Shopsystem, keine echte Kleinanzeigenplattform und kein Zugriff auf die internen Systeme der genannten Suchanbieter.

## Projektstruktur

| Datei | Zweck |
| --- | --- |
| index.html | Labor, Theorie und Seitenvorlagen |
| style.css | Layout, visuelle Identitäten und Animationen |
| app.js | Virtuelle Websites, Navigation, Simulation und Freigabe |
| assets/ | KI-generierte Illustrationen und Produktbilder |
| DISCLAIMER.md | Projekt- und Datenschutzhinweise |

## Modellgrenzen und fachliche Quellen

Die Simulation verwendet lokale, fiktive Dokumente. Echte Crawler unterscheiden sich in Planung, Caching, Parsing, Rendering, Fehlertoleranz und Indexierung. Die Anwendung erhebt keinen Anspruch auf eine vollständige Implementierung von Googlebot oder OAI-SearchBot. Die Indexierung und das Ranking im Bonusbereich sind bewusst vereinfachte Lernmodelle.

- [OpenAI – Overview of OpenAI Crawlers](https://developers.openai.com/api/docs/bots)
- [Google Search Central – Funktionsweise der Google-Suche](https://developers.google.com/search/docs/fundamentals/how-search-works)
- [Google Search Central – robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Google Search Central – noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
- [RFC 9309 – Robots Exclusion Protocol](https://www.rfc-editor.org/rfc/rfc9309)
- [MDN – HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)

Weitere Hinweise zu fiktiven Inhalten, KI-Nutzung und externen Diensten: [Disclaimer](DISCLAIMER.md).

## Live-Abstimmung und Freigabe (V1.15)

Im bestehenden Projekt poll-setup.sql im SQL Editor ausführen. In Authentication > Users ein bestätigtes E-Mail/Passwort-Konto anlegen und dessen UUID per SQL in catcrawl_private.presenters (user_id) eintragen. Im Lab den Hash #presenter an die URL anhängen und anschließend anmelden. Vor der Präsentation mit zwei Browserprofilen testen. Antworten werden erst serverseitig nach Reveal freigegeben. V1.13 bündelt zwei Single-Choice-Fragen und eine Freitextfrage in einer gemeinsamen Abgabe (versioniertes Textformat, unveränderte RPCs). Freigegebene gültige Auswahlantworten werden als Balken mit Anzahl und gerundeten Prozenten dargestellt. Moderation betrifft jeweils die gesamte Abgabe. Alte Freitextantworten bleiben lesbar, zählen jedoch nicht in die MC-Auswertung. V1.13 unterscheidet robots.txt-Abrufregeln und Googlebot-noindex. Mit V1.15 wird Crawl in Phase 2 getrennt von der Abstimmung über Presenter Control freigegeben oder gesperrt. Phase 3 gibt zum Abschluss alle Bereiche frei. Vor dem Deployment von V1.15 einmalig crawl-control-v1.15.sql im bestehenden Supabase-Projekt ausführen; die Migration erhält die bestehenden Antworten und Presenter-Konten. Vor Nutzung der geänderten Fragen eine neue Runde anlegen. Neue Runde löscht bestehende Antworten. Slido ist nur über den Link im Presenter Control erreichbar; bei einem Ausfall den bekannten Slido-Link direkt weitergeben. Ohne personenbezogene Daten teilnehmen; Browserkennung dient lediglich zur einfachen Duplikatvermeidung und ist kein Identitätsnachweis.
