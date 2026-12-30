<p align="center"><img src="https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/logo.svg" width="120" alt="Logo"></p>

# Nordlicht

[English](https://github.com/jan2web/Nordlicht/blob/main/README.md) · **Deutsch**

Eine Karte für Home Assistant, die dein Dashboard selbst zusammenstellt. Du wählst einen Raum, und sie findet Lichter, Schalter, Rollläden, Heizung und Sensoren darin. Weist du dem Raum ein neues Gerät zu, erscheint es von allein.

![Hausansicht mit allen Räumen](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/house-de.png)

Die Karte richtet sich nach der Sprache in Home Assistant: Deutsch, Englisch, Französisch und Niederländisch. Bei allen anderen Sprachen erscheint sie auf Englisch.

## Was sie kann

- **Raumansicht:** alle Geräte eines Raums, sortiert nach Lichtern, Schaltern, Rollläden, Toren, Klima, Fenstern und Meldern.
- **Hausansicht:** alle Räume nach Etagen mit Temperatur, Lichtern, Rollläden und Fenstern. Auf Wunsch mit PV-Anlage, Wetter und Fitnesswerten.
- **Kameras:** Bis zu vier angepinnte Kameras stehen direkt in der Hausansicht, alle anderen einen Tipp entfernt.
- **Roboter:** Saug- und Mähroboter mit Zustand und Akku, starten, pausieren und zur Station schicken.
- **Musik und TV:** Lautsprecher und Fernseher mit Bild, Titel, Wiedergabe, Lautstärke und Quelle. Was gerade läuft, steht auch in der Hausansicht.
- **Schlösser und Alarmanlage:** Verriegeln mit einem Tipp; Entriegeln, Scharfschalten und Entschärfen brauchen einen zweiten. Ist ein Code nötig, fragt ihn Home Assistant in seinem eigenen Fenster ab.
- **Warnfenster:** Bei Rauch, Gas, Kohlenmonoxid, Wasser oder ausgelöster Alarmanlage erscheint ein großes rotes Fenster, abschaltbar für jeden Melder. Regenmelder von Wetterstationen sind ausgenommen. Es erscheint nur auf einem geöffneten Dashboard und ersetzt keinen Rauchmelder.
- **Hinweise:** Im Statusbereich stehen Geräte, die seit mindestens 15 Minuten ganz ohne Verbindung sind, und verfügbare Updates.
- **Haushaltsgeräte:** Waschmaschine, Trockner und Spülmaschine mit Restzeit (Home Connect, Miele, LG ThinQ, SmartThings, Whirlpool, Electrolux).
- **Dashboard-Gerät:** Schalte es zum Beispiel für ein Tablet an der Wand ein. Nur dort erscheinen das Klingel-Fenster und kleine Pop-ups, etwa wenn die Waschmaschine fertig oder ein Gerät nicht erreichbar ist. Handy und PC bleiben ruhig.
- **Ruhebildschirm:** Tippt auf einem Dashboard-Gerät 5 Minuten lang niemand, zeigt es eine große Uhr mit Datum, Wetter, dem nächsten Termin und laufenden Haushaltsgeräten. Ein Tippen bringt das Dashboard zurück. Klingel und Warnungen gehen immer vor. Die Zeit lässt sich ändern oder die Uhr ganz abschalten. Temperatur und Luftfeuchtigkeit können von eigenen Sensoren kommen, und nachts wird die Uhr auf Wunsch dunkler oder rot.
- **Töne:** Dashboard-Geräte spielen auf Wunsch einen Ton, wenn es klingelt, eine Warnung kommt, ein Haushaltsgerät fertig ist oder ein anderer Hinweis erscheint. Browser erlauben Töne erst, nachdem die Seite einmal angetippt wurde. Kiosk-Apps haben dafür oft eine Einstellung wie „Autoplay“. Klingel, Warnungen und die übrigen Töne haben je eine eigene Lautstärke. **Tipp:** Stelle das Tablet selbst auf volle Lautstärke und regle den Rest in der Karte. Dann sind Warnungen laut und alles andere so leise, wie du magst.
- **Türöffner:** Im Klingel-Fenster erscheint auf Wunsch ein Knopf „Tür öffnen“, das zweite Tippen bestätigt. Ein schnelles Doppeltippen öffnet nicht. Am besten eignet sich eine Taste, ein Skript oder ein Schloss. Einen Schalter schaltet die Karte nach kurzer Zeit wieder aus. Fällt das Gerät genau dann aus, bleibt er an. Begrenze die Zeit deshalb möglichst auch am Relais selbst.
- **Klima:** Heizung, Temperatur, Luftfeuchte, CO₂ und Feinstaub aller Räume in einer Übersicht. Betriebsart, Voreinstellung und Lüfterstufe stellst du direkt in der Karte um.
- **Rollladenhöhe:** Wische über einen Rollladen, um ihn zum Beispiel halb zu öffnen. Das geht, wenn er feste Höhen anfahren kann. Tore sind ausgenommen.
- **Ventilatoren und Luftbefeuchter:** Tippen schaltet, Wischen stellt die Stufe oder die Zielfeuchte ein. Weitere Modi öffnet der Knopf daneben.
- **Timer und Einstellungen:** Timer, Auswahllisten, Zahlenwerte und Uhrzeiten erscheinen in ihrem Raum. Laufende Timer zeigt auch die Hausansicht, und Dashboard-Geräte melden, wenn einer abgelaufen ist.
- **Lampenfarbe:** Lampen mit Farbe oder einstellbarem Weiß haben im Raum einen Knopf mit Farbpalette. Du wählst im Farbkreis oder gibst einen Farbwert wie `#FF8800` ein. Sechs Favoriten gelten für alle Geräte im Haus, ändern können sie nur Administratoren.
- **Verlaufskurven:** Temperatur und Luftwerte zeigen in der Raumansicht eine feine Kurve der letzten 24 Stunden. Du bestimmst, welche Geräte eine bekommen.
- **Vorhersage:** Unter dem Wetter steht der nächste Tag. Ein Tipp zeigt die nächsten Stunden und Tage.
- **Energie von heute:** Ertrag, Verbrauch und Netzbezug seit Mitternacht. Die Werte kommen aus dem Energie-Dashboard von Home Assistant oder werden aus deinen Leistungssensoren berechnet.
- **Personen:** zeigt auf Wunsch, wer zu Hause ist.
- **Termine und Listen:** die nächsten Termine aus deinen Kalendern und Einkaufslisten zum Abhaken und Ergänzen, zum Beispiel aus Bring. Listen, die Details kennen, zeigen sie an, und du kannst sie ändern, etwa die Menge. Einkaufslisten haben einen Einkaufswagen, alle anderen eine Checkliste. Du bestimmst, wie viel zu sehen ist: nur der nächste Termin, fünf Termine oder der ganze Monat; Listen mit Einträgen oder nur mit der Anzahl.
- **Türklingel:** Klingelt es, erscheint ein großes Fenster mit dem Livevideo der Klingel, oder mit einzelnen Bildern, wenn die Kamera kein Video liefert. Du schaltest es auf jedem Gerät einzeln ein. Es erscheint nur, solange das Dashboard geöffnet und der Bildschirm an ist, und bleibt stumm.
- **Autos:** Ladestand oder Tank, Reichweite, Verriegelung und Klima. Gängige Auto-Integrationen wie Tesla, VW, Audi, Škoda, BMW, Mercedes, Hyundai/Kia, Volvo, Renault und Ford erkennt die Karte von selbst. Bisher nur mit nachgebauten Daten geprüft, Rückmeldungen sind willkommen.
- **Szenen:** Jeder Raum zeigt seine Szenen in einem eigenen Bereich. Ein Tipp startet sie. Nur wenn Tore, Türen, Schlösser oder die Alarmanlage dazugehören, fragt die Karte nach.
- **Schnellzugriff:** Eigene Knöpfe für Szenen, Skripte und Geräte.
- **Sparmodus:** Kommt ein Gerät nicht mit, schaltet die Karte dort von selbst Effekte ab.
- **Lichter mit Gedächtnis:** Ein Tipp schaltet alle Lichter aus, der nächste bringt dieselben mit derselben Helligkeit zurück.
- **Schnelle Bedienung:** Tippen schaltet, Doppeltippen stellt auf 100 %, Wischen dimmt.
- **Deine Reihenfolge:** Räume, Bereiche und Geräte verschiebst du direkt auf dem Dashboard.
- **Nur was du sehen willst:** Tippe beim Anordnen in der Hausansicht auf einen Bereich, eine Kachel oder einen Raum und wähle „Immer“, „Nur wenn es wichtig ist“ oder „Nie“. „Batterien“ erscheint dann zum Beispiel erst, wenn eine fast leer ist. Das gilt für alle Geräte im Haus. Warnungen erscheinen trotzdem.
- **Start nach Wunsch:** Jedes Gerät öffnet das Dashboard dort, wo du zuletzt warst, in der Hausansicht oder immer im selben Raum. Einstellen kannst du das neben „Effekte“.
- **Fenster wegwischen:** Am Handy und Tablet schließt du Fenster, indem du sie nach unten wischst.
- **Dein Aussehen:** eigenes Bild, Farbverlauf oder bewegter Hintergrund. Auch Symbole, die du in Home Assistant gewählt hast, werden übernommen.
- **Schutz vor Versehen:** Tore, Skripte und Starttasten brauchen ein zweites Tippen. Schnelles Doppeltippen zählt nicht. Weitere Geräte, die immer nachfragen sollen, kannst du auswählen.

| Raumansicht | Am Handy |
|---|---|
| ![Raumansicht](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/room-de.png) | ![Handyansicht](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/phone-de.png) |

Die Bilder zeigen ein erfundenes Zuhause.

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

## Einrichten, Schritt für Schritt

**1. Weise deine Geräte den Räumen zu.** Die Karte zeigt nur, was in Home Assistant einen Bereich hat. Öffne unter Einstellungen → Geräte & Dienste ein Gerät, tippe auf den Stift und wähle den Bereich. Die Räume selbst verwaltest du unter Einstellungen → Bereiche.

**2. Ordne die Räume den Etagen zu** (freiwillig). Die Hausansicht gruppiert die Räume nach Etagen. Die Etagen legst du auf derselben Seite wie die Bereiche an.

**3. Lege ein Dashboard an.** Füge unter Einstellungen → Dashboards ein neues, leeres Dashboard hinzu und öffne es.

**4. Stelle die Ansicht auf volle Breite.** Tippe oben rechts auf den Stift, bearbeite die Ansicht und wähle als Typ „Panel (einzelne Karte)“.

**5. Füge die Karte hinzu.** Tippe auf „Karte hinzufügen“, suche „Nordlicht“ und wähle „Ganzes Haus“ oder „Ein Raum“ mit dem gewünschten Raum.

**6. Prüfe das Ergebnis.** Schau nach, ob alles richtig einsortiert ist, bevor du die Karte im Alltag benutzt. Sie schaltet echte Geräte, auch Rollläden, Heizungen und Tore.

Mehr brauchst du nicht. Kameras, Schnellzugriff, PV-Anlage, Wetter, Fitness und Hintergrund sind freiwillig. Du findest sie im Karteneditor unter „Personalisieren“.

> [!TIP]
> Fang mit der Hausansicht an. Von dort öffnest du jeden Raum mit einem Tipp und brauchst kein eigenes Dashboard pro Raum.

<details>
<summary>Lieber mit YAML?</summary>

```yaml
type: custom:raum-dashboard-card
view: house
```

Für einen einzelnen Raum:

```yaml
type: custom:raum-dashboard-card
view: room
area: wohnzimmer # die ID deines Bereichs
```

</details>

## So bedienst du sie

| Was du möchtest | Was du tust |
|---|---|
| Einen Raum öffnen | In der Hausansicht auf die Raumkachel tippen |
| Licht an oder aus | Antippen. Dimmbare Lampen gehen mit der letzten Helligkeit wieder an. |
| Volle Helligkeit | Dimmbare Lampe zweimal antippen |
| Dimmen | Auf der Lampe nach links oder rechts wischen |
| Alle Lichter aus | „Alle Lichter aus“ tippen, oder den runden Knopf auf einer Raumkachel nur für diesen Raum |
| Dieselben Lichter wieder an | Denselben Knopf noch einmal tippen. Im ganzen Haus bestätigt ein zweites Tippen. |
| Rollläden bewegen | Pfeile benutzen, das Quadrat hält an |
| Einen Rollladen auf eine bestimmte Höhe stellen | Auf dem Rollladen nach links oder rechts wischen |
| Einen Timer starten | Antippen. Noch ein Tipp hält ihn an, das Kreuz bricht ihn ab. |
| Heizung verstellen | Plus oder Minus tippen |
| Ein Tor öffnen, ein Skript starten | Zweimal tippen: Das erste fragt nach, das zweite bestätigt |
| Alle Lichter, Rollläden oder Batterien auf einmal sehen | In der Hausansicht auf den farbigen Knopf tippen |
| Alle Kameras sehen | In der Hausansicht auf „Kameras“ tippen |
| Einen Mäher starten | Start zweimal tippen, der zweite Tipp bestätigt |
| Dieses Gerät zum Dashboard-Gerät machen (Klingel-Fenster und Pop-ups) | Auf das Verschieben-Symbol tippen (ohne Administratorrechte auf das Regler-Symbol), dann auf „Dashboard-Gerät: Aus“. „Klingel testen“ und „Pop-up testen“ zeigen beides zur Probe. Meldet Home Assistant den Kiosk-Modus, ist es von selbst an |
| Ein Auto entriegeln | „Entriegeln“ zweimal tippen, der zweite Tipp bestätigt |
| Effekte auf diesem Gerät ändern | Auf das Verschieben-Symbol tippen (ohne Administratorrechte auf das Regler-Symbol), dann auf „Effekte“: Automatisch, Sparsam oder Voll |
| Ein Livebild sehen | Auf das Kamerabild tippen |
| Details oder ein Diagramm sehen | Sensor oder Wert antippen, Lampe oder Schalter gedrückt halten |

### Reihenfolge ändern

1. Tippe oben auf das Kreuz mit den Pfeilen.
2. Ziehe die Kacheln am Griff an ihren Platz. Mit der Tastatur geht es am Griff mit den Pfeiltasten.
3. Tippe auf „Fertig“. „Zurücksetzen“ stellt die automatische Reihenfolge wieder her.

Auf breiten Bildschirmen verteilt die Karte die Blöcke eines Raums so auf die Spalten, dass möglichst wenig Lücken bleiben. Gefällt dir das nicht, ziehe einen Block am Griff in eine andere Spalte. Die Karte merkt sich deine Aufteilung für jede Spaltenzahl, also zum Beispiel getrennt für Monitor und Tablet.

Die Reihenfolge gilt für alle Benutzer, ändern können sie nur Administratoren. Ältere Versionen von Home Assistant können sie nur je Benutzer speichern. Räume bleiben in ihrem Stockwerk und Geräte in ihrer Kategorie. Andere geöffnete Geräte zeigen die neue Reihenfolge nach dem Neuladen.

### Töne auf Lautsprechern

Die Karte spielt Töne nur auf dem Dashboard-Gerät selbst. Für Lautsprecher im Haus nimm eine Automation in Home Assistant. Sie läuft auch, wenn kein Dashboard offen ist. Lege die Tondatei unter „Medien“ in „Meine Medien“ ab und passe die Namen an:

```yaml
alias: Klingel auf Lautsprechern
triggers:
  - trigger: state
    entity_id: event.haustuer_klingel
    not_from: ["unavailable", "unknown"]
    not_to: ["unavailable", "unknown"]
actions:
  - action: media_player.play_media
    target:
      entity_id: [media_player.kueche, media_player.flur]
    data:
      media_content_id: media-source://media_source/local/klingel.mp3
      media_content_type: music
      announce: true
```

Soll es nur dort klingeln, wo gerade jemand ist, ersetze den Teil unter `actions:` und wiederhole ihn für jeden Raum mit Anwesenheitsmelder:

```yaml
  - if:
      - condition: state
        entity_id: binary_sensor.kueche_anwesenheit
        state: "on"
    then:
      - action: media_player.play_media
        target:
          entity_id: media_player.kueche
        data:
          media_content_id: media-source://media_source/local/klingel.mp3
          media_content_type: music
          announce: true
```

`announce` unterbricht laufende Musik nur kurz. Nicht jeder Lautsprecher kann das, lass die Zeile sonst weg.

### Etwas fehlt oder klappt nicht?

| Problem | Lösung |
|---|---|
| Ein Gerät erscheint nicht | Prüfe, ob es einen Bereich hat und in Home Assistant nicht ausgeblendet ist. Einstellungs- und Diagnosewerte fehlen mit Absicht. |
| Ein Gerät ist falsch einsortiert | Die Kategorie richtet sich nach dem [Gerätetyp](#so-wird-einsortiert). |
| Ein Gerät soll nicht erscheinen | Trage es im Karteneditor unter „Diese Geräte nie anzeigen“ ein |
| Der Knopf zum Anordnen fehlt | Ihn sehen nur Administratoren |
| Ein Update ist nicht zu sehen | Mit Strg + F5 neu laden, am Handy die App ganz schließen und neu öffnen |
| Auf einem alten Tablet ruckelt es | Wähle ein Bild oder einen Farbverlauf statt eines bewegten Hintergrunds |

## Optionen

### Allgemein

| Option | Bedeutung |
|---|---|
| `view` | `room` für einen Raum, `house` für das ganze Haus |
| `area` | Der Raum, nur bei `room` |
| `title` | Eigener Titel |
| `hide` | Geräte, die nie erscheinen sollen (Liste) |
| `hide_areas` | Räume, die in der Hausansicht fehlen sollen (Liste). Ihre Geräte zählen in den Übersichten und bei „Alle Lichter aus“ weiter mit. |
| `hide_greeting` | `true` blendet die Begrüßung mit dem Benutzernamen aus |
| `soft_look` | `true` macht Karten durchsichtiger und Farben blasser, dafür mit weniger Kontrast |

### Hausansicht

| Option | Bedeutung |
|---|---|
| `solar` | Sensoren für die Solarleistung (Liste) |
| `grid_import`, `grid_export` | Netzbezug und Einspeisung |
| `battery_soc`, `battery_charge`, `battery_discharge` | Ladestand, Laden und Entladen des Speichers |
| `hide_energy` | `true` blendet die Energie von heute aus |
| `outdoor_temperature`, `outdoor_humidity`, `wind`, `rain` | Wetterwerte. Ohne Angabe nimmt die Karte die Wettervorhersage aus Home Assistant, außer beim Regen. |
| `weather` | Wetterdienst für Wetter und Vorhersage, falls du mehrere hast |
| `hide_forecast` | `true` blendet die Vorhersage aus |
| `cameras` | Angepinnte Kameras (Liste, bis zu 4). Die kleinen Bilder erneuern sich etwa alle 30 Sekunden, solange sie zu sehen sind. |
| `hide_cameras` | `true` blendet die Kameras in der Hausansicht aus |
| `buttons` | Eigene Knöpfe im Schnellzugriff (Liste): Szenen, Skripte, Tasten, Lampen, Schalter, Ventilatoren, Timer, Auswahllisten und Zahlenwerte |
| `hide_light_color` | `true` blendet den Knopf für die Lampenfarbe aus |
| `hide_climate_mode` | `true` blendet den Knopf für den Klima-Modus aus |
| `hide_cover_position` | `true` schaltet das Wischen bei Rollläden aus |
| `hide_helpers` | `true` blendet Timer, Auswahllisten, Zahlenwerte und Uhrzeiten aus |
| `no_balance` | `true`: Blöcke im Raum bleiben in fester Reihenfolge, statt die Spalten gleichmäßig zu füllen |
| `charts` | Verlaufskurven in der Raumansicht: `air` (Temperatur und Luftwerte, Standard), `all` (alle Messwerte), `pick` (nur `charts_on`) oder `off` |
| `charts_hours` | Zeitraum der Kurven in Stunden: 6, 24 (Standard) oder 72 |
| `charts_on` | Diese Geräte immer mit Kurve zeigen (Liste). Sie bekommen in ihrem Raum eine eigene Kachel. |
| `charts_off` | Diese Geräte nie mit Kurve zeigen (Liste) |
| `always_ask` | Geräte, die immer ein zweites Tippen verlangen (Liste), zum Beispiel ein Tor, das als Schalter eingebunden ist |
| `buttons_direct` | `true` startet auch Skripte und Tasten ohne Nachfrage. Szenen fragen nur, wenn Tore, Türen, Schlösser oder die Alarmanlage dazugehören. |
| `warn_off` | Melder oder Alarmanlagen, die kein Warnfenster auslösen sollen |
| `warn_more` | Weitere Melder mit Warnfenster (`binary_sensor`-Entitäten) |
| `hide_warnings` | `true` schaltet das Warnfenster ganz ab |
| `no_popup_done` | `true`: kein Pop-up, wenn ein Haushaltsgerät fertig ist |
| `no_popup_timer` | `true` schaltet das Pop-up für abgelaufene Timer aus |
| `no_popup_offline` | `true`: kein Pop-up bei nicht erreichbaren Geräten |
| `no_swipe_close` | `true`: Fenster schließen nicht durch Runterwischen |
| `popup_updates` | `true`: Pop-up bei neuen Updates (sonst aus) |
| `idle_temperature`, `idle_humidity` | Sensoren für Temperatur und Luftfeuchtigkeit auf der Uhr |
| `night_mode` | Uhr nachts: `off` (Standard), `dim` (dunkler) oder `red` (rot und dunkel) |
| `night_from`, `night_to` | Nachtzeit, Standard `"22:00"` bis `"06:30"` |
| `night_switch` | Freiwillig: ein Schalter oder Helfer, der die Nacht steuert, statt der Uhrzeiten |
| `sound_bell`, `sound_warn`, `sound_done`, `sound_notice` | Ton für Klingel, Warnungen, fertige Haushaltsgeräte und andere Hinweise: `off` (Standard), `ding`, `gong`, `melody`, `soft` oder `alarm`, für die Klingel auch `own` |
| `sound_bell_file` | Eigener Ton, wenn `sound_bell` auf `own` steht |
| `sound_bell_volume` | Lautstärke der Klingel in Prozent, ohne Angabe wie `sound_volume` |
| `sound_warn_volume` | Lautstärke der Warnungen in Prozent, Standard 100 |
| `sound_volume` | Lautstärke der anderen Töne in Prozent, Standard 70 |
| `sound_quiet` | `true`: nachts nur bei Warnungen Töne |
| `idle_after` | Minuten ohne Berührung, bis auf Dashboard-Geräten die Uhr erscheint: `"1"`, `"2"`, `"5"` (Standard), `"10"`, `"30"` oder `"0"` für nie |
| `offline_off` | Geräte, die nie als Ausfall gemeldet werden, etwa ein Drucker, der meistens aus ist (Liste von Geräte-IDs) |
| `hide_offline`, `hide_updates`, `hide_machines` | `true` blendet nicht erreichbare Geräte, Updates oder Haushaltsgeräte aus |
| `show_people` | `true` zeigt, wer zu Hause ist |
| `people` | Nur diese Personen zeigen (leer: alle) |
| `calendars` | Kalender, deren Termine erscheinen |
| `calendar_view` | `list` (die nächsten fünf Termine, Standard), `full` (dieselben fünf mit Ort), `next` (nur der nächste Termin) oder `month` (ganzer Monat) |
| `lists` | Einkaufs- und Aufgabenlisten (`todo`-Entitäten) |
| `shopping_lists` | Listen, die als Einkaufsliste erscheinen sollen. Listen aus Bring und ähnlichen Diensten oder mit „Einkauf“ im Namen werden von selbst erkannt |
| `list_view` | `items` (mit Einträgen, Standard) oder `count` (nur die Anzahl) |
| `hide_media` | `true` blendet laufende Geräte in der Hausansicht aus |
| `doorbells` | Weitere Klingeln, die nicht von selbst erkannt werden (Liste von `event`- oder `binary_sensor`-Entitäten) |
| `door_openers` | Türöffner im Klingel-Fenster (Liste von Tasten, Skripten, Schlössern oder Schaltern) |
| `door_seconds` | Nach so vielen Sekunden geht ein Schalter wieder aus, Standard 5 |
| `door_direct` | `true`: beim ersten Tippen öffnen |
| `door_in_house` | `true`: Türöffner auch im Schnellzugriff der Hausansicht |
| `doorbell_camera` | Kamera für das Klingel-Fenster, falls sie nicht zum selben Gerät wie die Klingel gehört |
| `cars` | Weitere Autos, die nicht von selbst erkannt werden (Liste von Geräte-IDs, am einfachsten im Karteneditor wählen) |
| `hide_cars` | `true` blendet die Autos in der Hausansicht aus |
| `status` | Weitere Geräte für den Statusbereich (Liste) |

### Fitness

| Option | Bedeutung |
|---|---|
| `fitness` | Fitnesswerte (Liste). Dürfen in Home Assistant ausgeblendet sein. |
| `fitness_place`, `fitness_area` | Nur Hausansicht: `house` (Standard), `room` oder `both`, dazu der Raum |

Diese Werte sieht jeder, der das Dashboard öffnen kann.

### Hintergrund

| Option | Bedeutung |
|---|---|
| `background` | `default` (Standard), `image` (Bild), `gradient` (Farbverlauf), `aurora` (Polarlicht), `silk` (Seide), `rays` (Lichtstrahlen), `waves` (Wellenlinien), `points` (Lichtpunkte) oder `christmas` (Weihnachten) |
| `background_image` | Bild hochladen oder Adresse angeben, zum Beispiel `/local/bild.jpg` |
| `background_color_1` bis `background_color_3` | Zwei oder drei Farben für den Farbverlauf und alle bewegten Hintergründe außer `christmas` |
| `background_angle` | Richtung in Grad, bei `gradient` und `silk` |
| `background_speed` | Tempo in Prozent, 0 bis 300 |
| `background_strength` | Leuchtkraft von `aurora`, `silk`, `rays` und `waves` in Prozent, 20 bis 200 |
| `background_dim` | Abdunkeln in Prozent. Ohne Angabe wählt die Karte einen Wert, bei dem die Schrift lesbar bleibt. |

Bewegte Hintergründe brauchen mehr Leistung. Für ältere Wandtablets ist ein Bild oder Farbverlauf die bessere Wahl.

## So wird einsortiert

| Gerätetyp in Home Assistant | Kategorie |
|---|---|
| Licht | Lichter |
| Schalter, Steckdose, Ventilator, Luftbefeuchter, Taste, Skript | Steckdosen und Schalter |
| Rollladen, Jalousie | Rollläden |
| Garagentor, Hoftor | Tor |
| Heizung, Raumluft, Akkus | Klima |
| Fenster- und Türsensor | Fenster und Türen |
| Bewegung, Rauch, Wasser | Melder |
| Szene | Szenen |
| Auto (alle seine Werte) | Autos |
| Kamera | Kameras |
| Saugroboter, Mähroboter | Roboter |
| Waschmaschine, Trockner, Spülmaschine, Backofen | Haushaltsgeräte |
| Mediaplayer (Fernseher, Lautsprecher, Receiver) | Musik und TV |
| Türschloss | Schlösser |
| Alarmanlage | Alarmanlage |
| Ventil, Sirene | Weitere Geräte |
| Timer, Auswahlliste, Zahlenwert, Uhrzeit | Timer und Einstellungen |

Ein Tor erkennt die Karte am Gerätetyp oder daran, dass der Name auf „tor“ oder „gate“ endet. Ausgeblendete Geräte sowie Einstellungs- und Diagnosewerte erscheinen nicht.

## Daten

Die Karte spricht nur mit deinem Home Assistant. Einzige Ausnahme: Gibst du als Hintergrund die Internetadresse eines Bildes an, lädt dein Browser es von dort. Die Anordnung und die letzten Lichtzustände werden in Home Assistant und in deinem Browser gespeichert.

## Über das Projekt

Das ist ein Hobbyprojekt, das in meinem eigenen Zuhause entstanden ist. **Der Code und diese Beschreibung wurden mit KI geschrieben** (Claude von Anthropic). Ich entscheide, was hineinkommt, und benutze die Karte selbst zu Hause.

Getestet ist sie bisher nur in meinem eigenen Home Assistant (Version 2026.12), bei dir kann sie sich also anders verhalten. Eine Garantie gibt es nicht.

Fehler gefunden oder eine Idee? [Schreib ein Issue](https://github.com/jan2web/Nordlicht/issues). Entferne vorher bitte private Angaben wie Namen und Adressen aus Texten und Screenshots. Ich kümmere mich in meiner Freizeit darum, eine Antwort kann also etwas dauern.

## Lizenz

[MIT](https://github.com/jan2web/Nordlicht/blob/main/LICENSE): Du darfst die Karte frei nutzen, ändern und weitergeben.
