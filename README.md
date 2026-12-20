# Raum-Dashboard

Eine Karte für Home Assistant, die das Dashboard für einen Raum oder das ganze Haus selbst zusammenstellt. Du wählst nur den Raum aus. Neue Geräte erscheinen von allein in der passenden Kategorie, sobald sie dem Raum zugewiesen sind.

> [!IMPORTANT]
> **Privates Projekt, mit KI erstellt.** Ich habe diese Karte für mein eigenes Zuhause gemacht. Der Code und diese Beschreibung wurden mit Claude, einer KI von Anthropic, geschrieben. Öffentlich ist das Repository vor allem, weil HACS nur öffentliche Repositorys laden kann.
>
> - Getestet ist die Karte nur in meinem eigenen Home Assistant. Bei dir kann sie sich anders verhalten.
> - Es gibt keine Garantie und keinen Support. Änderungen können jederzeit und ohne Ankündigung kommen.
> - Die Karte schaltet echte Geräte, auch Rollläden, Heizungen und Tore. Prüfe nach dem Einrichten, ob alles richtig einsortiert ist. Du benutzt sie auf eigene Gefahr.

*English: This is a private hobby project, written with AI (Claude by Anthropic) for my own home. It is provided as is, without warranty or support. The card's interface is in German only.*

## Was sie kann

- **Raumansicht:** Lichter, Schalter, Rollläden, Tore, Klima, Fenster und Melder eines Raums, automatisch sortiert.
- **Hausansicht:** alle Räume nach Etagen mit Temperatur, Lichtern, Rollläden und Fenstern. Dazu auf Wunsch PV-Anlage und Wetter. Ein Tipp auf einen Wert öffnet sein Diagramm.
- **Fitness:** eigener Bereich für Werte von Uhr oder Waage, auf der Hausübersicht oder in einem Raum.
- **Begrüßung:** Oben steht „Hallo“ mit dem Namen des angemeldeten Benutzers.
- **Weihnachtslook:** verschneite Winternacht als Hintergrund und Schnee auf Karten und Knöpfen.
- **Alle Lichter aus und wieder an:** Die Karte merkt sich, welche Lichter wie hell an waren, und stellt das beim nächsten Druck wieder her.
- **Lampen:** Einmal tippen schaltet aus oder mit der letzten Helligkeit wieder ein. Zweimal tippen stellt dimmbare Lampen auf 100 %. Wischen dimmt.
- **Frei anordnen:** Räume, Bereiche und Geräte verschiebst du direkt auf dem Dashboard.
- **Glasoptik:** Die Kacheln sind durchscheinend und zeichnen den Hintergrund weich.
- **Hintergrund:** eigenes Bild, eigener Farbverlauf oder ein bewegter Hintergrund.
- **Schutz vor Versehen:** Tore und Starttasten brauchen ein zweites Tippen. „Rollläden auf/zu“ bewegt keine erkannten Tore.

## Installieren

[![Dieses Repository in HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=jan2web&repository=raum-dashboard&category=plugin)

Der Button öffnet das Repository direkt in deinem Home Assistant. HACS muss dafür schon eingerichtet sein. Danach „Raum-Dashboard“ installieren und die Seite neu laden.

Oder von Hand:

1. Im Marketplace (HACS) auf „Über einen GitHub-Link hinzufügen“ gehen. In älteren Versionen heißt das ⋮ → „Benutzerdefinierte Repositories“, Typ „Dashboard“.
2. `https://github.com/jan2web/raum-dashboard` eintragen und hinzufügen.
3. „Raum-Dashboard“ suchen, installieren und die Seite neu laden.

Findet Home Assistant die Karte danach nicht, trage unter Einstellungen → Dashboards → ⋮ → Ressourcen `/hacsfiles/raum-dashboard/raum-dashboard.js` als JavaScript-Modul ein.

## Einrichten

Lege eine Ansicht vom Typ „Panel (einzelne Karte)“ an und füge die Karte „Raum-Dashboard“ hinzu. Alles Weitere stellst du im Karteneditor ein.

```yaml
type: custom:raum-dashboard-card
view: room        # oder house für das ganze Haus
area: wohnzimmer
```

| Option | Bedeutung |
|---|---|
| `view` | `room` für einen Raum, `house` für das ganze Haus |
| `area` | Der Raum, nur bei `room` |
| `title` | Eigener Titel |
| `hide_greeting` | `true` blendet die Begrüßung aus |
| `soft_look` | `true` macht Karten durchsichtiger und Farben blasser, dafür mit weniger Kontrast |

Eigene Symbole: Hast du einem Gerät in Home Assistant ein anderes Symbol gegeben, zeigt die Karte dieses, als Linie gezeichnet wie ihre übrigen Symbole.
| `hide` | Geräte, die nie erscheinen sollen (Liste) |
| `hide_areas` | Räume, die in der Hausansicht fehlen sollen (Liste). Ihre Geräte zählen in den Übersichten und bei „Alle Lichter aus“ weiter mit. |
| `fitness` | Fitnesswerte (Liste). Dürfen in Home Assistant ausgeblendet sein. |
| `fitness_place`, `fitness_area` | Nur Hausansicht: `house` (Standard), `room` oder `both`, dazu der Raum |
| `solar` | Sensoren für die Solarleistung (Liste) |
| `grid_import`, `grid_export` | Netzbezug und Einspeisung |
| `battery_soc`, `battery_charge`, `battery_discharge` | Ladestand, Laden und Entladen des Speichers |
| `outdoor_temperature`, `outdoor_humidity`, `wind`, `rain` | Wetterwerte. Ohne Angabe nimmt die Karte die Wettervorhersage aus Home Assistant, außer beim Regen. |
| `status` | Weitere Geräte für den Statusbereich (Liste) |

Die Optionen ab `solar` gelten nur für die Hausansicht.

## Hintergrund

Im Karteneditor unter „Hintergrund“ oder in YAML:

```yaml
background: gradient              # default, image, gradient, aurora oder points
background_color_1: "#1b3a6b"     # zwei oder drei Farben
background_color_2: "#5b2d6e"
background_angle: 145             # Richtung in Grad, bei gradient und silk
```

| Option | Bedeutung |
|---|---|
| `background` | `image` eigenes Bild, `gradient` Farbverlauf, `aurora` wehendes Polarlicht, `silk` fließende Seide, `rays` Lichtstrahlen, `waves` Wellenlinien und `points` Lichtpunkte, die beide Maus und Finger ausweichen, `christmas` Weihnachtslook mit Winternacht, Schneefall und Schnee auf Karten und Knöpfen |
| `background_image` | Bild hochladen oder Adresse angeben, zum Beispiel `/local/bild.jpg` |
| `background_color_1` bis `background_color_3` | Farben für den Farbverlauf und alle bewegten Hintergründe außer `christmas` |
| `background_speed` | Tempo der Bewegung in Prozent, 0 bis 300. Normal sind 100. |
| `background_strength` | Leuchtkraft von `aurora`, `silk`, `rays` und `waves` in Prozent, 20 bis 200 |
| `background_dim` | Abdunkeln in Prozent. Ohne Angabe wählt die Karte einen Wert, bei dem die Schrift lesbar bleibt. |

Bewegte Hintergründe brauchen zusammen mit der Glasoptik mehr Leistung. Für ältere Wandtablets ist ein Bild oder Farbverlauf die bessere Wahl. Wer im Gerät „Bewegung reduzieren“ eingestellt hat, sieht sie als Standbild.

## Anordnen

Oben auf dem Dashboard auf das Kreuz mit den Pfeilen tippen, Kacheln am Griff an die gewünschte Stelle ziehen und „Fertig“ tippen. Mit der Tastatur geht es am Griff mit den Pfeiltasten. „Zurücksetzen“ stellt für die geöffnete Ansicht die automatische Reihenfolge wieder her.

- Die Anordnung gilt für alle Benutzer und Geräte. Ändern können sie nur Administratoren. Ältere Versionen von Home Assistant können sie nur je Benutzer speichern.
- Andere geöffnete Geräte zeigen die neue Anordnung nach dem Neuladen.
- Räume bleiben in ihrem Stockwerk und Geräte in ihrer Kategorie. Die Zuordnung änderst du in Home Assistant.
- Neue Geräte und Räume kommen ans Ende.

## So wird einsortiert

| Gerätetyp in Home Assistant | Kategorie |
|---|---|
| Licht | Lichter |
| Schalter, Steckdose, Ventilator, Taste, Skript, Szene | Steckdosen und Schalter |
| Rollladen, Jalousie | Rollläden |
| Garagentor, Hoftor | Tor |
| Heizung, Raumluft, Akkus | Klima |
| Fenster- und Türsensor | Fenster und Türen |
| Bewegung, Rauch, Wasser | Melder |
| Mediaplayer, Schloss, Kamera, Saugroboter, Ventil | Weitere Geräte |

Ein Tor erkennt die Karte am Gerätetyp oder daran, dass der Name auf „tor“ endet. Ausgeblendete Geräte sowie Einstellungs- und Diagnosewerte erscheinen nicht.

## Daten

Gesundheitswerte im Fitness-Bereich sieht jeder, der das Dashboard öffnen kann.

Die Karte selbst schickt nichts ins Internet und spricht nur mit deinem Home Assistant. Ausnahme: Gibst du als Hintergrund die Internetadresse eines Bildes an, lädt der Browser es von dort. Die letzten Lichtzustände speichert sie bei deinem Home-Assistant-Benutzer und im Browser, die Anordnung in Home Assistant und im Browser.

Wenn du ein Problem meldest, entferne vorher private Angaben wie Raumnamen, Entitätsnamen und Adressen aus Texten und Screenshots.
