[Zurück zur Übersicht](../../README.de.md) · [Funktionen](funktionen.md) · [Einrichten und bedienen](einrichten.md) · **Alle Optionen** · [English](../../docs/en/options.md)

# Alle Optionen

Fast alles stellst du im Karteneditor unter „Personalisieren“ ein. Diese Seite hilft, wenn du lieber YAML schreibst oder genau wissen willst, was eine Einstellung tut. Alle Optionen sind freiwillig.

## Allgemein

| Option | Bedeutung |
|---|---|
| `view` | `room` für einen Raum, `house` für das ganze Haus |
| `area` | Der Raum, nur bei `room` |
| `title` | Eigener Titel |
| `hide` | Geräte, die nie erscheinen sollen (Liste) |
| `hide_areas` | Räume, die in der Hausansicht fehlen sollen (Liste). Ihre Geräte zählen in den Übersichten und bei „Alle Lichter aus“ weiter mit. |
| `hide_greeting` | `true` blendet die Begrüßung mit dem Benutzernamen aus |
| `soft_look` | `true` macht Karten durchsichtiger und Farben blasser, dafür mit weniger Kontrast |
| `always_ask` | Geräte, die immer ein zweites Tippen verlangen (Liste), zum Beispiel ein Tor, das als Schalter eingebunden ist |

## Lampen, Klima und Verlaufskurven

| Option | Bedeutung |
|---|---|
| `hide_light_color` | `true` blendet den Knopf für die Lampenfarbe aus |
| `hide_climate_mode` | `true` blendet den Knopf für den Klima-Modus aus |
| `hide_cover_position` | `true` schaltet das Wischen bei Rollläden aus |
| `hide_helpers` | `true` blendet Timer, Auswahllisten, Zahlenwerte und Uhrzeiten aus |
| `no_balance` | `true`: Blöcke im Raum bleiben in fester Reihenfolge, statt die Spalten gleichmäßig zu füllen |
| `charts` | Verlaufskurven in der Raumansicht: `air` (Temperatur und Luftwerte, Standard), `all` (alle Messwerte), `pick` (nur `charts_on`) oder `off` |
| `charts_hours` | Zeitraum der Kurven in Stunden: 6, 24 (Standard) oder 72 |
| `charts_on` | Diese Geräte immer mit Kurve zeigen (Liste). Sie bekommen in ihrem Raum eine eigene Kachel. |
| `charts_off` | Diese Geräte nie mit Kurve zeigen (Liste) |

## PV-Anlage und Wetter

| Option | Bedeutung |
|---|---|
| `solar` | Sensoren für die Solarleistung (Liste) |
| `grid_import`, `grid_export` | Netzbezug und Einspeisung |
| `battery_soc`, `battery_charge`, `battery_discharge` | Ladestand, Laden und Entladen des Speichers |
| `hide_energy` | `true` blendet die Energie von heute aus |
| `outdoor_temperature`, `outdoor_humidity`, `wind`, `rain` | Wetterwerte. Ohne Angabe nimmt die Karte die Wettervorhersage aus Home Assistant, außer beim Regen. |
| `weather` | Wetterdienst für Wetter und Vorhersage, falls du mehrere hast |
| `hide_forecast` | `true` blendet die Vorhersage aus |

## Schnellzugriff und Status

| Option | Bedeutung |
|---|---|
| `buttons` | Eigene Knöpfe im Schnellzugriff (Liste): Szenen, Skripte, Tasten, Lampen, Schalter, Ventilatoren, Timer, Auswahllisten und Zahlenwerte |
| `buttons_direct` | `true` startet auch Skripte und Tasten ohne Nachfrage. Szenen fragen nur, wenn Tore, Türen, Schlösser oder die Alarmanlage dazugehören. |
| `status` | Weitere Geräte für den Statusbereich (Liste) |
| `hide_offline`, `hide_updates`, `hide_machines` | `true` blendet nicht erreichbare Geräte, Updates oder Haushaltsgeräte aus |
| `offline_off` | Geräte, die nie als Ausfall gemeldet werden, etwa ein Drucker, der meistens aus ist (Liste von Geräte-IDs) |

## Kameras, Klingel und Türöffner

| Option | Bedeutung |
|---|---|
| `cameras` | Angepinnte Kameras (Liste, bis zu 4). Die kleinen Bilder erneuern sich etwa alle 30 Sekunden, solange sie zu sehen sind. |
| `hide_cameras` | `true` blendet die Kameras in der Hausansicht aus |
| `doorbells` | Weitere Klingeln, die nicht von selbst erkannt werden (Liste von `event`- oder `binary_sensor`-Entitäten) |
| `doorbell_camera` | Kamera für das Klingel-Fenster, falls sie nicht zum selben Gerät wie die Klingel gehört |
| `door_openers` | Türöffner im Klingel-Fenster (Liste von Tasten, Skripten, Schlössern oder Schaltern) |
| `door_seconds` | Nach so vielen Sekunden geht ein Schalter wieder aus, Standard 5 |
| `door_direct` | `true`: beim ersten Tippen öffnen |
| `door_in_house` | `true`: Türöffner auch im Schnellzugriff der Hausansicht |

## Personen, Termine und Listen

| Option | Bedeutung |
|---|---|
| `show_people` | `true` zeigt, wer zu Hause ist |
| `people` | Nur diese Personen zeigen (leer: alle) |
| `calendars` | Kalender, deren Termine erscheinen |
| `calendar_view` | `list` (die nächsten fünf Termine, Standard), `full` (dieselben fünf mit Ort), `next` (nur der nächste Termin) oder `month` (ganzer Monat) |
| `lists` | Einkaufs- und Aufgabenlisten (`todo`-Entitäten) |
| `shopping_lists` | Listen, die als Einkaufsliste erscheinen sollen. Listen aus Bring und ähnlichen Diensten oder mit „Einkauf“ im Namen werden von selbst erkannt. |
| `list_view` | `items` (mit Einträgen, Standard) oder `count` (nur die Anzahl) |

## Autos, Musik und TV

| Option | Bedeutung |
|---|---|
| `cars` | Weitere Autos, die nicht von selbst erkannt werden (Liste von Geräte-IDs, am einfachsten im Karteneditor wählen) |
| `hide_cars` | `true` blendet die Autos in der Hausansicht aus |
| `hide_media` | `true` blendet laufende Geräte in der Hausansicht aus |

## Warnungen und Pop-ups

| Option | Bedeutung |
|---|---|
| `warn_off` | Melder oder Alarmanlagen, die kein Warnfenster auslösen sollen |
| `warn_more` | Weitere Melder mit Warnfenster (`binary_sensor`-Entitäten) |
| `hide_warnings` | `true` schaltet das Warnfenster ganz ab |
| `no_popup_done` | `true`: kein Pop-up, wenn ein Haushaltsgerät fertig ist |
| `no_popup_timer` | `true` schaltet das Pop-up für abgelaufene Timer aus |
| `no_popup_offline` | `true`: kein Pop-up bei nicht erreichbaren Geräten |
| `popup_updates` | `true`: Pop-up bei neuen Updates (sonst aus) |
| `no_swipe_close` | `true`: Fenster schließen nicht durch Runterwischen |

## Töne

| Option | Bedeutung |
|---|---|
| `sound_bell`, `sound_warn`, `sound_done`, `sound_notice` | Ton für Klingel, Warnungen, fertige Haushaltsgeräte und andere Hinweise: `off` (Standard), `ding`, `gong`, `melody`, `soft` oder `alarm`, für die Klingel auch `own` |
| `sound_bell_file` | Eigener Ton, wenn `sound_bell` auf `own` steht |
| `sound_bell_volume` | Lautstärke der Klingel in Prozent, ohne Angabe wie `sound_volume` |
| `sound_warn_volume` | Lautstärke der Warnungen in Prozent, Standard 100 |
| `sound_volume` | Lautstärke der anderen Töne in Prozent, Standard 70 |
| `sound_quiet` | `true`: nachts nur bei Warnungen Töne |

## Uhr auf Dashboard-Geräten

| Option | Bedeutung |
|---|---|
| `idle_after` | Minuten ohne Berührung, bis auf Dashboard-Geräten die Uhr erscheint: `"1"`, `"2"`, `"5"` (Standard), `"10"`, `"30"` oder `"0"` für nie |
| `idle_temperature`, `idle_humidity` | Sensoren für Temperatur und Luftfeuchtigkeit auf der Uhr |
| `night_mode` | Uhr nachts: `off` (Standard), `dim` (dunkler) oder `red` (rot und dunkel) |
| `night_from`, `night_to` | Nachtzeit, Standard `"22:00"` bis `"06:30"` |
| `night_switch` | Freiwillig: ein Schalter oder Helfer, der die Nacht steuert, statt der Uhrzeiten |

## Fitness

| Option | Bedeutung |
|---|---|
| `fitness` | Fitnesswerte (Liste). Dürfen in Home Assistant ausgeblendet sein. |
| `fitness_place`, `fitness_area` | Nur Hausansicht: `house` (Standard), `room` oder `both`, dazu der Raum |

Diese Werte sieht jeder, der das Dashboard öffnen kann.

## Hintergrund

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
