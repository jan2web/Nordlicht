<p align="center"><img src="https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/logo.svg" width="120" alt="Logo"></p>

# Nordlicht

[English](https://github.com/jan2web/Nordlicht/blob/main/README.md) · **Deutsch**

Eine Karte für Home Assistant, die dein Dashboard selbst zusammenstellt. Du wählst einen Raum, und sie findet Lichter, Schalter, Rollläden, Heizung und Sensoren darin. Weist du dem Raum ein neues Gerät zu, erscheint es von allein.

![Hausansicht mit Räumen, Solarwerten, Wetter und Schnellzugriff](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/house-de.jpg)

**[Installieren](#installieren)** · **[Funktionen](https://github.com/jan2web/Nordlicht/blob/main/docs/de/funktionen.md)** · **[Einrichten und bedienen](https://github.com/jan2web/Nordlicht/blob/main/docs/de/einrichten.md)** · **[Alle Optionen](https://github.com/jan2web/Nordlicht/blob/main/docs/de/optionen.md)**

## Das Wichtigste

- **Baut sich selbst auf.** Räume, Etagen und Geräte kommen aus Home Assistant.
- **Das ganze Haus auf einen Blick.** Lichter, Rollläden, Klima, offene Fenster, Kameras, Autos, Haushaltsgeräte, Musik, Termine und Einkaufslisten.
- **Schnell bedient.** Tippen schaltet, Wischen dimmt, der Farbkreis färbt. Tore, Türöffner und Startknöpfe fragen zur Sicherheit nach.
- **Gemacht für das Tablet an der Wand.** Mit Klingel-Fenster, Warnungen, Tönen und einer Uhr, wenn niemand tippt.
- **Dein Aussehen.** Eigenes Bild, Farbverlauf oder bewegter Hintergrund, und jede Kachel dort, wo du sie willst.
- **Vier Sprachen.** Deutsch, Englisch, Französisch und Niederländisch, passend zu Home Assistant. Bei allen anderen Sprachen erscheint die Karte auf Englisch.

## Ein paar Einblicke

### Ein Raum mit allem darin

![Raumansicht mit Szenen, Lampen, Rollläden, Klima und Musik](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/room-de.jpg)

### Am Handy

![Drei Handys: Hausansicht, Lampenfarbe und Einkaufsliste](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/phone-de.jpg)

### Als Tablet an der Wand

![Klingel-Fenster, Rauchwarnung, Uhr am Tag und rote Uhr in der Nacht](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/tablet-de.jpg)

### Alltag und Autos

| Geräte, Musik, Termine und Listen | Kameras und Autos |
|---|---|
| ![Waschmaschine, Musik, Termine und Einkaufsliste](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/today-de.jpg) | ![Zwei Kameras und zwei Autos](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/cars-de.jpg) |

Die Bilder zeigen ein erfundenes Zuhause. Alles, was die Karte kann, steht unter [Funktionen](https://github.com/jan2web/Nordlicht/blob/main/docs/de/funktionen.md).

## Installieren

Nordlicht installierst du über den Marketplace, der seit Version 2026.11 in Home Assistant eingebaut ist.

[![Nordlicht im Marketplace öffnen](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=jan2web&repository=Nordlicht&category=plugin)

1. Klicke auf den Button und installiere „Nordlicht“.
2. Lade die Seite im Browser neu.

<details>
<summary>Ohne den Button</summary>

1. Öffne Einstellungen → Marketplace und wähle „Über Link hinzufügen“.
2. Trage `https://github.com/jan2web/Nordlicht` ein und wähle „Dashboard“, falls nach dem Typ gefragt wird.
3. Installiere „Nordlicht“ und lade die Seite neu.

Findet Home Assistant die Karte nicht, trage unter Einstellungen → Dashboards → ⋮ → Ressourcen `/local/community/Nordlicht/raum-dashboard.js` als JavaScript-Modul ein.

</details>

<details>
<summary>Älteres Home Assistant mit HACS</summary>

1. Öffne in [HACS](https://hacs.xyz) ⋮ → „Benutzerdefinierte Repositories“.
2. Füge `https://github.com/jan2web/Nordlicht` mit dem Typ „Dashboard“ hinzu.
3. Suche „Nordlicht“, installiere es und lade die Seite neu.

Getestet habe ich die Karte nur mit Home Assistant 2026.12.

</details>

## Und dann?

Weise deine Geräte in Home Assistant den Räumen zu, lege ein leeres Dashboard an und füge die Karte „Nordlicht“ hinzu. Mehr brauchst du nicht. Jeder Schritt ist unter [Einrichten und bedienen](https://github.com/jan2web/Nordlicht/blob/main/docs/de/einrichten.md) erklärt.

## Daten

Die Karte spricht nur mit deinem Home Assistant. Einzige Ausnahme: Gibst du als Hintergrund die Internetadresse eines Bildes an, lädt dein Browser es von dort. Die Anordnung und die letzten Lichtzustände werden in Home Assistant und in deinem Browser gespeichert.

## Über das Projekt

Das ist ein Hobbyprojekt, das in meinem eigenen Zuhause entstanden ist. **Der Code und diese Beschreibung wurden mit KI geschrieben** (Claude von Anthropic). Ich entscheide, was hineinkommt, und benutze die Karte selbst zu Hause.

Getestet ist sie bisher nur in meinem eigenen Home Assistant (Version 2026.12), bei dir kann sie sich also anders verhalten. Eine Garantie gibt es nicht.

Fehler gefunden oder eine Idee? [Schreib ein Issue](https://github.com/jan2web/Nordlicht/issues). Entferne vorher bitte private Angaben wie Namen und Adressen aus Texten und Screenshots. Ich kümmere mich in meiner Freizeit darum, eine Antwort kann also etwas dauern.

## Lizenz

[MIT](https://github.com/jan2web/Nordlicht/blob/main/LICENSE): Du darfst die Karte frei nutzen, ändern und weitergeben.
