# CAT & CRAWL — The Web Investigation Lab

Ein interaktives Lehrprojekt im Fach Computer Science, Studiengang Digital Business, FH Wien der WKW. Gruppe 12.

**Konzept & Idee:** Simon Almássy, Julia Geiter, Miriam Baumgartner.

**[Webanwendung öffnen](https://catcrawl-lab.github.io/botkit/)** · [Projekt-Disclaimer](DISCLAIMER.md)

## Über das Projekt

CAT & CRAWL vermittelt, wie Webcrawler Webseiten entdecken und abrufen, wie HTTP-Kommunikation funktioniert und welche Rolle die robots.txt spielt. Das Labor kombiniert eine Theorie-Einführung, zwei fiktive Katzenseiten, eine interaktive Untersuchung technischer Informationen, eine Crawler-Simulation, eine Abstimmung und zwei freiwillige Vertiefungsbereiche für Theorie und Indexierung.

Die virtuellen Websites **kittyhaben** und **MeowZon** sind für dieses Lehrprojekt erfunden. Der Crawler-Simulator illustriert allgemeine Prinzipien am Beispiel von OAI-SearchBot und Googlebot. Die Bonus-Bereiche vertiefen Theorie und ein vereinfachtes Modell der Google-Indexierung. Die Investigation kann eigenständig gelöst werden; die Readme nimmt die Lösung bewusst nicht vorweg.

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


## Live-Abstimmung

Die freiwillige Freitextabstimmung ist direkt in das Lab integriert. Antworten werden vom Server erst nach zentraler Freigabe zur Anzeige bereitgestellt. Ausgeblendete Antworten bleiben für Teilnehmende verborgen. Die Präsentationsleitung kann eine neue Runde starten und bisherige Antworten löschen. Slido bleibt als Backup verfügbar. Bitte keine personenbezogenen Daten eingeben.
