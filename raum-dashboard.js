/* Nordlicht für Home Assistant – Version 1.2.0-beta.16
 * Eine Karte, zwei Ansichten: ein Raum oder das ganze Haus.
 * Geräte werden nie fest eingetragen. Die Karte liest die Bereiche live aus
 * hass.entities / hass.devices / hass.areas und sortiert nach Gerätetyp.
 */
(() => {
  "use strict";

  // ---------------------------------------------------------------- Sprache
  // Deutsch steht direkt im Code und ist zugleich der Schlüssel. Wessen Home Assistant auf
  // Deutsch steht, sieht Deutsch, alle anderen Englisch. Weitere Sprachen: hier ergänzen.
  // Zwei Texte in einer Liste sind Einzahl und Mehrzahl. Was hinter | steht, unterscheidet nur gleiche Texte.
  const TEXT = {
    en: {
      "Am Griff ziehen, um etwas zu verschieben. Antippen, um festzulegen, wann es zu sehen ist.": "Drag the handles to move things. Tap something to choose when it is shown.",
      "Start auf diesem Gerät": "Start on this device",
      "Start": "Start",
      "Was beim Öffnen zuerst erscheint. Gilt nur für dieses Gerät.": "What appears first when you open it. Applies to this device only.",
      "Letzter Ort": "Last place",
      "Der Raum, in dem du zuletzt warst": "The room you were in last",
      "Hausansicht": "House view",
      "Fester Raum": "A fixed room",
      "Letzten Ort merken": "Remember the last place",
      "Eine Stunde": "One hour",
      "Einen Tag": "One day",
      "Immer": "Always",
      "Welcher Raum?": "Which room?",
      "Bereich": "Section",
      "Wann soll das in der Hausansicht zu sehen sein? Gilt für alle.": "When should this be shown in the house view? Applies to everyone.",
      "Immer zeigen": "Always show",
      "Nur wenn es wichtig ist": "Only when it matters",
      "Nie zeigen": "Never show",
      "Beim Anordnen bleibt alles blass sichtbar, damit du es wiederfindest. Warnungen erscheinen trotzdem.": "While arranging, everything stays faintly visible so you can find it again. Alerts still appear.",
      "Die Einstellung konnte nicht gespeichert werden.": "The setting could not be saved.",
      "Die Sonne liefert gerade Strom": "The sun is producing power",
      "Es hat heute geregnet": "It has rained today",
      "Es ist offen": "It is open",
      "Ein Fenster ist offen": "A window is open",
      "Ein Licht ist an": "A light is on",
      "Ein Rollladen ist offen": "A shutter is open",
      "Ein Schalter ist an": "A switch is on",
      "Ein Raum sollte gelüftet werden": "A room needs fresh air",
      "Eine Batterie hat höchstens 20 %": "A battery is at 20% or less",
      "Ein Roboter fährt oder braucht Hilfe": "A robot is running or needs help",
      "Etwas läuft gerade": "Something is playing",
      "Ein Schloss ist nicht verriegelt": "A lock is not locked",
      "Die Anlage ist scharf oder meldet Alarm": "The system is armed or triggered",
      "Heute oder morgen steht ein Termin an": "There is an event today or tomorrow",
      "Es steht etwas auf der Liste": "There is something on the list",
      "Fenster nicht durch Runterwischen schließen": "Don't close windows by swiping down",
      "Blöcke im Raum nicht gleichmäßig verteilen": "Do not balance the blocks in a room",
      "Sonst füllt die Karte die Spalten so, dass möglichst wenig Lücken bleiben. Schalte das hier ein, wenn du eine feste Reihenfolge willst.": "Otherwise the card fills the columns so that few gaps remain. Turn this on if you want a fixed order.",
      "Timer und Einstellungen": "Timers and settings",
      "Geräte in den Räumen": "Devices in the rooms",
      "Timer": "Timers",
      "{0} ist abgelaufen": "{0} has finished",
      "Ziel {0}": "Target {0}",
      "Schwenken": "Oscillate",
      "Vorwärts": "Forward",
      "Rückwärts": "Reverse",
      "Aktuell": "Current",
      "weniger": "less",
      "mehr": "more",
      "bis": "to",
      "Eigener Wert": "Own value",
      "Das ist keine Zahl.": "That is not a number.",
      "Vorhersage": "Forecast",
      "Die nächsten Stunden": "The next hours",
      "Die nächsten Tage": "The next days",
      "Gerade gibt es keine Vorhersage.": "There is no forecast right now.",
      "Energie heute": "Energy today",
      "Speicher geladen": "Battery charged",
      "Speicher entladen": "Battery discharged",
      "Selbst versorgt": "Self-sufficient",
      "Seit Mitternacht, alle fünf Minuten erneuert.": "Since midnight, refreshed every five minutes.",
      "Rollläden nicht durch Wischen einstellen": "Do not set blinds by swiping",
      "Timer, Auswahllisten und Zahlenwerte nicht zeigen": "Hide timers, option lists and number values",
      "Wetterdienst": "Weather service",
      "Vorhersage nicht zeigen": "Hide the forecast",
      "Energie von heute nicht zeigen": "Hide today's energy",
      "Kein Pop-up, wenn ein Timer abgelaufen ist": "No pop-up when a timer has finished",
      "Laufende Timer erscheinen sonst auch in der Hausansicht.": "Otherwise running timers also appear in the house view.",
      "Die Werte kommen aus dem Energie-Dashboard von Home Assistant. Ist keins eingerichtet, rechnet die Karte mit den Sensoren von hier.": "The values come from the Home Assistant energy dashboard. If none is set up, the card calculates with the sensors from here.",
      "Ohne Auswahl gilt der erste gefundene Wetterdienst.": "Without a choice, the first weather service found applies.",
      "Details zu {0}": "Details for {0}",
      "Details, z. B. 2 Packungen": "Details, e.g. 2 packs",
      "Speichern": "Save",
      "Dieser Eintrag steht nicht mehr auf der Liste.": "This item is no longer on the list.",
      "Favoriten": "Favourites",
      "Aus Favoriten entfernen": "Remove from favourites",
      "Als Favorit merken": "Save as favourite",
      "Welchen Favoriten ersetzen? Tippe ihn an.": "Which favourite should be replaced? Tap it.",
      "Abbrechen": "Cancel",
      "Farbkreis": "Colour wheel",
      "Eigener Weißton": "Own white tone",
      "Farbwert, z. B. #FF8800": "Colour value, e.g. #FF8800",
      "Diesen Farbwert kenne ich nicht. Beispiel: #FF8800": "I don't know this colour value. Example: #FF8800",
      "Die Farbe konnte nicht gespeichert werden.": "The colour could not be saved.",
      "Aktiv": "Active",
      "Töne sind noch aus": "Sounds are still off",
      "Einmal irgendwo antippen, dann kann dieses Gerät Töne abspielen.": "Tap anywhere once, then this device can play sounds.",
      "Keine Verbindung, Werte veraltet": "No connection, values outdated",
      "Farbe und Weißton ändern": "Change colour and white tone",
      "Weißton": "White tone",
      "Farbe": "Colour",
      "Kerze": "Candle",
      "Warm": "Warm",
      "Neutral": "Neutral",
      "Tageslicht": "Daylight",
      "Kalt": "Cold",
      "Rot": "Red",
      "Orange": "Orange",
      "Gelb": "Yellow",
      "Grün": "Green",
      "Türkis": "Turquoise",
      "Blau": "Blue",
      "Lila": "Purple",
      "Pink": "Pink",
      "Modus": "Mode",
      "Modus ändern": "Change mode",
      "Voreinstellung": "Preset",
      "Lüfterstufe": "Fan speed",
      "Heizen": "Heat",
      "Kühlen": "Cool",
      "Heizen/Kühlen": "Heat/cool",
      "Automatik": "Auto",
      "Entfeuchten": "Dry",
      "Nur Lüften": "Fan only",
      "Knopf für Lampenfarbe ausblenden": "Hide the lamp colour button",
      "Knopf für den Klima-Modus ausblenden": "Hide the climate mode button",
      "Verlaufskurven (nur Raumansicht)": "History curves (room view only)",
      "Kurven zeigen für": "Show curves for",
      "Temperatur und Luftwerte": "Temperature and air values",
      "Alle Messwerte": "All readings",
      "Nur ausgewählte Geräte": "Selected devices only",
      "Zeitraum": "Period",
      "{0} Stunden": "{0} hours",
      "Diese immer mit Kurve zeigen": "Always show these with a curve",
      "Diese nie mit Kurve zeigen": "Never show these with a curve",
      "Sie bekommen in ihrem Raum eine eigene Kachel, egal was oben eingestellt ist, außer bei „Aus“.": "They get their own tile in their room, whatever is set above, except with “Off”.",
      "Lautstärke der Klingel": "Doorbell volume",
      "Lautstärke der Warnungen": "Alert volume",
      "Lautstärke der anderen Töne": "Volume of the other sounds",
      "Warnton testen": "Test alert sound",
      "Ohne Auswahl so laut wie die anderen Töne.": "Without a choice, as loud as the other sounds.",
      "Ohne Auswahl 100 %.": "Without a choice, 100%.",
      "Ohne Auswahl 70 %. Stelle das Gerät selbst auf volle Lautstärke, dann bestimmen diese Regler, wie laut die Töne sind.": "Without a choice, 70%. Set the device itself to full volume, then these sliders decide how loud the sounds are.",
      "Vor dem Schalten immer nachfragen": "Always ask before switching",
      "Für Geräte, die niemand aus Versehen auslösen soll, zum Beispiel ein Tor, das als Schalter eingebunden ist. „Alle Rollläden“ lässt sie aus.": "For devices nobody should trigger by accident, for example a gate set up as a switch. “All shutters” leaves them out.",
      "Töne": "Sounds",
      "Klingel": "Doorbell",
      "Eigener Ton für die Klingel": "Own sound for the doorbell",
      "Warnungen (Rauch, Wasser …)": "Alerts (smoke, water …)",
      "Haushaltsgerät fertig": "Appliance done",
      "Andere Hinweise": "Other notices",
      "Nachts nur bei Warnungen": "At night only for alerts",
      "Kein Ton": "No sound",
      "Ding-Dong": "Ding-dong",
      "Gong": "Gong",
      "Melodie": "Melody",
      "Sanft": "Soft",
      "Alarmton": "Alarm tone",
      "Eigener Ton": "Own sound",
      "Töne spielen nur Dashboard-Geräte ab. Browser erlauben Töne erst, nachdem die Seite einmal angetippt wurde.": "Only dashboard devices play sounds. Browsers allow sounds only after the page has been tapped once.",
      "Nur für „Eigener Ton“.": "Only for “Own sound”.",
      "Die Nachtzeit stellst du unter „Ruhebildschirm“ ein.": "You set the night hours under “Idle screen”.",
      "Türöffner": "Door opener",
      "Schalter nach so vielen Sekunden ausschalten": "Turn switches off after this many seconds",
      "Ohne Nachfrage öffnen": "Open without asking",
      "Türöffner auch in der Hausansicht zeigen": "Also show door opener in the house view",
      "Erscheint als Knopf im Klingel-Fenster. Am besten ist eine Taste oder ein Skript. Einen Schalter schaltet die Karte nach kurzer Zeit wieder aus.": "Appears as a button in the doorbell window. A button or script works best. The card turns a switch off again after a short time.",
      "Tür öffnen": "Open door",
      "Wird geöffnet …": "Opening …",
      "Geöffnet": "Opened",
      "Hat nicht geklappt": "That didn't work",
      "Temperatur auf der Uhr": "Temperature on the clock",
      "Luftfeuchtigkeit auf der Uhr": "Humidity on the clock",
      "Ohne Auswahl gilt die Außentemperatur der Karte, sonst der Wetterdienst.": "Without a choice, the card's outdoor temperature applies, otherwise the weather service.",
      "Nachts": "At night",
      "Wie am Tag": "Same as by day",
      "Dunkler": "Dimmer",
      "Rot und dunkel": "Red and dim",
      "Nacht beginnt um": "Night starts at",
      "Nacht endet um": "Night ends at",
      "Nacht über einen Schalter steuern": "Control night with a switch",
      "Freiwillig, zum Beispiel ein Helfer. Ist er gewählt, gelten die Uhrzeiten nicht.": "Optional, for example a helper. If chosen, the times do not apply.",
      "Lichter": "Lights",
      "Steckdosen und Schalter": "Outlets and switches",
      "Rollläden": "Blinds",
      "Tor": "Gate",
      "Klima": "Climate",
      "Fenster und Türen": "Windows and doors",
      "Melder": "Detectors",
      "Weitere Geräte": "More devices",
      "Kameras": "Cameras",
      "Roboter": "Robots",
      "Achtung: {0}": "Warning: {0}",
      "Achtung, {0} Warnungen": "Warning: {0} alerts",
      "Rauch erkannt": "Smoke detected",
      "Gas erkannt": "Gas detected",
      "Kohlenmonoxid erkannt": "Carbon monoxide detected",
      "Wasser erkannt": "Water detected",
      "Alarm ausgelöst": "Alarm triggered",
      "Bring dich und andere zuerst in Sicherheit.": "Get yourself and others to safety first.",
      "Verstanden": "Got it",
      "Warnung": "Alert",
      "seit {0}": "since {0}",
      "Personen": "People",
      "Unbekannt": "Unknown",
      "Termine und Listen": "Events and lists",
      "Termine": "Events",
      "Heute": "Today",
      "Morgen": "Tomorrow",
      "ganztägig": "all day",
      "läuft bis {0}": "until {0}",
      "Keine Termine in den nächsten 14 Tagen.": "No events in the next 14 days.",
      "Lädt …": "Loading …",
      "Die Termine sind gerade nicht erreichbar.": "The events can't be reached right now.",
      "Die Liste ist gerade nicht erreichbar.": "The list can't be reached right now.",
      "Alles erledigt": "All done",
      "+ {0} mehr": "+ {0} more",
      "Hinzufügen": "Add",
      "Was fehlt?": "What's missing?",
      "Neuer Eintrag": "New entry",
      "Details (freiwillig)": "Details (optional)",
      "Diese als Einkaufslisten anzeigen": "Show these as shopping lists",
      "Zuletzt erledigt": "Recently done",
      "Noch offen": "Still open",
      "{0} abhaken": "Tick off {0}",
      "{0} wieder auf die Liste": "Put {0} back on the list",
      "{0} öffnen (Liste)": "Open {0}",
      "Warnungen": "Alerts",
      "Kein Warnfenster zeigen": "Don't show the alert window",
      "Für diese Melder kein Warnfenster": "No alert window for these detectors",
      "Weitere Melder mit Warnfenster": "More detectors with an alert window",
      "Rauch, Gas, Kohlenmonoxid und Wasser lösen von selbst ein Warnfenster aus.": "Smoke, gas, carbon monoxide and water trigger an alert window by themselves.",
      "Regenmelder von Wetterstationen sind schon ausgenommen. Hier kannst du sie trotzdem hinzufügen.": "Rain sensors of weather stations are already left out. You can still add them here.",
      "Personen (nur Hausansicht)": "People (house view only)",
      "Zeigen, wer zu Hause ist": "Show who is at home",
      "Nur diese Personen": "Only these people",
      "Leer lassen, um alle zu zeigen.": "Leave empty to show everyone.",
      "Termine und Listen (nur Hausansicht)": "Events and lists (house view only)",
      "Kalender": "Calendars",
      "Einkaufs- und Aufgabenlisten": "Shopping and to-do lists",
      "Zum Beispiel Listen aus Bring.": "For example lists from Bring.",
      "Musik und TV": "Music and TV",
      "Schlösser": "Locks",
      "Schloss": "Lock",
      "Alarmanlage": "Alarm system",
      "{0} spielt": "{0} playing",
      "{0} spielen": "{0} playing",
      "Nichts läuft": "Nothing playing",
      "Spielt": "Playing",
      "Lautstärke": "Volume",
      "Stumm": "Muted",
      "Quelle": "Source",
      "ausschalten": "turn off",
      "einschalten": "turn on",
      "nächster Titel": "next track",
      "voriger Titel": "previous track",
      "abspielen": "play",
      "lauter": "louder",
      "leiser": "quieter",
      "Klemmt": "Jammed",
      "Alle verriegelt": "All locked",
      "{0} nicht verriegelt": "{0} unlocked",
      "{0} klemmt": "{0} jammed",
      "Wird verriegelt …": "Locking …",
      "Wird entriegelt …": "Unlocking …",
      "Unscharf": "Disarmed",
      "Scharf": "Armed",
      "Scharf: zu Hause": "Armed: home",
      "Scharf: abwesend": "Armed: away",
      "Scharf: Nacht": "Armed: night",
      "Scharf: Urlaub": "Armed: vacation",
      "Wird scharf …": "Arming …",
      "Wird unscharf …": "Disarming …",
      "Gleich Alarm: jetzt entschärfen": "Alarm soon: disarm now",
      "Alarm!": "Alarm!",
      "Abwesend": "Away",
      "Nacht": "Night",
      "Urlaub": "Vacation",
      "Entschärfen": "Disarm",
      "Nächster Termin": "Next event",
      "Kein Termin": "No event",
      "voriger Monat": "previous month",
      "nächster Monat": "next month",
      "Keine Termine an diesem Tag.": "No events on this day.",
      "Kalender anzeigen als": "Show calendars as",
      "Die nächsten fünf Termine": "The next five events",
      "Die nächsten fünf Termine mit Ort": "The next five events with location",
      "Nur der nächste Termin (kompakt)": "Only the next event (compact)",
      "Ganzer Monat": "Whole month",
      "Listen anzeigen als": "Show lists as",
      "Mit Einträgen": "With items",
      "Nur die Anzahl (kompakt)": "Only the count (compact)",
      "Musik und Fernseher (nur Hausansicht)": "Music and TV (house view only)",
      "Laufende Geräte nicht in der Hausansicht zeigen": "Don't show playing devices in the house view",
      "Ruhebildschirm": "Idle screen",
      "Nie": "Never",
      "nach {0} min": "after {0} min",
      "Uhr und Wetter anzeigen, wenn niemand tippt": "Show clock and weather when nobody taps",
      "Nach {0} min ohne Berührung erscheint eine Uhr mit Wetter.": "After {0} min without a touch, a clock with the weather appears.",
      "Erscheint nur auf Dashboard-Geräten. Ein Tippen bringt das Dashboard zurück. Klingel und Warnungen gehen immer vor.": "Only appears on dashboard devices. A tap brings the dashboard back. Doorbell and alerts always come first.",
      "Haushaltsgeräte": "Appliances",
      "Läuft": "Running",
      "noch {0}": "{0} left",
      "{0} ist fertig": "{0} is done",
      "Hinweise": "Notices",
      "Hinweise und Pop-ups": "Notices and pop-ups",
      "1 Gerät": "1 device",
      "{0} Geräte": "{0} devices",
      "1 verfügbar": "1 available",
      "{0} verfügbar": "{0} available",
      "Updates": "Updates",
      "Nicht erreichbare Geräte": "Unavailable devices",
      "Update verfügbar": "Update available",
      "{0} Updates verfügbar": "{0} updates available",
      "1 Gerät ist nicht erreichbar": "1 device is unavailable",
      "{0} Geräte sind nicht erreichbar": "{0} devices are unavailable",
      "und {0} weitere": "and {0} more",
      "Ansehen": "View",
      "Seit mindestens 15 Minuten ohne Verbindung.": "Without a connection for at least 15 minutes.",
      "Alle Geräte sind erreichbar.": "All devices are available.",
      "Alles ist aktuell.": "Everything is up to date.",
      "Dashboard-Gerät": "Dashboard device",
      "Dashboard-Gerät an: Klingel und Hinweise öffnen sich hier von selbst als Pop-up.": "Dashboard device on: doorbell and notices open here as pop-ups by themselves.",
      "Dashboard-Gerät aus: Hier erscheinen keine Pop-ups für Klingel und Hinweise. Gedacht zum Beispiel für ein Tablet an der Wand.": "Dashboard device off: no pop-ups for doorbell and notices here. Meant for a wall tablet, for example.",
      "Pop-up testen": "Test pop-up",
      "Die Waschmaschine": "The washing machine",
      "Pop-ups erscheinen nur auf Dashboard-Geräten": "Pop-ups only appear on dashboard devices",
      "Nicht erreichbare Geräte nicht zeigen": "Don't show unavailable devices",
      "Diese Geräte nie als Ausfall melden": "Never report these devices as unavailable",
      "Updates nicht zeigen": "Don't show updates",
      "Restzeit von Haushaltsgeräten nicht zeigen": "Don't show remaining time of appliances",
      "Kein Pop-up, wenn ein Haushaltsgerät fertig ist": "No pop-up when an appliance is done",
      "Kein Pop-up bei nicht erreichbaren Geräten": "No pop-up for unavailable devices",
      "Pop-up bei neuen Updates": "Pop-up for new updates",
      "Pop-ups erscheinen nur auf Geräten, die du neben „Effekte“ als Dashboard-Gerät einschaltest.": "Pop-ups only appear on devices you turn on as a dashboard device, next to \"Effects\".",
      "Zum Beispiel ein Drucker, der meistens aus ist.": "For example a printer that is usually off.",
      "Klingeln erkennt die Karte meist von selbst. Das Fenster erscheint auf Geräten, die du neben „Effekte“ als Dashboard-Gerät einschaltest.": "The card usually finds doorbells by itself. The window appears on devices you turn on as a dashboard device, next to \"Effects\".",
      "Es klingelt": "Someone's at the door",
      "Klingel testen": "Test doorbell",
      "Kamera öffnen": "Open camera",
      "Nur ein Test": "Just a test",
      "Einstellungen für dieses Gerät": "Settings for this device",
      "Türklingel": "Doorbell",
      "Weitere Klingeln": "More doorbells",
      "Kamera zur Klingel": "Doorbell camera",
      "Nur nötig, wenn die Kamera nicht zum selben Gerät wie die Klingel gehört.": "Only needed if the camera is not part of the same device as the doorbell.",
      "Autos": "Cars",
      "Auto": "Car",
      "{0} Reichweite": "{0} range",
      "Tank {0}": "Fuel {0}",
      "Tank": "Fuel",
      "Lädt": "Charging",
      "Lädt, noch {0}": "Charging, {0} left",
      "Angesteckt": "Plugged in",
      "Verriegelt": "Locked",
      "Nicht verriegelt": "Unlocked",
      "Verriegeln": "Lock",
      "Entriegeln": "Unlock",
      "Moment …": "One moment …",
      "Klima an": "Climate on",
      "Klima aus": "Climate off",
      "Zu Hause": "At home",
      "Unterwegs": "Away",
      "Türen und Klappen": "Doors and lids",
      "Steuern": "Controls",
      "Werte": "Values",
      "Autos (nur Hausansicht)": "Cars (house view only)",
      "Weitere Autos": "More cars",
      "Autos nicht in der Hausansicht zeigen": "Don't show cars in the house view",
      "Gängige Auto-Integrationen erkennt die Karte von selbst. Fehlt dein Auto, wähle hier sein Gerät.": "The card finds common car integrations by itself. If yours is missing, pick its device here.",
      "Szenen": "Scenes",
      "{0} Szenen": ["{0} scene", "{0} scenes"],
      "alle {0} Szenen": ["{0} scene", "all {0} scenes"],
      "Saugt": "Cleaning",
      "Mäht": "Mowing",
      "In der Station": "Docked",
      "Bereit": "Ready",
      "Pausiert": "Paused",
      "Fährt zurück": "Returning",
      "Braucht Hilfe": "Needs help",
      "Startet …": "Starting …",
      "Hält an …": "Stopping …",
      "starten": "start",
      "pausieren": "pause",
      "zur Station schicken": "send to dock",
      "{0} unterwegs": "{0} running",
      "{0} braucht Hilfe": ["{0} needs help", "{0} need help"],
      "{0} braucht Hilfe|Gerät": "{0} needs help",
      "Alle in der Station": "All docked",
      "Keiner unterwegs": "None running",
      "Gestartet": "Started",
      "Schnellzugriff": "Quick access",
      "Schnellzugriff (nur Hausansicht)": "Quick access (house view only)",
      "Eigene Knöpfe (mehrere möglich)": "Your buttons (several possible)",
      "Ohne Nachfrage starten": "Start without asking",
      "Zum Beispiel Szenen, Skripte, Lampen oder Steckdosen.": "For example scenes, scripts, lights or outlets.",
      "Skripte und Tasten starten dann schon beim ersten Tippen. Szenen tun das immer, außer es stecken Tore, Türen oder Schlösser darin.": "Scripts and buttons then start with the first tap. Scenes always do, unless they contain gates, doors or locks.",
      "alle {0}": "all {0}",
      "{0} Kameras": ["{0} camera", "{0} cameras"],
      "Kein Bild": "No picture",
      "Livebild wird geladen …": "Loading live video …",
      "Live": "Live",
      "{0}, Kamera öffnen": "{0}, open camera",
      "Personalisieren (freiwillig)": "Personalise (optional)",
      "Aussehen und Hintergrund": "Look and background",
      "Kameras (nur Hausansicht)": "Cameras (house view only)",
      "Räume und Geräte ausblenden": "Hide rooms and devices",
      "Angepinnte Kameras (bis zu 4)": "Pinned cameras (up to 4)",
      "Kameras nicht in der Hausansicht zeigen": "Don't show cameras in the house view",
      "Diese erscheinen direkt mit Bild, in der gewählten Reihenfolge. Alle anderen öffnest du über „Kameras“.": "These appear with a picture, in the order you choose. Open all others through “Cameras”.",
      "Solar": "Solar",
      "Netz": "Grid",
      "Hausverbrauch": "Home usage",
      "Speicher": "Battery",
      "Netzbezug": "From grid",
      "Einspeisung": "To grid",
      "Ladestand": "Charge level",
      "Speicher lädt": "Battery charging",
      "Speicher entlädt": "Battery discharging",
      "Solar jetzt": "Solar now",
      "Hausverbrauch ca.": "Home (est.)",
      "PV-Anlage": "Solar system",
      "Außen": "Outdoor",
      "Feuchte": "Humidity",
      "Wind": "Wind",
      "Regen heute": "Rain today",
      "Wetter": "Weather",
      "Status": "Status",
      "Am Griff ziehen, um etwas zu verschieben.": "Drag the handles to move things.",
      "Ohne Raum": "No room",
      "Weitere Räume": "More rooms",
      "Räume": "Rooms",
      "{0} Räume": ["{0} room","{0} rooms"],
      "kein Messwert": "no reading",
      "Nicht erreichbar": "Unavailable",
      "Öffnet …": "Opening …",
      "Schließt …": "Closing …",
      "Zu": "Closed",
      "Offen": "Open",
      "{0} offen": "{0} open",
      "{0} offen|Fenster": "{0} open",
      "{0} offen|Liste": "{0} open",
      "{0} zu": "{0} closed",
      "Rollladen offen": "Blind open",
      "Rollladen zu": "Blind closed",
      "Rollläden zu": "Blinds closed",
      "{0} Rollläden offen": "{0} blinds open",
      "{0} von {1} Rollläden offen": "{0} of {1} blinds open",
      "{0} Fenster offen": ["{0} window open","{0} windows open"],
      "{0} Fenster/Türen offen": ["{0} window/door open","{0} windows/doors open"],
      "Fenster zu": "Windows closed",
      "Fenster/Türen zu": "Windows/doors closed",
      "An": "On",
      "Aus": "Off",
      "Nochmal tippen": "Tap again",
      "Starten": "Start",
      "öffnen": "open",
      "anhalten": "stop",
      "schließen": "close",
      "kälter": "cooler",
      "wärmer": "warmer",
      "Erkannt": "Detected",
      "Ruhig": "Clear",
      "Luftfeuchte": "Humidity",
      "Feinstaub": "Particulates",
      " · lüften": " · ventilate",
      "Alle Lichter aus": "All lights off",
      "Alle Lichter aus ({0})": "All lights off ({0})",
      "Lichter wieder an": "Lights back on",
      "Rollläden auf": "Open blinds",
      "Rollladen auf": "Open blind",
      "Rollläden zu|Knopf": "Close blinds",
      "Rollladen zu|Knopf": "Close blind",
      "{0} Feuchte": "{0} humidity",
      "Raumluft": "Indoor air",
      "Akkus": "Batteries",
      "Niedrigster {0}": "Lowest {0}",
      "Niedrigste {0}": "Lowest {0}",
      "Weitere Sensoren": "More sensors",
      "{0} Werte": ["{0} value","{0} values"],
      "Fitness": "Fitness",
      "Zurück zur Hausübersicht": "Back to the house view",
      "Diesem Raum sind noch keine Geräte zugeordnet. Sobald du in Home Assistant eins zuweist, erscheint es hier.": "No devices are assigned to this room yet. As soon as you assign one in Home Assistant, it appears here.",
      "Fenster": "Windows",
      "Alle zu": "All closed",
      "{0} an": "{0} on",
      "Alle aus": "All off",
      "Alle offen": "All open",
      "{0} von {1} offen": "{0} of {1} open",
      "Schalter": "Switches",
      "Heizung": "Heating",
      "Batterien": "Batteries",
      "Überblick": "Overview",
      "Kategorien": "Categories",
      "Unser Haus": "Our home",
      "{0} Lichter an": ["{0} light on","{0} lights on"],
      "Licht aus": "Lights off",
      "{0} Schalter an": ["{0} switch on","{0} switches on"],
      "Schalter aus": "Switches off",
      "{0} öffnen": "Open {0}",
      "Schließen": "Close",
      "Wähle einen Sensor, um sein Diagramm zu sehen.": "Choose a sensor to see its chart.",
      "Diesen Raum gibt es in Home Assistant nicht mehr. Wähle im Karteneditor einen anderen.": "This room no longer exists in Home Assistant. Choose another one in the card editor.",
      "Wähle im Karteneditor einen Raum aus.": "Choose a room in the card editor.",
      "Hallo {0}": "Hello {0}",
      "Zurücksetzen": "Reset",
      "Fertig": "Done",
      "Effekte": "Effects",
      "Automatisch": "Automatic",
      "Automatisch (sparsam)": "Automatic (reduced)",
      "Sparsam": "Reduced",
      "Voll": "Full",
      "Gilt nur für dieses Gerät": "Applies to this device only",
      "Anordnen": "Arrange",
      "Die Anordnung konnte nicht gespeichert werden.": "The arrangement could not be saved.",
      "{0} verschieben, mit Pfeiltasten": "Move {0} with the arrow keys",
      "Noch kein letzter Lichtzustand bekannt.": "No previous light state known yet.",
      "Keine Konfiguration": "No configuration",
      "Baut das Dashboard für einen Raum oder das ganze Haus automatisch.": "Builds the dashboard for a room or the whole house automatically.",
      "Ansicht": "View",
      "Raum": "Room",
      "Eigener Titel": "Custom title",
      "Diese Geräte nie anzeigen": "Never show these devices",
      "Diese Räume ausblenden (nur Hausansicht)": "Hide these rooms (house view only)",
      "Begrüßung „Hallo …“ ausblenden": "Hide the greeting “Hello …”",
      "Weicher Look": "Soft look",
      "Solarleistung (mehrere möglich)": "Solar power (several possible)",
      "Speicher-Ladestand": "Battery charge level",
      "Außentemperatur": "Outdoor temperature",
      "Außenfeuchte": "Outdoor humidity",
      "Zusätzlich im Status anzeigen": "Also show in the status area",
      "Fitnesswerte (mehrere möglich)": "Fitness values (several possible)",
      "Wo anzeigen (nur Hausansicht)": "Where to show them (house view only)",
      "In diesem Raum": "In this room",
      "Hintergrund": "Background",
      "Bild": "Picture",
      "Farbe 1": "Colour 1",
      "Farbe 2": "Colour 2",
      "Farbe 3 (freiwillig)": "Colour 3 (optional)",
      "Richtung": "Direction",
      "Tempo": "Speed",
      "Stärke": "Strength",
      "Abdunkeln": "Dimming",
      "Ganzes Haus": "Whole house",
      "Ein Raum": "One room",
      "Standard": "Default",
      "Eigenes Bild": "Own picture",
      "Eigener Farbverlauf": "Own gradient",
      "Bewegt: Polarlicht": "Animated: aurora",
      "Bewegt: Seide": "Animated: silk",
      "Bewegt: Lichtstrahlen": "Animated: light rays",
      "Bewegt: Wellenlinien": "Animated: waves",
      "Bewegt: Lichtpunkte": "Animated: light points",
      "Weihnachten: Winternacht und Schnee": "Christmas: winter night and snow",
      "Auf der Hausübersicht": "In the house view",
      "In einem Raum": "In a room",
      "Beides": "Both",
      "PV-Anlage (nur Hausansicht)": "Solar system (house view only)",
      "Wetter und Status (nur Hausansicht)": "Weather and status (house view only)",
      "Durchsichtigere Karten und blassere Farben, dafür weniger Kontrast.": "More transparent cards and paler colours, with less contrast.",
      "Nur für „Eigenes Bild“.": "Only for “Own picture”.",
      "Farben gelten für den Farbverlauf und alle bewegten Hintergründe außer Weihnachten.": "The colours apply to the gradient and all animated backgrounds except Christmas.",
      "Für bewegte Hintergründe, normal sind 100 %. Ist im Gerät „Bewegung reduzieren“ eingeschaltet, stehen sie still.": "For animated backgrounds, 100% is normal. They stand still if “reduce motion” is turned on in the device.",
      "Leuchtkraft von Polarlicht, Seide, Lichtstrahlen und Wellenlinien, normal sind 100 %.": "Brightness of aurora, silk, light rays and waves, 100% is normal.",
      "Für Farbverlauf und Seide.": "For the gradient and silk.",
      "Ohne Angabe wählt die Karte einen Wert, bei dem die Schrift lesbar bleibt.": "If empty, the card picks a value that keeps text readable.",
    },
    fr: {
      "Am Griff ziehen, um etwas zu verschieben. Antippen, um festzulegen, wann es zu sehen ist.": "Faites glisser les poignées pour déplacer. Appuyez sur un élément pour choisir quand il s'affiche.",
      "Start auf diesem Gerät": "Démarrage sur cet appareil",
      "Start": "Démarrage",
      "Was beim Öffnen zuerst erscheint. Gilt nur für dieses Gerät.": "Ce qui s'affiche en premier à l'ouverture. Uniquement pour cet appareil.",
      "Letzter Ort": "Dernier endroit",
      "Der Raum, in dem du zuletzt warst": "La dernière pièce consultée",
      "Hausansicht": "Vue maison",
      "Fester Raum": "Une pièce fixe",
      "Letzten Ort merken": "Mémoriser le dernier endroit",
      "Eine Stunde": "Une heure",
      "Einen Tag": "Un jour",
      "Immer": "Toujours",
      "Welcher Raum?": "Quelle pièce ?",
      "Bereich": "Section",
      "Wann soll das in der Hausansicht zu sehen sein? Gilt für alle.": "Quand l'afficher dans la vue maison ? Valable pour tous.",
      "Immer zeigen": "Toujours afficher",
      "Nur wenn es wichtig ist": "Seulement si c'est important",
      "Nie zeigen": "Ne jamais afficher",
      "Beim Anordnen bleibt alles blass sichtbar, damit du es wiederfindest. Warnungen erscheinen trotzdem.": "Pendant l'agencement, tout reste visible en pâle pour que vous puissiez le retrouver. Les alertes s'affichent quand même.",
      "Die Einstellung konnte nicht gespeichert werden.": "Le réglage n'a pas pu être enregistré.",
      "Die Sonne liefert gerade Strom": "Le soleil produit de l'électricité",
      "Es hat heute geregnet": "Il a plu aujourd'hui",
      "Es ist offen": "C'est ouvert",
      "Ein Fenster ist offen": "Une fenêtre est ouverte",
      "Ein Licht ist an": "Une lumière est allumée",
      "Ein Rollladen ist offen": "Un volet est ouvert",
      "Ein Schalter ist an": "Un interrupteur est allumé",
      "Ein Raum sollte gelüftet werden": "Une pièce doit être aérée",
      "Eine Batterie hat höchstens 20 %": "Une batterie est à 20 % ou moins",
      "Ein Roboter fährt oder braucht Hilfe": "Un robot travaille ou a besoin d'aide",
      "Etwas läuft gerade": "Quelque chose est en lecture",
      "Ein Schloss ist nicht verriegelt": "Une serrure n'est pas verrouillée",
      "Die Anlage ist scharf oder meldet Alarm": "L'alarme est activée ou déclenchée",
      "Heute oder morgen steht ein Termin an": "Un événement a lieu aujourd'hui ou demain",
      "Es steht etwas auf der Liste": "Il y a quelque chose sur la liste",
      "Fenster nicht durch Runterwischen schließen": "Ne pas fermer les fenêtres en glissant vers le bas",
      "Blöcke im Raum nicht gleichmäßig verteilen": "Ne pas équilibrer les blocs d'une pièce",
      "Sonst füllt die Karte die Spalten so, dass möglichst wenig Lücken bleiben. Schalte das hier ein, wenn du eine feste Reihenfolge willst.": "Sinon, la carte remplit les colonnes pour laisser le moins de vides possible. Activez cette option pour garder un ordre fixe.",
      "Timer und Einstellungen": "Minuteurs et réglages",
      "Geräte in den Räumen": "Appareils dans les pièces",
      "Timer": "Minuteurs",
      "{0} ist abgelaufen": "{0} est terminé",
      "Ziel {0}": "Cible {0}",
      "Schwenken": "Oscillation",
      "Vorwärts": "Avant",
      "Rückwärts": "Arrière",
      "Aktuell": "Actuel",
      "weniger": "moins",
      "mehr": "plus",
      "bis": "à",
      "Eigener Wert": "Valeur personnalisée",
      "Das ist keine Zahl.": "Ce n'est pas un nombre.",
      "Vorhersage": "Prévisions",
      "Die nächsten Stunden": "Les prochaines heures",
      "Die nächsten Tage": "Les prochains jours",
      "Gerade gibt es keine Vorhersage.": "Aucune prévision pour le moment.",
      "Energie heute": "Énergie aujourd'hui",
      "Speicher geladen": "Batterie chargée",
      "Speicher entladen": "Batterie déchargée",
      "Selbst versorgt": "Autosuffisance",
      "Seit Mitternacht, alle fünf Minuten erneuert.": "Depuis minuit, actualisé toutes les cinq minutes.",
      "Rollläden nicht durch Wischen einstellen": "Ne pas régler les volets en glissant",
      "Timer, Auswahllisten und Zahlenwerte nicht zeigen": "Masquer les minuteurs, listes de choix et valeurs",
      "Wetterdienst": "Service météo",
      "Vorhersage nicht zeigen": "Masquer les prévisions",
      "Energie von heute nicht zeigen": "Masquer l'énergie du jour",
      "Kein Pop-up, wenn ein Timer abgelaufen ist": "Pas de pop-up quand un minuteur est terminé",
      "Laufende Timer erscheinen sonst auch in der Hausansicht.": "Sinon, les minuteurs en cours apparaissent aussi dans la vue maison.",
      "Die Werte kommen aus dem Energie-Dashboard von Home Assistant. Ist keins eingerichtet, rechnet die Karte mit den Sensoren von hier.": "Les valeurs viennent du tableau de bord Énergie de Home Assistant. S'il n'est pas configuré, la carte calcule avec les capteurs indiqués ici.",
      "Ohne Auswahl gilt der erste gefundene Wetterdienst.": "Sans choix, le premier service météo trouvé est utilisé.",
      "Details zu {0}": "Détails pour {0}",
      "Details, z. B. 2 Packungen": "Détails, p. ex. 2 paquets",
      "Speichern": "Enregistrer",
      "Dieser Eintrag steht nicht mehr auf der Liste.": "Cet article n'est plus sur la liste.",
      "Favoriten": "Favoris",
      "Aus Favoriten entfernen": "Retirer des favoris",
      "Als Favorit merken": "Ajouter aux favoris",
      "Welchen Favoriten ersetzen? Tippe ihn an.": "Quel favori remplacer ? Touchez-le.",
      "Abbrechen": "Annuler",
      "Farbkreis": "Cercle chromatique",
      "Eigener Weißton": "Ton de blanc personnel",
      "Farbwert, z. B. #FF8800": "Valeur de couleur, p. ex. #FF8800",
      "Diesen Farbwert kenne ich nicht. Beispiel: #FF8800": "Valeur de couleur inconnue. Exemple : #FF8800",
      "Die Farbe konnte nicht gespeichert werden.": "La couleur n'a pas pu être enregistrée.",
      "Aktiv": "Actif",
      "Töne sind noch aus": "Les sons sont encore coupés",
      "Einmal irgendwo antippen, dann kann dieses Gerät Töne abspielen.": "Touchez l'écran une fois, l'appareil pourra alors émettre des sons.",
      "Keine Verbindung, Werte veraltet": "Pas de connexion, valeurs obsolètes",
      "Farbe und Weißton ändern": "Changer la couleur et le blanc",
      "Weißton": "Ton de blanc",
      "Farbe": "Couleur",
      "Kerze": "Bougie",
      "Warm": "Chaud",
      "Neutral": "Neutre",
      "Tageslicht": "Lumière du jour",
      "Kalt": "Froid",
      "Rot": "Rouge",
      "Orange": "Orange",
      "Gelb": "Jaune",
      "Grün": "Vert",
      "Türkis": "Turquoise",
      "Blau": "Bleu",
      "Lila": "Violet",
      "Pink": "Rose",
      "Modus": "Mode",
      "Modus ändern": "Changer de mode",
      "Voreinstellung": "Préréglage",
      "Lüfterstufe": "Vitesse du ventilateur",
      "Heizen": "Chauffage",
      "Kühlen": "Refroidissement",
      "Heizen/Kühlen": "Chauffage/Refroidissement",
      "Automatik": "Automatique",
      "Entfeuchten": "Déshumidification",
      "Nur Lüften": "Ventilation seule",
      "Knopf für Lampenfarbe ausblenden": "Masquer le bouton de couleur des lampes",
      "Knopf für den Klima-Modus ausblenden": "Masquer le bouton du mode climat",
      "Verlaufskurven (nur Raumansicht)": "Courbes d'historique (vue pièce uniquement)",
      "Kurven zeigen für": "Afficher les courbes pour",
      "Temperatur und Luftwerte": "Température et valeurs de l'air",
      "Alle Messwerte": "Toutes les mesures",
      "Nur ausgewählte Geräte": "Appareils choisis uniquement",
      "Zeitraum": "Période",
      "{0} Stunden": "{0} heures",
      "Diese immer mit Kurve zeigen": "Toujours afficher ceux-ci avec une courbe",
      "Diese nie mit Kurve zeigen": "Ne jamais afficher ceux-ci avec une courbe",
      "Sie bekommen in ihrem Raum eine eigene Kachel, egal was oben eingestellt ist, außer bei „Aus“.": "Ils ont leur propre tuile dans leur pièce, quel que soit le réglage ci-dessus, sauf avec « Arrêt ».",
      "Lautstärke der Klingel": "Volume de la sonnette",
      "Lautstärke der Warnungen": "Volume des alertes",
      "Lautstärke der anderen Töne": "Volume des autres sons",
      "Warnton testen": "Tester le son d'alerte",
      "Ohne Auswahl so laut wie die anderen Töne.": "Sans choix, aussi fort que les autres sons.",
      "Ohne Auswahl 100 %.": "Sans choix, 100 %.",
      "Ohne Auswahl 70 %. Stelle das Gerät selbst auf volle Lautstärke, dann bestimmen diese Regler, wie laut die Töne sind.": "Sans choix, 70 %. Réglez l'appareil lui-même au volume maximal, ces curseurs déterminent alors le volume des sons.",
      "Vor dem Schalten immer nachfragen": "Toujours demander avant d'actionner",
      "Für Geräte, die niemand aus Versehen auslösen soll, zum Beispiel ein Tor, das als Schalter eingebunden ist. „Alle Rollläden“ lässt sie aus.": "Pour les appareils que personne ne doit actionner par erreur, par exemple un portail configuré comme interrupteur. « Tous les volets » les ignore.",
      "Töne": "Sons",
      "Klingel": "Sonnette",
      "Eigener Ton für die Klingel": "Son personnalisé pour la sonnette",
      "Warnungen (Rauch, Wasser …)": "Alertes (fumée, eau …)",
      "Haushaltsgerät fertig": "Appareil ménager terminé",
      "Andere Hinweise": "Autres avis",
      "Nachts nur bei Warnungen": "La nuit, uniquement pour les alertes",
      "Kein Ton": "Aucun son",
      "Ding-Dong": "Ding-dong",
      "Gong": "Gong",
      "Melodie": "Mélodie",
      "Sanft": "Doux",
      "Alarmton": "Son d'alarme",
      "Eigener Ton": "Son personnalisé",
      "Töne spielen nur Dashboard-Geräte ab. Browser erlauben Töne erst, nachdem die Seite einmal angetippt wurde.": "Seuls les appareils tableau de bord émettent des sons. Les navigateurs n'autorisent les sons qu'après un premier appui sur la page.",
      "Nur für „Eigener Ton“.": "Uniquement pour « Son personnalisé ».",
      "Die Nachtzeit stellst du unter „Ruhebildschirm“ ein.": "Les heures de nuit se règlent sous « Écran de veille ».",
      "Türöffner": "Ouvre-porte",
      "Schalter nach so vielen Sekunden ausschalten": "Éteindre les interrupteurs après ce nombre de secondes",
      "Ohne Nachfrage öffnen": "Ouvrir sans confirmation",
      "Türöffner auch in der Hausansicht zeigen": "Afficher aussi l'ouvre-porte dans la vue maison",
      "Erscheint als Knopf im Klingel-Fenster. Am besten ist eine Taste oder ein Skript. Einen Schalter schaltet die Karte nach kurzer Zeit wieder aus.": "Apparaît comme bouton dans la fenêtre de la sonnette. Le mieux est un bouton ou un script. La carte éteint un interrupteur après un court instant.",
      "Tür öffnen": "Ouvrir la porte",
      "Wird geöffnet …": "Ouverture …",
      "Geöffnet": "Ouvert",
      "Hat nicht geklappt": "Échec",
      "Temperatur auf der Uhr": "Température sur l'horloge",
      "Luftfeuchtigkeit auf der Uhr": "Humidité sur l'horloge",
      "Ohne Auswahl gilt die Außentemperatur der Karte, sonst der Wetterdienst.": "Sans choix, la température extérieure de la carte s'applique, sinon le service météo.",
      "Nachts": "La nuit",
      "Wie am Tag": "Comme le jour",
      "Dunkler": "Plus sombre",
      "Rot und dunkel": "Rouge et sombre",
      "Nacht beginnt um": "Début de la nuit",
      "Nacht endet um": "Fin de la nuit",
      "Nacht über einen Schalter steuern": "Commander la nuit par un interrupteur",
      "Freiwillig, zum Beispiel ein Helfer. Ist er gewählt, gelten die Uhrzeiten nicht.": "Facultatif, par exemple une entrée d'aide. Si elle est choisie, les heures ne s'appliquent pas.",
      "Lichter": "Lumières",
      "Steckdosen und Schalter": "Prises et interrupteurs",
      "Rollläden": "Volets",
      "Tor": "Portail",
      "Klima": "Climat",
      "Fenster und Türen": "Fenêtres et portes",
      "Melder": "Détecteurs",
      "Weitere Geräte": "Autres appareils",
      "Kameras": "Caméras",
      "Roboter": "Robots",
      "Achtung: {0}": "Attention : {0}",
      "Achtung, {0} Warnungen": "Attention : {0} alertes",
      "Rauch erkannt": "Fumée détectée",
      "Gas erkannt": "Gaz détecté",
      "Kohlenmonoxid erkannt": "Monoxyde de carbone détecté",
      "Wasser erkannt": "Eau détectée",
      "Alarm ausgelöst": "Alarme déclenchée",
      "Bring dich und andere zuerst in Sicherheit.": "Mettez-vous d'abord en sécurité, ainsi que les autres.",
      "Verstanden": "Compris",
      "Warnung": "Alerte",
      "seit {0}": "depuis {0}",
      "Personen": "Personnes",
      "Unbekannt": "Inconnu",
      "Termine und Listen": "Agenda et listes",
      "Termine": "Agenda",
      "Heute": "Aujourd'hui",
      "Morgen": "Demain",
      "ganztägig": "toute la journée",
      "läuft bis {0}": "jusqu'à {0}",
      "Keine Termine in den nächsten 14 Tagen.": "Aucun événement dans les 14 prochains jours.",
      "Lädt …": "Chargement …",
      "Die Termine sind gerade nicht erreichbar.": "L'agenda est actuellement inaccessible.",
      "Die Liste ist gerade nicht erreichbar.": "La liste est actuellement inaccessible.",
      "Alles erledigt": "Tout est fait",
      "+ {0} mehr": "+ {0} de plus",
      "Hinzufügen": "Ajouter",
      "Was fehlt?": "Que manque-t-il ?",
      "Neuer Eintrag": "Nouvelle entrée",
      "Details (freiwillig)": "Détails (facultatif)",
      "Diese als Einkaufslisten anzeigen": "Afficher celles-ci comme listes de courses",
      "Zuletzt erledigt": "Faits récemment",
      "Noch offen": "À faire",
      "{0} abhaken": "Cocher {0}",
      "{0} wieder auf die Liste": "Remettre {0} sur la liste",
      "{0} öffnen (Liste)": "Ouvrir {0}",
      "Warnungen": "Alertes",
      "Kein Warnfenster zeigen": "Ne pas afficher la fenêtre d'alerte",
      "Für diese Melder kein Warnfenster": "Pas de fenêtre d'alerte pour ces détecteurs",
      "Weitere Melder mit Warnfenster": "Autres détecteurs avec fenêtre d'alerte",
      "Rauch, Gas, Kohlenmonoxid und Wasser lösen von selbst ein Warnfenster aus.": "La fumée, le gaz, le monoxyde de carbone et l'eau ouvrent d'eux-mêmes une fenêtre d'alerte.",
      "Regenmelder von Wetterstationen sind schon ausgenommen. Hier kannst du sie trotzdem hinzufügen.": "Les détecteurs de pluie des stations météo sont déjà exclus. Vous pouvez quand même les ajouter ici.",
      "Personen (nur Hausansicht)": "Personnes (vue maison uniquement)",
      "Zeigen, wer zu Hause ist": "Montrer qui est à la maison",
      "Nur diese Personen": "Uniquement ces personnes",
      "Leer lassen, um alle zu zeigen.": "Laisser vide pour afficher tout le monde.",
      "Termine und Listen (nur Hausansicht)": "Agenda et listes (vue maison uniquement)",
      "Kalender": "Calendriers",
      "Einkaufs- und Aufgabenlisten": "Listes de courses et de tâches",
      "Zum Beispiel Listen aus Bring.": "Par exemple des listes de Bring.",
      "Musik und TV": "Musique et TV",
      "Schlösser": "Serrures",
      "Schloss": "Serrure",
      "Alarmanlage": "Système d'alarme",
      "{0} spielt": "{0} en lecture",
      "{0} spielen": "{0} en lecture",
      "Nichts läuft": "Rien en lecture",
      "Spielt": "Lecture en cours",
      "Lautstärke": "Volume",
      "Stumm": "Muet",
      "Quelle": "Source",
      "ausschalten": "éteindre",
      "einschalten": "allumer",
      "nächster Titel": "titre suivant",
      "voriger Titel": "titre précédent",
      "abspielen": "lire",
      "lauter": "plus fort",
      "leiser": "moins fort",
      "Klemmt": "Bloquée",
      "Alle verriegelt": "Toutes verrouillées",
      "{0} nicht verriegelt": ["{0} non verrouillée","{0} non verrouillées"],
      "{0} klemmt": ["{0} bloquée","{0} bloquées"],
      "Wird verriegelt …": "Verrouillage …",
      "Wird entriegelt …": "Déverrouillage …",
      "Unscharf": "Désarmé",
      "Scharf": "Armé",
      "Scharf: zu Hause": "Armé : présence",
      "Scharf: abwesend": "Armé : absence",
      "Scharf: Nacht": "Armé : nuit",
      "Scharf: Urlaub": "Armé : vacances",
      "Wird scharf …": "Armement …",
      "Wird unscharf …": "Désarmement …",
      "Gleich Alarm: jetzt entschärfen": "Alarme imminente : désarmez maintenant",
      "Alarm!": "Alarme !",
      "Abwesend": "Absent",
      "Nacht": "Nuit",
      "Urlaub": "Vacances",
      "Entschärfen": "Désarmer",
      "Nächster Termin": "Prochain événement",
      "Kein Termin": "Aucun événement",
      "voriger Monat": "mois précédent",
      "nächster Monat": "mois suivant",
      "Keine Termine an diesem Tag.": "Aucun événement ce jour-là.",
      "Kalender anzeigen als": "Afficher les calendriers",
      "Die nächsten fünf Termine": "Les cinq prochains événements",
      "Die nächsten fünf Termine mit Ort": "Les cinq prochains événements avec le lieu",
      "Nur der nächste Termin (kompakt)": "Seulement le prochain événement (compact)",
      "Ganzer Monat": "Mois entier",
      "Listen anzeigen als": "Afficher les listes",
      "Mit Einträgen": "Avec les éléments",
      "Nur die Anzahl (kompakt)": "Seulement le nombre (compact)",
      "Musik und Fernseher (nur Hausansicht)": "Musique et téléviseur (vue maison uniquement)",
      "Laufende Geräte nicht in der Hausansicht zeigen": "Ne pas afficher les appareils en lecture dans la vue maison",
      "Ruhebildschirm": "Écran de veille",
      "Nie": "Jamais",
      "nach {0} min": "après {0} min",
      "Uhr und Wetter anzeigen, wenn niemand tippt": "Afficher l'heure et la météo quand personne ne touche l'écran",
      "Nach {0} min ohne Berührung erscheint eine Uhr mit Wetter.": "Après {0} min sans contact, une horloge avec la météo apparaît.",
      "Erscheint nur auf Dashboard-Geräten. Ein Tippen bringt das Dashboard zurück. Klingel und Warnungen gehen immer vor.": "N'apparaît que sur les appareils tableau de bord. Touchez l'écran pour revenir au tableau de bord. La sonnette et les alertes passent toujours en premier.",
      "Haushaltsgeräte": "Électroménager",
      "Läuft": "En marche",
      "noch {0}": "encore {0}",
      "{0} ist fertig": "{0} : terminé",
      "Hinweise": "Avis",
      "Hinweise und Pop-ups": "Avis et pop-ups",
      "1 Gerät": "1 appareil",
      "{0} Geräte": "{0} appareils",
      "1 verfügbar": "1 disponible",
      "{0} verfügbar": "{0} disponibles",
      "Updates": "Mises à jour",
      "Nicht erreichbare Geräte": "Appareils inaccessibles",
      "Update verfügbar": "Mise à jour disponible",
      "{0} Updates verfügbar": "{0} mises à jour disponibles",
      "1 Gerät ist nicht erreichbar": "1 appareil est inaccessible",
      "{0} Geräte sind nicht erreichbar": "{0} appareils sont inaccessibles",
      "und {0} weitere": "et {0} de plus",
      "Ansehen": "Voir",
      "Seit mindestens 15 Minuten ohne Verbindung.": "Sans connexion depuis au moins 15 minutes.",
      "Alle Geräte sind erreichbar.": "Tous les appareils sont accessibles.",
      "Alles ist aktuell.": "Tout est à jour.",
      "Dashboard-Gerät": "Appareil tableau de bord",
      "Dashboard-Gerät an: Klingel und Hinweise öffnen sich hier von selbst als Pop-up.": "Appareil tableau de bord activé : la sonnette et les avis s'ouvrent ici d'eux-mêmes en pop-up.",
      "Dashboard-Gerät aus: Hier erscheinen keine Pop-ups für Klingel und Hinweise. Gedacht zum Beispiel für ein Tablet an der Wand.": "Appareil tableau de bord désactivé : aucun pop-up pour la sonnette et les avis ici. Prévu par exemple pour une tablette murale.",
      "Pop-up testen": "Tester le pop-up",
      "Die Waschmaschine": "Lave-linge",
      "Pop-ups erscheinen nur auf Dashboard-Geräten": "Les pop-ups n'apparaissent que sur les appareils tableau de bord",
      "Nicht erreichbare Geräte nicht zeigen": "Ne pas afficher les appareils inaccessibles",
      "Diese Geräte nie als Ausfall melden": "Ne jamais signaler ces appareils comme inaccessibles",
      "Updates nicht zeigen": "Ne pas afficher les mises à jour",
      "Restzeit von Haushaltsgeräten nicht zeigen": "Ne pas afficher le temps restant de l'électroménager",
      "Kein Pop-up, wenn ein Haushaltsgerät fertig ist": "Pas de pop-up quand un appareil ménager a terminé",
      "Kein Pop-up bei nicht erreichbaren Geräten": "Pas de pop-up pour les appareils inaccessibles",
      "Pop-up bei neuen Updates": "Pop-up pour les nouvelles mises à jour",
      "Pop-ups erscheinen nur auf Geräten, die du neben „Effekte“ als Dashboard-Gerät einschaltest.": "Les pop-ups n'apparaissent que sur les appareils que vous activez comme appareil tableau de bord, à côté de « Effets ».",
      "Zum Beispiel ein Drucker, der meistens aus ist.": "Par exemple une imprimante souvent éteinte.",
      "Klingeln erkennt die Karte meist von selbst. Das Fenster erscheint auf Geräten, die du neben „Effekte“ als Dashboard-Gerät einschaltest.": "La carte reconnaît généralement les sonnettes toute seule. La fenêtre apparaît sur les appareils que vous activez comme appareil tableau de bord, à côté de « Effets ».",
      "Es klingelt": "On sonne à la porte",
      "Klingel testen": "Tester la sonnette",
      "Kamera öffnen": "Ouvrir la caméra",
      "Nur ein Test": "Juste un test",
      "Einstellungen für dieses Gerät": "Réglages de cet appareil",
      "Türklingel": "Sonnette",
      "Weitere Klingeln": "Autres sonnettes",
      "Kamera zur Klingel": "Caméra de la sonnette",
      "Nur nötig, wenn die Kamera nicht zum selben Gerät wie die Klingel gehört.": "Nécessaire seulement si la caméra n'appartient pas au même appareil que la sonnette.",
      "Autos": "Voitures",
      "Auto": "Voiture",
      "{0} Reichweite": "{0} d'autonomie",
      "Tank {0}": "Réservoir {0}",
      "Tank": "Réservoir",
      "Lädt": "En charge",
      "Lädt, noch {0}": "En charge, encore {0}",
      "Angesteckt": "Branchée",
      "Verriegelt": "Verrouillé",
      "Nicht verriegelt": "Non verrouillé",
      "Verriegeln": "Verrouiller",
      "Entriegeln": "Déverrouiller",
      "Moment …": "Un instant …",
      "Klima an": "Climatisation activée",
      "Klima aus": "Climatisation désactivée",
      "Zu Hause": "À la maison",
      "Unterwegs": "En déplacement",
      "Türen und Klappen": "Portes et coffre",
      "Steuern": "Commandes",
      "Werte": "Valeurs",
      "Autos (nur Hausansicht)": "Voitures (vue maison uniquement)",
      "Weitere Autos": "Autres voitures",
      "Autos nicht in der Hausansicht zeigen": "Ne pas afficher les voitures dans la vue maison",
      "Gängige Auto-Integrationen erkennt die Karte von selbst. Fehlt dein Auto, wähle hier sein Gerät.": "La carte reconnaît d'elle-même les intégrations de voiture courantes. Si la vôtre manque, choisissez son appareil ici.",
      "Szenen": "Scènes",
      "{0} Szenen": ["{0} scène","{0} scènes"],
      "alle {0} Szenen": ["{0} scène","les {0} scènes"],
      "Saugt": "Aspire",
      "Mäht": "Tond",
      "In der Station": "À la station",
      "Bereit": "Prêt",
      "Pausiert": "En pause",
      "Fährt zurück": "Retour à la station",
      "Braucht Hilfe": "Besoin d'aide",
      "Startet …": "Démarrage …",
      "Hält an …": "Arrêt …",
      "starten": "démarrer",
      "pausieren": "mettre en pause",
      "zur Station schicken": "renvoyer à la station",
      "{0} unterwegs": "{0} en marche",
      "{0} braucht Hilfe": ["{0} a besoin d'aide","{0} ont besoin d'aide"],
      "{0} braucht Hilfe|Gerät": "{0} : besoin d'aide",
      "Alle in der Station": "Tous à la station",
      "Keiner unterwegs": "Aucun en marche",
      "Gestartet": "Démarré",
      "Schnellzugriff": "Accès rapide",
      "Schnellzugriff (nur Hausansicht)": "Accès rapide (vue maison uniquement)",
      "Eigene Knöpfe (mehrere möglich)": "Vos boutons (plusieurs possibles)",
      "Ohne Nachfrage starten": "Démarrer sans confirmation",
      "Zum Beispiel Szenen, Skripte, Lampen oder Steckdosen.": "Par exemple des scènes, scripts, lampes ou prises.",
      "Skripte und Tasten starten dann schon beim ersten Tippen. Szenen tun das immer, außer es stecken Tore, Türen oder Schlösser darin.": "Les scripts et les boutons démarrent alors dès le premier appui. Les scènes le font toujours, sauf si elles contiennent des portails, des portes ou des serrures.",
      "alle {0}": "les {0}",
      "{0} Kameras": ["{0} caméra","{0} caméras"],
      "Kein Bild": "Pas d'image",
      "Livebild wird geladen …": "Chargement de la vidéo en direct …",
      "Live": "En direct",
      "{0}, Kamera öffnen": "{0}, ouvrir la caméra",
      "Personalisieren (freiwillig)": "Personnaliser (facultatif)",
      "Aussehen und Hintergrund": "Apparence et arrière-plan",
      "Kameras (nur Hausansicht)": "Caméras (vue maison uniquement)",
      "Räume und Geräte ausblenden": "Masquer des pièces et des appareils",
      "Angepinnte Kameras (bis zu 4)": "Caméras épinglées (jusqu'à 4)",
      "Kameras nicht in der Hausansicht zeigen": "Ne pas afficher les caméras dans la vue maison",
      "Diese erscheinen direkt mit Bild, in der gewählten Reihenfolge. Alle anderen öffnest du über „Kameras“.": "Celles-ci apparaissent directement avec leur image, dans l'ordre choisi. Ouvrez toutes les autres via « Caméras ».",
      "Solar": "Solaire",
      "Netz": "Réseau",
      "Hausverbrauch": "Consommation",
      "Speicher": "Batterie",
      "Netzbezug": "Du réseau",
      "Einspeisung": "Vers le réseau",
      "Ladestand": "Niveau de charge",
      "Speicher lädt": "Batterie en charge",
      "Speicher entlädt": "Batterie en décharge",
      "Solar jetzt": "Solaire actuel",
      "Hausverbrauch ca.": "Maison (env.)",
      "PV-Anlage": "Installation solaire",
      "Außen": "Extérieur",
      "Feuchte": "Humidité",
      "Wind": "Vent",
      "Regen heute": "Pluie du jour",
      "Wetter": "Météo",
      "Status": "État",
      "Am Griff ziehen, um etwas zu verschieben.": "Faites glisser les poignées pour déplacer les éléments.",
      "Ohne Raum": "Sans pièce",
      "Weitere Räume": "Autres pièces",
      "Räume": "Pièces",
      "{0} Räume": ["{0} pièce","{0} pièces"],
      "kein Messwert": "aucune mesure",
      "Nicht erreichbar": "Inaccessible",
      "Öffnet …": "Ouverture …",
      "Schließt …": "Fermeture …",
      "Zu": "Fermé",
      "Offen": "Ouvert",
      "{0} offen": "{0} ouvert",
      "{0} offen|Fenster": ["{0} ouverte","{0} ouvertes"],
      "{0} offen|Liste": "{0} à faire",
      "{0} zu": "{0} fermé",
      "Rollladen offen": "Volet ouvert",
      "Rollladen zu": "Volet fermé",
      "Rollläden zu": "Volets fermés",
      "{0} Rollläden offen": ["{0} volet ouvert","{0} volets ouverts"],
      "{0} von {1} Rollläden offen": "{0} volets ouverts sur {1}",
      "{0} Fenster offen": ["{0} fenêtre ouverte","{0} fenêtres ouvertes"],
      "{0} Fenster/Türen offen": ["{0} fenêtre/porte ouverte","{0} fenêtres/portes ouvertes"],
      "Fenster zu": "Fenêtres fermées",
      "Fenster/Türen zu": "Fenêtres/portes fermées",
      "An": "Activé",
      "Aus": "Désactivé",
      "Nochmal tippen": "Touchez à nouveau",
      "Starten": "Démarrer",
      "öffnen": "ouvrir",
      "anhalten": "arrêter",
      "schließen": "fermer",
      "kälter": "plus froid",
      "wärmer": "plus chaud",
      "Erkannt": "Détecté",
      "Ruhig": "Calme",
      "Luftfeuchte": "Humidité",
      "Feinstaub": "Particules fines",
      " · lüften": " · aérer",
      "Alle Lichter aus": "Tout éteindre",
      "Alle Lichter aus ({0})": "Tout éteindre ({0})",
      "Lichter wieder an": "Rallumer",
      "Rollläden auf": "Ouvrir les volets",
      "Rollladen auf": "Ouvrir le volet",
      "Rollläden zu|Knopf": "Fermer les volets",
      "Rollladen zu|Knopf": "Fermer le volet",
      "{0} Feuchte": "{0} d'humidité",
      "Raumluft": "Air intérieur",
      "Akkus": "Piles",
      "Niedrigster {0}": "Minimum {0}",
      "Niedrigste {0}": "Minimum {0}",
      "Weitere Sensoren": "Autres capteurs",
      "{0} Werte": ["{0} valeur","{0} valeurs"],
      "Fitness": "Forme",
      "Zurück zur Hausübersicht": "Retour à la vue maison",
      "Diesem Raum sind noch keine Geräte zugeordnet. Sobald du in Home Assistant eins zuweist, erscheint es hier.": "Aucun appareil n'est encore attribué à cette pièce. Dès que vous en attribuez un dans Home Assistant, il apparaît ici.",
      "Fenster": "Fenêtres",
      "Alle zu": "Tout fermé",
      "{0} an": ["{0} allumé","{0} allumés"],
      "Alle aus": "Tout éteint",
      "Alle offen": "Tout ouvert",
      "{0} von {1} offen": "{0} sur {1} ouverts",
      "Schalter": "Interrupteurs",
      "Heizung": "Chauffage",
      "Batterien": "Piles",
      "Überblick": "Aperçu",
      "Kategorien": "Catégories",
      "Unser Haus": "Notre maison",
      "{0} Lichter an": ["{0} lumière allumée","{0} lumières allumées"],
      "Licht aus": "Lumières éteintes",
      "{0} Schalter an": ["{0} interrupteur activé","{0} interrupteurs activés"],
      "Schalter aus": "Interrupteurs désactivés",
      "{0} öffnen": "Ouvrir {0}",
      "Schließen": "Fermer",
      "Wähle einen Sensor, um sein Diagramm zu sehen.": "Choisissez un capteur pour voir son graphique.",
      "Diesen Raum gibt es in Home Assistant nicht mehr. Wähle im Karteneditor einen anderen.": "Cette pièce n'existe plus dans Home Assistant. Choisissez-en une autre dans l'éditeur de carte.",
      "Wähle im Karteneditor einen Raum aus.": "Choisissez une pièce dans l'éditeur de carte.",
      "Hallo {0}": "Bonjour {0}",
      "Zurücksetzen": "Réinitialiser",
      "Fertig": "Terminé",
      "Effekte": "Effets",
      "Automatisch": "Automatique",
      "Automatisch (sparsam)": "Automatique (réduits)",
      "Sparsam": "Réduits",
      "Voll": "Complets",
      "Gilt nur für dieses Gerät": "Valable uniquement pour cet appareil",
      "Anordnen": "Organiser",
      "Die Anordnung konnte nicht gespeichert werden.": "La disposition n'a pas pu être enregistrée.",
      "{0} verschieben, mit Pfeiltasten": "Déplacer {0} avec les flèches",
      "Noch kein letzter Lichtzustand bekannt.": "Aucun état précédent des lumières connu.",
      "Keine Konfiguration": "Aucune configuration",
      "Baut das Dashboard für einen Raum oder das ganze Haus automatisch.": "Crée automatiquement le tableau de bord d'une pièce ou de toute la maison.",
      "Ansicht": "Vue",
      "Raum": "Pièce",
      "Eigener Titel": "Titre personnalisé",
      "Diese Geräte nie anzeigen": "Ne jamais afficher ces appareils",
      "Diese Räume ausblenden (nur Hausansicht)": "Masquer ces pièces (vue maison uniquement)",
      "Begrüßung „Hallo …“ ausblenden": "Masquer le message « Bonjour … »",
      "Weicher Look": "Style doux",
      "Solarleistung (mehrere möglich)": "Puissance solaire (plusieurs possibles)",
      "Speicher-Ladestand": "Niveau de charge de la batterie",
      "Außentemperatur": "Température extérieure",
      "Außenfeuchte": "Humidité extérieure",
      "Zusätzlich im Status anzeigen": "Afficher aussi dans l'état",
      "Fitnesswerte (mehrere möglich)": "Données de forme (plusieurs possibles)",
      "Wo anzeigen (nur Hausansicht)": "Où les afficher (vue maison uniquement)",
      "In diesem Raum": "Dans cette pièce",
      "Hintergrund": "Arrière-plan",
      "Bild": "Image",
      "Farbe 1": "Couleur 1",
      "Farbe 2": "Couleur 2",
      "Farbe 3 (freiwillig)": "Couleur 3 (facultatif)",
      "Richtung": "Direction",
      "Tempo": "Vitesse",
      "Stärke": "Intensité",
      "Abdunkeln": "Assombrir",
      "Ganzes Haus": "Toute la maison",
      "Ein Raum": "Une pièce",
      "Standard": "Par défaut",
      "Eigenes Bild": "Image personnelle",
      "Eigener Farbverlauf": "Dégradé personnel",
      "Bewegt: Polarlicht": "Animé : aurore boréale",
      "Bewegt: Seide": "Animé : soie",
      "Bewegt: Lichtstrahlen": "Animé : rayons de lumière",
      "Bewegt: Wellenlinien": "Animé : vagues",
      "Bewegt: Lichtpunkte": "Animé : points lumineux",
      "Weihnachten: Winternacht und Schnee": "Noël : nuit d'hiver et neige",
      "Auf der Hausübersicht": "Dans la vue maison",
      "In einem Raum": "Dans une pièce",
      "Beides": "Les deux",
      "PV-Anlage (nur Hausansicht)": "Installation solaire (vue maison uniquement)",
      "Wetter und Status (nur Hausansicht)": "Météo et état (vue maison uniquement)",
      "Durchsichtigere Karten und blassere Farben, dafür weniger Kontrast.": "Cartes plus transparentes et couleurs plus pâles, mais moins de contraste.",
      "Nur für „Eigenes Bild“.": "Uniquement pour « Image personnelle ».",
      "Farben gelten für den Farbverlauf und alle bewegten Hintergründe außer Weihnachten.": "Les couleurs s'appliquent au dégradé et à tous les arrière-plans animés sauf Noël.",
      "Für bewegte Hintergründe, normal sind 100 %. Ist im Gerät „Bewegung reduzieren“ eingeschaltet, stehen sie still.": "Pour les arrière-plans animés, 100 % est la valeur normale. Ils restent immobiles si « réduire les animations » est activé sur l'appareil.",
      "Leuchtkraft von Polarlicht, Seide, Lichtstrahlen und Wellenlinien, normal sind 100 %.": "Luminosité de l'aurore, de la soie, des rayons et des vagues, 100 % est la valeur normale.",
      "Für Farbverlauf und Seide.": "Pour le dégradé et la soie.",
      "Ohne Angabe wählt die Karte einen Wert, bei dem die Schrift lesbar bleibt.": "Sans indication, la carte choisit une valeur qui garde le texte lisible.",
    },
    nl: {
      "Am Griff ziehen, um etwas zu verschieben. Antippen, um festzulegen, wann es zu sehen ist.": "Sleep aan de greep om te verplaatsen. Tik op iets om te kiezen wanneer het zichtbaar is.",
      "Start auf diesem Gerät": "Start op dit apparaat",
      "Start": "Start",
      "Was beim Öffnen zuerst erscheint. Gilt nur für dieses Gerät.": "Wat bij het openen als eerste verschijnt. Geldt alleen voor dit apparaat.",
      "Letzter Ort": "Laatste plek",
      "Der Raum, in dem du zuletzt warst": "De ruimte waar je het laatst was",
      "Hausansicht": "Huisweergave",
      "Fester Raum": "Een vaste ruimte",
      "Letzten Ort merken": "Laatste plek onthouden",
      "Eine Stunde": "Eén uur",
      "Einen Tag": "Eén dag",
      "Immer": "Altijd",
      "Welcher Raum?": "Welke ruimte?",
      "Bereich": "Onderdeel",
      "Wann soll das in der Hausansicht zu sehen sein? Gilt für alle.": "Wanneer moet dit in de huisweergave te zien zijn? Geldt voor iedereen.",
      "Immer zeigen": "Altijd tonen",
      "Nur wenn es wichtig ist": "Alleen als het belangrijk is",
      "Nie zeigen": "Nooit tonen",
      "Beim Anordnen bleibt alles blass sichtbar, damit du es wiederfindest. Warnungen erscheinen trotzdem.": "Tijdens het indelen blijft alles vaag zichtbaar, zodat je het terugvindt. Waarschuwingen verschijnen altijd.",
      "Die Einstellung konnte nicht gespeichert werden.": "De instelling kon niet worden opgeslagen.",
      "Die Sonne liefert gerade Strom": "De zon levert nu stroom",
      "Es hat heute geregnet": "Het heeft vandaag geregend",
      "Es ist offen": "Het is open",
      "Ein Fenster ist offen": "Er staat een raam open",
      "Ein Licht ist an": "Er brandt een lamp",
      "Ein Rollladen ist offen": "Er staat een rolluik open",
      "Ein Schalter ist an": "Er staat een schakelaar aan",
      "Ein Raum sollte gelüftet werden": "Een ruimte moet gelucht worden",
      "Eine Batterie hat höchstens 20 %": "Een batterij heeft 20% of minder",
      "Ein Roboter fährt oder braucht Hilfe": "Een robot rijdt of heeft hulp nodig",
      "Etwas läuft gerade": "Er speelt iets",
      "Ein Schloss ist nicht verriegelt": "Een slot is niet vergrendeld",
      "Die Anlage ist scharf oder meldet Alarm": "Het alarm is ingeschakeld of gaat af",
      "Heute oder morgen steht ein Termin an": "Er is vandaag of morgen een afspraak",
      "Es steht etwas auf der Liste": "Er staat iets op de lijst",
      "Fenster nicht durch Runterwischen schließen": "Vensters niet sluiten door omlaag te vegen",
      "Blöcke im Raum nicht gleichmäßig verteilen": "Blokken in een ruimte niet gelijkmatig verdelen",
      "Sonst füllt die Karte die Spalten so, dass möglichst wenig Lücken bleiben. Schalte das hier ein, wenn du eine feste Reihenfolge willst.": "Anders vult de kaart de kolommen zo dat er weinig gaten overblijven. Zet dit aan als je een vaste volgorde wilt.",
      "Timer und Einstellungen": "Timers en instellingen",
      "Geräte in den Räumen": "Apparaten in de ruimtes",
      "Timer": "Timers",
      "{0} ist abgelaufen": "{0} is afgelopen",
      "Ziel {0}": "Doel {0}",
      "Schwenken": "Zwenken",
      "Vorwärts": "Vooruit",
      "Rückwärts": "Achteruit",
      "Aktuell": "Huidig",
      "weniger": "minder",
      "mehr": "meer",
      "bis": "tot",
      "Eigener Wert": "Eigen waarde",
      "Das ist keine Zahl.": "Dat is geen getal.",
      "Vorhersage": "Verwachting",
      "Die nächsten Stunden": "De komende uren",
      "Die nächsten Tage": "De komende dagen",
      "Gerade gibt es keine Vorhersage.": "Er is nu geen verwachting.",
      "Energie heute": "Energie vandaag",
      "Speicher geladen": "Accu geladen",
      "Speicher entladen": "Accu ontladen",
      "Selbst versorgt": "Zelfvoorzienend",
      "Seit Mitternacht, alle fünf Minuten erneuert.": "Sinds middernacht, elke vijf minuten vernieuwd.",
      "Rollläden nicht durch Wischen einstellen": "Rolluiken niet instellen door te vegen",
      "Timer, Auswahllisten und Zahlenwerte nicht zeigen": "Timers, keuzelijsten en getallen verbergen",
      "Wetterdienst": "Weerdienst",
      "Vorhersage nicht zeigen": "Verwachting verbergen",
      "Energie von heute nicht zeigen": "Energie van vandaag verbergen",
      "Kein Pop-up, wenn ein Timer abgelaufen ist": "Geen pop-up als een timer is afgelopen",
      "Laufende Timer erscheinen sonst auch in der Hausansicht.": "Anders verschijnen lopende timers ook in het huisoverzicht.",
      "Die Werte kommen aus dem Energie-Dashboard von Home Assistant. Ist keins eingerichtet, rechnet die Karte mit den Sensoren von hier.": "De waarden komen uit het energiedashboard van Home Assistant. Is dat niet ingesteld, dan rekent de kaart met de sensoren van hier.",
      "Ohne Auswahl gilt der erste gefundene Wetterdienst.": "Zonder keuze geldt de eerst gevonden weerdienst.",
      "Details zu {0}": "Details voor {0}",
      "Details, z. B. 2 Packungen": "Details, bijv. 2 pakken",
      "Speichern": "Opslaan",
      "Dieser Eintrag steht nicht mehr auf der Liste.": "Dit item staat niet meer op de lijst.",
      "Favoriten": "Favorieten",
      "Aus Favoriten entfernen": "Uit favorieten verwijderen",
      "Als Favorit merken": "Als favoriet bewaren",
      "Welchen Favoriten ersetzen? Tippe ihn an.": "Welke favoriet vervangen? Tik erop.",
      "Abbrechen": "Annuleren",
      "Farbkreis": "Kleurencirkel",
      "Eigener Weißton": "Eigen wittint",
      "Farbwert, z. B. #FF8800": "Kleurwaarde, bijv. #FF8800",
      "Diesen Farbwert kenne ich nicht. Beispiel: #FF8800": "Deze kleurwaarde ken ik niet. Voorbeeld: #FF8800",
      "Die Farbe konnte nicht gespeichert werden.": "De kleur kon niet worden opgeslagen.",
      "Aktiv": "Actief",
      "Töne sind noch aus": "Geluiden staan nog uit",
      "Einmal irgendwo antippen, dann kann dieses Gerät Töne abspielen.": "Tik één keer ergens, dan kan dit apparaat geluiden afspelen.",
      "Keine Verbindung, Werte veraltet": "Geen verbinding, waarden verouderd",
      "Farbe und Weißton ändern": "Kleur en wittint wijzigen",
      "Weißton": "Wittint",
      "Farbe": "Kleur",
      "Kerze": "Kaars",
      "Warm": "Warm",
      "Neutral": "Neutraal",
      "Tageslicht": "Daglicht",
      "Kalt": "Koud",
      "Rot": "Rood",
      "Orange": "Oranje",
      "Gelb": "Geel",
      "Grün": "Groen",
      "Türkis": "Turquoise",
      "Blau": "Blauw",
      "Lila": "Paars",
      "Pink": "Roze",
      "Modus": "Modus",
      "Modus ändern": "Modus wijzigen",
      "Voreinstellung": "Voorinstelling",
      "Lüfterstufe": "Ventilatorstand",
      "Heizen": "Verwarmen",
      "Kühlen": "Koelen",
      "Heizen/Kühlen": "Verwarmen/koelen",
      "Automatik": "Automatisch",
      "Entfeuchten": "Ontvochtigen",
      "Nur Lüften": "Alleen ventileren",
      "Knopf für Lampenfarbe ausblenden": "Knop voor lampkleur verbergen",
      "Knopf für den Klima-Modus ausblenden": "Knop voor klimaatmodus verbergen",
      "Verlaufskurven (nur Raumansicht)": "Verloopcurves (alleen kamerweergave)",
      "Kurven zeigen für": "Curves tonen voor",
      "Temperatur und Luftwerte": "Temperatuur en luchtwaarden",
      "Alle Messwerte": "Alle meetwaarden",
      "Nur ausgewählte Geräte": "Alleen gekozen apparaten",
      "Zeitraum": "Periode",
      "{0} Stunden": "{0} uur",
      "Diese immer mit Kurve zeigen": "Deze altijd met curve tonen",
      "Diese nie mit Kurve zeigen": "Deze nooit met curve tonen",
      "Sie bekommen in ihrem Raum eine eigene Kachel, egal was oben eingestellt ist, außer bei „Aus“.": "Ze krijgen een eigen tegel in hun kamer, wat er hierboven ook is ingesteld, behalve bij \"Uit\".",
      "Lautstärke der Klingel": "Volume van de deurbel",
      "Lautstärke der Warnungen": "Volume van waarschuwingen",
      "Lautstärke der anderen Töne": "Volume van de andere geluiden",
      "Warnton testen": "Waarschuwingstoon testen",
      "Ohne Auswahl so laut wie die anderen Töne.": "Zonder keuze even hard als de andere geluiden.",
      "Ohne Auswahl 100 %.": "Zonder keuze 100%.",
      "Ohne Auswahl 70 %. Stelle das Gerät selbst auf volle Lautstärke, dann bestimmen diese Regler, wie laut die Töne sind.": "Zonder keuze 70%. Zet het apparaat zelf op vol volume, dan bepalen deze schuifregelaars hoe hard de geluiden zijn.",
      "Vor dem Schalten immer nachfragen": "Altijd vragen voor het schakelen",
      "Für Geräte, die niemand aus Versehen auslösen soll, zum Beispiel ein Tor, das als Schalter eingebunden ist. „Alle Rollläden“ lässt sie aus.": "Voor apparaten die niemand per ongeluk mag bedienen, bijvoorbeeld een poort die als schakelaar is ingesteld. \"Alle rolluiken\" slaat ze over.",
      "Töne": "Geluiden",
      "Klingel": "Deurbel",
      "Eigener Ton für die Klingel": "Eigen geluid voor de deurbel",
      "Warnungen (Rauch, Wasser …)": "Waarschuwingen (rook, water …)",
      "Haushaltsgerät fertig": "Huishoudelijk apparaat klaar",
      "Andere Hinweise": "Andere meldingen",
      "Nachts nur bei Warnungen": "'s Nachts alleen bij waarschuwingen",
      "Kein Ton": "Geen geluid",
      "Ding-Dong": "Dingdong",
      "Gong": "Gong",
      "Melodie": "Melodie",
      "Sanft": "Zacht",
      "Alarmton": "Alarmtoon",
      "Eigener Ton": "Eigen geluid",
      "Töne spielen nur Dashboard-Geräte ab. Browser erlauben Töne erst, nachdem die Seite einmal angetippt wurde.": "Alleen dashboardapparaten spelen geluiden af. Browsers staan geluid pas toe nadat de pagina één keer is aangetikt.",
      "Nur für „Eigener Ton“.": "Alleen voor \"Eigen geluid\".",
      "Die Nachtzeit stellst du unter „Ruhebildschirm“ ein.": "De nachttijd stel je in onder \"Ruststand\".",
      "Türöffner": "Deuropener",
      "Schalter nach so vielen Sekunden ausschalten": "Schakelaars na dit aantal seconden uitschakelen",
      "Ohne Nachfrage öffnen": "Openen zonder bevestiging",
      "Türöffner auch in der Hausansicht zeigen": "Deuropener ook in de huisweergave tonen",
      "Erscheint als Knopf im Klingel-Fenster. Am besten ist eine Taste oder ein Skript. Einen Schalter schaltet die Karte nach kurzer Zeit wieder aus.": "Verschijnt als knop in het deurbelvenster. Een knop of script werkt het best. Een schakelaar zet de kaart na korte tijd weer uit.",
      "Tür öffnen": "Deur openen",
      "Wird geöffnet …": "Wordt geopend …",
      "Geöffnet": "Geopend",
      "Hat nicht geklappt": "Niet gelukt",
      "Temperatur auf der Uhr": "Temperatuur op de klok",
      "Luftfeuchtigkeit auf der Uhr": "Luchtvochtigheid op de klok",
      "Ohne Auswahl gilt die Außentemperatur der Karte, sonst der Wetterdienst.": "Zonder keuze geldt de buitentemperatuur van de kaart, anders de weerdienst.",
      "Nachts": "'s Nachts",
      "Wie am Tag": "Zoals overdag",
      "Dunkler": "Donkerder",
      "Rot und dunkel": "Rood en donker",
      "Nacht beginnt um": "Nacht begint om",
      "Nacht endet um": "Nacht eindigt om",
      "Nacht über einen Schalter steuern": "Nacht met een schakelaar regelen",
      "Freiwillig, zum Beispiel ein Helfer. Ist er gewählt, gelten die Uhrzeiten nicht.": "Optioneel, bijvoorbeeld een helper. Als die gekozen is, gelden de tijden niet.",
      "Lichter": "Lampen",
      "Steckdosen und Schalter": "Stopcontacten en schakelaars",
      "Rollläden": "Rolluiken",
      "Tor": "Poort",
      "Klima": "Klimaat",
      "Fenster und Türen": "Ramen en deuren",
      "Melder": "Melders",
      "Weitere Geräte": "Meer apparaten",
      "Kameras": "Camera's",
      "Roboter": "Robots",
      "Achtung: {0}": "Let op: {0}",
      "Achtung, {0} Warnungen": "Let op: {0} waarschuwingen",
      "Rauch erkannt": "Rook gedetecteerd",
      "Gas erkannt": "Gas gedetecteerd",
      "Kohlenmonoxid erkannt": "Koolmonoxide gedetecteerd",
      "Wasser erkannt": "Water gedetecteerd",
      "Alarm ausgelöst": "Alarm afgegaan",
      "Bring dich und andere zuerst in Sicherheit.": "Breng eerst jezelf en anderen in veiligheid.",
      "Verstanden": "Begrepen",
      "Warnung": "Waarschuwing",
      "seit {0}": "sinds {0}",
      "Personen": "Personen",
      "Unbekannt": "Onbekend",
      "Termine und Listen": "Afspraken en lijsten",
      "Termine": "Afspraken",
      "Heute": "Vandaag",
      "Morgen": "Morgen",
      "ganztägig": "hele dag",
      "läuft bis {0}": "tot {0}",
      "Keine Termine in den nächsten 14 Tagen.": "Geen afspraken in de komende 14 dagen.",
      "Lädt …": "Laden …",
      "Die Termine sind gerade nicht erreichbar.": "De afspraken zijn nu niet bereikbaar.",
      "Die Liste ist gerade nicht erreichbar.": "De lijst is nu niet bereikbaar.",
      "Alles erledigt": "Alles gedaan",
      "+ {0} mehr": "+ {0} meer",
      "Hinzufügen": "Toevoegen",
      "Was fehlt?": "Wat ontbreekt er?",
      "Neuer Eintrag": "Nieuw item",
      "Details (freiwillig)": "Details (optioneel)",
      "Diese als Einkaufslisten anzeigen": "Deze als boodschappenlijst tonen",
      "Zuletzt erledigt": "Laatst afgevinkt",
      "Noch offen": "Nog open",
      "{0} abhaken": "{0} afvinken",
      "{0} wieder auf die Liste": "{0} weer op de lijst",
      "{0} öffnen (Liste)": "{0} openen",
      "Warnungen": "Waarschuwingen",
      "Kein Warnfenster zeigen": "Geen waarschuwingsvenster tonen",
      "Für diese Melder kein Warnfenster": "Geen waarschuwingsvenster voor deze melders",
      "Weitere Melder mit Warnfenster": "Meer melders met waarschuwingsvenster",
      "Rauch, Gas, Kohlenmonoxid und Wasser lösen von selbst ein Warnfenster aus.": "Rook, gas, koolmonoxide en water openen vanzelf een waarschuwingsvenster.",
      "Regenmelder von Wetterstationen sind schon ausgenommen. Hier kannst du sie trotzdem hinzufügen.": "Regenmelders van weerstations zijn al uitgesloten. Je kunt ze hier toch toevoegen.",
      "Personen (nur Hausansicht)": "Personen (alleen huisweergave)",
      "Zeigen, wer zu Hause ist": "Tonen wie er thuis is",
      "Nur diese Personen": "Alleen deze personen",
      "Leer lassen, um alle zu zeigen.": "Laat leeg om iedereen te tonen.",
      "Termine und Listen (nur Hausansicht)": "Afspraken en lijsten (alleen huisweergave)",
      "Kalender": "Agenda's",
      "Einkaufs- und Aufgabenlisten": "Boodschappen- en takenlijsten",
      "Zum Beispiel Listen aus Bring.": "Bijvoorbeeld lijsten uit Bring.",
      "Musik und TV": "Muziek en tv",
      "Schlösser": "Sloten",
      "Schloss": "Slot",
      "Alarmanlage": "Alarmsysteem",
      "{0} spielt": "{0} speelt",
      "{0} spielen": "{0} spelen",
      "Nichts läuft": "Er speelt niets",
      "Spielt": "Speelt",
      "Lautstärke": "Volume",
      "Stumm": "Gedempt",
      "Quelle": "Bron",
      "ausschalten": "uitschakelen",
      "einschalten": "inschakelen",
      "nächster Titel": "volgend nummer",
      "voriger Titel": "vorig nummer",
      "abspielen": "afspelen",
      "lauter": "harder",
      "leiser": "zachter",
      "Klemmt": "Geblokkeerd",
      "Alle verriegelt": "Alles vergrendeld",
      "{0} nicht verriegelt": "{0} niet vergrendeld",
      "{0} klemmt": "{0} geblokkeerd",
      "Wird verriegelt …": "Vergrendelen …",
      "Wird entriegelt …": "Ontgrendelen …",
      "Unscharf": "Uitgeschakeld",
      "Scharf": "Ingeschakeld",
      "Scharf: zu Hause": "Ingeschakeld: thuis",
      "Scharf: abwesend": "Ingeschakeld: afwezig",
      "Scharf: Nacht": "Ingeschakeld: nacht",
      "Scharf: Urlaub": "Ingeschakeld: vakantie",
      "Wird scharf …": "Inschakelen …",
      "Wird unscharf …": "Uitschakelen …",
      "Gleich Alarm: jetzt entschärfen": "Bijna alarm: schakel nu uit",
      "Alarm!": "Alarm!",
      "Abwesend": "Afwezig",
      "Nacht": "Nacht",
      "Urlaub": "Vakantie",
      "Entschärfen": "Uitschakelen",
      "Nächster Termin": "Volgende afspraak",
      "Kein Termin": "Geen afspraak",
      "voriger Monat": "vorige maand",
      "nächster Monat": "volgende maand",
      "Keine Termine an diesem Tag.": "Geen afspraken op deze dag.",
      "Kalender anzeigen als": "Agenda's tonen als",
      "Die nächsten fünf Termine": "De volgende vijf afspraken",
      "Die nächsten fünf Termine mit Ort": "De volgende vijf afspraken met locatie",
      "Nur der nächste Termin (kompakt)": "Alleen de volgende afspraak (compact)",
      "Ganzer Monat": "Hele maand",
      "Listen anzeigen als": "Lijsten tonen als",
      "Mit Einträgen": "Met items",
      "Nur die Anzahl (kompakt)": "Alleen het aantal (compact)",
      "Musik und Fernseher (nur Hausansicht)": "Muziek en televisie (alleen huisweergave)",
      "Laufende Geräte nicht in der Hausansicht zeigen": "Spelende apparaten niet in de huisweergave tonen",
      "Ruhebildschirm": "Ruststand",
      "Nie": "Nooit",
      "nach {0} min": "na {0} min",
      "Uhr und Wetter anzeigen, wenn niemand tippt": "Klok en weer tonen als niemand tikt",
      "Nach {0} min ohne Berührung erscheint eine Uhr mit Wetter.": "Na {0} min zonder aanraking verschijnt een klok met het weer.",
      "Erscheint nur auf Dashboard-Geräten. Ein Tippen bringt das Dashboard zurück. Klingel und Warnungen gehen immer vor.": "Verschijnt alleen op dashboardapparaten. Een tik brengt het dashboard terug. Deurbel en waarschuwingen gaan altijd voor.",
      "Haushaltsgeräte": "Huishoudelijke apparaten",
      "Läuft": "Bezig",
      "noch {0}": "nog {0}",
      "{0} ist fertig": "{0} is klaar",
      "Hinweise": "Meldingen",
      "Hinweise und Pop-ups": "Meldingen en pop-ups",
      "1 Gerät": "1 apparaat",
      "{0} Geräte": "{0} apparaten",
      "1 verfügbar": "1 beschikbaar",
      "{0} verfügbar": "{0} beschikbaar",
      "Updates": "Updates",
      "Nicht erreichbare Geräte": "Onbereikbare apparaten",
      "Update verfügbar": "Update beschikbaar",
      "{0} Updates verfügbar": "{0} updates beschikbaar",
      "1 Gerät ist nicht erreichbar": "1 apparaat is niet bereikbaar",
      "{0} Geräte sind nicht erreichbar": "{0} apparaten zijn niet bereikbaar",
      "und {0} weitere": "en nog {0}",
      "Ansehen": "Bekijken",
      "Seit mindestens 15 Minuten ohne Verbindung.": "Al minstens 15 minuten geen verbinding.",
      "Alle Geräte sind erreichbar.": "Alle apparaten zijn bereikbaar.",
      "Alles ist aktuell.": "Alles is up-to-date.",
      "Dashboard-Gerät": "Dashboardapparaat",
      "Dashboard-Gerät an: Klingel und Hinweise öffnen sich hier von selbst als Pop-up.": "Dashboardapparaat aan: deurbel en meldingen openen hier vanzelf als pop-up.",
      "Dashboard-Gerät aus: Hier erscheinen keine Pop-ups für Klingel und Hinweise. Gedacht zum Beispiel für ein Tablet an der Wand.": "Dashboardapparaat uit: hier verschijnen geen pop-ups voor deurbel en meldingen. Bedoeld voor bijvoorbeeld een tablet aan de muur.",
      "Pop-up testen": "Pop-up testen",
      "Die Waschmaschine": "De wasmachine",
      "Pop-ups erscheinen nur auf Dashboard-Geräten": "Pop-ups verschijnen alleen op dashboardapparaten",
      "Nicht erreichbare Geräte nicht zeigen": "Onbereikbare apparaten niet tonen",
      "Diese Geräte nie als Ausfall melden": "Deze apparaten nooit als onbereikbaar melden",
      "Updates nicht zeigen": "Updates niet tonen",
      "Restzeit von Haushaltsgeräten nicht zeigen": "Resterende tijd van huishoudelijke apparaten niet tonen",
      "Kein Pop-up, wenn ein Haushaltsgerät fertig ist": "Geen pop-up als een huishoudelijk apparaat klaar is",
      "Kein Pop-up bei nicht erreichbaren Geräten": "Geen pop-up bij onbereikbare apparaten",
      "Pop-up bei neuen Updates": "Pop-up bij nieuwe updates",
      "Pop-ups erscheinen nur auf Geräten, die du neben „Effekte“ als Dashboard-Gerät einschaltest.": "Pop-ups verschijnen alleen op apparaten die je naast \"Effecten\" als dashboardapparaat inschakelt.",
      "Zum Beispiel ein Drucker, der meistens aus ist.": "Bijvoorbeeld een printer die meestal uit staat.",
      "Klingeln erkennt die Karte meist von selbst. Das Fenster erscheint auf Geräten, die du neben „Effekte“ als Dashboard-Gerät einschaltest.": "De kaart herkent deurbellen meestal vanzelf. Het venster verschijnt op apparaten die je naast \"Effecten\" als dashboardapparaat inschakelt.",
      "Es klingelt": "Er wordt aangebeld",
      "Klingel testen": "Deurbel testen",
      "Kamera öffnen": "Camera openen",
      "Nur ein Test": "Alleen een test",
      "Einstellungen für dieses Gerät": "Instellingen voor dit apparaat",
      "Türklingel": "Deurbel",
      "Weitere Klingeln": "Meer deurbellen",
      "Kamera zur Klingel": "Camera bij de deurbel",
      "Nur nötig, wenn die Kamera nicht zum selben Gerät wie die Klingel gehört.": "Alleen nodig als de camera niet bij hetzelfde apparaat hoort als de deurbel.",
      "Autos": "Auto's",
      "Auto": "Auto",
      "{0} Reichweite": "{0} bereik",
      "Tank {0}": "Tank {0}",
      "Tank": "Tank",
      "Lädt": "Laadt",
      "Lädt, noch {0}": "Laadt, nog {0}",
      "Angesteckt": "Aangesloten",
      "Verriegelt": "Vergrendeld",
      "Nicht verriegelt": "Niet vergrendeld",
      "Verriegeln": "Vergrendelen",
      "Entriegeln": "Ontgrendelen",
      "Moment …": "Moment …",
      "Klima an": "Airco aan",
      "Klima aus": "Airco uit",
      "Zu Hause": "Thuis",
      "Unterwegs": "Onderweg",
      "Türen und Klappen": "Deuren en kleppen",
      "Steuern": "Bediening",
      "Werte": "Waarden",
      "Autos (nur Hausansicht)": "Auto's (alleen huisweergave)",
      "Weitere Autos": "Meer auto's",
      "Autos nicht in der Hausansicht zeigen": "Auto's niet in de huisweergave tonen",
      "Gängige Auto-Integrationen erkennt die Karte von selbst. Fehlt dein Auto, wähle hier sein Gerät.": "De kaart herkent gangbare auto-integraties vanzelf. Ontbreekt jouw auto, kies hier dan het apparaat.",
      "Szenen": "Scènes",
      "{0} Szenen": ["{0} scène","{0} scènes"],
      "alle {0} Szenen": ["{0} scène","alle {0} scènes"],
      "Saugt": "Zuigt",
      "Mäht": "Maait",
      "In der Station": "In het station",
      "Bereit": "Klaar",
      "Pausiert": "Gepauzeerd",
      "Fährt zurück": "Rijdt terug",
      "Braucht Hilfe": "Heeft hulp nodig",
      "Startet …": "Start …",
      "Hält an …": "Stopt …",
      "starten": "starten",
      "pausieren": "pauzeren",
      "zur Station schicken": "naar het station sturen",
      "{0} unterwegs": "{0} bezig",
      "{0} braucht Hilfe": ["{0} heeft hulp nodig","{0} hebben hulp nodig"],
      "{0} braucht Hilfe|Gerät": "{0} heeft hulp nodig",
      "Alle in der Station": "Alle in het station",
      "Keiner unterwegs": "Geen bezig",
      "Gestartet": "Gestart",
      "Schnellzugriff": "Snelle toegang",
      "Schnellzugriff (nur Hausansicht)": "Snelle toegang (alleen huisweergave)",
      "Eigene Knöpfe (mehrere möglich)": "Eigen knoppen (meerdere mogelijk)",
      "Ohne Nachfrage starten": "Starten zonder bevestiging",
      "Zum Beispiel Szenen, Skripte, Lampen oder Steckdosen.": "Bijvoorbeeld scènes, scripts, lampen of stopcontacten.",
      "Skripte und Tasten starten dann schon beim ersten Tippen. Szenen tun das immer, außer es stecken Tore, Türen oder Schlösser darin.": "Scripts en knoppen starten dan al bij de eerste tik. Scènes doen dat altijd, behalve als er poorten, deuren of sloten in zitten.",
      "alle {0}": "alle {0}",
      "{0} Kameras": ["{0} camera","{0} camera's"],
      "Kein Bild": "Geen beeld",
      "Livebild wird geladen …": "Livebeeld wordt geladen …",
      "Live": "Live",
      "{0}, Kamera öffnen": "{0}, camera openen",
      "Personalisieren (freiwillig)": "Personaliseren (optioneel)",
      "Aussehen und Hintergrund": "Uiterlijk en achtergrond",
      "Kameras (nur Hausansicht)": "Camera's (alleen huisweergave)",
      "Räume und Geräte ausblenden": "Ruimtes en apparaten verbergen",
      "Angepinnte Kameras (bis zu 4)": "Vastgezette camera's (maximaal 4)",
      "Kameras nicht in der Hausansicht zeigen": "Camera's niet in de huisweergave tonen",
      "Diese erscheinen direkt mit Bild, in der gewählten Reihenfolge. Alle anderen öffnest du über „Kameras“.": "Deze verschijnen direct met beeld, in de gekozen volgorde. Alle andere open je via \"Camera's\".",
      "Solar": "Zonne-energie",
      "Netz": "Net",
      "Hausverbrauch": "Huisverbruik",
      "Speicher": "Accu",
      "Netzbezug": "Van het net",
      "Einspeisung": "Naar het net",
      "Ladestand": "Laadniveau",
      "Speicher lädt": "Accu laadt",
      "Speicher entlädt": "Accu ontlaadt",
      "Solar jetzt": "Zon nu",
      "Hausverbrauch ca.": "Huis (ca.)",
      "PV-Anlage": "Zonnepanelen",
      "Außen": "Buiten",
      "Feuchte": "Vochtigheid",
      "Wind": "Wind",
      "Regen heute": "Regen vandaag",
      "Wetter": "Weer",
      "Status": "Status",
      "Am Griff ziehen, um etwas zu verschieben.": "Sleep aan de greep om iets te verplaatsen.",
      "Ohne Raum": "Geen ruimte",
      "Weitere Räume": "Meer ruimtes",
      "Räume": "Ruimtes",
      "{0} Räume": ["{0} ruimte","{0} ruimtes"],
      "kein Messwert": "geen meting",
      "Nicht erreichbar": "Niet bereikbaar",
      "Öffnet …": "Gaat open …",
      "Schließt …": "Gaat dicht …",
      "Zu": "Dicht",
      "Offen": "Open",
      "{0} offen": "{0} open",
      "{0} offen|Fenster": "{0} open",
      "{0} offen|Liste": "{0} open",
      "{0} zu": "{0} dicht",
      "Rollladen offen": "Rolluik open",
      "Rollladen zu": "Rolluik dicht",
      "Rollläden zu": "Rolluiken dicht",
      "{0} Rollläden offen": ["{0} rolluik open","{0} rolluiken open"],
      "{0} von {1} Rollläden offen": "{0} van {1} rolluiken open",
      "{0} Fenster offen": ["{0} raam open","{0} ramen open"],
      "{0} Fenster/Türen offen": ["{0} raam/deur open","{0} ramen/deuren open"],
      "Fenster zu": "Ramen dicht",
      "Fenster/Türen zu": "Ramen/deuren dicht",
      "An": "Aan",
      "Aus": "Uit",
      "Nochmal tippen": "Nogmaals tikken",
      "Starten": "Starten",
      "öffnen": "openen",
      "anhalten": "stoppen",
      "schließen": "sluiten",
      "kälter": "kouder",
      "wärmer": "warmer",
      "Erkannt": "Gedetecteerd",
      "Ruhig": "Rustig",
      "Luftfeuchte": "Luchtvochtigheid",
      "Feinstaub": "Fijnstof",
      " · lüften": " · ventileren",
      "Alle Lichter aus": "Alle lampen uit",
      "Alle Lichter aus ({0})": "Alle lampen uit ({0})",
      "Lichter wieder an": "Lampen weer aan",
      "Rollläden auf": "Rolluiken open",
      "Rollladen auf": "Rolluik open",
      "Rollläden zu|Knopf": "Rolluiken sluiten",
      "Rollladen zu|Knopf": "Rolluik sluiten",
      "{0} Feuchte": "{0} vochtigheid",
      "Raumluft": "Binnenlucht",
      "Akkus": "Batterijen",
      "Niedrigster {0}": "Laagste {0}",
      "Niedrigste {0}": "Laagste {0}",
      "Weitere Sensoren": "Meer sensoren",
      "{0} Werte": ["{0} waarde","{0} waarden"],
      "Fitness": "Fitness",
      "Zurück zur Hausübersicht": "Terug naar het huisoverzicht",
      "Diesem Raum sind noch keine Geräte zugeordnet. Sobald du in Home Assistant eins zuweist, erscheint es hier.": "Aan deze ruimte zijn nog geen apparaten toegewezen. Zodra je er in Home Assistant een toewijst, verschijnt het hier.",
      "Fenster": "Ramen",
      "Alle zu": "Alles dicht",
      "{0} an": "{0} aan",
      "Alle aus": "Alles uit",
      "Alle offen": "Alles open",
      "{0} von {1} offen": "{0} van {1} open",
      "Schalter": "Schakelaars",
      "Heizung": "Verwarming",
      "Batterien": "Batterijen",
      "Überblick": "Overzicht",
      "Kategorien": "Categorieën",
      "Unser Haus": "Ons huis",
      "{0} Lichter an": ["{0} lamp aan","{0} lampen aan"],
      "Licht aus": "Lampen uit",
      "{0} Schalter an": ["{0} schakelaar aan","{0} schakelaars aan"],
      "Schalter aus": "Schakelaars uit",
      "{0} öffnen": "{0} openen",
      "Schließen": "Sluiten",
      "Wähle einen Sensor, um sein Diagramm zu sehen.": "Kies een sensor om de grafiek te zien.",
      "Diesen Raum gibt es in Home Assistant nicht mehr. Wähle im Karteneditor einen anderen.": "Deze ruimte bestaat niet meer in Home Assistant. Kies een andere in de kaarteditor.",
      "Wähle im Karteneditor einen Raum aus.": "Kies een ruimte in de kaarteditor.",
      "Hallo {0}": "Hallo {0}",
      "Zurücksetzen": "Resetten",
      "Fertig": "Klaar",
      "Effekte": "Effecten",
      "Automatisch": "Automatisch",
      "Automatisch (sparsam)": "Automatisch (zuinig)",
      "Sparsam": "Zuinig",
      "Voll": "Volledig",
      "Gilt nur für dieses Gerät": "Geldt alleen voor dit apparaat",
      "Anordnen": "Indelen",
      "Die Anordnung konnte nicht gespeichert werden.": "De indeling kon niet worden opgeslagen.",
      "{0} verschieben, mit Pfeiltasten": "{0} verplaatsen met de pijltoetsen",
      "Noch kein letzter Lichtzustand bekannt.": "Nog geen vorige lampstand bekend.",
      "Keine Konfiguration": "Geen configuratie",
      "Baut das Dashboard für einen Raum oder das ganze Haus automatisch.": "Bouwt automatisch het dashboard voor een ruimte of het hele huis.",
      "Ansicht": "Weergave",
      "Raum": "Ruimte",
      "Eigener Titel": "Eigen titel",
      "Diese Geräte nie anzeigen": "Deze apparaten nooit tonen",
      "Diese Räume ausblenden (nur Hausansicht)": "Deze ruimtes verbergen (alleen huisweergave)",
      "Begrüßung „Hallo …“ ausblenden": "Begroeting \"Hallo …\" verbergen",
      "Weicher Look": "Zachte look",
      "Solarleistung (mehrere möglich)": "Zonnevermogen (meerdere mogelijk)",
      "Speicher-Ladestand": "Laadniveau van de accu",
      "Außentemperatur": "Buitentemperatuur",
      "Außenfeuchte": "Buitenvochtigheid",
      "Zusätzlich im Status anzeigen": "Ook in de status tonen",
      "Fitnesswerte (mehrere möglich)": "Fitnesswaarden (meerdere mogelijk)",
      "Wo anzeigen (nur Hausansicht)": "Waar tonen (alleen huisweergave)",
      "In diesem Raum": "In deze ruimte",
      "Hintergrund": "Achtergrond",
      "Bild": "Afbeelding",
      "Farbe 1": "Kleur 1",
      "Farbe 2": "Kleur 2",
      "Farbe 3 (freiwillig)": "Kleur 3 (optioneel)",
      "Richtung": "Richting",
      "Tempo": "Snelheid",
      "Stärke": "Sterkte",
      "Abdunkeln": "Verduisteren",
      "Ganzes Haus": "Hele huis",
      "Ein Raum": "Eén ruimte",
      "Standard": "Standaard",
      "Eigenes Bild": "Eigen afbeelding",
      "Eigener Farbverlauf": "Eigen kleurverloop",
      "Bewegt: Polarlicht": "Bewegend: noorderlicht",
      "Bewegt: Seide": "Bewegend: zijde",
      "Bewegt: Lichtstrahlen": "Bewegend: lichtstralen",
      "Bewegt: Wellenlinien": "Bewegend: golflijnen",
      "Bewegt: Lichtpunkte": "Bewegend: lichtpunten",
      "Weihnachten: Winternacht und Schnee": "Kerst: winternacht en sneeuw",
      "Auf der Hausübersicht": "In het huisoverzicht",
      "In einem Raum": "In een ruimte",
      "Beides": "Beide",
      "PV-Anlage (nur Hausansicht)": "Zonnepanelen (alleen huisweergave)",
      "Wetter und Status (nur Hausansicht)": "Weer en status (alleen huisweergave)",
      "Durchsichtigere Karten und blassere Farben, dafür weniger Kontrast.": "Doorzichtigere kaarten en blekere kleuren, maar minder contrast.",
      "Nur für „Eigenes Bild“.": "Alleen voor \"Eigen afbeelding\".",
      "Farben gelten für den Farbverlauf und alle bewegten Hintergründe außer Weihnachten.": "De kleuren gelden voor het kleurverloop en alle bewegende achtergronden behalve Kerst.",
      "Für bewegte Hintergründe, normal sind 100 %. Ist im Gerät „Bewegung reduzieren“ eingeschaltet, stehen sie still.": "Voor bewegende achtergronden, normaal is 100%. Ze staan stil als \"beweging verminderen\" op het apparaat aanstaat.",
      "Leuchtkraft von Polarlicht, Seide, Lichtstrahlen und Wellenlinien, normal sind 100 %.": "Helderheid van noorderlicht, zijde, lichtstralen en golflijnen, normaal is 100%.",
      "Für Farbverlauf und Seide.": "Voor kleurverloop en zijde.",
      "Ohne Angabe wählt die Karte einen Wert, bei dem die Schrift lesbar bleibt.": "Zonder waarde kiest de kaart een waarde waarbij de tekst leesbaar blijft.",
    },
  };
  let lang = "de";
  const useLang = (hass) => {
    const l = String(hass?.locale?.language || hass?.language || document.documentElement.lang || "en").slice(0, 2).toLowerCase(), next = l === "de" || TEXT[l] ? l : "en";
    return next !== lang && ((lang = next), true);
  };
  const tr = (de, ...v) => {
    const x = (TEXT[lang]?.[de] ?? (lang !== "de" && TEXT.en[de])) || de.split("|")[0];
    return (Array.isArray(x) ? x[Number(v[0]) === 1 || (lang === "fr" && Number(v[0]) === 0) ? 0 : 1] : x).replace(/\{(\d)\}/g, (_, i) => v[i]);
  };
  const spaced = () => lang === "de" || lang === "fr"; // Leerzeichen vor dem Prozentzeichen
  const percent = (n) => `${n}${spaced() ? "\u00a0" : ""}%`;

  // ---------------------------------------------------------------- Regeln
  const CATEGORY = {
    light: "lights",
    switch: "switches", input_boolean: "switches", fan: "switches", humidifier: "switches",
    button: "switches", input_button: "switches", script: "switches", scene: "scenes",
    cover: "covers",
    climate: "climate", water_heater: "climate",
    media_player: "media", lock: "locks", vacuum: "robots", lawn_mower: "robots", camera: "cameras",
    alarm_control_panel: "alarms", siren: "more", valve: "more",
    timer: "helpers", select: "helpers", input_select: "helpers", number: "helpers", input_number: "helpers", input_datetime: "helpers",
  };
  const TIMER = new Map(); // letzter Stand jedes Timers, um das Ablaufen zu bemerken
  // Befehle für Saug- und Mähroboter: Knopf → [Aktion in Home Assistant, dafür nötige Fähigkeit]
  const ROBOT = {
    vacuum: { start: ["start", 8192], pause: ["pause", 4], stop: ["stop", 8], home: ["return_to_base", 16], text: "Saugt", ic: "robot" },
    lawn_mower: { start: ["start_mowing", 1], pause: ["pause", 2], stop: ["stop", 8], home: ["dock", 4], text: "Mäht", ic: "mower" },
  };
  // Auto-Integrationen: eingebaute und verbreitete aus der Community
  const CARS = new Set(["tesla_fleet", "teslemetry", "tessie", "tesla_custom", "volvo", "renault", "skoda", "myskoda", "subaru", "starline", "volkswagencarnet", "volkswagen_we_connect_id", "audiconnect", "cupra_we_connect", "pycupra", "seatconnect", "cardata", "mbapi2020", "kia_uvo", "fordpass", "toyota", "polestar_api", "mg_saic", "smarthashtag", "porscheconnect", "nissan_connect", "rivian"]);
  // Jede Integration nennt ihre Werte anders. Gesucht wird in Kennung und Name; das beste Ergebnis gewinnt.
  const CAR = {
    soc: { unit: /^%$/, yes: /state of charge|\bsoc\b|battery (level|percent|charge level)|batterie|akku|lade(zu)?stand|ev battery|usable/, no: /target|\bmin|max|limit|12 ?v|\bcar battery|aux|health|soh|starter|key|ziel|capacity|profil|predicted|trip|state of health/, dc: "battery" },
    range: { unit: /^(km|mi)$/, yes: /range|reichweite|autonom|distance to empty|elveh/, no: /added|after|target|ziel|adblue|\boil|service|ideal|\bmax|full|speed|trip|last|inspection|gps/, prefer: /battery|electric|\bev\b|elektr/, less: /\best|\bac\b|during|fuel|combustion|gas/ },
    fuel: { unit: /^(%|L|gal)$/, yes: /fuel|tank|kraftstoff|benzin|diesel/, no: /consum|average|verbrauch|economy|trip|adblue|range/ },
  };
  const NOT_BODY = /charg|cable|kabel|speed|port|latch|plug|lade/; // Ladeklappe und Kabel sind keine Türen
  // Zuletzt gesehener Stand jeder Klingel. Gilt für die ganze Seite, damit ein Klingeln nur einmal erscheint.
  // Haushaltsgeräte: Sensoren für Restzeit und Zustand, je nach Hersteller anders benannt
  const WASH = { time: /^(program_finish_time|finish|remaining_time|remain|completion_time|end_time|time_left)$/, state: /^(operation_state|status|current_state|(washer|dryer|dishwasher|oven)_(machine_)?state|appliance_state)$/ };
  const WASH_BY = new Set(["home_connect", "miele", "lg_thinq", "smartthings", "whirlpool", "electrolux"]);
  const PHASE = [["bad", /^(error|failure|alarm|actionrequired|program_interrupted|hard_stop_or_error|power_fail(ure)?|exception)$/], ["done", /^(finished|program_ended|end_of_cycle|complete|completed|done|end|cook_complete)$/], ["pause", /^(paused?|rinse_hold)$/],
    ["idle", /^(off|idle|inactive|ready|ready_to_start|stop|standby|not_connected|power_o(n|ff)|initial|initializing|on|sleep|aborting|cancel|programmed|reserved|reservation|waiting_to_start|delay.*|smart_delay|setting|setdate|preference|firmware|fota|lock|demo_mode|life_test|service.*|factory.*|smart_grid_pause)$/]];
  const MACH = new Map(), READY = new Map(); // letzter Stand je Gerät, und wann es fertig wurde
  const OUT_FOR = 9e5; // so lange muss ein Gerät weg sein, bis es als Ausfall gilt
  const RANG = new Map(), RING_FOR = 60000;
  // Melder, die ein Warnfenster auslösen. Kohlendioxid gehört nicht dazu: Das ist ein Messwert für die Luft, kein Alarm.
  const DANGER = { smoke: ["Rauch erkannt", "flame"], gas: ["Gas erkannt", "warn"], carbon_monoxide: ["Kohlenmonoxid erkannt", "warn"], moisture: ["Wasser erkannt", "drop"] };
  const SEEN = new Set(); // Warnungen, die jemand bestätigt hat, bis der Melder wieder ruhig ist
  const PRESS = new Set(["button", "input_button", "script", "scene"]);
  const DETECTORS = new Set(["door", "window", "garage_door", "opening", "motion", "occupancy", "presence", "smoke", "gas", "moisture", "carbon_monoxide"]);
  const OPENINGS = new Set(["door", "window", "garage_door", "opening"]);
  const AIR = ["carbon_dioxide", "humidity", "temperature", "pm25", "pm10", "volatile_organic_compounds", "volatile_organic_compounds_parts"];
  // Deren Temperaturen sind Gerätetemperaturen, keine Raumluft.
  const NOT_ROOM_AIR = new Set(["synology_dsm", "systemmonitor", "mobile_app", "qnap", "glances", "proxmoxve"]);

  const SECTION = {
    scenes: ["Szenen", "spark", "blue"],
    lights: ["Lichter", "bulb", "amber"],
    switches: ["Steckdosen und Schalter", "plug", "green"],
    covers: ["Rollläden", "blind", "blue"],
    gates: ["Tor", "door", "orange"],
    climate: ["Klima", "thermo", "red"],
    windows: ["Fenster und Türen", "door", "green"],
    detectors: ["Melder", "air", "green"],
    robots: ["Roboter", "robot", "green"],
    machines: ["Haushaltsgeräte", "washer", "blue"],
    cars: ["Autos", "car", "blue"],
    cameras: ["Kameras", "camera", "blue"],
    media: ["Musik und TV", "music", "blue"],
    locks: ["Schlösser", "lock", "green"],
    alarms: ["Alarmanlage", "shield", "green"],
    more: ["Weitere Geräte", "dots", "blue"],
    helpers: ["Timer und Einstellungen", "timer", "blue"],
  };
  // Alarmanlage: Zustand → Text und Farbe. Scharfschalten: [Fähigkeit, Aktion, Knopf, Symbol]
  const ALARM = { disarmed: ["Unscharf", ""], armed_home: ["Scharf: zu Hause", "green"], armed_away: ["Scharf: abwesend", "green"], armed_night: ["Scharf: Nacht", "green"], armed_vacation: ["Scharf: Urlaub", "green"], armed_custom_bypass: ["Scharf", "green"], arming: ["Wird scharf …", "orange"], disarming: ["Wird unscharf …", "orange"], pending: ["Gleich Alarm: jetzt entschärfen", "orange"], triggered: ["Alarm!", "red"] };
  const ARM = [[1, "alarm_arm_home", "Zu Hause", "home"], [2, "alarm_arm_away", "Abwesend", "lock"], [4, "alarm_arm_night", "Nacht", "moon"], [32, "alarm_arm_vacation", "Urlaub", "sun"]];

  const P = {
    snow: '<path d="M12 3v18M4.200 7.500l15.600 9M19.800 7.500l-15.600 9M9.500 4.500 12 7l2.500-2.500M9.500 19.500 12 17l2.500 2.500"/>',
    bolt: '<path d="M13 3 5.500 13.500H11L10 21l8-11h-5.500Z"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.300 0 2-.9 2-1.900 0-1.300-1-1.600-1-2.700 0-1 .8-1.900 2-1.900h2.500A3.500 3.500 0 0 0 21 11c0-4.500-4-8-9-8ZM7.500 12v.01M9.500 8v.01M14.500 8v.01"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9M15 5v4M9 15v4"/>',
    bulb: '<path d="M9 18h6M10 21h4M8.5 14.5A6 6 0 1 1 15.5 14.5c-.6.5-1 1.200-1 2h-5c0-.8-.4-1.500-1-2Z"/>',
    plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0ZM12 17v4"/>',
    blind: '<path d="M3 4h18M5 4v16h14V4M5 8h14M5 12h14M5 16h14"/>',
    thermo: '<path d="M14 14.500V5a2 2 0 1 0-4 0v9.500a4 4 0 1 0 4 0ZM12 9v8"/>',
    door: '<path d="M6 21V4h12v17M3 21h18M14.500 12v1"/>',
    cloud: '<path d="M7 18a4 4 0 0 1-.5-8 6 6 0 0 1 11.300 1.200A3.500 3.500 0 0 1 17.500 18Z"/>',
    battery: '<path d="M8 6h8v15H8ZM10.500 3h3v3h-3Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M19 5l-1.700 1.700M6.700 17.300 5 19"/>',
    grid: '<path d="M8 21 11 3h2l3 18M6 8h12M7 13h10M9.500 13l5 5M14.500 13l-5 5"/>',
    window: '<path d="M5 3h14v18H5ZM12 3v18M5 12h14"/>',
    home: '<path d="M4 11 12 4l8 7v9H4Z"/>',
    air: '<path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7"/>',
    drop: '<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11Z"/>',
    pulse: '<path d="M3 12h4l2.500-6 4 12 2.500-6h5"/>',
    heart: '<path d="M12 20S4 15 4 9.500A4.300 4.300 0 0 1 12 7.500 4.300 4.300 0 0 1 20 9.500C20 15 12 20 12 20Z"/>',
    moon: '<path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500Z"/>',
    flame: '<path d="M12 3c1 4 5 5.500 5 10.500a5 5 0 0 1-10 0c0-2 1-3.500 2-4.500.5 1.500 1.500 2 1.500 2C10.500 8 11 5 12 3Z"/>',
    walk: '<circle cx="13" cy="4.500" r="1.800"/><path d="M9 21l2.500-6-2-3L11 8l3 1 2 3h2.500M11.500 15l3 2 1 4M11 8l-3.500 2L7 13"/>',
    move: '<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
    grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="3"/>',
    dots: '<rect x="4" y="4" width="6" height="6" rx="1.500"/><rect x="14" y="4" width="6" height="6" rx="1.500"/><rect x="4" y="14" width="6" height="6" rx="1.500"/><rect x="14" y="14" width="6" height="6" rx="1.500"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    power: '<path d="M12 3v8M6.500 7a8 8 0 1 0 11 0"/>',
    play: '<path d="M8 5v14l11-7Z"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>',
    spark: '<path d="M11 4c.8 4.500 2.500 6.200 7 7-4.500.8-6.200 2.500-7 7-.8-4.500-2.500-6.200-7-7 4.500-.8 6.200-2.500 7-7Z"/><path d="M19 16v4M17 18h4"/>',
    car: '<path d="M4 16.500v-3.700L6 7.500A2 2 0 0 1 7.900 6h8.200A2 2 0 0 1 18 7.500l2 5.300v3.700Z"/><path d="M4.500 12h15M7.500 14.500h1M15.500 14.500h1M6 16.500v2M18 16.500v2"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    unlock: '<rect x="5" y="11" width="14" height="9" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 7.600-1.800"/>',
    road: '<path d="M8 4 4 20M16 4l4 16M12 5v2.500M12 10.500v3M12 16.500V20"/>',
    update: '<path d="M12 4v11M7.500 10.500 12 15l4.500-4.500M5 19.500h14"/>',
    timer: '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 13.500V9.500M9.500 3h5"/>',
    fan: '<circle cx="12" cy="12" r="1.800"/><path d="M12 10.200c-3-1-3.500-6.700.5-6.700 3 0 3.500 3 1.200 7.300M13.800 12c1-3 6.700-3.500 6.700.5 0 3-3 3.500-7.300 1.200M12 13.800c3 1 3.500 6.700-.5 6.700-3 0-3.500-3-1.200-7.300M10.200 12c-1 3-6.700 3.500-6.700-.5 0-3 3-3.500 7.300-1.200"/>',
    unplug: '<path d="M3 3l18 18M9 3.500V7M15 3.500V8M7 8.500V11a5 5 0 0 0 7.800 4.100M17 12V8h-5M12 16v5"/>',
    washer: '<rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="12" cy="13.500" r="4.500"/><path d="M7.500 6.200h2M15.500 6.200h1"/>',
    warn: '<path d="M12 4 2.500 20h19ZM12 10v4.500M12 17.300v.2"/>',
    calendar: '<rect x="4" y="5.500" width="16" height="14.500" rx="3"/><path d="M4 10h16M8.500 3.500v4M15.500 3.500v4"/>',
    tasks: '<path d="M10.500 6.500H20M10.500 12H20M10.500 17.500H20"/><path d="m3.500 6.500 1.300 1.300L7.300 5.300M3.500 12l1.300 1.300 2.500-2.500M3.500 17.500l1.300 1.300 2.500-2.500"/>',
    cart: '<path d="M3 4.500h2.500l2.200 10.500h10l2-7.500H6.300"/><circle cx="9" cy="19" r="1.400"/><circle cx="16.500" cy="19" r="1.400"/>',
    check: '<path d="m5 12.500 4.500 4.500L19 7.500"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.6-4 3.500-6 7.500-6s6.900 2 7.500 6"/>',
    music: '<path d="M9 18V6l10-2v11.500"/><circle cx="6.500" cy="18" r="2.500"/><circle cx="16.500" cy="15.500" r="2.500"/>',
    tv: '<rect x="3" y="5" width="18" height="12" rx="2.500"/><path d="M8 20.500h8"/>',
    sound: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4.500 4.500 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>',
    mute: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM16 9.500l5 5M21 9.500l-5 5"/>',
    skip: '<path d="M6 5.500v13l9-6.500ZM18 5.500v13"/>',
    skipback: '<path d="M18 5.500v13L9 12ZM6 5.500v13"/>',
    shield: '<path d="M12 3.500 5 6v5.500c0 4.500 3 7.500 7 9 4-1.500 7-4.500 7-9V6ZM9 12l2.200 2.200L15 10"/>',
    bell: '<path d="M6 16.500V11a6 6 0 0 1 12 0v5.500l1.500 1.500h-15ZM10 20.500a2.200 2.200 0 0 0 4 0"/>',
    eye: '<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12Z"/><circle cx="12" cy="12" r="2.800"/>',
    eyeoff: '<path d="M4 4l16 16M9.500 5.900A9 9 0 0 1 12 5.500c6 0 9.500 6.500 9.500 6.500a17 17 0 0 1-3 3.700M6.200 7.700A16.500 16.500 0 0 0 2.500 12S6 18.500 12 18.500a9 9 0 0 0 4-.950"/>',
    tune: '<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>',
    robot: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="9" r="2.500"/><path d="M5.500 16.500h13"/>',
    mower: '<path d="M3 15.500V13a6 6 0 0 1 6-6h6.500a5 5 0 0 1 5 5v3.500h-2M3 15.500h9.500"/><circle cx="15.500" cy="15.500" r="3"/><path d="M12 7V4.500M4 21v-2M8 21v-2M12 21v-1M19 21v-1"/>',
    pause: '<path d="M9 7v10M15 7v10" stroke-width="3"/>',
    camera: '<rect x="3" y="6" width="12" height="12" rx="3"/><path d="M15 11l6-3.500v9L15 13"/>',
    up: '<path d="M12 7l6 9H6Z" fill="currentColor"/>',
    down: '<path d="M12 17 6 8h12Z" fill="currentColor"/>',
    stop: '<path d="M8 8h8v8H8Z" fill="currentColor"/>',
    pencil: '<path d="M5 19l1-4L16 5l3 3L9 18Z"/><path d="M14 7l3 3"/>',
    plus: '<path d="M12 6v12M6 12h12"/>',
    minus: '<path d="M6 12h12"/>',
  };
  const PV = { solar: ["Solar", "sun", "amber", ["solar"]], grid: ["Netz", "grid", "red", ["grid_import", "grid_export"]], home: ["Hausverbrauch", "home", "blue", ["solar", "grid_import", "grid_export", "battery_discharge", "battery_charge"]], battery: ["Speicher", "battery", "orange", ["battery_soc", "battery_charge", "battery_discharge"]] };
  const PV_LABEL = { solar: "Solar", grid_import: "Netzbezug", grid_export: "Einspeisung", battery_soc: "Ladestand", battery_charge: "Speicher lädt", battery_discharge: "Speicher entlädt" };
  // --- Weihnachten
  const fir = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0-100 26-58H14L38-24H20L48 12H7v16H-7V12h-41l28-36h-18l24-34h-12Z"/>`;
  const lamps = ["#ff6a5f", "#ffd25c", "#69c3ff", "#83e69a"];
  // Geschmückter Baum: Tanne, Kugeln und Stern im Maß der Tanne.
  const xtree = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><circle cy="-100" r="34" fill="url(#w)"/><path fill="#1d5238" d="M0-100 26-58H14L38-24H20L48 12H7v16H-7V12h-41l28-36h-18l24-34h-12Z"/>${[[0, -74], [-9, -60], [10, -56], [-15, -34], [2, -38], [18, -30], [-27, 4], [-9, -8], [9, 2], [28, 5]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="3.400" fill="${lamps[i % 4]}"/>`).join("")}<path d="m0-114 3.600 8 8.600 1-6.400 6 1.700 8.500L0-95l-7.500 4.500 1.700-8.500-6.400-6 8.600-1Z" fill="#ffd766"/></g>`;
  // Schneehaube: linke Ecke, wiederholbare Mitte, rechte Ecke. Wird als Rahmenbild auf jede Breite gezogen.
  const SNOW = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="200" height="30"><linearGradient id="g" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".5" stop-color="#f1f6fc"/><stop offset="1" stop-color="#c6d8ec"/></linearGradient><path fill="url(#g)" d="M9 23C12 14 24 3 40 3C50 3 58 0 72 1S96 6 112 5S146 3 160 3C176 3 188 14 191 23C187 24 184 19 178 20S170 15 160 15C150 15 148 22 140 22S132 14 122 14S108 27 99 27S90 15 80 15S66 20 60 20S50 15 40 15C30 15 28 20 22 19S13 24 9 23Z"/></svg>');
  const SNOWBALL = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 20"><path fill="#f4f8fd" d="M5 17C9 7 16 1 25 1S40 7 43 17C39 18 38 13 34 13S29 17 25 17S20 11 16 12S10 19 5 17Z"/></svg>');
  const SCENE = `<svg class="scene" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="n" x2="0" y2="1"><stop stop-color="#071226"/><stop offset=".6" stop-color="#15294a"/><stop offset="1" stop-color="#34507a"/></linearGradient><radialGradient id="w"><stop stop-color="#ffc56a" stop-opacity=".55"/><stop offset="1" stop-color="#ffc56a" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="1000" fill="url(#n)"/><g fill="#dfeaff">${Array.from({ length: 70 }, (_, i) => `<circle cx="${(i * 487) % 1600}" cy="${(i * 211) % 600}" r="${1 + (i % 3) * 0.6}" opacity="${0.35 + (i % 4) * 0.15}"/>`).join("")}</g><path d="M1335.6 96.300A54 54 0 1 1 1287.800 183.700A50 50 0 0 0 1335.600 96.300Z" fill="#f3efdc"/><path d="M0 790q260-150 560-40t560-50 480 30v270H0Z" fill="#4a6690"/><g fill="#16304a">${[[90, 800, 1], [170, 790, 0.8], [300, 765, 1.1], [620, 780, 0.9], [980, 770, 1], [1060, 760, 0.8], [1440, 745, 1.1], [1540, 760, 0.9]].map((a) => fir(...a)).join("")}</g><path d="M0 880q380-110 800-30t800-50v200H0Z" fill="#8fa8c8"/><circle cx="800" cy="850" r="120" fill="url(#w)"/><g><path d="M745 820h110v56H745Z" fill="#4b2f25"/><path d="m728 824 72-54 72 54Z" fill="#eef4fb"/><path d="M762 838h22v20h-22ZM816 838h22v20h-22Z" fill="#ffcf73"/></g>${xtree(985, 870, 1.5)}${xtree(250, 905, 1.9)}${xtree(1400, 890, 1.7)}<path d="M0 940q420-70 860-18t740-32v110H0Z" fill="#c7d6e8"/></svg>`;
  const DOUBLE = 300; // So schnell muss das zweite Tippen folgen (Millisekunden)
  // Weiche Hintergründe rechnet die Grafikkarte. r Größe, t Zeit, a b c Farben, k Stärke, g Richtung.
  const GLSL = `precision highp float;uniform vec2 r;uniform float t,k,g;uniform vec3 a,b,c;
float h(vec2 p){p=fract(p*vec2(.1731,.3217));p+=dot(p,p.yx+27.31);return fract(p.x*p.y*91.7);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float m(vec2 p){return .6*n(p)+.3*n(p*2.1+7.3)+.1*n(p*4.3+1.9);}
vec3 three(float x){return x<.5?mix(a,b,x*2.):mix(b,c,x*2.-1.);}
vec3 scene(vec2 u,float q);
void main(){vec2 u=gl_FragCoord.xy/r;gl_FragColor=vec4(scene(u,r.x/r.y)+(h(gl_FragCoord.xy+fract(t))-.5)*.012,1.);}`;
  const SHADER = {
    // Schleier mit weicher Unterkante, die nach oben auslaufen und seitlich wehen
    aurora: `vec3 scene(vec2 u,float q){vec3 o=mix(vec3(.012,.03,.07),vec3(.02,.02,.05),u.y)+a*.05;
for(int i=0;i<3;i++){float f=float(i),x=u.x*q;float e=.30+.17*f+.30*(m(vec2(x*.9+f*5.3+t*.06,t*.11+f*3.))-.5);float d=u.y-e;
float v=smoothstep(-.07,.05,d)*exp(-max(d,0.)*(3.6-.5*f));float s=.25+1.05*n(vec2(x*12.+f*11.+t*.35+3.*n(vec2(x*2.,t*.2)),t*.25+u.y*.6));
vec3 w=i==0?a:(i==1?b:c);o+=w*v*s*(.35+.75*n(vec2(x*1.1-t*.13+f*9.,t*.09)))*.62*k;}return o;}`,
    // Stoffbahnen: gefaltete Wellen mit Glanz auf den Kanten
    silk: `vec3 scene(vec2 u,float q){vec2 p=(u-.5)*vec2(q,1.);p=mat2(cos(g),-sin(g),sin(g),cos(g))*p*1.5;
float w=p.x+.38*sin(p.y*1.9+t*.32)+.5*(m(p*.9+vec2(t*.07,-t*.05))-.5);float f=.5+.5*sin(w*7.+3.*m(p*1.1-t*.06)+t*.35);float e=.5+.5*sin(w*21.+6.*m(p*1.5+t*.05)+t*.4);
vec3 o=mix(three(clamp(.5+.55*p.y+.5*(m(p*.6+t*.04)-.5),0.,1.)),vec3(0.),.8-.8*pow(f,1.2)*(.72+.28*e));return o*(.6+.5*k)+(three(f)*.5+.08)*pow(f,7.)*(.35+.65*e)*.6*k;}`,
    // Strahlen von oben, die langsam wandern und nach unten ausklingen
    rays: `vec3 scene(vec2 u,float q){vec2 p=vec2((u.x-.5)*q,1.25-u.y);p.x-=.25*sin(t*.11);float w=atan(p.x,p.y)+g,l=length(p);
float s=n(vec2(w*7.+t*.22,t*.10))*.75+n(vec2(w*15.-t*.30,t*.13+4.))*.45;s=pow(clamp(s,0.,1.),2.2);
vec3 o=three(clamp(.5+w*.75,0.,1.));return o*.05+o*s*exp(-l*1.05)*(.3+.7*smoothstep(.25,.8,l))*1.75*k;}`,
  };
  const WHITES = [[2200, "Kerze", "#ffb46b", "#9a5a10"], [2700, "Warm", "#ffd2a1", "#946018"], [4000, "Neutral", "#ffead5", "#7d6a4a"], [5000, "Tageslicht", "#fff6ee", "#6a6c70"], [6500, "Kalt", "#dfe9ff", "#4f6a8c"]]; // zuletzt: Farbe im Slider
  const HUES = [[0, 100, "Rot"], [25, 100, "Orange"], [48, 100, "Gelb"], [120, 100, "Grün"], [175, 100, "Türkis"], [230, 100, "Blau"], [275, 100, "Lila"], [325, 80, "Pink"]];
  const rgb = (h, s) => [5, 3, 1].map((n) => { const k = (n + h / 60) % 6; return 255 * (1 - (s / 100) * Math.max(0, Math.min(k, 4 - k, 1))); });
  const hex = (c) => `#${c.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
  // „#FF8800“, „f80“ oder „255, 136, 0“ → Farbton und Kräftigkeit. Die Helligkeit regelt die Lampe selbst.
  const readColor = (text) => {
    const t = text.trim().replace(/^#/, ""), m = t.match(/^(?:rgb\()?\s*(\d{1,3})[\s,;]+(\d{1,3})[\s,;]+(\d{1,3})\s*\)?$/i);
    const c = m ? m.slice(1).map(Number) : /^[\da-f]{6}$/i.test(t) ? [0, 2, 4].map((i) => parseInt(t.slice(i, i + 2), 16)) : /^[\da-f]{3}$/i.test(t) ? [...t].map((x) => parseInt(x + x, 16)) : null;
    if (!c || c.some((v) => v > 255)) return null;
    const [r, g, b] = c, hi = Math.max(r, g, b), d = hi - Math.min(r, g, b);
    if (!hi) return null; // Schwarz gibt es als Licht nicht
    const h = !d ? 0 : hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [Math.round(h * 60) % 360, Math.round((d / hi) * 100)];
  };
  const MODES = { off: ["Aus", "power"], heat: ["Heizen", "thermo"], cool: ["Kühlen", "drop"], heat_cool: ["Heizen/Kühlen", "thermo"], auto: ["Automatik", "update"], dry: ["Entfeuchten", "drop"], fan_only: ["Nur Lüften", "air"] };
  const HINT = "Am Griff ziehen, um etwas zu verschieben.", HINT_HOUSE = "Am Griff ziehen, um etwas zu verschieben. Antippen, um festzulegen, wann es zu sehen ist.";
  const START = "raum-dashboard:start", PLACE = "raum-dashboard:ort", KEEP = { hour: 36e5, day: 864e5, always: Infinity };
  const KINDS = ["scenes", "lights", "switches", "covers", "gates", "climate", "media", "locks", "alarms", "windows", "detectors", "robots", "cameras", "more", "helpers"];
  const CAM_EVERY = 30000; // So oft erneuern sich die kleinen Kamerabilder (Millisekunden)
  const DRAW = { media: "_media", locks: "_bolt", alarms: "_alarm", scenes: "_scene", robots: "_robot", cameras: "_camera", lights: "_light", switches: "_switch", covers: "_cover", gates: "_cover", climate: "_climate", windows: "_detector", detectors: "_detector", more: "_more", helpers: "_helper", air: "_airPill", batteries: "_battery", sensors: "_more" };
  // Namen mit Doppelpunkt (mdi:sofa) sind in Home Assistant gewählte Symbole. Gefüllte werden als Linie gezeichnet.
  const icon = (n, tone = "") => n.includes(":") ? `<ha-icon class="i ${tone} ${n.startsWith("mdi:") && !n.includes("outline") ? "line" : ""}" icon="${esc(n)}" aria-hidden="true"></ha-icon>` : `<svg class="i ${tone}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || P.dots}</svg>`;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const domain = (id) => id.slice(0, id.indexOf("."));
  const list = (v) => (Array.isArray(v) ? v : v ? [v] : []);
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  // Neue Reihenfolge übernehmen, ohne zu vergessen, wo gerade fehlende Einträge standen.
  function mergeOrder(old, now) {
    const out = [...now];
    old.forEach((k, i) => { if (!out.includes(k)) out.splice(i ? out.indexOf(old[i - 1]) + 1 : 0, 0, k); });
    return out;
  }

  // Gleicht bestehendes DOM an, statt es zu ersetzen: Fokus und Übergänge bleiben.
  function morph(from, to) {
    const want = [...to.childNodes];
    want.forEach((b, i) => {
      const a = from.childNodes[i];
      if (!a) return from.appendChild(b);
      if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName || (a.nodeType === 1 && a.getAttribute("data-k") !== b.getAttribute("data-k"))) return a.replaceWith(b);
      if (a.nodeType === 3) { if (a.data !== b.data) a.data = b.data; return; }
      for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
      for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
      if (!b.hasAttribute("data-keep")) morph(a, b); // fremder Inhalt, etwa das Livevideo
    });
    while (from.childNodes.length > want.length) from.lastChild.remove();
  }

  // Verteilt Blöcke der Höhe h auf n Spalten, möglichst gleich hoch. Ergibt je Spalte die Nummern der Blöcke:
  // innerhalb einer Spalte in der gewohnten Reihenfolge, der erste Block steht immer oben links.
  function spread(h, n, gap) {
    const cost = (at) => { const c = Array(n).fill(0); at.forEach((k, i) => { c[k] += h[i] + gap; }); return c.reduce((s, x) => s + x * x, 0); };
    const run = (order) => {
      const c = Array(n).fill(0), at = [];
      for (const i of order) { const k = c.indexOf(Math.min(...c)); at[i] = k; c[k] += h[i] + gap; }
      let best = cost(at);
      const attempt = (change, undo) => { change(); const x = cost(at); if (x < best - 1) { best = x; return true; } undo(); return false; };
      for (let again = true, r = 0; again && r < 50; r++) {
        again = false;
        for (let i = 0; i < h.length; i++) {
          for (let k = 0; k < n; k++) { const old = at[i]; if (k !== old && attempt(() => { at[i] = k; }, () => { at[i] = old; })) again = true; }
          for (let j = i + 1; j < h.length; j++) { const swap = () => { [at[i], at[j]] = [at[j], at[i]]; }; if (at[i] !== at[j] && attempt(swap, swap)) again = true; }
        }
      }
      return [at, best];
    };
    const order = h.map((_, i) => i), a = run(order), b = run([...order].sort((x, y) => h[y] - h[x]));
    const at = (b[1] < a[1] * 0.99 ? b : a)[0], cols = Array.from({ length: n }, () => []);
    order.forEach((i) => cols[at[i]].push(i));
    return cols.sort((x, y) => (x[0] ?? 1e9) - (y[0] ?? 1e9));
  }

  // ---------------------------------------------------------------- Stil
  // Ohne Weichzeichner (alte Browser, „Transparenz reduzieren“) deckende Flächen.
  const SOLID = ".bg:not([hidden])+.wrap{--card:rgba(18,18,22,.6);--tile:rgba(58,59,66,.88);--dim:rgba(50,51,58,.88);--rm:rgba(34,35,40,.82);--amber:#6b5a30;--blue:#37506f;--green:#345846;--red:#6e424b;--orange:#704d35}.bg:not([hidden])+.wrap .box{--tile:rgba(66,67,74,.82);--dim:rgba(54,55,62,.82)}.bg.strong:not([hidden])+.wrap.wrap{--card:rgba(13,14,19,.86);--rm:rgba(13,14,19,.86);--tile:rgba(38,40,48,.92);--dim:rgba(38,40,48,.92)}.bg.strong:not([hidden])+.wrap.wrap .box{--tile:rgba(44,46,54,.94);--dim:rgba(38,40,48,.94)}";
  const CSS = `
:host{display:block;position:relative;--card:rgba(255,255,255,.045);--tile:rgba(255,255,255,.13);--dim:rgba(255,255,255,.1);--rm:rgba(255,255,255,.07);scroll-margin-top:var(--header-height,0px);--amber:#6b5a30;--blue:#37506f;--green:#345846;--red:#6e424b;--orange:#704d35;
  --c-amber:#f5c04e;--c-blue:#6cb2f7;--c-green:#6fdc8f;--c-red:#ff7f76;--c-orange:#ffa148;
  --line:rgba(255,255,255,.16);--soft:#d3d4d9;color:#f6f6f8;
  font-family:var(--ha-font-family-body,"Segoe UI",system-ui,-apple-system,Roboto,sans-serif);line-height:1.3;-webkit-font-smoothing:antialiased}
*{box-sizing:border-box}
h1,h2,h3,p{margin:0}
button{font:inherit;color:inherit;background:none;border:0;padding:0;text-align:left;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:3px solid #9fd0ff;outline-offset:2px}
button:disabled{cursor:default}
.bg{position:absolute;inset:0;overflow:clip;border-radius:var(--ha-card-border-radius,12px);pointer-events:none;background:#101012}
.bg:has(+.panel){border-radius:0}
.bg[hidden]{display:none}
.bg .view{position:sticky;top:var(--header-height,0px);height:min(100%,100vh);overflow:hidden;background-size:cover;background-position:center}
.bg .view>*{position:absolute}.bg .shade,.bg canvas{inset:0;width:100%;height:100%}.bg .shade{background:#000}
.bg:not([hidden])+.wrap{position:relative;background:none;--line:rgba(255,255,255,.14);--card:rgba(34,35,42,.24);--tile:rgba(44,45,53,.27);--dim:rgba(44,45,53,.27);--rm:rgba(34,35,42,.24);
  --amber:rgba(156,119,32,.47);--blue:rgba(48,98,160,.44);--green:rgba(40,118,78,.44);--red:rgba(156,60,78,.44);--orange:rgba(158,92,40,.47)}
.bg:not([hidden])+.wrap .box{--tile:rgba(255,255,255,.1);--dim:rgba(255,255,255,.07)}
.bg:not([hidden])+.wrap :is(h1,h2,h3,.hi,.sub,.empty){text-shadow:0 1px 5px rgba(0,0,0,.65)}
.wrap{container-type:inline-size;padding:24px 20px 40px;border-radius:var(--ha-card-border-radius,12px);
  background:radial-gradient(circle at 18% 8%,#2c2d32,transparent 42%),radial-gradient(circle at 85% 75%,#25272b,transparent 45%),#101012}
.wrap.panel{border-radius:0;min-height:calc(100vh - var(--header-height,56px))}
.i{width:24px;height:24px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.box[data-k=scenes] .stack{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}
ha-icon.i{display:inline-flex;stroke:none;--mdc-icon-size:24px}ha-icon.i.line{--icon-primary-color:transparent;stroke:currentColor;stroke-width:1.2}.ctl>.i{margin-left:5px}.mini ha-icon.i{--mdc-icon-size:22px}
.i.amber{color:var(--c-amber)}.i.blue{color:var(--c-blue)}.i.green{color:var(--c-green)}.i.red{color:var(--c-red)}.i.orange{color:var(--c-orange)}.i.mute{color:#a9aab1}
.head{display:flex;flex-wrap:wrap;align-items:center;gap:14px 16px;margin-bottom:20px}
.head .t{flex:1 1 200px;min-width:0}
h1{font-size:30px;font-weight:700;letter-spacing:-.01em;line-height:1.15;overflow-wrap:anywhere}
.sub{color:var(--soft);font-size:16px;margin-top:4px;font-variant-numeric:tabular-nums}
.acts{display:flex;flex-wrap:wrap;gap:10px}
.act{display:inline-flex;align-items:center;gap:9px;min-height:48px;padding:0 20px 0 15px;border-radius:24px;font-weight:600;border:1px solid var(--line);background:#3a3b40;transition:background .2s,transform .1s}
.act.amber{background:var(--amber)}.act.orange{background:var(--orange)}.act.blue{background:var(--blue)}
.act:disabled{opacity:.55}.act:not(:disabled):active,.round:active,.pill:active{transform:scale(.98)}
.round{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;flex:none;background:rgba(255,255,255,.13);transition:background .15s}
.cols{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:14px;align-items:start}
.box{border:1px solid var(--line);border-radius:38px;padding:20px 18px;background:var(--card);min-width:0}
.box>h2{display:flex;align-items:center;gap:12px;font-size:18px;font-weight:700;margin:0 4px 14px}
.cols.even{grid-auto-rows:1px;row-gap:0}
.stack{display:grid;gap:10px}
.pair{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr))}
.pill{position:relative;display:flex;align-items:center;gap:12px;width:100%;min-height:62px;padding:8px 18px;border-radius:31px;border:1px solid var(--line);background:var(--tile);transition:background .12s,transform .1s}
.pill>*{position:relative}
.pill .track{position:absolute;inset:0;border-radius:inherit;overflow:hidden}.pill .fill{position:absolute;inset:0;background:var(--amber);transition:transform .22s ease-out}
.pill.drag .fill{transition:none;will-change:transform}
.pill[data-dim]{touch-action:pan-y}
.pill.amber{background:var(--amber)}.pill.blue{background:var(--blue)}.pill.green{background:var(--green)}.pill.red{background:var(--red)}.pill.orange{background:var(--orange)}
.pill.dimmed{background:var(--dim)}.pill .fill.blue{background:var(--blue)}.pill .fill.green{background:var(--green)}
.mini .pill.row{grid-column:1/-1}
.hours{display:flex;gap:6px;overflow-x:auto;padding:4px 2px 12px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.3) transparent}.hours>div{flex:none;display:grid;justify-items:center;gap:7px;min-width:66px;padding:12px 6px;border-radius:20px;background:rgba(255,255,255,.07);font-variant-numeric:tabular-nums}.hours span{font-size:13px;color:var(--soft);min-height:18px;white-space:nowrap}.hours b{font-size:17px;font-weight:600}
.week>div{display:grid;grid-template-columns:92px 24px 1fr auto;gap:12px;align-items:center;min-height:50px;border-bottom:1px solid var(--line);font-size:15px}.week>div:last-child{border:0}.week b{font-weight:600;font-variant-numeric:tabular-nums}.week span{color:var(--soft);min-width:0;overflow-wrap:anywhere}
.pill.off{opacity:.55}
.pill .x{flex:1;min-width:0}
.x span{display:block;hyphens:auto;font-size:14px;color:#e4e4e8;overflow-wrap:anywhere}
.x b{display:block;font-size:17px;font-weight:600;font-variant-numeric:tabular-nums}
.pill .curve{overflow:hidden}.curve svg{position:absolute;left:0;bottom:0;width:100%;height:46%;-webkit-mask-image:linear-gradient(90deg,rgba(0,0,0,.3) 45%,#000 75%);mask-image:linear-gradient(90deg,rgba(0,0,0,.3) 45%,#000 75%)}.curve path{fill:#fff;opacity:.1;stroke:none}.curve path+path{fill:none;opacity:.42;stroke:#fff;stroke-width:2;vector-effect:non-scaling-stroke;stroke-linejoin:round}
.lamp{position:relative}.lamp .pill{padding-right:64px}.lamp>.round{position:absolute;right:8px;top:calc(50% - 22px);width:44px;height:44px}.lamp>.round>i{position:absolute;right:3px;bottom:3px;width:13px;height:13px;border-radius:50%;border:2px solid #1c1c20}
.swatches{display:grid;gap:10px;grid-template-columns:repeat(auto-fill,minmax(92px,1fr))}.swatch{display:grid;justify-items:center;gap:7px;padding:12px 6px;border-radius:20px;border:2px solid transparent;background:rgba(255,255,255,.07);font-size:14px}.swatch i{width:40px;height:40px;border-radius:50%}.swatch[aria-pressed=true]{border-color:#fff}.swatch:disabled{opacity:.5}.swatch span{font-size:13px}
.wheel{position:relative;width:min(260px,72vw);aspect-ratio:1;margin:6px auto 0;border-radius:50%;touch-action:none;cursor:crosshair;background:radial-gradient(closest-side,#fff,rgba(255,255,255,0)),conic-gradient(red,#ff0,lime,cyan,blue,#f0f,red)}.wheel:focus-visible{outline:3px solid #9fd0ff;outline-offset:3px}.wheel i{position:absolute;width:36px;height:36px;margin:-18px;border-radius:50%;border:4px solid #fff;box-shadow:0 0 0 1px #0006,0 2px 8px #0009;pointer-events:none}.wheel[aria-disabled]{opacity:.4}
.dots{display:grid;grid-template-columns:repeat(6,minmax(0,48px));gap:14px;padding:6px}.dot{aspect-ratio:1;border-radius:50%;box-shadow:inset 0 0 0 1px #fff3}.dot[aria-pressed=true]{box-shadow:0 0 0 3px #1c1c20,0 0 0 6px #fff}.swap .dot{box-shadow:0 0 0 3px #1c1c20,0 0 0 5px var(--c-amber)}.dot:disabled{opacity:.5}
.keep:not(:first-child){margin-top:12px}.slide{display:grid;gap:8px;margin:16px 2px 0;font-size:14px;color:var(--soft)}.slide input{font:inherit;color:#f6f6f8;width:100%;margin:0;min-height:44px;border-radius:22px;border:1px solid var(--line)}.slide input[type=text]{padding:0 16px;background:rgba(255,255,255,.07);max-width:260px}.slide input[type=range]{-webkit-appearance:none;appearance:none;min-height:0;height:30px;border-radius:15px;touch-action:pan-y;cursor:pointer}
.slide input::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.25);border:4px solid #fff;box-shadow:0 0 0 1px #0006,0 2px 6px #0008}.slide input::-moz-range-thumb{box-sizing:border-box;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.25);border:4px solid #fff;box-shadow:0 0 0 1px #0006,0 2px 6px #0008}
.pill.ctl{padding-right:8px;min-height:72px;border-radius:36px;gap:6px}
.pill.ctl .x{padding-left:4px}.pill.ctl .round{width:44px;height:44px}
.pill.ctl{padding-left:14px;gap:5px}
.top{display:flex;flex-wrap:wrap;gap:12px}
.flow>section+section>div:first-child{margin-top:14px}
.mini{display:grid;grid-template-columns:1fr 1fr;gap:2px 6px;align-content:start;border:1px solid var(--line);border-radius:26px;padding:8px;background:var(--card);min-width:0}
.mini{flex:1 1 290px}.mini.few{flex:.5 1 170px;grid-template-columns:1fr}
.mini .pill[class]{min-height:46px;padding:3px 10px;gap:10px;border:0;border-radius:18px;background:none}
.mini .pill.warn[class]{background:var(--orange)}
.mini .x span{font-size:13px;color:var(--soft)}.mini .x b{font-size:16px;line-height:1.2}.mini .i{width:22px;height:22px}
.cats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:12px}
h3{font-size:18px;font-weight:700;margin:28px 2px 12px}
h3.go{margin:18px 0 4px}h3.go button{display:flex;align-items:center;gap:4px;width:100%;min-height:44px;padding:0 2px;border-radius:12px}
h3.go .i{width:20px;height:20px;color:var(--soft)}h3.go span{margin-left:auto;font-size:15px;font-weight:400;color:var(--soft)}
/* Angepinnte Kameras: eine gemeinsame Kachel, damit sie wenig Platz brauchen. */
.cams{display:grid;gap:2px;width:fit-content;max-width:100%;border-radius:30px;overflow:hidden;grid-template-columns:repeat(var(--n),minmax(0,420px))}
.cam{position:relative;display:block;width:100%;aspect-ratio:16/10;overflow:hidden;background:#24262d}
.cam img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cam .none{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:6px;padding:8px 8px 34px;font-size:14px;color:var(--soft);text-align:center}
.cam .n{position:absolute;left:0;right:0;bottom:0;padding:26px 14px 10px;font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;background:linear-gradient(transparent,rgba(0,0,0,.72))}
.cam:focus-visible{outline-offset:-4px;border-radius:inherit}
:is(.stack,.pair)>.cam{border-radius:24px}
.rooms{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,290px),1fr));gap:14px}
.room{position:relative;min-height:164px;border:1px solid var(--line);border-radius:38px;padding:20px;background:var(--rm);display:flex;flex-direction:column;transition:background .25s}
.room.lit{background:var(--amber)}
.room .open{position:absolute;inset:0;border-radius:inherit}
.room .r1{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}
.room .n{font-size:17px;font-weight:700;hyphens:auto;overflow-wrap:anywhere;min-width:0;padding-top:5px}
.room .temp{font-size:29px;font-weight:600;line-height:1.1;font-variant-numeric:tabular-nums;white-space:nowrap}
.room .r2{margin-top:auto;display:flex;align-items:flex-end;justify-content:space-between;gap:10px}
.facts{display:grid;gap:5px;font-size:15px;color:#ececf0}
.facts div{display:flex;align-items:center;gap:8px}.facts .i{width:20px;height:20px}
.room .round{position:relative;background:rgba(0,0,0,.3)}
/* Auto: wie eine Raumkarte, dazu Ladebalken und Knöpfe */
.car{gap:12px;min-height:0}.car .facts{flex:1;align-content:start}.car.charges{background:var(--green)}
.car .temp small{font-size:15px;font-weight:400;color:#ececf0}.car .bar2{flex:none;height:8px;border-radius:4px;background:rgba(255,255,255,.18);overflow:hidden}.car .bar2 i{display:block;height:100%;border-radius:4px;background:var(--c-green);transition:width .3s}.car .bar2 .orange{background:var(--c-orange)}.car .bar2 .red{background:var(--c-red)}
.car.charges .bar2 i{background:#fff}.car .acts{margin:0;position:relative}.car .act{flex:1 1 40%;justify-content:center;padding:0 12px;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}.car .act:not(.orange){background:rgba(0,0,0,.3)}.act:disabled{opacity:.6}
.sheet .car{margin-top:8px}
.empty{color:var(--soft);padding:20px 4px;max-width:60ch}
dialog{width:min(760px,calc(100vw - 32px));max-height:88vh;max-height:88dvh;border:1px solid var(--line);border-radius:38px;padding:0;background:#1c1c20;color:inherit;overflow:auto;overscroll-behavior:contain}
dialog::backdrop{background:rgba(5,5,7,.72)}
/* Personen, Termine, Listen */
.crowd{display:flex;flex-wrap:wrap;gap:10px}.who{position:relative;display:flex;align-items:center;gap:10px;min-height:52px;padding:5px 18px 5px 6px;border-radius:28px;border:1px solid var(--line);background:var(--tile)}
.face{position:relative;flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:rgba(0,0,0,.3);border:2px solid transparent}.face img{width:100%;height:100%;border-radius:50%;object-fit:cover}.who.in .face{border-color:var(--c-green)}.who:not(.in) img{filter:grayscale(1);opacity:.7}
.who .x{display:grid}.who b{font-size:15px;line-height:1.25}.who .x span{font-size:13px;color:var(--soft)}
.room.note{min-height:0;gap:12px}.note .r1{justify-content:flex-start;align-items:center}.note .n{padding:0;flex:1}.note .sub{margin:0}.cnt{font-size:20px;font-weight:600}
.ev{display:grid;grid-template-columns:92px 1fr;gap:10px;align-items:baseline;font-size:15px}.ev>span{color:var(--soft)}.ev b{display:block;font-weight:600;overflow-wrap:anywhere}.ev div span{font-size:13px;color:var(--soft)}.evs{display:grid;gap:14px;padding-top:6px}
.brief{columns:3 290px;column-gap:32px;margin-bottom:-6px}.brief .ev{grid-template-columns:92px minmax(0,1fr) auto;break-inside:avoid;padding-bottom:6px}.brief .ev b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.brief .ev .t{font-size:13px;white-space:nowrap}
.room.note:has(.brief){padding:16px 20px;gap:10px;border-radius:32px}.rooms>.note:only-child:has(.brief){grid-column:1/-1}
.todos{position:relative;display:grid;gap:2px;margin:0 -8px}.todos.wide{margin:0;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:8px}
.todo{display:flex;align-items:center;gap:12px;min-height:44px;padding:4px 8px;border-radius:16px;font-size:15px}.todo:active{background:rgba(255,255,255,.1)}.wide .todo{min-height:52px;padding:6px 14px;background:var(--tile)}
.todo i{flex:none;width:26px;height:26px;border-radius:50%;border:2px solid var(--soft);display:grid;place-items:center}.todo i .i{width:16px;height:16px;opacity:0}.todo.done i{background:var(--green);border-color:var(--c-green)}.todo.done i .i{opacity:1}
.todo b{display:block;font-weight:600;overflow-wrap:anywhere}.todo span span{font-size:13px;color:var(--soft)}.todo.done b{text-decoration:line-through;color:var(--soft)}
.todo-row{display:flex;align-items:center;gap:6px;background:var(--tile);border-radius:16px;padding-right:6px}.todo-row .todo{flex:1;min-width:0;background:none}.todo-row .round{flex:none;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:var(--soft)}.todo-row .round .i{width:20px;height:20px}.new [data-more]{flex:1 0 100%;height:44px}
.new{display:flex;flex-wrap:wrap;gap:10px;margin:8px 0 4px}.new input{flex:1;min-width:0;height:48px;padding:0 18px;border-radius:24px;border:1px solid var(--line);background:rgba(255,255,255,.08);color:inherit;font:inherit;font-size:16px}.new input::placeholder{color:var(--soft)}.new input:focus{outline:2px solid #9fd0ff}
.cats+.rooms{margin-top:14px}
.month .round{position:relative;width:40px;height:40px;flex:none}.month .r1{gap:8px}.month .n{hyphens:none}.days{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;margin:0 -8px}.wd{text-align:center;font-size:12px;color:var(--soft);padding-bottom:2px}
.day{display:grid;justify-items:center;align-content:center;gap:2px;height:42px;border-radius:14px;font-size:15px;font-variant-numeric:tabular-nums}.day.out{opacity:.45}.day.today{background:var(--blue);font-weight:700}.day i{display:flex;gap:3px;height:5px}.day i b{width:5px;height:5px;border-radius:50%;background:var(--c-amber)}
/* Musik, Fernseher, Alarmanlage */
.room:is(.media,.guard){min-height:0;gap:14px;border-radius:32px;padding:16px}.media.plays{background:var(--blue)}.guard.green{background:var(--green)}.guard.orange{background:var(--orange)}.guard.red{background:var(--red)}
.now{display:flex;align-items:center;gap:14px;min-width:0}.now>div{min-width:0;display:grid}.now b{font-size:17px;line-height:1.25;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}.now div span{font-size:13px;color:#e4e4ea;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.art{position:relative;flex:none;width:64px;height:64px;border-radius:18px;overflow:hidden;display:grid;place-items:center;background:rgba(0,0,0,.3)}.art .i{width:28px;height:28px}.art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.now .round{position:relative;width:46px;height:46px;flex:none;margin-left:auto}.keys{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:8px;pointer-events:none}.keys>*{pointer-events:auto}.keys>span{flex:1;pointer-events:none}.keys .round{width:46px;height:46px;flex:none}.keys .round.big{width:54px;height:54px;background:rgba(255,255,255,.2)}.keys .act{padding:0 16px;min-height:46px;background:rgba(0,0,0,.3)}
.vol.pill{position:relative;min-height:52px;background:rgba(0,0,0,.3)}.vol .fill{background:rgba(255,255,255,.22)}
.guard .acts{position:relative;gap:8px}.guard .act{flex:1 1 40%;justify-content:center;padding:0 10px}.guard .act:not(.orange){background:rgba(0,0,0,.3)}
dialog.idle{width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;border:0;border-radius:0;background:#05060a;color:#e9ebf2;outline:0;cursor:pointer;overflow:hidden}
.idle[open]{display:grid;place-items:center}.clock{text-align:center;display:grid;gap:max(8px,1.6vmin);justify-items:center;max-width:88vw}.clock p{margin:0;font-size:max(18px,3.4vmin);color:#c3c7d4}
.clock time{font-size:min(20vw,36vh);line-height:1;font-weight:300;letter-spacing:-.03em;font-variant-numeric:tabular-nums;white-space:nowrap}
.clock .sky{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:6px 14px;font-size:max(20px,4.4vmin)}.clock .sky b{color:#e9ebf2}.clock .i{width:1.3em;height:1.3em;flex:none}
.clock ul{list-style:none;margin:max(6px,1.6vmin) 0 0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:10px 26px;font-size:max(16px,2.6vmin);color:#c3c7d4;max-width:100%}.clock li{display:flex;align-items:center;gap:9px;min-width:0}.clock li span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:76vw}
.idle:is(.dim,.red){background:#000}.idle.dim .clock{opacity:.4}.idle.red .clock :is(time,p,b,span,li,.i){color:#a62418}.idle.red .clock{opacity:.75}.idle:is(.dim,.red)[open]~.tips{opacity:.35}
.note2{flex:1 1 100%;font-size:14px}
@container(min-width:561px){.head .acts:has(.note2){margin-left:auto;flex-direction:row-reverse}.head .acts [data-k=done]{order:-1}.head .note2{flex:none;width:0;min-width:100%;text-align:right}}
@media(min-width:900px){.tips.tips{margin:0 22px 0 auto}}
.sheet .pair:empty{display:none}@media(max-width:600px){.sheet .airs{grid-template-columns:repeat(2,minmax(0,1fr))}}.sheet .pair:not(:empty)+.airs{margin-top:10px}.sheet>.sub+.pair{margin-top:14px}
/* Pop-ups auf Dashboard-Geräten: unten am Rand, ohne den Rest zu sperren */
.tips{position:fixed;z-index:8;inset:auto 0 max(18px,env(safe-area-inset-bottom)) 0;margin:0 auto;width:min(560px,calc(100vw - 28px));overflow:visible;padding:0;border:0;background:none;color:inherit;display:grid;gap:10px}.tips:empty{display:none}
.tip{display:flex;flex-wrap:wrap;align-items:center;gap:12px 14px;padding:16px 18px;border-radius:30px;border:1px solid rgba(255,255,255,.22);background:#25262c;box-shadow:0 8px 24px rgba(0,0,0,.4)}.tip>.i{width:32px;height:32px}.tip>div:not(.acts){flex:1 1 200px;min-width:0;display:grid}.tip b{font-size:18px}.tip span{font-size:14px;color:#d6d6dc}.tip .acts{margin:0;flex:0 0 auto}.tip .act{flex:0 0 auto;padding:0 18px}
/* Warnung: wie die Klingel, aber rot */
.ring.alarm{width:min(640px,calc(100vw - 32px));border:3px solid var(--c-red);background:#3a1218}.alarm .rb{background:#b3263a}.alarm .rb::after{border-color:var(--c-red)}.alarm .rh p{color:#ffe3e3}.wl{display:grid;gap:10px;overflow:auto}
/* Klingel: großes Fenster mitten im Bild, die Glocke wackelt */
.ring{width:min(980px,calc(100vw - 32px));max-height:94vh;max-height:94dvh;margin:auto;padding:22px;border:2px solid var(--c-orange);border-radius:38px}
.ring:not([open]){display:none}.ring[open]{display:flex;flex-direction:column;gap:16px}.ring::backdrop{background:rgba(5,5,7,.85)}
.rh{display:flex;align-items:center;gap:16px}.rh h2{font-size:28px;margin:0}.rh p{margin:2px 0 0;font-size:16px;color:#d6d6dc}
.rb{position:relative;flex:none;display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:var(--orange)}.rb .i{width:34px;height:34px;color:#fff;transform-origin:50% 10%;animation:ring 1.2s ease-in-out infinite}
.rb::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid var(--c-orange);animation:wave 1.2s ease-out infinite}
@keyframes ring{0%,50%,100%{transform:rotate(0)}8%,24%,40%{transform:rotate(18deg)}16%,32%{transform:rotate(-18deg)}}
@keyframes wave{from{transform:scale(1);opacity:.9}to{transform:scale(1.6);opacity:0}}
.rp{flex:1 1 auto;min-height:180px;display:grid;place-items:center;border-radius:24px;overflow:hidden;background:#000}.rp img{display:block;width:100%;max-height:calc(94vh - 220px);object-fit:contain}.rp>*{grid-area:1/1}.lv{position:relative;width:min(100%,calc((94vh - 220px)*var(--ar)));aspect-ratio:var(--ar);overflow:hidden}.rp.wait .lv{opacity:0}.lv>*{display:block;width:100%;height:100%}.rp.wait img{opacity:.35}
.lt{z-index:1;place-self:start;margin:14px;padding:6px 14px;border-radius:99px;background:rgba(10,10,14,.8);font-size:14px;font-weight:600}.rp.on .lt{background:#b3263a}
.rp .none{display:grid;justify-items:center;gap:8px;color:#d6d6dc}
.act{text-align:center}
.ring .acts{margin:0;display:flex;flex-wrap:wrap;gap:12px}.ring .act.go:not(.orange,.red){background:#1c7a48}.ring .act.go.red{background:#b3263a}.ring .act{flex:1 1 180px;min-height:56px;justify-content:center;font-size:17px}
.sheet{padding:0 22px 26px}
.sheet h3{font-size:16px;margin:20px 2px 10px}
.sheet .bar{position:sticky;top:0;z-index:2;display:flex;align-items:center;gap:14px;padding:18px 0 12px;background:#1c1c20}
.sheet .bar h2{flex:1;font-size:22px}
.sheet .pair{grid-template-columns:repeat(auto-fill,minmax(min(100%,215px),1fr))}
.sheet .pair.wide{grid-template-columns:repeat(auto-fill,minmax(min(100%,310px),1fr))}
.grip{display:none}
.edit [data-sort]{position:relative;cursor:grab;user-select:none;-webkit-user-select:none}
.edit .grip{display:grid;place-items:center;position:absolute;z-index:3;right:8px;top:calc(50% - 22px);width:44px;height:44px;border-radius:50%;background:rgba(0,0,0,.38);cursor:grab;touch-action:none}
.edit .grip:focus-visible{outline:3px solid #9fd0ff}
.edit .pill[data-sort]{padding-right:56px;border-style:dashed}
.edit .pill .round,.edit .room .round{display:none}
.edit .room[data-sort]{border-style:dashed}.edit .room>.grip{top:auto;bottom:16px;right:16px}
.edit .box>.grip{top:10px;right:14px}.edit .box>h2{padding-right:48px}
.edit .flow>section>.grip{top:-8px;right:4px}.edit .flow>section>h3{margin-top:0}.edit .flow>section{margin-top:28px}
.edit .mini[data-sort]{padding-top:50px;border-style:dashed}.edit .mini>.grip{top:4px;right:6px}
.edit .mini::before{content:attr(aria-label);position:absolute;top:14px;left:18px;font-weight:600}
.edit .mini .pill[data-sort]{padding-right:40px}.edit .mini .pill>.grip{width:34px;height:40px;right:2px;top:calc(50% - 20px)}
.eye{position:absolute;z-index:3;top:4px;left:8px;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:#0c0d12;pointer-events:none}.eye .i{width:16px;height:16px}
.flow>section>.eye,.mini>.eye{left:auto;width:44px;height:44px;background:rgba(0,0,0,.38);top:-8px;right:54px}.mini>.eye{top:4px;right:56px}:is(.flow>section,.mini)>.eye .i{width:22px;height:22px}
.faint{opacity:.45}.faint .faint{opacity:1}
.picks{display:grid;gap:8px;margin:14px 0}.picks .todo{min-height:56px;padding:8px 14px;background:var(--tile);text-align:left}.todo.sel i{background:var(--blue);border-color:#9fd0ff}.todo.sel i .i{opacity:1}
.lift{opacity:.3}
.ghost{position:fixed;left:0;top:0;z-index:9;pointer-events:none;opacity:.94;filter:drop-shadow(0 10px 22px rgba(0,0,0,.6))}
.ghost>*{width:100%;height:100%;margin:0!important;background-color:#34353b}
.scene{inset:0;width:100%;height:100%}
.hi{font-size:17px;font-weight:600;color:var(--soft);margin-bottom:2px;overflow-wrap:anywhere}
/* Weihnachten: Schnee auf Karten und Knöpfen. Die Höhe bleibt über dem Text. */
.bg.xmas+.wrap{--lift:0 6px 20px rgba(0,0,0,.2);--card:rgba(18,30,54,.62);--tile:rgba(24,38,66,.62);--dim:rgba(24,38,66,.62);--rm:rgba(18,30,54,.62);--amber:rgba(112,86,30,.78);--blue:rgba(34,76,130,.72);--green:rgba(26,88,64,.72);--red:rgba(124,42,62,.72);--orange:rgba(124,70,34,.74)}
.bg.xmas+.wrap :is(.box,.mini,.act,.head .round){position:relative}
.bg.xmas+.wrap :is(.box,.mini,.room,.act,.cats .pill,.stack .pill)::after{content:"";position:absolute;z-index:1;pointer-events:none;left:0;right:0;top:-7px;height:17px;background:linear-gradient(#fbfdff,#f0f5fc) 50% 27%/calc(100% + 4px) 25% no-repeat padding-box border-box;border:0 solid transparent;border-width:0 32px;border-image:url("${SNOW}") 0 40 fill/0 32px round stretch}
.bg.xmas+.wrap.wrap :is(.box,.room)::after{top:-9px;height:25px;border-width:0 40px;border-image-width:0 40px}
.bg.xmas+.wrap :is(.room,.pill,.act,.mini):nth-child(even)::after{transform:scaleX(-1)}
.bg.xmas+.wrap .head .round::after{content:"";position:absolute;pointer-events:none;left:2px;right:2px;top:-5px;height:18px;background:url("${SNOWBALL}") center/100% 100% no-repeat}
/* Einheitlicher Look bei jedem Hintergrund und in den Fenstern: klare Farben für alles, was an ist, und
   dunkle neutrale Flächen. Mit soft_look: true gelten stattdessen die durchsichtigeren Farben von oben. */
.bg.strong+.wrap.wrap,.bg.strong~dialog{--amber:rgba(148,99,4,.92);--blue:rgba(34,84,150,.82);--green:rgba(22,104,66,.82);--red:rgba(146,40,62,.82);--orange:rgba(158,70,22,.86)}
.bg.strong:not([hidden])+.wrap.wrap{--card:rgba(13,14,19,.62);--rm:rgba(13,14,19,.62);--tile:rgba(26,28,35,.66);--dim:rgba(26,28,35,.66)}
.bg.strong:not([hidden])+.wrap.wrap .box{--tile:rgba(255,255,255,.1);--dim:rgba(255,255,255,.08)}
.bg.strong+.wrap :is(.pill.amber,.act.amber,.room.lit),.bg.strong~dialog :is(.pill.amber,.act.amber){border-color:rgba(255,208,92,.6)}
/* Fenster offen oder Sparmodus: ohne Weichzeichner, dafür dichtere Flächen. Siehe _calmCheck. */
.bg:is(.calm,.eco)+.wrap.wrap{--blur:none}
.bg:is(.calm,.eco):not([hidden])+.wrap.wrap{--card:rgba(34,35,42,.68);--rm:rgba(34,35,42,.68);--tile:rgba(44,45,53,.68);--dim:rgba(44,45,53,.68)}
.bg.xmas:not(.calm,.eco)+.wrap.wrap{--blur:blur(24px) saturate(1.2) brightness(.6)}
.bg:is(.calm,.eco).xmas+.wrap.wrap{--card:rgba(18,30,54,.8);--rm:rgba(18,30,54,.8);--tile:rgba(24,38,66,.8);--dim:rgba(24,38,66,.8)}
.bg:is(.calm,.eco).strong:not([hidden])+.wrap.wrap{--card:rgba(13,14,19,.8);--rm:rgba(13,14,19,.8);--tile:rgba(26,28,35,.8);--dim:rgba(26,28,35,.8)}
/* Glas: Weichzeichner nur auf den äußeren Flächen. Verschachtelt brächte er nichts und kostet Leistung. */
.wrap{--amber:rgba(150,114,28,.56);--blue:rgba(44,92,152,.52);--green:rgba(36,112,72,.52);--red:rgba(150,56,72,.52);--orange:rgba(152,88,36,.56);
  --blur:blur(24px) saturate(1.35) brightness(.86);
  --lift:0 6px 20px rgba(0,0,0,.14)}
.box,.mini,.room,.cats .pill,.act,.head .round{-webkit-backdrop-filter:var(--blur);backdrop-filter:var(--blur);box-shadow:var(--lift)}
.act:not(.amber,.orange,.blue){background:var(--tile)}
@media(max-width:600px){
  .wrap{padding:20px 14px 32px}
  .sheet .bar::before{content:"";position:absolute;top:7px;left:calc(50% - 20px);width:40px;height:4px;border-radius:2px;background:rgba(255,255,255,.3)}.noswipe .sheet .bar::before{display:none}
  dialog{width:100%;max-width:100%;margin:auto 0 0;border-radius:34px 34px 0 0;border-width:1px 0 0}
  .sheet{padding:0 14px 26px}
}
@container(max-width:560px){
  .box{padding:0;border:0;background:none;border-radius:0;margin-bottom:10px}
  .box[class]{-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}
  .bg.xmas+.wrap.wrap.wrap .box::after{content:none}
  .box .pill{-webkit-backdrop-filter:var(--blur);backdrop-filter:var(--blur);box-shadow:var(--lift)}
  .bg:not([hidden])+.wrap .box{--tile:rgba(44,45,53,.27);--dim:rgba(44,45,53,.27)}
  .bg.strong:not([hidden])+.wrap.wrap .box{--tile:rgba(20,22,28,.66);--dim:rgba(20,22,28,.66)}
  .cams{width:100%;grid-template-columns:1fr 1fr}.cams .cam{aspect-ratio:4/3}
  .cams.n1{grid-template-columns:1fr}.cams.n1 .cam{aspect-ratio:16/9}.cams.n2 .cam{aspect-ratio:8/9}
  .cams.n3 .cam:first-child{grid-column:1/-1;aspect-ratio:2/1}
  .cats,.box .pair{grid-template-columns:repeat(2,minmax(0,1fr))}
  .cats .pill{padding:8px 12px;gap:9px}
  .room{min-height:140px}.mini.few{flex-basis:100%;grid-template-columns:1fr 1fr}
  .acts{flex:1 1 100%}.act{flex:1 1 40%;justify-content:center;padding:0 12px}.act[data-k=light]{flex-basis:100%}
}
@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){${SOLID}}
@media(prefers-reduced-transparency:reduce){${SOLID}}`;

  // ---------------------------------------------------------------- Karte
  const TOUCH = ["pointerdown", "pointermove", "keydown", "wheel", "click"];
  // Töne entstehen im Browser: Frequenz, Beginn, Dauer
  const TONES = {
    ding: [[880, 0, 1], [698, 0.45, 1.6]], gong: [[196, 0, 2.8], [294, 0, 2.2], [392, 0.02, 1.5]],
    melody: [[523, 0, 0.5], [659, 0.18, 0.5], [784, 0.36, 0.5], [1047, 0.54, 1.2]], soft: [[784, 0, 0.7], [988, 0.16, 1]],
    alarm: [[880, 0, 0.26, "square"], [660, 0.28, 0.26, "square"], [880, 0.56, 0.26, "square"], [660, 0.84, 0.26, "square"]],
  };
  const SOUND = { ctx: null, gain: null, audio: null, at: {} }, LOUD = { warn: 3, bell: 2 }, AGAIN = { warn: 20, bell: 2 };
  const DOORS = "raum-dashboard:tuer", SHUT = new Map(); // Schalter, die gleich wieder ausgehen müssen
  let IDLE = null; // Bei mehreren Karten auf einer Seite zeigt nur eine die Uhr.
  const SKY = { sunny: "sun", "clear-night": "moon", rainy: "drop", pouring: "drop", lightning: "bolt", "lightning-rainy": "bolt", windy: "air", "windy-variant": "air", snowy: "snow", "snowy-rainy": "snow", hail: "snow" };
  class RaumDashboardCard extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).innerHTML = `<style>${CSS}</style><div class="bg" hidden></div><div class="wrap"></div><dialog aria-label="Details"></dialog><dialog class="ring" aria-label="Klingel"></dialog><dialog class="ring alarm" role="alertdialog" aria-label="Warnung"></dialog><dialog class="idle" aria-label="Uhr"></dialog><div class="tips" role="status"></div>`;
      this._root = this.shadowRoot.querySelector(".wrap");
      this._bg = this.shadowRoot.querySelector(".bg");
      this._dlg = this.shadowRoot.querySelector("dialog");
      this._warnDlg = this.shadowRoot.querySelector(".alarm"); this._alarms = null; this._warn = [];
      for (const ev of ["cancel", "close"]) this._warnDlg.addEventListener(ev, () => { if (ev === "cancel" || !this._warnDlg.open) this._warnClose(); });
      this._idleDlg = this.shadowRoot.querySelector(".idle"); this._idleAt = Date.now(); this._idleMin = null; this._curves = new Map(); this._curveWant = new Set(); this._doors = new Map(); this._sound = null;
      this._idleDlg.addEventListener("click", (e) => { e.stopPropagation(); this._idleClose(); });
      this._idleDlg.addEventListener("close", () => { if (!this._idleDlg.open) this._idleClose(); });
      this._onTouch = (e) => {
        if (e.type === "pointermove" && (e.pointerType !== "mouse" || !(e.movementX || e.movementY))) return;
        this._idleAt = Date.now();
        if (["click", "keydown"].includes(e.type)) this._unlockSound();
        // Ein Finger weckt erst beim Loslassen, sonst träfe das Tippen gleich etwas auf dem Dashboard.
        if (this._idleDlg.open && ["pointermove", "keydown"].includes(e.type)) { if (e.type === "keydown") e.preventDefault(); this._idleClose(); }
      };
      this._tipBox = this.shadowRoot.querySelector(".tips"); this._tips = new Map(); this._outAt = 0; this._out = []; this._ups = [];
      try { this._tipBox.popover = "manual"; } catch { /* alter Browser */ }
      try { this._seen = JSON.parse(localStorage.getItem("raum-dashboard:gesehen")) || {}; } catch { this._seen = {}; }
      this._lists = new Map(); this._events = null; this._monthEv = null; this._month = 0; this._artBad = new Set();
      this._ringDlg = this.shadowRoot.querySelector(".ring"); this._ring = null; this._bells = null;
      try { this._bell = localStorage.getItem("raum-dashboard:klingel"); } catch { this._bell = null; }
      this._ringDlg.addEventListener("cancel", () => this._ringClose());
      // „close“ kommt verspätet. Hat die Karte selbst geschlossen, ist alles erledigt, und ein neues Klingeln bleibt stehen.
      this._ringDlg.addEventListener("close", () => { if (this._ringShut) this._ringShut = false; else this._ringClose(); });
      this._ringDlg.addEventListener("click", (e) => { if (e.target === this._ringDlg) this._ringClose(); });
      this._room = null; this._popup = null; this._armed = null; this._imps = new Map(); this._must = null; this._begun = false;
      this._pending = new Map(); this._want = new Map(); this._runs = new Map(); this._before = new Map(); this._tap = null;
      this._levels = new Map(); this._turningOn = new Set(); this._snaps = null;
      this._edit = false; this._layout = this._cachedLayout(); this._shared = null;
      this._camAt = Date.now(); this._camBad = new Set(); this._busy = new Map(); this._ran = null;
      this._fx = this._loadFx(); this._probe = null; this._applyFx();
      this._onScroll = () => this._scrollProbe();
      this._onSeen = () => { if (document.hidden) this._keepPlace(true); if (!document.hidden && Date.now() - this._camAt >= CAM_EVERY) this._camTick(); };
      this.shadowRoot.addEventListener("error", (e) => { if (e.target.dataset?.art != null) { this._artBad.add(e.target.getAttribute("src")); return this._schedule(); } if (e.target.dataset?.ring != null) return this._ringBroken(); const id = e.target.dataset?.cam; if (id) { this._camBad.add(id); this._schedule(); } }, true);
      this._onPop = () => { this._edit = false; this._room = this._fromHash(); this._closePopup(); this._render(); };
      this.shadowRoot.addEventListener("click", (e) => this._click(e));
      this.shadowRoot.addEventListener("pointerdown", (e) => this._down(e));
      this.shadowRoot.addEventListener("keydown", (e) => this._key(e));
      for (const ev of ["input", "change"]) this.shadowRoot.addEventListener(ev, (e) => this._slide(e));
      this.shadowRoot.addEventListener("contextmenu", (e) => { if (e.target.closest("[data-e]")) e.preventDefault(); });
      // Browser melden das Schließen manchmal verspätet. Ist das Fenster dann schon wieder offen, gilt die Meldung nicht mehr.
      this._dlg.addEventListener("close", () => { if (this._dlg.open) return; this._popup = null; this._dlg.replaceChildren(); this._camWatch(); this._calmCheck(); });
      this._dlg.addEventListener("touchstart", (e) => this._swipeStart(e), { passive: true });
      this._dlg.addEventListener("click", (e) => { if (e.target === this._dlg) this._closePopup(); });
    }

    // --- Schnittstelle zu Home Assistant
    static getStubConfig() { return { view: "house" }; }
    static getConfigForm() {
      useLang(document.querySelector("home-assistant")?.hass);
      const ent = (name, d, multiple) => ({ name, selector: { entity: { filter: { domain: d }, ...(multiple && { multiple: true }) } } });
      const tone = (name, own) => ({ name, selector: { select: { mode: "dropdown", options: [["off", "Kein Ton"], ["ding", "Ding-Dong"], ["gong", "Gong"], ["melody", "Melodie"], ["soft", "Sanft"], ["alarm", "Alarmton"], ...(own ? [["own", "Eigener Ton"]] : [])].map(([value, x]) => ({ value, label: tr(x) })) } } });
      const labels = {
        view: "Ansicht", area: "Raum", title: "Eigener Titel", hide: "Diese Geräte nie anzeigen", hide_areas: "Diese Räume ausblenden (nur Hausansicht)", hide_greeting: "Begrüßung „Hallo …“ ausblenden", soft_look: "Weicher Look",
        solar: "Solarleistung (mehrere möglich)", grid_import: "Netzbezug", grid_export: "Einspeisung",
        battery_soc: "Speicher-Ladestand", battery_charge: "Speicher lädt", battery_discharge: "Speicher entlädt",
        outdoor_temperature: "Außentemperatur", outdoor_humidity: "Außenfeuchte", wind: "Wind", rain: "Regen heute",
        status: "Zusätzlich im Status anzeigen",
        cameras: "Angepinnte Kameras (bis zu 4)", hide_cameras: "Kameras nicht in der Hausansicht zeigen",
        warn_off: "Für diese Melder kein Warnfenster", warn_more: "Weitere Melder mit Warnfenster", hide_warnings: "Kein Warnfenster zeigen", show_people: "Zeigen, wer zu Hause ist", people: "Nur diese Personen", no_popup_done: "Kein Pop-up, wenn ein Haushaltsgerät fertig ist", no_popup_offline: "Kein Pop-up bei nicht erreichbaren Geräten", popup_updates: "Pop-up bei neuen Updates", idle_after: "Uhr und Wetter anzeigen, wenn niemand tippt", idle_temperature: "Temperatur auf der Uhr", idle_humidity: "Luftfeuchtigkeit auf der Uhr", night_mode: "Nachts", night_from: "Nacht beginnt um", night_to: "Nacht endet um", night_switch: "Nacht über einen Schalter steuern",
        sound_bell: "Klingel", sound_bell_file: "Eigener Ton für die Klingel", sound_warn: "Warnungen (Rauch, Wasser …)", sound_done: "Haushaltsgerät fertig", sound_notice: "Andere Hinweise", sound_bell_volume: "Lautstärke der Klingel", sound_warn_volume: "Lautstärke der Warnungen", sound_volume: "Lautstärke der anderen Töne", sound_quiet: "Nachts nur bei Warnungen",
        always_ask: "Vor dem Schalten immer nachfragen", hide_light_color: "Knopf für Lampenfarbe ausblenden", hide_climate_mode: "Knopf für den Klima-Modus ausblenden", hide_cover_position: "Rollläden nicht durch Wischen einstellen", hide_helpers: "Timer, Auswahllisten und Zahlenwerte nicht zeigen", no_balance: "Blöcke im Raum nicht gleichmäßig verteilen", weather: "Wetterdienst", hide_forecast: "Vorhersage nicht zeigen", hide_energy: "Energie von heute nicht zeigen", no_popup_timer: "Kein Pop-up, wenn ein Timer abgelaufen ist", no_swipe_close: "Fenster nicht durch Runterwischen schließen", charts: "Kurven zeigen für", charts_hours: "Zeitraum", charts_on: "Diese immer mit Kurve zeigen", charts_off: "Diese nie mit Kurve zeigen", door_openers: "Türöffner", door_seconds: "Schalter nach so vielen Sekunden ausschalten", door_direct: "Ohne Nachfrage öffnen", door_in_house: "Türöffner auch in der Hausansicht zeigen", offline_off: "Diese Geräte nie als Ausfall melden", hide_offline: "Nicht erreichbare Geräte nicht zeigen", hide_updates: "Updates nicht zeigen", hide_machines: "Restzeit von Haushaltsgeräten nicht zeigen", calendars: "Kalender", calendar_view: "Kalender anzeigen als", list_view: "Listen anzeigen als", hide_media: "Laufende Geräte nicht in der Hausansicht zeigen", lists: "Einkaufs- und Aufgabenlisten", shopping_lists: "Diese als Einkaufslisten anzeigen", doorbells: "Weitere Klingeln", doorbell_camera: "Kamera zur Klingel", cars: "Weitere Autos", hide_cars: "Autos nicht in der Hausansicht zeigen", buttons: "Eigene Knöpfe (mehrere möglich)", buttons_direct: "Ohne Nachfrage starten",
        fitness: "Fitnesswerte (mehrere möglich)", fitness_place: "Wo anzeigen (nur Hausansicht)", fitness_area: "In diesem Raum",
        background: "Hintergrund", background_image: "Bild", background_color_1: "Farbe 1", background_color_2: "Farbe 2", background_color_3: "Farbe 3 (freiwillig)",
        background_angle: "Richtung", background_speed: "Tempo", background_strength: "Stärke", background_dim: "Abdunkeln",
      };
      return {
        schema: [
          { name: "view", required: true, selector: { select: { mode: "dropdown", options: [{ value: "house", label: tr("Ganzes Haus") }, { value: "room", label: tr("Ein Raum") }] } } },
          { name: "area", selector: { area: {} } },
          { type: "expandable", name: "", title: tr("Personalisieren (freiwillig)"), icon: "mdi:tune-variant", flatten: true, schema: [
            { type: "expandable", name: "", title: tr("Aussehen und Hintergrund"), icon: "mdi:palette", flatten: true, schema: [
              { name: "title", selector: { text: {} } },
              { name: "hide_greeting", selector: { boolean: {} } },
              { name: "soft_look", selector: { boolean: {} } },
              { name: "background", selector: { select: { mode: "dropdown", options: [{ value: "default", label: tr("Standard") }, { value: "image", label: tr("Eigenes Bild") }, { value: "gradient", label: tr("Eigener Farbverlauf") }, { value: "aurora", label: tr("Bewegt: Polarlicht") }, { value: "silk", label: tr("Bewegt: Seide") }, { value: "rays", label: tr("Bewegt: Lichtstrahlen") }, { value: "waves", label: tr("Bewegt: Wellenlinien") }, { value: "points", label: tr("Bewegt: Lichtpunkte") }, { value: "christmas", label: tr("Weihnachten: Winternacht und Schnee") }] } } },
              { name: "background_image", selector: { media: { accept: ["image/*"], clearable: true, image_upload: true, hide_content_type: true } } },
              { type: "grid", name: "", flatten: true, schema: [1, 2, 3].map((n) => ({ name: `background_color_${n}`, selector: { color_rgb: {} } })) },
              { name: "background_speed", selector: { number: { min: 0, max: 300, step: 10, mode: "slider", unit_of_measurement: "%" } } },
              { name: "background_strength", selector: { number: { min: 20, max: 200, step: 10, mode: "slider", unit_of_measurement: "%" } } },
              { name: "background_angle", selector: { number: { min: 0, max: 360, step: 5, mode: "slider", unit_of_measurement: "°" } } },
              { name: "background_dim", selector: { number: { min: 0, max: 90, step: 5, mode: "slider", unit_of_measurement: "%" } } },
            ] },
            { type: "expandable", name: "", title: tr("Kameras (nur Hausansicht)"), icon: "mdi:cctv", flatten: true, schema: [
              { name: "cameras", selector: { entity: { filter: { domain: "camera" }, multiple: true, reorder: true } } },
              { name: "hide_cameras", selector: { boolean: {} } },
            ] },
            { type: "expandable", name: "", title: tr("Türklingel"), icon: "mdi:doorbell", flatten: true, schema: [
              { name: "doorbells", selector: { entity: { filter: [{ domain: "event" }, { domain: "binary_sensor" }], multiple: true } } },
              { name: "doorbell_camera", selector: { entity: { filter: { domain: "camera" } } } },
              { name: "door_openers", selector: { entity: { filter: { domain: ["button", "input_button", "script", "lock", "switch", "input_boolean"] }, multiple: true, reorder: true } } },
              { name: "door_seconds", selector: { number: { min: 1, max: 60, step: 1, mode: "box", unit_of_measurement: "s" } } },
              { name: "door_direct", selector: { boolean: {} } },
              { name: "door_in_house", selector: { boolean: {} } },
            ] },
            { type: "expandable", name: "", title: tr("Töne"), icon: "mdi:volume-high", flatten: true, schema: [
              tone("sound_bell", true),
              { name: "sound_bell_file", selector: { media: { accept: ["audio/*"], clearable: true } } },
              tone("sound_warn"), tone("sound_done"), tone("sound_notice"),
              { name: "sound_bell_volume", selector: { number: { min: 5, max: 100, step: 5, mode: "slider", unit_of_measurement: "%" } } },
              { name: "sound_warn_volume", selector: { number: { min: 5, max: 100, step: 5, mode: "slider", unit_of_measurement: "%" } } },
              { name: "sound_volume", selector: { number: { min: 5, max: 100, step: 5, mode: "slider", unit_of_measurement: "%" } } },
              { name: "sound_quiet", selector: { boolean: {} } },
            ] },
            { type: "expandable", name: "", title: tr("Warnungen"), icon: "mdi:alert", flatten: true, schema: [
              { name: "warn_off", selector: { entity: { filter: [{ domain: "binary_sensor", device_class: Object.keys(DANGER) }, { domain: "alarm_control_panel" }], multiple: true } } },
              { name: "warn_more", selector: { entity: { filter: { domain: "binary_sensor" }, multiple: true } } },
              { name: "hide_warnings", selector: { boolean: {} } },
            ] },
            { type: "expandable", name: "", title: tr("Ruhebildschirm"), icon: "mdi:clock-outline", flatten: true, schema: [
              { name: "idle_after", selector: { select: { mode: "dropdown", options: [{ value: "0", label: tr("Nie") }, ...[1, 2, 5, 10, 30].map((n) => ({ value: String(n), label: `${tr("nach {0} min", n)}${n === 5 ? ` (${tr("Standard")})` : ""}` }))] } } },
              ent("idle_temperature", "sensor"), ent("idle_humidity", "sensor"),
              { name: "night_mode", selector: { select: { mode: "dropdown", options: [{ value: "off", label: tr("Wie am Tag") }, { value: "dim", label: tr("Dunkler") }, { value: "red", label: tr("Rot und dunkel") }] } } },
              { type: "grid", name: "", flatten: true, schema: [{ name: "night_from", selector: { time: { no_second: true } } }, { name: "night_to", selector: { time: { no_second: true } } }] },
              { name: "night_switch", selector: { entity: { filter: { domain: ["input_boolean", "binary_sensor", "schedule", "switch"] } } } },
            ] },
            { type: "expandable", name: "", title: tr("Geräte in den Räumen"), icon: "mdi:palette", flatten: true, schema: [
              { name: "hide_light_color", selector: { boolean: {} } },
              { name: "hide_climate_mode", selector: { boolean: {} } },
              { name: "hide_cover_position", selector: { boolean: {} } },
              { name: "hide_helpers", selector: { boolean: {} } },
              { name: "no_balance", selector: { boolean: {} } },
            ] },
            { type: "expandable", name: "", title: tr("Verlaufskurven (nur Raumansicht)"), icon: "mdi:chart-line", flatten: true, schema: [
              { name: "charts", selector: { select: { mode: "dropdown", options: [["air", `${tr("Temperatur und Luftwerte")} (${tr("Standard")})`], ["all", tr("Alle Messwerte")], ["pick", tr("Nur ausgewählte Geräte")], ["off", tr("Aus")]].map(([value, label]) => ({ value, label })) } } },
              { name: "charts_hours", selector: { select: { mode: "dropdown", options: [6, 24, 72].map((n) => ({ value: String(n), label: `${tr("{0} Stunden", n)}${n === 24 ? ` (${tr("Standard")})` : ""}` })) } } },
              { name: "charts_on", selector: { entity: { filter: { domain: ["sensor", "climate"] }, multiple: true, reorder: true } } },
              { name: "charts_off", selector: { entity: { filter: { domain: ["sensor", "climate"] }, multiple: true } } },
            ] },
            { type: "expandable", name: "", title: tr("Hinweise und Pop-ups"), icon: "mdi:bell-badge", flatten: true, schema: [
              { name: "no_popup_done", selector: { boolean: {} } },
              { name: "no_popup_timer", selector: { boolean: {} } },
              { name: "no_popup_offline", selector: { boolean: {} } },
              { name: "popup_updates", selector: { boolean: {} } },
              { name: "no_swipe_close", selector: { boolean: {} } },
              { name: "offline_off", selector: { device: { multiple: true } } },
              { name: "hide_offline", selector: { boolean: {} } },
              { name: "hide_updates", selector: { boolean: {} } },
              { name: "hide_machines", selector: { boolean: {} } },
            ] },
            { type: "expandable", name: "", title: tr("Personen (nur Hausansicht)"), icon: "mdi:account-group", flatten: true, schema: [
              { name: "show_people", selector: { boolean: {} } },
              { name: "people", selector: { entity: { filter: { domain: "person" }, multiple: true, reorder: true } } },
            ] },
            { type: "expandable", name: "", title: tr("Termine und Listen (nur Hausansicht)"), icon: "mdi:calendar-check", flatten: true, schema: [
              { name: "calendars", selector: { entity: { filter: { domain: "calendar" }, multiple: true } } },
              { name: "calendar_view", selector: { select: { mode: "dropdown", options: [{ value: "list", label: tr("Die nächsten fünf Termine") }, { value: "full", label: tr("Die nächsten fünf Termine mit Ort") }, { value: "next", label: tr("Nur der nächste Termin (kompakt)") }, { value: "month", label: tr("Ganzer Monat") }] } } },
              { name: "lists", selector: { entity: { filter: { domain: "todo" }, multiple: true, reorder: true } } },
              { name: "shopping_lists", selector: { entity: { filter: { domain: "todo" }, multiple: true } } },
              { name: "list_view", selector: { select: { mode: "dropdown", options: [{ value: "items", label: tr("Mit Einträgen") }, { value: "count", label: tr("Nur die Anzahl (kompakt)") }] } } },
            ] },
            { type: "expandable", name: "", title: tr("Musik und Fernseher (nur Hausansicht)"), icon: "mdi:music", flatten: true, schema: [
              { name: "hide_media", selector: { boolean: {} } },
            ] },
            { type: "expandable", name: "", title: tr("Schnellzugriff (nur Hausansicht)"), icon: "mdi:gesture-tap-button", flatten: true, schema: [
              { name: "buttons", selector: { entity: { filter: { domain: ["scene", "script", "button", "input_button", "light", "switch", "input_boolean", "fan", "humidifier", "timer", "select", "input_select", "number", "input_number"] }, multiple: true, reorder: true } } },
              { name: "buttons_direct", selector: { boolean: {} } },
              { name: "always_ask", selector: { entity: { filter: { domain: ["switch", "input_boolean", "fan", "humidifier", "cover", "button", "input_button", "script", "scene"] }, multiple: true } } },
            ] },
            { type: "expandable", name: "", title: tr("Autos (nur Hausansicht)"), icon: "mdi:car", flatten: true, schema: [
              { name: "cars", selector: { device: { multiple: true } } },
              { name: "hide_cars", selector: { boolean: {} } },
            ] },
            { type: "expandable", name: "", title: tr("PV-Anlage (nur Hausansicht)"), icon: "mdi:solar-power", flatten: true, schema: [ent("solar", "sensor", true), ent("grid_import", "sensor"), ent("grid_export", "sensor"), ent("battery_soc", "sensor"), ent("battery_charge", "sensor"), ent("battery_discharge", "sensor"), { name: "hide_energy", selector: { boolean: {} } }] },
            { type: "expandable", name: "", title: tr("Wetter und Status (nur Hausansicht)"), icon: "mdi:weather-partly-cloudy", flatten: true, schema: [ent("weather", "weather"), { name: "hide_forecast", selector: { boolean: {} } }, ent("outdoor_temperature", "sensor"), ent("outdoor_humidity", "sensor"), ent("wind", "sensor"), ent("rain", "sensor"), { name: "status", selector: { entity: { multiple: true } } }] },
            { type: "expandable", name: "", title: tr("Fitness"), icon: "mdi:heart-pulse", flatten: true, schema: [ent("fitness", "sensor", true), { name: "fitness_place", selector: { select: { mode: "dropdown", options: [{ value: "house", label: tr("Auf der Hausübersicht") }, { value: "room", label: tr("In einem Raum") }, { value: "both", label: tr("Beides") }] } } }, { name: "fitness_area", selector: { area: {} } }] },
            { type: "expandable", name: "", title: tr("Räume und Geräte ausblenden"), icon: "mdi:eye-off", flatten: true, schema: [
              { name: "hide_areas", selector: { area: { multiple: true } } },
              { name: "hide", selector: { entity: { multiple: true } } },
            ] },
          ] },
        ],
        computeLabel: (s) => (labels[s.name] && tr(labels[s.name])) || s.title || s.name,
        computeHelper: (s) => tr(({ no_balance: "Sonst füllt die Karte die Spalten so, dass möglichst wenig Lücken bleiben. Schalte das hier ein, wenn du eine feste Reihenfolge willst.", hide_helpers: "Laufende Timer erscheinen sonst auch in der Hausansicht.", hide_energy: "Die Werte kommen aus dem Energie-Dashboard von Home Assistant. Ist keins eingerichtet, rechnet die Karte mit den Sensoren von hier.", weather: "Ohne Auswahl gilt der erste gefundene Wetterdienst.", charts_on: "Sie bekommen in ihrem Raum eine eigene Kachel, egal was oben eingestellt ist, außer bei „Aus“.", sound_bell_volume: "Ohne Auswahl so laut wie die anderen Töne.", sound_warn_volume: "Ohne Auswahl 100 %.", sound_volume: "Ohne Auswahl 70 %. Stelle das Gerät selbst auf volle Lautstärke, dann bestimmen diese Regler, wie laut die Töne sind.", always_ask: "Für Geräte, die niemand aus Versehen auslösen soll, zum Beispiel ein Tor, das als Schalter eingebunden ist. „Alle Rollläden“ lässt sie aus.", idle_temperature: "Ohne Auswahl gilt die Außentemperatur der Karte, sonst der Wetterdienst.", night_switch: "Freiwillig, zum Beispiel ein Helfer. Ist er gewählt, gelten die Uhrzeiten nicht.", sound_bell: "Töne spielen nur Dashboard-Geräte ab. Browser erlauben Töne erst, nachdem die Seite einmal angetippt wurde.", sound_bell_file: "Nur für „Eigener Ton“.", sound_quiet: "Die Nachtzeit stellst du unter „Ruhebildschirm“ ein.", door_openers: "Erscheint als Knopf im Klingel-Fenster. Am besten ist eine Taste oder ein Skript. Einen Schalter schaltet die Karte nach kurzer Zeit wieder aus.", idle_after: "Erscheint nur auf Dashboard-Geräten. Ein Tippen bringt das Dashboard zurück. Klingel und Warnungen gehen immer vor.", warn_off: "Rauch, Gas, Kohlenmonoxid und Wasser lösen von selbst ein Warnfenster aus.", warn_more: "Regenmelder von Wetterstationen sind schon ausgenommen. Hier kannst du sie trotzdem hinzufügen.", people: "Leer lassen, um alle zu zeigen.", lists: "Zum Beispiel Listen aus Bring.", doorbells: "Klingeln erkennt die Karte meist von selbst. Das Fenster erscheint auf Geräten, die du neben „Effekte“ als Dashboard-Gerät einschaltest.", no_popup_done: "Pop-ups erscheinen nur auf Geräten, die du neben „Effekte“ als Dashboard-Gerät einschaltest.", offline_off: "Zum Beispiel ein Drucker, der meistens aus ist.", doorbell_camera: "Nur nötig, wenn die Kamera nicht zum selben Gerät wie die Klingel gehört.", cars: "Gängige Auto-Integrationen erkennt die Karte von selbst. Fehlt dein Auto, wähle hier sein Gerät.", buttons: "Zum Beispiel Szenen, Skripte, Lampen oder Steckdosen.", buttons_direct: "Skripte und Tasten starten dann schon beim ersten Tippen. Szenen tun das immer, außer es stecken Tore, Türen oder Schlösser darin.", cameras: "Diese erscheinen direkt mit Bild, in der gewählten Reihenfolge. Alle anderen öffnest du über „Kameras“.", soft_look: "Durchsichtigere Karten und blassere Farben, dafür weniger Kontrast.", background_image: "Nur für „Eigenes Bild“.", background_color_3: "Farben gelten für den Farbverlauf und alle bewegten Hintergründe außer Weihnachten.", background_speed: "Für bewegte Hintergründe, normal sind 100 %. Ist im Gerät „Bewegung reduzieren“ eingeschaltet, stehen sie still.", background_strength: "Leuchtkraft von Polarlicht, Seide, Lichtstrahlen und Wellenlinien, normal sind 100 %.", background_angle: "Für Farbverlauf und Seide.", background_dim: "Ohne Angabe wählt die Karte einen Wert, bei dem die Schrift lesbar bleibt." })[s.name] || ""),
      };
    }
    setConfig(config) {
      if (!config) throw new Error(tr("Keine Konfiguration"));
      this._config = { view: config.area && !config.view ? "room" : "house", ...config };
      this._index = null;
      this._room = this._fromHash();
      this._schedule();
    }
    set hass(hass) {
      const old = this._hass;
      this._hass = hass;
      this._lostAt = hass.connected === false ? this._lostAt || Date.now() : 0;
      const registry = useLang(hass) || !old || old.entities !== hass.entities || old.devices !== hass.devices || old.areas !== hass.areas || old.floors !== hass.floors;
      // Beim ersten Mal, und erneut, falls das Gerät gerade keine Verbindung hatte (Tablet wacht auf).
      if (!old || (this._shared == null && Date.now() - this._asked > 10000)) this._loadLayout();
      if (!this._snaps) { this._snaps = {}; this._loadSnaps().then(() => this._schedule()); }
      if (old) for (const id of this._watched || []) if (id.startsWith("light.") && old.states[id] !== hass.states[id]) this._trackLevel(id, old.states[id], hass.states[id]);
      if (old) for (const [id, w] of this._want) if (old.states[id] !== hass.states[id] && (hass.states[id]?.state === "on") === w.on) this._forget(id);
      if (this._bells && !registry) { this._ringCheck(); this._warnCheck(); this._tipCheck(); }
      if (registry) this._index = null; // Neues Gerät, anderer Raum, umbenannt: neu einsortieren
      if (registry || this._watched?.some((id) => old.states[id] !== hass.states[id])) {
        // Im Sparmodus werden Messwerte gesammelt gezeichnet statt bei jeder einzelnen Änderung.
        if (this._eco && old && !registry) this._lazy ??= setTimeout(() => { this._lazy = null; this._schedule(); }, 400);
        else this._schedule();
      }
    }
    get hass() { return this._hass; }
    set isPanel(v) { this._root.classList.toggle("panel", !!v); }
    set layout(v) { this._root.classList.toggle("panel", v === "panel"); }
    getCardSize() { return 12; }
    getGridOptions() { return { columns: "full", min_columns: 6 }; }
    connectedCallback() {
      // Verschiebt Home Assistant die Karte nur, bleibt alles, wie es ist. Sonst gilt die Einstellung für den Start.
      if (Date.now() - (this._goneAt || 0) > 2000) { this._begun = false; if (this._config) this._room = this._fromHash(); }
      this._idleAt = Date.now(); clearInterval(this._idleTimer); this._idleTimer = setInterval(() => { this._idleTick(); this._timerTick(); }, 1000); for (const ev of TOUCH) window.addEventListener(ev, this._onTouch, { capture: true, passive: ev !== "keydown" }); clearInterval(this._tipTimer); this._tipTimer = setInterval(() => { if (!this._index) return; this._tipCheck(true); if (this._machines.size) this._schedule(); this._extra(); }, 30000); window.addEventListener("popstate", this._onPop); document.addEventListener("visibilitychange", this._onSeen); window.addEventListener("scroll", this._onScroll, { passive: true, capture: true }); this._bgKey = null; this._schedule();
      this._lock ??= new MutationObserver(() => this._calmCheck());
      this._lock.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      this._calmCheck();
    }
    // Home Assistant legt über die ganze Seite einen Filter, solange ein Fenster offen ist (Klasse wa-scroll-lock).
    // Zusammen mit bewegtem Hintergrund und Weichzeichnern müsste der Browser jedes Bild mehrfach
    // berechnen und flackert. Solange ruht beides.
    _calmCheck() {
      this._calm = this._dlg.open || this._ringDlg.open || this._warnDlg.open || this._idleDlg.open || document.documentElement.classList.contains("wa-scroll-lock");
      this._bg.classList.toggle("calm", this._calm);
    }
    disconnectedCallback() { this._goneAt = Date.now(); this._swipeEnd?.(); this._evenEye?.disconnect(); this._evenEye = null; clearInterval(this._idleTimer); for (const ev of TOUCH) window.removeEventListener(ev, this._onTouch, { capture: true }); this._idleClose(); clearInterval(this._tipTimer); this._tips.clear(); this._tipPut(); window.removeEventListener("scroll", this._onScroll, { capture: true }); clearInterval(this._feedTimer); this._feedTimer = null; this._ringClose(); this._warn = []; this._warnClose(); clearTimeout(this._lazy); this._lazy = null; document.removeEventListener("visibilitychange", this._onSeen); clearInterval(this._camTimer); this._camTimer = null; this._lock?.disconnect(); window.removeEventListener("popstate", this._onPop); clearTimeout(this._armTimer); this._stopMove?.(); this._edit = false; this._bgStop?.(); this._bgStop = null; }

    // --- Geräte einsortieren
    _build() {
      const { entities, devices, areas, floors = {}, states } = this._hass;
      const hide = new Set(list(this._config.hide));
      const own = new Set(["solar", "grid_import", "grid_export", "battery_soc", "battery_charge", "battery_discharge"].flatMap((k) => list(this._config[k])));
      const powerDevices = new Set();
      for (const e of Object.values(entities)) if (e.device_id && states[e.entity_id]?.attributes.device_class === "power") powerDevices.add(e.device_id);
      this._cars = this._findCars(hide);
      const inCar = new Set([...this._cars.values()].flatMap((c) => c.ids));
      const blank = (id, name) => ({ cars: [], machines: [], id, name, scenes: [], lights: [], switches: [], covers: [], gates: [], climate: [], windows: [], detectors: [], robots: [], cameras: [], media: [], locks: [], alarms: [], more: [], helpers: [], air: [], batteries: [], sensors: [] });
      const rooms = new Map(Object.values(areas).map((a) => [a.area_id, Object.assign(blank(a.area_id, a.name), { area: a })]));
      const none = blank("", tr("Ohne Raum"));
      for (const e of Object.values(entities)) {
        const id = e.entity_id, st = states[id];
        if (!st || e.hidden || hide.has(id) || inCar.has(id)) continue;
        const room = rooms.get(e.area_id || devices[e.device_id]?.area_id) || none;
        const d = domain(id), dc = st.attributes.device_class;
        if (d === "sensor" && dc === "battery") { if (!own.has(id)) room.batteries.push(id); continue; }
        if (e.entity_category) continue; // Einstellungen und Diagnose gehören nicht aufs Dashboard
        if (d === "button" && ["identify", "restart", "update"].includes(dc)) continue;
        if (d === "cover" && this._isGate(id)) { room.gates.push(id); continue; }
        if (CATEGORY[d] === "helpers" && this._config.hide_helpers) continue;
        if (CATEGORY[d]) { room[CATEGORY[d]].push(id); continue; }
        if (d === "binary_sensor" && DETECTORS.has(dc)) { room[OPENINGS.has(dc) ? "windows" : "detectors"].push(id); continue; }
        if (d === "sensor") {
          const air = AIR.includes(dc) && !powerDevices.has(e.device_id) && !NOT_ROOM_AIR.has(e.platform);
          room[air ? "air" : "sensors"].push(id);
        }
      }
      for (const [id] of this._cars) (rooms.get(devices[id].area_id) || none).cars.push(id);
      this._machines = this._findMachines(hide);
      for (const [id] of this._machines) (rooms.get(devices[id].area_id) || none).machines.push(id);
      const all = [...rooms.values(), none];
      for (const r of all) {
        // Ein Tor meldet sich oft doppelt: als Rollladen/Tor und als Kontakt. Das Tor gewinnt.
        if (r.gates.length) r.windows = r.windows.filter((id) => states[id].attributes.device_class !== "garage_door");
        for (const k of [...KINDS, "sensors"]) r[k].sort((a, b) => this._name(a, r).localeCompare(this._name(b, r), "de", { numeric: true }));
        for (const k of KINDS) r[k] = this._sorted(`items:${r.id}:${k}`, r[k]);
        r.visible = KINDS.some((k) => k !== "helpers" && r[k].length) || r.air.length > 0 || r.cars.length > 0 || r.machines.length > 0;
        r.temp = this._tempSource(r);
        r.humidity = r.area?.humidity_entity_id || this._outdoorFirst(r.air.filter((id) => states[id].attributes.device_class === "humidity"))[0];
      }
      // Ausgeblendet wird nur die Raumkarte. Die Geräte zählen im Haus weiter mit.
      const hidden = new Set(list(this._config.hide_areas));
      const shown = all.filter((r) => r.visible && r.area && !hidden.has(r.id));
      const order = Object.values(floors).sort((a, b) => (a.level ?? 99) - (b.level ?? 99));
      const groups = [], singles = [];
      for (const f of order) {
        const rs = shown.filter((r) => r.area.floor_id === f.floor_id);
        if (rs.length > 1) groups.push({ key: f.floor_id, name: f.name, rooms: rs });
        else if (rs.length) singles.push({ name: f.name, rooms: rs });
      }
      if (singles.length) groups.push({ key: "*einzeln", name: singles.map((s) => s.name).join(", "), rooms: singles.flatMap((s) => s.rooms) });
      const loose = shown.filter((r) => !floors[r.area.floor_id]);
      if (loose.length) groups.push({ key: "*ohne", name: tr(groups.length ? "Weitere Räume" : "Räume"), rooms: loose });
      const seen = this._inRoom; this._inRoom = true; // hier nur sortieren: ausgeblendete Räume zählen in den Übersichten mit
      for (const g of groups) g.rooms = this._sorted(`rooms:${g.key}`, g.rooms, (r) => r.id);
      this._inRoom = seen;
      this._index = { rooms, all, groups };
      const weather = Object.keys(states).filter((id) => id.startsWith("weather."));
      const cfg = Object.entries(this._config).filter(([k]) => !["type", "view", "area", "title", "hide", "hide_areas", "hide_cameras", "hide_cars", "cars", "hide_warnings", "show_people", "warn_off", "calendar_view", "list_view", "hide_media", "hide_offline", "offline_off", "hide_updates", "hide_machines", "no_popup_done", "no_popup_offline", "popup_updates", "charts", "charts_hours", "idle_after", "night_mode", "night_from", "night_to", "sound_bell", "sound_bell_file", "sound_warn", "sound_done", "sound_notice", "fitness_place", "fitness_area"].includes(k)).flatMap(([, v]) => list(v)).filter((v) => typeof v === "string");
      this._watched = [...new Set([...all.flatMap((r) => [r.humidity, r.area?.temperature_entity_id, ...[...KINDS, "air", "batteries", "sensors"].flatMap((k) => r[k])]), ...inCar, ...[...this._machines.values()].flatMap((m) => [m.time, m.state]), ...weather, ...cfg, ...(this._config.show_people ? this._people() : [])])].filter(Boolean);
    }
    // Ein Haushaltsgerät hat einen Sensor für die Restzeit und einen für den Zustand.
    _findMachines(hide) {
      const { entities, devices, states } = this._hass, by = new Map(), out = new Map();
      if (this._config.hide_machines) return out;
      for (const e of Object.values(entities)) if (e.device_id && states[e.entity_id] && !hide.has(e.entity_id)) (by.get(e.device_id) || by.set(e.device_id, []).get(e.device_id)).push(e);
      for (const [dev, es] of by) {
        if (!devices[dev] || es.some((e) => /^(vacuum|lawn_mower|media_player)\./.test(e.entity_id))) continue;
        const sensors = es.filter((e) => domain(e.entity_id) === "sensor"), dc = (e) => states[e.entity_id].attributes.device_class;
        const known = sensors.some((e) => WASH_BY.has(e.platform)), clock = (e) => ["timestamp", "duration"].includes(dc(e));
        const time = sensors.filter((e) => known ? WASH.time.test(e.translation_key) : clock(e) && /remain|rest_?zeit|finish_time|completion_time|time_to_end|end_time/.test(e.entity_id)).sort((a, b) => (dc(b) === "timestamp") - (dc(a) === "timestamp"))[0];
        const state = sensors.find((e) => known ? WASH.state.test(e.translation_key) : list(states[e.entity_id].attributes.options).some((o) => /^(run|running|washing)$/i.test(o)));
        if (time && state) out.set(dev, { id: dev, time: time.entity_id, state: state.entity_id, name: devices[dev].name_by_user || devices[dev].name || this._name(state.entity_id) });
      }
      return out;
    }
    _phase(m) {
      const v = this._s(m.state)?.state.toLowerCase();
      if (!v || v === "unavailable" || v === "unknown") return "";
      return PHASE.find(([, x]) => x.test(v))?.[0] || "run";
    }
    _left(m) { // Restzeit in Minuten
      const s = this._s(m.time); if (!s || !this._ok(m.time)) return null;
      const u = s.attributes.unit_of_measurement, n = u ? parseFloat(s.state) * ({ s: 1 / 60, h: 60, d: 1440 }[u] || 1) : (Date.parse(s.state) - Date.now()) / 60000;
      return n > 0 && n < 2880 ? Math.ceil(n) : null;
    }
    _mins(n) { return n < 60 ? `${n} min` : `${Math.floor(n / 60)} h${n % 60 ? ` ${n % 60} min` : ""}`; }
    // Fertige Geräte bleiben drei Stunden stehen, auch wenn sie sich inzwischen abgeschaltet haben.
    _machState(id) {
      const m = this._machines.get(id), p = this._phase(m), at = READY.get(id) ?? (p === "done" ? Date.parse(this._s(m.state).last_changed) : 0);
      return ["done", "idle", ""].includes(p) ? (Date.now() - at < 108e5 ? "done" : "idle") : p;
    }
    _machine(id) {
      const m = this._machines.get(id), p = this._machState(id), left = p === "run" || p === "pause" ? this._left(m) : null, rest = left && tr("noch {0}", this._mins(left));
      const big = p === "bad" ? tr("Braucht Hilfe") : p === "done" ? tr("Fertig") : p === "pause" ? tr("Pausiert") : p === "run" ? rest || tr("Läuft") : tr(this._phase(m) ? "Aus" : "Nicht erreichbar");
      return this._pill({ tone: { run: "blue", done: "green", pause: "orange", bad: "red" }[p] || "", ic: "washer", small: p === "pause" && rest ? `${m.name}, ${rest}` : m.name, big, id: m.state, k: id, act: "info" });
    }
    // --- Töne, nur auf Dashboard-Geräten
    _wantsSound() { return this._hass && this._bellOn() && ["bell", "warn", "done", "notice"].some((k) => (this._config[`sound_${k}`] || "off") !== "off"); }
    // Browser geben den Ton erst nach einer Berührung frei.
    _unlockSound() {
      if (SOUND.ctx?.state === "running" || !this._wantsSound()) return;
      try { SOUND.ctx ??= new (window.AudioContext || window.webkitAudioContext)(); SOUND.ctx.resume().catch(() => {}); } catch { /* kein Ton möglich */ }
    }
    // Warnungen sind ohne Einstellung immer voll laut, auch wenn der Rest leise ist.
    _soundLevel(slot) {
      const c = this._config, v = Number({ warn: c.sound_warn_volume ?? 100, bell: c.sound_bell_volume }[slot] ?? c.sound_volume ?? 70);
      return Math.min(100, Math.max(5, v || 70)) / 100;
    }
    // Nach dem Neuladen sperren viele Browser den Ton. Sonst bliebe unbemerkt, dass Warnungen stumm sind.
    _muteCheck() {
      const want = this._wantsSound() && !!this.getClientRects().length;
      if (want && !SOUND.ctx) { try { SOUND.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { /* kein Ton möglich */ } }
      const mute = want && !!SOUND.ctx && SOUND.ctx.state !== "running";
      this._muted = mute ? (this._muted || 0) + 1 : 0;
      const tip = this._muted > 2 && !this._muteOk;
      if (tip === this._tips.has("mute")) return;
      if (tip) this._tips.set("mute", { ic: "mute", tone: "orange", title: tr("Töne sind noch aus"), text: tr("Einmal irgendwo antippen, dann kann dieses Gerät Töne abspielen.") }); else this._tips.delete("mute");
      this._tipPut();
    }
    _ping(slot, times = AGAIN[slot] || 1) {
      const c = this._config, kind = c[`sound_${slot}`] || "off", now = Date.now();
      if (kind === "off" || !this._bellOn() || (slot !== "warn" && c.sound_quiet && this._night())) return;
      if (now - (SOUND.at[slot] || 0) < 1200 || (LOUD[this._sound] || 0) > (LOUD[slot] || 0)) return; // Eine Warnung geht vor.
      SOUND.at[slot] = now; this._hush(); this._sound = slot;
      let n = 0;
      const go = () => {
        if (this._sound !== slot) return;
        this._play(kind, slot);
        if (++n < times) this._soundTimer = setTimeout(go, 4500); else this._soundTimer = setTimeout(() => { if (this._sound === slot) this._sound = null; }, 3500);
      };
      go();
    }
    _hush(slot) {
      if (slot && this._sound !== slot) return;
      clearTimeout(this._soundTimer); this._sound = null;
      SOUND.gain?.disconnect(); SOUND.gain = null; SOUND.audio?.pause(); SOUND.audio = null;
    }
    async _play(kind, slot) {
      const vol = this._soundLevel(slot);
      if (kind === "own") {
        const file = this._config.sound_bell_file, id = typeof file === "string" ? file : file?.media_content_id;
        try {
          const url = id.startsWith("media-source://") ? (await this._ws({ type: "media_source/resolve_media", media_content_id: id })).url : id;
          if (this._sound !== slot) return;
          SOUND.audio?.pause(); SOUND.audio = Object.assign(new Audio(this._hass.hassUrl?.(url) ?? url), { volume: vol });
          await SOUND.audio.play(); return;
        } catch (e) { if (this._sound !== slot || e?.name === "AbortError") return; kind = "ding"; }
      }
      try {
        const ctx = (SOUND.ctx ??= new (window.AudioContext || window.webkitAudioContext)());
        if (ctx.state !== "running") await Promise.race([ctx.resume(), new Promise((ok) => setTimeout(ok, 800))]);
        if (ctx.state !== "running" || this._sound !== slot) return; // Noch gesperrt: lieber kein Ton als ein verspäteter.
        SOUND.gain?.disconnect();
        const out = (SOUND.gain = ctx.createGain()), t = ctx.currentTime + 0.03; out.gain.value = vol * (kind === "gong" ? 0.5 : 1.2); out.connect(ctx.destination);
        for (const [hz, at, len, type = "sine"] of TONES[kind] || TONES.ding) for (const [k, loud] of type === "sine" ? [[1, 0.6], [2, 0.16], [3, 0.06]] : [[1, 0.7]]) {
          const o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = hz * k;
          g.gain.setValueAtTime(0.0001, t + at); g.gain.exponentialRampToValueAtTime(loud, t + at + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + at + len);
          o.connect(g).connect(out); o.start(t + at); o.stop(t + at + len + 0.05);
        }
      } catch { /* kein Ton möglich */ }
    }
    // --- Türöffner
    _openers() { return [...new Set(list(this._config.door_openers))].filter((id) => this._s(id)); }
    _doorText(id) {
      const st = this._doors.get(id);
      return !this._ok(id) ? tr("Nicht erreichbar") : this._armed === `door:${id}` ? tr("Nochmal tippen") : st ? tr({ busy: "Wird geöffnet …", done: "Geöffnet", bad: "Hat nicht geklappt" }[st]) : this._openers().length > 1 ? tr("{0} öffnen", this._name(id)) : tr("Tür öffnen");
    }
    _doorTone(id) { return this._armed === `door:${id}` ? "orange" : { done: "green", bad: "red" }[this._doors.get(id)] || ""; }
    async _openDoor(id) {
      if (!this._openers().includes(id) || !this._ok(id) || this._doors.get(id) === "busy") return;
      const d = domain(id), call = (x, y) => this._hass.callService(x, y, { entity_id: id }), set = (x) => { x ? this._doors.set(id, x) : this._doors.delete(id); this._schedule(); };
      set("busy");
      try {
        if (d === "lock") await call("lock", Number(this._s(id).attributes.supported_features) & 1 ? "open" : "unlock");
        else if (d === "button" || d === "input_button") await call(d, "press");
        else if (d === "script") await call("script", "turn_on");
        else {
          // Erst das Ausschalten vormerken, dann einschalten: So bleibt das Relais auch nach einem Neuladen nicht hängen.
          this._shutLater(id, Date.now() + Math.min(60, Math.max(1, Number(this._config.door_seconds) || 5)) * 1000);
          await call("homeassistant", "turn_on");
        }
        set("done");
      } catch { set("bad"); }
      setTimeout(() => { if (this._doors.get(id) !== "busy") set(null); }, 5000);
    }
    _shutNotes(change) {
      let n = {}; try { n = JSON.parse(localStorage.getItem(DOORS)) || {}; } catch { /* leer oder gesperrt */ }
      if (change) { change(n); try { localStorage.setItem(DOORS, JSON.stringify(n)); } catch { /* Speicher gesperrt */ } }
      return n;
    }
    _shutLater(id, at, tries = 0) {
      clearTimeout(SHUT.get(id));
      if (!tries) this._shutNotes((n) => { n[id] = at; });
      SHUT.set(id, setTimeout(async () => {
        try { await this._hass.callService("homeassistant", "turn_off", { entity_id: id }); SHUT.delete(id); this._shutNotes((n) => { delete n[id]; }); }
        catch { if (tries < 30) this._shutLater(id, Date.now() + 2000, tries + 1); }
      }, Math.max(0, at - Date.now())));
    }
    _shutResume() { for (const [id, at] of Object.entries(this._shutNotes())) if (!SHUT.has(id)) this._shutLater(id, Math.min(at, Date.now() + 6e4)); }
    // --- Ruhebildschirm: Uhr und Wetter, wenn ein Dashboard-Gerät eine Weile nicht berührt wird
    _idleAfter() { const n = Number(this._config.idle_after ?? 5); return this._bellOn() && n > 0 ? n : 0; }
    _idleTick() {
      if (!this._index || document.hidden) return;
      this._muteCheck();
      const n = this._idleAfter(), busy = this._ring || this._warn.length;
      if (this._idleDlg.open) {
        if (!n || busy) return this._idleClose();
        if (new Date().getMinutes() !== this._idleMin || this._lost() !== this._idleLost) this._idleDraw();
        return;
      }
      // Ist noch ein Fenster offen, etwa ein Kamerabild, wird länger gewartet.
      this._calmCheck();
      if (!n || busy || this._edit || this._fxOpen || this._drag || (IDLE && IDLE !== this) || !this.getClientRects().length || Date.now() - this._idleAt < n * 6e4 * (this._calm ? 6 : 1)) return;
      IDLE = this; this._idleDraw(); this._idleDlg.showModal(); this._calmCheck();
      // Offene Hinweise bleiben über der Uhr sichtbar.
      if (this._tips.size && this._tipBox.showPopover) { if (this._tipBox.matches(":popover-open")) this._tipBox.hidePopover(); this._tipBox.showPopover(); }
    }
    _idleClose() {
      if (IDLE === this) IDLE = null;
      this._idleAt = Date.now();
      if (!this._idleDlg.open) return;
      this._idleDlg.close(); this._idleDlg.replaceChildren(); this._calmCheck();
    }
    // Kurze Aussetzer zählen nicht.
    _lost() { return !!this._lostAt && Date.now() - this._lostAt > 15000; }
    _idleDraw() { this._idleMin = new Date().getMinutes(); this._idleLost = this._lost(); this._put(this._idleDlg, this._viewIdle()); const m = this._night() && this._config.night_mode; for (const x of ["dim", "red"]) this._idleDlg.classList.toggle(x, m === x); }
    _night() {
      const c = this._config, own = c.night_switch && this._s(c.night_switch);
      if (own) return own.state === "on";
      const min = (v, d) => { const [h, m] = String(v || d).split(":").map(Number); return Number.isFinite(h) ? h * 60 + (m || 0) : 0; }, d = new Date(), n = d.getHours() * 60 + d.getMinutes(), a = min(c.night_from, "22:00"), b = min(c.night_to, "06:30");
      return a <= b ? n >= a && n < b : n >= a || n < b;
    }
    _viewIdle() {
      const c = this._config, now = new Date(), min = now.getMinutes(), { all } = this._index, facts = [];
      const wid = this._wid(true), w = wid && this._s(wid);
      const tid = [c.idle_temperature, c.outdoor_temperature].find((id) => id && this._s(id) && !Number.isNaN(parseFloat(this._s(id).state))), hum = c.idle_humidity && this._s(c.idle_humidity) && this._ok(c.idle_humidity) ? this._val(c.idle_humidity, 0) : "";
      const temp = tid ? this._val(tid, 1) : w?.attributes.temperature != null ? `${this._num(w.attributes.temperature)}\u00a0${w.attributes.temperature_unit || this._deg().trim()}` : "";
      const sky = w ? this._hass.formatEntityState?.(w) || "" : "", ic = w ? SKY[w.state] || "cloud" : "thermo";
      if (this._lost()) facts.push(["warn", "red", tr("Keine Verbindung, Werte veraltet")]);
      const e = this._events?.items?.find((x) => x.b > now);
      if (e && this._feedOn()) facts.push(["calendar", "blue", [this._day(e.a), e.all ? "" : e.a < now ? tr("läuft bis {0}", this._time(e.b)) : this._time(e.a), e.title].filter(Boolean).join(" · ")]);
      for (const [id, m] of this._machines) {
        const p = this._machState(id), left = p === "run" ? this._left(m) : null;
        if (["run", "done", "bad"].includes(p)) facts.push(["washer", { run: "blue", done: "green", bad: "red" }[p], `${m.name}: ${p === "bad" ? tr("Braucht Hilfe") : p === "done" ? tr("Fertig") : left ? tr("noch {0}", this._mins(left)) : tr("Läuft")}`]);
      }
      const open = all.flatMap((r) => r.windows).filter((id) => this._s(id)?.state === "on").length;
      if (open) facts.push(["window", "orange", lang === "de" && open === 1 ? "1 Fenster/Tür offen" : tr("{0} Fenster/Türen offen", open)]);
      // Der Inhalt wandert jede Minute ein wenig, damit sich auf dem Bildschirm nichts einbrennt.
      return `<div class="clock" data-k="c" style="transform:translate(${(min % 5 - 2) * 7}px,${(min % 7 - 3) * 5}px)"><time>${esc(this._time(now))}</time><p>${esc(now.toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "long" }))}</p>${temp || sky || hum ? `<p class="sky">${icon(ic, "blue")}<b>${esc(temp)}</b>${sky ? `<span>${esc(sky)}</span>` : ""}${hum ? `${icon("drop", "blue")}<span>${esc(hum)}</span>` : ""}</p>` : ""}${facts.length ? `<ul>${facts.slice(0, 4).map(([i, t, x]) => `<li>${icon(i, t)}<span>${esc(x)}</span></li>`).join("")}</ul>` : ""}</div>`;
    }
    _feedOn() { return list(this._config.calendars).length > 0; }
    // --- Hinweise: Ausfälle, Updates und fertige Geräte
    // Einzelne fehlende Werte sind normal. Ein Ausfall ist nur, wenn vom ganzen Gerät nichts mehr kommt.
    _findOut() {
      const { entities, devices, states } = this._hass, c = this._config, off = new Set([...list(c.hide), ...list(c.offline_off)]), by = new Map();
      for (const e of Object.values(entities)) {
        const s = states[e.entity_id];
        if (!s || !e.device_id || e.platform === "mobile_app" || off.has(e.entity_id) || off.has(e.device_id) || /^(update|button|event|scene)\./.test(e.entity_id)) continue;
        const d = by.get(e.device_id) || by.set(e.device_id, { id: e.device_id, first: e.entity_id, area: e.area_id, at: 0, gone: true }).get(e.device_id);
        if (s.state !== "unavailable") d.gone = false;
        d.at = Math.max(d.at, Date.parse(s.last_changed));
      }
      const gone = [...by.values()].filter((d) => d.gone && devices[d.id] && devices[d.id].entry_type !== "service");
      this._gone = new Set(gone.map((d) => d.id));
      return gone.filter((d) => Date.now() - d.at >= OUT_FOR).map((d) => ({ ...d, name: (devices[d.id].name_by_user || devices[d.id].name || this._name(d.first)).trim(), room: this._hass.areas[devices[d.id].area_id || d.area]?.name || "" })).sort((a, b) => a.name.localeCompare(b.name, lang));
    }
    _findUps() {
      const { entities, states } = this._hass, off = new Set(list(this._config.hide));
      return Object.keys(states).filter((id) => domain(id) === "update" && states[id].state === "on" && !entities[id]?.hidden && !off.has(id));
    }
    _mark(key, ids) {
      const old = this._seen[key] || [], next = [...new Set(ids)];
      if (old.length === next.length && next.every((x) => old.includes(x))) return;
      this._seen[key] = next;
      try { localStorage.setItem("raum-dashboard:gesehen", JSON.stringify(this._seen)); } catch { /* Speicher gesperrt */ }
    }
    _upKey(id) { return `${id}|${this._s(id)?.attributes.latest_version || ""}`; }
    _tipCheck(force) {
      if (!this._index || !this.isConnected) return;
      const c = this._config, show = this._bellOn(), before = [...this._tips.keys()].join();
      for (const [id, m] of this._machines) {
        const p = this._phase(m), was = MACH.get(id); if (!p) continue;
        // Manche Geräte melden kein „fertig“, sondern halten einfach an, wenn die Zeit um ist.
        const over = p === "done" || (p === "idle" && !/^(aborting|cancel)$/.test(this._s(m.state).state) && (was?.left == null || was.left <= 10));
        if (p === "run" || p === "pause" || p === "bad") READY.delete(id);
        if (p === "run" || p === "pause") { this._tips.delete(`done:${id}`); this._tips.delete(`bad:${id}`); }
        if (["run", "pause"].includes(was?.p) && over) {
          READY.set(id, Date.now()); this._tips.delete(`bad:${id}`);
          if (show && !c.no_popup_done) this._tips.set(`done:${id}`, { ic: "washer", tone: "green", title: tr("{0} ist fertig", m.name), text: this._now() });
          this._schedule();
        } else if (p === "bad" && was && was.p !== "bad" && show && !c.no_popup_done) this._tips.set(`bad:${id}`, { ic: "warn", tone: "red", title: tr("{0} braucht Hilfe|Gerät", m.name), text: this._now() });
        MACH.set(id, { p, left: p === "run" || p === "pause" ? this._left(m) ?? was?.left : null });
      }
      for (const id of this._index.all.flatMap((r) => r.helpers).filter((x) => domain(x) === "timer")) {
        const t = this._s(id), was = TIMER.get(id);
        if (!t) continue;
        if (t.state === "active") this._tips.delete(`done:${id}`);
        // Auch ein abgebrochener Timer ist „idle“, aber vor seiner Zeit.
        else if (t.state === "idle" && was?.state === "active" && Date.parse(t.last_changed) >= Date.parse(was.end) - 500 && show && !c.no_popup_timer) this._tips.set(`done:${id}`, { ic: "timer", tone: "blue", title: tr("{0} ist abgelaufen", this._name(id)), text: this._now() });
        TIMER.set(id, { state: t.state, end: t.attributes.finishes_at });
      }
      const now = Date.now();
      if (force || now - this._outAt > 20000) {
        this._outAt = now;
        const old = `${this._out.map((d) => d.id)}|${this._ups}`;
        this._out = c.hide_offline ? [] : this._findOut(); this._ups = c.hide_updates ? [] : this._findUps();
        if (!c.hide_offline) this._mark("offline", (this._seen.offline || []).filter((id) => this._gone.has(id)));
        if (!c.hide_updates) this._mark("updates", (this._seen.updates || []).filter((k) => this._ups.some((id) => this._upKey(id) === k)));
        const lost = this._out.filter((d) => !(this._seen.offline || []).includes(d.id)), ups = this._ups.filter((id) => !(this._seen.updates || []).includes(this._upKey(id)));
        const some = (names) => names.slice(0, 3).join(", ") + (names.length > 3 ? ` ${tr("und {0} weitere", names.length - 3)}` : "");
        const put = (key, on, tip) => { if (on) this._tips.set(key, tip()); else this._tips.delete(key); };
        put("offline", show && !c.no_popup_offline && lost.length, () => ({ ic: "unplug", tone: "orange", title: lost.length === 1 ? tr("1 Gerät ist nicht erreichbar") : tr("{0} Geräte sind nicht erreichbar", lost.length), text: some(lost.map((d) => d.name)), go: "offline" }));
        put("updates", show && c.popup_updates && ups.length, () => ({ ic: "update", tone: "blue", title: ups.length === 1 ? tr("Update verfügbar") : tr("{0} Updates verfügbar", ups.length), text: some(ups.map((id) => this._upName(id))), go: "updates" }));
        if (old !== `${this._out.map((d) => d.id)}|${this._ups}`) this._schedule();
      }
      if (!show) for (const k of [...this._tips.keys()]) if (k !== "test") this._tips.delete(k);
      const fresh = [...this._tips.keys()].filter((k) => !before.split(",").includes(k));
      if (fresh.length && this._tipsRan) this._ping(fresh.some((k) => /^(done|bad):/.test(k)) ? "done" : "notice");
      this._tipsRan = true; // Was beim Laden schon ansteht, bleibt still.
      if (force || before !== [...this._tips.keys()].join()) this._tipPut();
    }
    _now() { return this._time(new Date()); }
    _upName(id) { const a = this._s(id).attributes; return a.title || this._name(id); }
    _tipPut() {
      const el = this._tipBox;
      morph(el, Object.assign(document.createElement("template"), { innerHTML: [...this._tips].slice(-3).map(([k, t]) => `<div class="tip" data-k="${esc(k)}">${icon(t.ic, t.tone)}<div><b>${esc(t.title)}</b><span>${esc(t.text)}</span></div><div class="acts">${t.go ? `<button class="act" data-k="go" data-a="tipgo" data-v="${esc(k)}">${tr("Ansehen")}</button>` : ""}<button class="act blue" data-k="ok" data-a="tipok" data-v="${esc(k)}">${tr("Verstanden")}</button></div></div>`).join("") }).content);
      if (!el.showPopover) return;
      const open = el.matches(":popover-open");
      if (this._tips.size && this.isConnected ? !open : false) el.showPopover(); else if (!this._tips.size && open) el.hidePopover();
    }
    _tipOk(k) {
      if (k === "offline") this._mark("offline", [...(this._seen.offline || []), ...this._out.map((d) => d.id)]);
      if (k === "updates") this._mark("updates", [...(this._seen.updates || []), ...this._ups.map((id) => this._upKey(id))]);
      this._tips.delete(k); this._tipPut();
    }
    _viewHints(kind) {
      const rows = kind === "offline" ? this._out.map((d) => this._pill({ ic: "unplug", icTone: "orange", small: d.room || tr("Ohne Raum"), big: d.name, id: d.first, act: "info" }))
        : this._ups.map((id) => { const a = this._s(id).attributes; return this._pill({ ic: "update", icTone: "blue", small: [a.installed_version, a.latest_version].filter(Boolean).join(" → "), big: this._upName(id), id, act: "info" }); });
      const text = rows.length ? (kind === "offline" ? "Seit mindestens 15 Minuten ohne Verbindung." : "") : kind === "offline" ? "Alle Geräte sind erreichbar." : "Alles ist aktuell.";
      return this._sheet(kind, kind === "offline" ? ["Nicht erreichbare Geräte", "unplug", "orange"] : ["Updates", "update", "blue"], `${text ? `<p class="sub">${tr(text)}</p>` : ""}<div class="pair wide">${rows.join("")}</div>`);
    }
    // Ein Auto ist ein Gerät einer Auto-Integration mit Reichweite, Tank oder Ladestand samt Schloss.
    // Ihre Hausspeicher und Wallboxen gehören nicht dazu. Von Hand gewählte Geräte gelten immer.
    _findCars(hide) {
      const { entities, devices, states } = this._hass, own = new Set(list(this._config.cars)), by = new Map(), cars = new Map();
      for (const e of Object.values(entities)) {
        if (!e.device_id || !devices[e.device_id] || !states[e.entity_id] || e.hidden || hide.has(e.entity_id) || !(CARS.has(e.platform) || own.has(e.device_id))) continue;
        by.has(e.device_id) ? by.get(e.device_id).push(e) : by.set(e.device_id, [e]);
      }
      for (const [dev, es] of by) {
        const name = devices[dev].name_by_user || devices[dev].name || tr("Auto");
        const all = es.map((e) => { const s = states[e.entity_id], own = (s.attributes.friendly_name || "").replace(name, ""); return { id: e.entity_id, d: domain(e.entity_id), dc: s.attributes.device_class, u: s.attributes.unit_of_measurement || "", t: `${e.translation_key || ""} ${e.entity_id.split(".")[1]} ${own}`.toLowerCase().replace(/[_\-./()]+/g, " ") }; });
        const best = ({ unit, yes, no, prefer, less, dc }) => all.filter((x) => x.d === "sensor" && unit.test(x.u) && !no.test(x.t) && (yes.test(x.t) || (dc && x.dc === dc)))
          .map((x) => [x.id, (yes.test(x.t) ? 2 : 0) + (dc && x.dc === dc ? 2 : 0) + (prefer?.test(x.t) ? 1 : 0) - (less?.test(x.t) ? 2 : 0)]).sort((a, b) => b[1] - a[1])[0]?.[0];
        const first = (d, ok) => all.find((x) => x.d === d && ok(x))?.id, many = (ok) => all.filter(ok).map((x) => x.id);
        const c = { name, soc: best(CAR.soc), range: best(CAR.range), fuel: best(CAR.fuel), lock: first("lock", (x) => !NOT_BODY.test(x.t)), climate: first("climate", (x) => !/overheat|protection|seat|sitz/.test(x.t)),
          locked: first("binary_sensor", (x) => x.dc === "lock" && !NOT_BODY.test(x.t)), place: first("device_tracker", (x) => !/route|origin/.test(x.t)),
          plug: first("binary_sensor", (x) => x.dc === "plug") || first("sensor", (x) => /plug state|charger connection/.test(x.t)),
          charging: many((x) => (x.d === "binary_sensor" && x.dc === "battery_charging") || (x.d === "sensor" && x.dc !== "power" && !x.u && /charg\w* (state|status)\b|ladestatus|ladezustand/.test(x.t) && !/power|port|connect|type|mode/.test(x.t))),
          power: first("sensor", (x) => x.dc === "power" && /charg|lade/.test(x.t)), left: first("sensor", (x) => x.dc === "duration" && /charg|lade/.test(x.t)),
          doors: many((x) => (x.d === "binary_sensor" && ["door", "window", "opening", "garage_door"].includes(x.dc) && !NOT_BODY.test(x.t)) || (x.d === "cover" && !NOT_BODY.test(x.t))), ids: all.map((x) => x.id) };
        if (own.has(dev) || c.range || c.fuel || (c.soc && c.lock)) cars.set(dev, c);
      }
      return cars;
    }
    _outdoorFirst(ids) {
      const score = (id) => { const n = `${id} ${this._s(id)?.attributes.friendly_name}`.toLowerCase(); return /indoor|innen|dewpoint|taupunkt|windchill|feels|gefühlt/.test(n) ? 2 : /outdoor|außen/.test(n) ? 0 : 1; };
      return [...ids].sort((a, b) => score(a) - score(b));
    }
    // Reihenfolge: in HA beim Bereich gewählt, dann Heizung, dann Raumfühler.
    _tempSource(r) {
      if (r.area?.temperature_entity_id) return r.area.temperature_entity_id;
      const heat = r.climate.find((id) => this._s(id).attributes.current_temperature != null);
      return heat || this._outdoorFirst(r.air.filter((id) => this._s(id).attributes.device_class === "temperature"))[0];
    }

    // --- Werte
    _s(id) { return this._hass.states[id]; }
    _ok(id) { const s = this._s(id)?.state; return s != null && s !== "unavailable"; }
    _on(id) { return this._want.get(id)?.on ?? this._s(id)?.state === "on"; }
    // Zeigt den neuen Zustand sofort. Kommt keine Bestätigung, gilt nach 4 Sekunden wieder der echte.
    _expect(ids, on, level) {
      for (const id of ids) {
        clearTimeout(this._want.get(id)?.timer);
        this._want.set(id, { on, level, timer: setTimeout(() => { this._want.delete(id); this._schedule(); }, 4000) });
      }
    }
    _forget(id) { this._busy.delete(id); clearTimeout(this._want.get(id)?.timer); this._want.delete(id); }
    _num(v, digits = 1) { return Number(v).toLocaleString(this._hass.locale?.language || "de", { maximumFractionDigits: digits }); }
    _val(id, digits = 1) {
      const s = this._s(id);
      if (!s || ["unavailable", "unknown"].includes(s.state)) return tr("kein Messwert");
      if (s.state === "" || Number.isNaN(Number(s.state))) return this._hass.formatEntityState?.(s) ?? s.state;
      const u = s.attributes.unit_of_measurement;
      return this._num(s.state, digits) + (u ? (u === "%" && !spaced() ? u : `\u00a0${u}`) : "");
    }
    _deg() { return `\u00a0${this._hass.config?.unit_system?.temperature || "°C"}`; }
    _name(id, room) {
      let n = (this._s(id)?.attributes.friendly_name || id).trim();
      if (room?.name && n.toLowerCase().startsWith(room.name.toLowerCase() + " ")) n = n.slice(room.name.length + 1);
      return n;
    }
    // Eigenes Symbol aus Home Assistant, sonst das der Karte. strict: nur von Hand am Gerät gewählte,
    // nicht die, die eine Integration mitbringt (etwa wechselnde Batteriesymbole).
    _ic(id, own, strict) {
      const n = this._hass.entities[id]?.icon || (!strict && this._s(id)?.attributes.icon);
      // Gesichter sind als Linie zu kleinteilig, Home Assistant hat dafür eigene Linienfassungen.
      return /^[\w-]+:[\w-]+$/.test(n || "") ? n.replace(/^mdi:emoticon(?!.*outline).*$/, "$&-outline") : own;
    }
    _temp(r) {
      const s = r.temp && this._s(r.temp);
      const v = s && (domain(r.temp) === "climate" ? s.attributes.current_temperature : s.state);
      return v == null || v === "" || Number.isNaN(Number(v)) ? null : Number(v);
    }
    _isGate(id) { const s = this._s(id); return ["garage", "gate", "door"].includes(s?.attributes.device_class) || /(tor|gate)$/i.test((s?.attributes.friendly_name || "").trim()); }
    _isOpen(id) { const s = this._s(id); return this._ok(id) && s.state !== "unknown" && s.state !== "closed"; }
    _coverText(id) {
      const s = this._s(id);
      if (!this._ok(id)) return tr("Nicht erreichbar");
      if (s.state === "opening") return tr("Öffnet …");
      if (s.state === "closing") return tr("Schließt …");
      if (s.state === "closed") return tr("Zu");
      const p = s.attributes.current_position;
      return p == null || p >= 100 ? tr("Offen") : tr("{0} offen", percent(p));
    }
    _coverSummary(ids) {
      const open = ids.filter((id) => this._isOpen(id)).length;
      if (ids.length === 1) return tr(open ? "Rollladen offen" : "Rollladen zu");
      return !open ? tr("Rollläden zu") : open === ids.length ? tr("{0} Rollläden offen", open) : tr("{0} von {1} Rollläden offen", open, ids.length);
    }
    _windowSummary(ids) {
      const open = ids.filter((id) => this._on(id)), word = ids.every((id) => this._s(id).attributes.device_class === "window") ? "Fenster" : "Fenster/Türen";
      return open.length ? tr(`{0} ${word} offen`, open.length) : tr(`${word} zu`);
    }
    _lowest(ids) { const v = ids.map((id) => Number(this._s(id)?.state)).filter((n) => !Number.isNaN(n)); return v.length ? Math.min(...v) : null; }

    // --- Bausteine
    _pill({ tone = "", ic, icTone, small, big, act, id, k, x = "", off, extra = "", cls = "" }) {
      const body = `${extra}${icon(ic, icTone ?? (tone || "mute"))}<span class="x"><span>${esc(small)}</span><b>${esc(big)}</b></span>`;
      const attrs = `class="pill ${tone} ${cls} ${off ? "off" : ""}" data-k="${esc(k || id || small)}"`;
      return act ? `<button ${attrs} data-a="${act}" data-v="${esc(id || "")}" data-x="${esc(x)}" ${id && id.includes(".") ? `data-e="${esc(id)}"` : ""}>${body}</button>` : `<div ${attrs}>${body}</div>`;
    }
    _light(id, room) {
      const s = this._s(id), on = this._on(id), small = this._name(id, room);
      if (!this._ok(id)) return this._pill({ ic: this._ic(id, "bulb"), small, big: tr("Nicht erreichbar"), id, act: "info", off: true });
      const modes = s.attributes.supported_color_modes || [];
      const dim = modes.some((m) => m !== "onoff");
      if (!dim) return this._pill({ tone: on ? "amber" : "", ic: this._ic(id, "bulb"), small, big: tr(on ? "An" : "Aus"), id, act: "toggle" });
      // Gerade eingeschaltet, aber noch nicht bestätigt: erwartete Helligkeit zeigen.
      const level = s.state === "on" ? s.attributes.brightness ?? 255 : this._want.get(id)?.level || this._levels.get(id)?.level;
      const pct = this._pending.get(id) ?? (on ? Math.max(1, Math.round((level || 255) / 2.55)) : 0);
      // Der Slider hat die Farbe der Lampe, bei Weiß wärmer oder kühler.
      const hue = pct ? this._tintNow(id) : "";
      const html = this._pill({ ic: this._ic(id, "bulb"), icTone: hue ? "" : pct ? "amber" : "mute", small, big: !pct ? tr("Aus") : level || this._pending.has(id) ? percent(pct) : tr("An"), id, act: "toggle", cls: "dimmed", extra: `<i class="track"><i class="fill" style="transform:translateX(${pct - 100}%)${hue ? `;background:${this._tintFill(hue)}` : ""}"></i></i>` })
        .replace("<button ", `<button data-dim="${pct}" `);
      const tint = this._tints(id);
      if (!room || this._edit || this._config.hide_light_color || !(tint.white || tint.color)) return html;
      return `<div class="lamp" data-k="${esc(id)}">${html}<button class="round" data-a="lamp" data-v="${esc(id)}" aria-label="${esc(small)}: ${tr("Farbe und Weißton ändern")}">${icon("palette")}${hue ? `<i style="background:${this._tintCss(hue)}"></i>` : ""}</button></div>`;
    }
    _tints(id) { const m = this._s(id)?.attributes.supported_color_modes || []; return { white: m.includes("color_temp"), color: m.some((x) => ["hs", "xy", "rgb", "rgbw", "rgbww"].includes(x)) }; }
    // Farben als kurzer Text: „k2700“ ist ein Weißton in Kelvin, „h120,100“ Farbton und Kräftigkeit.
    _tintNow(id) {
      if (this._picked?.id === id && this._popup?.kind === "lamp") return this._picked.x;
      const a = this._s(id)?.attributes || {}, [h, sat] = list(a.hs_color);
      return a.color_mode === "color_temp" && a.color_temp_kelvin ? `k${a.color_temp_kelvin}` : h != null && a.color_mode !== "white" ? `h${Math.round(h)},${Math.round(sat)}` : "";
    }
    _sameTint(x, y) {
      if (!x || !y || x[0] !== y[0]) return false;
      const [a, b = 0] = x.slice(1).split(",").map(Number), [c, d = 0] = y.slice(1).split(",").map(Number);
      if (x[0] === "k") return Math.abs(a - c) < 60;
      return Math.abs(b - d) < 6 && (Math.min(Math.abs(a - c), 360 - Math.abs(a - c)) < 5 || (b < 5 && d < 5));
    }
    // Sechs Favoriten. Solange niemand etwas geändert hat, sind es gängige Farben.
    _myTints() { return (Array.isArray(this._layout.colors) ? this._layout.colors : ["h0,100", "h25,100", "h120,100", "h175,100", "h230,100", "h325,80"]).filter((x) => /^(k\d+|h\d+,\d+)$/.test(x)); }
    // Im Slider steht weiße Schrift. Helle Farben werden deshalb so weit abgedunkelt, dass sie lesbar bleibt.
    _tintFill(x) {
      if (x[0] === "k") return this._tintCss(x, 3);
      const c = rgb(...x.slice(1).split(",").map(Number)).map((v) => (v / 255) ** 2.2), light = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
      return hex(c.map((v) => 255 * (v * Math.min(1, 0.16 / light)) ** (1 / 2.2)));
    }
    _tintCss(x, at = 2) {
      const [a, b] = x.slice(1).split(",").map(Number);
      if (x[0] === "h") return hex(rgb(a, b));
      const i = WHITES.findIndex(([k]) => k >= a), hi = WHITES[i < 0 ? WHITES.length - 1 : i], lo = WHITES[Math.max(0, (i < 0 ? WHITES.length : i) - 1)], p = hi[0] === lo[0] ? 0 : Math.min(1, Math.max(0, (a - lo[0]) / (hi[0] - lo[0])));
      const part = (c, n) => parseInt(c.slice(1 + n * 2, 3 + n * 2), 16);
      return hex([0, 1, 2].map((n) => part(lo[at], n) + (part(hi[at], n) - part(lo[at], n)) * p));
    }
    _viewLamp(id) {
      const a = this._s(id)?.attributes || {}, can = this._tints(id), lo = a.min_color_temp_kelvin || 2000, hi = a.max_color_temp_kelvin || 6500, now = this._tintNow(id), off = this._ok(id) ? "" : "disabled";
      const fits = WHITES.filter(([k]) => k >= lo && k <= hi), whites = fits.length ? fits : [[lo, "Warm", "#ffd2a1"], [hi, "Kalt", "#dfe9ff"]], swap = !!this._swap;
      const b = (x, name) => `<button class="swatch" data-k="${x}" data-a="tint" data-v="${esc(id)}" data-x="${x}" aria-pressed="${this._sameTint(x, now)}" ${off}><i style="background:${this._tintCss(x)}"></i><span>${esc(name)}</span></button>`;
      // Favoriten sind schlichte Kreise. Den Namen der nächsten Farbe hört nur, wer sich die Seite vorlesen lässt.
      const say = (x) => { const [v, sat] = x.slice(1).split(",").map(Number), far = (y) => Math.min(Math.abs(y - v), 360 - Math.abs(y - v)); return tr(x[0] === "k" || sat < 15 ? "Weißton" : HUES.reduce((p, q) => (far(q[0]) < far(p[0]) ? q : p))[2]); };
      const dot = (x) => `<button class="dot" data-k="${x}" data-a="${swap ? "slot" : "tint"}" data-v="${esc(id)}" data-x="${x}" aria-label="${esc(say(x))}" aria-pressed="${!swap && this._sameTint(x, now)}" style="background:${this._tintCss(x)}" ${off}></button>`;
      const [h, sat] = now[0] === "h" ? now.slice(1).split(",").map(Number) : [0, 0], k = now[0] === "k" ? Number(now.slice(1)) : Math.round((lo + hi) / 2);
      const mine = this._myTints().filter((x) => (x[0] === "k" ? can.white && Number(x.slice(1)) >= lo - 60 && Number(x.slice(1)) <= hi + 60 : can.color)), known = mine.find((x) => this._sameTint(x, now));
      // Favoriten gelten für alle Geräte. Ändern darf sie nur, wer auch anordnen darf.
      const act = (a, ic, text, x) => `<button class="act" data-k="${a}" data-a="${a}" data-v="${esc(id)}" data-x="${x}">${icon(ic)}${tr(text)}</button>`;
      const keep = !this._mayEdit() || !now ? "" : swap ? act("noswap", "close", "Abbrechen", "") : known ? act("untint", "close", "Aus Favoriten entfernen", known) : act("keeptint", "plus", "Als Favorit merken", now);
      const a1 = ((h - 90) * Math.PI) / 180, x1 = 50 + (Math.cos(a1) * sat) / 2, y1 = 50 + (Math.sin(a1) * sat) / 2;
      const wheel = `<div class="wheel" data-k="wheel" data-v="${esc(id)}" role="slider" tabindex="${off ? -1 : 0}" aria-label="${tr("Farbkreis")}" aria-valuemin="0" aria-valuemax="359" aria-valuenow="${h}" aria-valuetext="${now[0] === "h" ? this._tintCss(now) : ""}" ${off ? 'aria-disabled="true"' : ""}>${now[0] === "h" ? `<i style="left:${x1.toFixed(1)}%;top:${y1.toFixed(1)}%;background:${this._tintCss(now)}"></i>` : ""}</div>`;
      const favs = `<section data-k="m"><h3>${tr("Favoriten")}</h3>${swap ? `<p class="sub" data-k="t">${tr("Welchen Favoriten ersetzen? Tippe ihn an.")}</p>` : ""}${mine.length ? `<div class="dots ${swap ? "swap" : ""}" data-k="l">${mine.map(dot).join("")}</div>` : ""}${keep ? `<div class="acts keep" data-k="a">${keep}</div>` : ""}</section>`;
      return this._sheet(`lamp-${id}`, [this._name(id), "palette", "amber"], `<div class="pair" data-k="p">${this._light(id)}</div>${can.color ? `<section data-k="c"><h3>${tr("Farbe")}</h3>${wheel}<label class="slide" data-k="x"><span>${tr("Farbwert, z. B. #FF8800")}</span><input type="text" data-s="x" data-v="${esc(id)}" maxlength="20" autocomplete="off" spellcheck="false" value="${now[0] === "h" ? this._tintCss(now).toUpperCase() : ""}" ${off}></label></section>` : ""}${mine.length || keep ? favs : ""}${can.white ? `<section data-k="w"><h3>${tr("Weißton")}</h3><div class="swatches">${whites.map(([v, n]) => b(`k${v}`, tr(n))).join("")}</div><label class="slide" data-k="k"><span>${tr("Eigener Weißton")}</span><input type="range" data-s="k" data-v="${esc(id)}" min="${lo}" max="${hi}" step="50" value="${k}" style="background:linear-gradient(90deg,${this._tintCss(`k${lo}`)},${this._tintCss(`k${Math.round((lo + hi) / 2)}`)},${this._tintCss(`k${hi}`)})" ${off}></label></section>` : ""}`);
    }
    // Der Winkel ist der Farbton, der Abstand zur Mitte die Kräftigkeit.
    _wheel(e, el) {
      const id = el.dataset.v;
      if (e.button || !this._ok(id)) return;
      e.preventDefault(); el.focus({ preventScroll: true }); el.setPointerCapture?.(e.pointerId);
      const at = (m) => {
        const b = el.getBoundingClientRect(), x = m.clientX - b.left - b.width / 2, y = m.clientY - b.top - b.height / 2;
        this._slideAt = Date.now();
        this._tint(id, `h${(Math.round((Math.atan2(y, x) * 180) / Math.PI) + 450) % 360},${Math.min(100, Math.round((Math.hypot(x, y) / (b.width / 2)) * 100))}`, 200);
      };
      const move = (m) => { if (m.pointerId === e.pointerId) at(m); }, end = (m) => { if (m.pointerId !== e.pointerId) return; for (const [ev, fn] of [["pointermove", move], ["pointerup", end], ["pointercancel", end]]) window.removeEventListener(ev, fn); };
      window.addEventListener("pointermove", move); window.addEventListener("pointerup", end); window.addEventListener("pointercancel", end);
      at(e);
    }
    // Regler folgen der Lampe, außer sie werden gerade benutzt.
    _lampSync() {
      if (!["lamp", "value"].includes(this._popup?.kind)) return;
      const busy = Date.now() - (this._slideAt || 0) < 1500;
      for (const el of this._dlg.querySelectorAll("[data-s]")) if (el.type === "range" ? !busy : el !== this.shadowRoot.activeElement) el.value = el.getAttribute("value");
    }
    _slide(e) {
      const el = e.target.closest?.("[data-s]"), id = el?.dataset.v;
      if (!el || !this._ok(id)) return;
      if (el.dataset.s === "n") {
        if (e.type === "input") { this._slideAt = Date.now(); this._setValue(id, Number(el.value), 300); }
        return;
      }
      if (el.dataset.s === "t") {
        const v = Number(el.value.trim().replace(",", "."));
        if (e.type !== "change" || !el.value.trim()) return;
        return Number.isFinite(v) ? this._setValue(id, v) : this._toast(tr("Das ist keine Zahl."));
      }
      if (el.dataset.s === "x") {
        if (e.type !== "change" || !el.value.trim()) return;
        const c = readColor(el.value);
        if (!c) return this._toast(tr("Diesen Farbwert kenne ich nicht. Beispiel: #FF8800"));
        return this._tint(id, `h${c.join()}`);
      }
      if (e.type !== "input") return;
      this._slideAt = Date.now();
      this._tint(id, `k${Math.round(Number(el.value))}`, 200);
    }
    _tint(id, x, delay = 0) {
      const [a, b] = x.slice(1).split(",").map(Number);
      this._picked = { id, x }; this._expect([id], true); this._render();
      clearTimeout(this._tintTimer);
      this._tintTimer = setTimeout(() => this._call("light", "turn_on", { entity_id: id, ...(x[0] === "k" ? { color_temp_kelvin: a } : { hs_color: [a, b] }) }), delay);
    }
    // x kommt dazu, old geht weg. Ist alles belegt, wird erst gefragt, welcher Favorit weichen soll.
    async _keepTint(x, old) {
      if (!this._mayEdit()) return;
      if (x && !old && this._myTints().length >= 6) { this._swap = x; return this._render(); }
      await this._loadLayout(); // Vielleicht hat ein anderes Gerät inzwischen gespeichert.
      if (!this._mayEdit()) return;
      const now = this._myTints(), i = now.indexOf(old);
      this._swap = null;
      const next = !x ? now.filter((y) => y !== old) : i < 0 ? [...now, x].slice(-6) : now.map((y) => (y === old ? x : y));
      this._saveLayout({ ...this._layout, colors: [...new Set(next)] }, "Die Farbe konnte nicht gespeichert werden.");
    }
    _switch(id, room, direct) {
      const d = domain(id), small = this._name(id, room);
      if (!this._ok(id)) return this._pill({ ic: this._ic(id, "plug"), small, big: tr("Nicht erreichbar"), id, act: "info", off: true });
      // Ein Türrelais darf nirgends dauerhaft eingeschaltet bleiben: Es verhält sich überall wie der Türöffner.
      if (this._openers().includes(id)) return this._pill({ tone: this._doorTone(id), ic: this._ic(id, "door"), small, big: this._doorText(id), id, act: "door" });
      if (PRESS.has(d)) { const armed = this._armed === id; return this._pill({ tone: armed ? "orange" : "", ic: this._ic(id, "play"), small, big: tr(armed ? "Nochmal tippen" : this._ran === id ? "Gestartet" : "Starten"), id, act: "press", x: (d === "scene" ? !this._sceneAsks(id) : direct) ? "direct" : "" }); }
      if (CATEGORY[d] === "helpers") return this._helper(id, room);
      if (d === "fan" || d === "humidifier") return this._fan(id, room);
      const on = this._on(id), armed = this._armed === id;
      return this._pill({ tone: armed ? "orange" : on ? "green" : "", ic: this._ic(id, "plug"), small, big: tr(armed ? "Nochmal tippen" : on ? "An" : "Aus"), id, act: "toggle" });
    }
    _scene(id, room) { return this._switch(id, room); }
    // Szenen starten sofort. Nur wenn Tore, Türen, Schlösser oder eine Alarmanlage darin stecken, wird nachgefragt.
    // Home Assistant nennt die Geräte einer Szene in „entity_id“. Szenen von Lampenherstellern haben das nicht, sie schalten nur Licht.
    _sceneAsks(id, seen = new Set()) {
      return list(this._s(id)?.attributes.entity_id).some((x) => {
        if (seen.has(x)) return false;
        seen.add(x);
        const d = domain(x);
        return ["lock", "alarm_control_panel", "valve", "script", "automation"].includes(d) || (d === "cover" && this._isGate(x)) || this._asks(x) || this._openers().includes(x) || this._sceneAsks(x, seen); // auch Gruppen
      });
    }
    _ctl(id, tone, ic, small, big, buttons, show, extra = "") {
      return `<div class="pill ctl ${tone} ${this._ok(id) ? "" : "off"}" data-k="${esc(id)}">${extra}${this._ic(id) || show ? icon(this._ic(id, ic)) : ""}<button class="x" data-a="info" data-v="${esc(id)}"><span>${esc(small)}</span><b>${esc(big)}</b></button>${buttons}</div>`;
    }
    _cover(id, room) {
      const name = this._name(id, room), armed = this._armed === id, off = this._ok(id) ? "" : "disabled";
      const b = (svc, ic, label) => `<button class="round" data-a="cover" data-v="${esc(id)}" data-x="${svc}" aria-label="${esc(name)} ${label}" ${off}>${icon(ic)}</button>`;
      const bare = name.replace(/^Roll?l?laden\s+(?=\S)/i, ""), short = bare.charAt(0).toUpperCase() + bare.slice(1);
      const buttons = b("open_cover", "up", tr("öffnen")) + b("stop_cover", "stop", tr("anhalten")) + b("close_cover", "down", tr("schließen"));
      // Wer eine Höhe anfahren kann, lässt sich wie eine Lampe wischen. Tore nie, das wäre zu leicht aus Versehen passiert.
      const at = this._s(id).attributes.current_position;
      if (!this._config.hide_cover_position && !this._isGate(id) && !this._asks(id) && this._ok(id) && this._can(id, 4) && at != null) {
        const wish = this._pending.get(id), pct = Math.round(wish ?? at);
        return this._ctl(id, "dimmed", "blind", short, wish == null ? this._coverText(id) : this._dimText(id, wish), buttons, false, `<i class="track"><i class="fill blue" style="transform:translateX(${pct - 100}%)"></i></i>`).replace("<div ", `<div data-dim="${pct}" data-e="${esc(id)}" data-v="${esc(id)}" `);
      }
      return this._ctl(id, armed ? "orange" : this._isOpen(id) ? "blue" : "", "blind", short, armed ? tr("Nochmal tippen") : this._coverText(id), buttons);
    }
    // Beschriftung beim Wischen
    _dimText(id, pct) {
      const d = domain(id);
      if (d === "cover") return pct >= 100 ? tr("Offen") : pct ? tr("{0} offen", percent(pct)) : tr("Zu");
      if (d === "humidifier") return tr("Ziel {0}", percent(pct));
      return pct ? percent(pct) : tr("Aus");
    }
    // Manche Geräte kennen nur bestimmte Werte.
    _dimFit(id, pct) {
      const a = this._s(id).attributes, d = domain(id);
      if (d === "humidifier") return Math.min(a.max_humidity ?? 100, Math.max(a.min_humidity ?? 0, pct));
      if (d === "fan" && a.percentage_step > 1) return Math.min(100, Math.round(Math.round(pct / a.percentage_step) * a.percentage_step));
      return pct;
    }
    // --- Ventilatoren und Luftbefeuchter: Tippen schaltet, Wischen stellt die Stufe oder die Zielfeuchte ein
    _fan(id, room) {
      const a = this._s(id).attributes, wet = domain(id) === "humidifier", on = this._on(id), armed = this._armed === id, wish = this._pending.get(id);
      const slides = !this._asks(id) && (wet || this._can(id, 1)), pct = Math.round(wish ?? (wet ? a.humidity ?? a.min_humidity ?? 50 : on ? a.percentage ?? 100 : 0));
      const small = this._name(id, room), ic = this._ic(id, wet ? "drop" : "fan"), big = armed ? tr("Nochmal tippen") : !on ? tr("Aus") : slides ? this._dimText(id, pct) : tr("An");
      const html = slides ? this._pill({ ic, icTone: on ? "" : "mute", small, big, id, act: "toggle", cls: "dimmed", extra: `<i class="track"><i class="fill green" style="transform:translateX(${(on ? pct : 0) - 100}%)"></i></i>` }).replace("<button ", `<button data-dim="${pct}" `)
        : this._pill({ tone: armed ? "orange" : on ? "green" : "", ic, small, big, id, act: "toggle" });
      const more = wet ? list(a.available_modes).length : (this._can(id, 8) && list(a.preset_modes).length) || this._can(id, 2) || this._can(id, 4);
      return room && !this._edit && more ? `<div class="lamp" data-k="${esc(id)}">${html}<button class="round" data-a="fan" data-v="${esc(id)}" aria-label="${esc(small)}: ${tr("Modus ändern")}">${icon("sliders")}</button></div>` : html;
    }
    _viewFan(id) {
      const s = this._s(id), wet = domain(id) === "humidifier";
      if (!s) return this._sheet(`fan-${id}`, [this._name(id), "fan", "green"], "");
      const a = s.attributes, say = (k) => (x) => [x, this._hass.formatEntityAttributeValue?.(s, k, x) || x];
      const part = (title, key, now, items) => (items.length ? `<section data-k="${key}"><h3>${tr(title)}</h3><div class="pair">${items.map(([x, t]) => this._pill({ tone: x === now ? "blue" : "", ic: x === now ? "check" : "dots", small: x === now ? tr("Aktiv") : "", big: t, act: "fanset", id, k: `${key}-${x}`, x: `${key}:${x}`, off: !this._ok(id) })).join("")}</div></section>` : "");
      const rest = wet ? part("Modus", "mode", a.mode, list(a.available_modes).map(say("mode")))
        : (this._can(id, 8) ? part("Voreinstellung", "preset_mode", a.preset_mode, list(a.preset_modes).map(say("preset_mode"))) : "")
        + (this._can(id, 2) ? part("Schwenken", "oscillating", String(!!a.oscillating), [["true", tr("An")], ["false", tr("Aus")]]) : "")
        + (this._can(id, 4) ? part("Richtung", "direction", a.direction, [["forward", tr("Vorwärts")], ["reverse", tr("Rückwärts")]]) : "");
      const air = wet && a.current_humidity != null ? this._pill({ ic: "drop", icTone: "blue", small: tr("Luftfeuchte"), big: percent(this._num(a.current_humidity, 0)), k: "now" }) : "";
      return this._sheet(`fan-${id}`, [this._name(id), wet ? "drop" : "fan", "green"], `<div class="pair" data-k="p">${this._switch(id)}${air}</div>${rest}`);
    }
    // --- Timer, Auswahllisten, Zahlenwerte und Uhrzeiten
    _clockText(ms) {
      const t = Math.max(0, Math.ceil(ms / 1000)), z = (n) => String(n).padStart(2, "0"), h = Math.floor(t / 3600);
      return h ? `${h}:${z(Math.floor(t / 60) % 60)}:${z(t % 60)}` : `${Math.floor(t / 60)}:${z(t % 60)}`;
    }
    _span(text) { const [h, m, s] = String(text || "").split(":").map(Number); return ((h || 0) * 3600 + (m || 0) * 60 + (s || 0)) * 1000; }
    _timer(id, room) {
      const s = this._s(id), a = s.attributes, run = s.state === "active", hold = s.state === "paused", name = this._name(id, room), until = Date.parse(a.finishes_at);
      const small = hold ? `${name} · ${tr("Pausiert")}` : !run && this._span(a.duration) ? `${name} · ${this._clockText(this._span(a.duration))}` : name;
      const big = run ? this._clockText(until - Date.now()) : hold ? this._clockText(this._span(a.remaining)) : tr("Starten");
      const html = this._pill({ tone: run ? "blue" : hold ? "orange" : "", ic: this._ic(id, "timer"), small, big, id, act: "timer", x: run ? "pause" : "start" }).replace("<b>", run && until ? `<b data-until="${until}">` : "<b>");
      return (run || hold) && !this._edit ? `<div class="lamp" data-k="${esc(id)}">${html}<button class="round" data-a="timer" data-v="${esc(id)}" data-x="cancel" aria-label="${esc(name)}: ${tr("Abbrechen")}">${icon("close")}</button></div>` : html;
    }
    _timerTick() {
      for (const root of [this._root, this._dlg]) for (const el of root.querySelectorAll("[data-until]")) {
        const t = this._clockText(Number(el.dataset.until) - Date.now());
        if (el.textContent !== t) el.textContent = t;
      }
    }
    _helper(id, room) {
      const d = domain(id), small = this._name(id, room), ok = this._ok(id), pick = d.endsWith("select");
      if (!ok || d === "input_datetime") return this._pill({ ic: this._ic(id, d === "input_datetime" ? "calendar" : "tune"), icTone: "blue", small, big: ok ? this._val(id) : tr("Nicht erreichbar"), id, act: "info", off: !ok });
      if (d === "timer") return this._timer(id, room);
      return this._pill({ ic: this._ic(id, pick ? "list" : "tune"), icTone: "blue", small, big: pick ? this._val(id) : this._valueText(id), act: "popup", id: pick ? "choose" : "value", x: id, k: id });
    }
    _digits(step) { return (String(step).split(".")[1] || "").length; }
    _valueText(id) {
      const a = this._s(id).attributes, v = this._pending.get(id), u = a.unit_of_measurement, digits = Math.max(1, this._digits(a.step ?? 1));
      return v == null ? this._val(id, digits) : this._num(v, digits) + (u ? (u === "%" ? percent("") : `\u00a0${u}`) : "");
    }
    _valueNow(id) { const a = this._s(id).attributes, v = this._pending.get(id) ?? parseFloat(this._s(id).state); return Number.isFinite(v) ? v : a.min ?? 0; }
    _setValue(id, value, delay = 0) {
      const a = this._s(id).attributes, lo = a.min ?? 0, hi = a.max ?? 100, step = Number(a.step) || 1, digits = Math.max(this._digits(step), this._digits(lo));
      const v = Math.min(hi, Math.max(lo, Number((lo + Math.round((value - lo) / step) * step).toFixed(digits))));
      this._hold(id, v, delay, () => this._call(domain(id), "set_value", { entity_id: id, value: v }));
    }
    _viewChoose(id) {
      const s = this._s(id);
      return this._sheet(`choose-${id}`, [this._name(id), "list", "blue"], `<div class="pair" data-k="p">${list(s?.attributes.options).map((x) => { const on = x === s.state; return this._pill({ tone: on ? "blue" : "", ic: on ? "check" : "dots", small: on ? tr("Aktiv") : "", big: this._hass.formatEntityState?.(s, x) || x, act: "choose", id, k: `o-${x}`, x, off: !this._ok(id) }); }).join("")}</div>`);
    }
    _viewValue(id) {
      const s = this._s(id), head = [this._name(id), "tune", "blue"];
      if (!s) return this._sheet(`value-${id}`, head, "");
      const a = s.attributes, lo = a.min ?? 0, hi = a.max ?? 100, now = this._valueNow(id), off = this._ok(id) ? "" : "disabled", pct = hi > lo ? ((now - lo) / (hi - lo)) * 100 : 0;
      const b = (x, ic, label) => `<button class="round" data-a="step" data-v="${esc(id)}" data-x="${x}" aria-label="${tr(label)}" ${off}>${icon(ic)}</button>`;
      return this._sheet(`value-${id}`, head, `<div class="pair wide" data-k="p">${this._ctl(id, "", "tune", tr("Aktuell"), this._valueText(id), b(-1, "minus", "weniger") + b(1, "plus", "mehr"), true)}</div>
        <label class="slide" data-k="n"><span>${this._num(lo, 3)} ${tr("bis")} ${this._num(hi, 3)}</span><input type="range" data-s="n" data-v="${esc(id)}" min="${lo}" max="${hi}" step="${a.step ?? 1}" value="${now}" style="background:linear-gradient(90deg,var(--blue) ${pct.toFixed(1)}%,rgba(255,255,255,.14) 0)" ${off}></label>
        <label class="slide" data-k="t"><span>${tr("Eigener Wert")}</span><input type="text" inputmode="decimal" data-s="t" data-v="${esc(id)}" maxlength="12" autocomplete="off" value="${String(now).replace(".", (1.5).toLocaleString(this._hass.locale?.language || "de")[1])}" ${off}></label>`);
    }
    _climate(id, room, label) {
      const s = this._s(id), a = s.attributes, name = label || this._name(id, room), gap = this._gap(a), target = this._pending.get(id) ?? (gap ? a.target_temp_low : a.temperature), off = s.state === "off" && !this._pending.has(id);
      const now = a.current_temperature == null ? tr("kein Messwert") : `${this._num(a.current_temperature)}${target != null ? "" : this._deg()}`;
      const b = (x, ic, l) => `<button class="round" data-a="temp" data-v="${esc(id)}" data-x="${x}" aria-label="${esc(name)} ${l}" ${this._ok(id) ? "" : "disabled"}>${icon(ic)}</button>`;
      const mode = room && !this._config.hide_climate_mode && !this._edit && (list(a.hvac_modes).length > 1 || list(a.preset_modes).length) ? `<button class="round" data-a="heat" data-v="${esc(id)}" aria-label="${esc(name)}: ${tr("Modus ändern")}" ${this._ok(id) ? "" : "disabled"}>${icon("sliders")}</button>` : "";
      const goal = off ? `${target != null && a.current_temperature != null ? this._deg() : ""} · ${tr("Aus")}` : target != null ? `\u00a0→\u00a0${this._num(target)}${gap ? `–${this._num(target + gap)}` : ""}${this._deg()}` : "";
      return this._ctl(id, off ? "" : s.state === "cool" ? "blue" : "orange", "thermo", name, this._ok(id) ? now + goal : tr("Nicht erreichbar"), mode + b(-1, "minus", tr("kälter")) + b(1, "plus", tr("wärmer")), false, this._curve(id));
    }
    // Geräte, die heizen und kühlen, haben statt einer Zieltemperatur einen Bereich.
    _gap(a) { return a.temperature == null && a.target_temp_low != null && a.target_temp_high != null ? a.target_temp_high - a.target_temp_low : 0; }
    _viewHeat(id) {
      const s = this._s(id), a = s?.attributes || {}, say = (k, v) => this._hass.formatEntityAttributeValue?.(s, k, v) || v;
      const part = (key, title, items, now, name) => (list(items).length ? `<section data-k="${key}"><h3>${tr(title)}</h3><div class="pair">${list(items).map((x) => { const [t, ic] = name(x); return this._pill({ tone: x === now ? "blue" : "", ic: x === now ? "check" : ic, small: x === now ? tr("Aktiv") : "", big: t, act: "mode", id, k: `${key}-${x}`, x: `${key}:${x}`, off: !this._ok(id) }); }).join("")}</div></section>` : "");
      return this._sheet(`heat-${id}`, [this._name(id), "thermo", "red"], `<div class="pair wide" data-k="p">${s ? this._climate(id) : ""}</div>${part("hvac", "Modus", a.hvac_modes, s?.state, (x) => (MODES[x] ? [tr(MODES[x][0]), MODES[x][1]] : [x, "thermo"]))}${part("preset", "Voreinstellung", a.preset_modes, a.preset_mode, (x) => [say("preset_mode", x), "dots"])}${part("fan", "Lüfterstufe", a.fan_modes, a.fan_mode, (x) => [say("fan_mode", x), "air"])}`);
    }
    _detector(id, room) {
      const dc = this._s(id).attributes.device_class, on = this._on(id), opening = OPENINGS.has(dc);
      const alarm = ["smoke", "gas", "moisture", "carbon_monoxide"].includes(dc);
      return this._pill({ tone: on ? (alarm ? "red" : opening ? "orange" : "green") : "", ic: this._ic(id, dc === "window" ? "window" : opening ? "door" : "air"), icTone: on ? undefined : "green", small: this._name(id, room), big: tr(!this._ok(id) ? "Nicht erreichbar" : opening ? (on ? "Offen" : "Zu") : on ? "Erkannt" : "Ruhig"), id, act: "info", off: !this._ok(id) });
    }
    _more(id, room) { return this._pill({ ic: this._ic(id, "dots"), icTone: "blue", small: this._name(id, room), big: this._val(id), id, act: "info", off: !this._ok(id), extra: this._curve(id) }); }
    // --- Roboter: Sauger und Rasenmäher
    _robotAkku(id) {
      const dev = this._hass.entities[id]?.device_id, own = dev && Object.values(this._hass.entities).find((e) => e.device_id === dev && domain(e.entity_id) === "sensor" && this._s(e.entity_id)?.attributes.device_class === "battery");
      const v = own ? this._s(own.entity_id).state : this._s(id).attributes.battery_level;
      return v == null || v === "" || Number.isNaN(Number(v)) ? "" : ` · ${percent(this._num(v, 0))}`;
    }
    _robotRuns(id) { return ["cleaning", "mowing"].includes(this._s(id).state); }
    _robotText(id) {
      const st = this._s(id).state, wait = this._busy.get(id);
      if (!this._ok(id)) return tr("Nicht erreichbar");
      if (wait && wait.at === this._s(id).last_changed) return tr(wait.text);
      const t = this._robotRuns(id) ? ROBOT[domain(id)].text : { docked: "In der Station", idle: "Bereit", paused: "Pausiert", returning: "Fährt zurück", error: "Braucht Hilfe" }[st];
      return t ? tr(t) : this._val(id);
    }
    _robot(id, room) {
      const s = this._s(id), def = ROBOT[domain(id)], can = (k) => (Number(s.attributes.supported_features) & def[k][1]) > 0, name = this._name(id, room), runs = this._robotRuns(id), armed = this._armed === id;
      const b = (k, ic, label) => `<button class="round" data-k="${k === "home" ? k : "go"}" data-a="robot" data-v="${esc(id)}" data-x="${k}" aria-label="${esc(name)} ${tr(label)}" title="${tr(label)}" ${this._ok(id) ? "" : "disabled"}>${icon(ic)}</button>`;
      const go = runs ? (can("pause") ? b("pause", "pause", "pausieren") : can("stop") ? b("stop", "stop", "anhalten") : "") : can("start") ? b("start", "play", "starten") : "";
      const home = can("home") && !["docked", "returning"].includes(s.state) ? b("home", "home", "zur Station schicken") : "";
      const tone = armed || s.state === "paused" ? "orange" : s.state === "error" ? "red" : runs ? "green" : s.state === "returning" ? "blue" : "";
      return this._ctl(id, tone, def.ic, name + (this._ok(id) ? this._robotAkku(id) : ""), armed ? tr("Nochmal tippen") : this._robotText(id), go + home, true);
    }
    _robotDo(id, k) {
      // Ein Mäher hat Messer, und vielleicht ist gerade jemand im Garten: zweites Tippen bestätigt.
      if (k === "start" && domain(id) === "lawn_mower" && !this._confirmed(id)) return;
      if (k !== "start" && this._armed === id) this._armed = null;
      const wait = { at: this._s(id).last_changed, text: { start: "Startet …", home: "Fährt zurück" }[k] || "Hält an …" };
      this._busy.set(id, wait); this._render();
      setTimeout(() => { if (this._busy.get(id) === wait) { this._busy.delete(id); this._schedule(); } }, 8000);
      this._call(domain(id), ROBOT[domain(id)][k][0], { entity_id: id });
    }
    // --- Musik und Fernseher
    _can(id, bit) { return (Number(this._s(id).attributes.supported_features) & bit) > 0; }
    _plays(id) { return ["playing", "buffering"].includes(this._s(id).state); }
    // In der Hausansicht: was läuft, und was in der letzten halben Stunde angehalten wurde.
    _busyMedia(id) { const s = this._s(id); return this._plays(id) || (s.state === "paused" && Date.now() - Date.parse(s.last_changed) < 18e5); }
    _media(id, room) {
      const s = this._s(id), a = s.attributes, name = this._name(id, room), tv = ["tv", "projector"].includes(a.device_class), ic = tv ? "tv" : "music", ok = this._ok(id);
      const b = (x, i, label, cls = "") => `<button class="round ${cls}" data-k="${x}" data-a="media" data-v="${esc(id)}" data-x="${x}" aria-label="${esc(name)}: ${tr(label)}" title="${tr(label)}">${icon(i)}</button>`;
      if (!ok || ["off", "standby", "unknown"].includes(s.state)) return this._ctl(id, "", ic, name, tr(!ok ? "Nicht erreichbar" : "Aus"), ok && this._can(id, 128) ? b("turn_on", "power", "einschalten") : "", true);
      const plays = this._plays(id), pic = a.entity_picture_local || a.entity_picture, src = pic && (this._hass.hassUrl?.(pic) ?? pic);
      const title = a.media_title || a.app_name || a.source || tr(plays ? "Spielt" : s.state === "paused" ? "Pausiert" : tv ? "An" : "Bereit"), who = a.media_artist || a.media_series_title || (a.media_title && (a.app_name || a.source)) || "";
      const go = plays ? (this._can(id, 1) ? b("media_pause", "pause", "pausieren", "big") : this._can(id, 4096) ? b("media_stop", "stop", "anhalten", "big") : "") : this._can(id, 16384) && s.state !== "on" ? b("media_play", "play", "abspielen", "big") : "";
      const keys = (this._can(id, 16) ? b("media_previous_track", "skipback", "voriger Titel") : "") + go + (this._can(id, 32) ? b("media_next_track", "skip", "nächster Titel") : "");
      const muted = !!a.is_volume_muted && !this._pending.has(id), vol = this._pending.get(id) ?? (a.volume_level == null ? null : Math.round(a.volume_level * 100));
      const slide = this._can(id, 4) && vol != null ? this._pill({ ic: muted ? "mute" : "sound", icTone: "mute", small: tr("Lautstärke"), big: muted ? tr("Stumm") : percent(vol), id, k: "vol", act: this._can(id, 8) ? "mute" : "none", cls: "dimmed vol", extra: `<i class="track"><i class="fill" style="transform:translateX(${(muted ? 0 : vol) - 100}%)"></i></i>` }).replace("<button ", `<button data-dim="${vol}" `) : "";
      const steps = !slide && this._can(id, 1024) ? b("volume_down", "minus", "leiser") + b("volume_up", "plus", "lauter") : "";
      const source = this._can(id, 2048) && list(a.source_list).length ? `<button class="act" data-k="src" data-a="popup" data-v="source" data-x="${esc(id)}">${tr("Quelle")}</button>` : "";
      return `<article class="room media ${plays ? "plays" : ""}" data-k="${esc(id)}"><button class="open" data-a="info" data-v="${esc(id)}" aria-label="${esc(tr("{0} öffnen", name))}"></button>
        <div class="now"><span class="art">${icon(ic)}${src && !this._artBad.has(src) ? `<img data-art src="${esc(src)}" alt="" draggable="false">` : ""}</span><div><span>${esc(name)}</span><b>${esc(title)}</b>${who ? `<span>${esc(who)}</span>` : ""}</div>${this._can(id, 256) ? b("turn_off", "power", "ausschalten") : ""}</div>
        ${keys || source || steps ? `<div class="keys" data-k="keys">${keys}<span></span>${steps}${source}</div>` : ""}${slide}</article>`;
    }
    _volume(id, pct, delay) { this._hold(id, pct, delay, () => this._call("media_player", "volume_set", { entity_id: id, volume_level: pct / 100 })); }
    _viewSource(id) {
      const a = this._s(id)?.attributes || {};
      return this._sheet(`source-${id}`, [this._name(id), "tv", "blue"], `<section data-k="src"><h3>${tr("Quelle")}</h3><div class="pair">${list(a.source_list).map((x) => this._pill({ tone: x === a.source ? "blue" : "", ic: x === a.source ? "check" : "play", small: x === a.source ? tr("An") : "", big: x, act: "source", id, k: x, x })).join("")}</div></section>`);
    }
    // --- Türschlösser. Entriegeln braucht wie beim Auto einen zweiten Tipp.
    _bolt(id, room) {
      const s = this._s(id), w = this._busy.get(id), name = this._name(id, room), armed = this._armed === id, locked = s.state === "locked", moving = (!!w && w.at === s.last_changed) || ["locking", "unlocking", "opening"].includes(s.state);
      const text = !this._ok(id) ? "Nicht erreichbar" : armed ? "Nochmal tippen" : s.state === "locking" ? "Wird verriegelt …" : s.state === "unlocking" ? "Wird entriegelt …" : moving ? "Moment …" : { locked: "Verriegelt", unlocked: "Nicht verriegelt", open: "Offen", jammed: "Klemmt" }[s.state] || "Unbekannt";
      const tone = !this._ok(id) ? "" : armed ? "orange" : s.state === "jammed" ? "red" : locked ? "green" : "orange", x = locked ? "unlock" : "lock", label = tr(locked ? "Entriegeln" : "Verriegeln");
      return this._ctl(id, tone, locked ? "lock" : "unlock", name, tr(text), `<button class="round" data-a="car" data-v="${esc(id)}" data-x="${x}" aria-label="${esc(name)}: ${label}" title="${label}" ${this._ok(id) && !moving ? "" : "disabled"}>${icon(x)}</button>`, true);
    }
    // --- Alarmanlage
    _alarm(id, room) {
      const s = this._s(id), [text, tone] = this._ok(id) ? ALARM[s.state] || ["Unbekannt", ""] : ["Nicht erreichbar", ""];
      const b = (x, label, ic) => { const armed = this._armed === `${id}|${x}`; return `<button class="act ${armed ? "orange" : ""}" data-k="${x}" data-a="alarm" data-v="${esc(id)}" data-x="${x}">${icon(ic)}${tr(armed ? "Nochmal tippen" : label)}</button>`; };
      const keys = !this._ok(id) || !ALARM[s.state] || s.state === "disarming" ? "" : s.state === "disarmed" ? ARM.filter(([bit]) => this._can(id, bit)).map(([, x, label, ic]) => b(x, label, ic)).join("") : b("alarm_disarm", "Entschärfen", "unlock");
      return `<article class="room guard ${tone}" data-k="${esc(id)}"><button class="open" data-a="info" data-v="${esc(id)}" aria-label="${esc(tr("{0} öffnen", this._name(id, room)))}"></button><div class="now"><span class="art">${icon("shield")}</span><div><span>${esc(this._name(id, room))}</span><b>${tr(text)}</b></div></div>${keys ? `<div class="acts">${keys}</div>` : ""}</article>`;
    }
    _alarmDo(id, x) {
      const a = this._s(id).attributes;
      // Den Code fragt Home Assistant in seinem eigenen Fenster ab, diese Karte sieht ihn nie.
      if (a.code_format && (x === "alarm_disarm" || a.code_arm_required !== false)) return this._info(id);
      if (this._confirmed(`${id}|${x}`)) this._call("alarm_control_panel", x, { entity_id: id });
    }
    // --- Autos
    _has(id) { return id && this._ok(id) && !["unknown", ""].includes(this._s(id).state); }
    _carCharges(c) {
      if (c.charging.some((id) => { const st = this._s(id).state.toLowerCase(); return domain(id) === "binary_sensor" ? st === "on" : (/(^|[_ ])(charging|in[_ ]progress)$/.test(st) && !/not|dis|ready|complete/.test(st)); })) return true;
      return !c.charging.length && this._has(c.power) && Number(this._s(c.power).state) > 0.1;
    }
    _carLeft(c) {
      if (!this._has(c.left)) return "";
      const s = this._s(c.left), min = Math.round(Number(s.state) * ({ h: 60, s: 1 / 60, d: 1440 }[s.attributes.unit_of_measurement] || 1));
      return min > 0 ? (min >= 60 ? `${Math.floor(min / 60)} h ${min % 60 ? `${min % 60} min` : ""}`.trim() : `${min} min`) : "";
    }
    // Offen, zu oder unbekannt: true, false, null. Ein Schloss-Sensor meldet „an“, wenn offen ist.
    _carLocked(c) {
      if (this._has(c.lock)) return this._s(c.lock).state === "locked";
      return this._has(c.locked) ? this._s(c.locked).state === "off" : null;
    }
    _carFacts(c) {
      const out = [], locked = this._carLocked(c), open = c.doors.filter((id) => ["on", "open"].includes(this._s(id).state));
      const main = [c.soc, c.fuel].find((id) => this._has(id));
      if (this._has(c.range)) out.push(["blue", "road", tr("{0} Reichweite", this._val(c.range, 0))]);
      if (this._has(c.fuel) && c.fuel !== main) out.push(["mute", "drop", tr("Tank {0}", this._val(c.fuel, 0))]);
      if (this._carCharges(c)) { const left = this._carLeft(c); out.push(["green", "plug", left ? tr("Lädt, noch {0}", left) : tr("Lädt")]); }
      else if (this._has(c.plug) && ["on", "plugged", "connected"].includes(this._s(c.plug).state)) out.push(["mute", "plug", tr("Angesteckt")]);
      if (locked != null) out.push([locked ? "green" : "orange", locked ? "lock" : "unlock", tr(locked ? "Verriegelt" : "Nicht verriegelt")]);
      if (open.length) out.push(["orange", "door", open.length > 1 ? tr("{0} offen|Fenster", open.length) : tr("{0} offen", this._name(open[0], c))]);
      if (this._has(c.place)) { const st = this._s(c.place).state; out.push(["mute", "home", st === "home" ? tr("Zu Hause") : st === "not_home" ? tr("Unterwegs") : st]); }
      return out;
    }
    _carActs(c) {
      let h = "";
      const waits = (id) => { const w = this._busy.get(id); return (w && w.at === this._s(id).last_changed) || ["locking", "unlocking", "opening"].includes(this._s(id).state); };
      const b = (id, x, ic, label) => `<button class="act ${this._armed === id ? "orange" : ""}" data-k="${esc(id)}" data-a="car" data-v="${esc(id)}" data-x="${x}" ${waits(id) ? "disabled" : ""}>${icon(ic)}${tr(waits(id) ? "Moment …" : this._armed === id ? "Nochmal tippen" : label)}</button>`;
      if (this._has(c.lock)) { const locked = this._s(c.lock).state === "locked"; h += b(c.lock, locked ? "unlock" : "lock", locked ? "unlock" : "lock", locked ? "Entriegeln" : "Verriegeln"); }
      if (this._has(c.climate)) { const on = this._s(c.climate).state !== "off"; if (Number(this._s(c.climate).attributes.supported_features) & (on ? 128 : 256)) h += b(c.climate, on ? "turn_off" : "turn_on", "air", on ? "Klima aus" : "Klima an"); }
      return h && `<div class="acts">${h}</div>`;
    }
    _car(id) {
      const c = this._cars.get(id), main = [c.soc, c.fuel].find((x) => this._has(x)), pct = main && this._s(main).attributes.unit_of_measurement === "%" ? Math.min(100, Math.max(0, Number(this._s(main).state) || 0)) : null, charges = this._carCharges(c);
      return `<article class="room car ${charges ? "charges" : ""}" data-k="${esc(id)}"><button class="open" data-a="popup" data-v="car" data-x="${esc(id)}" aria-label="${esc(tr("{0} öffnen", c.name))}"></button>
        <div class="r1"><span class="n">${esc(c.name)}</span>${main ? `<span class="temp">${main === c.fuel ? `<small>${tr("Tank")}</small> ` : ""}${this._val(main, 0)}</span>` : ""}</div>
        ${pct != null ? `<div class="bar2"><i class="${pct <= 15 ? "red" : pct <= 30 ? "orange" : ""}" style="width:${pct}%"></i></div>` : ""}
        <div class="facts">${this._carFacts(c).map(([tone, ic, x]) => `<div>${icon(ic, tone)}<span>${esc(x)}</span></div>`).join("")}</div>${this._carActs(c)}</article>`;
    }
    _carDo(id, x) {
      // Entriegeln macht das Auto für jeden auf: zweites Tippen bestätigt. Will das Schloss einen Code, fragt Home Assistant danach.
      if (domain(id) === "lock" && this._s(id).attributes.code_format) return this._info(id);
      if (x === "unlock" && !this._confirmed(id)) return;
      const wait = { at: this._s(id).last_changed };
      this._busy.set(id, wait); this._render();
      // Ein Auto muss oft erst aufwachen, das dauert länger als bei einer Lampe.
      setTimeout(() => { if (this._busy.get(id) === wait) { this._busy.delete(id); this._schedule(); } }, 30000);
      this._call(domain(id), x, { entity_id: id });
    }
    _viewCar(id) {
      const c = this._cars.get(id);
      if (!c) return this._sheet("car", SECTION.cars, "");
      const e = this._hass.entities, rest = c.ids.filter((x) => !e[x].entity_category && x !== c.lock), doors = rest.filter((x) => c.doors.includes(x)), of = (...d) => rest.filter((x) => d.includes(domain(x)) && !doors.includes(x));
      const part = (k, title, h) => h && `<section data-k="${k}"><h3>${tr(title)}</h3><div class="pair">${h}</div></section>`;
      // Schalter eines Autos können den Motor starten: sie öffnen nur ihr Fenster in Home Assistant.
      return this._sheet(`car-${id}`, [c.name, "car", "blue"], this._car(id)
        + part("doors", "Türen und Klappen", doors.map((x) => domain(x) === "cover" ? this._more(x, c) : this._detector(x, c)).join(""))
        + part("do", "Steuern", of("button").map((x) => this._switch(x, c)).join("") + of("switch", "climate", "lock", "number", "select").map((x) => this._more(x, c)).join(""))
        + part("values", "Werte", of("sensor", "binary_sensor", "device_tracker").map((x) => this._more(x, c)).join("")));
    }
    // Schnellzugriff: vom Benutzer gewählte Knöpfe, dürfen in Home Assistant auch ausgeblendet sein.
    _quickAccess() {
      const c = this._config, doors = c.door_in_house ? this._openers() : [];
      return this._sorted("quick", [...new Set([...doors, ...list(c.buttons)])].filter((id) => this._s(id))).map((id) => doors.includes(id) ? this._pill({ tone: this._doorTone(id), ic: "door", small: tr("Türöffner"), big: this._doorText(id), id, act: "door" }) : domain(id) === "light" ? this._light(id) : this._switch(id, null, !!c.buttons_direct)).join("");
    }
    // Alle Szenen des Hauses bleiben einen Tipp entfernt, auch wenn keine ausgewählt ist.
    _quickSection(n) {
      const body = this._quickAccess(), title = tr(body ? "Schnellzugriff" : "Szenen");
      if (!body && !n) return "";
      const all = lang === "de" ? (n === 1 ? "1 Szene" : tr("alle {0} Szenen", n)) : tr("alle {0} Szenen", n);
      return `<section data-k="quick">${this._edit || !n ? `<h3>${title}</h3>` : `<h3 class="go"><button data-a="popup" data-v="scenes" data-x="">${title}${icon("next")}<span>${all}</span></button></h3>`}${body && `<div class="cats" data-list="quick">${body}</div>`}</section>`;
    }
    // --- Kameras: kleine Standbilder. Das Livebild öffnet erst das Antippen, das schont Akku und Netz.
    _camUrl(id) {
      const p = this._s(id)?.attributes.entity_picture, u = p && `${p}${p.includes("?") ? "&" : "?"}n=${this._camAt}`;
      return u && (this._hass.hassUrl?.(u) ?? u);
    }
    _camera(id, room) {
      const name = this._name(id, room), url = this._ok(id) && !this._camBad.has(id) && this._camUrl(id);
      const body = url ? `<img data-cam="${esc(id)}" src="${esc(url)}" alt="" loading="lazy" draggable="false">` : `<span class="none">${icon(this._ic(id, "camera"), "mute")}${tr(this._ok(id) ? "Kein Bild" : "Nicht erreichbar")}</span>`;
      return `<button class="cam" data-k="${esc(id)}" data-a="info" data-v="${esc(id)}" aria-label="${esc(tr("{0}, Kamera öffnen", name))}">${body}<span class="n">${esc(name)}</span></button>`;
    }
    _camTick() {
      if (document.hidden || this._drag) return;
      this._camAt = Date.now();
      // Kameras ohne Bild erst unsichtbar probieren, sonst blinkt die Kachel.
      for (const id of this._camBad) { const u = this._camUrl(id); if (u) Object.assign(new Image(), { onload: () => { this._camBad.delete(id); this._schedule(); }, src: u }); }
      this._schedule();
    }
    // Erneuert nur, solange Kameras zu sehen sind.
    _camWatch() {
      const need = this.isConnected && !!this.shadowRoot.querySelector(".cam");
      if (need && !this._camTimer) this._camTimer = setInterval(() => this._camTick(), CAM_EVERY);
      if (!need && this._camTimer) { clearInterval(this._camTimer); this._camTimer = null; }
    }
    _camSection(all) {
      const c = this._config, hide = new Set(list(c.hide));
      if (c.hide_cameras) return "";
      const pins = [...new Set(list(c.cameras))].filter((id) => this._s(id) && !hide.has(id)).slice(0, 4), n = new Set([...all, ...pins]).size;
      if (!n) return "";
      const head = this._edit ? `<h3>${tr("Kameras")}</h3>` : `<h3 class="go"><button data-a="popup" data-v="cameras" data-x="">${tr("Kameras")}${icon("next")}<span>${tr("alle {0}", n)}</span></button></h3>`;
      return `<section data-k="cameras">${head}${pins.length ? `<div class="cams n${pins.length}" style="--n:${pins.length}">${pins.map((id) => this._camera(id)).join("")}</div>` : ""}</section>`;
    }
    // --- Klingel: ein Fenster mit Livebild, sobald jemand klingelt
    // Je Gerät einschaltbar. Meldet Home Assistant den Kiosk-Modus, ist es dort von selbst an.
    _bellOn() { return this._bell === "on" || (this._bell !== "off" && !!this._hass.kioskMode); }
    _findBells() {
      const { entities, states } = this._hass, hide = new Set(list(this._config.hide));
      const found = Object.keys(states).filter((id) => (id.startsWith("event.") && states[id].attributes.device_class === "doorbell") || (id.startsWith("binary_sensor.") && entities[id]?.platform === "reolink" && entities[id].translation_key === "visitor"));
      return [...new Set([...found, ...list(this._config.doorbells)])].filter((id) => states[id] && !hide.has(id));
    }
    _ringCheck() {
      for (const id of this._bells) {
        const s = this._s(id), was = RANG.get(id);
        if (!s || !this.isConnected || was === s.state) continue;
        RANG.set(id, s.state);
        let rings;
        if (domain(id) === "event") {
          // Der Zustand ist der Zeitpunkt. Altes Klingeln, etwa nach einem Neustart, zählt nicht.
          const age = Date.now() - Date.parse(s.state), types = list(s.attributes.event_types);
          rings = age < (was == null ? RING_FOR / 2 : RING_FOR) && (!types.includes("ring") || s.attributes.event_type === "ring");
        } else rings = was === "off" && s.state === "on";
        if (rings && this._bellOn()) this._ringStart(id);
      }
    }
    // Den Videobaustein schon vorher laden, damit es beim Klingeln schneller geht.
    _ringWarm() {
      const cam = !this._warm && this._bellOn() && this._bells[0] && this._ringCam(this._bells[0]);
      if (cam && Number(this._s(cam).attributes.supported_features) & 2) { this._warm = true; this._videoReady(cam); }
    }
    _ringCam(id) {
      const { entities, states } = this._hass, dev = entities[id]?.device_id, own = this._config.doorbell_camera;
      if (own && states[own]) return own;
      // Manche Klingeln haben neben dem Livebild auch Kameras für das letzte Klingeln oder die letzte Bewegung.
      const cams = dev ? Object.values(entities).filter((e) => e.device_id === dev && e.entity_id.startsWith("camera.") && states[e.entity_id]).map((e) => e.entity_id) : [];
      const live = (c) => (Number(states[c].attributes.supported_features) & 2 ? 2 : 0) + (/last|letzt/.test(c) ? 0 : 1);
      return cams.sort((a, b) => live(b) - live(a))[0];
    }
    _ringStart(id, test) {
      this._ringEnd();
      const cam = this._ringCam(id), pic = cam && this._ok(cam) && this._s(cam).attributes.entity_picture;
      // Echtes Video, wenn die Kamera es kann. Die Fotos der Kamera sind je nach Gerät bis zu einer Minute alt.
      const video = pic && (Number(this._s(cam).attributes.supported_features) & 2) > 0;
      // Die Adresse bleibt fest, sonst würde das Livebild bei jedem Zeichnen neu starten.
      this._ring = { id, cam, test, at: new Date(), live: video ? "wait" : "", src: pic && this._ringUrl(video ? pic : this._ringMjpeg(pic)) };
      if (video) this._ringVideo(this._ring);
      this._ping("bell");
      this._ringTimer = setTimeout(() => this._ringClose(), RING_FOR);
      this._schedule();
    }
    _ringMjpeg(pic) { return pic.replace("/api/camera_proxy/", "/api/camera_proxy_stream/"); }
    // Lädt den Videobaustein von Home Assistant. Er kommt erst mit der ersten Kamerakarte, deshalb der Umweg.
    async _videoReady(cam) {
      if (customElements.get("ha-camera-stream")) return true;
      try {
        const h = await window.loadCardHelpers?.();
        h?.createCardElement({ type: "picture-entity", entity: cam, camera_view: "live" });
        return !!h && await Promise.race([customElements.whenDefined("ha-camera-stream").then(() => true), new Promise((ok) => setTimeout(ok, 8000, false))]);
      } catch { return false; }
    }
    async _ringVideo(g) {
      const el = await this._videoReady(g.cam) && this._ring === g && document.createElement("ha-camera-stream");
      if (this._ring !== g) return;
      if (!el) return this._ringNoVideo(g);
      Object.assign(el, { hass: this._hass, stateObj: this._s(g.cam), muted: true, controls: false });
      el.addEventListener("load", (e) => {
        // Meldet sich nur ein Einzelbild, ist es kein Livevideo.
        const from = e.composedPath().find((x) => /^HA-(WEB-RTC|HLS)-PLAYER$/.test(x.nodeName || ""));
        if (this._ring !== g || !from) return;
        // Die Bildgröße kommt manchmal erst nach dem Start, und Home Assistant wechselt unterwegs auf den schnelleren Weg.
        const v = from.shadowRoot?.querySelector("video"), size = () => { if (this._ring === g && v.videoWidth) { g.ratio = v.videoWidth / v.videoHeight; this._schedule(); } };
        if (v) { size(); v.addEventListener("resize", size); }
        if (g.live === "on") return;
        clearTimeout(this._ringWait); clearInterval(this._ringStill);
        g.live = "on"; this._schedule();
      });
      g.el = el; this._schedule();
      this._ringWait = setTimeout(() => this._ringNoVideo(g), 15000);
    }
    // Kein Video zustande gekommen: weiter mit dem Bildstrom aus einzelnen Fotos.
    _ringNoVideo(g) {
      if (this._ring !== g || g.live !== "wait") return;
      g.live = ""; g.el?.remove(); g.el = null;
      const pic = this._s(g.cam)?.attributes.entity_picture;
      if (!g.still && pic) g.src = this._ringUrl(this._ringMjpeg(pic));
      this._schedule();
    }
    _ringPut() {
      const g = this._ring, box = this._ringDlg.querySelector(".lv");
      if (!g.el || !box) return;
      g.el.stateObj = this._s(g.cam); g.el.hass = this._hass;
      if (g.el.parentNode !== box) box.replaceChildren(g.el);
    }
    _ringUrl(u) { return this._hass.hassUrl?.(u) ?? u; }
    // Kein Livebild: einzelne Bilder alle zwei Sekunden. Klappt auch das nicht, steht es da.
    _ringBroken() {
      const g = this._ring; if (!g) return;
      const still = () => { const p = this._s(g.cam)?.attributes.entity_picture; g.src = p && this._ringUrl(`${p}${p.includes("?") ? "&" : "?"}n=${Date.now()}`); this._schedule(); };
      if (g.still) { clearInterval(this._ringStill); g.src = null; this._schedule(); }
      else { g.still = true; still(); this._ringStill = setInterval(still, 2000); }
    }
    // Erst den Zustand löschen, dann schließen: Sonst öffnet ein Zeichnen genau dazwischen das Fenster leer wieder.
    _ringClose() { this._ringEnd(); if (this._ringDlg.open) { this._ringShut = true; this._ringDlg.close(); } this._calmCheck(); }
    _ringEnd() {
      clearTimeout(this._ringTimer); clearTimeout(this._ringWait); clearInterval(this._ringStill);
      this._hush("bell");
      if (!this._ring) return;
      this._ring = null;
      this._ringDlg.querySelector("img")?.removeAttribute("src"); // beendet das Livebild
      this._ringDlg.replaceChildren(); this._calmCheck();
    }
    _viewRing() {
      const g = this._ring, d = this._hass.devices[this._hass.entities[g.id]?.device_id], name = d?.name_by_user || d?.name || this._name(g.id);
      const time = this._time(g.at);
      return `<div class="rh"><span class="rb">${icon("bell")}</span><div><h2>${tr("Es klingelt")}</h2><p>${esc(name)} · ${g.test ? tr("Nur ein Test") : time}</p></div></div>
        <div class="rp ${g.live}" style="--ar:${(g.ratio || 16 / 9).toFixed(4)}">${g.live ? `<div class="lv" data-k="lv" data-keep></div><span class="lt" data-k="lt">${tr(g.live === "on" ? "Live" : "Livebild wird geladen …")}</span>` : ""}${g.live === "on" ? "" : g.src ? `<img data-ring data-k="still" src="${esc(g.src)}" alt="">` : `<span class="none">${icon("camera", "mute")}${tr("Kein Bild")}</span>`}</div>
        <div class="acts">${this._openers().map((id) => `<button class="act go ${this._doorTone(id)}" data-k="d-${esc(id)}" data-a="door" data-v="${esc(id)}" ${this._ok(id) ? "" : "disabled"}>${icon("door")}<span>${esc(this._doorText(id))}</span></button>`).join("")}${g.cam ? `<button class="act" data-k="cam" data-a="ringcam">${icon("camera")}${tr("Kamera öffnen")}</button>` : ""}<button class="act blue" data-k="close" data-a="ringclose" autofocus>${tr("Schließen")}</button></div>`;
    }
    // --- Warnungen: Fenster bei Rauch, Gas, Kohlenmonoxid und Wasser
    _findAlarms() {
      const { entities, states } = this._hass, c = this._config, off = new Set([...list(c.hide), ...list(c.warn_off)]), more = list(c.warn_more);
      if (c.hide_warnings) return [];
      // Der Regenmelder einer Wetterstation meldet auch „Feuchtigkeit“, ist aber kein Wasserschaden.
      const stations = new Set(Object.values(entities).filter((e) => e.device_id && /^(precipitation|wind_)/.test(states[e.entity_id]?.attributes.device_class || "")).map((e) => e.device_id));
      const rain = (id) => stations.has(entities[id]?.device_id) || /(^|[ _.])(rain|raining|regen|regnet|regensensor|regenmelder)([ _]|$)/i.test(`${id} ${states[id].attributes.friendly_name || ""}`);
      const found = Object.keys(states).filter((id) => domain(id) === "binary_sensor" && DANGER[states[id].attributes.device_class] && !entities[id]?.hidden && !(states[id].attributes.device_class === "moisture" && rain(id))).concat(Object.keys(states).filter((id) => domain(id) === "alarm_control_panel" && !entities[id]?.hidden));
      return [...new Set([...found, ...more])].filter((id) => states[id] && !off.has(id));
    }
    _alert(id) { return domain(id) === "alarm_control_panel" ? this._s(id)?.state === "triggered" : this._on(id); }
    _danger(id) { return DANGER[this._s(id).attributes.device_class] || ["Alarm ausgelöst", "warn"]; }
    _warnCheck() {
      if (!this.isConnected) return;
      for (const id of SEEN) if (this._s(id) && this._ok(id) && this._s(id).state !== "unknown" && !this._alert(id)) SEEN.delete(id);
      const now = this._alarms.filter((id) => this._alert(id) && !SEEN.has(id));
      if (now.join() === this._warn.join()) return;
      if (now.some((id) => !this._warn.includes(id))) this._ping("warn");
      this._warn = now;
      if (now.length) this._schedule(); else this._warnClose();
    }
    _warnClose() {
      for (const id of this._warn) SEEN.add(id);
      this._warn = []; this._hush("warn");
      if (this._warnDlg.open) this._warnDlg.close();
      this._warnDlg.replaceChildren(); this._calmCheck();
    }
    _viewWarn() {
      const ids = this._warn, one = ids.length === 1, flee = ids.some((id) => ["smoke", "gas", "carbon_monoxide"].includes(this._s(id).attributes.device_class));
      const since = (id) => tr("seit {0}", this._time(new Date(this._s(id).last_changed || Date.now())));
      return `<div class="rh"><span class="rb">${icon(one ? this._danger(ids[0])[1] : "warn")}</span><div><h2>${one ? tr("Achtung: {0}", tr(this._danger(ids[0])[0])) : tr("Achtung, {0} Warnungen", ids.length)}</h2>${flee ? `<p>${tr("Bring dich und andere zuerst in Sicherheit.")}</p>` : ""}</div></div>
        <div class="wl">${ids.map((id) => this._pill({ tone: "red", ic: this._danger(id)[1], small: `${tr(this._danger(id)[0])}, ${since(id)}`, big: this._name(id), id, act: "warninfo" })).join("")}</div>
        <div class="acts"><button class="act blue" data-a="warnok" autofocus>${tr("Verstanden")}</button></div>`;
    }
    // --- Personen
    _people() { const hide = new Set(list(this._config.hide)), own = list(this._config.people); return (own.length ? own : Object.keys(this._hass.states).filter((id) => id.startsWith("person."))).filter((id) => this._s(id) && !hide.has(id)); }
    _person(id) {
      const s = this._s(id), home = s.state === "home", pic = s.attributes.entity_picture, name = this._name(id);
      const where = home ? tr("Zu Hause") : s.state === "not_home" ? tr("Unterwegs") : ["unknown", "unavailable"].includes(s.state) ? tr("Unbekannt") : s.state;
      return `<button class="who ${home ? "in" : ""}" data-k="${esc(id)}" data-a="info" data-v="${esc(id)}"><span class="face">${pic ? `<img src="${esc(this._hass.hassUrl?.(pic) ?? pic)}" alt="" draggable="false">` : icon("person")}</span><span class="x"><b>${esc(name)}</b><span>${esc(where)}</span></span></button>`;
    }
    // --- Termine und Listen. Beides liefert Home Assistant nur auf Nachfrage.
    _feed() {
      const c = this._config, cals = list(c.calendars).filter((id) => this._s(id)), lists = list(c.lists).filter((id) => this._s(id));
      if (c.view !== "house" || !this.isConnected || !(cals.length + lists.length)) { clearInterval(this._feedTimer); this._feedTimer = null; return; }
      this._feedTimer ??= setInterval(() => { if (!document.hidden) this._feed(); }, 60000);
      const now = Date.now(), key = cals.map((id) => `${id}${this._s(id).last_updated}`).join() + new Date().toDateString();
      if (cals.length && !this._evBusy) {
        const old = (v, k) => v?.key !== k || now - v.at > 9e5;
        if (c.calendar_view === "month") {
          const { days } = this._sheetDays(), k = key + this._iso(days[0]), end = new Date(days.at(-1)); end.setDate(end.getDate() + 1);
          if (old(this._monthEv, k)) this._loadEvents("_monthEv", cals, k, days[0], end);
        } else if (old(this._events, key)) this._loadEvents("_events", cals, key, new Date(), new Date(now + 14 * 864e5));
      }
      for (const id of lists) { const l = this._lists.get(id); if (!l?.busy && (!l || l.seen !== this._s(id) && now - l.at > 1000 || now - l.at > 55000)) this._loadList(id); }
    }
    async _loadEvents(slot, cals, key, from, to) {
      this._evBusy = true;
      const day = (v) => new Date(v.dateTime || `${v.date}T00:00:00`);
      const got = await Promise.allSettled(cals.map((id) => this._hass.callApi("GET", `calendars/${id}?start=${encodeURIComponent(from.toISOString())}&end=${encodeURIComponent(to.toISOString())}`)));
      const ok = got.filter((x) => x.status === "fulfilled");
      const items = ok.flatMap((x) => x.value).map((e) => ({ title: e.summary || "–", place: e.location, all: !e.start.dateTime, a: day(e.start), b: day(e.end) })).filter((e) => e.b > from || (+e.a === +e.b && e.a >= from)).sort((x, y) => x.a - y.a);
      // Fällt ein Abruf aus, bleiben die bekannten Termine stehen; nach einer Minute kommt der nächste Versuch.
      this[slot] = { key, at: ok.length ? Date.now() : Date.now() - 84e4, items: ok.length ? items : this[slot]?.items, bad: !ok.length };
      this._evBusy = false; this._schedule();
    }
    async _loadList(id) {
      const l = this._lists.get(id) || {}; this._lists.set(id, l);
      l.busy = true; l.seen = this._s(id);
      try { l.items = (await this._hass.callWS({ type: "todo/item/list", entity_id: id })).items; l.bad = false; } catch { l.bad = true; }
      l.busy = false; l.at = Date.now(); this._schedule();
    }
    _day(d) {
      const n = new Date(), t = Math.round((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(n.getFullYear(), n.getMonth(), n.getDate())) / 864e5);
      return t <= 0 ? tr("Heute") : t === 1 ? tr("Morgen") : d.toLocaleDateString(lang, { weekday: "short", day: "numeric", month: "short" });
    }
    _event(e, i, brief) {
      const time = (d) => this._time(d), when = e.all ? tr("ganztägig") : e.a < new Date() ? tr("läuft bis {0}", time(e.b)) : time(e.a);
      if (brief) return `<div class="ev" data-k="e${i}"><span>${esc(this._day(e.a))}</span><b>${esc(e.title)}</b><span class="t">${esc(when)}</span></div>`;
      return `<div class="ev" data-k="e${i}"><span>${esc(this._day(e.a))}</span><div><b>${esc(e.title)}</b><span>${esc(when)}${e.place ? ` · ${esc(e.place)}` : ""}</span></div></div>`;
    }
    _eventRows(n, brief) {
      const v = this._events;
      if (!v?.items) return `<p class="sub">${tr(v?.bad ? "Die Termine sind gerade nicht erreichbar." : "Lädt …")}</p>`;
      const rows = v.items.slice(0, n).map((e, i) => this._event(e, i, brief)).join("");
      return rows ? (brief ? `<div class="brief">${rows}</div>` : rows) : `<p class="sub">${tr("Keine Termine in den nächsten 14 Tagen.")}</p>`;
    }
    _noteCard(k, ic, tone, title, count, kind, x, body) {
      return `<article class="room note" data-k="${esc(k)}"><button class="open" data-a="popup" data-v="${kind}" data-x="${esc(x)}" aria-label="${esc(tr("{0} öffnen", title))}"></button><div class="r1">${icon(ic, tone)}<span class="n">${esc(title)}</span>${count ? `<span class="cnt">${count}</span>` : ""}</div>${body}</article>`;
    }
    _todo(id, it) {
      const done = it.status === "completed", can = Number(this._s(id).attributes.supported_features) & 4;
      return `<button class="todo ${done ? "done" : ""}" data-k="${esc(it.uid)}" data-a="todo" data-v="${esc(id)}" data-x="${esc(it.uid)}" ${can ? "" : "disabled"} aria-label="${esc(tr(done ? "{0} wieder auf die Liste" : "{0} abhaken", it.summary))}"><i>${icon("check")}</i><span><b>${esc(it.summary)}</b>${it.description ? `<span>${esc(it.description)}</span>` : ""}</span></button>`;
    }
    // Einkaufsliste oder andere Liste: erst die eigene Wahl, dann der Dienst dahinter, dann der Name.
    _shop(id) {
      return list(this._config.shopping_lists).includes(id) || /^(bring|shopping_list|anylist|ourgroceries|mealie|grocy|picnic|cookidoo)$/.test(this._hass.entities[id]?.platform || "")
        || /einkauf|lebensmittel|shopping|grocer|courses|boodschap/i.test(`${id} ${this._name(id)}`);
    }
    _listLook(id) { return this._shop(id) ? ["cart", "green"] : ["tasks", "blue"]; }
    _listCard(id) {
      const l = this._lists.get(id), open = l?.items?.filter((i) => i.status !== "completed"), [ic, tone] = this._listLook(id);
      const body = !open ? `<p class="sub">${tr(l?.bad ? "Die Liste ist gerade nicht erreichbar." : "Lädt …")}</p>` : open.length ? `<div class="todos">${open.slice(0, 5).map((i) => this._todo(id, i)).join("")}</div>${open.length > 5 ? `<p class="sub">${tr("+ {0} mehr", open.length - 5)}</p>` : ""}` : `<p class="sub">${tr("Alles erledigt")}</p>`;
      return this._noteCard(id, this._ic(id, ic), tone, this._name(id), open?.length, "list", id, body);
    }
    _notes() {
      const c = this._config, hide = new Set(list(c.hide)), ok = (id) => this._s(id) && !hide.has(id), out = [], small = [];
      const tom = new Date(); tom.setHours(48, 0, 0, 0);
      const soon = [(c.calendar_view === "month" ? this._monthEv : this._events)?.items?.some((e) => e.a < tom && (e.b > new Date() || +e.a === +e.b)), "Heute oder morgen steht ein Termin an"];
      const todo = (id) => { const l = this._lists.get(id); return [l?.bad || l?.items?.some((i) => i.status !== "completed"), "Es steht etwas auf der Liste"]; };
      if (list(c.calendars).some(ok)) c.calendar_view === "next" ? small.push(["calendar", this._nextPill(), soon]) : out.push(["calendar", c.calendar_view === "month" ? this._monthCard() : this._noteCard("calendar", "calendar", "blue", tr("Termine"), 0, "events", "", this._eventRows(5, c.calendar_view !== "full")), c.calendar_view === "month" ? null : soon]);
      for (const id of new Set(list(c.lists).filter(ok))) c.list_view === "count" ? small.push([id, this._listPill(id), todo(id)]) : out.push([id, this._listCard(id), todo(id)]);
      return [this._arrange("today", out), this._arrange("today-small", small)];
    }
    _listPill(id) {
      const l = this._lists.get(id), n = l?.items?.filter((i) => i.status !== "completed").length, [ic, tone] = this._listLook(id);
      return this._pill({ ic: this._ic(id, ic), icTone: n ? tone : "mute", small: this._name(id), big: n == null ? tr(l?.bad ? "Nicht erreichbar" : "Lädt …") : n ? tr("{0} offen|Liste", n) : tr("Alles erledigt"), act: "popup", id: "list", x: id, k: id });
    }
    _nextPill() {
      const v = this._events, e = v?.items?.[0], time = e && !e.all && (e.a < new Date() ? tr("läuft bis {0}", this._time(e.b)) : this._time(e.a));
      return this._pill({ ic: "calendar", icTone: "blue", small: e ? [this._day(e.a), time].filter(Boolean).join(", ") : tr("Nächster Termin"), big: e ? e.title : tr(v?.items ? "Kein Termin" : v?.bad ? "Nicht erreichbar" : "Lädt …"), act: "popup", id: "events", k: "calendar" });
    }
    _time(d) { const f = this._hass?.locale?.time_format; return d.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit", ...(f === "12" ? { hour12: true } : f === "24" && { hourCycle: "h23" }) }); }
    _iso(d) { return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
    _weekStart() {
      const own = { monday: 1, sunday: 0, saturday: 6 }[this._hass.locale?.first_weekday];
      if (own != null) return own;
      try { const l = new Intl.Locale(this._hass.locale?.language || lang), w = l.getWeekInfo?.() ?? l.weekInfo; if (w) return w.firstDay % 7; } catch { /* alter Browser */ }
      return lang === "en" ? 0 : 1;
    }
    // Alle Tage des gezeigten Monatsblatts, immer ganze Wochen
    _sheetDays() {
      const n = new Date(), first = new Date(n.getFullYear(), n.getMonth() + this._month, 1), last = new Date(first.getFullYear(), first.getMonth() + 1, 0);
      const lead = (first.getDay() - this._weekStart() + 7) % 7, count = Math.ceil((lead + last.getDate()) / 7) * 7;
      return { first, days: Array.from({ length: count }, (_, i) => new Date(first.getFullYear(), first.getMonth(), 1 - lead + i)) };
    }
    _onDay(d) { const end = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); return (this._monthEv?.items || []).filter((e) => e.a < end && (e.b > d || (+e.a === +e.b && e.a >= d))); }
    _monthCard() {
      const { first, days } = this._sheetDays(), today = this._iso(new Date()), v = this._monthEv;
      const go = (x, ic, label) => `<button class="round" data-k="m${x}" data-a="month" data-x="${x}" aria-label="${tr(label)}">${icon(ic)}</button>`;
      const day = (d) => { const n = this._onDay(d).length, iso = this._iso(d); return `<button class="day ${d.getMonth() === first.getMonth() ? "" : "out"} ${iso === today ? "today" : ""}" data-a="popup" data-v="events" data-x="${iso}" aria-label="${esc(d.toLocaleDateString(lang, { day: "numeric", month: "long" }))}${n ? `, ${tr("Termine")}: ${n}` : ""}">${d.getDate()}<i>${"<b></b>".repeat(Math.min(3, n))}</i></button>`; };
      return `<article class="room note month" data-k="calendar"><div class="r1">${icon("calendar", "blue")}<span class="n">${esc(first.toLocaleDateString(lang, { month: "long", year: "numeric" }))}</span>${go(-1, "back", "voriger Monat")}${go(1, "next", "nächster Monat")}</div>
        <div class="days">${days.slice(0, 7).map((d) => `<span class="wd">${esc(d.toLocaleDateString(lang, { weekday: "short" }).replace(".", ""))}</span>`).join("")}${days.map(day).join("")}</div>${v?.bad ? `<p class="sub">${tr("Die Termine sind gerade nicht erreichbar.")}</p>` : ""}</article>`;
    }
    _viewDay(iso) {
      const d = new Date(`${iso}T00:00:00`), ev = this._onDay(d);
      const row = (e, i) => `<div class="ev" data-k="e${i}"><span>${esc(e.all ? tr("ganztägig") : e.a < d ? tr("läuft bis {0}", this._time(e.b)) : this._time(e.a))}</span><div><b>${esc(e.title)}</b>${e.place ? `<span>${esc(e.place)}</span>` : ""}</div></div>`;
      return this._sheet(`day-${iso}`, [d.toLocaleDateString(lang, { weekday: "long", day: "numeric", month: "long" }), "calendar", "blue"], `<div class="evs">${ev.map(row).join("") || `<p class="sub">${tr("Keine Termine an diesem Tag.")}</p>`}</div>`);
    }
    _viewList(id) {
      const l = this._lists.get(id), all = l?.items || [], open = all.filter((i) => i.status !== "completed"), done = all.filter((i) => i.status === "completed").slice(0, 12), add = Number(this._s(id)?.attributes.supported_features) & 1, edit = Number(this._s(id)?.attributes.supported_features) & 4;
      // Details wie Menge oder Sorte gibt es nur bei Listen, die sie kennen, zum Beispiel Bring.
      const more = this._shop(id) ? "Details, z. B. 2 Packungen" : "Details (freiwillig)", notes = Number(this._s(id)?.attributes.supported_features) & 64, pen = (i) => `<div class="todo-row" data-k="${esc(i.uid)}">${this._todo(id, i)}<button class="round" data-a="item" data-v="${esc(id)}" data-x="${esc(i.uid)}" aria-label="${esc(tr("Details zu {0}", i.summary))}">${icon("pencil")}</button></div>`;
      const part = (k, title, items) => items.length ? `<section data-k="${k}"><h3>${tr(title)}</h3><div class="todos wide">${items.map((i) => (notes && edit && k === "open" ? pen(i) : this._todo(id, i))).join("")}</div></section>` : "";
      return this._sheet(`list-${id}`, [this._name(id), ...this._listLook(id)], (add ? `<div class="new" data-k="new"><input type="text" data-new="${esc(id)}" placeholder="${tr(this._shop(id) ? "Was fehlt?" : "Neuer Eintrag")}" aria-label="${tr("Hinzufügen")}" autocomplete="off" enterkeyhint="done"><button class="act blue" data-a="todoadd" data-v="${esc(id)}">${tr("Hinzufügen")}</button>${notes ? `<input type="text" data-new="${esc(id)}" data-more placeholder="${tr(more)}" aria-label="${tr(more)}" autocomplete="off" enterkeyhint="done">` : ""}</div>` : "")
        + (l?.items ? part("open", "Noch offen", open) || `<p class="sub" data-k="open">${tr("Alles erledigt")}</p>` : `<p class="sub" data-k="open">${tr(l?.bad ? "Die Liste ist gerade nicht erreichbar." : "Lädt …")}</p>`) + part("done", "Zuletzt erledigt", done));
    }
    _viewItem(id, uid) {
      const it = this._lists.get(id)?.items?.find((i) => i.uid === uid);
      return this._sheet(`item-${uid}`, [it?.summary || this._name(id), ...this._listLook(id)], it ? `<div class="new" data-k="note"><input type="text" data-note="${esc(id)}" data-x="${esc(uid)}" value="${esc(it.description || "")}" placeholder="${tr(this._shop(id) ? "Details, z. B. 2 Packungen" : "Details (freiwillig)")}" aria-label="${esc(tr("Details zu {0}", it.summary))}" autocomplete="off" enterkeyhint="done"><button class="act blue" data-a="itemsave">${tr("Speichern")}</button></div>` : `<p class="sub">${tr("Dieser Eintrag steht nicht mehr auf der Liste.")}</p>`);
    }
    _itemSave() {
      const box = this._dlg.querySelector("[data-note]"); if (!box) return;
      const { note: id, x: uid } = box.dataset, it = this._lists.get(id)?.items?.find((i) => i.uid === uid), text = box.value.trim();
      if (it && text !== (it.description || "")) { it.description = text; this._todoCall(id, "update_item", { item: uid, description: text || null }); }
      this._back();
    }
    _back() {
      const back = this._popup?.back;
      if (!back) return this._closePopup();
      this._popup = back; this._dlg.replaceChildren(); this._render(); this._dlg.scrollTop = back.top || 0;
    }
    _todoCall(id, service, data) {
      const again = () => this._loadList(id);
      Promise.resolve(this._hass.callService("todo", service, { ...data, entity_id: id })).then(again, again); // HA zeigt Fehler selbst an
    }
    _todoFlip(id, uid) {
      const it = this._lists.get(id)?.items?.find((i) => i.uid === uid); if (!it) return;
      const status = it.status === "completed" ? "needs_action" : "completed";
      it.status = status; this._render();
      this._todoCall(id, "update_item", { item: uid, status });
    }
    _todoAdd(id) {
      const box = this._dlg.querySelector("[data-new]"), more = this._dlg.querySelector("[data-more]"), item = box?.value.trim(), description = more?.value.trim(); if (!item) return box?.focus();
      box.value = ""; if (more) more.value = ""; box.focus();
      this._todoCall(id, "add_item", { item, ...(description && { description }) });
    }
    // Fitness: vom Benutzer gewählt, darf in Home Assistant auch ausgeblendet sein.
    _fitness(place, areaId) {
      const c = this._config, where = c.fitness_place || "house";
      if (c.view === "house" && (place === "house" ? where === "room" : where === "house" || c.fitness_area !== areaId)) return "";
      return this._sorted("fitness", list(c.fitness).filter((id) => this._s(id))).map((id) => {
        const s = this._s(id), u = s.attributes.unit_of_measurement, name = this._fitnessName(id), n = `${id} ${name}`.toLowerCase();
        const [ic, tone] = /schlaf|sleep/.test(n) ? ["moon", "blue"] : u === "bpm" || /hrv/.test(n) ? ["heart", "red"] : /kcal|cal/i.test(u || "") ? ["flame", "orange"] : u === "steps" || s.attributes.device_class === "distance" ? ["walk", "green"] : /battery/.test(n) ? ["battery", "green"] : ["pulse", "amber"];
        return this._pill({ ic: this._ic(id, ic, true), icTone: tone, small: name, big: this._fitnessVal(s), id, act: "info", off: !this._ok(id) });
      }).join("");
    }
    _fitnessName(id) {
      const n = this._name(id), d = this._hass.devices[this._hass.entities[id]?.device_id], dev = (d?.name_by_user || d?.name || "").trim();
      return dev && n.toLowerCase().startsWith(dev.toLowerCase() + " ") ? n.slice(dev.length + 1) : n;
    }
    _fitnessVal(s) {
      const u = s.attributes.unit_of_measurement, v = Number(s.state);
      if (["unknown", "unavailable", ""].includes(s.state)) return tr("kein Messwert");
      if (s.attributes.device_class === "timestamp") {
        const d = new Date(s.state), far = Math.abs(d - Date.now()) > 864e5;
        return d.toLocaleString(this._hass.locale?.language || "de", { hour: "2-digit", minute: "2-digit", ...(far && { day: "numeric", month: "numeric" }) });
      }
      if (Number.isNaN(v)) return this._val(s.entity_id);
      if (u === "min" && v >= 60) return `${Math.floor(Math.round(v) / 60)} h ${Math.round(v) % 60} min`;
      if (u === "m" && v >= 1000) return `${this._num(v / 1000)} km`;
      return u === "steps" ? this._num(v, 0) : this._val(s.entity_id);
    }
    // --- Verlaufskurven, nur in der Raumansicht
    _curveOn(id) {
      const c = this._config, m = c.charts || "air", s = this._s(id);
      if (!this._inRoom || m === "off" || !s || !this._ok(id) || list(c.charts_off).includes(id)) return false;
      const dc = s.attributes.device_class, heat = domain(id) === "climate";
      if (heat ? s.attributes.current_temperature == null : s.state === "" || !Number.isFinite(Number(s.state))) return false;
      return list(c.charts_on).includes(id) || (m !== "pick" && (heat || m === "all" || AIR.includes(dc)));
    }
    _curve(id) {
      if (!this._curveOn(id)) return "";
      const hours = Number(this._config.charts_hours) || 24, k = this._curves.get(id), s = this._s(id), now = Date.now();
      if (!k || k.hours !== hours || now - k.at > 6e5) { this._curveWant.add(id); this._curveTimer ??= setTimeout(() => this._curveLoad(hours), 60); }
      if (!k?.pts || k.hours !== hours) return "";
      const pts = [...k.pts, Number(domain(id) === "climate" ? s.attributes.current_temperature : s.state)], lo = Math.min(...pts), hi = Math.max(...pts);
      // Kleine Schwankungen sollen nicht wie große aussehen.
      const least = { temperature: 2, humidity: 10, carbon_dioxide: 200, pm25: 10, pm10: 10 }[domain(id) === "climate" ? "temperature" : s.attributes.device_class] || Math.max(Math.abs(hi) * 0.05, 0.1), span = Math.max(hi - lo, least), mid = (hi + lo) / 2;
      const d = pts.map((v, i) => `${((i / (pts.length - 1)) * 100).toFixed(1)} ${(50 - ((v - mid) / span) * 84).toFixed(1)}`).join("L");
      return `<i class="track curve"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0 100L${d}L100 100Z"/><path d="M${d}"/></svg></i>`;
    }
    async _curveLoad(hours) {
      const ids = [...this._curveWant], to = Date.now(), from = to - hours * 36e5, STEPS = 72;
      this._curveWant.clear(); this._curveTimer = null;
      for (const id of ids) { const old = this._curves.get(id); this._curves.set(id, { at: to, hours, pts: old?.hours === hours ? old.pts : null }); }
      // Bei Heizungen steckt die Temperatur in den Attributen, das sind mehr Daten.
      await Promise.all([ids.filter((id) => domain(id) !== "climate"), ids.filter((id) => domain(id) === "climate")].map(async (group, heat) => {
        if (!group.length) return;
        try {
          const rows = await Promise.race([this._hass.callWS({ type: "history/history_during_period", start_time: new Date(from).toISOString(), end_time: new Date(to).toISOString(), entity_ids: group, minimal_response: !heat, no_attributes: !heat, significant_changes_only: false }), new Promise((_, no) => setTimeout(() => no(new Error("Zeit abgelaufen")), 20000))]);
          for (const id of group) {
            const sum = Array.from({ length: STEPS }, () => [0, 0]); let last = null;
            for (const x of rows?.[id] || []) {
              const raw = heat ? x.a?.current_temperature : x.s, v = raw == null || raw === "" ? NaN : Number(raw);
              if (!Number.isFinite(v)) continue;
              const b = sum[Math.min(STEPS - 1, Math.max(0, Math.floor((((x.lu ?? x.lc) * 1000 - from) / (to - from)) * STEPS)))]; b[0] += v; b[1]++;
            }
            const pts = sum.map(([a, n]) => (last = n ? a / n : last)).filter((v) => v != null);
            this._curves.set(id, { at: to, hours, pts: pts.length > 1 ? pts : null });
          }
        } catch { for (const id of group) { const k = this._curves.get(id); if (k) k.at = to - 54e4; } } // in einer Minute noch einmal
      }));
      this._schedule();
    }
    _airPill(id, room) {
      const dc = this._s(id).attributes.device_class;
      const label = { carbon_dioxide: "CO₂", humidity: tr("Luftfeuchte"), pm25: tr("Feinstaub") }[dc] || this._name(id, room);
      const bad = dc === "carbon_dioxide" && Number(this._s(id).state) > 1000;
      return this._pill({ tone: bad ? "red" : dc === "humidity" ? "blue" : "", ic: this._ic(id, dc === "humidity" ? "drop" : dc === "temperature" ? "thermo" : "air", true), small: label, big: this._val(id, dc === "humidity" ? 0 : 1) + (bad ? tr(" · lüften") : ""), id, act: "info", extra: this._curve(id) });
    }
    _battery(id, room) {
      const v = Number(this._s(id).state);
      return this._pill({ tone: v <= 15 ? "red" : v <= 40 ? "orange" : "", ic: this._ic(id, "battery", true), icTone: v > 40 ? "green" : undefined, small: this._name(id, room).replace(/\s*(Batterie|Battery level|Battery)$/i, ""), big: this._val(id, 0), id, act: "info" });
    }
    _item(kind, id, room) { return this[DRAW[kind]](id, room); }
    _quick(scope, room) {
      const rooms = room ? [room] : this._index.all;
      const lights = rooms.flatMap((r) => r.lights), on = lights.filter((id) => this._on(id)).length;
      const blinds = rooms.flatMap((r) => r.covers);
      let h = "";
      const key = room?.id ?? "*", armed = this._armed === "*" && key === "*" && !on;
      if (scope !== "covers" && lights.length) h += `<button class="act ${on ? "amber" : armed ? "orange" : ""}" data-k="light" data-a="${on ? "lightsoff" : "lightson"}" data-v="${esc(key)}">${icon("power", on ? "" : "amber")}${on ? tr("Alle Lichter aus ({0})", on) : tr(armed ? "Nochmal tippen" : "Lichter wieder an")}</button>`;
      if (scope !== "lights" && blinds.length) h += ["open", "close"].map((x) => `<button class="act blue" data-k="${x}" data-a="covers" data-v="${esc(room?.id ?? "*")}" data-x="${x}">${icon(x === "open" ? "up" : "down")}${tr(blinds.length > 1 ? (x === "open" ? "Rollläden auf" : "Rollläden zu|Knopf") : x === "open" ? "Rollladen auf" : "Rollladen zu|Knopf")}</button>`).join("");
      return h && `<div class="acts">${h}</div>`;
    }

    // --- Ansicht: Raum
    _viewRoom(r, back) {
      const t = this._temp(r), co2 = r.air.find((id) => this._s(id).attributes.device_class === "carbon_dioxide" && this._ok(id));
      const sub = [t != null && `${this._num(t)}${this._deg()}`, r.humidity && this._ok(r.humidity) && tr("{0} Feuchte", this._val(r.humidity, 0)), co2 && `CO₂ ${this._val(co2, 0)}`].filter(Boolean).join(" · ");
      const boxes = [], box = (kind, inner) => boxes.push([kind, `<section class="box" data-k="${kind}" ${this._spot(r.id, kind)}><h2>${icon(SECTION[kind][1], SECTION[kind][2])}${tr(SECTION[kind][0])}</h2><div class="stack" data-list="items:${esc(r.id)}:${kind}">${inner}</div></section>`]);
      for (const kind of ["scenes", "lights", "switches", "covers", "gates"]) if (r[kind].length) box(kind, r[kind].map((id) => this._item(kind, id, r)).join(""));
      if (r.cars.length) box("cars", this._sorted("cars", r.cars).map((id) => this._car(id)).join(""));
      if (r.machines.length) box("machines", this._sorted("machines", r.machines).map((id) => this._machine(id)).join(""));
      const cl = r.climate.map((id) => [id, this._climate(id, r)]);
      if (r.air.length) {
        const bad = co2 && Number(this._s(co2).state) > 1000, main = co2 || r.humidity || r.air[0];
        cl.push(["air", this._pill({ tone: bad ? "red" : "", ic: "air", icTone: bad ? "red" : "blue", small: tr("Raumluft"), big: co2 ? `CO₂ ${this._val(co2, 0)}` : this._val(main), act: "popup", id: "air", x: r.id, extra: this._curve(main) })]);
      }
      // Ausgewählte Messwerte bekommen eine eigene Kachel mit Kurve.
      for (const id of list(this._config.charts_on)) if (this._curveOn(id)) { if (r.air.includes(id)) cl.push([id, this._airPill(id, r)]); else if (r.sensors.includes(id)) cl.push([id, this._more(id, r)]); }
      const low = this._lowest(r.batteries);
      if (low != null) cl.push(["batteries", this._pill({ tone: low <= 40 ? "orange" : "", ic: "battery", icTone: low <= 40 ? "orange" : "green", small: tr("Akkus"), big: r.batteries.length > 1 ? tr("Niedrigster {0}", percent(this._num(low, 0))) : percent(this._num(low, 0)), act: "popup", id: "batteries", x: r.id })]);
      if (r.sensors.length) cl.push(["sensors", this._pill({ ic: "list", small: tr("Weitere Sensoren"), big: lang === "de" ? plural(r.sensors.length, "Wert", "Werte") : tr("{0} Werte", r.sensors.length), act: "popup", id: "sensors", x: r.id })]);
      if (cl.length) box("climate", this._arrange(`items:${r.id}:climate`, cl));
      for (const kind of ["media", "locks", "alarms", "windows", "detectors", "robots", "cameras", "more", "helpers"]) if (r[kind].length) box(kind, r[kind].map((id) => this._item(kind, id, r)).join(""));
      const fit = this._fitness("room", r.id);
      if (fit) boxes.push(["fitness", `<section class="box" data-k="fitness" ${this._spot(r.id, "fitness")}><h2>${icon("pulse", "red")}Fitness</h2><div class="stack" data-list="fitness">${fit}</div></section>`]);
      // Wer den Raum schon selbst angeordnet hat, findet die Szenen trotzdem oben.
      const mine = this._layout[`room:${r.id}`], fresh = mine && !mine.includes("scenes") && boxes[0]?.[0] === "scenes" ? boxes.shift()[1] : "";
      const h = fresh + this._arrange(`room:${r.id}`, boxes);
      return `<header class="head" data-k="h-${esc(r.id)}">${back && !this._edit ? `<button class="round" data-a="back" aria-label="${tr("Zurück zur Hausübersicht")}">${icon("back")}</button>` : ""}<div class="t">${back ? "" : this._hello()}<h1>${esc((!back && this._config.title) || r.name)}</h1><p class="sub">${this._edit ? tr(HINT) : esc(sub)}</p></div>${this._tools(() => this._quick("all", r), boxes.length || fresh)}</header>
        <div class="cols ${this._spot(r.id) && "even"}" ${this._spot(r.id)} data-k="c-${esc(r.id)}" data-list="room:${esc(r.id)}">${h || `<p class="empty">${tr("Diesem Raum sind noch keine Geräte zugeordnet. Sobald du in Home Assistant eins zuweist, erscheint es hier.")}</p>`}</div>`;
    }

    // --- Ansicht: Haus
    _watts(ids) { // rechnet kW in W um
      const v = list(ids).map((id) => { const s = this._s(id); return s && !Number.isNaN(parseFloat(s.state)) ? parseFloat(s.state) * (s.attributes.unit_of_measurement === "kW" ? 1000 : 1) : null; }).filter((x) => x != null);
      return v.length ? v.reduce((a, b) => a + b, 0) : null;
    }
    _power(w) { return w == null ? tr("kein Messwert") : Math.abs(w) >= 1000 ? `${this._num(w / 1000, 2)} kW` : `${this._num(w, 0)} W`; }
    _pvIds(key) { return PV[key][3].flatMap((k) => list(this._config[k]).filter((id) => this._s(id)).map((id) => [k, id])); }
    _viewHouse() {
      const c = this._config, { all, groups } = this._index;
      const panel = (key, title, parts) => { const body = this._arrange(`panel:${key}`, parts); if (body) top.push([key, `<section class="mini ${body.split('class="pill').length <= 3 ? "few" : ""}" data-k="${key}" aria-label="${tr(title)}" data-list="panel:${key}">${body}</section>`]); };
      const top = [];
      const solar = this._watts(c.solar), imp = this._watts(c.grid_import), exp = this._watts(c.grid_export) || 0, chg = this._watts(c.battery_charge) || 0, dis = this._watts(c.battery_discharge) || 0;
      // Ein Sensor: direkt zum Diagramm. Mehrere: erst zur Auswahl.
      const go = (key) => { const ids = this._pvIds(key).map(([, id]) => id); return ids.length > 1 ? { act: "popup", id: "pv", x: key } : ids.length ? { act: "info", id: ids[0] } : {}; };
      const pv = [], add = (to, k, o, imp) => to.push([k, this._pill({ ...o, k }), imp]);
      if (list(c.solar).length) add(pv, "solar", { tone: "amber", ic: "sun", small: tr("Solar jetzt"), big: this._power(solar), ...go("solar") }, [solar > 0, "Die Sonne liefert gerade Strom"]);
      if (c.grid_import) add(pv, "grid", exp > (imp || 0) ? { tone: "green", ic: "grid", small: tr("Einspeisung"), big: this._power(exp), ...go("grid") } : { tone: "red", ic: "grid", small: tr("Netzbezug"), big: this._power(imp), ...go("grid") });
      if (solar != null && imp != null) add(pv, "home", { tone: "blue", ic: "home", small: tr("Hausverbrauch ca."), big: this._power(Math.max(0, solar + imp - exp + dis - chg)), ...go("home") });
      if (c.battery_soc) add(pv, "battery", { tone: "orange", ic: "battery", small: tr("Speicher"), big: `${this._val(c.battery_soc, 0)} · ${this._power(dis - chg)}`, ...go("battery") });
      const en = !c.hide_energy && this._energy?.v, kwh = (k, t) => en[k] != null && `${tr(t)} ${this._kwh(en[k])}`;
      if (en) add(pv, "today", { ic: "pulse", icTone: "amber", small: tr("Heute"), big: [kwh("solar", "Solar"), kwh("import", "Netz")].filter(Boolean).join(" · ") || kwh("export", "Einspeisung"), act: "popup", id: "energy", cls: "row" });
      panel("pv", "PV-Anlage", pv);

      const wid = this._wid(), wa = wid ? this._s(wid).attributes : {};
      const we = [], w = (k, ic, small, id, v, unit, digits = 1, imp) => { if (id || v != null) add(we, k, { ic, icTone: "blue", small: tr(small), big: id ? this._val(id, digits) : (unit === "%" ? percent(this._num(v, digits)) : `${this._num(v, digits)} ${unit}`), id: id || wid, act: "info" }, imp); };
      w("temperature", "thermo", "Außen", c.outdoor_temperature, wa.temperature, wa.temperature_unit || this._deg().trim()); w("humidity", "cloud", "Feuchte", c.outdoor_humidity, wa.humidity, "%", 0); w("wind", "air", "Wind", c.wind, wa.wind_speed, wa.wind_speed_unit || "km/h"); w("rain", "drop", "Regen heute", c.rain, null, "", 1, [parseFloat(this._s(c.rain)?.state) > 0, "Es hat heute geregnet"]);
      const fc = !c.hide_forecast && this._nextDay();
      if (fc) add(we, "forecast", { ic: SKY[fc.sky] || "cloud", icTone: "blue", small: this._day(fc.d), big: [this._loHi(fc), this._sky(fc.sky)].filter(Boolean).join(" · "), act: "popup", id: "forecast", cls: "row" });
      panel("weather", "Wetter", we);

      const st = [];
      const flat = (k) => all.flatMap((r) => r[k]), fit = this._fitness("house");
      for (const id of flat("gates")) add(st, id, { ic: this._ic(id, "door"), icTone: this._isOpen(id) ? "orange" : "green", small: this._name(id), big: this._coverText(id), act: "popup", id: "gates", cls: this._isOpen(id) ? "warn" : "" }, [this._isOpen(id) || !this._ok(id), "Es ist offen"]);
      const win = flat("windows"), winOpen = win.filter((id) => this._on(id));
      if (win.length) add(st, "windows", { ic: "window", icTone: winOpen.length ? "orange" : "green", small: tr("Fenster"), big: winOpen.length ? tr("{0} offen|Fenster", winOpen.length) : tr("Alle zu"), act: "popup", id: "windows", cls: winOpen.length ? "warn" : "" }, [winOpen.length, "Ein Fenster ist offen"]);
      for (const id of list(c.status)) if (this._s(id) && !st.some(([k]) => k === id)) st.push([id, domain(id) === "light" ? this._light(id) : domain(id) === "switch" ? this._switch(id) : this._more(id)]);

      if (this._out.length) add(st, "offline", { ic: "unplug", icTone: "orange", small: tr("Nicht erreichbar"), big: this._out.length === 1 ? tr("1 Gerät") : tr("{0} Geräte", this._out.length), act: "popup", id: "offline" });
      if (this._ups.length) add(st, "updates", { ic: "update", icTone: "blue", small: tr("Updates"), big: this._ups.length === 1 ? tr("1 verfügbar") : tr("{0} verfügbar", this._ups.length), act: "popup", id: "updates" });
      const on = flat("lights").filter((id) => this._on(id)).length, blinds = flat("covers"), open = blinds.filter((id) => this._isOpen(id)).length;
      const sw = flat("switches").filter((id) => this._on(id)).length, low = this._lowest(flat("batteries"));
      const cats = [], cat = (id, tone, ic, small, big, n, imp) => { if (n) add(cats, id, { tone, ic, small, big, act: "popup", id }, imp); };
      cat("lights", "amber", "bulb", on ? tr("{0} an", on) : tr("Alle aus"), tr("Lichter"), flat("lights").length, [on, "Ein Licht ist an"]);
      cat("covers", "blue", "blind", open === blinds.length ? tr("Alle offen") : open ? tr("{0} von {1} offen", open, blinds.length) : tr("Alle zu"), tr("Rollläden"), blinds.length, [open, "Ein Rollladen ist offen"]);
      cat("switches", "green", "plug", sw ? tr("{0} an", sw) : tr("Alle aus"), tr("Schalter"), flat("switches").length, [sw, "Ein Schalter ist an"]);
      const warm = all.filter((r) => r.climate.length || (r.area && r.air.length)), stale = warm.find((r) => r.air.some((id) => this._s(id).attributes.device_class === "carbon_dioxide" && this._ok(id) && Number(this._s(id).state) > 1000));
      cat("climate", "red", "thermo", stale ? `${stale.name}${tr(" · lüften")}` : lang === "de" ? plural(warm.length, "Raum", "Räume") : tr("{0} Räume", warm.length), tr("Klima"), warm.length, warm.some((r) => r.air.some((id) => this._s(id).attributes.device_class === "carbon_dioxide")) && [stale, "Ein Raum sollte gelüftet werden"]);
      cat("batteries", "orange", "battery", tr("Niedrigste {0}", percent(this._num(low ?? 0, 0))), tr("Batterien"), flat("batteries").length, [low != null && low <= 20, "Eine Batterie hat höchstens 20 %"]);
      const robots = flat("robots"), stuck = robots.filter((id) => this._s(id).state === "error").length, busy = robots.filter((id) => this._robotRuns(id)).length;
      cat("robots", stuck ? "red" : busy ? "green" : "blue", "robot", stuck ? tr("{0} braucht Hilfe", stuck) : busy ? tr("{0} unterwegs", busy) : tr(robots.every((id) => this._s(id).state === "docked") ? "Alle in der Station" : "Keiner unterwegs"), tr("Roboter"), robots.length, [stuck || busy, "Ein Roboter fährt oder braucht Hilfe"]);
      const med = flat("media"), run = med.filter((id) => this._plays(id)).length, locks = flat("locks"), jam = locks.filter((id) => this._s(id).state === "jammed").length, free = locks.filter((id) => this._ok(id) && !["locked", "locking", "unknown"].includes(this._s(id).state)).length;
      cat("media", run ? "blue" : "", "music", run ? tr(run > 1 ? "{0} spielen" : "{0} spielt", run) : tr("Nichts läuft"), tr("Musik und TV"), med.length, [run, "Etwas läuft gerade"]);
      cat("locks", jam ? "red" : free ? "orange" : "green", free ? "unlock" : "lock", jam ? tr("{0} klemmt", jam) : free ? tr("{0} nicht verriegelt", free) : tr(locks.every((id) => this._s(id).state === "locked") ? "Alle verriegelt" : "Unbekannt"), tr(locks.length > 1 ? "Schlösser" : "Schloss"), locks.length, [jam || free, "Ein Schloss ist nicht verriegelt"]);
      const guard = flat("alarms"), worst = ["triggered", "pending", "arming", "disarming", "disarmed"].map((x) => guard.find((id) => this._s(id).state === x)).find(Boolean) || guard[0], [gt, gc] = (worst && this._ok(worst) && ALARM[this._s(worst).state]) || ["Unbekannt", ""];
      cat("alarms", gc, "shield", tr(gt), tr("Alarmanlage"), guard.length, [worst && this._s(worst).state !== "disarmed", "Die Anlage ist scharf oder meldet Alarm"]);
      const loud = this._alarms.filter((id) => this._alert(id));
      for (const id of loud) st.unshift([id, this._pill({ tone: "red", ic: this._danger(id)[1], small: this._name(id), big: tr(this._danger(id)[0]), id, act: "info" })]);
      // Eine laufende Warnung ist immer zu sehen, auch wenn „Status“ oder „Überblick“ ausgeblendet ist. Dann aber nur sie.
      this._must = new Set(loud.length ? ["house/top", "top/status", ...loud.map((id) => `panel:status/${id}`)] : []);
      const topOff = !this._edit && !!this._showMode("house", "top");
      panel("status", "Status", loud.length && !this._edit && (topOff || this._showMode("top", "status")) ? st.filter(([k]) => loud.includes(k)) : st);
      if (loud.length && topOff) top.splice(0, top.length, ...top.filter(([k]) => k === "status"));
      const parts = [], part = (k, title, body, show = true) => { if (body) parts.push([k, `<section data-k="${esc(k)}">${show || this._edit ? `<h3>${esc(title)}</h3>` : ""}${body}</section>`]); };
      const wrapped = (cls, key, body) => body && `<div class="${cls}" data-list="${key}">${body}</div>`;
      if (c.show_people) part("people", tr("Personen"), wrapped("crowd", "people", this._sorted("people", this._people()).map((id) => this._person(id)).join("")), false);
      part("top", tr("Überblick"), wrapped("top", "top", this._arrange("top", top)), false);
      part("cats", tr("Kategorien"), wrapped("cats", "cats", this._arrange("cats", cats)), false);
      part("machines", tr("Haushaltsgeräte"), wrapped("cats", "machines", this._sorted("machines", [...this._machines.keys()].filter((id) => this._machState(id) !== "idle")).map((id) => this._machine(id)).join("")));
      const ticking = all.flatMap((r) => r.helpers).filter((id) => domain(id) === "timer" && ["active", "paused"].includes(this._s(id).state));
      part("timers", tr("Timer"), wrapped("cats", "timers", this._sorted("timers", ticking).map((id) => this._timer(id)).join("")));
      if (!c.hide_media) part("media", tr("Musik und TV"), wrapped("rooms", "media", this._sorted("media", med.filter((id) => this._busyMedia(id))).map((id) => this._media(id)).join("")));
      const [cards, small] = this._notes();
      part("today", tr("Termine und Listen"), wrapped("cats", "today-small", small) + wrapped("rooms", "today", cards));
      const cams = this._camSection(flat("cameras"));
      if (cams) parts.push(["cameras", cams]);
      if (!c.hide_cars) part("cars", tr(this._cars.size > 1 ? "Autos" : "Auto"), wrapped("rooms", "cars", this._sorted("cars", [...this._cars.keys()]).map((id) => this._car(id)).join("")));
      const quick = this._quickSection(flat("scenes").length);
      if (quick) parts.push(["quick", quick]);
      part("fitness", tr("Fitness"), wrapped("cats", "fitness", fit));
      for (const g of groups) part(`g-${g.key}`, g.name, wrapped("rooms", `rooms:${esc(g.key)}`, g.rooms.filter((r) => this._shown(`rooms:${g.key}`, r.id)).map((r) => this._roomCard(r)).join("")));
      return `<header class="head" data-k="house"><div class="t">${this._hello()}<h1>${esc(c.title || tr("Unser Haus"))}</h1>${this._edit ? `<p class="sub">${tr(HINT_HOUSE)}</p>` : ""}</div>${this._tools(() => this._quick("lights"), true)}</header>
        <div class="flow" data-k="flow" data-list="house">${this._sortHouse(parts)}</div>`;
    }
    // Wer schon selbst angeordnet hat, findet neue Bereiche trotzdem oben statt ganz unten.
    _sortHouse(parts) {
      const out = this._sorted("house", parts, ([k]) => k), at = (k) => out.findIndex(([x]) => x === k);
      for (const [k, after] of [["people", []], ["machines", ["cats", "top"]], ["timers", ["machines", "cats", "top"]], ["media", ["machines", "cats", "top"]], ["today", ["media", "cats", "top"]], ["cameras", ["today", "media", "cats", "top"]], ["cars", ["cameras", "cats", "top"]], ["quick", ["cars", "cameras", "cats", "top"]]]) {
        if (at(k) < 0 || !this._layout.house || this._layout.house.includes(k)) continue;
        const [p] = out.splice(at(k), 1);
        out.splice(at(after.find((x) => at(x) >= 0)) + 1, 0, p);
      }
      return out.map(([, html]) => html).join("");
    }
    _roomCard(r) {
      const t = this._temp(r), on = r.lights.filter((id) => this._on(id)).length, facts = [];
      if (r.lights.length) facts.push([on ? "amber" : "mute", "bulb", on ? (lang === "de" ? plural(on, "Licht an", "Lichter an") : tr("{0} Lichter an", on)) : tr("Licht aus")]);
      if (r.covers.length) facts.push([r.covers.some((id) => this._isOpen(id)) ? "blue" : "mute", "blind", this._coverSummary(r.covers)]);
      for (const id of r.gates) facts.push([this._isOpen(id) ? "orange" : "mute", "door", tr(this._isOpen(id) ? "{0} offen" : "{0} zu", this._name(id, r))]);
      if (r.windows.length) facts.push([r.windows.some((id) => this._on(id)) ? "orange" : "mute", "window", this._windowSummary(r.windows)]);
      const sw = r.switches.filter((id) => this._on(id)).length;
      if (facts.length < 3 && r.switches.some((id) => !PRESS.has(domain(id)))) facts.push([sw ? "green" : "mute", "plug", sw ? tr("{0} Schalter an", sw) : tr("Schalter aus")]);
      for (const id of r.alarms) if (this._s(id).state === "triggered") facts.unshift(["red", "shield", tr("Alarm!")]);
      for (const id of r.locks) if (facts.length < 4 && this._ok(id)) { const k = this._s(id).state === "locked"; facts.push([k ? "green" : "orange", k ? "lock" : "unlock", `${this._name(id, r)}: ${tr(k ? "Verriegelt" : this._s(id).state === "jammed" ? "Klemmt" : "Nicht verriegelt")}`]); }
      for (const id of r.media) if (facts.length < 4 && this._plays(id)) facts.push(["blue", this._s(id).attributes.device_class === "tv" ? "tv" : "music", this._s(id).attributes.media_title || `${this._name(id, r)}: ${tr("An")}`]);
      for (const id of r.machines) { const p = this._machState(id), m = this._machines.get(id), left = this._left(m); if (facts.length < 4 && p !== "idle") facts.push([{ done: "green", bad: "red", pause: "orange" }[p] || "blue", "washer", `${m.name}: ${p === "run" && left ? tr("noch {0}", this._mins(left)) : tr({ run: "Läuft", done: "Fertig", bad: "Braucht Hilfe", pause: "Pausiert" }[p])}`]); }
      for (const id of r.robots) if (facts.length < 4 && (this._robotRuns(id) || this._s(id).state === "error")) facts.push([this._s(id).state === "error" ? "red" : "green", ROBOT[domain(id)].ic, `${this._name(id, r)}: ${this._robotText(id)}`]);
      if (!facts.length && r.scenes.length && !r.climate.length) facts.push(["blue", "spark", lang === "de" ? plural(r.scenes.length, "Szene", "Szenen") : tr("{0} Szenen", r.scenes.length)]);
      for (const id of r.cars) if (facts.length < 4) { const k = this._cars.get(id), m = [k.soc, k.fuel, k.range].find((x) => this._has(x)); facts.push([this._carCharges(k) ? "green" : "blue", "car", k.name + (m ? `: ${this._val(m, 0)}` : "")]); }
      if (facts.length < 3 && r.cameras.length) facts.push(["blue", "camera", lang === "de" ? plural(r.cameras.length, "Kamera", "Kameras") : tr("{0} Kameras", r.cameras.length)]);
      if (!facts.length && r.climate.length) facts.push(["red", "thermo", this._name(r.climate[0], r)]);
      return `<article class="room ${on ? "lit" : ""}" data-k="${esc(r.id)}"><button class="open" data-a="room" data-v="${esc(r.id)}" aria-label="${esc(tr("{0} öffnen", r.name))}"></button>
        <div class="r1"><span class="n">${esc(r.name)}</span>${t != null ? `<span class="temp">${this._num(t)}°</span>` : ""}</div>
        <div class="r2"><div class="facts">${facts.map(([tone, ic, x]) => `<div>${icon(ic, tone)}<span>${esc(x)}</span></div>`).join("")}</div>${r.lights.length ? `<button class="round" data-a="${on ? "lightsoff" : "lightson"}" data-v="${esc(r.id)}" aria-label="${tr(on ? "Alle Lichter aus" : "Lichter wieder an")}: ${esc(r.name)}" title="${tr(on ? "Alle Lichter aus" : "Lichter wieder an")}">${icon("power", on ? "amber" : "mute")}</button>` : ""}</div></article>`;
    }

    // --- Fenster mit Details
    _sheet(key, [title, ic, tone], body) { return `<div class="sheet" data-k="${esc(key)}"><div class="bar">${icon(ic, tone)}<h2>${tr(title)}</h2><button class="round" data-a="close" aria-label="${tr("Schließen")}">${icon("close")}</button></div>${body}</div>`; }
    _viewPv(key) {
      const ids = this._pvIds(key), keys = [...new Set(ids.map(([k]) => k))];
      return this._sheet(`pv-${key}`, PV[key], `<p class="sub">${tr("Wähle einen Sensor, um sein Diagramm zu sehen.")}</p>${keys.map((k) => `<section data-k="${k}"><h3>${tr(PV_LABEL[k])}</h3><div class="pair wide">${ids.filter(([x]) => x === k).map(([, id]) => this._pill({ ic: PV[key][1], icTone: PV[key][2], small: this._name(id), big: this._val(id), id, act: "info" })).join("")}</div></section>`).join("")}`);
    }
    _viewPopup() {
      if (this._popup.kind === "start") return this._viewStart();
      if (this._popup.kind === "show") return this._viewShow();
      if (this._popup.kind === "offline" || this._popup.kind === "updates") return this._viewHints(this._popup.kind);
      if (this._popup.kind === "car") return this._viewCar(this._popup.room);
      if (this._popup.kind === "lamp") return this._viewLamp(this._popup.room);
      if (this._popup.kind === "heat") return this._viewHeat(this._popup.room);
      if (this._popup.kind === "fan") return this._viewFan(this._popup.room);
      if (this._popup.kind === "choose") return this._viewChoose(this._popup.room);
      if (this._popup.kind === "value") return this._viewValue(this._popup.room);
      if (this._popup.kind === "forecast") return this._viewForecast();
      if (this._popup.kind === "energy") return this._viewEnergy();
      if (this._popup.kind === "source") return this._viewSource(this._popup.room);
      if (this._popup.kind === "events" && this._popup.room) return this._viewDay(this._popup.room);
      if (this._popup.kind === "item") return this._viewItem(this._popup.room, this._popup.uid);
      if (this._popup.kind === "list") return this._viewList(this._popup.room);
      if (this._popup.kind === "events") return this._sheet("events", ["Termine", "calendar", "blue"], `<div class="evs">${this._eventRows(60)}</div>`);
      if (this._popup.kind === "pv") return this._viewPv(this._popup.room);
      const { kind, room: rid } = this._popup, room = rid != null && rid !== "" ? this._index.rooms.get(rid) : null;
      const cards = this._index.groups.flatMap((g) => g.rooms);
      const rooms = room ? [room] : cards.concat(this._index.all.filter((r) => !cards.includes(r)));
      const meta = { air: ["Raumluft", "air", "blue"], batteries: ["Batterien", "battery", "orange"], sensors: ["Weitere Sensoren", "list", "blue"] }[kind] || SECTION[kind];
      const airs = (r) => (kind === "climate" && !room && r.area ? r.air : []);
      const body = rooms.filter((r) => r[kind].length || airs(r).length).map((r) => {
        const ids = kind === "batteries" ? [...r[kind]].sort((a, b) => Number(this._s(a).state) - Number(this._s(b).state)) : r[kind];
        return `<section data-k="${esc(r.id)}">${room ? "" : `<h3>${esc(r.name)}</h3>`}<div class="pair ${["covers", "gates", "climate", "robots", "cameras", "media", "locks", "alarms"].includes(kind) ? "wide" : ""}">${ids.map((id) => this._item(kind, id, r)).join("")}</div>${airs(r).length ? `<div class="pair airs" data-k="air">${airs(r).map((id) => this._item("air", id, r)).join("")}</div>` : ""}</section>`;
      }).join("");
      return this._sheet(`${kind}-${rid || ""}`, meta, (!room && ["lights", "covers"].includes(kind) ? this._quick(kind) : "") + body);
    }

    _schedule() {
      if (this._raf || !this._hass || !this._config) return;
      this._raf = requestAnimationFrame(() => { this._raf = null; this._render(); });
    }
    _render() {
      if (!this._hass || !this._config || this._drag) return;
      if (!this._hass.entities || !this._hass.areas) return;
      this._background();
      if (!this._index) { this._build(); this._bells = this._findBells(); this._ringCheck(); this._ringWarm(); this._shutResume(); this._alarms = this._findAlarms(); this._warnCheck(); this._tipCheck(); }
      const house = this._config.view === "house";
      if (house && !this._begun && this.isConnected) { this._begun = true; this._goStart(); }
      const r = this._index.rooms.get(house ? this._room : this._config.area);
      this._inRoom = !!r;
      this._keepPlace();
      const html = r ? this._viewRoom(r, house) : house ? this._viewHouse() : `<p class="empty">${tr(this._config.area ? "Diesen Raum gibt es in Home Assistant nicht mehr. Wähle im Karteneditor einen anderen." : "Wähle im Karteneditor einen Raum aus.")}</p>`;
      this._put(this._root, html); this._even();
      if (this._idleDlg.open) { if (this._ring || this._warn.length) this._idleClose(); else this._idleDraw(); }
      this._dlg.classList.toggle("noswipe", !!this._config.no_swipe_close);
      if (this._popup) {
        this._put(this._dlg, this._viewPopup()); this._lampSync();
        if (!this._dlg.open && this.isConnected) { this._dlg.showModal(); this._calmCheck(); }
      }
      if (this._ring) {
        this._put(this._ringDlg, this._viewRing());
        if (!this._ringDlg.open && this.isConnected) { this._ringDlg.showModal(); this._calmCheck(); }
        this._ringPut();
      }
      if (this._warn.length) {
        this._put(this._warnDlg, this._viewWarn());
        if (!this._warnDlg.open && this.isConnected) { this._warnDlg.showModal(); this._calmCheck(); }
      }
      this._camWatch(); this._feed(); this._extra();
    }
    // --- Blöcke im Raum gleichmäßig auf die Spalten verteilen.
    // Wer selbst angeordnet hat, behält seine Aufteilung, getrennt je Spaltenzahl. Auf schmalen
    // Bildschirmen gilt die einfache Reihenfolge.
    _spot(room, kind) {
      const p = !this._config.no_balance && this._plan?.room === room && this._plan;
      if (!p) return "";
      return kind ? (p.spot[kind] ? `style="${p.spot[kind]}"` : "") : p.n > 1 ? `style="${p.css}"` : "";
    }
    _even(resized) {
      const el = this._root.querySelector(".cols"), boxes = el ? [...el.children].filter((b) => b.classList.contains("box")) : [];
      if (!boxes.length || this._config.no_balance) { this._evenEye?.disconnect(); this._plan = this._evenEye = null; return; }
      const room = el.dataset.k.slice(2), keys = boxes.map((b) => `${b.dataset.k}:${b.querySelector(".stack").children.length}`).join();
      let p = this._plan;
      if (!resized && this._evenEye && p?.room === room && p.keys === keys) return;
      const GAP = 14, width = el.clientWidth;
      if (!width) return;
      const style = (e, css) => { if ((e.getAttribute("style") || "") !== css) css ? e.setAttribute("style", css) : e.removeAttribute("style"); };
      const heights = () => boxes.map((b) => b.offsetHeight);
      // Neu verteilt wird nur, wenn Blöcke dazukommen oder die Breite sich deutlich ändert. So springt
      // nichts, wenn eine Kachel wächst oder der Rollbalken erscheint.
      if (p?.room !== room || p.keys !== keys || Math.abs(p.width - width) > 24) {
        const most = Math.max(1, Math.floor((width + GAP) / (290 + GAP))), least = Math.min(most, Math.ceil((width + GAP) / (520 + GAP)));
        p = { room, keys, width, n: 1, spot: {}, css: "", cols: null };
        if (most > 1) {
          const mine = [...Array(most - least + 1).keys()].map((i) => most - i).find((n) => this._ownCols(room, n));
          let best = -1;
          el.classList.remove("even"); boxes.forEach((b) => style(b, ""));
          // Lieber mehr Spalten, aber nicht, wenn sie halb leer bleiben.
          for (let n = mine || most; n >= (mine || least) && best < 0.85; n--) {
            const css = `grid-template-columns:repeat(${n},minmax(0,1fr))`;
            style(el, css);
            const h = heights(), at = (k) => boxes.findIndex((b) => b.dataset.k === k), tall = (c) => c.reduce((s, i) => s + h[i] + GAP, 0);
            const cols = mine ? this._ownCols(room, n).map((c) => c.map(at).filter((i) => i >= 0)) : spread(h, n, GAP);
            // Was seit dem Anordnen dazugekommen ist, kommt in die kürzeste Spalte.
            boxes.forEach((_, i) => { if (!cols.some((c) => c.includes(i))) cols.reduce((a, c) => (tall(c) < tall(a) ? c : a)).push(i); });
            const sum = cols.map(tall), full = sum.reduce((a, b) => a + b, 0) / n / Math.max(...sum);
            if (full > best + 0.02) { best = full; Object.assign(p, { n, css, cols: cols.map((c) => c.map((i) => boxes[i].dataset.k)) }); }
          }
        }
        this._plan = p;
      }
      style(el, p.css); el.classList.toggle("even", p.n > 1);
      const h = Object.fromEntries(boxes.map((b) => [b.dataset.k, b.offsetHeight]));
      p.spot = {};
      p.cols?.forEach((col, c) => { let row = 1; for (const k of col) { p.spot[k] = `grid-area:${row}/${c + 1}/span ${h[k]}`; row += h[k] + GAP; } });
      boxes.forEach((b) => style(b, p.spot[b.dataset.k] || ""));
      if (!resized || !this._evenEye) {
        this._evenEye?.disconnect();
        this._evenEye = new ResizeObserver(() => this._even(true));
        for (const x of [el, ...boxes]) this._evenEye.observe(x);
      }
    }
    // Gespeichert als eine Liste, "|" trennt die Spalten.
    _ownCols(room, n) {
      const cols = [[]];
      for (const k of list(this._layout[`cols:${room}:${n}`])) k === "|" ? cols.push([]) : cols.at(-1).push(k);
      return cols.length === n ? cols : null;
    }
    _toCol(k, c, i) {
      const p = this._plan, now = p.cols.findIndex((x) => x.includes(k));
      if (now === c && p.cols[c].indexOf(k) === i) return;
      p.cols = p.cols.map((x) => x.filter((y) => y !== k));
      p.cols[c].splice(i, 0, k);
      this._even(true);
    }
    _saveCols() {
      const p = this._plan, here = p.cols.flat(), old = this._ownCols(p.room, p.n);
      // Blöcke, die es gerade nicht gibt, behalten ihre Spalte.
      const cols = p.cols.map((c, i) => [...c, ...(old?.[i] || []).filter((k) => !here.includes(k))]);
      this._saveLayout({ ...this._layout, [`cols:${p.room}:${p.n}`]: cols.flatMap((c, i) => (i ? ["|", ...c] : c)) });
    }
    // --- Vorhersage und Tageswerte. Beides wird nur für die Hausansicht geholt, und nur solange sie zu sehen ist.
    _wid(ok) {
      const own = this._config.weather, all = Object.keys(this._hass.states).filter((id) => id.startsWith("weather.") && (!ok || this._ok(id)));
      return all.includes(own) ? own : all[0];
    }
    _long(msg) { return Promise.race([this._hass.callWS(msg), new Promise((_, no) => setTimeout(() => no(new Error("Zeit abgelaufen")), 20000))]); }
    _extra() {
      const c = this._config, now = Date.now();
      if (c?.view !== "house" || !this._hass || !this.isConnected || document.hidden) return;
      const wid = this._wid();
      if (!c.hide_forecast && wid && this._ok(wid) && Number(this._s(wid).attributes.supported_features) & 7 && !this._wxBusy && (this._wx?.id !== wid || now - this._wx.at > 18e5)) this._loadForecast(wid);
      const key = [new Date().toDateString(), c.solar, c.grid_import, c.grid_export, c.battery_charge, c.battery_discharge].join("|");
      if (!c.hide_energy && !this._enBusy && (this._energy?.key !== key || now - this._energy.at > 3e5)) this._loadEnergy(key);
    }
    async _loadForecast(id) {
      this._wxBusy = true;
      const can = Number(this._s(id).attributes.supported_features), old = this._wx?.id === id ? this._wx : {};
      const get = async (type) => list((await this._long({ type: "call_service", domain: "weather", service: "get_forecasts", service_data: { type }, target: { entity_id: id }, return_response: true })).response?.[id]?.forecast)
        .map((f) => ({ d: new Date(f.datetime), sky: f.condition, hi: f.temperature, lo: f.templow, rain: f.precipitation, risk: f.precipitation_probability, night: f.is_daytime === false }));
      const [days, hours] = await Promise.allSettled([can & 1 ? get("daily") : can & 4 ? get("twice_daily").then((x) => this._halves(x)) : [], can & 2 ? get("hourly") : []]);
      const bad = days.status === "rejected" || hours.status === "rejected";
      // Nach einem Fehler bleibt die alte Vorhersage stehen, der nächste Versuch kommt nach zwei Minuten.
      this._wx = { id, at: Date.now() - (bad ? 168e4 : 0), days: days.value || old.days || [], hours: hours.value || old.hours || [] };
      this._wxBusy = false; this._schedule();
    }
    // Manche Dienste melden Tag und Nacht getrennt.
    _halves(rows) {
      const by = new Map();
      for (const x of rows) {
        const k = x.d.toDateString(), day = by.get(k) || by.set(k, { d: x.d }).get(k);
        if (x.night) { day.lo = x.hi; day.sky ??= x.sky; } else Object.assign(day, { hi: x.hi, sky: x.sky });
        if (x.risk != null) day.risk = Math.max(day.risk || 0, x.risk);
        if (x.rain != null) day.rain = (day.rain || 0) + x.rain;
      }
      return [...by.values()];
    }
    _dayKey(d) { return d.getFullYear() * 1e4 + d.getMonth() * 100 + d.getDate(); }
    // Bis zum Nachmittag zählt der heutige Tag, danach der nächste.
    _nextDay() {
      const n = new Date(); if (n.getHours() >= 15) n.setDate(n.getDate() + 1);
      const days = (this._wx?.id === this._wid() && this._wx?.days) || [];
      return days.find((x) => this._dayKey(x.d) >= this._dayKey(n));
    }
    _sky(x) { const s = this._s(this._wid()); return (x && s && this._hass.formatEntityState?.(s, x)) || x || ""; }
    _loHi(x) {
      const u = this._s(this._wid())?.attributes.temperature_unit || this._deg().trim(), t = [x.lo, x.hi].filter((v) => v != null).map((v) => this._num(v, 0));
      return t.length ? `${t.join(` ${tr("bis")} `)}\u00a0${u}` : "";
    }
    _viewForecast() {
      const wx = this._wx || {}, unit = this._s(this._wid())?.attributes.precipitation_unit || "mm", today = this._dayKey(new Date());
      const wet = (x) => (x.risk ? percent(this._num(x.risk, 0)) : x.rain ? `${this._num(x.rain)}\u00a0${unit}` : "");
      const hours = list(wx.hours).filter((x) => +x.d > Date.now() - 36e5).slice(0, 24), days = list(wx.days).filter((x) => this._dayKey(x.d) >= today).slice(0, 8);
      const hour = (x) => `<div><span>${esc(this._time(x.d))}</span>${icon(SKY[x.sky] || "cloud", "blue")}<b>${x.hi == null ? "–" : `${this._num(x.hi, 0)}°`}</b><span>${esc(wet(x))}</span></div>`;
      const day = (x) => `<div><b>${esc(this._day(x.d))}</b>${icon(SKY[x.sky] || "cloud", "blue")}<span>${esc([this._sky(x.sky), wet(x)].filter(Boolean).join(" · "))}</span><b>${esc(this._loHi(x))}</b></div>`;
      return this._sheet("forecast", ["Vorhersage", "cloud", "blue"], (hours.length ? `<section data-k="h"><h3>${tr("Die nächsten Stunden")}</h3><div class="hours" tabindex="0" role="group" aria-label="${tr("Die nächsten Stunden")}">${hours.map(hour).join("")}</div></section>` : "")
        + (days.length ? `<section data-k="d"><h3>${tr("Die nächsten Tage")}</h3><div class="week">${days.map(day).join("")}</div></section>` : "")
        + (hours.length || days.length ? "" : `<p class="sub">${tr("Gerade gibt es keine Vorhersage.")}</p>`));
    }
    // Wer in Home Assistant das Energie-Dashboard nutzt, bekommt dessen Zähler. Sonst wird aus den Leistungswerten gerechnet.
    async _loadEnergy(key) {
      this._enBusy = true;
      const c = this._config, from = new Date(); from.setHours(0, 0, 0, 0);
      let v = null, bad = false;
      try {
        const src = { solar: [], import: [], export: [], charge: [], discharge: [] }, put = (k, ...ids) => src[k].push(...ids.filter(Boolean));
        const prefs = await this._long({ type: "energy/get_prefs" }).catch(() => null);
        for (const x of list(prefs?.energy_sources)) {
          if (x.type === "solar") put("solar", x.stat_energy_from);
          if (x.type === "battery") { put("discharge", x.stat_energy_from); put("charge", x.stat_energy_to); }
          if (x.type === "grid") { put("import", x.stat_energy_from, ...list(x.flow_from).map((f) => f.stat_energy_from)); put("export", x.stat_energy_to, ...list(x.flow_to).map((f) => f.stat_energy_to)); }
        }
        const meter = src.solar.length + src.import.length > 0;
        if (!meter) for (const [k, name] of [["solar", "solar"], ["import", "grid_import"], ["export", "grid_export"], ["charge", "battery_charge"], ["discharge", "battery_discharge"]]) src[k] = [...list(c[name])];
        const ids = [...new Set(Object.values(src).flat())];
        if (ids.length) {
          const rows = await this._long({ type: "recorder/statistics_during_period", start_time: from.toISOString(), statistic_ids: ids, period: "5minute", types: [meter ? "change" : "mean"], units: { energy: "kWh", power: "W" } });
          // Zwölf mal fünf Minuten sind eine Stunde: mittlere Leistung in Watt durch 12.000 sind Kilowattstunden.
          const total = (id) => (rows?.[id]?.length ? rows[id].reduce((n, x) => n + (meter ? x.change || 0 : Math.max(0, x.mean || 0) / 12000), 0) : null);
          const sum = (k) => { const t = src[k].map(total).filter((x) => x != null); return t.length ? Math.max(0, t.reduce((a, b) => a + b, 0)) : null; };
          v = Object.fromEntries(Object.keys(src).map((k) => [k, sum(k)]));
          if (v.solar == null && v.import == null && v.export == null) v = null;
          else if (v.solar != null && v.import != null) v.home = Math.max(0, v.solar + v.import - (v.export || 0) + (v.discharge || 0) - (v.charge || 0));
        }
      } catch { bad = true; }
      this._energy = { key, at: Date.now() - (bad ? 24e4 : 0), v: bad && this._energy?.key === key ? this._energy.v : v };
      this._enBusy = false; this._schedule();
    }
    _kwh(v) { return `${this._num(v, v < 100 ? 1 : 0)}\u00a0kWh`; }
    _viewEnergy() {
      const v = this._energy?.v || {}, t = (k, ic, icTone, small) => (v[k] == null ? "" : this._pill({ ic, icTone, small: tr(small), big: this._kwh(v[k]), k }));
      const self = v.home > 0.05 ? Math.round(Math.min(1, Math.max(0, 1 - v.import / v.home)) * 100) : null;
      return this._sheet("energy", ["Energie heute", "pulse", "amber"], `<div class="pair" data-k="p">${t("solar", "sun", "amber", "Solar")}${t("home", "home", "blue", "Hausverbrauch ca.")}${t("import", "grid", "red", "Netzbezug")}${t("export", "grid", "green", "Einspeisung")}${t("charge", "battery", "orange", "Speicher geladen")}${t("discharge", "battery", "orange", "Speicher entladen")}${self == null ? "" : this._pill({ ic: "check", icTone: "green", small: tr("Selbst versorgt"), big: percent(self), k: "self" })}</div><p class="sub" data-k="t">${tr("Seit Mitternacht, alle fünf Minuten erneuert.")}</p>`);
    }
    _put(el, html) {
      const t = document.createElement("template"); t.innerHTML = html;
      if (el === this._root) { el.classList.toggle("edit", this._edit); if (this._edit) this._addGrips(t.content); }
      morph(el, t.content);
    }

    // --- Hintergrund
    // Liegt in einer eigenen Ebene hinter der Karte und wird nur neu gebaut, wenn sich die Einstellung ändert.
    async _background() {
      const c = this._config, mode = c.background || "default", image = typeof c.background_image === "string" ? c.background_image : c.background_image?.media_content_id;
      const own = [1, 2, 3].map((n) => this._rgb(c[`background_color_${n}`])), angle = Number(c.background_angle ?? 145) || 0;
      const num = (v, d, lo, hi) => (v == null || v === "" || isNaN(v) ? d : Math.min(hi, Math.max(lo, Number(v)))) / 100;
      const speed = num(c.background_speed, 100, 0, 300), power = num(c.background_strength, 100, 20, 200);
      const key = JSON.stringify([mode, image, own, angle, c.background_dim, speed, power, !!c.soft_look]);
      if (key === this._bgKey || !this.isConnected) return;
      this._bgKey = key;
      this._bgStop?.(); this._bgStop = null;
      const on = ["gradient", "aurora", "silk", "rays", "waves", "points", "christmas"].includes(mode) || (mode === "image" && !!image);
      this._bg.hidden = !on;
      this._bg.classList.toggle("xmas", mode === "christmas"); this._bg.classList.toggle("strong", !c.soft_look);
      this._bg.replaceChildren();
      if (!on) return;
      const base = [[27, 58, 107], [91, 45, 110], [20, 92, 88]];
      const col = own.some(Boolean) ? own.filter(Boolean) : base;
      if (col.length === 1) col.push(col[0].map((v) => Math.round(v * 0.35)));
      const css = col.map((x) => `rgb(${x.join()})`), view = document.createElement("div"), shade = document.createElement("div");
      view.className = "view"; shade.className = "shade";
      // Weiße Schrift braucht einen dunklen Grund: helle Farben werden von selbst passend abgedunkelt.
      const light = Math.max(...col.map(([r, g, b]) => 0.2126 * (r / 255) ** 2.2 + 0.7152 * (g / 255) ** 2.2 + 0.0722 * (b / 255) ** 2.2));
      const auto = mode === "image" ? 50 : ["gradient", "silk"].includes(mode) && light > 0.17 ? Math.ceil((1 - (0.17 / light) ** (1 / 2.2)) * 100) : 0;
      const dim = c.background_dim == null || c.background_dim === "" ? auto : Number(c.background_dim) || 0;
      shade.style.opacity = Math.min(90, Math.max(0, dim)) / 100;
      if (mode === "gradient") view.style.backgroundImage = `linear-gradient(${angle}deg,${css.join()})`;
      // Leuchtendes auf dunklem Grund braucht kräftige Farben: dunkle werden aufgehellt.
      const vivid = col.map((x) => { const k = Math.max(1, 235 / Math.max(1, ...x)); return x.map((v) => Math.round(v * k)); }), tint = vivid.map((x) => `rgb(${x.join()})`);
      if (mode === "points") this._bgStop = this._points(view, tint, speed);
      if (mode === "waves") this._bgStop = this._waves(view, tint, speed, power);
      if (SHADER[mode]) {
        view.style.backgroundImage = `linear-gradient(160deg,${css.join()})`; // falls das Gerät kein WebGL kann
        this._bgStop = this._shader(view, SHADER[mode], mode === "silk" ? col : vivid, speed, power, mode === "silk" ? ((angle - 145) * Math.PI) / 180 : 0);
      }
      if (mode === "christmas") { view.innerHTML = SCENE; this._bgStop = this._snow(view, speed); }
      view.append(shade);
      this._bg.append(view);
      if (mode === "image") {
        let url = image;
        if (url.startsWith("media-source://")) try { url = (await this._ws({ type: "media_source/resolve_media", media_content_id: url })).url; } catch { this._toast("Das Hintergrundbild wurde nicht gefunden."); return; }
        if (this._bgKey === key) view.style.backgroundImage = `url(${JSON.stringify(url)})`;
      }
    }
    _rgb(v) {
      if (Array.isArray(v) && v.length === 3) return v.map((x) => Math.min(255, Math.max(0, Math.round(Number(x)) || 0)));
      const m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(v ?? "").trim());
      return m && m.slice(1).map((x) => parseInt(x, 16));
    }
    // Takt für bewegte Hintergründe. Höchstens 30 Bilder je Sekunde, Pause beim Wischen; steht das
    // Dashboard im Hintergrund, hält der Browser die Bewegung an. Gibt die Funktion zum Abbauen zurück.
    _animate(cv, speed, resize, paint) {
      const still = !speed || this._eco > 1 || matchMedia("(prefers-reduced-motion:reduce)").matches;
      let ready = false, raf = 0, last = 0;
      const size = new ResizeObserver(() => { const r = cv.getBoundingClientRect(); if (r.width && r.height) { resize(r.width, r.height); ready = true; paint(0); } });
      size.observe(cv);
      if (!still) this._probe = { from: performance.now() + 4000, until: performance.now() + 60000, live: true, time: 0, n: 0 };
      const tick = (t) => {
        if (this._eco > 1) return; // Sparmodus: das letzte Bild bleibt stehen
        raf = requestAnimationFrame(tick);
        this._measure(t);
        if (this._drag || this._calm || t - last < (this._eco ? 48 : 32)) return; const step = Math.min(3, (t - last) / 33); last = t; if (ready) paint(step * speed);
      };
      if (!still) raf = requestAnimationFrame(tick);
      return () => { cancelAnimationFrame(raf); size.disconnect(); this._probe = null; };
    }

    // --- Sparmodus
    // Gilt je Gerät. Stufe 1: ohne Weichzeichner und mit weniger Bildern. Stufe 2: Hintergrund steht still.
    _loadFx() { try { return { mode: "auto", ...JSON.parse(localStorage.getItem("raum-dashboard:effekte")) }; } catch { return { mode: "auto" }; } }
    _applyFx(change) {
      if (change) { Object.assign(this._fx, change); try { localStorage.setItem("raum-dashboard:effekte", JSON.stringify(this._fx)); } catch { /* Speicher gesperrt */ } }
      const { mode, level = 0, until = 0 } = this._fx, was = this._eco;
      this._eco = mode === "eco" ? 2 : mode === "auto" && until > Date.now() ? level : 0;
      this._bg.classList.toggle("eco", this._eco > 0);
      if (was > 1 && this._eco < 2) { this._bgKey = null; this._schedule(); } // Bewegung neu starten
    }
    // Zählt in den ersten Sekunden die Bilder. Zweimal hintereinander zu wenige: eine Stufe sparsamer.
    // Das gilt eine Woche, danach wird neu gemessen, falls nur gerade viel los war.
    _measure(t) {
      const p = this._probe;
      if (!p || this._fx.mode !== "auto" || t < p.from || (p.live && t > p.until)) return;
      const gap = t - p.last; p.last = t;
      if (!(gap < 400) || this._calm || this._drag || document.hidden) { p.time = p.n = 0; return; }
      p.time += gap; p.n++;
      if (p.time < 2500) return;
      const slow = (p.n * 1000) / p.time < (this._eco ? 28 : 40);
      p.time = p.n = 0; p.bad = slow ? (p.bad || 0) + 1 : 0;
      if (p.bad < 2) return;
      p.bad = 0; p.from = t + 1500;
      this._applyFx({ level: Math.min(2, this._eco + 1), until: Date.now() + 7 * 864e5 });
    }
    // Ohne bewegten Hintergrund bremst nur der Weichzeichner, und zwar beim Wischen: dann wird dort gemessen.
    _scrollProbe() {
      if (this._eco || this._fx.mode !== "auto" || this._probe?.live) return;
      const p = (this._probe ??= { from: 0, time: 0, n: 0 });
      p.seen = performance.now();
      if (p.run) return;
      p.run = true; p.last = NaN;
      const tick = (t) => {
        if (this._probe !== p || this._eco || t - p.seen > 200) { p.run = false; return; }
        const { time, n } = p, first = !(p.last > 0);
        this._measure(t);
        if (first) { p.time = time; p.n = n; }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
    _canvas(view, speed, seed, draw) {
      const cv = document.createElement("canvas"), g = cv.getContext("2d"), items = [], mouse = { x: -1e4, y: -1e4 };
      view.append(cv);
      let w = 0, h = 0;
      const stop = this._animate(cv, speed, (W, H) => {
        const q = Math.min(1.5, devicePixelRatio || 1);
        w = W; h = H; cv.width = Math.round(w * q); cv.height = Math.round(h * q); g.setTransform(q, 0, 0, q, 0, 0);
        seed(items, w, h);
      }, (step) => { g.clearRect(0, 0, w, h); draw(g, items, w, h, step, mouse); });
      const move = (e) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; }, leave = () => { mouse.x = mouse.y = -1e4; };
      const on = [["pointermove", move], ["pointerdown", move], ["pointerleave", leave], ["pointerup", leave], ["pointercancel", leave]];
      for (const [n, f] of on) this.addEventListener(n, f);
      return () => { stop(); for (const [n, f] of on) this.removeEventListener(n, f); };
    }
    // Rechnet klein und zieht groß: die Motive sind weich, das spart auf Handy und Tablet viel Leistung.
    _shader(view, scene, col, speed, power, angle) {
      const cv = document.createElement("canvas"), gl = cv.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
      if (!gl) return null;
      const prog = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"], [gl.FRAGMENT_SHADER, GLSL + scene]]) { const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh); }
      gl.bindAttribLocation(prog, 0, "p"); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn("Raum-Dashboard: Hintergrund nicht möglich", gl.getAttachedShaders(prog).map((x) => gl.getShaderInfoLog(x)).join(" ")); return null; }
      view.append(cv);
      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      const at = (n) => gl.getUniformLocation(prog, n), time = at("t");
      ["a", "b", "c"].forEach((n, i) => gl.uniform3fv(at(n), (col[i] || col[i % col.length]).map((v) => v / 255)));
      gl.uniform1f(at("k"), power); gl.uniform1f(at("g"), angle);
      // Die Zeit läuft eine Stunde vor und dann zurück: so bleibt die Bewegung auch nach Wochen am Wandtablet weich.
      let t = 40;
      const stop = this._animate(cv, speed, (w, h) => {
        const q = Math.min(0.6, 720 / Math.max(w, h));
        cv.width = Math.max(1, Math.round(w * q)); cv.height = Math.max(1, Math.round(h * q));
        gl.viewport(0, 0, cv.width, cv.height); gl.uniform2f(at("r"), cv.width, cv.height);
      }, (step) => { t = (t + step / 30) % 7200; gl.uniform1f(time, t < 3600 ? t : 7200 - t); gl.drawArrays(gl.TRIANGLES, 0, 3); });
      const lost = (e) => { e.preventDefault(); stop(); }, back = () => { this._bgKey = null; this._schedule(); };
      cv.addEventListener("webglcontextlost", lost); cv.addEventListener("webglcontextrestored", back);
      return () => { stop(); cv.removeEventListener("webglcontextlost", lost); cv.removeEventListener("webglcontextrestored", back); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
    }
    // Schiebt ein Teilchen von Maus oder Finger weg.
    _dodge(p, mouse, reach, step) {
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < reach && d > 0) { p.x += (dx / d) * (reach - d) * 0.05 * step; p.y += (dy / d) * (reach - d) * 0.05 * step; }
    }
    // Punkte, die ziehen, sich verbinden und ausweichen.
    _points(view, css, speed) {
      const v = () => (Math.random() - 0.5) * 0.7;
      return this._canvas(view, speed, (dots, w, h) => {
        const n = Math.round(Math.min(80, Math.max(24, (w * h) / 14000)));
        while (dots.length < n) dots.push({ x: Math.random() * w, y: Math.random() * h, vx: v(), vy: v(), r: 1.5 + Math.random() * 2, c: css[dots.length % css.length] });
        dots.length = n;
      }, (g, dots, w, h, step, mouse) => {
        for (const p of dots) { this._dodge(p, mouse, 130, step); p.x = (p.x + p.vx * step + w) % w; p.y = (p.y + p.vy * step + h) % h; }
        g.lineWidth = 1;
        for (let i = 0; i < dots.length; i++) {
          const p = dots[i];
          g.strokeStyle = g.fillStyle = p.c;
          for (let j = i + 1; j < dots.length; j++) {
            const d = Math.hypot(p.x - dots[j].x, p.y - dots[j].y);
            if (d < 130) { g.globalAlpha = (1 - d / 130) * 0.6; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(dots[j].x, dots[j].y); g.stroke(); }
          }
          g.globalAlpha = 1; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill();
        }
      });
    }
    // Linien, die wie Wasser schwingen und Maus oder Finger ausweichen.
    _waves(view, css, speed, power) {
      let t = 0, paint = null;
      return this._canvas(view, speed, (lines, w, h) => {
        lines.length = Math.round(Math.min(34, Math.max(16, h / 28)));
        paint = null;
      }, (g, lines, w, h, step, mouse) => {
        t += step / 30;
        if (!paint) { paint = g.createLinearGradient(0, 0, w, 0); css.forEach((x, i) => paint.addColorStop(i / Math.max(1, css.length - 1), x)); }
        g.strokeStyle = paint; g.lineWidth = 1.3;
        const n = lines.length, dx = Math.max(12, w / 90);
        for (let i = 0; i < n; i++) {
          const f = i / (n - 1), base = h * (0.06 + 0.88 * f);
          g.globalAlpha = Math.min(1, (0.24 + 0.46 * (0.5 + 0.5 * Math.sin(f * 9 + t * 0.5))) * power);
          g.beginPath();
          for (let x = -dx; x <= w + dx; x += dx) {
            const u = x / 260;
            let y = base + h * 0.05 * (Math.sin(u * 1.1 + t * 0.45 + f * 4) + 0.6 * Math.sin(u * 2.3 - t * 0.6 + f * 7) + 0.35 * Math.sin(u * 0.6 + t * 0.25 - f * 3));
            const d = Math.hypot(x - mouse.x, y - mouse.y);
            if (d < 150) y += Math.sign(y - mouse.y || 1) * (1 - d / 150) ** 2 * 46;
            g.lineTo(x, y);
          }
          g.stroke();
        }
        g.globalAlpha = 1;
      });
    }
    _snow(view, speed) {
      return this._canvas(view, speed, (flakes, w, h) => {
        const n = Math.round(Math.min(150, Math.max(40, (w * h) / 8000)));
        while (flakes.length < n) { const r = 1 + Math.random() * 2.6; flakes.push({ x: Math.random() * w, y: Math.random() * h, r, v: 0.4 + r * 0.45, a: Math.random() * 7 }); }
        flakes.length = n;
      }, (g, flakes, w, h, step, mouse) => {
        g.fillStyle = "#fff";
        for (const p of flakes) {
          this._dodge(p, mouse, 90, step);
          p.a += 0.02 * step; p.x = (p.x + Math.sin(p.a) * 0.5 * step + w) % w; p.y += p.v * step;
          if (p.y > h + 4) { p.y = -4; p.x = Math.random() * w; }
          g.globalAlpha = 0.35 + p.r * 0.15; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill();
        }
      });
    }

    // --- Anordnen
    // Gespeichert wird je Liste die Reihenfolge der Schlüssel. Was dort fehlt
    // (neue Geräte), kommt ans Ende. Gilt für alle Benutzer dieses Home Assistant.
    _sorted(key, items, id = (x) => x) {
      items = items.filter((x) => this._shown(key, id(x), Array.isArray(x) ? x[2] : null));
      const o = this._layout[key];
      if (!o) return items;
      const at = (x) => { const i = o.indexOf(id(x)); return i < 0 ? o.length : i; };
      return [...items].sort((a, b) => at(a) - at(b));
    }
    _arrange(key, parts) { return this._sorted(key, parts, ([k]) => k).map(([, html]) => html).join(""); }
    // Begrüßt, wer gerade in Home Assistant angemeldet ist.
    _hello() { const name = this._hass.user?.name; return name && !this._config.hide_greeting ? `<p class="hi">${esc(tr("Hallo {0}", name))}</p>` : ""; }
    _mayEdit() { return this._shared === false || (this._shared && !!this._hass.user?.is_admin); }
    // Dashboard-Gerät: Auf diesem Gerät dürfen Klingel und Hinweise von selbst aufgehen.
    _bellButton() {
      const on = this._bellOn();
      return `<button class="act" data-k="bell" data-a="bell" title="${tr("Gilt nur für dieses Gerät")}">${tr("Dashboard-Gerät")}: ${tr(on ? "An" : "Aus")}</button>${on ? `${this._bells?.length ? `<button class="act" data-k="belltest" data-a="belltest">${tr("Klingel testen")}</button>` : ""}<button class="act" data-k="tiptest" data-a="tiptest">${tr("Pop-up testen")}</button>${(this._config.sound_warn || "off") !== "off" ? `<button class="act" data-k="warntest" data-a="warntest">${tr("Warnton testen")}</button>` : ""}` : ""}`;
    }
    _bellNote() { return `<p class="sub note2" data-k="note">${tr(this._bellOn() ? "Dashboard-Gerät an: Klingel und Hinweise öffnen sich hier von selbst als Pop-up." : "Dashboard-Gerät aus: Hier erscheinen keine Pop-ups für Klingel und Hinweise. Gedacht zum Beispiel für ein Tablet an der Wand.")}${this._idleAfter() ? ` ${tr("Nach {0} min ohne Berührung erscheint eine Uhr mit Wetter.", this._idleAfter())}` : ""}</p>`; }
    _fxButton() { const st = this._start(); return this._bellButton() + (this._config.view === "house" ? `<button class="act" data-k="start" data-a="startopen" title="${tr("Gilt nur für dieses Gerät")}">${tr("Start")}: ${st.mode === "room" ? esc(this._index.rooms.get(st.room)?.name || tr("Hausansicht")) : tr(st.mode === "last" ? "Letzter Ort" : "Hausansicht")}</button>` : "") + `<button class="act" data-k="effects" data-a="effects" title="${tr("Gilt nur für dieses Gerät")}">${tr("Effekte")}: ${tr({ eco: "Sparsam", full: "Voll" }[this._fx.mode] || (this._eco ? "Automatisch (sparsam)" : "Automatisch"))}</button>`; }
    _tools(quick, any) {
      if (this._edit) { const armed = this._armed === "reset"; return `<div class="acts" data-k="tools">${this._fxButton()}<button class="act ${armed ? "orange" : ""}" data-k="reset" data-a="reset">${tr(armed ? "Nochmal tippen" : "Zurücksetzen")}</button><button class="act blue" data-k="done" data-a="done">${tr("Fertig")}</button>${this._bellNote()}</div>`; }
      if (this._fxOpen) return `<div class="acts" data-k="tools">${this._fxButton()}<button class="act blue" data-k="done" data-a="done">${tr("Fertig")}</button>${this._bellNote()}</div>`;
      // Wer nicht anordnen darf, kann wenigstens die Effekte für sein Gerät einstellen.
      if (!this._mayEdit()) return `<button class="round" data-k="fx" data-a="fx" aria-label="${tr("Einstellungen für dieses Gerät")}" title="${tr("Einstellungen für dieses Gerät")}">${icon("tune")}</button>` + quick();
      return (any ? `<button class="round" data-k="edit" data-a="edit" aria-label="${tr("Anordnen")}" title="${tr("Anordnen")}">${icon("move")}</button>` : "") + quick();
    }
    _cachedLayout() { try { return JSON.parse(localStorage.getItem("raum-dashboard:anordnung")) || {}; } catch { return {}; } }
    _useLayout(v) { this._layout = v || {}; this._index = null; if (!this._drag) this._plan = null; try { localStorage.setItem("raum-dashboard:anordnung", JSON.stringify(this._layout)); } catch { /* Speicher gesperrt */ } }
    async _loadLayout() {
      this._asked = Date.now();
      const get = async (type) => (await this._ws({ type, key: "raum-dashboard-anordnung" }))?.value;
      try { this._useLayout(await get("frontend/get_system_data")); this._shared = true; }
      catch (e) {
        if (e?.code !== "unknown_command") return; // nur nicht erreichbar: zuletzt bekannte Anordnung behalten
        // Älteres Home Assistant: nur je Benutzer speicherbar
        try { this._useLayout(await get("frontend/get_user_data")); this._shared = false; } catch { return; }
      }
      this._schedule();
    }
    async _saveLayout(next, sorry = "Die Anordnung konnte nicht gespeichert werden.") {
      const old = this._layout;
      this._useLayout(next); this._render();
      // Nacheinander senden, damit nie ein älterer Stand zuletzt ankommt.
      this._saving = (this._saving || Promise.resolve()).then(() => this._ws({ type: `frontend/set_${this._shared ? "system" : "user"}_data`, key: "raum-dashboard-anordnung", value: next })).catch(() => {
        if (this._layout === next) { this._useLayout(old); this._render(); }
        this._toast(tr(sorry));
      });
    }
    _resetLayout() {
      const r = this._config.view === "house" ? this._room : this._config.area;
      const mine = r ? (k) => k === `room:${r}` || k.startsWith(`items:${r}:`) || k.startsWith(`cols:${r}:`) || (k === "fitness" && this._fitness("room", r)) : (k) => !/^(room|items|cols):/.test(k);
      this._saveLayout(Object.fromEntries(Object.entries(this._layout).filter(([k]) => k === "colors" || !mine(k))));
    }
    _addGrips(root) {
      for (const l of root.querySelectorAll("[data-list]")) for (const el of l.children) {
        if (!el.dataset.k) continue;
        el.dataset.sort = "";
        const g = document.createElement("span");
        const name = el.querySelector(":scope>h2,:scope>h3,.n,.x>span")?.textContent || el.getAttribute("aria-label") || "";
        g.className = "grip"; g.tabIndex = 0; g.innerHTML = icon("grip");
        g.setAttribute("role", "button"); g.setAttribute("aria-label", tr("{0} verschieben, mit Pfeiltasten", name));
        el.append(g);
        if (this._inRoom || this._config.view !== "house") continue;
        const m = this._showMode(l.dataset.list, el.dataset.k);
        if (m) el.classList.add("faint");
        if (m || el.matches(".flow>section,.mini")) { const y = document.createElement("span"); y.className = "eye"; y.innerHTML = icon(m === "never" ? "eyeoff" : "eye", m === "key" ? "blue" : ""); el.append(y); }
      }
    }
    // Alles bleibt in seiner Liste, ein Raum also in seinem Stockwerk.
    _commit(l) {
      const key = l.dataset.list;
      this._saveLayout({ ...this._layout, [key]: mergeOrder(this._layout[key] || [], [...l.children].map((c) => c.dataset.k).filter(Boolean)) });
    }
    _nudge(el, dir, key0) {
      if (this._inCols(el)) {
        const p = this._plan, k = el.dataset.k, c = p.cols.findIndex((x) => x.includes(k)), i = p.cols[c].indexOf(k), side = key0 === "ArrowLeft" || key0 === "ArrowRight";
        const to = side ? c + dir : c, at = side ? Math.min(i, p.cols[to]?.length ?? 0) : i + dir;
        if (!p.cols[to] || at < 0 || (!side && at >= p.cols[c].length)) return;
        this._toCol(k, to, at); this._saveCols();
        [...this._root.querySelectorAll(".cols>.box")].find((b) => b.dataset.k === k)?.querySelector(":scope>.grip")?.focus();
        return;
      }
      const from = el.parentElement, sib = dir < 0 ? el.previousElementSibling : el.nextElementSibling, key = el.dataset.k, listKey = from.dataset.list;
      if (!sib?.dataset.k) return;
      sib[dir < 0 ? "before" : "after"](el);
      this._commit(from);
      const l = [...this._root.querySelectorAll("[data-list]")].find((x) => x.dataset.list === listKey);
      [...(l?.children || [])].find((c) => c.dataset.k === key)?.querySelector(":scope>.grip")?.focus();
    }
    _inCols(el) { return el.classList.contains("box") && el.parentElement.classList.contains("even") && this._plan?.n > 1; }
    _startMove(e) {
      // Mit der Maus geht es überall auf der Kachel, mit dem Finger nur am Griff: sonst ließe sich nicht scrollen.
      const el = (e.pointerType === "mouse" || e.target.closest(".grip")) && e.target.closest("[data-sort]");
      if (!el || e.button || this._drag) return;
      e.preventDefault();
      const from = el.parentElement, next = el.nextSibling, box = el.getBoundingClientRect(), dx = e.clientX - box.left, dy = e.clientY - box.top;
      let x = e.clientX, y = e.clientY, ghost = null, gx = 0, gy = 0, raf = 0;
      const inside = (r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
      const plan = this._inCols(el) ? this._plan : null, was = plan?.cols;
      const place = () => {
        if (plan) {
          const f = from.getBoundingClientRect(), c = Math.max(0, Math.min(plan.n - 1, Math.floor(((x - f.left) / f.width) * plan.n))), rest = plan.cols[c].filter((k) => k !== el.dataset.k);
          const mid = (k) => { const r = [...from.children].find((b) => b.dataset.k === k)?.getBoundingClientRect(); return r ? r.top + r.height / 2 : Infinity; };
          return this._toCol(el.dataset.k, c, rest.filter((k) => mid(k) < y).length);
        }
        const t = [...from.children].find((c) => c !== el && c.dataset.k && inside(c.getBoundingClientRect()));
        if (!t) return;
        const r = t.getBoundingClientRect(), before = r.width > from.getBoundingClientRect().width * 0.7 ? y < r.top + r.height / 2 : x < r.left + r.width / 2;
        if (before ? t.previousElementSibling !== el : t.nextElementSibling !== el) t[before ? "before" : "after"](el);
      };
      const tick = () => {
        const v = y < 90 ? y - 90 : y > innerHeight - 70 ? y - innerHeight + 70 : 0;
        if (v) window.scrollBy(0, Math.max(-16, Math.min(16, v / 4)));
        ghost.style.transform = `translate(${x - dx - gx}px,${y - dy - gy}px)`;
        place();
        raf = requestAnimationFrame(tick);
      };
      const move = (m) => {
        if (m.pointerId !== e.pointerId) return;
        x = m.clientX; y = m.clientY;
        if (ghost || Math.hypot(x - e.clientX, y - e.clientY) < 5) return;
        this._drag = true;
        ghost = document.createElement("div"); ghost.className = "ghost edit";
        ghost.style.cssText = `width:${box.width}px;height:${box.height}px`;
        ghost.append(el.cloneNode(true)); this.shadowRoot.append(ghost);
        const g = ghost.getBoundingClientRect(); gx = g.left; gy = g.top;
        el.classList.add("lift"); tick();
      };
      const end = (ok) => {
        this._stopMove = null; cancelAnimationFrame(raf);
        window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", stop);
        if (!ghost) return;
        ghost.remove(); el.classList.remove("lift"); this._drag = false; this._movedAt = Date.now();
        if (plan) { if (ok && plan.cols.some((c, i) => String(c) !== String(was[i]))) this._saveCols(); else { plan.cols = was; this._even(true); this._schedule(); } return; }
        if (!ok) { from.insertBefore(el, next); this._schedule(); return; }
        if (el.nextSibling === next) this._schedule(); else this._commit(from);
      };
      const up = (m) => { if (m.pointerId === e.pointerId) end(true); }, stop = (m) => { if (m.pointerId === e.pointerId) end(false); };
      this._stopMove = () => end(false);
      window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", stop);
    }

    // --- Letzte Helligkeit dimmbarer Lampen
    // Viele Lampen melden beim Ausschalten kurz abfallende Werte. Es zählt deshalb
    // nur eine Helligkeit, die mindestens 3 Sekunden stand oder hier eingestellt wurde.
    _trackLevel(id, prev, next) {
      if (!prev || !next) return;
      const m = this._levels.get(id) || {}, was = prev.state === "on" && prev.attributes.brightness, is = next.state === "on" && next.attributes.brightness;
      if (was && was !== is && Date.parse(next.last_updated) - (m.since ?? Date.parse(prev.last_updated)) >= 3000) m.level = was;
      if (is && was !== is) m.since = Date.parse(next.last_updated);
      if (prev.state === "on" && next.state === "off") { this._pending.delete(id); m.off = next.last_changed; if (m.level) this._store(id, m.level); }
      this._levels.set(id, m);
    }
    _store(id, level) { try { localStorage.setItem(`raum-dashboard:${id}`, String(level)); } catch { /* Speicher gesperrt */ } }
    _ws(msg) { return Promise.race([this._hass.callWS(msg), new Promise((_, no) => setTimeout(() => no(new Error("Zeit abgelaufen")), 1500))]); }
    _history(ids, from, to) { return this._ws({ type: "history/history_during_period", start_time: new Date(from).toISOString(), end_time: new Date(to).toISOString(), entity_ids: ids, minimal_response: false, no_attributes: false, significant_changes_only: false }); }
    _settled(rows = [], off) { return rows.filter((x, i) => x.s === "on" && x.a?.brightness && x.lu < off / 1000 && (rows[i + 1]?.lu ?? off / 1000) - x.lu >= 3).pop()?.a.brightness; }
    async _lastLevel(id) {
      const s = this._s(id), m = this._levels.get(id);
      if (m?.level && m.off === s.last_changed) return m.level;
      // Woanders ausgeschaltet (Wandtaster, anderes Handy): im Verlauf nachsehen.
      try {
        const off = Date.parse(s.last_changed), level = this._settled((await this._history([id], off - 60000, off + 1000))[id], off);
        if (level) return level;
      } catch { /* kein Verlauf: gespeicherten Wert nehmen */ }
      try { return Number(localStorage.getItem(`raum-dashboard:${id}`)) || null; } catch { return null; }
    }
    // --- Lichter aus und genauso wieder an
    // Gemerkt wird beim HA-Benutzer, damit es auf Handy und Tablet dasselbe ist.
    async _loadSnaps() {
      let v;
      try { v = (await this._ws({ type: "frontend/get_user_data", key: "raum-dashboard" }))?.value; } catch { /* siehe unten */ }
      if (!v) try { v = JSON.parse(localStorage.getItem("raum-dashboard:lichter")); } catch { /* Speicher gesperrt */ }
      for (const [k, snap] of Object.entries(v || {})) if (!(this._snaps[k]?.t > snap.t)) this._snaps[k] = snap;
    }
    async _saveSnaps() {
      await this._loadSnaps();
      try { localStorage.setItem("raum-dashboard:lichter", JSON.stringify(this._snaps)); } catch { /* Speicher gesperrt */ }
      try { await this._ws({ type: "frontend/set_user_data", key: "raum-dashboard", value: this._snaps }); } catch { /* bleibt auf diesem Gerät */ }
    }
    _lightsOff(key, rooms) {
      const t = Date.now(), all = {};
      for (const r of rooms) {
        const l = {};
        for (const id of r.lights) if (this._on(id)) { const p = this._pending.get(id); l[id] = p ? Math.round(p * 2.55) : this._s(id).attributes.brightness || 0; }
        if (Object.keys(l).length) { this._snaps[r.id] = { t, l }; Object.assign(all, l); }
      }
      const ids = Object.keys(all);
      if (!ids.length) return;
      if (key === "*") this._snaps["*"] = { t, l: all };
      for (const id of ids) { clearTimeout(this._timers?.get(id)); this._pending.delete(id); this._runs.set(id, {}); }
      this._expect(ids, false); this._render();
      this._call("light", "turn_off", { entity_id: ids });
      this._saveSnaps();
    }
    async _lightsOn(key, rooms) {
      if (this._turningOn.has(key)) return;
      this._turningOn.add(key);
      try {
        await this._loadSnaps();
        const off = rooms.flatMap((r) => r.lights).filter((id) => this._s(id) && (this._want.get(id)?.on === false || (this._s(id).state === "off" && !this._want.has(id))));
        const snap = this._snaps[key];
        // Im Raum zählt das letzte Ausschalten, auch einzeln oder am Wandtaster.
        // Im Haus zählt der letzte Druck auf „Alle Lichter aus“.
        const newer = key !== "*" && off.some((id) => Date.parse(this._s(id).last_changed) > (snap?.t || 0) + 15000);
        let l = snap && !newer ? snap.l : await this._lastGroup(off);
        if (!Object.keys(l).length && snap) l = snap.l;
        const byLevel = new Map();
        for (const id of off) if (id in l) byLevel.set(l[id], [...(byLevel.get(l[id]) || []), id]);
        if (!byLevel.size) return this._toast(tr("Noch kein letzter Lichtzustand bekannt."));
        for (const [level, ids] of byLevel) this._expect(ids, true, level);
        this._render();
        for (const [level, ids] of byLevel) this._call("light", "turn_on", { entity_id: ids, ...(level && { brightness: level }) });
      } finally { this._turningOn.delete(key); }
    }
    // Die Lichter, die zuletzt gemeinsam (innerhalb einer Minute) ausgingen.
    async _lastGroup(ids) {
      const at = (id) => Date.parse(this._s(id).last_changed), latest = Math.max(...ids.map(at)), group = ids.filter((id) => latest - at(id) <= 60000), l = {};
      let rows = {};
      try { rows = await this._history(group, latest - 120000, latest + 1000); } catch { /* kein Verlauf */ }
      for (const id of group) {
        const m = this._levels.get(id);
        if (m?.off === this._s(id).last_changed) l[id] = m.level || 0;
        else if (rows[id]?.some((x) => x.s === "on")) l[id] = this._settled(rows[id], at(id)) || 0;
      }
      return l;
    }
    _toast(message) { this.dispatchEvent(new CustomEvent("hass-notification", { bubbles: true, composed: true, detail: { message } })); }
    // Einmal tippen: aus, oder an wie zuletzt. Zweimal tippen: volle Helligkeit.
    // Die Anzeige reagiert sofort. Nur das Ausschalten wartet kurz auf ein zweites Tippen, damit die Lampe nicht flackert.
    async _toggleLight(id) {
      const s = this._s(id), on = this._on(id), run = {}, now = Date.now();
      const dimmable = (s.attributes.supported_color_modes || []).some((m) => m !== "onoff");
      this._runs.set(id, run);
      if (!dimmable) { this._expect([id], !on); this._render(); return this._call("light", on ? "turn_off" : "turn_on", { entity_id: id }); }
      if (this._tap?.id === id && now - this._tap.t < DOUBLE) { this._tap = null; return this._dim(id, 100); }
      this._tap = { id, t: now };
      if (on) {
        const p = this._pending.get(id);
        this._before.set(id, p ? Math.round(p * 2.55) : s.attributes.brightness);
        this._expect([id], false);
        return this._hold(id, 0, DOUBLE, () => this._call("light", "turn_off", { entity_id: id }));
      }
      clearTimeout(this._timers?.get(id)); this._pending.delete(id);
      this._expect([id], true); this._render();
      // Das Ausschalten ist noch nicht angekommen: die Helligkeit von eben gilt weiter.
      const level = s.state === "on" ? this._before.get(id) || s.attributes.brightness : await this._lastLevel(id);
      if (this._runs.get(id) !== run) return;
      if (!level) return this._call("light", "turn_on", { entity_id: id });
      this._hold(id, Math.max(1, Math.round(level / 2.55)), 0, () => this._call("light", "turn_on", { entity_id: id, brightness: level }));
    }

    // --- Womit das Dashboard auf diesem Gerät startet
    // Ohne eigene Auswahl: Dashboard-Geräte mit der Hausansicht, alle anderen mit dem letzten Ort.
    _start() { let v = {}; try { v = JSON.parse(localStorage.getItem(START)) || {}; } catch { /* leer oder gesperrt */ } return { mode: this._bellOn() ? "house" : "last", ...v, keep: KEEP[v.keep] ? v.keep : "day" }; }
    _setStart(change) { try { localStorage.setItem(START, JSON.stringify({ ...this._start(), ...change })); } catch { /* Speicher gesperrt */ } this._render(); }
    _goStart() {
      if (this._room || this.preview || this.editMode) return;
      const st = this._start(); let to = st.mode === "room" ? st.room : null;
      if (st.mode === "last") try { const p = JSON.parse(localStorage.getItem(PLACE)); if (p && Date.now() - p.t < KEEP[st.keep]) to = p.room; } catch { /* leer oder gesperrt */ }
      if (to && this._index.rooms.has(to)) this._goRoom(to);
    }
    // Merkt sich den Raum, solange er zu sehen ist. Der Zeitpunkt zählt für „eine Stunde“ und „einen Tag“.
    _keepPlace(now) {
      if (this._config?.view !== "house" || !this._begun || !this.isConnected || this.preview || this.editMode || !this.getClientRects().length) return;
      const room = this._room || "", p = this._place;
      if (!now && p?.room === room && Date.now() - p.t < 60000) return;
      this._place = { room, t: Date.now() };
      try { localStorage.setItem(PLACE, JSON.stringify(this._place)); } catch { /* Speicher gesperrt */ }
    }
    _goRoom(v) {
      this._room = v;
      try { history.pushState(null, "", `#raum-${encodeURIComponent(v)}`); this._pushed = true; } catch { this._pushed = false; }
    }
    _pick(sel, act, x, title, sub) { return `<button class="todo ${sel ? "sel" : ""}" data-k="${esc(x)}" data-a="${act}" data-x="${esc(x)}" aria-pressed="${!!sel}"><i>${icon("check")}</i><span><b>${esc(title)}</b>${sub ? `<span>${esc(sub)}</span>` : ""}</span></button>`; }
    _viewStart() {
      const st = this._start(), rooms = this._index.groups.flatMap((g) => g.rooms).filter((r) => r.id);
      const row = (x, title, sub) => this._pick(st.mode === x, "start", x, tr(title), sub && tr(sub));
      return this._sheet("start", ["Start auf diesem Gerät", "home", "blue"], `<p class="sub">${tr("Was beim Öffnen zuerst erscheint. Gilt nur für dieses Gerät.")}</p>
        <div class="picks" data-k="mode">${row("last", "Letzter Ort", "Der Raum, in dem du zuletzt warst")}${row("house", "Hausansicht")}${rooms.length ? row("room", "Fester Raum") : ""}</div>
        ${st.mode === "last" ? `<section data-k="keep"><h3>${tr("Letzten Ort merken")}</h3><div class="acts">${[["hour", "Eine Stunde"], ["day", "Einen Tag"], ["always", "Immer"]].map(([x, n]) => `<button class="act ${st.keep === x ? "blue" : ""}" data-k="${x}" data-a="startkeep" data-x="${x}" aria-pressed="${st.keep === x}">${tr(n)}</button>`).join("")}</div></section>` : ""}
        ${st.mode === "room" ? `<section data-k="rooms"><h3>${tr("Welcher Raum?")}</h3><div class="acts">${rooms.map((r) => `<button class="act ${st.room === r.id ? "blue" : ""}" data-k="${esc(r.id)}" data-a="startroom" data-x="${esc(r.id)}" aria-pressed="${st.room === r.id}">${esc(r.name)}</button>`).join("")}</div></section>` : ""}`);
    }

    // --- Was in der Hausansicht wann zu sehen ist
    // Gespeichert neben der Anordnung unter „show“: „never“ (nie) oder „key“ (nur wenn wichtig). Ohne Eintrag: immer.
    // imp: [trifft gerade zu?, Beschreibung]. Bereiche ohne sinnvolle Bedingung haben keine.
    _showMode(key, k) { return this._layout.show?.[`${key}/${k}`]; }
    _shown(key, k, imp) {
      if (this._inRoom || /^(room|items):/.test(key)) return true;
      if (imp) this._imps.set(`${key}/${k}`, imp[1]);
      const m = this._showMode(key, k);
      return !m || this._edit || !!this._must?.has(`${key}/${k}`) || (m === "key" && (!imp || !!imp[0]));
    }
    _openShow(el) {
      const l = el.parentElement.dataset.list, name = el.querySelector(":scope>h3,.n") || el.querySelector(l === "cats" ? ".x>b" : ".x>span,.x b") || el.querySelector("b");
      this._popup = { kind: "show", room: `${l}/${el.dataset.k}`, title: el.getAttribute("aria-label") || name?.textContent || tr("Bereich") };
      this._dlg.replaceChildren(); this._render(); this._dlg.scrollTop = 0;
    }
    _viewShow() {
      const { room: key, title } = this._popup, m = this._layout.show?.[key] || "always", imp = this._imps.get(key);
      return `<div class="sheet" data-k="show"><div class="bar">${icon("eye", "blue")}<h2>${esc(title)}</h2><button class="round" data-a="close" aria-label="${tr("Schließen")}">${icon("close")}</button></div><p class="sub">${tr("Wann soll das in der Hausansicht zu sehen sein? Gilt für alle.")}</p>
        <div class="picks" data-k="p">${this._pick(m === "always", "show", "always", tr("Immer zeigen"))}${imp ? this._pick(m === "key", "show", "key", tr("Nur wenn es wichtig ist"), tr(imp)) : ""}${this._pick(m === "never", "show", "never", tr("Nie zeigen"))}</div>
        <p class="sub">${tr("Beim Anordnen bleibt alles blass sichtbar, damit du es wiederfindest. Warnungen erscheinen trotzdem.")}</p></div>`;
    }
    _setShow(x) {
      const key = this._popup.room, { [key]: _, ...show } = this._layout.show || {}, { show: _old, ...rest } = this._layout;
      if (x !== "always") show[key] = x;
      this._closePopup();
      this._saveLayout(Object.keys(show).length ? { ...rest, show } : rest, "Die Einstellung konnte nicht gespeichert werden.");
    }

    // --- Fenster nach unten wegwischen
    // Nur mit dem Finger und nur, wenn der Inhalt ganz oben steht oder die Titelzeile angefasst wird.
    // Farbkreis, Regler und Eingabefelder behalten ihre eigene Bedienung.
    _swipeStart(e) {
      this._swipeEnd?.();
      if (e.touches.length !== 1 || this._config.no_swipe_close || !this._popup) return;
      const t = e.touches[0], d = this._dlg, at = e.target;
      if (at.closest?.(".wheel,input,select,textarea") || (d.scrollTop > 0 && !at.closest?.(".bar"))) return;
      const x0 = t.clientX, y0 = t.clientY; let on = false, dy = 0, last = y0, when = e.timeStamp, speed = 0;
      const stop = () => { d.removeEventListener("touchmove", move); d.removeEventListener("touchend", end); d.removeEventListener("touchcancel", cancel); this._swipeEnd = null; };
      const home = () => { this._swiping = false; d.style.transition = "transform .18s"; d.style.transform = ""; setTimeout(() => { if (!this._swiping) d.style.transition = ""; }, 200); };
      const cancel = () => { stop(); if (on) home(); };
      const move = (m) => {
        if (m.touches.length !== 1) return cancel();
        const p = m.touches[0], dx = p.clientX - x0; dy = p.clientY - y0;
        if (!on) {
          if (this._drag || Math.abs(dx) > Math.max(8, dy) || dy < -8) return stop();
          if (dy < 8) return;
          on = this._swiping = true; d.style.transition = "none";
        }
        if (m.cancelable) m.preventDefault();
        const dt = m.timeStamp - when; if (dt > 0) speed = (p.clientY - last) / dt; last = p.clientY; when = m.timeStamp;
        d.style.transform = `translateY(${Math.max(0, dy)}px)`;
      };
      const end = (m) => {
        stop(); if (!on) return;
        if (m.cancelable) m.preventDefault(); // sonst zählt es am Ende noch als Tippen
        if (m.timeStamp - when > 100) speed = 0;
        if (dy < Math.min(120, d.clientHeight / 3) && !(speed > 0.5 && dy > 30)) return home();
        const popup = this._popup, still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        d.style.transition = "transform .16s ease-in"; d.style.transform = "translateY(100vh)";
        setTimeout(() => { this._swiping = false; d.style.transition = d.style.transform = ""; if (popup && this._popup === popup) this._back(); }, still ? 0 : 160);
      };
      this._swipeEnd = cancel;
      d.addEventListener("touchmove", move, { passive: false }); d.addEventListener("touchend", end); d.addEventListener("touchcancel", cancel);
    }

    // --- Bedienung
    _fromHash() { const m = /^#raum-(.+)$/.exec(location.hash); try { return m && this._config?.view === "house" ? decodeURIComponent(m[1]) : null; } catch { return null; } }
    _closePopup() { this._popup = null; if (this._dlg.open) this._dlg.close(); }
    // HA zeigt Fehler selbst an. Hier springt nur die Anzeige auf den echten Zustand zurück.
    _call(d, s, data) { Promise.resolve(this._hass.callService(d, s, data)).catch(() => { for (const id of list(data.entity_id)) { this._forget(id); this._pending.delete(id); } this._schedule(); }); }
    _info(entityId) { this._closePopup(); this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId } })); }
    // Tore und Startknöpfe lassen sich nicht zurücknehmen: zweites Tippen bestätigt.
    _confirmed(id) {
      const now = Date.now(), again = this._armed === id;
      // Versehentliches Doppeltippen soll nichts auslösen: So kurz nach dem ersten Tippen zählt das zweite noch nicht.
      if (again && now < this._armFrom) return false;
      clearTimeout(this._armTimer);
      if (again) { this._armed = null; this._render(); return true; }
      this._armed = id; this._armFrom = now + 400; this._render();
      this._armTimer = setTimeout(() => { this._armed = null; this._render(); }, 4000);
      return false;
    }
    // Vom Benutzer gewählt: Diese Geräte fragen immer nach.
    _asks(id) { return list(this._config.always_ask).includes(id); }
    _click(e) {
      const inDlg = this._dlg.contains(e.target), tile = this._edit && !inDlg && !this._inRoom && this._config.view === "house" && e.target.closest("[data-sort]");
      if (tile) { if (Date.now() - (this._movedAt || 0) > 300) this._openShow(tile); return; }
      const b = e.target.closest("[data-a]");
      if (!b) return;
      if (this._swallow) { this._swallow = false; return; }
      if (this._edit && !inDlg && !["done", "reset", "effects", "startopen", "bell", "belltest", "tiptest", "warntest", "tipok", "tipgo", "ringclose", "ringcam", "warnok", "warninfo"].includes(b.dataset.a) && !(b.dataset.a === "door" && b.closest(".ring"))) return;
      const { a, v, x } = b.dataset, room = this._index?.rooms.get(v);
      const scope = v === "*" ? this._index.all : room ? [room] : [];
      switch (a) {
        case "room":
          this._goRoom(v); this._render(); this.scrollIntoView({ block: "start" }); break;
        case "back":
          if (this._pushed) { this._pushed = false; history.back(); }
          else { this._room = null; try { history.replaceState(null, "", location.pathname + location.search); } catch { /* Vorschau */ } this._render(); }
          break;
        case "edit": this._armed = null; this._edit = true; this._render(); this._loadLayout(); break;
        case "startopen": this._popup = { kind: "start" }; this._dlg.replaceChildren(); this._render(); this._dlg.scrollTop = 0; break;
        case "start": this._setStart({ mode: x, ...(x === "room" && !this._index.rooms.has(this._start().room) && { room: this._index.groups.flatMap((g) => g.rooms).find((r) => r.id)?.id }) }); break;
        case "startkeep": this._setStart({ keep: x }); break;
        case "startroom": this._setStart({ room: x }); break;
        case "show": this._setShow(x); break;
        case "effects": this._applyFx({ mode: { auto: "eco", eco: "full", full: "auto" }[this._fx.mode] || "auto", level: 0, until: 0 }); this._render(); break;
        case "media": this._call("media_player", x, { entity_id: v }); break;
        case "mute": this._call("media_player", "volume_mute", { entity_id: v, is_volume_muted: !this._s(v).attributes.is_volume_muted }); break;
        case "source": this._call("media_player", "select_source", { entity_id: v, source: x }); this._closePopup(); break;
        case "alarm": this._alarmDo(v, x); break;
        case "month": this._month += Number(x); this._render(); break;
        case "todo": this._todoFlip(v, x); break;
        case "todoadd": this._todoAdd(v); break;
        case "warnok": this._warnClose(); break;
        case "warninfo": this._warnClose(); this._info(v); break;
        case "bell": this._bell = this._bellOn() ? "off" : "on"; try { localStorage.setItem("raum-dashboard:klingel", this._bell); } catch { /* Speicher gesperrt */ } this._ringWarm(); this._tipCheck(true); this._render(); break;
        case "tiptest": this._tips.set("test", { ic: "washer", tone: "green", title: tr("{0} ist fertig", tr("Die Waschmaschine")), text: tr("Nur ein Test") }); this._tipPut(); this._ping("done"); break;
        case "door": if (this._ok(v) && this._doors.get(v) !== "busy" && ((this._config.door_direct && !this._asks(v)) || this._confirmed(`door:${v}`))) this._openDoor(v); break;
        case "tipok": if (v === "mute") this._muteOk = true; this._tipOk(v); break;
        case "tipgo": { const go = this._tips.get(v)?.go; this._tipOk(v); if (go) { this._edit = false; this._popup = { kind: go }; this._dlg.replaceChildren(); this._render(); } break; }
        case "warntest": this._ping("warn", 1); break;
        case "belltest": this._ringStart(this._bells[0], true); break;
        case "ringclose": this._ringClose(); break;
        case "ringcam": { const cam = this._ring?.cam; this._ringClose(); if (cam) this._info(cam); break; }
        case "fx": this._fxOpen = true; this._render(); break;
        case "done": this._armed = null; this._fxOpen = false; this._edit = false; this._render(); break;
        case "reset": if (this._confirmed("reset")) this._resetLayout(); break;
        case "popup": this._popup = { kind: v, room: x }; this._dlg.replaceChildren(); this._render(); this._dlg.scrollTop = 0; break;
        case "close": this._back(); break;
        case "item": this._popup = { kind: "item", room: v, uid: x, back: { ...this._popup, top: this._dlg.scrollTop } }; this._dlg.replaceChildren(); this._render(); this._dlg.scrollTop = 0; { const box = this._dlg.querySelector("[data-note]"); box?.focus(); box?.setSelectionRange(99, 99); } break;
        case "itemsave": this._itemSave(); break;
        case "keeptint": this._keepTint(x); break;
        case "untint": this._keepTint(null, x); break;
        case "slot": this._keepTint(this._swap, x); break;
        case "noswap": this._swap = null; this._render(); break;
        case "lamp": case "heat": case "fan": this._picked = null; this._swap = null; if (b.dataset.a === "lamp") this._loadLayout(); this._popup = { kind: b.dataset.a, room: v, back: this._popup }; this._dlg.replaceChildren(); this._render(); this._dlg.scrollTop = 0; break;
        case "tint": this._tint(v, x); break;
        case "mode": { const [k, ...m] = x.split(":"), key = { hvac: "hvac_mode", preset: "preset_mode", fan: "fan_mode" }[k]; this._call("climate", `set_${key}`, { entity_id: v, [key]: m.join(":") }); break; }
        case "fanset": {
          const [k, ...m] = x.split(":"), val = m.join(":");
          if (domain(v) === "humidifier") this._call("humidifier", "set_mode", { entity_id: v, mode: val });
          else this._call("fan", { preset_mode: "set_preset_mode", oscillating: "oscillate", direction: "set_direction" }[k], { entity_id: v, [k]: k === "oscillating" ? val === "true" : val });
          break;
        }
        case "timer": this._call("timer", x, { entity_id: v }); break;
        case "choose": this._call(domain(v), "select_option", { entity_id: v, option: x }); this._closePopup(); break;
        case "step": this._setValue(v, this._valueNow(v) + Number(x) * (Number(this._s(v).attributes.step) || 1), 600); break;
        case "info": this._info(v); break;
        case "toggle": if (domain(v) === "light") this._toggleLight(v); else if (!this._asks(v) || this._confirmed(v)) { const on = !this._on(v); this._expect([v], on); this._render(); this._call(domain(v), on ? "turn_on" : "turn_off", { entity_id: v }); } break;
        case "press":
          if ((x !== "direct" || this._asks(v)) && !this._confirmed(v)) break;
          this._call(domain(v), domain(v).endsWith("button") ? "press" : "turn_on", { entity_id: v });
          this._ran = v; this._render(); clearTimeout(this._ranTimer);
          this._ranTimer = setTimeout(() => { this._ran = null; this._schedule(); }, 2500);
          break;
        case "robot": this._robotDo(v, x); break;
        case "car": this._carDo(v, x); break;
        case "cover": if (x === "stop_cover" || !(this._isGate(v) || this._asks(v)) || this._confirmed(v)) this._call("cover", x, { entity_id: v }); break;
        case "temp": this._setTemp(v, Number(x)); break;
        case "lightsoff": this._lightsOff(v, scope); break;
        // Im ganzen Haus könnte jemand schlafen: zweites Tippen bestätigt.
        case "lightson": if (v !== "*" || this._confirmed("*")) this._lightsOn(v, scope); break;
        case "covers": { const ids = scope.flatMap((r) => r.covers).filter((id) => this._ok(id) && !this._asks(id)); if (ids.length) this._call("cover", `${x}_cover`, { entity_id: ids }); break; }
      }
    }
    _setTemp(id, dir) {
      const a = this._s(id).attributes, step = a.target_temp_step || 0.5;
      const gap = this._gap(a), base = this._pending.get(id) ?? (gap ? a.target_temp_low : a.temperature) ?? Math.round((a.current_temperature ?? 20) / step) * step;
      const next = Math.min((a.max_temp ?? 30) - gap, Math.max(a.min_temp ?? 5, base + dir * step));
      this._hold(id, next, 700, () => this._call(domain(id), "set_temperature", gap ? { entity_id: id, target_temp_low: next, target_temp_high: Number((next + gap).toFixed(2)) } : { entity_id: id, temperature: next }));
    }
    // Zeigt den gewünschten Wert sofort und sendet erst, wenn du fertig getippt hast.
    _hold(id, value, delay, send) {
      this._timers ??= new Map();
      clearTimeout(this._timers.get(id));
      this._pending.set(id, value); this._render();
      this._timers.set(id, setTimeout(() => { send(); this._timers.set(id, setTimeout(() => { this._pending.delete(id); this._render(); }, 2000)); }, delay));
    }
    _dim(id, pct, delay = 0) {
      const d = domain(id);
      if (d === "media_player") return this._volume(id, pct, delay);
      if (["cover", "fan", "humidifier"].includes(d)) {
        const v = this._dimFit(id, pct);
        if (d === "cover") return this._hold(id, v, delay, () => this._call(d, "set_cover_position", { entity_id: id, position: v }));
        this._expect([id], d === "humidifier" || v > 0);
        return this._hold(id, v, delay, () => {
          if (d === "fan") return this._call(d, "set_percentage", { entity_id: id, percentage: v });
          if (this._s(id).state !== "on") this._call(d, "turn_on", { entity_id: id });
          this._call(d, "set_humidity", { entity_id: id, humidity: v });
        });
      }
      this._runs.set(id, {}); this._expect([id], pct > 0);
      if (pct) { const level = Math.round(pct * 2.55); this._levels.set(id, { ...this._levels.get(id), level, since: Date.now() }); }
      this._hold(id, pct, delay, () => this._call("light", pct ? "turn_on" : "turn_off", pct ? { entity_id: id, brightness_pct: pct } : { entity_id: id }));
    }
    _key(e) {
      if (e.target.dataset?.new && e.key === "Enter") { e.preventDefault(); return this._todoAdd(e.target.dataset.new); }
      if (e.target.dataset?.note && e.key === "Enter") { e.preventDefault(); return this._itemSave(); }
      if (this._edit) {
        const el = e.target.closest?.(".grip")?.parentElement, dir = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
        if (el && dir && !this._drag) { e.preventDefault(); this._nudge(el, dir, e.key); }
        if (el && !this._inRoom && this._config.view === "house" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); this._openShow(el); }
        return;
      }
      const w = e.target.closest?.(".wheel"), step = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] }[e.key];
      if (w && step && this._ok(w.dataset.v)) {
        const now = this._tintNow(w.dataset.v), [h, sat] = now[0] === "h" ? now.slice(1).split(",").map(Number) : [0, 100];
        e.preventDefault(); this._tint(w.dataset.v, `h${(h + step[0] + 360) % 360},${Math.min(100, Math.max(0, sat + step[1]))}`, 400);
        return;
      }
      const p = e.target.closest?.("[data-dim]");
      if (!p || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.preventDefault();
      this._dim(p.dataset.v, Math.min(100, Math.max(0, Number(p.dataset.dim) + (e.key === "ArrowRight" ? 10 : -10))), 400);
    }
    _down(e) {
      this._swallow = false;
      const wheel = e.target.closest?.(".wheel");
      if (wheel) return this._wheel(e, wheel);
      if (this._edit) return this._startMove(e);
      const p = e.target.closest("[data-e]");
      if (!p || e.button || e.target.closest(".ctl .round")) return;
      let x0 = e.clientX;
      const id = p.dataset.e, dim = p.dataset.dim != null, y0 = e.clientY, start = Number(p.dataset.dim), box = p.getBoundingClientRect();
      let pct = null;
      const hold = setTimeout(() => { done(); this._swallow = true; this._info(id); }, 550);
      const move = (m) => {
        if (this._swiping) return done(); // das Fenster wird gerade weggewischt
        let dx = m.clientX - x0;
        if (Math.hypot(dx, m.clientY - y0) > 8) clearTimeout(hold);
        if (!dim || (pct == null && Math.abs(dx) < 8)) return;
        if (pct == null) { x0 = m.clientX; dx = 0; this._drag = true; p.classList.add("drag"); } // ohne Sprung loslaufen
        pct = this._dimFit(id, Math.round(Math.min(100, Math.max(0, start + (dx / box.width) * 100))));
        p.querySelector(".fill").style.transform = `translateX(${pct - 100}%)`;
        p.querySelector("b").textContent = this._dimText(id, pct);
      };
      const up = () => { const v = pct; done(); if (v != null) { this._swallow = true; setTimeout(() => { this._swallow = false; }, 50); this._dim(id, v); } };
      const cancel = () => { done(); this._render(); };
      const done = () => { clearTimeout(hold); this._drag = false; p.classList.remove("drag"); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", cancel); };
      window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", cancel);
    }
  }

  if (!customElements.get("raum-dashboard-card")) customElements.define("raum-dashboard-card", RaumDashboardCard);
  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === "raum-dashboard-card")) window.customCards.push({ type: "raum-dashboard-card", name: "Nordlicht", get description() { useLang(document.querySelector("home-assistant")?.hass); return tr("Baut das Dashboard für einen Raum oder das ganze Haus automatisch."); }, preview: false });
})();
