[Zurück zur Übersicht](../../README.de.md) · [Funktionen](funktionen.md) · **Einrichten und bedienen** · [Alle Optionen](optionen.md) · [English](../../docs/en/setup.md)

# Einrichten und bedienen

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
| Ein Fenster schließen | Auf das Kreuz tippen oder das Fenster am Handy und Tablet nach unten wischen |
| Bestimmen, was dieses Gerät beim Öffnen zeigt | Auf das Verschieben-Symbol tippen (ohne Administratorrechte auf das Regler-Symbol), dann auf „Start“: Letzter Ort, Hausansicht oder ein fester Raum |
| Ein Livebild sehen | Auf das Kamerabild tippen |
| Details oder ein Diagramm sehen | Sensor oder Wert antippen, Lampe oder Schalter gedrückt halten |

## Reihenfolge ändern

1. Tippe oben auf das Kreuz mit den Pfeilen.
2. Ziehe die Kacheln am Griff an ihren Platz. Mit der Tastatur geht es am Griff mit den Pfeiltasten.
3. Tippe auf „Fertig“. „Zurücksetzen“ stellt die automatische Reihenfolge wieder her.

Auf breiten Bildschirmen verteilt die Karte die Blöcke eines Raums so auf die Spalten, dass möglichst wenig Lücken bleiben. Gefällt dir das nicht, ziehe einen Block am Griff in eine andere Spalte. Die Karte merkt sich deine Aufteilung für jede Spaltenzahl, also zum Beispiel getrennt für Monitor und Tablet.

Die Reihenfolge gilt für alle Benutzer, ändern können sie nur Administratoren. Ältere Versionen von Home Assistant können sie nur je Benutzer speichern. Räume bleiben in ihrem Stockwerk und Geräte in ihrer Kategorie. Andere geöffnete Geräte zeigen die neue Reihenfolge nach dem Neuladen.

## Bestimmen, was wann zu sehen ist

1. Tippe in der Hausansicht oben auf das Kreuz mit den Pfeilen.
2. Tippe auf einen Bereich, eine Kachel oder einen Raum.
3. Wähle „Immer zeigen“ oder „Nie zeigen“. Wo es sinnvoll ist, gibt es auch „Nur wenn es wichtig ist“, zum Beispiel wenn ein Licht an ist.
4. Tippe auf „Fertig“.

Das gilt für alle Geräte im Haus. Beim Anordnen bleibt Ausgeblendetes blass sichtbar, damit du es wiederfindest. Warnungen erscheinen trotzdem.

## Töne auf Lautsprechern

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

## Etwas fehlt oder klappt nicht?

| Problem | Lösung |
|---|---|
| Ein Gerät erscheint nicht | Prüfe, ob es einen Bereich hat und in Home Assistant nicht ausgeblendet ist. Einstellungs- und Diagnosewerte fehlen mit Absicht. |
| Ein Gerät ist falsch einsortiert | Die Kategorie richtet sich nach dem [Gerätetyp](optionen.md#so-wird-einsortiert). |
| Ein Gerät soll nicht erscheinen | Trage es im Karteneditor unter „Diese Geräte nie anzeigen“ ein |
| Der Knopf zum Anordnen fehlt | Ihn sehen nur Administratoren |
| Ein Update ist nicht zu sehen | Mit Strg + F5 neu laden, am Handy die App ganz schließen und neu öffnen |
| Auf einem alten Tablet ruckelt es | Wähle ein Bild oder einen Farbverlauf statt eines bewegten Hintergrunds |
