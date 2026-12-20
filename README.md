# Raum-Dashboard

Eine Karte für Home Assistant, die das Dashboard für einen Raum oder das ganze Haus selbst baut. Du wählst nur den Raum. Neue Geräte erscheinen von allein in der passenden Kategorie, sobald sie dem Raum zugewiesen sind.

## Installieren

1. In HACS oben rechts auf ⋮ → „Benutzerdefinierte Repositories“.
2. Adresse dieses Repositorys eintragen, Typ „Dashboard“, hinzufügen.
3. „Raum-Dashboard“ suchen, herunterladen und die Seite neu laden.
4. Findet Home Assistant die Karte nicht, unter Einstellungen → Dashboards → ⋮ → Ressourcen `/hacsfiles/raum-dashboard/raum-dashboard.js` als JavaScript-Modul eintragen.

## Benutzen

Ansicht vom Typ „Panel (einzelne Karte)“ anlegen und die Karte „Raum-Dashboard“ hinzufügen. Alles Weitere stellst du im Karteneditor ein.

```yaml
type: custom:raum-dashboard-card
view: room      # oder house für das ganze Haus
area: wohnzimmer
```

Für die Hausansicht lassen sich außerdem Sensoren wählen: `solar` (Liste), `grid_import`, `grid_export`, `battery_soc`, `battery_charge`, `battery_discharge`, `outdoor_temperature`, `outdoor_humidity`, `wind`, `rain` und `status` (Liste). `hide` blendet einzelne Geräte aus, `hide_areas` ganze Räume in der Hausansicht. Geräte ausgeblendeter Räume zählen in den Übersichten und bei „Alle Lichter aus“ weiter mit.

## Kategorien

| Gerätetyp | Kategorie |
|---|---|
| Licht | Lichter |
| Schalter, Steckdose, Ventilator, Taste, Skript, Szene | Steckdosen und Schalter |
| Rollladen, Jalousie | Rollläden |
| Garagentor, Hoftor | Tor |
| Heizung, Raumluft, Akkus | Klima |
| Fenster- und Türsensor | Fenster und Türen |
| Bewegung, Rauch, Wasser | Melder |
| Mediaplayer, Schloss, Kamera, Saugroboter | Weitere Geräte |

Ausgeblendete Geräte sowie Einstellungs- und Diagnosewerte erscheinen nicht. Tore und Starttasten brauchen ein zweites Tippen.

Dimmbare Lampen gehen mit ihrer letzten Helligkeit wieder an. Das gilt beim Einschalten über diese Karte.

„Alle Lichter aus“ merkt sich, welche Lichter wie hell an waren. Sind alle aus, wird daraus „Lichter wieder an“. Im Raum zählt das letzte Ausschalten, auch am Wandtaster. Im ganzen Haus zählt der letzte Druck auf „Alle Lichter aus“, und das Einschalten braucht ein zweites Tippen. Gemerkt wird pro Home-Assistant-Benutzer.
