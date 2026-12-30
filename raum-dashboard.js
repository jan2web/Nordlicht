/* Nordlicht für Home Assistant – Version 1.3.0-beta.4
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
      "Neues Design": "New design",
      "Details und Verlauf": "Details and history",
      "Alle an": "All on",
      "{0} von {1} an": "{0} of {1} on",
      "Weiß": "White",
      "Tippe auf eine Farbe.": "Tap a colour.",
      "Teils offen": "Partly open",
      "Wie weit offen?": "How far open?",
      "Höhe": "Height",
      "Öffnen": "Open",
      "Anhalten": "Stop",
      "Bleibt offen, weil ein Fenster offen ist: {0}": "Stays open because a window is open: {0}",
      "Einschalten": "Turn on",
      "groß anzeigen": "show large",
      "Zustand": "Status",
      "Akku": "Battery",
      "Fertig um {0}": "Done at {0}",
      "Zuletzt fertig: {0}": "Last finished: {0}",
      "Erledigt": "Done",
      "{0}, wenn das Gerät läuft": "{0}, while it is running",
      "{0}, wenn etwas läuft": "{0}, while something is playing",
      "Jetzt gießen": "Water now",
      "Sensor prüfen": "Check sensor",
      "Lernt noch": "Still learning",
      "Gießen: {0}": "Water: {0}",
      "Gut": "Good",
      "Gegossen": "Watered",
      "Alle haben genug Wasser": "All have enough water",
      "{0} ist offen": "{0} is open",
      "1 Pflanze gießen": "Water 1 plant",
      "{0} Pflanzen gießen": "Water {0} plants",
      "Batterie bei {0}": "Battery at {0}",
      "{0} schwache Batterien": "{0} low batteries",
      "Rückgängig": "Undo",
      "Niemand zu Hause": "Nobody home",
      "Alle zu Hause": "Everyone home",
      "{0} zu Hause": "{0} at home",
      "{0} ist unterwegs": "{0} is away",
      "{0} weitere": "{0} more",
      "Alles in Ordnung": "Everything is fine",
      "Draußen": "Outside",
      "Verbrauch": "Usage",
      "Solarstrom über den Tag": "Solar power over the day",
      "fahren gerade": "moving",
      "nach Räumen": "by room",
      "{0}° im Schnitt": "{0}° on average",
      "Alles ruhig": "All quiet",
      "Alles zu": "All closed",
      "{0} gießen": "water {0}",
      "Alle gut": "All good",
      "1 Gerät fehlt": "1 device missing",
      "{0} Geräte fehlen": "{0} devices missing",
      "Alles gut": "All good",
      "Mehr": "More",
      "Bitte lüften": "Please air",
      "Gießen": "Water plants",
      "{0} läuft": "{0} on",
      "{0} laufen": "{0} on",
      "Heizung aus": "Heating off",
      "Geräte": "Devices",
      "Anpassen": "Customise",
      "Jetzt wichtig": "Needs attention",
      "Raum anordnen": "Arrange room",
      "Zurück": "Back",
      "fährt gerade": "moving",
      "Ausgeschaltet": "Turned off",
      "Geschlossen": "Closed",
      "Türen und Tore": "Doors and gates",
      "Keine|Geräte": "None",
      "Bald wechseln": "Replace soon",
      "Gefühlt {0}": "Feels like {0}",
      "Gemessen": "Measured",
      "Sensoren": "Sensors",
      "Lädt mit {0}": "Charging at {0}",
      "Versorgt das Haus mit {0}": "Powering the house with {0}",
      "Ruht gerade": "Idle",
      "Alles steht schon in der Leiste": "Everything is already in the bar",
      "Leiste bearbeiten": "Edit bar",
      "Auf diesem Gerät bleibt es still. Töne und das Klingelfenster kommen nur auf Dashboard-Geräten, also zum Beispiel auf dem Tablet an der Wand.": "This device stays silent. Sounds and the doorbell window only appear on dashboard devices, such as the tablet on the wall.",
      "Dieses Gerät dazu machen": "Make this one a dashboard device",
      "Melodien": "Melodies",
      "Klassisch": "Classic",
      "So lange klingelt es": "How long it rings",
      "{0} Sek.": "{0} sec",
      "Danach geht der Ton von selbst aus. Er hört sofort auf, wenn du die Tür öffnest, „Ton aus“ tippst oder das Fenster schließt.": "The sound then stops by itself. It stops at once when you open the door, tap “Sound off” or close the window.",
      "Andere Töne": "Other sounds",
      "1 Einstellung ist hier anders": "1 setting differs here",
      "{0} Einstellungen sind hier anders": "{0} settings differ here",
      "Angleichen": "Match",
      "Design": "Design",
      "Neu": "New",
      "Bisher": "Previous",
      "Anzeige": "Display",
      "Vertraut": "Familiar",
      "Aufbau": "Layout",
      "Das steht oben": "Shown at the top",
      "Zusammen": "Together",
      "Einzeln": "Separate",
      "Kameras auf der Startseite": "Cameras on the home page",
      "Oben": "Top",
      "Unten": "Bottom",
      "Geräte auf der Startseite": "Devices on the home page",
      "Nur auf diesem Gerät": "Only on this device",
      "Klingelfenster, Töne und die Uhr im Ruhezustand": "Doorbell window, sounds and the idle clock",
      "Alles Weitere, zum Beispiel Hintergrund, Räume und Sensoren, steht in den Karteneinstellungen von Home Assistant.": "Everything else, such as background, rooms and sensors, is in the card settings in Home Assistant.",
      "In der Leiste": "In the bar",
      "Unter „Mehr“": "Under “More”",
      "Wer zu Hause ist": "Who is home",
      "Offene Fenster, Türen und Tore": "Open windows, doors and gates",
      "Geräte, die fertig sind oder Hilfe brauchen": "Appliances that are done or need help",
      "Pflanzen, die Wasser brauchen": "Plants that need water",
      "Abgelaufene Timer": "Finished timers",
      "Schwache Batterien": "Low batteries",
      "Verfügbare Updates": "Available updates",
      "Medien": "Media",
      "Sicherheit": "Security",
      "Pflanzen": "Plants",
      "Vibraphon": "Vibraphone",
      "Helle Melodie, leicht und luftig": "Bright melody, light and airy",
      "Spieluhr": "Music box",
      "Schwanensee von Tschaikowski": "Swan Lake by Tchaikovsky",
      "Kalimba": "Kalimba",
      "Ruhige Melodie": "Calm melody",
      "Kalimba kurz": "Kalimba, short",
      "Sieben Töne": "Seven notes",
      "Gitarre": "Guitar",
      "Kurzer, fröhlicher Lauf": "Short, cheerful run",
      "Klassischer Türgong": "Classic door chime",
      "Dreiklang": "Three-note chime",
      "Drei Töne einer Sprechanlage": "Three notes of an intercom",
      "Gerät fertig": "Appliance done",
      "Hinweis": "Notice",
      "Tischglocke": "Desk bell",
      "Rauchmelder": "Smoke alarm",
      "Kerzenlicht": "Candlelight",
      "Warmweiß": "Warm white",
      "Neutralweiß": "Neutral white",
      "Kaltweiß": "Cool white",
      "Welchen Favoriten ersetzen?": "Replace which favourite?",
      "Pause": "Pause",
      "Zur Station": "To the dock",
      "Licht an|Knopf": "Lights on",
      "Licht": "Light",
      "Tore": "Gates",
      "Musik": "Music",
      "Weiteres": "More",
      "Helfer": "Helpers",
      "Sonstiges": "Other",
      "Jetzt": "Now",
      "Heute bisher": "Today so far",
      "Wird gerade eingespeist": "Exporting now",
      "Heute eingespeist": "Exported today",
      "Geladen": "Charged",
      "Entnommen": "Discharged",
      "Gerade aus dem Netz": "From the grid now",
      "Heute aus dem Netz": "From the grid today",
      "Einzelbilder": "Still images",
      "{0} aus": "{0} off",
      "{0} an|Licht": "{0} on",
      "Ton aus": "Sound off",
      "Ton ist aus": "Sound is off",
      "anhören": "listen",
      "Hier anders": "Different here",
      "Nur hier": "Only here",
      "Alle Geräte": "All devices",
      "Nur dieses": "Only this one",
      "Gilt im ganzen Haus. Ändern können das nur Administratoren.": "Applies to the whole house. Only administrators can change it.",
      "Gilt nur auf diesem Gerät. Alles andere kommt von „Alle Geräte“.": "Applies to this device only. Everything else comes from “All devices”.",
      "Startseite anordnen": "Arrange home page",
      "Klingelton und Lautstärke": "Doorbell sound and volume",
      "weiter nach vorn": "move forward",
      "weiter nach hinten": "move back",
      "Die Leiste ist voll. Nimm erst etwas heraus.": "The bar is full. Remove something first.",
      "In die Leiste passen bis zu vier Bereiche.": "The bar holds up to four areas.",
      "Licht im Klingelfenster": "Light in the doorbell window",
      "{0} unterwegs|Personen": "{0} away",
      "{0} unbekannt": "{0} unknown",
      "Alle Kameras": "All cameras",
      "Alle ansehen": "View all",
      "Keine Termine in den nächsten 60 Tagen.": "No events in the next 60 days.",
      "Im bisherigen Design kommst du über „Anordnen“ und „Neues Design“ wieder hierher.": "In the previous design, get back here via “Arrange” and “New design”.",
      "Ein- und ausblenden": "Show and hide",
      "Bereiche": "Sections",
      "Was soll in der Hausansicht zu sehen sein? Gilt für alle Geräte. Warnungen erscheinen trotzdem.": "What should the house view show? Applies to all devices. Warnings still appear.",
      "Farbwelt": "Colour theme",
      "Eigene Farben": "Own colours",
      "Nordlicht": "Northern lights",
      "Abendrot": "Sunset",
      "Ozean": "Ocean",
      "Wald": "Forest",
      "Beere": "Berry",
      "Glut": "Embers",
      "Das bisherige Aussehen, unverändert": "The familiar look, unchanged",
      "Ruhige Pastellfarben und gezeichnete Geräte": "Calm pastel colours and drawn devices",
      "Startseite: Was ist zu sehen? (Stil Sanft)": "Home page: what is shown? (Soft style)",
      "Wichtig heißt: {0}": "Important means: {0}",
      "Lampen einzeln": "Individual lamps",
      "Rollladen": "Blind",
      "Halb": "Half",
      "in einem Raum": "in one room",
      "in {0} Räumen": "in {0} rooms",
      "Keine|Hinweise": "None",
      "Eine braucht Wasser": "One needs water",
      "{0} brauchen Wasser": "{0} need water",
      "{0} fast leer": "{0} almost empty",
      "Leer": "Empty",
      "Aufgaben": "To-dos",
      "Szenen und Schnellzugriff": "Scenes and shortcuts",
      "Autos und Roboter": "Cars and robots",
      "Im ganzen Haus": "Around the house",
      "Alle {0}|Kameras": "All {0}",
      "Musik und Fernseher": "Music and TV",
      "Licht in einem Raum": "Light on in one room",
      "Licht in {0} Räumen": "Light on in {0} rooms",
      "Hallo, {0}": "Hello, {0}",
      "Diese Spalte steht nur auf breiten Bildschirmen. Am Handy bleibt davon die Liste „Im ganzen Haus“.": "This column only appears on wide screens. On a phone, only the “Around the house” list remains.",
      "An den Punkten ziehen, das Auge blendet aus": "Drag the dots to move, tap the eye to hide",
      "{0} ausräumen": "Empty: {0}",
      "fertig seit {0}": "finished at {0}",
      "heute fällig": "due today",
      "Akku fast leer": "Battery almost empty",
      "{0} zeigen": "Show {0}",
      "Welche Sensoren dahinterstehen, stellst du in den Karteneinstellungen von Home Assistant ein.": "You choose the sensors behind these in the card settings in Home Assistant.",
      "Nur wenn wichtig": "Only when important",
      "Eigener Bereich": "Own section",
      "Weniger": "Less",
      "{0} mehr": "{0} more",
      "Zeichnung": "Drawing",
      "Hintergrund entfernen": "Remove background",
      "Am besten ein Foto von der Seite vor einer ruhigen Fläche. Der Hintergrund wird dann von selbst entfernt.": "A photo from the side against a plain surface works best. The background is then removed automatically.",
      "Eigene Farbe": "Custom colour",
      "Das Bild konnte nicht gespeichert werden.": "The picture could not be saved.",
      "Braucht Wasser": "Needs water",
      "% feucht": "% moist",
      "Verlauf der Feuchte": "Moisture history",
      "Standort": "Location",
      "Kein Gerät meldet einen Akkustand.": "No device reports a battery level.",
      "Frühere Warnungen": "Earlier warnings",
      "vorbei seit {0}": "over since {0}",
      "Leeren": "Clear",
      "Keine Hinweise": "No notices",
      "draußen sind es {0}": "it is {0} outside",
      "Als Aufgabe zeigen": "Show as a to-do",
      "Stil, Hintergrund und was auf der Startseite steht, stellst du in den Karteneinstellungen von Home Assistant ein.": "You set the style, background and what the home page shows in the card settings in Home Assistant.",
      "Der Melder schlägt noch an. Verschwindet von selbst, sobald er ruhig ist.": "The detector is still going off. This disappears by itself once it is quiet.",
      "Vorbei: {0}": "Over: {0}",
      "{0} ist seit {1} wieder ruhig. Steht noch unter Hinweise.": "{0} has been quiet again since {1}. Still listed under Notices.",
      "Kameras schließen": "Close cameras",
      "Kameras ansehen": "View cameras",
      "Überall Licht an": "All lights on",
      "Lichtschein": "Glow",
      "Satin": "Satin",
      "Nebelhügel": "Misty hills",
      "Horizont": "Horizon",
      "Aquarell": "Watercolour",
      "Unbewegt": "Still",
      "Nachtblau": "Midnight blue",
      "Rosé": "Rosé",
      "Salbei": "Sage",
      "Sand": "Sand",
      "Graphit": "Graphite",
      "Es gibt etwas zu tun.": "There is something to do.",
      "Ein Licht ist an.": "A light is on.",
      "Nicht alle stehen gleich.": "They are not all in the same position.",
      "Es wird geheizt oder gekühlt.": "Heating or cooling is running.",
      "Geräte und Schalter": "Devices and switches",
      "Etwas ist eingeschaltet.": "Something is switched on.",
      "Etwas steht offen.": "Something is open.",
      "Etwas ist nicht abgeschlossen.": "Something is not locked.",
      "Es gibt einen Hinweis.": "There is a notice.",
      "Eine Pflanze braucht Wasser.": "A plant needs water.",
      "Einer ist fast leer.": "One is almost empty.",
      "Eine Kamera ist nicht erreichbar.": "A camera is unavailable.",
      "Heute oder morgen steht etwas an.": "There is something on today or tomorrow.",
      "Etwas läuft.": "Something is playing.",
      "Listen": "Lists",
      "Es steht etwas auf der Liste.": "There is something on the list.",
      "Etwas lädt, fährt, ist offen oder fast leer.": "Something is charging, moving, open or almost empty.",
      "Eins läuft oder ist fertig.": "One is running or finished.",
      "Stil": "Style",
      "Hintergrund (Stil Sanft)": "Background (Soft style)",
      "Farbstimmung": "Colour mood",
      "Ruhiges nicht in einer Zeile sammeln": "Do not collect quiet topics in one line",
      "Farbe der Rollläden": "Colour of the blinds",
      "Hell": "Light",
      "Dunkel": "Dark",
      "Holz": "Wood",
      "Der Stil bestimmt, wie alles aussieht und welche Hintergründe es gibt. Geräte und Räume bleiben gleich.": "The style sets how everything looks and which backgrounds are available. Devices and rooms stay the same.",
      "Nur im Stil „Sanft“.": "Only in the Soft style.",
      "Sonst steht alles, was gerade nicht wichtig ist, hinter einer Zeile „Sonst alles ruhig“.": "Otherwise everything that is not important right now sits behind one line, “Everything else is quiet”.",
      "Kamera": "Camera",
      "aus der Leiste nehmen": "remove from the bar",
      "in die Leiste": "add to the bar",
      "Licht wieder an": "Light back on",
      "Keine Termine": "No events",
      "Alles verschieben, ein- und ausblenden": "Move, show and hide everything",
      "Werte auswählen": "Choose values",
      "Draußen, Solar, Speicher und mehr": "Outside, solar, battery and more",
      "Dieses Gerät": "This device",
      "Klingelfenster, Startseite, Effekte": "Doorbell window, home page, effects",
      "Sonst alles ruhig": "Everything else is quiet",
      "Nichts offen": "Nothing open",
      "Weiter": "Next",
      "Farbe oder Bild ändern": "Change colour or picture",
      "Bild ändern": "Change picture",
      "Von selbst freigestellt": "Cut out automatically",
      "Hier klappt das nicht. Stell das Motiv vorher am Handy frei.": "This does not work here. Cut out the subject on your phone first.",
      "Raumtemperatur": "Room temperature",
      "Fast leere Akkus": "Almost empty batteries",
      "Bring dich und andere zuerst in Sicherheit und ruf dann die Feuerwehr.": "Get yourself and others to safety first, then call the fire brigade.",
      "Das Gas ist giftig und nicht zu riechen. Geht sofort ins Freie und ruft dort die Feuerwehr.": "The gas is toxic and has no smell. Go outside immediately and call the fire brigade from there.",
      "Kein Licht schalten, keine Flamme. Geht ins Freie und ruft dort Hilfe.": "Do not touch light switches, no flames. Go outside and call for help from there.",
      "Dreh den Wasserhahn zu. Steht das Wasser hoch, geh nicht hinein, bevor der Strom aus ist.": "Turn off the water. If the water is deep, do not step in before the power is off.",
      "Die Alarmanlage hat ausgelöst.": "The alarm system has been triggered.",
      "Wasser ist abgestellt": "Water is shut off",
      "Hauptwasser abstellen": "Shut off main water",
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
      "Neues Design": "Nouveau design",
      "Details und Verlauf": "Détails et historique",
      "Alle an": "Toutes allumées",
      "{0} von {1} an": "{0} sur {1} allumées",
      "Weiß": "Blanc",
      "Tippe auf eine Farbe.": "Touche une couleur.",
      "Teils offen": "En partie ouvert",
      "Wie weit offen?": "Ouverture",
      "Höhe": "Hauteur",
      "Öffnen": "Ouvrir",
      "Anhalten": "Arrêter",
      "Bleibt offen, weil ein Fenster offen ist: {0}": "Reste ouvert car une fenêtre est ouverte : {0}",
      "Einschalten": "Allumer",
      "groß anzeigen": "afficher en grand",
      "Zustand": "État",
      "Akku": "Batterie",
      "Fertig um {0}": "Fini à {0}",
      "Zuletzt fertig: {0}": "Dernière fin : {0}",
      "Erledigt": "C’est fait",
      "{0}, wenn das Gerät läuft": "{0}, quand il tourne",
      "{0}, wenn etwas läuft": "{0}, quand il joue",
      "Jetzt gießen": "À arroser",
      "Sensor prüfen": "Vérifier le capteur",
      "Lernt noch": "Apprend encore",
      "Gießen: {0}": "Arroser : {0}",
      "Gut": "Bien",
      "Gegossen": "Arrosé",
      "Alle haben genug Wasser": "Toutes ont assez d’eau",
      "{0} ist offen": "{0} : ouvert",
      "1 Pflanze gießen": "Arroser 1 plante",
      "{0} Pflanzen gießen": "Arroser {0} plantes",
      "Batterie bei {0}": "Batterie à {0}",
      "{0} schwache Batterien": "{0} batteries faibles",
      "Rückgängig": "Annuler",
      "Niemand zu Hause": "Personne à la maison",
      "Alle zu Hause": "Tout le monde est là",
      "{0} zu Hause": "{0} à la maison",
      "{0} ist unterwegs": "{0} est en déplacement",
      "{0} weitere": "{0} de plus",
      "Alles in Ordnung": "Tout va bien",
      "Draußen": "Dehors",
      "Verbrauch": "Consommation",
      "Solarstrom über den Tag": "Production solaire de la journée",
      "fahren gerade": "en mouvement",
      "nach Räumen": "par pièce",
      "{0}° im Schnitt": "{0}° en moyenne",
      "Alles ruhig": "Tout est calme",
      "Alles zu": "Tout est fermé",
      "{0} gießen": "{0} à arroser",
      "Alle gut": "Toutes vont bien",
      "1 Gerät fehlt": "1 appareil absent",
      "{0} Geräte fehlen": "{0} appareils absents",
      "Alles gut": "Tout va bien",
      "Mehr": "Plus",
      "Bitte lüften": "À aérer",
      "Gießen": "À arroser",
      "{0} läuft": "{0} en marche",
      "{0} laufen": "{0} en marche",
      "Heizung aus": "Chauffage éteint",
      "Geräte": "Appareils",
      "Anpassen": "Personnaliser",
      "Jetzt wichtig": "À voir maintenant",
      "Raum anordnen": "Organiser la pièce",
      "Zurück": "Retour",
      "fährt gerade": "en mouvement",
      "Ausgeschaltet": "Éteints",
      "Geschlossen": "Fermé",
      "Türen und Tore": "Portes et portails",
      "Keine|Geräte": "Aucun",
      "Bald wechseln": "À remplacer bientôt",
      "Gefühlt {0}": "Ressenti {0}",
      "Gemessen": "Mesures",
      "Sensoren": "Capteurs",
      "Lädt mit {0}": "Charge à {0}",
      "Versorgt das Haus mit {0}": "Alimente la maison avec {0}",
      "Ruht gerade": "Au repos",
      "Alles steht schon in der Leiste": "Tout est déjà dans la barre",
      "Leiste bearbeiten": "Modifier la barre",
      "Auf diesem Gerät bleibt es still. Töne und das Klingelfenster kommen nur auf Dashboard-Geräten, also zum Beispiel auf dem Tablet an der Wand.": "Cet appareil reste silencieux. Les sons et la fenêtre de sonnette n’apparaissent que sur les appareils tableau de bord, par exemple la tablette au mur.",
      "Dieses Gerät dazu machen": "En faire un appareil tableau de bord",
      "Melodien": "Mélodies",
      "Klassisch": "Classique",
      "So lange klingelt es": "Durée de la sonnerie",
      "{0} Sek.": "{0} s",
      "Danach geht der Ton von selbst aus. Er hört sofort auf, wenn du die Tür öffnest, „Ton aus“ tippst oder das Fenster schließt.": "Le son s’arrête ensuite tout seul. Il s’arrête aussitôt si tu ouvres la porte, touches « Couper le son » ou fermes la fenêtre.",
      "Andere Töne": "Autres sons",
      "1 Einstellung ist hier anders": "1 réglage est différent ici",
      "{0} Einstellungen sind hier anders": "{0} réglages sont différents ici",
      "Angleichen": "Aligner",
      "Design": "Design",
      "Neu": "Nouveau",
      "Bisher": "Précédent",
      "Anzeige": "Affichage",
      "Vertraut": "Familier",
      "Aufbau": "Disposition",
      "Das steht oben": "Affiché en haut",
      "Zusammen": "Ensemble",
      "Einzeln": "Séparément",
      "Kameras auf der Startseite": "Caméras sur l’accueil",
      "Oben": "En haut",
      "Unten": "En bas",
      "Geräte auf der Startseite": "Appareils sur l’accueil",
      "Nur auf diesem Gerät": "Seulement sur cet appareil",
      "Klingelfenster, Töne und die Uhr im Ruhezustand": "Fenêtre de sonnette, sons et horloge de veille",
      "Alles Weitere, zum Beispiel Hintergrund, Räume und Sensoren, steht in den Karteneinstellungen von Home Assistant.": "Tout le reste, comme le fond, les pièces et les capteurs, se trouve dans les réglages de la carte dans Home Assistant.",
      "In der Leiste": "Dans la barre",
      "Unter „Mehr“": "Sous « Plus »",
      "Wer zu Hause ist": "Qui est à la maison",
      "Offene Fenster, Türen und Tore": "Fenêtres, portes et portails ouverts",
      "Geräte, die fertig sind oder Hilfe brauchen": "Appareils qui ont fini ou ont besoin d’aide",
      "Pflanzen, die Wasser brauchen": "Plantes qui ont besoin d’eau",
      "Abgelaufene Timer": "Minuteurs terminés",
      "Schwache Batterien": "Batteries faibles",
      "Verfügbare Updates": "Mises à jour disponibles",
      "Medien": "Médias",
      "Sicherheit": "Sécurité",
      "Pflanzen": "Plantes",
      "Vibraphon": "Vibraphone",
      "Helle Melodie, leicht und luftig": "Mélodie claire et légère",
      "Spieluhr": "Boîte à musique",
      "Schwanensee von Tschaikowski": "Le Lac des cygnes de Tchaïkovski",
      "Kalimba": "Kalimba",
      "Ruhige Melodie": "Mélodie calme",
      "Kalimba kurz": "Kalimba, court",
      "Sieben Töne": "Sept notes",
      "Gitarre": "Guitare",
      "Kurzer, fröhlicher Lauf": "Petit air joyeux",
      "Klassischer Türgong": "Carillon classique",
      "Dreiklang": "Trois notes",
      "Drei Töne einer Sprechanlage": "Trois notes d’un interphone",
      "Gerät fertig": "Appareil terminé",
      "Hinweis": "Avis",
      "Tischglocke": "Sonnette de comptoir",
      "Rauchmelder": "Détecteur de fumée",
      "Kerzenlicht": "Bougie",
      "Warmweiß": "Blanc chaud",
      "Neutralweiß": "Blanc neutre",
      "Kaltweiß": "Blanc froid",
      "Welchen Favoriten ersetzen?": "Remplacer quel favori ?",
      "Pause": "Pause",
      "Zur Station": "Vers la base",
      "Licht an|Knopf": "Allumer",
      "Licht": "Lumière",
      "Tore": "Portails",
      "Musik": "Musique",
      "Weiteres": "Autres",
      "Helfer": "Entrées",
      "Sonstiges": "Divers",
      "Jetzt": "Maintenant",
      "Heute bisher": "Aujourd’hui",
      "Wird gerade eingespeist": "Injecté maintenant",
      "Heute eingespeist": "Injecté aujourd’hui",
      "Geladen": "Chargé",
      "Entnommen": "Déchargé",
      "Gerade aus dem Netz": "Du réseau maintenant",
      "Heute aus dem Netz": "Du réseau aujourd’hui",
      "Einzelbilder": "Images fixes",
      "{0} aus": "Éteindre {0}",
      "{0} an|Licht": "Allumer {0}",
      "Ton aus": "Couper le son",
      "Ton ist aus": "Son coupé",
      "anhören": "écouter",
      "Hier anders": "Différent ici",
      "Nur hier": "Ici seulement",
      "Alle Geräte": "Tous les appareils",
      "Nur dieses": "Celui-ci",
      "Gilt im ganzen Haus. Ändern können das nur Administratoren.": "Valable dans toute la maison. Seuls les administrateurs peuvent le modifier.",
      "Gilt nur auf diesem Gerät. Alles andere kommt von „Alle Geräte“.": "Valable sur cet appareil seulement. Le reste vient de « Tous les appareils ».",
      "Startseite anordnen": "Organiser l’accueil",
      "Klingelton und Lautstärke": "Sonnerie et volume",
      "weiter nach vorn": "avancer",
      "weiter nach hinten": "reculer",
      "Die Leiste ist voll. Nimm erst etwas heraus.": "La barre est pleine. Retire d’abord un élément.",
      "In die Leiste passen bis zu vier Bereiche.": "La barre accueille jusqu’à quatre rubriques.",
      "Licht im Klingelfenster": "Lumière dans la fenêtre de sonnette",
      "{0} unterwegs|Personen": "{0} en déplacement",
      "{0} unbekannt": "{0} inconnus",
      "Alle Kameras": "Toutes les caméras",
      "Alle ansehen": "Tout voir",
      "Keine Termine in den nächsten 60 Tagen.": "Aucun événement dans les 60 prochains jours.",
      "Im bisherigen Design kommst du über „Anordnen“ und „Neues Design“ wieder hierher.": "Dans l’ancien design, reviens ici via « Organiser » puis « Nouveau design ».",
      "Ein- und ausblenden": "Afficher et masquer",
      "Bereiche": "Sections",
      "Was soll in der Hausansicht zu sehen sein? Gilt für alle Geräte. Warnungen erscheinen trotzdem.": "Que doit montrer la vue maison ? Vaut pour tous les appareils. Les alertes apparaissent quand même.",
      "Farbwelt": "Palette de couleurs",
      "Eigene Farben": "Couleurs personnelles",
      "Nordlicht": "Aurore boréale",
      "Abendrot": "Coucher de soleil",
      "Ozean": "Océan",
      "Wald": "Forêt",
      "Beere": "Baies",
      "Glut": "Braises",
      "Das bisherige Aussehen, unverändert": "L’apparence habituelle, inchangée",
      "Ruhige Pastellfarben und gezeichnete Geräte": "Couleurs pastel douces et appareils dessinés",
      "Startseite: Was ist zu sehen? (Stil Sanft)": "Accueil : que voit-on ? (style Doux)",
      "Wichtig heißt: {0}": "Important signifie : {0}",
      "Lampen einzeln": "Lampes une par une",
      "Rollladen": "Volet",
      "Halb": "Moitié",
      "in einem Raum": "dans une pièce",
      "in {0} Räumen": "dans {0} pièces",
      "Keine|Hinweise": "Aucune",
      "Eine braucht Wasser": "Une a soif",
      "{0} brauchen Wasser": "{0} ont soif",
      "{0} fast leer": "{0} presque vides",
      "Leer": "Vide",
      "Aufgaben": "À faire",
      "Szenen und Schnellzugriff": "Scènes et raccourcis",
      "Autos und Roboter": "Voitures et robots",
      "Im ganzen Haus": "Dans toute la maison",
      "Alle {0}|Kameras": "Toutes ({0})",
      "Musik und Fernseher": "Musique et télévision",
      "Licht in einem Raum": "Lumière dans une pièce",
      "Licht in {0} Räumen": "Lumière dans {0} pièces",
      "Hallo, {0}": "Bonjour, {0}",
      "Diese Spalte steht nur auf breiten Bildschirmen. Am Handy bleibt davon die Liste „Im ganzen Haus“.": "Cette colonne n’apparaît que sur les grands écrans. Sur un téléphone, il reste la liste « Dans toute la maison ».",
      "An den Punkten ziehen, das Auge blendet aus": "Tire sur les points pour déplacer, l’œil masque",
      "{0} ausräumen": "À vider : {0}",
      "fertig seit {0}": "terminé à {0}",
      "heute fällig": "pour aujourd’hui",
      "Akku fast leer": "Batterie presque vide",
      "{0} zeigen": "Afficher {0}",
      "Welche Sensoren dahinterstehen, stellst du in den Karteneinstellungen von Home Assistant ein.": "Tu choisis les capteurs utilisés dans les réglages de la carte dans Home Assistant.",
      "Nur wenn wichtig": "Seulement si c’est important",
      "Eigener Bereich": "Section à part",
      "Weniger": "Moins",
      "{0} mehr": "{0} de plus",
      "Zeichnung": "Dessin",
      "Hintergrund entfernen": "Supprimer l’arrière-plan",
      "Am besten ein Foto von der Seite vor einer ruhigen Fläche. Der Hintergrund wird dann von selbst entfernt.": "Le mieux : une photo de côté devant une surface unie. L’arrière-plan est alors supprimé automatiquement.",
      "Eigene Farbe": "Couleur personnalisée",
      "Das Bild konnte nicht gespeichert werden.": "L’image n’a pas pu être enregistrée.",
      "Braucht Wasser": "A besoin d’eau",
      "% feucht": "% d’humidité",
      "Verlauf der Feuchte": "Historique de l’humidité",
      "Standort": "Emplacement",
      "Kein Gerät meldet einen Akkustand.": "Aucun appareil n’indique son niveau de batterie.",
      "Frühere Warnungen": "Alertes précédentes",
      "vorbei seit {0}": "terminée depuis {0}",
      "Leeren": "Effacer",
      "Keine Hinweise": "Aucune notification",
      "draußen sind es {0}": "il fait {0} dehors",
      "Als Aufgabe zeigen": "Afficher dans « À faire »",
      "Stil, Hintergrund und was auf der Startseite steht, stellst du in den Karteneinstellungen von Home Assistant ein.": "Le style, l’arrière-plan et le contenu de l’accueil se règlent dans les réglages de la carte dans Home Assistant.",
      "Der Melder schlägt noch an. Verschwindet von selbst, sobald er ruhig ist.": "Le détecteur est toujours déclenché. Ce message disparaît tout seul dès qu’il se calme.",
      "Vorbei: {0}": "Terminé : {0}",
      "{0} ist seit {1} wieder ruhig. Steht noch unter Hinweise.": "{0} est de nouveau calme depuis {1}. Reste visible dans Notifications.",
      "Kameras schließen": "Fermer les caméras",
      "Kameras ansehen": "Voir les caméras",
      "Überall Licht an": "Allumer partout",
      "Lichtschein": "Lueur",
      "Satin": "Satin",
      "Nebelhügel": "Collines brumeuses",
      "Horizont": "Horizon",
      "Aquarell": "Aquarelle",
      "Unbewegt": "Immobile",
      "Nachtblau": "Bleu nuit",
      "Rosé": "Rosé",
      "Salbei": "Sauge",
      "Sand": "Sable",
      "Graphit": "Graphite",
      "Es gibt etwas zu tun.": "Il y a quelque chose à faire.",
      "Ein Licht ist an.": "Une lumière est allumée.",
      "Nicht alle stehen gleich.": "Ils ne sont pas tous dans la même position.",
      "Es wird geheizt oder gekühlt.": "Le chauffage ou la climatisation fonctionne.",
      "Geräte und Schalter": "Appareils et interrupteurs",
      "Etwas ist eingeschaltet.": "Quelque chose est allumé.",
      "Etwas steht offen.": "Quelque chose est ouvert.",
      "Etwas ist nicht abgeschlossen.": "Quelque chose n’est pas verrouillé.",
      "Es gibt einen Hinweis.": "Il y a une notification.",
      "Eine Pflanze braucht Wasser.": "Une plante a besoin d’eau.",
      "Einer ist fast leer.": "L’une est presque vide.",
      "Eine Kamera ist nicht erreichbar.": "Une caméra est injoignable.",
      "Heute oder morgen steht etwas an.": "Quelque chose est prévu aujourd’hui ou demain.",
      "Etwas läuft.": "Quelque chose est en lecture.",
      "Listen": "Listes",
      "Es steht etwas auf der Liste.": "Il y a quelque chose sur la liste.",
      "Etwas lädt, fährt, ist offen oder fast leer.": "Quelque chose charge, roule, est ouvert ou presque vide.",
      "Eins läuft oder ist fertig.": "L’un fonctionne ou a terminé.",
      "Stil": "Style",
      "Hintergrund (Stil Sanft)": "Arrière-plan (style Doux)",
      "Farbstimmung": "Ambiance de couleur",
      "Ruhiges nicht in einer Zeile sammeln": "Ne pas regrouper ce qui est calme sur une ligne",
      "Farbe der Rollläden": "Couleur des volets",
      "Hell": "Clair",
      "Dunkel": "Foncé",
      "Holz": "Bois",
      "Der Stil bestimmt, wie alles aussieht und welche Hintergründe es gibt. Geräte und Räume bleiben gleich.": "Le style définit l’apparence et les arrière-plans disponibles. Les appareils et les pièces restent les mêmes.",
      "Nur im Stil „Sanft“.": "Uniquement avec le style Doux.",
      "Sonst steht alles, was gerade nicht wichtig ist, hinter einer Zeile „Sonst alles ruhig“.": "Sinon, tout ce qui n’est pas important en ce moment se trouve derrière une ligne « Tout le reste est calme ».",
      "Kamera": "Caméra",
      "aus der Leiste nehmen": "retirer de la barre",
      "in die Leiste": "ajouter à la barre",
      "Licht wieder an": "Rallumer",
      "Keine Termine": "Aucun événement",
      "Alles verschieben, ein- und ausblenden": "Tout déplacer, afficher et masquer",
      "Werte auswählen": "Choisir les valeurs",
      "Draußen, Solar, Speicher und mehr": "Extérieur, solaire, batterie et plus",
      "Dieses Gerät": "Cet appareil",
      "Klingelfenster, Startseite, Effekte": "Fenêtre de sonnette, accueil, effets",
      "Sonst alles ruhig": "Tout le reste est calme",
      "Nichts offen": "Rien en attente",
      "Weiter": "Suivant",
      "Farbe oder Bild ändern": "Changer la couleur ou l’image",
      "Bild ändern": "Changer l’image",
      "Von selbst freigestellt": "Détouré automatiquement",
      "Hier klappt das nicht. Stell das Motiv vorher am Handy frei.": "Cela ne marche pas ici. Détoure d’abord le sujet sur ton téléphone.",
      "Raumtemperatur": "Température de la pièce",
      "Fast leere Akkus": "Batteries presque vides",
      "Bring dich und andere zuerst in Sicherheit und ruf dann die Feuerwehr.": "Mets-toi d’abord en sécurité avec les autres, puis appelle les pompiers.",
      "Das Gas ist giftig und nicht zu riechen. Geht sofort ins Freie und ruft dort die Feuerwehr.": "Ce gaz est toxique et inodore. Sortez immédiatement et appelez les pompiers une fois dehors.",
      "Kein Licht schalten, keine Flamme. Geht ins Freie und ruft dort Hilfe.": "Ne touchez à aucun interrupteur, pas de flamme. Sortez et appelez les secours une fois dehors.",
      "Dreh den Wasserhahn zu. Steht das Wasser hoch, geh nicht hinein, bevor der Strom aus ist.": "Ferme l’arrivée d’eau. Si l’eau est haute, n’y entre pas avant d’avoir coupé le courant.",
      "Die Alarmanlage hat ausgelöst.": "Le système d’alarme s’est déclenché.",
      "Wasser ist abgestellt": "L’eau est coupée",
      "Hauptwasser abstellen": "Couper l’eau générale",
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
      "Neues Design": "Nieuw ontwerp",
      "Details und Verlauf": "Details en geschiedenis",
      "Alle an": "Alles aan",
      "{0} von {1} an": "{0} van {1} aan",
      "Weiß": "Wit",
      "Tippe auf eine Farbe.": "Tik op een kleur.",
      "Teils offen": "Deels open",
      "Wie weit offen?": "Hoe ver open?",
      "Höhe": "Hoogte",
      "Öffnen": "Openen",
      "Anhalten": "Stoppen",
      "Bleibt offen, weil ein Fenster offen ist: {0}": "Blijft open omdat er een raam openstaat: {0}",
      "Einschalten": "Inschakelen",
      "groß anzeigen": "groot tonen",
      "Zustand": "Toestand",
      "Akku": "Accu",
      "Fertig um {0}": "Klaar om {0}",
      "Zuletzt fertig: {0}": "Laatst klaar: {0}",
      "Erledigt": "Gedaan",
      "{0}, wenn das Gerät läuft": "{0}, als het draait",
      "{0}, wenn etwas läuft": "{0}, als er iets speelt",
      "Jetzt gießen": "Nu water geven",
      "Sensor prüfen": "Sensor controleren",
      "Lernt noch": "Leert nog",
      "Gießen: {0}": "Water geven: {0}",
      "Gut": "Goed",
      "Gegossen": "Water gegeven",
      "Alle haben genug Wasser": "Alle hebben genoeg water",
      "{0} ist offen": "{0} staat open",
      "1 Pflanze gießen": "1 plant water geven",
      "{0} Pflanzen gießen": "{0} planten water geven",
      "Batterie bei {0}": "Batterij op {0}",
      "{0} schwache Batterien": "{0} zwakke batterijen",
      "Rückgängig": "Ongedaan maken",
      "Niemand zu Hause": "Niemand thuis",
      "Alle zu Hause": "Iedereen thuis",
      "{0} zu Hause": "{0} thuis",
      "{0} ist unterwegs": "{0} is onderweg",
      "{0} weitere": "Nog {0}",
      "Alles in Ordnung": "Alles in orde",
      "Draußen": "Buiten",
      "Verbrauch": "Verbruik",
      "Solarstrom über den Tag": "Zonnestroom over de dag",
      "fahren gerade": "bewegen nu",
      "nach Räumen": "per kamer",
      "{0}° im Schnitt": "{0}° gemiddeld",
      "Alles ruhig": "Alles rustig",
      "Alles zu": "Alles dicht",
      "{0} gießen": "{0} water geven",
      "Alle gut": "Allemaal goed",
      "1 Gerät fehlt": "1 apparaat ontbreekt",
      "{0} Geräte fehlen": "{0} apparaten ontbreken",
      "Alles gut": "Alles goed",
      "Mehr": "Meer",
      "Bitte lüften": "Graag luchten",
      "Gießen": "Water geven",
      "{0} läuft": "{0} aan",
      "{0} laufen": "{0} aan",
      "Heizung aus": "Verwarming uit",
      "Geräte": "Apparaten",
      "Anpassen": "Aanpassen",
      "Jetzt wichtig": "Nu belangrijk",
      "Raum anordnen": "Kamer indelen",
      "Zurück": "Terug",
      "fährt gerade": "beweegt nu",
      "Ausgeschaltet": "Uitgeschakeld",
      "Geschlossen": "Gesloten",
      "Türen und Tore": "Deuren en poorten",
      "Keine|Geräte": "Geen",
      "Bald wechseln": "Binnenkort vervangen",
      "Gefühlt {0}": "Voelt als {0}",
      "Gemessen": "Gemeten",
      "Sensoren": "Sensoren",
      "Lädt mit {0}": "Laadt met {0}",
      "Versorgt das Haus mit {0}": "Voedt het huis met {0}",
      "Ruht gerade": "In rust",
      "Alles steht schon in der Leiste": "Alles staat al in de balk",
      "Leiste bearbeiten": "Balk bewerken",
      "Auf diesem Gerät bleibt es still. Töne und das Klingelfenster kommen nur auf Dashboard-Geräten, also zum Beispiel auf dem Tablet an der Wand.": "Dit apparaat blijft stil. Geluiden en het deurbelvenster komen alleen op dashboardapparaten, bijvoorbeeld de tablet aan de muur.",
      "Dieses Gerät dazu machen": "Maak hier een dashboardapparaat van",
      "Melodien": "Melodieën",
      "Klassisch": "Klassiek",
      "So lange klingelt es": "Zo lang gaat de bel",
      "{0} Sek.": "{0} sec.",
      "Danach geht der Ton von selbst aus. Er hört sofort auf, wenn du die Tür öffnest, „Ton aus“ tippst oder das Fenster schließt.": "Daarna stopt het geluid vanzelf. Het stopt meteen als je de deur opent, op “Geluid uit” tikt of het venster sluit.",
      "Andere Töne": "Andere geluiden",
      "1 Einstellung ist hier anders": "1 instelling is hier anders",
      "{0} Einstellungen sind hier anders": "{0} instellingen zijn hier anders",
      "Angleichen": "Gelijkmaken",
      "Design": "Ontwerp",
      "Neu": "Nieuw",
      "Bisher": "Vorige",
      "Anzeige": "Weergave",
      "Vertraut": "Vertrouwd",
      "Aufbau": "Indeling",
      "Das steht oben": "Dit staat bovenaan",
      "Zusammen": "Samen",
      "Einzeln": "Apart",
      "Kameras auf der Startseite": "Camera’s op de startpagina",
      "Oben": "Boven",
      "Unten": "Onder",
      "Geräte auf der Startseite": "Apparaten op de startpagina",
      "Nur auf diesem Gerät": "Alleen op dit apparaat",
      "Klingelfenster, Töne und die Uhr im Ruhezustand": "Deurbelvenster, geluiden en de klok in rust",
      "Alles Weitere, zum Beispiel Hintergrund, Räume und Sensoren, steht in den Karteneinstellungen von Home Assistant.": "Al het andere, zoals achtergrond, kamers en sensoren, staat in de kaartinstellingen van Home Assistant.",
      "In der Leiste": "In de balk",
      "Unter „Mehr“": "Onder “Meer”",
      "Wer zu Hause ist": "Wie er thuis is",
      "Offene Fenster, Türen und Tore": "Open ramen, deuren en poorten",
      "Geräte, die fertig sind oder Hilfe brauchen": "Apparaten die klaar zijn of hulp nodig hebben",
      "Pflanzen, die Wasser brauchen": "Planten die water nodig hebben",
      "Abgelaufene Timer": "Afgelopen timers",
      "Schwache Batterien": "Zwakke batterijen",
      "Verfügbare Updates": "Beschikbare updates",
      "Medien": "Media",
      "Sicherheit": "Beveiliging",
      "Pflanzen": "Planten",
      "Vibraphon": "Vibrafoon",
      "Helle Melodie, leicht und luftig": "Heldere melodie, licht en luchtig",
      "Spieluhr": "Muziekdoos",
      "Schwanensee von Tschaikowski": "Het Zwanenmeer van Tsjaikovski",
      "Kalimba": "Kalimba",
      "Ruhige Melodie": "Rustige melodie",
      "Kalimba kurz": "Kalimba kort",
      "Sieben Töne": "Zeven tonen",
      "Gitarre": "Gitaar",
      "Kurzer, fröhlicher Lauf": "Kort, vrolijk loopje",
      "Klassischer Türgong": "Klassieke deurgong",
      "Dreiklang": "Drieklank",
      "Drei Töne einer Sprechanlage": "Drie tonen van een intercom",
      "Gerät fertig": "Apparaat klaar",
      "Hinweis": "Melding",
      "Tischglocke": "Tafelbel",
      "Rauchmelder": "Rookmelder",
      "Kerzenlicht": "Kaarslicht",
      "Warmweiß": "Warm wit",
      "Neutralweiß": "Neutraal wit",
      "Kaltweiß": "Koel wit",
      "Welchen Favoriten ersetzen?": "Welke favoriet vervangen?",
      "Pause": "Pauze",
      "Zur Station": "Naar het station",
      "Licht an|Knopf": "Licht aan",
      "Licht": "Licht",
      "Tore": "Poorten",
      "Musik": "Muziek",
      "Weiteres": "Overige",
      "Helfer": "Helpers",
      "Sonstiges": "Overig",
      "Jetzt": "Nu",
      "Heute bisher": "Vandaag tot nu",
      "Wird gerade eingespeist": "Nu teruggeleverd",
      "Heute eingespeist": "Vandaag teruggeleverd",
      "Geladen": "Geladen",
      "Entnommen": "Ontladen",
      "Gerade aus dem Netz": "Nu van het net",
      "Heute aus dem Netz": "Vandaag van het net",
      "Einzelbilder": "Losse beelden",
      "{0} aus": "{0} uit",
      "{0} an|Licht": "{0} aan",
      "Ton aus": "Geluid uit",
      "Ton ist aus": "Geluid is uit",
      "anhören": "beluisteren",
      "Hier anders": "Hier anders",
      "Nur hier": "Alleen hier",
      "Alle Geräte": "Alle apparaten",
      "Nur dieses": "Alleen dit",
      "Gilt im ganzen Haus. Ändern können das nur Administratoren.": "Geldt voor het hele huis. Alleen beheerders kunnen dit wijzigen.",
      "Gilt nur auf diesem Gerät. Alles andere kommt von „Alle Geräte“.": "Geldt alleen op dit apparaat. De rest komt van “Alle apparaten”.",
      "Startseite anordnen": "Startpagina indelen",
      "Klingelton und Lautstärke": "Beltoon en volume",
      "weiter nach vorn": "naar voren",
      "weiter nach hinten": "naar achteren",
      "Die Leiste ist voll. Nimm erst etwas heraus.": "De balk is vol. Haal er eerst iets uit.",
      "In die Leiste passen bis zu vier Bereiche.": "In de balk passen maximaal vier onderdelen.",
      "Licht im Klingelfenster": "Licht in het deurbelvenster",
      "{0} unterwegs|Personen": "{0} onderweg",
      "{0} unbekannt": "{0} onbekend",
      "Alle Kameras": "Alle camera's",
      "Alle ansehen": "Alles bekijken",
      "Keine Termine in den nächsten 60 Tagen.": "Geen afspraken in de komende 60 dagen.",
      "Im bisherigen Design kommst du über „Anordnen“ und „Neues Design“ wieder hierher.": "In het vorige ontwerp kom je hier terug via ‘Indelen’ en ‘Nieuw ontwerp’.",
      "Ein- und ausblenden": "Tonen en verbergen",
      "Bereiche": "Onderdelen",
      "Was soll in der Hausansicht zu sehen sein? Gilt für alle Geräte. Warnungen erscheinen trotzdem.": "Wat moet het huisoverzicht tonen? Geldt voor alle apparaten. Waarschuwingen verschijnen toch.",
      "Farbwelt": "Kleurenpalet",
      "Eigene Farben": "Eigen kleuren",
      "Nordlicht": "Noorderlicht",
      "Abendrot": "Avondrood",
      "Ozean": "Oceaan",
      "Wald": "Bos",
      "Beere": "Bes",
      "Glut": "Gloed",
      "Das bisherige Aussehen, unverändert": "Het vertrouwde uiterlijk, ongewijzigd",
      "Ruhige Pastellfarben und gezeichnete Geräte": "Rustige pasteltinten en getekende apparaten",
      "Startseite: Was ist zu sehen? (Stil Sanft)": "Startpagina: wat is te zien? (stijl Zacht)",
      "Wichtig heißt: {0}": "Belangrijk betekent: {0}",
      "Lampen einzeln": "Lampen apart",
      "Rollladen": "Rolluik",
      "Halb": "Half",
      "in einem Raum": "in één kamer",
      "in {0} Räumen": "in {0} kamers",
      "Keine|Hinweise": "Geen",
      "Eine braucht Wasser": "Eén heeft water nodig",
      "{0} brauchen Wasser": "{0} hebben water nodig",
      "{0} fast leer": "{0} bijna leeg",
      "Leer": "Leeg",
      "Aufgaben": "Taken",
      "Szenen und Schnellzugriff": "Scènes en snelkoppelingen",
      "Autos und Roboter": "Auto’s en robots",
      "Im ganzen Haus": "In het hele huis",
      "Alle {0}|Kameras": "Alle {0}",
      "Musik und Fernseher": "Muziek en tv",
      "Licht in einem Raum": "Licht aan in één kamer",
      "Licht in {0} Räumen": "Licht aan in {0} kamers",
      "Hallo, {0}": "Hallo, {0}",
      "Diese Spalte steht nur auf breiten Bildschirmen. Am Handy bleibt davon die Liste „Im ganzen Haus“.": "Deze kolom staat alleen op brede schermen. Op een telefoon blijft de lijst ‘In het hele huis’ over.",
      "An den Punkten ziehen, das Auge blendet aus": "Sleep aan de puntjes, het oog verbergt",
      "{0} ausräumen": "{0} leegmaken",
      "fertig seit {0}": "klaar sinds {0}",
      "heute fällig": "vandaag te doen",
      "Akku fast leer": "Batterij bijna leeg",
      "{0} zeigen": "{0} tonen",
      "Welche Sensoren dahinterstehen, stellst du in den Karteneinstellungen von Home Assistant ein.": "Welke sensoren hierbij horen, stel je in bij de kaartinstellingen van Home Assistant.",
      "Nur wenn wichtig": "Alleen als het belangrijk is",
      "Eigener Bereich": "Eigen onderdeel",
      "Weniger": "Minder",
      "{0} mehr": "Nog {0}",
      "Zeichnung": "Tekening",
      "Hintergrund entfernen": "Achtergrond verwijderen",
      "Am besten ein Foto von der Seite vor einer ruhigen Fläche. Der Hintergrund wird dann von selbst entfernt.": "Het best is een foto van opzij voor een effen vlak. De achtergrond wordt dan vanzelf verwijderd.",
      "Eigene Farbe": "Eigen kleur",
      "Das Bild konnte nicht gespeichert werden.": "De afbeelding kon niet worden opgeslagen.",
      "Braucht Wasser": "Heeft water nodig",
      "% feucht": "% vochtig",
      "Verlauf der Feuchte": "Verloop van de vochtigheid",
      "Standort": "Locatie",
      "Kein Gerät meldet einen Akkustand.": "Geen apparaat meldt een batterijniveau.",
      "Frühere Warnungen": "Eerdere waarschuwingen",
      "vorbei seit {0}": "voorbij sinds {0}",
      "Leeren": "Wissen",
      "Keine Hinweise": "Geen meldingen",
      "draußen sind es {0}": "buiten is het {0}",
      "Als Aufgabe zeigen": "Als taak tonen",
      "Stil, Hintergrund und was auf der Startseite steht, stellst du in den Karteneinstellungen von Home Assistant ein.": "Stijl, achtergrond en wat er op de startpagina staat, stel je in bij de kaartinstellingen van Home Assistant.",
      "Der Melder schlägt noch an. Verschwindet von selbst, sobald er ruhig ist.": "De melder gaat nog af. Dit verdwijnt vanzelf zodra hij stil is.",
      "Vorbei: {0}": "Voorbij: {0}",
      "{0} ist seit {1} wieder ruhig. Steht noch unter Hinweise.": "{0} is sinds {1} weer rustig. Staat nog bij Meldingen.",
      "Kameras schließen": "Camera’s sluiten",
      "Kameras ansehen": "Camera’s bekijken",
      "Überall Licht an": "Overal licht aan",
      "Lichtschein": "Lichtschijn",
      "Satin": "Satijn",
      "Nebelhügel": "Mistige heuvels",
      "Horizont": "Horizon",
      "Aquarell": "Aquarel",
      "Unbewegt": "Stilstaand",
      "Nachtblau": "Nachtblauw",
      "Rosé": "Rosé",
      "Salbei": "Salie",
      "Sand": "Zand",
      "Graphit": "Grafiet",
      "Es gibt etwas zu tun.": "Er is iets te doen.",
      "Ein Licht ist an.": "Er brandt een lamp.",
      "Nicht alle stehen gleich.": "Ze staan niet allemaal gelijk.",
      "Es wird geheizt oder gekühlt.": "Er wordt verwarmd of gekoeld.",
      "Geräte und Schalter": "Apparaten en schakelaars",
      "Etwas ist eingeschaltet.": "Er staat iets aan.",
      "Etwas steht offen.": "Er staat iets open.",
      "Etwas ist nicht abgeschlossen.": "Iets is niet op slot.",
      "Es gibt einen Hinweis.": "Er is een melding.",
      "Eine Pflanze braucht Wasser.": "Een plant heeft water nodig.",
      "Einer ist fast leer.": "Er is er één bijna leeg.",
      "Eine Kamera ist nicht erreichbar.": "Een camera is niet bereikbaar.",
      "Heute oder morgen steht etwas an.": "Er staat vandaag of morgen iets gepland.",
      "Etwas läuft.": "Er speelt iets.",
      "Listen": "Lijsten",
      "Es steht etwas auf der Liste.": "Er staat iets op de lijst.",
      "Etwas lädt, fährt, ist offen oder fast leer.": "Er laadt of rijdt iets, of iets is open of bijna leeg.",
      "Eins läuft oder ist fertig.": "Er draait er één of is er één klaar.",
      "Stil": "Stijl",
      "Hintergrund (Stil Sanft)": "Achtergrond (stijl Zacht)",
      "Farbstimmung": "Kleurstemming",
      "Ruhiges nicht in einer Zeile sammeln": "Rustige onderwerpen niet op één regel verzamelen",
      "Farbe der Rollläden": "Kleur van de rolluiken",
      "Hell": "Licht",
      "Dunkel": "Donker",
      "Holz": "Hout",
      "Der Stil bestimmt, wie alles aussieht und welche Hintergründe es gibt. Geräte und Räume bleiben gleich.": "De stijl bepaalt hoe alles eruitziet en welke achtergronden er zijn. Apparaten en kamers blijven gelijk.",
      "Nur im Stil „Sanft“.": "Alleen in de stijl Zacht.",
      "Sonst steht alles, was gerade nicht wichtig ist, hinter einer Zeile „Sonst alles ruhig“.": "Anders staat alles wat nu niet belangrijk is achter één regel ‘Verder alles rustig’.",
      "Kamera": "Camera",
      "aus der Leiste nehmen": "uit de balk halen",
      "in die Leiste": "in de balk zetten",
      "Licht wieder an": "Licht weer aan",
      "Keine Termine": "Geen afspraken",
      "Alles verschieben, ein- und ausblenden": "Alles verplaatsen, tonen en verbergen",
      "Werte auswählen": "Waarden kiezen",
      "Draußen, Solar, Speicher und mehr": "Buiten, zon, batterij en meer",
      "Dieses Gerät": "Dit apparaat",
      "Klingelfenster, Startseite, Effekte": "Deurbelvenster, startpagina, effecten",
      "Sonst alles ruhig": "Verder alles rustig",
      "Nichts offen": "Niets open",
      "Weiter": "Verder",
      "Farbe oder Bild ändern": "Kleur of afbeelding wijzigen",
      "Bild ändern": "Afbeelding wijzigen",
      "Von selbst freigestellt": "Automatisch vrijgemaakt",
      "Hier klappt das nicht. Stell das Motiv vorher am Handy frei.": "Dat lukt hier niet. Maak het onderwerp eerst op je telefoon vrij.",
      "Raumtemperatur": "Kamertemperatuur",
      "Fast leere Akkus": "Bijna lege batterijen",
      "Bring dich und andere zuerst in Sicherheit und ruf dann die Feuerwehr.": "Breng eerst jezelf en anderen in veiligheid en bel dan de brandweer.",
      "Das Gas ist giftig und nicht zu riechen. Geht sofort ins Freie und ruft dort die Feuerwehr.": "Het gas is giftig en niet te ruiken. Ga meteen naar buiten en bel daar de brandweer.",
      "Kein Licht schalten, keine Flamme. Geht ins Freie und ruft dort Hilfe.": "Geen licht schakelen, geen vuur. Ga naar buiten en bel daar om hulp.",
      "Dreh den Wasserhahn zu. Steht das Wasser hoch, geh nicht hinein, bevor der Strom aus ist.": "Draai de kraan dicht. Staat het water hoog, ga er dan niet in voordat de stroom uit is.",
      "Die Alarmanlage hat ausgelöst.": "Het alarmsysteem is afgegaan.",
      "Wasser ist abgestellt": "Water is afgesloten",
      "Hauptwasser abstellen": "Hoofdkraan afsluiten",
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
    leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-4 14-11 14-1.500 0-3 0-3 0zM5 19c2-4 5-7 9-9"/>',
    dots3: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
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
    auf: '<path d="m6 15 6-6 6 6"/>',
    zu: '<path d="m6 9 6 6 6-6"/>',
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
    // Stil „Sanft“: a und b sind die Lichtfarben der Stimmung, c der dunkle Grund. Alles bewegt sich nur ganz langsam.
    schein: `float g2(vec2 p,vec2 o,float s){vec2 d=p-o;return exp(-dot(d,d)*s);}
vec3 scene(vec2 u,float q){vec2 p=vec2(u.x*q,u.y);
float A=g2(p,vec2(q*(.16+.12*sin(t*.050)),1.0+.12*sin(t*.037)),1.5),B=g2(p,vec2(q*(.9+.1*cos(t*.043)),.8+.16*sin(t*.051+1.)),1.7),C=g2(p,vec2(q*(.5+.3*sin(t*.031+2.)),-.02+.12*cos(t*.04)),2.2);
return c+a*A*.8*k+b*B*.78*k+mix(a,b,.5)*C*.34*k;}`,
    satin: `vec3 scene(vec2 u,float q){vec2 p=(u-.5)*vec2(q,1.);p=mat2(.82,-.57,.57,.82)*p;
float w=p.x*1.1+.34*sin(p.y*1.5+t*.05)+.55*(m(p*.75+vec2(t*.016,-t*.012))-.5);float f=.5+.5*sin(w*5.2+t*.05);float z=.5+.5*sin(w*10.4+2.*m(p+t*.02)+1.);
vec3 l=mix(a,b,smoothstep(-.6,.6,p.y+.3*p.x));return c+l*(.12+.58*pow(f,2.4)*(.75+.25*z))*k+l*pow(f,14.)*.2*k;}`,
    nebel: `vec3 scene(vec2 u,float q){float x=u.x*max(q,.7);vec3 l=mix(a,b,u.x);vec3 o=mix(l*1.15*k,c,smoothstep(.3,1.1,u.y+.1*(n(vec2(x*.8+t*.01,1.))-.5)));
for(int i=0;i<4;i++){float f=float(i);float e=.52-.125*f+.17*(m(vec2(x*(.9+.35*f)+f*7.3,f*3.1))-.5);float d=e-u.y;
vec3 w=mix(l*.72*k,c*.62,.18+.27*f);w+=l*.34*k*smoothstep(.0,.2,d)*(.4+.9*n(vec2(x*1.6+t*(.02+.008*f)+f*4.,u.y*5.)));o=mix(o,w,smoothstep(0.,.006,d));}return o;}`,
    bogen: `vec3 scene(vec2 u,float q){vec2 p=vec2((u.x-.5)*q,u.y);float R=1.9+q*.35;float d=length(p-vec2(.1*q*sin(t*.02),.3-R))-R;float s=exp(-pow(abs(u.x-.5-.16*sin(t*.03))*1.9,2.));
float y=n(vec2(p.x*2.2+t*.05,t*.03));vec3 o=c;if(d>0.)o+=a*exp(-d*5.5)*(.55+.8*s)*k*(.75+.5*y)+b*exp(-d*1.7)*.75*k*(.5+.6*s);else o=c*.55+b*exp(d*9.)*.3*s*k;
return o+mix(a,b,.3)*1.5*exp(-abs(d)*120.)*s*k;}`,
    aquarell: `vec3 scene(vec2 u,float q){vec2 p=u*vec2(q,1.)*1.15;vec2 w=vec2(m(p+vec2(t*.013,4.)),m(p+vec2(7.,-t*.011)));float f=m(p*1.1+2.6*w),h2=m(p*.8+1.9*w.yx+3.);
f=smoothstep(.28,.78,f);h2=smoothstep(.3,.8,h2);return c+a*f*f*1.05*k+b*h2*h2*.95*k+mix(a,b,.5)*.35*k*smoothstep(.42,.5,f)*(1.-smoothstep(.5,.62,f));}`,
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
  // Fertig abgestimmte Farben für Verlauf und bewegte Hintergründe
  const WELT = { nord: [[38, 166, 140], [44, 110, 178], [104, 78, 168]], abend: [[196, 84, 58], [158, 54, 84], [92, 48, 104]], ozean: [[24, 120, 160], [28, 78, 146], [30, 142, 150]], wald: [[52, 128, 84], [34, 96, 92], [122, 138, 62]], beere: [[150, 52, 112], [98, 54, 146], [52, 62, 140]], glut: [[204, 112, 46], [170, 62, 40], [112, 42, 52]] };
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


  // ---------------------------------------------------------------- Neues Design (1.3)
  // Alles hierfür beginnt mit „_n“ oder „n-“. Das bisherige Design bleibt daneben unverändert bestehen.
  const EIGEN = "raum-dashboard:eigen", TIMER_AB = new Map();
  const UI = { design: "alt", ans: "", kam: "auto", per: "", mal: 10, bar: ["lights", "covers", "scenes", "climate"], "m:ups": false, "m:bat": false };
  const MELD = { who: "Wer zu Hause ist", win: "Offene Fenster, Türen und Tore", ger: "Geräte, die fertig sind oder Hilfe brauchen", pfl: "Pflanzen, die Wasser brauchen", tim: "Abgelaufene Timer", out: "Nicht erreichbare Geräte", bat: "Schwache Batterien", ups: "Verfügbare Updates" };
  const BEREICH = { lights: ["Lichter", "bulb"], covers: ["Rollläden", "blind"], scenes: ["Szenen", "spark"], climate: ["Klima", "thermo"], media: ["Medien", "music"], geraete: ["Geräte", "robot"], sich: ["Sicherheit", "shield"], pflanzen: ["Pflanzen", "leaf"], switches: ["Schalter", "plug"], zustand: ["Zustand", "check"] };
  // Echte Aufnahmen, gemeinfrei (CC0). Name: [Titel, Beschreibung, Abstand der Wiederholung in Sekunden, Anschläge je Durchgang, Lautstärke]
  const REC = {
    vibraphon: ["Vibraphon", "Helle Melodie, leicht und luftig", 10.2], spieluhr: ["Spieluhr", "Schwanensee von Tschaikowski", 12.4], kalimba: ["Kalimba", "Ruhige Melodie", 7.2, [0], 1.3], kalimba2: ["Kalimba kurz", "Sieben Töne", 5, [0], 1.3], gitarre: ["Gitarre", "Kurzer, fröhlicher Lauf", 3.3],
    klassisch: ["Ding-Dong", "Klassischer Türgong", 3.3], dreiklang: ["Dreiklang", "Drei Töne einer Sprechanlage", 3.4],
    fertig: ["Gerät fertig", "Kalimba", 0, [0], 1.2], tresen: ["Hinweis", "Tischglocke", 0], melder: ["Warnung", "Rauchmelder", 0, [0, 0.7, 1.4]],
  };
  const KLINGT = new Map(); // fertig geladene Aufnahmen
  // Weißtöne und Farben als „r,g,b“. Auf dem Regler steht dunkle Schrift: Kräftige Farben werden aufgehellt, bis sie lesbar bleibt.
  const KELVIN = [[2000, 255, 196, 128], [2700, 255, 219, 164], [4000, 255, 242, 224], [6500, 222, 233, 255]];
  const kelvin = (k) => { let i = KELVIN.findIndex((q) => q[0] >= k); i = Math.max(1, i < 0 ? 3 : i); const a = KELVIN[i - 1], b = KELVIN[i], p = Math.max(0, Math.min(1, (k - a[0]) / (b[0] - a[0]))); return [1, 2, 3].map((n) => Math.round(a[n] + (b[n] - a[n]) * p)); };
  const echt = (x) => { const [a, b] = x.slice(1).split(",").map(Number); return x[0] === "k" ? kelvin(a) : rgb(a, b).map(Math.round); };
  const hell = (x) => { let q = echt(x); const y = () => q.reduce((s, v, i) => s + (v / 255) ** 2.2 * [0.2126, 0.7152, 0.0722][i], 0); while (y() < 0.42) q = q.map((v) => v + (255 - v) * 0.06); return q.map(Math.round).join(); };
  // ---------------------------------------------------------------- Stil „Sanft“
  // Hintergründe und Farbstimmungen gehören zum Stil: a und b sind das Licht, c der Grund.
  const GRUND = [["schein", "Lichtschein"], ["satin", "Satin"], ["nebel", "Nebelhügel"], ["bogen", "Horizont"], ["aquarell", "Aquarell"], ["still", "Unbewegt"]];
  const STIMMUNG = { nacht: ["Nachtblau", "#2b3a52", "#3a3150", "#0f1219"], rose: ["Rosé", "#573641", "#3d2e4c", "#141015"], salbei: ["Salbei", "#2d4a41", "#2a3d4d", "#0e1413"], sand: ["Sand", "#58462f", "#4a3530", "#14110e"], graphit: ["Graphit", "#363c47", "#282d36", "#101217"] };
  const WANN = { tun: ["Aufgaben", "Es gibt etwas zu tun."], licht: ["Lichter", "Ein Licht ist an."], rollo: ["Rollläden", "Nicht alle stehen gleich."], klima: ["Klima", "Es wird geheizt oder gekühlt."], schalter: ["Geräte und Schalter", "Etwas ist eingeschaltet."], fenster: ["Fenster und Türen", "Etwas steht offen."], sicher: ["Sicherheit", "Etwas ist nicht abgeschlossen."], hinweis: ["Hinweise", "Es gibt einen Hinweis."], pflanzen: ["Pflanzen", "Eine Pflanze braucht Wasser."], akku: ["Akkus", "Einer ist fast leer."], kam: ["Kameras", "Eine Kamera ist nicht erreichbar."], ter: ["Termine", "Heute oder morgen steht etwas an."], mus: ["Musik und Fernseher", "Etwas läuft."], listen: ["Listen", "Es steht etwas auf der Liste."], fahr: ["Autos und Roboter", "Etwas lädt, fährt, ist offen oder fast leer."], haushalt: ["Haushaltsgeräte", "Eins läuft oder ist fertig."] };
  const LACK = { "Weiß": "#eceff2", Silber: "#a9b2bc", Grau: "#626b77", Schwarz: "#2a2f38", Blau: "#3f6fa8", Rot: "#b23a40", "Grün": "#4d7561", Gelb: "#e0b04c" };
  const ALARME = "raum-dashboard:alarme";
  // Zeichnungen. Beim Auto steht §i für die Kennung und §l für den Lack.
  const S_WAGEN = "<svg class=\"s-auto\" viewBox=\"-30 0 500 213\" aria-hidden=\"true\"><defs><linearGradient id=\"ko-§i\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".62\"/><stop offset=\".2\" stop-color=\"#fff\" stop-opacity=\".2\"/><stop offset=\".46\" stop-color=\"#fff\" stop-opacity=\".07\"/><stop offset=\".6\" stop-color=\"#000\" stop-opacity=\".08\"/><stop offset=\".84\" stop-color=\"#000\" stop-opacity=\".42\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\".7\"/></linearGradient><linearGradient id=\"gl-§i\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#7f95a8\"/><stop offset=\".35\" stop-color=\"#3f4f5e\"/><stop offset=\"1\" stop-color=\"#1b242e\"/></linearGradient><linearGradient id=\"rl-§i\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ee4a4d\"/><stop offset=\"1\" stop-color=\"#86141c\"/></linearGradient><radialGradient id=\"sc-§i\"><stop offset=\"0\" stop-color=\"#000\" stop-opacity=\".75\"/><stop offset=\".7\" stop-color=\"#000\" stop-opacity=\".45\"/><stop offset=\"1\" stop-color=\"#000\" stop-opacity=\"0\"/></radialGradient><clipPath id=\"cl-§i\"><path d=\"M10 183Q3 179 2,160C2.2 155.5 1.2 142.0 3 135C4.8 128.0 2.8 126.2 12 121C21.2 115.8 37.4 110.3 54 106C70.6 101.7 82.4 106.4 104 97C125.6 87.6 149.9 63.4 174 54C198.1 44.6 210.6 46.1 238 45C265.4 43.9 297.2 44.9 326 48C354.8 51.1 380.4 53.5 398 62C415.6 70.5 417.5 84.9 424 95C430.5 105.1 432.2 106.7 434 118C435.8 129.3 434.0 150.8 434 158Q437 179 430 183Z\"/></clipPath><clipPath id=\"cg-§i\"><path d=\"M121,97C127.0 93.3 169.1 64.4 181 60C192.9 55.6 225.3 53.4 240 53C254.7 52.6 314.6 54.4 328 56C341.4 57.6 367.2 65.5 374 69C380.8 72.5 393.8 88.8 396 91Z\"/></clipPath></defs><ellipse cx=\"220\" cy=\"204\" rx=\"228\" ry=\"8\" fill=\"url(#sc-§i)\"/><path d=\"M10 183Q3 179 2,160C2.2 155.5 1.2 142.0 3 135C4.8 128.0 2.8 126.2 12 121C21.2 115.8 37.4 110.3 54 106C70.6 101.7 82.4 106.4 104 97C125.6 87.6 149.9 63.4 174 54C198.1 44.6 210.6 46.1 238 45C265.4 43.9 297.2 44.9 326 48C354.8 51.1 380.4 53.5 398 62C415.6 70.5 417.5 84.9 424 95C430.5 105.1 432.2 106.7 434 118C435.8 129.3 434.0 150.8 434 158Q437 179 430 183Z\" fill=\"§l\"/><path d=\"M10 183Q3 179 2,160C2.2 155.5 1.2 142.0 3 135C4.8 128.0 2.8 126.2 12 121C21.2 115.8 37.4 110.3 54 106C70.6 101.7 82.4 106.4 104 97C125.6 87.6 149.9 63.4 174 54C198.1 44.6 210.6 46.1 238 45C265.4 43.9 297.2 44.9 326 48C354.8 51.1 380.4 53.5 398 62C415.6 70.5 417.5 84.9 424 95C430.5 105.1 432.2 106.7 434 118C435.8 129.3 434.0 150.8 434 158Q437 179 430 183Z\" fill=\"url(#ko-§i)\"/><g clip-path=\"url(#cl-§i)\"><path d=\"M0 122C132 113 308 115 440 125V160C308 153 132 155 0 160Z\" fill=\"#000\" opacity=\"0.17\"/><path d=\"M14 120C110 102 308 102 434 111\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".55\" stroke-width=\"2\"/><path d=\"M14 123C110 106 308 106 434 115\" fill=\"none\" stroke=\"#000\" stroke-opacity=\".28\" stroke-width=\"3\"/><path d=\"M130 158Q220 152 311 158\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".32\" stroke-width=\"2.50\"/><path d=\"M0 171H440V213H0z\" fill=\"#14181e\"/><path d=\"M0 171H440\" stroke=\"#fff\" stroke-opacity=\".16\" stroke-width=\"1\"/><path d=\"M0 153L42 159V172H0z\" fill=\"#12161b\" opacity=\"0.9\"/><path d=\"M4 164h26\" stroke=\"#4e5863\" stroke-width=\"1.50\"/><path d=\"M440 158L399 163V172H440z\" fill=\"#12161b\" opacity=\".85\"/><path d=\"M60 121Q72.6 98 123 95\" fill=\"none\" stroke=\"#000\" stroke-opacity=\".38\" stroke-width=\"1.50\"/><path d=\"M104,97C116.6 89.3 149.9 63.4 174 54C198.1 44.6 210.6 46.1 238 45C265.4 43.9 310.2 47.5 326 48\" transform=\"translate(0 3)\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".7\" stroke-width=\"2.50\"/><circle cx=\"87\" cy=\"170\" r=\"41\" fill=\"#07090c\"/><circle cx=\"87\" cy=\"170\" r=\"40\" fill=\"#07090c\"/><path d=\"M45 167A42 42 0 0 1 129 167\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".3\" stroke-width=\"1.50\"/><circle cx=\"354\" cy=\"170\" r=\"41\" fill=\"#07090c\"/><circle cx=\"354\" cy=\"170\" r=\"40\" fill=\"#07090c\"/><path d=\"M312 167A42 42 0 0 1 396 167\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".3\" stroke-width=\"1.50\"/><path d=\"M0 140L36 132Q58 125 62 118Q30 119 0 126Z\" fill=\"#1a2028\"/><path d=\"M4 136L35 129Q46 125 56 120\" fill=\"none\" stroke=\"#f7fbff\" stroke-width=\"2.60\"/><circle cx=\"19\" cy=\"128\" r=\"3.60\" fill=\"#b9cad8\"/><circle cx=\"31\" cy=\"125\" r=\"3.20\" fill=\"#b9cad8\"/><circle cx=\"18\" cy=\"127\" r=\"1.30\" fill=\"#fff\"/><path d=\"M442 94L408 97Q394 102 402 108L442 114Z\" fill=\"url(#rl-§i)\"/><path d=\"M402 102L442 103\" stroke=\"#ffb3ac\" stroke-width=\"1.80\"/></g><path d=\"M121,97C127.0 93.3 169.1 64.4 181 60C192.9 55.6 225.3 53.4 240 53C254.7 52.6 314.6 54.4 328 56C341.4 57.6 367.2 65.5 374 69C380.8 72.5 393.8 88.8 396 91Z\" fill=\"url(#gl-§i)\"/><g clip-path=\"url(#cg-§i)\"><g fill=\"#0b0f14\" opacity=\".82\"><rect x=\"204\" y=\"78\" width=\"15\" height=\"13\" rx=\"5\"/><path d=\"M199 103l3 -11q12-7 21 0l3 11z\"/><rect x=\"300\" y=\"78\" width=\"15\" height=\"13\" rx=\"5\"/><path d=\"M295 103l3 -11q12-7 21 0l3 11z\"/><path d=\"M0 92H440V101H0z\"/><path d=\"M169 95l12-13\" stroke=\"#0b0f14\" stroke-width=\"4\" stroke-linecap=\"round\"/></g><path d=\"M189 49h30L193 100h-30zM229 49h10L213 100h-10z\" fill=\"#fff\" opacity=\".17\"/><path d=\"M264 49h44l-34 108h-44z\" fill=\"#fff\" opacity=\".08\"/><path d=\"M238 100L234 49\" stroke=\"#090c10\" stroke-width=\"9\"/><path d=\"M362 100L352 49\" stroke=\"#090c10\" stroke-width=\"5\"/></g><path d=\"M121,97C127.0 93.3 169.1 64.4 181 60C192.9 55.6 225.3 53.4 240 53C254.7 52.6 314.6 54.4 328 56C341.4 57.6 367.2 65.5 374 69C380.8 72.5 393.8 88.8 396 91Z\" fill=\"none\" stroke=\"#090c10\" stroke-width=\"3.50\" stroke-linejoin=\"round\"/><path d=\"M121 99L396 93\" stroke=\"#d5dbe1\" stroke-width=\"2\" stroke-linecap=\"round\"/><path d=\"M320 49q8-9 13-9l3 12z\" fill=\"#15191f\"/><path d=\"M134 99C127 117 127 145 129.8 165\" fill=\"none\" stroke=\"#000\" stroke-opacity=\".5\" stroke-width=\"1.5\"/><path d=\"M135.6 99C128.6 117 128.6 145 131.4 165\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".22\" stroke-width=\"1\"/><path d=\"M237 99C238 117 238 145 237.6 165\" fill=\"none\" stroke=\"#000\" stroke-opacity=\".5\" stroke-width=\"1.5\"/><path d=\"M238.6 99C239.6 117 239.6 145 239.2 165\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".22\" stroke-width=\"1\"/><path d=\"M348 99C344 117 311 136 308 163\" fill=\"none\" stroke=\"#000\" stroke-opacity=\".5\" stroke-width=\"1.50\"/><ellipse cx=\"215\" cy=\"112\" rx=\"10\" ry=\"4\" fill=\"#000\" opacity=\".22\"/><rect x=\"204\" y=\"109\" width=\"23\" height=\"4.60\" rx=\"2.30\" fill=\"§l\"/><rect x=\"204\" y=\"109\" width=\"23\" height=\"1.70\" rx=\".8\" fill=\"#fff\" opacity=\".6\"/><ellipse cx=\"329\" cy=\"112\" rx=\"10\" ry=\"4\" fill=\"#000\" opacity=\".22\"/><rect x=\"318\" y=\"109\" width=\"23\" height=\"4.60\" rx=\"2.30\" fill=\"§l\"/><rect x=\"318\" y=\"109\" width=\"23\" height=\"1.70\" rx=\".8\" fill=\"#fff\" opacity=\".6\"/><rect x=\"360\" y=\"106\" width=\"15\" height=\"14\" rx=\"4\" fill=\"none\" stroke=\"#000\" stroke-opacity=\".32\" stroke-width=\"1.30\"/><path d=\"M136 96q-4-17-18-15q-9 2-7 9q2 7 25 6z\" fill=\"§l\"/><path d=\"M134 96q-20 1-23-6q0 7 5 8q8 1 18 0z\" fill=\"#0b0e12\" opacity=\".75\"/><path d=\"M114 85q7-4 14 0\" stroke=\"#fff\" stroke-opacity=\".6\" stroke-width=\"1.50\" fill=\"none\"/><g transform=\"translate(87 170)\" stroke-linecap=\"round\"><circle r=\"35\" fill=\"#14171c\"/><circle r=\"33.3\" fill=\"none\" stroke=\"#343a43\" stroke-width=\"1.2\"/><circle r=\"27.3\" fill=\"#0b0d11\"/><circle r=\"17.5\" fill=\"#59616c\"/><circle r=\"16.1\" fill=\"none\" stroke=\"#7b848f\" stroke-width=\"1.1\"/><g transform=\"rotate(0.0)\"><path d=\"M-3.5 -3.5L-6.0 -25.2M3.5 -3.5L6.0 -25.2\" stroke=\"#e4e8ed\" stroke-width=\"3.5\"/><path d=\"M-1.8 -4.9L-4.2 -24.5\" stroke=\"#8e97a3\" stroke-width=\"1.1\"/></g><g transform=\"rotate(72.0)\"><path d=\"M-3.5 -3.5L-6.0 -25.2M3.5 -3.5L6.0 -25.2\" stroke=\"#e4e8ed\" stroke-width=\"3.5\"/><path d=\"M-1.8 -4.9L-4.2 -24.5\" stroke=\"#8e97a3\" stroke-width=\"1.1\"/></g><g transform=\"rotate(144.0)\"><path d=\"M-3.5 -3.5L-6.0 -25.2M3.5 -3.5L6.0 -25.2\" stroke=\"#e4e8ed\" stroke-width=\"3.5\"/><path d=\"M-1.8 -4.9L-4.2 -24.5\" stroke=\"#8e97a3\" stroke-width=\"1.1\"/></g><g transform=\"rotate(216.0)\"><path d=\"M-3.5 -3.5L-6.0 -25.2M3.5 -3.5L6.0 -25.2\" stroke=\"#e4e8ed\" stroke-width=\"3.5\"/><path d=\"M-1.8 -4.9L-4.2 -24.5\" stroke=\"#8e97a3\" stroke-width=\"1.1\"/></g><g transform=\"rotate(288.0)\"><path d=\"M-3.5 -3.5L-6.0 -25.2M3.5 -3.5L6.0 -25.2\" stroke=\"#e4e8ed\" stroke-width=\"3.5\"/><path d=\"M-1.8 -4.9L-4.2 -24.5\" stroke=\"#8e97a3\" stroke-width=\"1.1\"/></g><circle r=\"26.4\" fill=\"none\" stroke=\"#e9edf1\" stroke-width=\"1.9\"/><circle r=\"28.0\" fill=\"none\" stroke=\"#5d6671\" stroke-width=\"1.1\"/><circle r=\"4.9\" fill=\"#aeb6c0\"/><circle r=\"2.8\" fill=\"#3b424c\"/><path d=\"M-24.5 -21.0A32.2 32.2 0 0 1 17.5 -26.9\" stroke=\"#fff\" stroke-opacity=\".16\" stroke-width=\"2.5\" fill=\"none\"/></g><g transform=\"translate(354 170)\" stroke-linecap=\"round\"><circle r=\"35\" fill=\"#14171c\"/><circle r=\"33.3\" fill=\"none\" stroke=\"#343a43\" stroke-width=\"1.2\"/><circle r=\"27.3\" fill=\"#0b0d11\"/><circle r=\"17.5\" fill=\"#59616c\"/><circle r=\"16.1\" fill=\"none\" stroke=\"#7b848f\" stroke-width=\"1.1\"/><g transform=\"rotate(0.0)\"><path d=\"M-3.5 -3.5L-6.0 -25.2M3.5 -3.5L6.0 -25.2\" stroke=\"#e4e8ed\" stroke-width=\"3.5\"/><path d=\"M-1.8 -4.9L-4.2 -24.5\" stroke=\"#8e97a3\" stroke-width=\"1.1\"/></g><g transform=\"rotate(72.0)\"><path d=\"M-3.5 -3.5L-6.0 -25.2M3.5 -3.5L6.0 -25.2\" stroke=\"#e4e8ed\" stroke-width=\"3.5\"/><path d=\"M-1.8 -4.9L-4.2 -24.5\" stroke=\"#8e97a3\" stroke-width=\"1.1\"/></g><g transform=\"rotate(144.0)\"><path d=\"M-3.5 -3.5L-6.0 -25.2M3.5 -3.5L6.0 -25.2\" stroke=\"#e4e8ed\" stroke-width=\"3.5\"/><path d=\"M-1.8 -4.9L-4.2 -24.5\" stroke=\"#8e97a3\" stroke-width=\"1.1\"/></g><g transform=\"rotate(216.0)\"><path d=\"M-3.5 -3.5L-6.0 -25.2M3.5 -3.5L6.0 -25.2\" stroke=\"#e4e8ed\" stroke-width=\"3.5\"/><path d=\"M-1.8 -4.9L-4.2 -24.5\" stroke=\"#8e97a3\" stroke-width=\"1.1\"/></g><g transform=\"rotate(288.0)\"><path d=\"M-3.5 -3.5L-6.0 -25.2M3.5 -3.5L6.0 -25.2\" stroke=\"#e4e8ed\" stroke-width=\"3.5\"/><path d=\"M-1.8 -4.9L-4.2 -24.5\" stroke=\"#8e97a3\" stroke-width=\"1.1\"/></g><circle r=\"26.4\" fill=\"none\" stroke=\"#e9edf1\" stroke-width=\"1.9\"/><circle r=\"28.0\" fill=\"none\" stroke=\"#5d6671\" stroke-width=\"1.1\"/><circle r=\"4.9\" fill=\"#aeb6c0\"/><circle r=\"2.8\" fill=\"#3b424c\"/><path d=\"M-24.5 -21.0A32.2 32.2 0 0 1 17.5 -26.9\" stroke=\"#fff\" stroke-opacity=\".16\" stroke-width=\"2.5\" fill=\"none\"/></g></svg>";
  const S_ROB = {maeher:`<svg class="s-rob" viewBox="0 0 130 58" aria-hidden="true"><path d="M2 54.500h126" stroke="#7fa084" stroke-width="2.500" stroke-linecap="round"/><path d="M12 54v-7M17 54v-9M22 54v-6M116 54v-4" stroke="#7fa084" stroke-width="2" stroke-linecap="round"/><path d="M24 43c-3-6 1-11 8-13l24-7c8-6 18-9 30-9 16 0 26 9 29 22 1 5-1 8-5 8z" fill="#6f7b8b"/><path d="M34 29l24-6c8-6 17-8 28-8 9 0 16 3 21 8-20-3-46 1-73 6z" fill="#a9b5c4"/><path d="M28 39h52" stroke="#e6a24a" stroke-width="3" stroke-linecap="round"/><circle cx="95" cy="41" r="13" fill="#1b2027"/><circle cx="95" cy="41" r="7" fill="#6f7b8b"/><circle cx="38" cy="47" r="6.500" fill="#1b2027"/></svg>`,saug:`<svg class="s-rob" viewBox="0 0 130 58" aria-hidden="true"><ellipse cx="65" cy="52" rx="40" ry="4" fill="#0006"/><path d="M25 33v9c0 7 18 12 40 12s40-5 40-12v-9z" fill="#8b95a3"/><ellipse cx="65" cy="33" rx="40" ry="14" fill="#e4e8ed"/><ellipse cx="65" cy="32" rx="33" ry="10.500" fill="#f5f7f9"/><ellipse cx="65" cy="26" rx="11" ry="4" fill="#59636f"/><path d="M54 21v5c0 2 5 4 11 4s11-2 11-4v-5z" fill="#3c4550"/><ellipse cx="65" cy="21" rx="11" ry="4" fill="#717c89"/><circle cx="65" cy="37" r="1.800" fill="#7fd0a4"/></svg>`};
  const geh=(c,x)=>`<svg class="s-hg" viewBox="0 0 64 72" aria-hidden="true"><rect x="4" y="2" width="56" height="67" rx="8" fill="${c}"/><path d="M4 16h56" stroke="#0003" stroke-width="1.500"/>${x}</svg>`, S_GB = {wasch:l=>geh("#e6eaef",`<rect x="9" y="6" width="14" height="6" rx="2" fill="#b9c2cd"/><circle cx="52" cy="9" r="3" fill="#8b96a4"/><circle cx="32" cy="42" r="20" fill="#aeb8c4"/><circle cx="32" cy="42" r="16" fill="#23405f"/><g class="${l?"s-trommel":""}"><path d="M20 37c4-7 10-9 15-6l-4 9z" fill="#f0a893"/><path d="M42 36c4 5 3 11-2 14l-6-8z" fill="#f1d28d"/></g><path d="M16.300 45c5-4 8 3 15.500 0s9-3 15.900 0a16 16 0 0 1-31.400 0z" fill="#6cb0ea" opacity=".9"/><circle cx="25" cy="38" r="2" fill="#fff" opacity=".8"/><circle cx="37" cy="40" r="1.500" fill="#fff" opacity=".8"/>`),
trockner:l=>geh("#59616e",`<rect x="9" y="6" width="22" height="6" rx="2" fill="#ffb56b"/><circle cx="52" cy="9" r="3" fill="#c2c9d2"/><circle cx="32" cy="42" r="20" fill="#3b424d"/><circle cx="32" cy="42" r="16" fill="#8a4a24"/><g class="${l?"s-trommel":""}"><path d="m24 37 5-3q3 3 6 0l5 3 3 6-4 1v9H25v-9l-4-1z" fill="#ffe3c2"/></g><path d="M25 31c-2-2 2-3 0-5M32 30c-2-2 2-3 0-5M39 31c-2-2 2-3 0-5" stroke="#ffb56b" stroke-width="2" fill="none" stroke-linecap="round"/>`),
spuel:()=>geh("#cfd8dc",`<circle cx="32" cy="9" r="2.500" fill="#6fae9c"/><rect x="10" y="20" width="44" height="43" rx="4" fill="#27474a"/><path d="M14 38h36M14 58h36" stroke="#b9ccd0" stroke-width="2" stroke-linecap="round"/><path d="M17 27h7l-1 10h-5zM29 27h7l-1 10h-5zM41 27h7l-1 10h-5z" fill="#a9e0e8"/><g fill="#fff"><ellipse cx="20" cy="50" rx="3.500" ry="7.500"/><ellipse cx="29" cy="50" rx="3.500" ry="7.500"/><ellipse cx="38" cy="50" rx="3.500" ry="7.500"/><ellipse cx="46" cy="50" rx="3" ry="7.500"/></g>`),
sonst:()=>geh("#c3cad3",`<rect x="9" y="6" width="16" height="6" rx="2" fill="#6d7886"/><circle cx="52" cy="9" r="3" fill="#6d7886"/><rect x="11" y="23" width="42" height="36" rx="5" fill="#2b333e"/><path d="M15 29h34" stroke="#aab4c0" stroke-width="2.5" stroke-linecap="round"/><path d="M18 50l14-14M27 53l17-17" stroke="#fff" stroke-opacity=".16" stroke-width="4" stroke-linecap="round"/>`)};
  const sTopf = (k, durst)=>{const m='<path d="M0 0C-9-6-15-17-10-27C-6-33 2-34 9-29C16-23 13-9 0 0Z"/>',bl=(x,y,w,q,c)=>`<g transform="translate(${x} ${y}) rotate(${w}) scale(${q})" fill="${c}">${m}<path d="M0-2C-1-12 0-20 1-28M-1-10-9-15M0-10 9-15M0-18-7-23M0-18 8-22" stroke="#0003" stroke-width="1.300" fill="none"/></g>`,h={monstera:`<path d="M40 60Q38 44 24 34M40 60Q42 40 40 24M40 60Q46 44 58 36M40 60Q36 52 20 50M40 60Q48 52 62 52" stroke="#5c8f6b" stroke-width="2" fill="none"/>${bl(25,40,-38,.74,"#5f9c75")}${bl(57,41,40,.74,"#69a87f")}${bl(20,54,-72,.6,"#4e8a65")}${bl(62,55,72,.6,"#4e8a65")}${bl(40,34,2,.94,"#7dbb91")}`,basilikum:`<path d="M40 60V34M40 60 28 40M40 60 53 40" stroke="#6b9d5a" stroke-width="2"/><g fill="#7cb868">${[[28,38],[53,38],[40,30],[34,48],[47,48],[23,46],[58,46],[33,28],[48,27],[40,42]].map(([x,y],j)=>`<ellipse cx="${x}" cy="${y}" rx="8" ry="5.500" transform="rotate(${j%2?28:-28} ${x} ${y})" fill="${j%3?"#7cb868":"#93cc7c"}"/>`).join("")}</g>`,bogenhanf:[[31,-13,38],[36,-5,50],[42,2,56],[47,8,46],[52,16,34]].map(([x,w,l],j)=>`<g transform="translate(${x} 62) rotate(${w})"><path d="M-4 0Q-6 ${-l*.6} 0 ${-l}Q6 ${-l*.6} 4 0Z" fill="#d6c878"/><path d="M-2.400 0Q-4 ${-l*.6} 0 ${-l+4}Q4 ${-l*.6} 2.400 0Z" fill="${j%2?"#5f8f6d":"#4d7d5e"}"/></g>`).join("")}[k];return `<svg class="s-topf" viewBox="0 0 80 88" aria-hidden="true"><ellipse cx="40" cy="84" rx="20" ry="3" fill="#0005"/><g ${durst?'transform="rotate(4 40 60)" opacity=".86"':""}>${h}</g><path d="M23 59h34l-4 22a4 4 0 0 1-4 3H31a4 4 0 0 1-4-3z" fill="#c98f74"/><path d="M21 56h38a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H21a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2z" fill="#dba588"/></svg>`};
  const sBild = (t="fenster",auf)=>{const f=t==="fenster",g=t==="terrasse";return `<svg class="s-bild ${auf?"auf":""}" viewBox="0 0 ${f?52:38} 58" aria-hidden="true">`+(f?`<rect class="loch" x="3" y="6" width="46" height="40" rx="4"/><path class="d" d="M1.500 52h49"/>`+(auf?`<path class="g" d="M7 10 31 4v46L7 42z"/><path d="M7 10 31 4v46L7 42z"/><path class="h" d="M27.500 24v7"/>`:`<rect class="g" x="7" y="10" width="38" height="32" rx="2"/><path class="h" d="M41.500 23v7"/>`):`<path class="loch" d="M4 55V6a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v49"/><path class="d" d="M1.500 55.500h35"/>`+(auf?`<path class="g" d="M7.500 7 24 2.500V57.500L7.500 55z"/><path d="M7.500 7 24 2.500V57.500L7.500 55z"/>${g?`<path d="M11 12.500 19.500 10.500v40L11 49z"/>`:`<path d="M11 14l8-2v9l-8 1zM11 30l8-.500v19L11 47z"/>`}<path class="h" d="M21.800 28v7"/>`:`<path d="M8 55V8h22v47"/>${g?`<rect class="g" x="11" y="11.500" width="14" height="38" rx="1.500"/>`:`<rect class="g" x="12" y="12.500" width="12" height="10" rx="2"/><rect x="12" y="29" width="12" height="19" rx="2"/>`}<path class="h" d="M27.600 28v7"/>`))+`</svg>`};
  const sDoppel = (l,re)=>`<svg class="s-bild ${l||re?"auf":""}" viewBox="0 0 86 58" aria-hidden="true"><rect class="loch" x="3" y="6" width="80" height="40" rx="4"/><path class="d" d="M1.500 52h83"/>${l?`<path class="g" d="M7 10 26 4v46L7 42z"/><path d="M7 10 26 4v46L7 42z"/><path class="h" d="M22.500 24v7"/>`:`<rect class="g zu" x="7" y="10" width="35" height="32" rx="2"/><path class="h" d="M38.500 23v7"/>`}${re?`<path class="g" d="M79 10 60 4v46l19-8z"/><path d="M79 10 60 4v46l19-8z"/><path class="h" d="M63.500 24v7"/>`:`<rect class="g zu" x="44" y="10" width="35" height="32" rx="2"/><path class="h" d="M47.500 23v7"/>`}</svg>`;
  const S_PANZER = { hell: ["#d9dfe6", "#bcc5d0", "#8f9aa9"], dunkel: ["#76818f", "#586271", "#39414d"], holz: ["#dcb48c", "#c0936a", "#8d6748"] };
  const sFen = (k, g, pos, dop, farbe) => { const b = { z: 100 - pos, d: dop }, w=g?(b.d?238:172):(b.d?66:46),h=g?146:46,R=g?8:3.5,iw=w-2*R,ih=h-2*R,n=g?8:4,sh=ih/n,id=(g?"g":"k")+k.replace(/\W/g,"_")+farbe,P=S_PANZER[farbe],m=w/2;
return `<svg class="s-fen" viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs><linearGradient id="hi${id}" x2="0" y2="1"><stop offset="0" stop-color="#7fb0e0"/><stop offset=".75" stop-color="#e3eff8"/></linearGradient><linearGradient id="la${id}" x2="0" y2="1"><stop offset="0" stop-color="${P[1]}"/><stop offset=".22" stop-color="${P[0]}"/><stop offset="${g?.6:.84}" stop-color="${P[1]}"/><stop offset="1" stop-color="${P[2]}"/></linearGradient><radialGradient id="so${id}"><stop offset="0" stop-color="#fffbe6"/><stop offset=".38" stop-color="#fff2bf"/><stop offset=".42" stop-color="#fff2bf" stop-opacity=".45"/><stop offset="1" stop-color="#fff2bf" stop-opacity="0"/></radialGradient><clipPath id="cl${id}"><rect x="${R}" y="${R}" width="${iw}" height="${ih}" rx="${g?14:9.5}"/></clipPath></defs>
<rect width="${w}" height="${h}" rx="${g?22:13}" fill="#eef1f5"/><g clip-path="url(#cl${id})"><rect width="${w}" height="${h}" fill="url(#hi${id})"/><circle cx="${w*.74}" cy="${h*.3}" r="${h*.24}" fill="url(#so${id})"/>${g?`<g fill="#fff" opacity=".85"><ellipse cx="${w*.25}" cy="44" rx="20" ry="6"/><ellipse cx="${w*.29}" cy="39" rx="11" ry="7"/></g>`:""}
<path d="M0 ${h*.72}Q${w*.3} ${h*.52} ${w*.6} ${h*.7}T${w} ${h*.64}V${h}H0z" fill="#a8c9b4"/><path d="M0 ${h*.86}Q${w*.4} ${h*.7} ${w} ${h*.84}V${h}H0z" fill="#7fae90"/>${g?`<g fill="#5f9276"><path d="M34 118l9-26 9 26zM48 121l7-20 7 20z"/><path d="M${w-52} 120l8-24 8 24z"/></g>`:""}
<g class="s-panz" style="transform:translateY(${((b.z-100)/100*ih).toFixed(2)}px)">${Array.from({length:n},(_,j)=>`<rect x="${R}" y="${(R+j*sh).toFixed(2)}" width="${iw}" height="${(sh+.3).toFixed(2)}" fill="url(#la${id})"/>`).join("")}<rect x="${R}" y="${R+ih-(g?7:3)}" width="${iw}" height="${g?7:3}" fill="${P[0]}"/><rect x="${R}" y="${R+ih}" width="${iw}" height="${g?6:2.5}" fill="#0b1a2c" opacity=".2"/></g>
<path d="M${w*.12} ${h}L${w*.42} 0h${w*.13}L${w*.25} ${h}z" fill="#fff" opacity=".1"/></g>
${b.d?`<rect x="${m-(g?6:2.5)}" y="${R-1}" width="${g?12:5}" height="${ih+2}" fill="#eef1f5"/><path d="M${m} ${R}V${h-R}" stroke="#b9c2cd" stroke-width="${g?1.5:.8}"/>`:""}${g?(b.d?[m-3.5,m+3.5]:[w-4]).map(x=>`<rect x="${x-1.7}" y="${h/2-9}" width="3.400" height="18" rx="1.700" fill="#7d8896"/>`).join(""):""}</svg>`};
  // Hintergrund eines Fotos entfernen, ganz im Browser: vom Rand her alles wegnehmen, was zur Randfarbe passt.
  const sFrei = async (datei) => {const b=await createImageBitmap(datei),m=Math.min(1,560/Math.max(b.width,b.height)),w=Math.round(b.width*m),h=Math.round(b.height*m),c=document.createElement("canvas"),x=c.getContext("2d",{willReadFrequently:true});c.width=w;c.height=h;x.drawImage(b,0,0,w,h);
const bild=x.getImageData(0,0,w,h),p=bild.data,rand=[],web=(q)=>{const d=q.toDataURL("image/webp",.86);return d.startsWith("data:image/webp")?d:q.toDataURL("image/png")},voll=web(c);for(let j=0;j<w;j++)rand.push(j,(h-1)*w+j);for(let j=0;j<h;j++)rand.push(j*w,j*w+w-1);
const zu=async()=>{let l=w,r=0,o=h,u=0;for(let j=0;j<w*h;j++)if(p[j*4+3]>40){const a=j%w,y=j/w|0;if(a<l)l=a;if(a>r)r=a;if(y<o)o=y;if(y>u)u=y}const z=document.createElement("canvas");z.width=r-l+1;z.height=u-o+1;x.putImageData(bild,0,0);z.getContext("2d").drawImage(c,-l,-o);return web(z)};
if(rand.filter(j=>p[j*4+3]<30).length>rand.length*.5)return {frei:await zu(),voll};
const mitte=[0,1,2].map(q=>rand.map(j=>p[j*4+q]).sort((a,b)=>a-b)[rand.length>>1]),grob=j=>Math.hypot(p[j*4]-mitte[0],p[j*4+1]-mitte[1],p[j*4+2]-mitte[2]),nein={voll};
if(rand.filter(j=>grob(j)<70).length<rand.length*.8)return nein;
// Erwartete Wandfarbe je Stelle: zwischen linkem und rechtem Rand derselben Zeile, damit Helligkeitsverläufe nicht stören.
const weit=j=>{const a=j%w/(w-1),y=j-j%w;let d=0;for(let c=0;c<3;c++){const e=p[(y)*4+c]*(1-a)+p[(y+w-1)*4+c]*a-p[j*4+c];d+=e*e}return Math.sqrt(d)};
const da=new Uint8Array(w*h),q=[];for(const j of rand)if(!da[j]&&weit(j)<26){da[j]=1;q.push(j)}
for(let n=0;n<q.length;n++){const j=q[n],a=j%w;for(const y of [a?j-1:-1,a<w-1?j+1:-1,j-w,j+w])if(y>=0&&y<w*h&&!da[y]&&weit(y)<26){da[y]=1;q.push(y)}}
const teil=q.length/(w*h);let kante=0,l=w,re=0,o=h,u=0;for(let j=w;j<w*h-w;j++)if(!da[j]){const a=j%w,y=j/w|0;if(a<l)l=a;if(a>re)re=a;if(y<o)o=y;if(y>u)u=y;if(da[j-1]||da[j+1]||da[j-w]||da[j+w])kante++}
const mass=kante/(2*(re-l+u-o));if(teil<.12||teil>.96||mass>1.4)return nein;
for(let j=0;j<w*h;j++)if(da[j])p[j*4+3]=0;else{const a=j%w,n=(a&&da[j-1])+(a<w-1&&da[j+1])+(da[j-w]||0)+(da[j+w]||0);if(n)p[j*4+3]=n>1?70:150}
return {frei:await zu(),voll}};
  const STIL = `
.neu{--ink:#f5f6f4;--ink2:#c6cccf;--licht:255,217,156;--glut:255,168,138;--gut:142,214,190;--s1:rgba(205,228,238,.13);--rand:inset 0 0 0 1px rgba(214,232,240,.13);--dicht:#10171c;--ease:cubic-bezier(.2,.8,.2,1);--glas:linear-gradient(rgba(196,226,238,.075),rgba(196,226,238,.03)),rgba(11,17,22,.74);--matt:blur(30px) saturate(.9);--kante:inset 0 0 0 1px rgba(214,232,240,.12),inset 0 1px 0 rgba(255,255,255,.1),0 6px 20px rgba(0,0,0,.16);color:var(--ink);font-size:16px;line-height:1.35}
.neu.neu.neu.neu.neu.neu.neu{--c-amber:rgb(255,217,156);--c-green:rgb(142,214,190);--c-red:#ff9c8c;--c-orange:rgb(255,168,138);--c-blue:rgb(178,210,228);--soft:#c6cccf;--line:transparent;--tile:rgba(205,228,238,.085);--dim:rgba(205,228,238,.085);--card:rgba(205,228,238,.055);--rm:rgba(205,228,238,.055);--amber:rgba(255,217,156,.26);--blue:rgba(169,201,220,.26);--green:rgba(142,214,190,.22);--red:rgba(255,120,100,.3);--orange:rgba(255,168,138,.26)}
.bg:is(.calm,.eco)+.neu{--matt:none;--glas:linear-gradient(rgba(196,226,238,.1),rgba(196,226,238,.04)),rgba(18,27,33,.86)}
.wrap.neu{padding:22px 32px 40px}.neu .i{width:22px;height:22px;stroke-width:1.6}.neu ha-icon.i{--mdc-icon-size:22px}.neu .i.mute{color:var(--ink2)}
.neu :is(button,a):focus-visible{outline:2px solid #fff;outline-offset:2px}
.n-g{position:relative;border-radius:28px;background:var(--glas);-webkit-backdrop-filter:var(--matt);backdrop-filter:var(--matt);box-shadow:var(--kante)}
.n-k{display:block;font-size:13.5px;color:var(--ink2);font-weight:400}.n-v{display:block;font-size:16px;font-weight:600;font-variant-numeric:tabular-nums}.n-n{font-family:"Segoe UI Variable Display",var(--ha-font-family-body,"Segoe UI"),system-ui,-apple-system,Roboto,sans-serif;font-weight:350;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.n-x{flex:1;min-width:0;text-align:left}.n-x :is(.n-v,.n-k){overflow:hidden;text-overflow:ellipsis}.n-warm.n-warm{color:rgb(var(--glut))}
.n-rb{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;flex:none;background:var(--s1);transition:background .2s,transform .12s}.n-rb:active{transform:scale(.94)}.n-rb:disabled{opacity:.35}.n-rb.run{background:rgba(169,201,220,.26);box-shadow:inset 0 0 0 1.5px rgba(169,201,220,.6)}
.n-rb.on{background:linear-gradient(135deg,rgb(var(--c1,var(--licht))) 35%,rgb(var(--c2,var(--licht))) 75%);color:#1c1812}
@media(hover:hover){.n-rb:hover:not(.on,:disabled),.n-bt:hover:not(:disabled){background:rgba(255,255,255,.15)}}
/* Aufbau der Startseite */
.n-flow{display:flex;flex-direction:column}.n-flow>section{order:var(--o,0)}.n-flow>section>h3:first-child{margin:26px 4px 11px}.neu h3{font-size:16px;font-weight:600;margin:24px 4px 11px}.neu h3 .n-k{display:inline;margin-left:8px}
.n-hd{display:flex;align-items:center;gap:12px;margin-bottom:16px}.n-hd>div{flex:1;min-width:0}.n-hd h1{font-size:36px;font-weight:600;letter-spacing:-.025em;line-height:1.1}.n-hd .hi{font-size:15px;font-weight:400;margin-bottom:3px}
.n-hl{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 16px 0 12px;border-radius:22px;background:var(--glas);box-shadow:var(--kante);font-size:15px;font-weight:600;white-space:nowrap}.n-hl.on .i{color:rgb(var(--licht))}.n-hl.heiss,.n-bt.heiss,.n-szn .heiss{background:rgba(var(--glut),.26);color:#ffdccb;box-shadow:inset 0 0 0 1.5px rgba(var(--glut),.6)}.n-hd .n-rb{background:var(--glas);box-shadow:var(--kante)}
.n-up{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px}.n-who{display:flex;align-items:center;gap:12px;min-height:60px;padding:8px 20px 8px 9px;text-align:left}.n-avs{display:flex}.n-av{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;flex:none;font-weight:600;background:#3d6152;color:#e2f6ea;overflow:hidden}.n-av img{width:100%;height:100%;object-fit:cover}.n-av+.n-av{margin-left:-9px;box-shadow:0 0 0 3px #1c2a2e}.n-av.weg{background:#333d42;color:#b9c2c5}.n-av.weg img{filter:grayscale(1);opacity:.65}
.n-nt{display:contents}.n-nt>.n-nz{display:flex;align-items:center;border-radius:30px;background:var(--glas);box-shadow:var(--kante);max-width:100%;min-width:0;overflow:hidden}.n-nz .m{flex:1;min-width:0;display:flex;align-items:center;gap:13px;min-height:58px;padding:7px 22px 7px 18px}.n-nz .m:has(+.n-ok){padding-right:12px}.n-nz .m>.i{color:var(--f,var(--ink2))}
.n-nz.rot{background:linear-gradient(rgba(255,120,100,.42),rgba(255,120,100,.3)),#2a1512}
.n-ok{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 16px;margin-right:8px;border-radius:22px;background:var(--s1);font-size:14.5px;font-weight:600;flex:none;transition:background .25s,color .25s}.n-ok.ok{background:rgba(var(--gut),.26);color:rgb(var(--gut))}
.n-fu{display:none;align-items:center}.n-un{display:flex;align-items:center;gap:7px;min-height:44px;padding:0 16px;color:var(--ink2);font-size:14px}.n-un .i{width:17px;height:17px}
/* Zahlen */
.n-ov{padding:9px 14px;overflow:hidden}.n-fg{position:relative;z-index:1;display:grid;grid-template-columns:repeat(var(--n),1fr);gap:2px}.n-fg button{padding:9px;border-radius:20px;min-width:0;transition:background .2s}.n-fg .n-n{display:block;font-size:25px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.n-sky{display:block;width:100%;height:170px}.n-ov .n-sky{pointer-events:none;width:calc(100% + 28px);height:60px;margin:-10px -14px -9px}.n-himmel{border-radius:26px;overflow:hidden;background:rgba(255,255,255,.045);margin-bottom:12px}
@media(hover:hover){.n-fg button:hover{background:var(--s1)}}
/* Bereiche: auf dem Handy eine Leiste unten, sonst Kacheln */
.n-nav{order:var(--o,0);display:grid;grid-template-columns:repeat(var(--m,4),minmax(0,1fr));gap:12px;margin-top:12px}.n-nav button{display:flex;align-items:center;gap:12px;min-height:60px;padding:0 10px 0 17px;border-radius:30px;font-weight:600;background:var(--glas);box-shadow:var(--kante);min-width:0}.n-nav button>span{min-width:0;text-align:left}.n-nav span span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.n-nav .mh{display:none}
/* Raumkarten */
.n-ga{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px}
.n-rm{padding:18px;isolation:isolate;overflow:hidden;display:flex;flex-direction:column;transition:transform .15s}.n-rm:active:not(:has(button:not(.n-alles):active)){transform:scale(.985)}.n-rm::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;opacity:var(--on,0);transition:opacity .6s var(--ease);background:radial-gradient(115% 95% at 100% 0,rgba(var(--c1),.42),rgba(var(--c1),.12) 46%,transparent 78%),radial-gradient(80% 70% at 0 100%,rgba(var(--c2),.13),transparent 70%)}
.n-alles{position:absolute;inset:0;border-radius:inherit}.n-rm>*:not(.n-alles){position:relative;pointer-events:none}.n-rm :is(.n-ls,.n-al,.n-rb){pointer-events:auto}
.n-rh{display:grid;grid-template-columns:1fr auto;align-items:baseline;gap:0 8px;margin-bottom:12px}.n-rh b{font-size:18px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.n-rh .n-n{font-size:25px}.n-rh .n-k{grid-column:1/-1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:18px}
.n-sr{display:flex;align-items:center;gap:10px;margin-top:8px;min-height:44px}.n-sr:last-child{margin-top:auto;padding-top:8px;box-sizing:content-box}.n-sr .t{flex:1;min-width:0;font-size:14.5px;line-height:1.2;font-weight:600}
.n-bl{width:24px;height:28px;border-radius:5px;flex:none;position:relative;overflow:hidden;background:#a9c9dc}.n-bl::after{content:"";position:absolute;inset:0 0 auto;height:var(--c,0%);transition:height .6s linear;background:repeating-linear-gradient(#59656d 0 3px,#465158 3px 4px)}
/* Lichtregler: das Gefüllte ist hell, die Schrift darauf dunkel */
.n-ls{--h:46px;position:relative;display:block;width:100%;height:var(--h);border-radius:calc(var(--h)/2);background:var(--s1);overflow:hidden;touch-action:pan-y;user-select:none;-webkit-user-select:none}.n-ls>span,.n-ls>i{position:absolute;inset:0;display:flex;align-items:center;gap:9px;padding:0 15px 0 12px;font-style:normal;pointer-events:none;font-size:15px}.n-ls>i{background:linear-gradient(90deg,rgba(0,0,0,.1),transparent),rgb(var(--f,var(--licht)));color:#1c1812;clip-path:inset(0 calc(100% - max(var(--h),var(--v))) 0 0 round 24px);transition:clip-path .3s var(--ease)}.n-ls.aus>i{clip-path:inset(0 100% 0 0 round 24px)}
.n-ls em{font-style:normal;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.n-ls b{font-weight:400;opacity:.85;font-variant-numeric:tabular-nums;white-space:nowrap}.n-ls .i{width:20px;height:20px}
.n-ls::after{content:"";position:absolute;left:calc(max(var(--h),var(--v)) - 13px);top:14px;bottom:14px;width:3px;border-radius:2px;background:rgba(28,24,18,.4);pointer-events:none;transition:left .3s var(--ease),opacity .2s}.n-ls.aus::after{opacity:0}.n-ls.eng::after{top:3px;bottom:3px;background:linear-gradient(rgba(28,24,18,.5) 6px,transparent 0 calc(100% - 6px),rgba(28,24,18,.5) 0)}.n-ls.drag>i,.n-ls.drag::after{transition:none}
.n-ls.zwei>:is(span,i){display:grid;grid-template-columns:auto 1fr;align-content:center;column-gap:9px;line-height:1.15}.n-ls.zwei .i{grid-row:1/3;align-self:center}.n-ls.zwei em{font-size:12px;justify-self:start;max-width:100%}.n-ls.zwei b{font-size:14px;font-weight:600;opacity:1;justify-self:start}
.n-al{position:relative;isolation:isolate;overflow:hidden;display:flex;align-items:center;gap:9px;width:100%;height:46px;padding:0 15px 0 12px;border-radius:23px;background:var(--s1);font-size:15px;font-weight:600;transition:color .3s}.n-al .i{width:20px;height:20px}.n-al::before{content:"";position:absolute;z-index:-1;inset:0;border-radius:inherit;opacity:0;transition:opacity .45s var(--ease);background:linear-gradient(100deg,rgb(var(--c1,var(--licht))) 40%,rgb(var(--c2,var(--licht))) 90%)}.n-al.on::before{opacity:1}.n-al.on{color:#1c1812}
.welle .n-rm::before,.welle .n-ls>i,.welle .n-al::before{transition-delay:calc(var(--i,0)*70ms)!important}
.n-lr{position:relative}.n-lr>.fb{position:absolute;right:0;top:0;width:46px;height:46px;display:grid;place-items:center;border-radius:50%}.fb::after{content:"";width:26px;height:26px;border-radius:50%;background:rgb(var(--f));box-shadow:0 0 0 3px #171c20,0 0 0 4.5px rgba(255,255,255,.35)}.n-lr:has(.fb) .n-ls>:is(span,i){padding-right:54px}
/* Kacheln für Geräte */
.n-gk{padding:16px;min-height:132px;display:flex;flex-direction:column;justify-content:space-between;gap:12px;isolation:isolate;overflow:hidden;transition:transform .15s}.n-gk:active:not(:has(.n-rb:active)){transform:scale(.985)}.n-gk::before{content:"";position:absolute;inset:0;z-index:-1;opacity:0;transition:opacity .5s;background:radial-gradient(120% 110% at 100% 0,rgba(var(--c,var(--gut)),.27),transparent 68%)}.n-gk.an::before{opacity:1}.n-gk .oben{display:flex;align-items:center;gap:6px;pointer-events:none}.n-gk .oben .n-pf{margin-right:auto}.n-gk .n-rb{pointer-events:auto;position:relative;z-index:1}.n-gk .unten{pointer-events:none}.n-gk :is(.n-v,.n-k){white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.n-gk .n-n{font-size:21px}
dialog.neu :is(.n-gk,.n-gr){border-radius:26px;background:rgba(205,228,238,.055);box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none}dialog.neu .n-ga{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin-bottom:12px}
.n-pf{width:44px;height:44px;border-radius:50%;flex:none;display:grid;place-items:center;color:var(--f,#d5e3e8);background:radial-gradient(closest-side,#23292d 84%,transparent 86%),conic-gradient(var(--f,#cfdde2) var(--p),rgba(255,255,255,.13) 0)}.n-pf.leer{background:var(--s1)}.n-pf .i{width:21px;height:21px}
/* Zeilen in den Fenstern */
.n-gr{padding:4px 14px;margin-bottom:12px}.n-gr.pad{padding:12px;display:grid;gap:8px}.n-tr{display:flex;align-items:center;gap:12px;width:100%;min-height:58px;padding:5px 0;text-align:left}.n-gr>*+*:not(.kein){border-top:1px solid rgba(255,255,255,.065)}.n-gr.pad>*+*{border:0}.n-tr>.i{color:var(--ink2)}.n-tr>.n-rb+.n-rb{margin-left:-4px}.n-tr .auf .i:last-child{transition:transform .2s;width:18px;height:18px;color:var(--ink2)}.n-tr [aria-expanded=true] .i:last-child{transform:rotate(90deg)}.n-tr .auf{flex:1;min-width:0;display:flex;align-items:center;gap:12px;min-height:52px;text-align:left}.n-tr.kind{padding-left:20px}.n-tr .re{font-size:15px;color:var(--ink2);text-align:right;flex:none;max-width:55%}.n-gr .lampen{display:grid;gap:8px;border:0!important;padding:0 0 12px}
.n-gr.wi{background:rgba(var(--w,var(--glut)),.13);box-shadow:inset 0 0 0 1px rgba(var(--w,var(--glut)),.28)}.n-gr.wi.gut{--w:var(--gut)}.n-wz{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;flex:none;background:rgba(var(--w,var(--glut)),.16);color:rgb(var(--w,var(--glut)))}
.n-dt{display:flex;gap:5px;margin-top:4px}.n-dt i{width:8px;height:8px;border-radius:50%;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.38)}.n-dt i.an{background:rgb(var(--f));box-shadow:none}
.n-ko{display:flex;align-items:center;gap:10px;min-height:44px;margin:20px 0 8px;padding-right:10px}.n-ko h3{margin:0 0 0 4px}.n-ko .n-k{flex:1}
.n-schalter{flex:none;width:50px;height:30px;border-radius:15px;background:#4a5358;position:relative;transition:background .2s}.n-schalter::after{content:"";position:absolute;left:3px;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;transition:transform .2s}[aria-checked=true] .n-schalter{background:#4fa88f}[aria-checked=true] .n-schalter::after{transform:translateX(20px)}
.n-seg{display:flex;flex-wrap:wrap;gap:4px;padding:8px 0}.n-seg button{min-height:44px;padding:0 16px;border-radius:22px;background:rgba(255,255,255,.07);font-size:15px}.n-seg [aria-pressed=true]{background:rgba(255,255,255,.24);font-weight:600}.n-seg.n-zwei{display:grid;grid-template-columns:1fr 1fr;padding:4px;border-radius:26px;background:rgba(255,255,255,.045);margin-bottom:20px}.n-seg.n-zwei button{text-align:center;background:none}.n-seg.n-zwei [aria-pressed=true]{background:rgba(255,255,255,.24)}
.n-abw{display:inline-block;margin-left:8px;padding:3px 9px;border-radius:10px;background:rgba(var(--licht),.16);color:rgb(var(--licht));font-size:12.5px;font-weight:600;line-height:1.3;vertical-align:middle}.n-p{color:var(--ink2);font-size:13.5px;line-height:1.45;padding:0 4px 10px}
/* Knöpfe, die etwas auslösen. Beim ersten Tippen warm, der Strich zeigt die Bedenkzeit. */
.n-zw{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;margin-bottom:12px}.n-bt{position:relative;overflow:hidden;display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:54px;padding:0 14px 0 12px;border-radius:27px;background:rgba(255,255,255,.085);font-size:15px;font-weight:600;text-align:center;transition:background .2s,color .2s}.n-bt:disabled{opacity:.6}.n-bt.an{background:rgba(var(--gut),.2)}.n-bt.klein{min-height:46px;min-width:120px;flex:none}.heiss::after{content:"";position:absolute;left:0;bottom:0;height:3px;width:100%;background:rgb(var(--glut));transform-origin:left;animation:n-frist 4s linear both}@keyframes n-frist{to{transform:scaleX(0)}}
.n-szn{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:8px;margin-bottom:12px}.n-szn button{position:relative;overflow:hidden;display:grid;gap:12px;padding:14px;min-height:92px;align-content:space-between;border-radius:24px;background:rgba(205,228,238,.085);font-size:14.5px;font-weight:600;line-height:1.2;overflow-wrap:anywhere;transition:transform .15s,background .3s}.n-szn button:active{transform:scale(.965)}.n-szn .i{width:24px;height:24px;color:rgb(var(--licht))}.n-szn .los{background:rgba(var(--licht),.22)}.n-szn .los::before{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 20%,rgba(var(--licht),.5) 50%,transparent 80%);animation:n-los .9s var(--ease) both}@keyframes n-los{from{transform:translateX(-100%)}to{transform:translateX(100%)}}
/* Musik */
.n-mz{position:relative;overflow:hidden;padding:14px;isolation:isolate}.n-gr.n-mz>*+*{border:0}.n-mz::before{content:"";position:absolute;z-index:-1;inset:0;background:radial-gradient(100% 110% at 0 0,rgba(var(--b,90,110,120),.4),transparent 70%)}.n-mk{display:flex;align-items:center;gap:14px;width:100%}.n-mk>button:first-child{flex:1;min-width:0;display:flex;align-items:center;gap:14px;text-align:left}.n-co{position:relative;display:grid;place-items:center;width:60px;height:60px;border-radius:16px;flex:none;overflow:hidden;background:linear-gradient(155deg,rgb(var(--b,60,76,84)),#15181d)}.n-co img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.n-fo{height:4px;border-radius:2px;background:rgba(255,255,255,.14);margin:14px 2px 0}.n-fo i{display:block;height:100%;border-radius:2px;background:rgba(255,255,255,.72)}.n-mt{display:flex;justify-content:center;align-items:center;gap:18px;margin:14px 0}.n-mt .n-rb{width:50px;height:50px}.n-mt .gr0{width:60px;height:60px;background:rgba(255,255,255,.18)}.n-mt .gr0 .i{width:28px;height:28px}
.n-vr{position:relative;display:flex;align-items:center;gap:10px;height:46px;padding:0 15px 0 13px;border-radius:23px;overflow:hidden;background:linear-gradient(90deg,rgba(255,255,255,.2) var(--v),rgba(255,255,255,.075) 0);font-size:15px}.n-vr span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.n-vr b{font-weight:600;margin-left:auto;font-variant-numeric:tabular-nums}.n-vr input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:pan-y}.n-vr:has(input:focus-visible){outline:2px solid #fff}
.n-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.n-chips button{display:inline-flex;align-items:center;gap:7px;min-height:44px;padding:0 15px;border-radius:22px;background:rgba(255,255,255,.08);font-weight:600;font-size:14px}.n-chips [aria-pressed=true]{background:rgba(255,255,255,.24)}.n-chips .i{width:18px;height:18px}
/* Kameras */
.n-ks{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:12px}.n-duo .n-ks{grid-template-columns:repeat(min(var(--k,1),2),minmax(0,1fr))}.n-ka{position:relative;display:block;width:100%;aspect-ratio:16/9;border-radius:22px;overflow:hidden;background:#20262a;transition:transform .15s}.n-ka:active{transform:scale(.98)}.n-ka img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.n-ka::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(transparent 50%,rgba(6,9,11,.78));box-shadow:inset 0 0 0 1px rgba(255,255,255,.1);pointer-events:none}.n-ka b{position:absolute;z-index:1;left:13px;right:10px;bottom:9px;font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.n-ka .leer{position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:4px;color:var(--ink2);font-size:13.5px;padding-bottom:20px}.n-kg{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin-bottom:12px}
.n-kv{flex:1;display:grid;align-content:center;justify-items:center;gap:14px;min-height:0}.n-kv>*{width:100%;max-width:min(100%,calc((100dvh - 330px)*var(--ar,1.78)),1100px);margin:0}.n-gro{position:relative;aspect-ratio:var(--ar,1.78);border-radius:26px;overflow:hidden;background:#000;display:grid}.n-gro>*{grid-area:1/1}.n-gro img{width:100%;height:100%;object-fit:contain}.n-gro .lv{width:100%;height:100%;aspect-ratio:auto}.n-gro .n-live{place-self:start;z-index:1;margin:12px;display:flex;align-items:center;gap:7px;height:30px;padding:0 12px 0 10px;border-radius:15px;background:rgba(8,11,13,.7);font-size:13px;font-weight:600}.n-gro.on .n-live::before{content:"";width:8px;height:8px;border-radius:50%;background:rgb(var(--gut))}.n-gro.wait .lv{opacity:0}.n-gro.wait img{opacity:.4}.n-gro .leer{place-self:center;color:var(--ink2);display:grid;justify-items:center;gap:6px}
.n-kv .gross{min-height:62px;border-radius:31px;font-size:17px;background:rgba(205,228,238,.17)}.n-kv .gross.heiss{background:rgba(var(--glut),.26)}.n-kv .gross.an{background:rgba(var(--gut),.24)}.n-gro.laeutet{animation:n-laeutet 2.4s ease-in-out infinite}@keyframes n-laeutet{50%{box-shadow:0 0 0 7px rgba(var(--licht),.18)}}
/* Farbscheibe */
.neu .wheel{width:min(248px,66vw);box-shadow:0 0 70px rgba(var(--f),.28),inset 0 0 0 1px rgba(255,255,255,.14)}.neu .wheel i{width:40px;height:40px;margin:-20px}.n-dn{text-align:center;color:var(--ink2);font-size:15px;margin:16px 0 14px}.n-mi{display:grid;grid-template-columns:repeat(auto-fit,minmax(74px,1fr));gap:6px}.n-mi button{justify-content:center;padding:0 4px;font-size:14px}
.n-fv{display:flex;flex-wrap:wrap;gap:12px;margin:4px 4px 18px}.n-fv button{width:44px;height:44px;border-radius:50%;border:4px solid #15191d;box-shadow:0 0 0 1px rgba(255,255,255,.16)}.n-fv [aria-pressed=true]{box-shadow:0 0 0 2px #fff}.n-fv.tausch button{box-shadow:0 0 0 2px rgb(var(--licht))}.n-fv .pm{display:grid;place-items:center;background:var(--s1);border:0;box-shadow:none}
/* Fenster */
dialog.neu:not(.idle){border:0;background:var(--dicht);box-shadow:var(--kante);width:min(540px,calc(100vw - 32px));border-radius:32px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.25) transparent}dialog.neu.n-breit{width:min(800px,calc(100vw - 32px))}dialog.neu::backdrop{background:rgba(4,6,8,.6)}
dialog.neu[open]:not(.idle){animation:n-rein .32s var(--ease)}dialog.neu.n-zu{animation:n-rein .18s reverse both}@keyframes n-rein{from{transform:translateY(46px);opacity:0}}
.neu .sheet{padding:0 24px 28px}.neu .sheet .bar{background:var(--dicht);padding:20px 0 12px;gap:12px}.neu .sheet .bar h2{font-size:24px;font-weight:600;letter-spacing:-.02em;margin:0;min-width:0;overflow-wrap:anywhere}.neu .bar+*,.neu .bar+*>h3:first-child{margin-top:0}
dialog.neu.n-voll:not(.idle){width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;border-radius:0;background:radial-gradient(45% 32% at 30% 26%,rgba(var(--a,120,150,160),.3),transparent),radial-gradient(50% 38% at 74% 56%,rgba(var(--b,34,52,62),.6),transparent),#0c0f12}.n-voll .sheet{min-height:100%;display:flex;flex-direction:column}.n-voll .sheet .bar{background:none}.n-voll .bar h2{font-size:18px!important;text-align:center}
.n-pl{flex:1;display:grid;align-content:space-evenly;justify-items:center;gap:18px}.n-pl .n-co{width:min(300px,64vw,36dvh);height:auto;aspect-ratio:1;border-radius:30px;box-shadow:0 24px 60px rgba(0,0,0,.45)}.n-pl .n-co>.i{width:70px;height:70px;opacity:.5}.n-ps{width:100%;max-width:440px}.n-ps h3{margin:0;font-size:27px;letter-spacing:-.02em;text-align:center}.n-ps p{text-align:center;color:var(--ink2);margin-top:3px}.n-zt{display:flex;justify-content:space-between;font-size:13px;color:var(--ink2);margin-top:7px;font-variant-numeric:tabular-nums}.n-pl .n-mt{gap:24px}.n-pl .n-mt .n-rb{width:58px;height:58px}.n-pl .n-mt .gr0{width:74px;height:74px}.n-pl .n-chips{justify-content:center}
@media(min-width:800px){.n-pl{grid-template-columns:1fr 1fr;align-content:center;align-items:center;gap:60px;padding:0 5%}.n-pl .n-co{width:min(380px,36vw,56dvh);justify-self:end}.n-ps{justify-self:start}}
.neu.ring{padding:22px}.neu.ring .rh{display:flex}.neu.ring:not(.alarm)[open]{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;border-radius:0;background:#0c0f12;animation:none}.n-kh{text-align:center}.n-kh h2{font-size:24px;font-weight:600;margin:0}.n-kh p{color:var(--ink2);font-size:15px}
.n-zuk{position:absolute;right:18px;top:18px}
dialog.neu.alarm{border:2px solid rgb(var(--glut));background:#2a1512;padding:24px}.neu.alarm .rb{background:rgba(255,120,100,.4)}
/* Bewährte Bausteine im neuen Kleid */
.neu.neu .pill{border:0;border-radius:24px;min-height:62px;padding:8px 16px;gap:12px;-webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none}.wrap.neu.neu .pill{background:var(--glas);box-shadow:var(--kante)}.wrap.neu.neu .pill:is(.amber,.blue,.green,.orange,.red){background:linear-gradient(var(--t),var(--t)),var(--glas)}.neu .pill.amber{--t:var(--amber)}.neu .pill.blue{--t:var(--blue)}.neu .pill.green{--t:var(--green)}.neu .pill.orange{--t:var(--orange)}.neu .pill.red{--t:var(--red)}
.neu .x span{font-size:13.5px;color:var(--ink2)}.neu .x b{font-size:16px}.neu.neu .pill.ctl{border-radius:26px;padding:8px 8px 8px 14px;min-height:64px}.neu .round{width:44px;height:44px;background:var(--s1)}
.neu.neu :is(.act){border:0;box-shadow:none;background:rgba(255,255,255,.09);min-height:46px;font-size:15px;-webkit-backdrop-filter:none;backdrop-filter:none}.neu.neu .act.orange{background:rgba(var(--glut),.26)}.neu.neu .act.blue{background:rgba(255,255,255,.24)}.wrap.neu.neu .act{background:var(--glas);box-shadow:var(--kante)}.wrap.neu.neu .act.blue{background:linear-gradient(rgba(255,255,255,.2),rgba(255,255,255,.2)),var(--glas)}.wrap.neu.neu .act.orange{background:linear-gradient(rgba(var(--glut),.3),rgba(var(--glut),.3)),var(--glas)}
.neu.neu .room.note{border:0;border-radius:28px;padding:16px 18px;background:var(--glas);box-shadow:var(--kante);-webkit-backdrop-filter:var(--matt);backdrop-filter:var(--matt)}.neu .note .n{font-size:16px;font-weight:600}.neu .cats{grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:12px}.neu .cats:has(>:nth-child(3)),.neu .cats[data-list=today-small]{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))}.neu .rooms{gap:12px;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr))}.neu .day.today{background:rgba(255,255,255,.22)}
.neu .todo i{border-width:1.6px}.neu .todo-row,.neu .wide .todo{background:rgba(205,228,238,.055)}.neu .todo-row .todo{background:none}.neu .new input,.neu .slide input[type=text]{border:0;background:rgba(205,228,238,.1);outline-offset:-2px}
.neu .hours>div{background:rgba(205,228,238,.055)}.neu .week>div{border-color:rgba(255,255,255,.07)}.neu .sheet .pair{gap:8px}
.wrap.neu.edit .n-flow>section{position:relative;margin-top:20px;padding:4px;border-radius:30px;box-shadow:0 0 0 1px rgba(255,255,255,.16)}.edit .n-flow>section>.grip{top:4px;right:4px}.edit :is(.n-rm,.n-gk,.n-ka)>.grip{pointer-events:auto;position:absolute}.edit .n-flow>section>.eye{left:auto;right:54px;top:4px;width:44px;height:44px;background:rgba(0,0,0,.38)}.edit .n-flow>section>h3:first-child{margin-top:12px}
.edit .n-teil{position:relative;border-radius:28px;box-shadow:0 0 0 1px rgba(255,255,255,.14);padding:4px 8px;margin-top:14px}.edit .n-teil>.grip{top:4px;right:4px}
.neu .tr0{margin:10px 0 0}
@container(min-width:1100px){.wrap.neu{padding-inline:44px}}
@container(min-width:1000px){.n-nav button{padding:0 8px 0 13px;gap:9px;font-size:15px}.n-nav .n-k{font-size:12.5px}}
@container(max-width:699px){
 .n-hd h1{font-size:30px}.n-up{display:grid;gap:10px}.n-nt{display:block;position:relative;border-radius:28px;background:var(--glas);-webkit-backdrop-filter:var(--matt);backdrop-filter:var(--matt);box-shadow:var(--kante);overflow:hidden}.n-nt>.n-nz{background:none;box-shadow:none;border-radius:0}.n-nt>.n-nz.rot{background:rgba(255,120,100,.34)}.n-nt>.n-nz+.n-nz,.n-fu{border-top:1px solid rgba(255,255,255,.08)}.n-nt:not(.mehr)>.n-nz.vers{display:none}.n-fu{display:flex}.n-fu .mehr{flex:1;min-height:46px;padding:0 18px;color:var(--ink2);font-size:15px;text-align:left}
 .n-ov{padding:7px 9px}.n-fg{grid-template-columns:repeat(min(var(--n),3),1fr)}.n-fg .w{display:none}.n-fg .n-n{font-size:21px}.n-ov .n-sky{width:calc(100% + 18px);margin:-12px -9px -7px}
 .n-ga{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.n-ga>:last-child:nth-child(odd):not(:only-child){grid-column:1/-1}.n-rm{padding:14px}.n-rh{display:flex;flex-wrap:wrap}.n-rh b{flex:1 1 100%;font-size:16.5px}.n-rh .n-n{font-size:21px;order:1}.n-rh .n-k{flex:1;min-width:0;order:2;text-align:right}.n-rm :is(.n-bl){display:none}.n-sr{gap:8px}
 .n-gk{padding:14px;min-height:126px}.n-flow>section>h3:first-child{margin-top:24px}
 .n-ks{grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:44%;gap:10px;overflow-x:auto;scrollbar-width:none;scroll-snap-type:x proximity;margin:0 -16px;padding:0 16px;scroll-padding:16px}.n-ks>*{scroll-snap-align:start}.n-ks:has(>:only-child){grid-auto-columns:100%}.n-ks:has(>:nth-child(2):last-child){grid-auto-columns:calc(50% - 5px)}
 .n-nav{order:999;position:sticky;z-index:5;bottom:max(12px,env(safe-area-inset-bottom));display:grid;grid-template-columns:none;grid-auto-flow:column;grid-auto-columns:1fr;gap:0;margin:26px -4px 0;padding:6px;border-radius:34px;background:rgba(22,28,32,.82);-webkit-backdrop-filter:var(--matt);backdrop-filter:var(--matt);box-shadow:var(--kante),0 8px 26px rgba(0,0,0,.35)}.n-nav button,.n-nav .mh{display:grid;justify-items:center;align-content:center;gap:3px;min-height:56px;padding:0 2px;border-radius:28px;background:none;box-shadow:none;font-size:13px;font-weight:400}.n-nav button>span{max-width:100%}.n-nav .nl,.n-nav .n-k{display:none!important}
 .neu .cats{grid-template-columns:repeat(2,minmax(0,1fr))}.neu .rooms{grid-template-columns:minmax(0,1fr)}
}
@container(max-width:699px){.wrap.neu{padding:18px 16px 24px}}
@media(max-width:600px){.wrap.neu{padding:18px 16px 24px}dialog.neu:not(.idle),dialog.neu.n-breit{width:100%;max-width:100%;border-radius:32px 32px 0 0}.neu .sheet{padding:0 16px 28px}.n-zw.drei{grid-template-columns:repeat(3,1fr)}.n-zw.drei .n-bt{padding:0 8px;gap:6px;font-size:14px}.neu.ring{padding:18px 16px}.n-zuk{right:12px;top:12px}}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.wrap.neu{--glas:linear-gradient(rgba(196,226,238,.1),rgba(196,226,238,.04)),rgba(18,27,33,.9)}}
@media(prefers-reduced-transparency:reduce){.wrap.neu{--matt:none;--glas:#18232a}}
.n-aw{display:flex;align-items:center;gap:16px;padding:4px 6px}.n-aw .n-n{font-size:40px;line-height:1.1;white-space:nowrap}.n-aw .n-k{white-space:normal}.n-ab{height:8px;border-radius:4px;background:rgba(255,255,255,.13);overflow:hidden;margin:2px 6px 6px}.n-ab i{display:block;height:100%;border-radius:4px;background:#cfdde2;transition:width .5s}.n-ab.laed i{background:rgb(var(--gut))}
.n-pi{display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:8px;margin-bottom:12px}.n-pi .pill.ctl{grid-column:1/-1}.n-gr>.kein{border:0!important;padding:4px 0}.n-gr>.kein .pill{width:100%}
.n-tw{width:22px;height:22px;border-radius:50%;flex:none;box-shadow:inset 0 0 0 2px rgba(255,255,255,.4)}[aria-pressed=true]>.n-tw{box-shadow:inset 0 0 0 7px rgb(var(--gut))}
.n-al .z{font-weight:400;opacity:.85}.n-al.off{opacity:.6}.n-wx section>h3{margin-top:20px}.n-bt .i{width:21px;height:21px}.neu .wheel.ws{touch-action:none}.neu .wheel.ws::before,.neu .wheel.ws::after{display:none}
.n-box{padding:12px 14px 4px}.n-box .n-ko{margin:0 0 8px}.n-box .n-gr{background:none;padding:0;box-shadow:none}.n-box .n-gr.pad{padding:0 0 8px}.neu .cols>.box{border:0}
.n-fu:has(.n-un){display:flex}.n-fu .mehr{display:none}.n-un{border-radius:22px}.n-who>.n-un{margin:-4px -10px -4px 0}
.neu.neu .n-gr>.kein .pill,.neu.neu.neu .n-gr>.kein .pill:is(.amber,.blue,.green,.orange,.red){background:none;box-shadow:none;padding-left:4px;padding-right:0}.neu .kein .pill .i{color:var(--ink)}
.neu.ring .sheet{min-height:calc(100dvh - 44px);display:flex;flex-direction:column;padding:0}
.n-mi button{text-align:center}
@container (max-width:480px){.n-hd.lang .n-hl>.i+span{display:none}.n-hd.lang .n-hl:has(.i+span){width:46px;padding:0;justify-content:center}}
.n-al .z{flex:none;padding-left:4px}.n-al .n-x{overflow:hidden;text-overflow:ellipsis}

/* Kamera und Termine nebeneinander */
.n-duo{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:0 12px}.n-duo.um{grid-template-columns:minmax(0,7fr) minmax(0,5fr)}.n-duo>section{display:flex;flex-direction:column}.n-duo>section>:is(h3,.n-ko){margin:20px 4px 8px;min-height:44px;display:flex;align-items:center}.n-duo .n-ko h3{margin:0}.n-duo .n-ks,.n-duo .rooms{flex:1}.n-duo .n-ks{grid-auto-rows:1fr}.n-duo .n-ka{height:100%;min-height:100%}
.n-flow>section>.n-ko{margin:20px 4px 8px}.n-flow .n-ko{padding:0}.n-flow .n-ko h3{margin:0}
.n-lk{display:inline-flex;align-items:center;gap:4px;min-height:44px;padding:0 6px 0 14px;font-size:14.5px;font-weight:600;color:var(--ink2);text-shadow:0 1px 5px rgba(0,0,0,.65)}.n-lk .i{width:17px;height:17px}
.n-kg.gross0{grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:12px}
.neu .brief{columns:3 280px;margin-top:4px}
/* Ränder, damit sich jeder Knopf von seiner Fläche abhebt */
.n-rb:not(.on,.run,.heiss,.gr0),.n-ls,.n-al,.n-bt:not(.heiss),.n-szn button:not(.heiss),.n-chips button,.n-seg button,.neu .pill.pill,.neu .round,.n-ok,.n-vr{box-shadow:var(--rand)}.n-hd .n-rb.n-rb,.wrap.neu.neu .cats .pill{box-shadow:var(--kante)}.n-al.on{box-shadow:none}.neu.neu .n-pi .pill{background:rgba(205,228,238,.085)}
dialog.neu .n-gr:not(.wi),dialog.neu :is(.n-gk,.n-gr:not(.wi)){background:rgba(205,228,238,.07);box-shadow:inset 0 0 0 1px rgba(214,232,240,.08)}.n-box .n-gr.n-gr{background:none;box-shadow:none}
.n-ls:not(.zwei) em+b,.n-al .z{margin-left:auto}
/* Klima im Zimmer */
.n-kl{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}.n-me{position:relative;flex:1 1 140px;display:flex;flex-direction:column;gap:6px;min-width:0;min-height:104px;padding:12px 14px 0;border-radius:22px;overflow:hidden;text-align:left;background:linear-gradient(rgba(var(--f),.1),rgba(var(--f),.03)),rgba(205,228,238,.05);box-shadow:inset 0 0 0 1px rgba(var(--f),.24)}
.n-me .l{display:flex;align-items:flex-start;gap:7px;font-size:13.5px;line-height:1.25;color:var(--ink2)}.n-me .l>span{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:break-word}.n-me .l .i{width:18px;height:18px;flex:none;color:rgb(var(--f))}.n-me .w{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 8px;margin-top:auto;padding-bottom:4px}.n-me .n-n{font-size:22px;white-space:nowrap}.n-me.bad .n-k{color:rgb(var(--f));font-weight:600}.n-me:not(:has(.curve)) .w{padding-bottom:12px}
.n-me .curve{position:relative;inset:auto;display:block;height:30px;margin:0 -14px;border-radius:0}.n-me .curve svg{height:100%;-webkit-mask-image:none;mask-image:none}.n-me .curve path{fill:rgb(var(--f));opacity:.16}.n-me .curve path+path{fill:none;stroke:rgb(var(--f));opacity:.9}
.n-th{flex-basis:100%}.n-th .z{display:flex;align-items:center;flex-wrap:wrap;gap:8px 12px}.n-th .auf{flex:1 1 120px;min-width:0;text-align:left;display:grid;gap:4px}.n-th .n-n{font-size:28px}.n-th .st{display:flex;align-items:center;gap:6px;padding:4px;border-radius:28px;background:rgba(0,0,0,.22);font-size:15px;font-weight:600;font-variant-numeric:tabular-nums}.n-th .st>span{min-width:64px;text-align:center}
/* Zimmer als Fenster: auf großen Bildschirmen zwei Spalten */
.n-sp>section>h3{margin-top:20px}.n-sp>section:first-child>h3{margin-top:0}.n-sp .n-ko{padding-right:6px}
@media(min-width:900px){dialog.neu.n-breit:has(.n-sp.zwei,.gross0){width:min(1080px,calc(100vw - 48px))}.n-sp.zwei{columns:2;column-gap:22px}.n-sp.zwei>section{break-inside:avoid;display:inline-block;width:100%;margin:0 0 8px}.n-sp.zwei>section>h3{margin:0 4px;min-height:44px;display:flex;align-items:center}.n-sp.zwei>section>.n-ko{margin:0}}
.n-ls.eng::after{opacity:0}.n-gr .kein .pill{overflow:hidden}.n-gr .kein .pill .track{border-radius:18px}
@container(max-width:1099px){.n-duo.n-duo{grid-template-columns:repeat(2,minmax(0,1fr))}}
.n-ls.zwei>:is(span,i){row-gap:0}
.n-kl.stack{display:flex;flex-direction:row}.n-kl.stack>*{flex:1 1 136px;width:auto;min-width:0}.n-kl.stack>.n-th{flex-basis:100%}.n-szn.stack{grid-template-columns:repeat(auto-fill,minmax(92px,1fr))}
.n-th:not(:has(.curve)){padding-bottom:12px}.n-me.n-th:not(:has(.curve)) .w{padding-bottom:0}
/* ================= Stil „Sanft“ ================= */
.neu{--ink:#f3f2ef;--ink2:#b6b8c1;--licht:240,207,138;--glut:243,185,138;--gut:168,216,189;--s1:#ffffff14;--rand:0 0 #0000;--dicht:#191c24;--matt:none;--glas:rgba(20,23,31,.72);--kante:inset 0 0 0 1px #ffffff17;--s-rot:#f2948f;--s-licht:#f0cf8a;--s-roll:#a9c8ec;--s-schalt:#a8d8bd;--s-klima:#efb0a6;--s-warn:#f3b98a;--s-musik:#c5b8ea;--s-dunkel:#181b22;--s-karte:rgba(20,23,31,.72);--s-linie:#ffffff17;--s-schrift:"Segoe UI Variable Display",var(--ha-font-family-body,"Segoe UI"),system-ui,-apple-system,Roboto,sans-serif;font-size:15px}
.neu.neu.neu.neu.neu.neu.neu{--c-amber:var(--s-licht);--c-green:var(--s-schalt);--c-red:var(--s-rot);--c-orange:var(--s-warn);--c-blue:var(--s-roll);--soft:#b6b8c1;--tile:#ffffff12;--dim:#ffffff12;--card:#ffffff0d;--rm:#ffffff0d;--amber:rgba(240,207,138,.24);--blue:rgba(169,200,236,.22);--green:rgba(168,216,189,.2);--red:rgba(242,148,143,.3);--orange:rgba(243,185,138,.24)}
.bg:is(.calm,.eco)+.neu{--glas:rgba(20,23,31,.72)}
.neu small{font-size:13px;color:var(--ink2);font-weight:400}.neu b{font-weight:600}.neu .i{stroke-width:1.7}
.wrap.neu{max-width:1548px;margin-inline:auto;padding:32px 34px 60px}
.n-g,.n-gk,.n-gr{border-radius:32px}.n-rb{width:46px;height:46px}.n-k{font-size:13px}.n-v{font-size:15px}.n-n{font-family:var(--s-schrift);font-weight:400}
.s-c-rot{color:var(--s-rot)!important}.s-c-licht{color:var(--s-licht)!important}.s-c-roll{color:var(--s-roll)!important}.s-c-schalt{color:var(--s-schalt)!important}.s-c-klima{color:var(--s-klima)!important}.s-c-warn{color:var(--s-warn)!important}.s-c-musik{color:var(--s-musik)!important}
.neu .off.off{color:var(--s-warn);font-weight:600}
.s-karte{background:var(--s-karte);border-radius:36px;box-shadow:inset 0 0 0 1px var(--s-linie)}
.s-pille{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:99px;min-height:42px;padding:0 18px;font-weight:600;font-size:14px;background:var(--s1);white-space:nowrap;flex:none;text-align:center;transition:background .2s,color .2s}.s-pille .i{width:18px;height:18px}.s-pille.hell{background:var(--ink);color:var(--s-dunkel)}.s-pille.akt{background:var(--s-schalt);color:var(--s-dunkel)}.s-pille.frag{background:var(--s-warn);color:var(--s-dunkel)}.s-pille:disabled{opacity:.45}label.s-pille{cursor:pointer}.s-pille.s-weit{width:100%;min-height:52px;margin-bottom:8px}
.s-zahl{font:400 26px/1.2 var(--s-schrift);font-variant-numeric:tabular-nums;letter-spacing:-.02em;white-space:nowrap}.s-zahl small{display:inline!important;font-size:.6em;margin-left:3px;letter-spacing:0}
/* Kopf */
.s-kopf{display:flex;align-items:center;gap:14px;margin-bottom:26px}.s-kopf>[data-k=t]{flex:1;min-width:0}.s-kopf h1{font:600 32px/1.15 var(--s-schrift);letter-spacing:-.015em;margin:0;overflow-wrap:anywhere}.s-kopf p{color:var(--ink2);margin:3px 0 0;font-size:15px}
.s-leute{display:flex}.s-leute .n-av{width:42px;height:42px;margin-left:-8px;box-shadow:0 0 0 3px #171b25}.n-av{background:var(--c);color:var(--s-dunkel)}.n-av.weg{background:#333843;color:var(--ink2)}
.s-ausk{display:flex;align-items:center;gap:10px;height:46px;padding:0 20px 0 15px;border-radius:23px;background:var(--s1);font-weight:600;flex:none;transition:background .25s,color .25s}.s-ausk.an{background:var(--s-licht);color:var(--s-dunkel)}.s-ausk.heiss{position:relative;overflow:hidden;background:rgba(var(--glut),.26)}.s-ganz{margin-bottom:6px}.s-ganz .s-ausk{width:100%;justify-content:center}
.s-mm{position:relative}.s-menu{position:absolute;right:0;top:56px;z-index:9;width:290px;max-width:calc(100vw - 32px);background:#1d2029;border:1px solid var(--s-linie);border-radius:30px;box-shadow:0 18px 50px #0009;overflow:hidden;animation:n-rein .2s var(--ease)}.s-menu button{display:flex;gap:14px;align-items:center;width:100%;padding:14px 20px;text-align:left}.s-menu button+button{border-top:1px solid var(--s-linie)}.s-menu span{flex:1}.s-menu small{display:block}
/* Seite */
.s-haupt{display:grid;grid-template-columns:minmax(0,1fr) 340px;gap:0 32px;align-items:start}.s-zwei{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:0 32px;align-items:start}.s-zwei.ein{grid-template-columns:minmax(0,1fr)}.s-haupt>*,.s-zwei>*{min-width:0}
.s-seite h2{font:600 17px/1.3 inherit;font-size:17px;font-weight:600;margin:32px 0 13px 6px;display:flex;align-items:center;gap:10px;min-height:30px;letter-spacing:0}.s-seite h2 button{margin-left:auto;font-size:14px;font-weight:400;color:var(--ink2);min-height:40px;margin-block:-5px;padding:0 8px}.s-h{display:flex;align-items:center;gap:10px;margin-top:32px}.s-h h2{margin:0 0 13px 6px;flex:1}.s-h>:not(h2){margin-bottom:13px}
.s-seite [data-col]>.s-bl:first-child>h2,.s-seite [data-col]>.s-bl:first-child>.s-h{margin-top:0}
.s-bl .cats{display:grid}
/* Aufgaben */
.s-tun{display:flex;flex-wrap:wrap;overflow:hidden}.s-tun>*{flex:1 1 280px;overflow:hidden;display:flex;align-items:center;gap:14px;padding:15px 16px 15px 20px;box-shadow:-1px 0 0 var(--s-linie),0 -1px 0 var(--s-linie);min-height:80px;box-sizing:border-box}.s-tun span{flex:1;min-width:0}.s-tun :is(b,small){display:block;overflow-wrap:break-word}.s-tz{display:flex;align-items:center;gap:14px;flex:1;min-width:0;text-align:left}.s-ti{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;flex:none!important;background:var(--c);color:var(--s-dunkel);margin-left:-8px}
.s-haken{width:34px;height:34px;border-radius:50%;background:var(--s-schalt);color:var(--s-dunkel);display:grid;place-items:center;flex:none;margin:0 -6px}.weg .s-haken{animation:s-pop .35s cubic-bezier(.3,1.5,.5,1)}.s-haken path{stroke-width:2.4}.weg .s-haken path{stroke-dasharray:24;animation:s-zeich .4s .12s both}.s-tun>.weg{gap:14px}.weg .s-pille{padding:0 13px;font-weight:400;color:var(--ink2)}.s-tun .weg b{color:var(--ink2);background:linear-gradient(currentColor,currentColor) 0 55%/100% 1.5px no-repeat;display:inline;animation:s-strich .35s .1s both}@keyframes s-pop{from{transform:scale(.3);opacity:0}}@keyframes s-zeich{from{stroke-dashoffset:24}to{stroke-dashoffset:0}}@keyframes s-strich{from{background-size:0 1.5px}}
.s-bild{width:auto;height:46px;fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:2;color:#dfe5ec;overflow:visible;flex:none;display:block}.s-bild .g{fill:#9cc0e6;fill-opacity:.32;stroke-width:1.4}.s-bild .d{stroke-width:3}.s-bild .h{stroke-width:2.6}.s-bild.auf{color:var(--s-warn)}.s-bild.auf .loch{fill:var(--s-warn);fill-opacity:.2}.s-bild .g.zu{stroke:#dfe5ec}.s-hin .s-bild{height:78px}.s-tun .s-bild{height:40px}.s-paar{display:flex;gap:9px;flex:none}.s-fb0{width:56px;display:grid;place-items:center;flex:none}
.s-hin{display:flex;align-items:center;gap:20px;padding:18px 26px;margin-bottom:24px;background:linear-gradient(rgba(243,185,138,.16),rgba(243,185,138,.16)),var(--s-karte);box-shadow:inset 0 0 0 1px rgba(243,185,138,.45)}.s-hin b{font-size:19px;display:block}.s-hin small{font-size:15px}
/* Werte und Szenen */
.s-werte{display:flex;margin-top:26px;padding-left:6px}.s-werte>button{flex:1;padding:4px 14px 4px 18px;border-left:1px solid var(--s-linie);min-width:0;text-align:left}.s-werte>button:first-child{padding-left:0;border:0}.s-werte>button>small{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.s-szenen{display:flex;gap:9px;margin-top:26px;flex-wrap:wrap}.s-szenen button,.s-bl .n-szn button{display:flex;gap:9px;align-items:center;min-height:44px;height:44px;padding:0 18px 0 14px;border:1px solid #ffffff38;border-radius:22px;background:none;font-weight:600;font-size:14px;flex:none;white-space:nowrap;transition:background .2s,color .2s}.s-szenen .i,.s-bl .n-szn .i{width:19px;height:19px;color:inherit}.s-szenen .los,.s-bl .n-szn .los{background:var(--ink);color:var(--s-dunkel)}.s-szenen .frag,.s-bl .n-szn .heiss{background:var(--s-warn);color:var(--s-dunkel);border-color:transparent;box-shadow:none}.s-bl .n-szn,.s-bl .n-szn.stack{display:flex;flex-wrap:wrap;gap:9px}
/* Räume */
.s-gross{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:16px}.s-klein{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:16px}.s-gross+.s-klein{margin-top:16px}
.s-raum{padding:14px;position:relative;transition:background .4s;min-width:0}.s-auf0{position:absolute;inset:0;border-radius:inherit}.s-raum>:not(.s-auf0),.s-fzk>:not(.s-auf0){position:relative;pointer-events:none}:is(.s-raum,.s-fzk) :is(.geht,.geht *){pointer-events:auto}.geht i{pointer-events:none!important}
.s-raum .o{display:flex;align-items:flex-start;gap:8px;padding:6px 10px 16px}.s-raum .o>div,.s-nk>div{flex:1;min-width:0}.s-raum h3{font-size:17px;font-weight:600;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.s-raum .o small,.s-nk>div small{display:block;min-height:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.s-pw{width:42px;height:42px;margin:-4px -5px 0 4px}.s-pw.an{background:var(--pf);color:var(--s-dunkel)}
.s-nk{border-radius:33px;padding:12px 20px;display:flex;align-items:center;min-height:66px;box-sizing:border-box}.s-nk h3{font-size:15px}.s-nk .s-zahl{font-size:19px}
/* Licht */
.n-ls,.n-al{--h:52px;height:var(--h);border-radius:99px;font-size:15px}.n-ls>span,.n-ls>i{gap:11px;padding:0 20px 0 17px}.n-ls>i{background:var(--m,rgb(var(--f,var(--licht))));color:var(--s-dunkel);clip-path:inset(0 calc(100% - max(var(--h),var(--v))) 0 0 round 99px)}.n-ls.aus>i{clip-path:inset(0 calc(100% - var(--h)) 0 0 round 99px);opacity:0}.n-ls::after{display:none}.n-ls .i,.n-al .i{width:22px;height:22px}.n-ls em{font-weight:600}.n-ls b{font-weight:600;font-size:14px;opacity:1}.n-ls em small{font-weight:400;margin-left:4px;color:inherit;opacity:.8}.n-al{padding:0 20px 0 17px;gap:11px}.n-al.on{color:var(--s-dunkel)}.n-al .z{font-size:14px;font-weight:600;opacity:1}.n-ls>i>*{flex:none}.n-ls>i>em{flex:0 1 auto;min-width:0}
.n-lr>.fb{right:6px;top:6px;width:40px;height:40px;background:#1b1e26;z-index:1}.n-lr>.fb .i{width:20px;height:20px}.n-lr>.fb:has(>*)::after{display:none}.fb::after{width:20px;height:20px;box-shadow:none}.n-lr:has(.fb) .n-ls>:is(span,i),.n-lr:has(.fb) .n-al{padding-right:60px}.s-punkte{display:flex}.s-punkte i{width:11px;height:11px;border-radius:50%;margin-left:-4px;box-shadow:0 0 0 1.5px #1b1e26}.s-punkte i:first-child{margin:0}
.s-stapel{display:grid;gap:9px;margin-bottom:12px}.s-bl .s-stapel{margin:0}.n-ls.s-akku{--h:44px}.n-ls.zwei em{font-size:12px;font-weight:400}
/* Rollläden */
.s-fen{flex:none;display:block;height:46px;width:auto;stroke:none;overflow:visible}.s-panz{transition:transform .9s linear}.s-roll{display:flex;align-items:center;gap:11px;padding:9px 5px 0;font-size:14px}.n-gr .s-roll{padding:9px 0}.s-roll>span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.s-roll>span :is(b,span){display:block}.s-roll>span b+span{color:var(--ink2)}.s-fbt{display:flex;gap:5px;flex:none}
.s-pf{display:flex;gap:7px;flex:none}.s-pf .n-rb{width:42px;height:42px}.s-pf .n-rb .i{width:18px;height:18px}.n-rb.run{background:var(--s-roll);color:var(--s-dunkel);box-shadow:none}.s-pf .n-rb:disabled{opacity:.32}
.s-fgr{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:16px}.s-fk{padding:12px}.s-fk .s-fbt{width:100%}.s-fk .s-fen{width:100%;height:150px}.s-fk .z{display:flex;align-items:center;gap:8px;padding:11px 2px 1px 9px}.s-fk .z>div:first-child{flex:1;min-width:0}.s-fk :is(b,small){display:block}.s-fk.eins{grid-column:1/-1;display:flex;align-items:center;gap:20px;padding:14px}.s-fk.eins .s-fbt{width:auto}.s-fk.eins .s-fen{width:auto;height:146px}.s-fk.eins .z{flex:1;flex-wrap:wrap;gap:14px;padding:0 8px 0 0}.s-fk.eins .z>div:first-child{flex:1 0 100%}.s-fk.eins b{font-size:18px}
/* Listen */
.n-gr{padding:0 20px}.n-tr{min-height:58px;gap:14px}.n-gr>*+*:not(.kein){border-color:var(--s-linie)}.s-liste{overflow:hidden}.s-liste>.n-tr{padding:8px 20px;box-sizing:border-box}.s-liste>*+*{border-top:1px solid var(--s-linie)}.s-liste>.n-tr>small{font-size:14px;text-align:right;max-width:58%}.s-liste .n-x{font-size:15px}.s-liste .n-x small{display:block}
@media(hover:hover){.s-liste>button:hover,.s-menu button:hover{background:#ffffff08}.s-pille:hover:not(.hell,.akt,.frag,:disabled),.s-ausk:not(.an):hover{background:#ffffff21}}
.s-ter{display:block;width:100%;box-sizing:border-box;padding:8px 24px;text-align:left}.s-ter p{margin:12px 0;color:var(--ink2)}.s-ter .te{display:grid;grid-template-columns:72px 1fr auto;gap:10px;padding:12px 0}.s-ter .te+.te{border-top:1px solid var(--s-linie)}.s-ter i{font-style:normal;color:var(--ink2)}.s-ter b{overflow:hidden;text-overflow:ellipsis}
.s-li>.n-tr{padding:9px 18px 9px 13px;min-height:52px}.s-li .hk{width:28px;height:28px;border-radius:50%;box-shadow:inset 0 0 0 2px #ffffff55;flex:none;display:grid;place-items:center;transition:background .2s}.s-li .hk .i{width:18px;height:18px;opacity:0}.s-li .fert .hk{background:var(--s-schalt);box-shadow:none;color:var(--s-dunkel)}.s-li .fert .hk .i{opacity:1}.s-li .fert .n-x{color:var(--ink2);text-decoration:line-through}
.s-kams{display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}.n-ka{border-radius:30px}.s-kams .n-ka b{left:20px;bottom:14px}
/* Autos, Roboter, Haushalt, Pflanzen */
.s-fz{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:16px}.s-fzk{padding:18px 16px 14px;position:relative;display:flex;flex-direction:column}.s-fzb{height:112px;margin-bottom:8px;display:grid;place-items:center}.s-fzb svg,.s-fzb img{width:100%;height:100%;object-fit:contain;display:block;stroke-width:initial;overflow:visible}.s-fzb .s-rob{height:78px}.s-lade{display:block;height:6px;border-radius:3px;background:#ffffff1f;overflow:hidden}.s-lade i{display:block;height:100%;border-radius:3px;transition:width .5s}.s-fzk>.s-lade{margin:0 6px 13px}.s-lade.laedt i{animation:s-laedt 1.8s ease-in-out infinite}@keyframes s-laedt{50%{opacity:.45}}
.s-fzk .o{display:flex;align-items:baseline;gap:8px;padding:0 6px}.s-fzk .o b{flex:1;min-width:0}.s-fzk .s-zahl{font-size:22px}.s-fzk>small{display:block;padding:0 6px;min-height:36px;flex:1}.s-kn2{display:flex;gap:8px;margin-top:8px}.s-kn2 .s-pille{flex:1;padding:0 8px;min-width:0}
.sheet .s-fzb{height:170px}.sheet .s-fzb .s-rob{height:120px}.sheet .s-fzb+.s-lade{margin:0 6px 16px}.s-aend{display:flex;align-items:center;gap:10px;margin:14px auto 2px;min-height:44px;padding:0 16px;color:var(--ink2);font-size:14px}.s-aend .i{width:18px;height:18px}
.s-wahlr,.s-lacke{display:flex;gap:8px;flex-wrap:wrap}.s-lacke{gap:12px;padding:4px}.s-lacke button,.s-eigf{width:44px;height:44px;border-radius:50%;background:var(--c);border:2px solid #ffffff40;box-sizing:border-box}.s-lacke [aria-pressed=true],.s-eigf.an{outline:3px solid #fff;outline-offset:3px}.s-eigf{border-style:dashed;display:grid;place-items:center;position:relative;cursor:pointer}.s-eigf .i{width:20px;height:20px}.s-eigf input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}
.s-hh{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:16px}.s-hhk{display:flex;align-items:center;gap:16px;border-radius:32px;padding:14px 20px 14px 16px;text-align:left;min-width:0}.s-hhk>span{flex:1;min-width:0}.s-hhk :is(b,small){display:block}.s-hhk .s-lade{margin-top:10px}.s-hg{width:62px;height:70px;stroke:none;fill:none;flex:none}.s-topf{width:62px;height:68px;stroke:none;fill:none;flex:none}.s-trommel{transform-origin:32px 42px;animation:s-dreht 3.5s linear infinite}@keyframes s-dreht{to{transform:rotate(1turn)}}
.s-pfk{display:flex;align-items:center;gap:20px;margin:0 6px 16px}.s-pfk .s-topf{width:124px;height:136px}.s-pfk .s-zahl{font-size:38px}.s-pfk p{margin:2px 0}.s-verl{position:relative;height:110px;overflow:hidden;border-radius:26px}.s-verl .curve{position:absolute;inset:14px 0 0;display:block}.s-verl .curve svg{width:100%;height:100%;-webkit-mask-image:none;mask-image:none}.s-verl .curve path{fill:var(--s-roll);opacity:.16;stroke:none}.s-verl .curve path+path{fill:none;stroke:var(--s-roll);opacity:1;stroke-width:2;vector-effect:non-scaling-stroke}
/* Fenster */
dialog.neu:not(.idle){width:min(480px,calc(100vw - 32px));border-radius:40px}dialog.neu.n-breit{width:min(760px,calc(100vw - 32px))}dialog.neu::backdrop{background:#07080cb8}.neu .sheet .bar h2{font-size:20px;letter-spacing:0}
.n-seg [aria-pressed=true].n-seg [aria-pressed=true],.n-seg button[aria-pressed=true],.n-chips button[aria-pressed=true]{background:var(--ink);color:var(--s-dunkel)}.n-schalter{background:#ffffff2b}[aria-checked=true] .n-schalter{background:var(--s-schalt)}[aria-checked=true] .n-schalter::after{background:var(--s-dunkel)}.n-bt.heiss,.n-kv .gross.heiss{background:var(--s-warn);color:var(--s-dunkel);box-shadow:none}.n-bt.an{background:var(--s-schalt);color:var(--s-dunkel)}.n-mt .gr0{background:var(--s-musik);color:var(--s-dunkel)}.n-pf{background:radial-gradient(closest-side,#23272f 84%,transparent 86%),conic-gradient(var(--f,var(--s-schalt)) var(--p),#ffffff21 0)}
dialog.neu .n-gr:not(.wi),dialog.neu :is(.n-gk,.n-gr:not(.wi)){background:#ffffff0a;box-shadow:inset 0 0 0 1px var(--s-linie);border-radius:30px}dialog.neu .n-gr:has(>.s-roll){padding:0 14px}
/* Warnungen */
.neu.alarm:not(.idle)[open]{width:100vw;height:100dvh;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0;background:#a3282a;overflow:auto;animation:s-auf .3s}@keyframes s-auf{from{opacity:0}}.s-alarm{min-height:100dvh;box-sizing:border-box;display:grid;place-items:center;padding:24px;background:linear-gradient(#b53234,#8d1f24);color:#fff}.s-alarm.blau{background:linear-gradient(#2a6cb0,#1d4d87)}.s-alarm .ai{width:min(860px,100%);text-align:center}.s-alarm .ai.weit{width:min(1080px,100%)}.s-alarm h1{font:600 clamp(30px,5vw,50px)/1.15 var(--s-schrift);margin:22px 0 8px}.s-alarm p{text-wrap:balance;font-size:19px;max-width:34em;margin:0 auto 6px}.s-alarm .wann{font-size:15px;opacity:.88}.s-alarm small{color:#fff}
.s-puls{width:128px;height:128px;border-radius:50%;margin:0 auto;display:grid;place-items:center;background:#fff;color:#b53234;position:relative}.blau .s-puls{color:#2a6cb0}.s-puls .i{width:64px;height:64px}.s-puls::before,.s-puls::after{content:"";position:absolute;inset:0;border-radius:50%;border:3px solid #fff;animation:s-puls 2s ease-out infinite}.s-puls::after{animation-delay:1s}.s-puls.still::before,.s-puls.still::after{animation:none;opacity:0}@keyframes s-puls{from{transform:scale(1);opacity:.7}to{transform:scale(1.75);opacity:0}}
.s-at{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:30px}.s-at button{min-height:62px;border-radius:31px;padding:0 30px;font-weight:600;font-size:17px;background:#ffffff26;display:flex;align-items:center;justify-content:center;gap:11px}.s-at .h1{background:#fff;color:var(--s-dunkel)}.s-at .frag{background:var(--s-warn);color:var(--s-dunkel)}.s-at button:disabled{opacity:.75}
.s-ausser{margin:26px auto 0;display:grid;gap:8px;max-width:520px}.s-ausser>div{background:#0003;border-radius:24px;padding:12px 20px;display:flex;gap:12px;align-items:center;text-align:left}.s-ausser :is(b,small){display:block}.s-kopfk{display:flex;align-items:center;gap:18px;text-align:left;margin-bottom:20px}.s-kopfk h1{margin:0;font-size:clamp(26px,4vw,40px)}.s-kopfk .s-puls{width:68px;height:68px;margin:0;flex:none}.s-kopfk .s-puls .i{width:34px;height:34px}.s-alk{display:grid;grid-template-columns:1fr 1fr;gap:14px}.s-alk .n-ka{max-height:32vh}.s-alk.eine{grid-template-columns:repeat(3,1fr)}.s-alk .gross{grid-column:1/-1;order:-1;max-height:46vh}
.s-streif{display:flex;align-items:center;gap:14px;width:100%;box-sizing:border-box;background:#b53234;color:#fff;border-radius:30px;padding:14px 22px;margin-bottom:14px;text-align:left}.s-streif.blau{background:#2a6cb0}.s-streif.gut{background:#33493f}.s-streif>span{flex:1}.s-streif :is(b,small){display:block}.s-streif small{color:#fff}
.tips.neu .tip{--c:var(--s-schalt);border-radius:36px;border:1px solid color-mix(in srgb,var(--c) 60%,transparent);background:color-mix(in srgb,var(--c) 14%,#20242f);box-shadow:0 14px 44px #000a;animation:n-rein .35s var(--ease)}.tips.neu .tip:has(>.red){--c:var(--s-rot)}.tips.neu .tip:has(>.orange){--c:var(--s-warn)}.tips.neu .tip:has(>.amber){--c:var(--s-licht)}.tips.neu .tip:has(>.blue){--c:var(--s-roll)}.tips.neu .tip>.i{box-sizing:border-box;width:42px;height:42px;padding:10px;border-radius:50%;background:var(--c);color:var(--s-dunkel)}.tips.neu .tip b{font-size:15px}.tips.neu .tip span{font-size:13px}.tips.neu .act.blue{background:var(--ink);color:var(--s-dunkel)}
/* Anordnen */
.s-edl{position:sticky;top:calc(var(--header-height,56px) + 10px);z-index:12;display:flex;align-items:center;gap:10px;background:#242936f5;box-shadow:inset 0 0 0 1px #ffffff3a,0 12px 34px #0009;border-radius:34px;padding:12px 14px 12px 24px;margin-bottom:18px}.s-edl>span{flex:1;min-width:0}.s-edl :is(b,small){display:block}
.s-bl.s-ed{border:1.5px dashed #ffffff4d;border-radius:34px;padding:10px 12px 14px;margin-bottom:14px;background:#ffffff05}.s-bk{display:flex;align-items:center;gap:8px;min-height:44px}.s-bk b{flex:1;min-width:0}.s-in{margin-top:6px;pointer-events:none}.s-in>h2:first-child,.s-in>.s-h:first-child{display:none}.s-in :is(.s-griff,.s-aug){pointer-events:auto!important}.s-in :is(.geht,.geht *){pointer-events:none}.s-in>:is(.s-werte,.s-szenen){margin-top:8px}.s-bh{margin:0 6px 12px;font-size:14px;color:var(--ink2)}.weg0{opacity:.45}.weg0 .weg0{opacity:1}
.edit .grip.s-griff.s-griff{position:static;width:44px;height:44px;inset:auto;margin:0;border-radius:50%;display:grid;place-items:center;flex:none;background:#ffffff1c;cursor:grab;touch-action:none}.s-raum>.grip.s-griff.s-griff.s-griff{position:absolute;right:10px;top:50%;bottom:auto;margin-top:-22px;background:#eef0f4;color:var(--s-dunkel);box-shadow:0 4px 14px #0008;z-index:3}.s-raum:not(.s-nk)>.grip.s-griff.s-griff.s-griff{top:auto;bottom:12px;right:calc(50% - 22px);margin:0}
.s-aug.s-aug{width:40px;height:40px;background:none;opacity:.6;box-shadow:none}.s-aug.an.an{opacity:1;color:var(--s-schalt)}.zieht{opacity:.28}.s-geist.s-geist{position:fixed;left:0;top:0;z-index:60;pointer-events:none;margin:0;padding:0;max-width:none;max-height:340px;overflow:hidden;opacity:.96;background:#1d212b;border-radius:34px;box-shadow:0 24px 60px #000c}.s-geist>*{margin:0!important}
.bg.leise .shade{opacity:0}
@container(min-width:1100px){.nurklein{display:none!important}.wrap.neu{padding-inline:34px}[data-col="0"] .s-kams.breit{grid-template-columns:repeat(auto-fit,minmax(220px,1fr))}[data-col="0"]>.s-b-mus .s-stapel{grid-template-columns:repeat(auto-fit,minmax(320px,1fr))}[data-col="1"] :is(.s-fz,.s-hh,.s-gross){grid-template-columns:minmax(0,1fr)}[data-col="1"] .s-klein{grid-template-columns:1fr 1fr}aside .s-werte{display:grid;grid-template-columns:repeat(3,1fr);gap:16px 0;padding:0}aside .s-werte>button.s-werte>button,aside .s-werte>button{padding:0 0 0 12px;border-left:1px solid var(--s-linie)}}
@container(max-width:1099px){.s-haupt{grid-template-columns:minmax(0,1fr)}.nurgross:not(.s-ed){display:none}.s-seite .s-haupt>aside>.s-bl:first-child>h2{margin-top:32px}}
@container(max-width:760px){.wrap.neu{padding:20px 16px 40px}.s-zwei{grid-template-columns:minmax(0,1fr)}.s-seite .s-zwei>div+div>.s-bl:first-child>.s-h{margin-top:26px}.s-seite h2{margin-top:26px}.s-h{margin-top:26px}.s-h h2{margin-top:0}
 .s-kopf{flex-wrap:wrap;gap:12px;margin-bottom:20px}.s-kopf h1{font-size:27px}.s-kopf>[data-k=t]{flex:1 1 40%}.s-kopf .s-ausk{order:9;width:100%;justify-content:center}.s-leute .n-av{width:38px;height:38px}
 .s-klein{grid-template-columns:1fr 1fr;gap:12px}.s-gross+.s-klein{margin-top:12px}.s-gross{grid-template-columns:minmax(0,1fr);gap:12px}.s-nk{padding:12px 17px}.s-zahl{font-size:22px}
 .s-werte{display:grid;grid-template-columns:repeat(3,1fr);gap:18px 0;padding:0}.s-werte>button,.s-werte>button:first-child{padding:0 0 0 12px;border-left:1px solid var(--s-linie)}
 .s-szenen{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin-inline:-16px;padding-inline:16px}.s-in .s-szenen{margin-inline:0;padding-inline:0}
 .s-fgr{grid-template-columns:1fr 1fr;gap:12px}.s-fk:not(.eins) .z{flex-direction:column;align-items:stretch;padding:11px 0 0}.s-fk:not(.eins) .z>div:first-child{padding-left:8px}.s-fk:not(.eins) .s-pf .n-rb{flex:1;border-radius:21px}.s-fk.eins{gap:14px}.s-fk.eins .s-fen{height:118px}
 .s-fz{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.s-fzk{padding:14px 12px 12px}.s-fzb{height:74px}.s-fzb .s-rob{height:60px}.s-kn2{flex-direction:column}.s-kn2 .s-pille{flex:none}.s-hh{grid-template-columns:minmax(0,1fr);gap:12px}.s-hin{padding:16px 20px}
 .s-edl{padding:10px 10px 10px 18px;flex-wrap:wrap}.s-edl>span{flex:1 1 100%}.s-edl .s-pille{flex:1}}
@media(max-width:600px){dialog.neu:not(.idle),dialog.neu.n-breit{border-radius:40px 40px 0 0}.s-at button{width:100%}.s-alk{gap:10px}}
@media(prefers-reduced-motion:reduce){.neu *,.neu *::before,.neu *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition:none!important}}
.wrap.neu .n-mz{background:var(--s-karte);box-shadow:inset 0 0 0 1px var(--s-linie);border-radius:36px;padding:14px;margin:0}
@container(min-width:760px){.s-gross:has(>:nth-child(4):last-child){grid-template-columns:repeat(2,minmax(0,1fr))}}
.n-tr:has(>[role=switch]){gap:6px}
.s-seite .n-gr{background:var(--s-karte);box-shadow:inset 0 0 0 1px var(--s-linie);border-radius:36px;margin:0}.s-seite .n-gr .n-gr{background:none;box-shadow:none}.s-seite .n-kl{gap:12px;margin:0}.s-seite .n-me{background:var(--s-karte);box-shadow:inset 0 0 0 1px var(--s-linie);border-radius:30px;padding:14px 20px 0}.s-seite .n-me .curve{margin:0 -20px}.s-seite .n-th .st{background:#ffffff0f}.n-me .n-n{font-size:26px}.s-seite .n-kg,.s-seite .n-zw{margin:0}.s-seite [data-col] .n-gr+.n-gr,.s-seite [data-col] .n-mz+.n-mz,.s-seite [data-col] .n-gr+.n-mz,.s-seite [data-col] .n-mz+.n-gr{margin-top:12px}
.s-rg{text-align:center;margin-bottom:12px}.s-rg .s-fen{width:auto;height:190px;margin:0 auto;max-width:100%}.s-rg p{margin:12px 0 0;font-size:16px}.s-gg{display:grid;place-items:center;margin:0 0 14px}.s-gg .s-hg{width:112px;height:126px}
.s-b-timers .cats{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,260px),1fr));gap:12px}
`;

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
      this.attachShadow({ mode: "open" }).innerHTML = `<style>${CSS}${STIL}</style><div class="bg" hidden></div><div class="wrap"></div><dialog aria-label="Details"></dialog><dialog class="ring" aria-label="Klingel"></dialog><dialog class="ring alarm" role="alertdialog" aria-label="Warnung"></dialog><dialog class="idle" aria-label="Uhr"></dialog><div class="tips" role="status"></div>`;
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
      this._fotos = new Map(); this._fert = new Map(); this._wach = new Map(); this._alarmAn = new Map(); this._vorbei = []; this._hist = [];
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
      this._edit = false; this._layout = this._cachedLayout(); this._shared = null; this._own = this._nOwn(); this._faehrt = new Map(); this._plants = [];
      this._camAt = Date.now(); this._camBad = new Set(); this._busy = new Map(); this._ran = null;
      this._fx = this._loadFx(); this._probe = null; this._applyFx();
      this._onScroll = () => this._scrollProbe();
      this._onSeen = () => { if (document.hidden) this._keepPlace(true); if (!document.hidden && Date.now() - this._camAt >= CAM_EVERY) this._camTick(); };
      this.shadowRoot.addEventListener("error", (e) => { if (e.target.dataset?.art != null) { this._artBad.add(e.target.getAttribute("src")); return this._schedule(); } if (e.target.dataset?.ring != null) return this._ringBroken(); if (e.target.dataset?.kam0 != null) return this._nKamBad(); const id = e.target.dataset?.cam; if (id) { this._camBad.add(id); this._schedule(); } }, true);
      this._onPop = () => { this._edit = false; this._room = this._fromHash(); this._closePopup(true); this._render(); };
      this.shadowRoot.addEventListener("click", (e) => this._click(e));
      this.shadowRoot.addEventListener("pointerdown", (e) => this._down(e));
      this.shadowRoot.addEventListener("keydown", (e) => this._key(e));
      for (const ev of ["input", "change"]) this.shadowRoot.addEventListener(ev, (e) => (e.target.dataset?.foto || e.target.dataset?.lackf ? ev === "change" && this._nWahl(e) : this._slide(e)));
      this.shadowRoot.addEventListener("contextmenu", (e) => { if (e.target.closest("[data-e]")) e.preventDefault(); });
      // Browser melden das Schließen manchmal verspätet. Ist das Fenster dann schon wieder offen, gilt die Meldung nicht mehr.
      this._dlg.addEventListener("cancel", (e) => { if (this._neu() && (this._popup?.back || (this._popup && this._nOffen()))) { e.preventDefault(); this._back(); } });
      this._dlg.addEventListener("close", () => { if (this._dlg.open) return; this._nKamEnd(); if (this._nOffen()) this._nRaumWeg(); this._popup = null; this._dlg.replaceChildren(); this._camWatch(); this._calmCheck(); });
      this._dlg.addEventListener("touchstart", (e) => this._swipeStart(e), { passive: true });
      this._dlg.addEventListener("click", (e) => { if (e.target === this._dlg) this._neu() ? this._nZu() : this._closePopup(); });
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
        doorbell_light: "Licht im Klingelfenster", sound_bell: "Klingel", sound_bell_file: "Eigener Ton für die Klingel", sound_warn: "Warnungen (Rauch, Wasser …)", sound_done: "Haushaltsgerät fertig", sound_notice: "Andere Hinweise", sound_bell_volume: "Lautstärke der Klingel", sound_warn_volume: "Lautstärke der Warnungen", sound_volume: "Lautstärke der anderen Töne", sound_quiet: "Nachts nur bei Warnungen",
        always_ask: "Vor dem Schalten immer nachfragen", hide_light_color: "Knopf für Lampenfarbe ausblenden", hide_climate_mode: "Knopf für den Klima-Modus ausblenden", hide_cover_position: "Rollläden nicht durch Wischen einstellen", hide_helpers: "Timer, Auswahllisten und Zahlenwerte nicht zeigen", no_balance: "Blöcke im Raum nicht gleichmäßig verteilen", weather: "Wetterdienst", hide_forecast: "Vorhersage nicht zeigen", hide_energy: "Energie von heute nicht zeigen", no_popup_timer: "Kein Pop-up, wenn ein Timer abgelaufen ist", no_swipe_close: "Fenster nicht durch Runterwischen schließen", charts: "Kurven zeigen für", charts_hours: "Zeitraum", charts_on: "Diese immer mit Kurve zeigen", charts_off: "Diese nie mit Kurve zeigen", door_openers: "Türöffner", door_seconds: "Schalter nach so vielen Sekunden ausschalten", door_direct: "Ohne Nachfrage öffnen", door_in_house: "Türöffner auch in der Hausansicht zeigen", offline_off: "Diese Geräte nie als Ausfall melden", hide_offline: "Nicht erreichbare Geräte nicht zeigen", hide_updates: "Updates nicht zeigen", hide_machines: "Restzeit von Haushaltsgeräten nicht zeigen", calendars: "Kalender", calendar_view: "Kalender anzeigen als", list_view: "Listen anzeigen als", hide_media: "Laufende Geräte nicht in der Hausansicht zeigen", lists: "Einkaufs- und Aufgabenlisten", shopping_lists: "Diese als Einkaufslisten anzeigen", doorbells: "Weitere Klingeln", doorbell_camera: "Kamera zur Klingel", cars: "Weitere Autos", hide_cars: "Autos nicht in der Hausansicht zeigen", buttons: "Eigene Knöpfe (mehrere möglich)", buttons_direct: "Ohne Nachfrage starten",
        fitness: "Fitnesswerte (mehrere möglich)", fitness_place: "Wo anzeigen (nur Hausansicht)", fitness_area: "In diesem Raum",
        background: "Hintergrund", background_palette: "Farbwelt", background_image: "Bild", background_color_1: "Farbe 1", background_color_2: "Farbe 2", background_color_3: "Farbe 3 (freiwillig)",
        background_angle: "Richtung", background_speed: "Tempo", background_strength: "Stärke", background_dim: "Abdunkeln",
      };
      const neu = { field: "style", value: "ruhig" }, alt = { field: "style", operator: "not_eq", value: "ruhig" }, wahl = (name, l, rest) => ({ name, ...rest, selector: { select: { mode: "dropdown", options: l.map(([value, x]) => ({ value, label: tr(x) })) } } });
      Object.assign(labels, { style: "Stil", background_calm: "Hintergrund (Stil Sanft)", background_mood: "Farbstimmung", collect_quiet: "Ruhiges nicht in einer Zeile sammeln", shutter_look: "Farbe der Rollläden", ...Object.fromEntries(Object.entries(WANN).map(([k, [n]]) => [`when_${k}`, n])) });
      return {
        schema: [
          { name: "style", selector: { select: { mode: "list", options: [{ value: "alt", label: tr("Klassisch"), description: tr("Das bisherige Aussehen, unverändert") }, { value: "ruhig", label: tr("Sanft"), description: tr("Ruhige Pastellfarben und gezeichnete Geräte") }] } } },
          { name: "view", required: true, selector: { select: { mode: "dropdown", options: [{ value: "house", label: tr("Ganzes Haus") }, { value: "room", label: tr("Ein Raum") }] } } },
          { name: "area", selector: { area: {} } },
          { type: "expandable", name: "", title: tr("Personalisieren (freiwillig)"), icon: "mdi:tune-variant", flatten: true, schema: [
            { type: "expandable", name: "", title: tr("Aussehen und Hintergrund"), icon: "mdi:palette", flatten: true, schema: [
              { name: "title", selector: { text: {} } },
              { name: "hide_greeting", selector: { boolean: {} } },
              wahl("background_calm", GRUND.map(([k, n]) => [k, n]), { visible: neu }),
              wahl("background_mood", Object.entries(STIMMUNG).map(([k, x]) => [k, x[0]]), { visible: neu }),
              wahl("shutter_look", [["hell", "Hell"], ["dunkel", "Dunkel"], ["holz", "Holz"]], { visible: neu }),
              { name: "soft_look", visible: alt, selector: { boolean: {} } },
              { name: "background", visible: alt, selector: { select: { mode: "dropdown", options: [{ value: "default", label: tr("Standard") }, { value: "image", label: tr("Eigenes Bild") }, { value: "gradient", label: tr("Eigener Farbverlauf") }, { value: "aurora", label: tr("Bewegt: Polarlicht") }, { value: "silk", label: tr("Bewegt: Seide") }, { value: "rays", label: tr("Bewegt: Lichtstrahlen") }, { value: "waves", label: tr("Bewegt: Wellenlinien") }, { value: "points", label: tr("Bewegt: Lichtpunkte") }, { value: "christmas", label: tr("Weihnachten: Winternacht und Schnee") }] } } },
              { name: "background_image", selector: { media: { accept: ["image/*"], clearable: true, image_upload: true, hide_content_type: true } } },
              { name: "background_palette", visible: alt, selector: { select: { mode: "dropdown", options: [{ value: "own", label: tr("Eigene Farben") }, { value: "nord", label: tr("Nordlicht") }, { value: "abend", label: tr("Abendrot") }, { value: "ozean", label: tr("Ozean") }, { value: "wald", label: tr("Wald") }, { value: "beere", label: tr("Beere") }, { value: "glut", label: tr("Glut") }] } } },
              { type: "grid", name: "", flatten: true, visible: alt, schema: [1, 2, 3].map((n) => ({ name: `background_color_${n}`, selector: { color_rgb: {} } })) },
              { name: "background_speed", selector: { number: { min: 0, max: 300, step: 10, mode: "slider", unit_of_measurement: "%" } } },
              { name: "background_strength", selector: { number: { min: 20, max: 200, step: 10, mode: "slider", unit_of_measurement: "%" } } },
              { name: "background_angle", visible: alt, selector: { number: { min: 0, max: 360, step: 5, mode: "slider", unit_of_measurement: "°" } } },
              { name: "background_dim", selector: { number: { min: 0, max: 90, step: 5, mode: "slider", unit_of_measurement: "%" } } },
            ] },
            { type: "expandable", name: "", title: tr("Startseite: Was ist zu sehen? (Stil Sanft)"), icon: "mdi:home-edit", flatten: true, visible: neu, schema: [
              ...Object.keys(WANN).map((k) => wahl(`when_${k}`, [["always", "Immer"], ["key", "Nur wenn wichtig"], ["never", "Nie"]])),
              { name: "collect_quiet", selector: { boolean: {} } },
            ] },
            { type: "expandable", name: "", title: tr("Kameras (nur Hausansicht)"), icon: "mdi:cctv", flatten: true, schema: [
              { name: "cameras", selector: { entity: { filter: { domain: "camera" }, multiple: true, reorder: true } } },
              { name: "hide_cameras", selector: { boolean: {} } },
            ] },
            { type: "expandable", name: "", title: tr("Türklingel"), icon: "mdi:doorbell", flatten: true, schema: [
              { name: "doorbells", selector: { entity: { filter: [{ domain: "event" }, { domain: "binary_sensor" }], multiple: true } } },
              { name: "doorbell_camera", selector: { entity: { filter: { domain: "camera" } } } },
              { name: "doorbell_light", selector: { entity: { filter: { domain: ["light", "switch"] } } } },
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
        computeHelper: (s) => (WANN[s.name?.slice(5)] && s.name.startsWith("when_") ? tr("Wichtig heißt: {0}", tr(WANN[s.name.slice(5)][1])) : null) || tr(({ style: "Der Stil bestimmt, wie alles aussieht und welche Hintergründe es gibt. Geräte und Räume bleiben gleich.", background_calm: "Nur im Stil „Sanft“.", collect_quiet: "Sonst steht alles, was gerade nicht wichtig ist, hinter einer Zeile „Sonst alles ruhig“.", no_balance: "Sonst füllt die Karte die Spalten so, dass möglichst wenig Lücken bleiben. Schalte das hier ein, wenn du eine feste Reihenfolge willst.", hide_helpers: "Laufende Timer erscheinen sonst auch in der Hausansicht.", hide_energy: "Die Werte kommen aus dem Energie-Dashboard von Home Assistant. Ist keins eingerichtet, rechnet die Karte mit den Sensoren von hier.", weather: "Ohne Auswahl gilt der erste gefundene Wetterdienst.", charts_on: "Sie bekommen in ihrem Raum eine eigene Kachel, egal was oben eingestellt ist, außer bei „Aus“.", sound_bell_volume: "Ohne Auswahl so laut wie die anderen Töne.", sound_warn_volume: "Ohne Auswahl 100 %.", sound_volume: "Ohne Auswahl 70 %. Stelle das Gerät selbst auf volle Lautstärke, dann bestimmen diese Regler, wie laut die Töne sind.", always_ask: "Für Geräte, die niemand aus Versehen auslösen soll, zum Beispiel ein Tor, das als Schalter eingebunden ist. „Alle Rollläden“ lässt sie aus.", idle_temperature: "Ohne Auswahl gilt die Außentemperatur der Karte, sonst der Wetterdienst.", night_switch: "Freiwillig, zum Beispiel ein Helfer. Ist er gewählt, gelten die Uhrzeiten nicht.", sound_bell: "Töne spielen nur Dashboard-Geräte ab. Browser erlauben Töne erst, nachdem die Seite einmal angetippt wurde.", sound_bell_file: "Nur für „Eigener Ton“.", sound_quiet: "Die Nachtzeit stellst du unter „Ruhebildschirm“ ein.", door_openers: "Erscheint als Knopf im Klingel-Fenster. Am besten ist eine Taste oder ein Skript. Einen Schalter schaltet die Karte nach kurzer Zeit wieder aus.", idle_after: "Erscheint nur auf Dashboard-Geräten. Ein Tippen bringt das Dashboard zurück. Klingel und Warnungen gehen immer vor.", warn_off: "Rauch, Gas, Kohlenmonoxid und Wasser lösen von selbst ein Warnfenster aus.", warn_more: "Regenmelder von Wetterstationen sind schon ausgenommen. Hier kannst du sie trotzdem hinzufügen.", people: "Leer lassen, um alle zu zeigen.", lists: "Zum Beispiel Listen aus Bring.", doorbells: "Klingeln erkennt die Karte meist von selbst. Das Fenster erscheint auf Geräten, die du neben „Effekte“ als Dashboard-Gerät einschaltest.", no_popup_done: "Pop-ups erscheinen nur auf Geräten, die du neben „Effekte“ als Dashboard-Gerät einschaltest.", offline_off: "Zum Beispiel ein Drucker, der meistens aus ist.", doorbell_camera: "Nur nötig, wenn die Kamera nicht zum selben Gerät wie die Klingel gehört.", cars: "Gängige Auto-Integrationen erkennt die Karte von selbst. Fehlt dein Auto, wähle hier sein Gerät.", buttons: "Zum Beispiel Szenen, Skripte, Lampen oder Steckdosen.", buttons_direct: "Skripte und Tasten starten dann schon beim ersten Tippen. Szenen tun das immer, außer es stecken Tore, Türen oder Schlösser darin.", cameras: "Diese erscheinen direkt mit Bild, in der gewählten Reihenfolge. Alle anderen öffnest du über „Kameras“.", soft_look: "Durchsichtigere Karten und blassere Farben, dafür weniger Kontrast.", background_image: "Nur für „Eigenes Bild“.", background_color_3: "Farben gelten für den Farbverlauf und alle bewegten Hintergründe außer Weihnachten.", background_speed: "Für bewegte Hintergründe, normal sind 100 %. Ist im Gerät „Bewegung reduzieren“ eingeschaltet, stehen sie still.", background_strength: "Leuchtkraft von Polarlicht, Seide, Lichtstrahlen und Wellenlinien, normal sind 100 %.", background_angle: "Für Farbverlauf und Seide.", background_dim: "Ohne Angabe wählt die Karte einen Wert, bei dem die Schrift lesbar bleibt." })[s.name] || ""),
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
      this._bg.classList.toggle("calm", this._calm); this._nWeiter(document.documentElement.classList.contains("wa-scroll-lock"));
    }
    disconnectedCallback() { this._goneAt = Date.now(); this._swipeEnd?.(); this._evenEye?.disconnect(); this._evenEye = null; clearInterval(this._idleTimer); for (const ev of TOUCH) window.removeEventListener(ev, this._onTouch, { capture: true }); this._idleClose(); clearInterval(this._tipTimer); this._tips.clear(); this._tipPut(); window.removeEventListener("scroll", this._onScroll, { capture: true }); clearInterval(this._feedTimer); this._feedTimer = null; this._ringClose(); this._nKamEnd(); this._spaeter = null; this._warn = []; this._warnClose(); clearTimeout(this._lazy); this._lazy = null; document.removeEventListener("visibilitychange", this._onSeen); clearInterval(this._camTimer); this._camTimer = null; this._lock?.disconnect(); window.removeEventListener("popstate", this._onPop); clearTimeout(this._armTimer); this._stopMove?.(); this._edit = false; this._bgStop?.(); this._bgStop = null; }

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
      this._plants = this._neu() ? this._nFindPflanzen(hide) : [];
      for (const e of Object.values(entities)) {
        const id = e.entity_id, st = states[id];
        if (this._plants.length && e.platform === "blattwerk") continue; // Topffeuchte ist keine Raumluft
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
      this._watched = [...new Set([...all.flatMap((r) => [r.humidity, r.area?.temperature_entity_id, ...[...KINDS, "air", "batteries", "sensors"].flatMap((k) => r[k])]), ...inCar, ...[...this._machines.values()].flatMap((m) => [m.time, m.state]), ...weather, ...cfg, ...(this._config.show_people || this._neu() ? this._people() : []), ...this._plants.flatMap((p) => [p.state, p.moisture, p.next_watering])])].filter(Boolean);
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
    _wantsSound() { return this._hass && this._bellOn() && ["bell", "warn", "done", "notice"].some((k) => this._tonArt(k) !== "off"); }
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
      const c = this._config, kind = this._tonArt(slot), now = Date.now(), lang = slot === "bell" && REC[kind] ? Number(this._ui("mal")) || 10 : 0;
      if (lang) times = 1;
      if (kind === "off" || !this._bellOn() || (slot !== "warn" && c.sound_quiet && this._night())) return;
      if (now - (SOUND.at[slot] || 0) < 1200 || (LOUD[this._sound] || 0) > (LOUD[slot] || 0)) return; // Eine Warnung geht vor.
      SOUND.at[slot] = now; this._hush(); this._sound = slot;
      let n = 0;
      const go = () => {
        if (this._sound !== slot) return;
        if (REC[kind]) this._nSpiel(kind, slot, lang); else this._play(kind, slot);
        if (++n < times) this._soundTimer = setTimeout(go, 4500); else this._soundTimer = setTimeout(() => { if (this._sound === slot) { if (lang) this._hush(slot); this._sound = null; if (lang) this._schedule(); } }, lang ? lang * 1000 : 3500);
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
        set("done"); if (this._neu()) this._hush("bell");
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
        else if (t.state === "idle" && was?.state === "active" && Date.parse(t.last_changed) >= Date.parse(was.end) - 500 && (TIMER_AB.set(id, Date.now()), show && !c.no_popup_timer)) this._tips.set(`done:${id}`, { ic: "timer", tone: "blue", title: tr("{0} ist abgelaufen", this._name(id)), text: this._now() });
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
      this._tipBox.classList.toggle("neu", this._neu());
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
        if (el.classList.contains("ws")) { const lo = Number(el.dataset.lo), hi = Number(el.dataset.hi), p = Math.min(1, Math.max(0, (0.93 - (m.clientY - b.top) / b.height) / 0.86)); return this._tint(id, `k${Math.round((lo + (hi - lo) * p) / 50) * 50}`, 200); }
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
      const el = e.target.closest?.("[data-s]"), id = el?.dataset.v, own = { vol: 1, cov: 1, kl: 1 }[el?.dataset.s];
      if (own) {
        const v = Number(el.value); this._slideAt = Date.now(); el.parentElement.style.setProperty("--v", `${v}%`); el.parentElement.querySelector("b").textContent = percent(v);
        if (el.dataset.s === "kl") { if (e.type === "change") this._nSetz("kl", v); } else if (el.dataset.s === "vol") { if (e.type === "input") this._volume(id, v, 200); } else if (e.type === "change") this._dim(id, v);
        return;
      }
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
      for (const el of this.shadowRoot.querySelectorAll("[data-fo]")) if (el.dataset.run) { const d = Number(el.dataset.d), n = this._nStelle(d, Number(el.dataset.p), Number(el.dataset.t), true); if (el.dataset.fo) el.textContent = this._clockText(n * 1000); else el.style.width = `${(n / d) * 100}%`; }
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
      const need = this.isConnected && !!this.shadowRoot.querySelector(".cam,.cam0");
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
      if (this._neu()) return this._nKlingel();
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
      if (this._neu()) this._nVorbei();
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
      this._warnDlg.replaceChildren(); this._calmCheck(); this._almk = null; if (this._neu()) this._schedule();
    }
    _viewWarn() {
      if (this._neu()) return this._nWarn();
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
      const now = Date.now(), key = cals.map((id) => `${id}${this._s(id).last_updated}`).join() + new Date().toDateString() + (this._neu() ? 60 : "");
      if (cals.length && !this._evBusy) {
        const old = (v, k) => v?.key !== k || now - v.at > 9e5;
        if (c.calendar_view === "month") {
          const { days } = this._sheetDays(), k = key + this._iso(days[0]), end = new Date(days.at(-1)); end.setDate(end.getDate() + 1);
          if (old(this._monthEv, k)) this._loadEvents("_monthEv", cals, k, days[0], end);
        } else if (old(this._events, key)) this._loadEvents("_events", cals, key, new Date(), new Date(now + (this._neu() ? 60 : 14) * 864e5));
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
      return rows ? (brief ? `<div class="brief">${rows}</div>` : rows) : `<p class="sub">${tr(this._neu() ? "Keine Termine in den nächsten 60 Tagen." : "Keine Termine in den nächsten 14 Tagen.")}</p>`;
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
      if (list(c.calendars).some(ok)) c.calendar_view === "next" ? small.push(["calendar", this._nextPill(), soon]) : out.push(["calendar", c.calendar_view === "month" ? this._monthCard() : this._noteCard("calendar", "calendar", "blue", tr("Termine"), 0, "events", "", this._eventRows((this._neu() && this._evN) || 5, c.calendar_view !== "full")), c.calendar_view === "month" ? null : soon]);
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
      if (!back && !(this._popup && this._nOffen())) return this._neu() ? this._nZu() : this._closePopup();
      this._popup = back || null; this._dlg.replaceChildren(); this._render(); this._dlg.scrollTop = back?.top || 0;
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
    _sheet(key, [title, ic, tone], body, extra) { if (this._nurRumpf) return body; if (this._neu()) return this._nSheet(key, [title], body, extra); return `<div class="sheet" data-k="${esc(key)}"><div class="bar">${icon(ic, tone)}<h2>${tr(title)}</h2><button class="round" data-a="close" aria-label="${tr("Schließen")}">${icon("close")}</button></div>${body}</div>`; }
    _viewPv(key) {
      const ids = this._pvIds(key), keys = [...new Set(ids.map(([k]) => k))];
      return this._sheet(`pv-${key}`, PV[key], `<p class="sub">${tr("Wähle einen Sensor, um sein Diagramm zu sehen.")}</p>${keys.map((k) => `<section data-k="${k}"><h3>${tr(PV_LABEL[k])}</h3><div class="pair wide">${ids.filter(([x]) => x === k).map(([, id]) => this._pill({ ic: PV[key][1], icTone: PV[key][2], small: this._name(id), big: this._val(id), id, act: "info" })).join("")}</div></section>`).join("")}`);
    }
    _viewPopup() {
      const neu = this._neu() ? this._nView(this._popup) : null; if (neu != null) return neu;
      if (this._popup.kind === "start") return this._viewStart();
      if (this._popup.kind === "show") return this._viewShow();
      if (this._popup.kind === "showlist") return this._viewShowlist();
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
      const neu = this._neu(), offen = this._nOffen(), r = offen ? null : this._index.rooms.get(house ? this._room : this._config.area);
      for (const el of [this._root, this._dlg, this._ringDlg, this._warnDlg]) el.classList.toggle("neu", neu);
      this._inRoom = !!r;
      this._keepPlace();
      const html = r ? (neu ? this._nSeite(r) : this._viewRoom(r, house)) : house ? (neu ? this._nHaus() : this._viewHouse()) : `<p class="empty">${tr(this._config.area ? "Diesen Raum gibt es in Home Assistant nicht mehr. Wähle im Karteneditor einen anderen." : "Wähle im Karteneditor einen Raum aus.")}</p>`;
      this._put(this._root, html); this._even();
      if (this._idleDlg.open) { if (this._ring || this._warn.length) this._idleClose(); else this._idleDraw(); }
      this._dlg.classList.toggle("noswipe", !!this._config.no_swipe_close);
      if (this._kam && this._popup?.kind !== "n-kamera") this._nKamEnd();
      if (this._popup || offen) {
        if (neu) for (const [c, on] of [["n-voll", ["n-kamera", "n-spielt"].includes(this._popup?.kind)], ["n-breit", !this._popup || this._popup.kind === "n-kameras"]]) this._dlg.classList.toggle(c, on);
        if (!this._popup) this._inRoom = true;
        const h = this._popup ? this._viewPopup() : this._nRaum(offen);
        if (!this._popup) this._inRoom = false;
        this._put(this._dlg, h); this._lampSync();
        if (!this._dlg.open && this.isConnected) { this._dlg.classList.remove("n-zu"); this._dlg.showModal(); this._calmCheck(); }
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
      if (neu) this._nNach();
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
      let v = null, bad = false, kurve = [];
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
          const by = new Map(); for (const id of src.solar) for (const x of rows?.[id] || []) { const t = new Date(x.start), h = t.getHours() + t.getMinutes() / 60 + 1 / 24; by.set(h, (by.get(h) || 0) + (meter ? (x.change || 0) * 12 : Math.max(0, x.mean || 0) / 1000)); }
          kurve = [...by].sort((a, b) => a[0] - b[0]);
          if (v.solar == null && v.import == null && v.export == null) v = null;
          else if (v.solar != null && v.import != null) v.home = Math.max(0, v.solar + v.import - (v.export || 0) + (v.discharge || 0) - (v.charge || 0));
        }
      } catch { bad = true; }
      this._energy = { kurve: bad ? this._energy?.kurve || [] : kurve, key, at: Date.now() - (bad ? 24e4 : 0), v: bad && this._energy?.key === key ? this._energy.v : v };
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
      if (this._neu()) return this._nGrund();
      this._bg.classList.remove("leise");
      const c = this._config, mode = c.background || "default", image = typeof c.background_image === "string" ? c.background_image : c.background_image?.media_content_id;
      const own = WELT[c.background_palette] || [1, 2, 3].map((n) => this._rgb(c[`background_color_${n}`])), angle = Number(c.background_angle ?? 145) || 0;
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
      if (this._edit) { const armed = this._armed === "reset"; return `<div class="acts" data-k="tools">${this._config.view === "house" && !this._inRoom ? `<button class="act" data-k="showlist" data-a="showlist">${tr("Ein- und ausblenden")}</button>` : ""}${this._fxButton()}<button class="act ${armed ? "orange" : ""}" data-k="reset" data-a="reset">${tr(armed ? "Nochmal tippen" : "Zurücksetzen")}</button><button class="act blue" data-k="done" data-a="done">${tr("Fertig")}</button>${this._bellNote()}</div>`; }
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
      this._saveLayout(Object.fromEntries(Object.entries(this._layout).filter(([k]) => k === "colors" || k === "ui" || !mine(k))));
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
        if (m || el.matches(".flow>section,.n-flow>section,.mini")) { const y = document.createElement("span"); y.className = "eye"; y.innerHTML = icon(m === "never" ? "eyeoff" : "eye", m === "key" ? "blue" : ""); el.append(y); }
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
    // Beim Anordnen ist auch Ausgeblendetes gezeichnet, deshalb steht hier wirklich alles zur Auswahl.
    _viewShowlist() {
      const name = (el) => { const l = el.parentElement.dataset.list; return (el.getAttribute("aria-label") || ((l === "media" && el.querySelector(".now>div>span")) || el.querySelector(":scope>h3>button>:first-child,:scope>h3,.n") || el.querySelector(l === "cats" ? ".x>b" : ".x>span,.x b") || el.querySelector("b"))?.textContent || tr("Bereich")).trim(); };
      const groups = [...this._root.querySelectorAll("[data-list]")].filter((l) => l.children.length && !/^(room|items):/.test(l.dataset.list)).map((l) => {
        const own = l.dataset.list === "house" ? null : l.parentElement.closest("[data-sort]") || l.closest("[data-sort]");
        return [l.dataset.list, own ? name(l.matches("[data-sort]") ? l : own) : tr("Bereiche"), [...l.children].filter((el) => el.dataset.k).map((el) => [`${l.dataset.list}/${el.dataset.k}`, name(el)])];
      }).reduce((out, g) => { const last = out.at(-1); if (last?.[1] === g[1]) last[2].push(...g[2]); else out.push(g); return out; }, []);
      return `<div class="sheet" data-k="showlist"><div class="bar">${icon("eye", "blue")}<h2>${tr("Ein- und ausblenden")}</h2><button class="round" data-a="close" aria-label="${tr("Schließen")}">${icon("close")}</button></div><p class="sub">${tr("Was soll in der Hausansicht zu sehen sein? Gilt für alle Geräte. Warnungen erscheinen trotzdem.")}</p>${groups.map(([key, title, els]) => `<section data-k="${esc(key)}"><h3>${esc(title)}</h3><div class="todos wide">${els.map(([k, n]) => { const m = this._layout.show?.[k]; return this._pick(m !== "never", "showset", k, n, m === "key" ? tr("Nur wenn es wichtig ist") : ""); }).join("")}</div></section>`).join("")}</div>`;
    }
    _viewShow() {
      const { room: key, title } = this._popup, m = this._layout.show?.[key] || "always", imp = this._imps.get(key);
      return `<div class="sheet" data-k="show"><div class="bar">${icon("eye", "blue")}<h2>${esc(title)}</h2><button class="round" data-a="close" aria-label="${tr("Schließen")}">${icon("close")}</button></div><p class="sub">${tr("Wann soll das in der Hausansicht zu sehen sein? Gilt für alle.")}</p>
        <div class="picks" data-k="p">${this._pick(m === "always", "show", "always", tr("Immer zeigen"))}${imp ? this._pick(m === "key", "show", "key", tr("Nur wenn es wichtig ist"), tr(imp)) : ""}${this._pick(m === "never", "show", "never", tr("Nie zeigen"))}</div>
        <p class="sub">${tr("Beim Anordnen bleibt alles blass sichtbar, damit du es wiederfindest. Warnungen erscheinen trotzdem.")}</p></div>`;
    }
    _setShow(x, key = this._popup.room, bleibt) {
      const { [key]: _, ...show } = this._layout.show || {}, { show: _old, ...rest } = this._layout;
      if (x !== "always") show[key] = x;
      if (!bleibt) this._closePopup();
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
    _closePopup(ganz) {
      if (!ganz && this._popup && this._neu() && (this._popup.back || this._nOffen())) return this._back();
      this._popup = null; if (this._dlg.open) this._dlg.close();
    }
    // HA zeigt Fehler selbst an. Hier springt nur die Anzeige auf den echten Zustand zurück.
    _call(d, s, data) { Promise.resolve(this._hass.callService(d, s, data)).catch(() => { for (const id of list(data.entity_id)) { this._forget(id); this._pending.delete(id); } this._schedule(); }); }
    _info(entityId) { if (this._neu()) this._nPlatz(); this._closePopup(true); this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId } })); }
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
      if (this._neu() && this._nVorher(e)) return;
      const inDlg = this._dlg.contains(e.target), tile = this._edit && !inDlg && !this._inRoom && this._config.view === "house" && e.target.closest("[data-sort]");
      if (tile) { if (Date.now() - (this._movedAt || 0) > 300) this._openShow(tile); return; }
      const b = e.target.closest("[data-a]");
      if (!b) return;
      if (this._swallow) { this._swallow = false; return; }
      if (this._edit && !inDlg && !["done", "reset", "effects", "startopen", "bell", "belltest", "tiptest", "warntest", "tipok", "tipgo", "ringclose", "ringcam", "warnok", "warninfo"].includes(b.dataset.a) && !(b.dataset.a === "door" && b.closest(".ring"))) return;
      const { a, v, x } = b.dataset, room = this._index?.rooms.get(v);
      const scope = v === "*" ? this._index.all : room ? [room] : [];
      if (this._neu() && this._nClick(a, v, x, b)) return;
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
        case "showlist": this._popup = { kind: "showlist" }; this._dlg.replaceChildren(); this._render(); this._dlg.scrollTop = 0; break;
        case "showset": this._setShow(this._layout.show?.[x] === "never" ? "always" : "never", x, true); break;
        case "effects": this._applyFx({ mode: { auto: "eco", eco: "full", full: "auto" }[this._fx.mode] || "auto", level: 0, until: 0 }); this._render(); break;
        case "media": this._call("media_player", x, { entity_id: v }); break;
        case "mute": this._call("media_player", "volume_mute", { entity_id: v, is_volume_muted: !this._s(v).attributes.is_volume_muted }); break;
        case "source": this._call("media_player", "select_source", { entity_id: v, source: x }); if (this._popup?.kind === "source" || !this._neu()) this._closePopup(); break;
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
        case "lamp": case "heat": case "fan": this._picked = null; this._swap = null; if (b.dataset.a === "lamp") this._loadLayout(); this._art = null; this._popup = { kind: b.dataset.a, room: v, back: this._popup && { ...this._popup, top: this._dlg.scrollTop } }; this._dlg.replaceChildren(); this._render(); this._dlg.scrollTop = 0; break;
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
        case "lightsoff": if (v === "*" && this._neu()) { this._root.classList.add("welle"); setTimeout(() => this._root.classList.remove("welle"), 2200); } this._lightsOff(v, scope); break;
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
        if (el && dir && !this._drag && this._neu()) { e.preventDefault(); return this._nSchub(el, dir, e.key); }
        if (el && dir && !this._drag) { e.preventDefault(); this._nudge(el, dir, e.key); }
        if (el && !this._neu() && !this._inRoom && this._config.view === "house" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); this._openShow(el); }
        return;
      }
      const w = e.target.closest?.(".wheel"), step = { ArrowLeft: [-5, 0], ArrowRight: [5, 0], ArrowUp: [0, 5], ArrowDown: [0, -5] }[e.key];
      if (w && step && this._ok(w.dataset.v)) {
        if (w.classList.contains("ws")) { const lo = Number(w.dataset.lo), hi = Number(w.dataset.hi), k = Number(this._tintNow(w.dataset.v).slice(1).split(",")[0]) || lo; e.preventDefault(); return this._tint(w.dataset.v, `k${Math.min(hi, Math.max(lo, k + (step[0] + step[1]) * 20))}`, 400); }
        const now = this._tintNow(w.dataset.v), [h, sat] = now[0] === "h" ? now.slice(1).split(",").map(Number) : [0, 100];
        e.preventDefault(); this._tint(w.dataset.v, `h${(h + step[0] + 360) % 360},${Math.min(100, Math.max(0, sat + step[1]))}`, 400);
        return;
      }
      const p = e.target.closest?.("[data-dim]");
      if (!p || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.preventDefault();
      if (p.dataset.g) { const w = Number(p.dataset.dim); return this._nDimAlle(p.dataset.g, Math.min(100, Math.max(0, w + (e.key === "ArrowRight" ? 10 : -10))), w); }
      this._dim(p.dataset.v, Math.min(100, Math.max(0, Number(p.dataset.dim) + (e.key === "ArrowRight" ? 10 : -10))), 400);
    }
    _down(e) {
      this._swallow = false;
      const wheel = e.target.closest?.(".wheel");
      if (wheel) return this._wheel(e, wheel);
      if (this._edit) return this._neu() ? this._nZieh(e) : this._startMove(e);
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
        const f = p.querySelector(".fill");
        if (f) f.style.transform = `translateX(${pct - 100}%)`; else { p.style.setProperty("--v", `${pct}%`); p.style.setProperty("--q", pct / 100); p.classList.toggle("aus", !pct); }
        for (const x of p.querySelectorAll(".lz").length ? p.querySelectorAll("em") : p.querySelectorAll("b")) x.textContent = this._dimText(id, pct);
      };
      const up = () => { const v = pct; done(); if (v != null) { this._swallow = true; setTimeout(() => { this._swallow = false; }, 50); if (p.dataset.g) this._nDimAlle(p.dataset.g, v, start); else this._dim(id, v); } };
      const cancel = () => { done(); this._render(); };
      const done = () => { clearTimeout(hold); this._drag = false; p.classList.remove("drag"); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", cancel); };
      window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", cancel);
    }    _ui(k) { return this._own[k] ?? this._nAlle(k); }
    _nAlle(k) { return this._layout.ui?.[k] ?? UI[k]; }
    _nFuer() { return this._mayEdit() ? this._fuer || "alle" : "hier"; }
    _nZeig(k) { return this._nFuer() === "alle" ? this._nAlle(k) : this._ui(k); }
    _nOwn() { try { return JSON.parse(localStorage.getItem(EIGEN)) || {}; } catch { return {}; } }
    _nSetz(k, v, hier = this._nFuer() === "hier") {
      if (hier) {
        if (String(v) === String(this._nAlle(k))) delete this._own[k]; else this._own[k] = v;
        this._nOwnSave();
      } else this._saveLayout({ ...this._layout, ui: { ...this._layout.ui, [k]: v } }, "Die Einstellung konnte nicht gespeichert werden.");
      if (k === "design") { if (!hier && this._own.design) { delete this._own.design; this._nOwnSave(); } this._nDesign(); }
      this._render();
    }
    _nOwnSave() { try { localStorage.setItem(EIGEN, JSON.stringify(this._own)); } catch { /* Speicher gesperrt */ } }
    _nDesign() { this._index = null; this._bgKey = null; this._fxOpen = false; this._plan = null; this._hush(); this._closePopup(true); this._dlg.replaceChildren(); this._tipPut(); }
    _nAn(k) { return this._ui(k) !== false; }
    // --- Kleine Bausteine
    _nAt(a, v = "", x = "") { return `data-a="${a}" data-v="${esc(v)}"${x === "" ? "" : ` data-x="${esc(x)}"`}`; }
    _nPop(kind, x = "") { return this._nAt("popup", kind, x); }
    _nRb(at, ic, label, cls = "", off) { return `<button class="n-rb ${cls}" ${at} aria-label="${esc(label)}" title="${esc(label)}" ${off ? "disabled" : ""}>${icon(ic)}</button>`; }
    _nBt(at, ic, text, cls = "", off, k = "") { return `<button class="n-bt ${cls}" ${k && `data-k="${esc(k)}"`} ${at} ${off ? "disabled" : ""}>${icon(ic)}<span>${esc(text)}</span></button>`; }
    // Eine Zeile. o: k Schlüssel, at Aktion, re Text rechts, x Knöpfe rechts, warm, cls
    _nZeile(ic, a, b, o = {}) {
      const inner = `${ic ? (ic[0] === "<" ? ic : icon(ic)) : ""}<span class="n-x"><span class="n-v">${esc(a)}</span>${b ? `<span class="n-k ${o.warm ? "n-warm" : ""}">${esc(b)}</span>` : ""}</span>${o.re ? `<span class="re ${o.warm && !b ? "n-warm" : ""}">${esc(o.re)}</span>` : ""}`;
      const k = `data-k="${esc(o.k || a)}"`;
      if (o.x) return `<div class="n-tr ${o.cls || ""}" ${k}>${o.at ? `<button class="auf" ${o.at}>${inner}</button>` : inner}${o.x}</div>`;
      return o.at ? `<button class="n-tr ${o.cls || ""}" ${k} ${o.at}>${inner}${o.go ? icon("next") : ""}</button>` : `<div class="n-tr ${o.cls || ""}" ${k}>${inner}</div>`;
    }
    _nGr(h, cls = "", k = "") { return h && `<div class="n-gr ${cls}" ${k && `data-k="${esc(k)}"`}>${h}</div>`; }
    _nTeil(title, h, k = title, extra = "") { return h ? `<section data-k="${esc(k)}">${extra ? `<div class="n-ko"><h3>${esc(title)}</h3>${extra}</div>` : `<h3>${esc(title)}</h3>`}${h}</section>` : ""; }
    _nRing(ic, p, f) { return p == null ? `<span class="n-pf leer">${icon(ic)}</span>` : `<span class="n-pf" style="--p:${p}%${f ? `;--f:${f}` : ""}">${icon(ic)}</span>`; }
    _nMehr(id) { return this._nGr(this._nZeile("list", tr("Details und Verlauf"), "", { at: this._nAt("info", id), go: true, k: "ha" }), "", "ha"); }
    _nSeg(k, items, v) { return `<div class="n-seg" data-k="s-${esc(k)}">${items.map(([x, t]) => `<button ${this._nAt("n-set", k, x === "" ? "-" : x)} data-k="${esc(x)}" aria-pressed="${String(x) === String(v)}">${esc(t)}</button>`).join("")}</div>`; }
    // Alle Räume nach Etagen, auch die auf der Startseite ausgeblendeten.
    _nEtagen(ok) {
      const { groups, all } = this._index, shown = groups.flatMap((g) => g.rooms), rest = all.filter((r) => !shown.includes(r));
      return [...groups, { key: "*rest", name: tr(groups.length ? "Weitere Räume" : "Räume"), rooms: rest }].map((g) => ({ ...g, rooms: g.rooms.filter(ok) })).filter((g) => g.rooms.length);
    }
    _nIds(kind, key) { return key === "*" ? this._index.all.flatMap((r) => r[kind]) : key.includes(".") ? [key] : this._index.rooms.get(key)?.[kind] || this._index.all.find((r) => r.id === key)?.[kind] || []; }
    _nPct(id) {
      const s = this._s(id), on = this._on(id), level = s.state === "on" ? s.attributes.brightness ?? 255 : this._want.get(id)?.level || this._levels.get(id)?.level;
      return this._pending.get(id) ?? (on ? Math.max(1, Math.round((level || 255) / 2.55)) : 0);
    }
    _nDimmt(id) { return (this._s(id).attributes.supported_color_modes || []).some((m) => m !== "onoff"); }
    _nLicht(id, room, o = {}) {
      const name = o.name ?? this._name(id, room), ic = o.ic || this._ic(id, "bulb"), k = `data-k="${esc(id)}"`;
      if (!this._ok(id)) return o.name != null ? `<div ${k} class="n-al">${icon(ic)}<span class="n-x">${tr("Nicht erreichbar")}</span></div>` : `<div class="n-lr" ${k}><button class="n-al off" ${this._nAt("info", id)}>${icon(ic)}<span class="n-x">${esc(name)}</span><span class="n-k">${tr("Nicht erreichbar")}</span></button></div>`;
      const on = this._on(id), f = this._nHell(id);
      if (!this._nDimmt(id)) return `<div class="n-lr" ${k}><button class="n-al ${on ? "on" : ""}" style="--c1:${f};--c2:${f}" ${this._nAt("toggle", id)} data-e="${esc(id)}" aria-pressed="${on}">${icon(ic)}<span class="n-x">${esc(name || tr(on ? "An" : "Aus"))}</span>${name ? `<span class="z">${tr(on ? "An" : "Aus")}</span>` : ""}</button></div>`;
      const pct = this._nPct(id), txt = pct ? percent(pct) : tr("Aus"), c = `${icon(ic)}${name ? `<em>${esc(name)}</em>` : ""}<b>${txt}</b>`, tint = this._tints(id);
      const fb = o.name == null && !this._edit && !this._config.hide_light_color && (tint.white || tint.color) && !o.nackt ? `<button class="fb" style="--f:${this._tintNow(id) ? echt(this._tintNow(id)).join() : f}" ${this._nAt("lamp", id)} aria-label="${esc(name)}: ${tr("Farbe und Weißton ändern")}"></button>` : "";
      return `<div class="n-lr" ${k}><button class="n-ls ${pct ? "" : "aus"} ${o.zwei ? "zwei" : ""}" ${this._nAt("toggle", id)} data-e="${esc(id)}" data-dim="${pct}" style="--v:${pct}%;--f:${f}" aria-label="${esc(this._name(id, room))}: ${txt}"><span>${c}</span><i aria-hidden="true">${c}</i></button>${fb}</div>`;
    }
    _nLichtText(ids, haus) {
      const on = ids.filter((id) => this._on(id)).length;
      if (!on) return tr("Aus");
      if (ids.length === 1) return this._nDimmt(ids[0]) ? percent(this._nPct(ids[0])) : tr("An");
      return haus ? (lang === "de" ? plural(on, "Lampe an", "Lampen an") : tr("{0} an", on)) : on === ids.length ? tr("Alle an") : tr("{0} von {1} an", on, ids.length);
    }
    _nPower(key, ids, name) {
      const on = ids.some((id) => this._on(id)), [a, b] = this._nFarben(ids), heiss = key === "*" && this._armed === "*" && !on;
      return `<button class="n-rb ${on ? "on" : ""} ${heiss ? "heiss" : ""}" style="--c1:${a};--c2:${b}" ${this._nAt(on ? "lightsoff" : "lightson", key)} aria-label="${esc(name)}: ${tr(on ? "Licht aus" : "Licht an|Knopf")}">${icon("power")}</button>`;
    }
    // Eine große Scheibe für Farbe oder Weiß
    _nLampe(id) {
      const a = this._s(id)?.attributes || {}, can = this._tints(id), now = this._tintNow(id), off = !this._ok(id), dis = off ? "disabled" : "", lo = a.min_color_temp_kelvin || 2000, hi = a.max_color_temp_kelvin || 6500;
      const ws = !can.color || (can.white && (this._art || now[0]) === "k"), swap = !!this._swap, [h, sat] = now[0] === "h" ? now.slice(1).split(",").map(Number) : [0, 0], k = now[0] === "k" ? Number(now.slice(1)) : null;
      const say = (x) => { const [v, s = 0] = x.slice(1).split(",").map(Number), far = (y) => Math.min(Math.abs(y - v), 360 - Math.abs(y - v)); return x[0] === "k" ? tr({ Kerze: "Kerzenlicht", Warm: "Warmweiß", Neutral: "Neutralweiß", Tageslicht: "Tageslicht", Kalt: "Kaltweiß" }[WHITES.reduce((p, q) => (Math.abs(q[0] - v) < Math.abs(p[0] - v) ? q : p))[1]]) : s < 12 ? tr("Weiß") : tr(HUES.reduce((p, q) => (far(q[0]) < far(p[0]) ? q : p))[2]); };
      const w = ((h - 90) * Math.PI) / 180, dot = ws ? k && `left:50%;top:${Math.min(93, Math.max(7, 93 - ((k - lo) / Math.max(1, hi - lo)) * 86)).toFixed(1)}%` : now[0] === "h" && `left:${(50 + (Math.cos(w) * sat) / 2).toFixed(1)}%;top:${(50 + (Math.sin(w) * sat) / 2).toFixed(1)}%`;
      const mine = this._myTints().filter((x) => (x[0] === "k" ? can.white && Number(x.slice(1)) >= lo - 60 && Number(x.slice(1)) <= hi + 60 : can.color)), known = mine.find((x) => this._sameTint(x, now)), text = now ? `${say(now)}${k ? `, ${k} Kelvin` : ""}` : tr("Tippe auf eine Farbe.");
      const whites = WHITES.filter(([v]) => v >= lo && v <= hi), css = ws ? `;background:radial-gradient(circle,transparent 62%,rgba(0,0,0,.16)),linear-gradient(rgb(${kelvin(hi)}),rgb(${kelvin((lo + hi) / 2)}),rgb(${kelvin(lo)}))` : "";
      const body = `<div class="n-gr pad" data-k="p">${this._nLicht(id, null, { name: "", nackt: true })}</div>
        ${can.color && can.white ? `<div class="n-seg n-zwei" data-k="art"><button ${this._nAt("n-art", "h")} aria-pressed="${!ws}">${tr("Farbe")}</button><button ${this._nAt("n-art", "k")} aria-pressed="${ws}">${tr("Weiß")}</button></div>` : ""}
        ${can.color || can.white ? `<div class="wheel ${ws ? "ws" : ""}" data-k="${ws ? "ws" : "wheel"}" data-v="${esc(id)}" data-lo="${lo}" data-hi="${hi}" style="--f:${now ? echt(now) : "255,217,156"}${css}" role="slider" tabindex="${off ? -1 : 0}" aria-label="${tr(ws ? "Weißton" : "Farbkreis")}" aria-valuemin="0" aria-valuemax="359" aria-valuenow="${h}" aria-valuetext="${esc(text)}" ${off ? 'aria-disabled="true"' : ""}>${dot ? `<i style="${dot};background:rgb(${echt(now)})"></i>` : ""}</div><p class="n-dn" data-k="dn">${esc(text)}</p>` : ""}
        ${ws && whites.length > 1 ? `<div class="n-seg n-mi" data-k="mi">${whites.map(([v, n]) => `<button ${this._nAt("tint", id, `k${v}`)} aria-pressed="${this._sameTint(`k${v}`, now)}" ${dis}>${tr(n)}</button>`).join("")}</div>` : ""}
        ${mine.length || (now && this._mayEdit()) ? `<section data-k="fav"><div class="n-ko"><h3>${tr(swap ? "Welchen Favoriten ersetzen?" : "Favoriten")}</h3><span class="n-k"></span>${swap ? `<button class="n-ok" ${this._nAt("noswap")}>${tr("Abbrechen")}</button>` : ""}</div><div class="n-fv ${swap ? "tausch" : ""}">${mine.map((x) => `<button data-k="${x}" ${this._nAt(swap ? "slot" : "tint", id, x)} style="background:rgb(${echt(x)})" aria-label="${esc(say(x))}" aria-pressed="${!swap && this._sameTint(x, now)}" ${dis}></button>`).join("")}${swap || !now || !this._mayEdit() ? "" : `<button class="pm" data-k="pm" ${this._nAt(known ? "untint" : "keeptint", id, known || now)} aria-label="${tr(known ? "Aus Favoriten entfernen" : "Als Favorit merken")}">${icon(known ? "minus" : "plus")}</button>`}</div></section>` : ""}
        ${can.color && !ws ? `<label class="slide" data-k="x"><span>${tr("Farbwert, z. B. #FF8800")}</span><input type="text" data-s="x" data-v="${esc(id)}" maxlength="20" autocomplete="off" spellcheck="false" value="${now[0] === "h" ? this._tintCss(now).toUpperCase() : ""}" ${dis}></label>` : ""}${this._nMehr(id)}`;
      return this._sheet(`lamp-${id}`, [this._name(id), "palette", "amber"], body);
    }
    // --- Rollläden. Solange einer fährt, wird aus dem gedrückten Pfeil ein Stoppknopf.
    _nPos(id) { const p = this._pending.get(id) ?? this._s(id).attributes.current_position; return p ?? (this._isOpen(id) ? 100 : 0); }
    _nFaehrt(id) {
      const s = this._s(id), w = this._faehrt.get(id);
      if (s.state === "opening") return "open";
      if (s.state === "closing") return "close";
      if (!w) return "";
      const p = s.attributes.current_position;
      if (Date.now() - w.t > 30000 || (p != null && p === (w.x === "open" ? 100 : 0))) { this._faehrt.delete(id); return ""; }
      return w.x;
    }
    _nPfeile(kind, key, name) {
      const ids = this._nIds(kind, key), run = ids.map((id) => this._nFaehrt(id)), off = !ids.some((id) => this._ok(id));
      return ["open", "close"].map((x) => { const r = run.includes(x); return this._nRb(`${this._nAt("n-cov", key, r ? "stop" : x)} data-k="${x}" data-kind="${kind}"`, r ? "stop" : x === "open" ? "auf" : "zu", `${name}: ${tr(r ? "anhalten" : x === "open" ? "öffnen" : "schließen")}`, r ? "run" : "", off); }).join("");
    }
    _nRollText(ids) {
      const ok = ids.filter((id) => this._ok(id)), open = ok.filter((id) => this._nPos(id) > 0), v = open.map((id) => this._nPos(id));
      if (!ok.length) return tr("Nicht erreichbar");
      if (ids.length === 1) return this._nPos(ids[0]) >= 100 ? tr("Offen") : v.length ? tr("{0} offen", percent(Math.round(v[0]))) : tr("Zu");
      return !open.length ? tr("Zu") : open.length < ok.length ? tr("{0} von {1} offen", open.length, ok.length) : Math.min(...v) >= 100 ? tr("Offen") : Math.min(...v) === Math.max(...v) ? tr("{0} offen", percent(Math.round(v[0]))) : tr("Teils offen");
    }
    _nViewRoll(id) {
      const s = this._s(id); if (!s) return this._sheet("roll", [this._name(id), "blind"], "");
      const p = Math.round(this._nPos(id)), set = this._can(id, 4) && !this._isGate(id) && !this._asks(id) && !this._config.hide_cover_position, x = this._nFaehrt(id);
      return this._sheet(`roll-${id}`, [this._name(id), "blind"], `<div class="s-rg" data-k="p">${this._nFen(id, 1)}<p class="${this._armed === id ? "off" : ""}">${esc(this._armed === id ? tr("Nochmal tippen") : this._nRollText([id]))}</p></div>${set ? `<h3>${tr("Wie weit offen?")}</h3><div class="n-gr pad" data-k="h"><label class="n-vr" style="--v:${p}%">${icon("blind")}<span>${tr("Höhe")}</span><input type="range" min="0" max="100" step="5" data-s="cov" data-v="${esc(id)}" value="${p}" aria-label="${tr("Höhe")}" ${this._ok(id) ? "" : "disabled"}><b>${percent(p)}</b></label><div class="n-seg">${[25, 50, 75].map((v) => `<button ${this._nAt("n-pos", id, v)} aria-pressed="${p === v}">${percent(v)}</button>`).join("")}</div></div>` : ""}
        <div class="n-zw" data-k="z">${this._nBt(this._nAt("n-cov", id, "open") + ' data-kind="covers"', "auf", tr("Öffnen"), x === "open" ? "an" : "", !this._ok(id))}${this._nBt(this._nAt("n-cov", id, "stop") + ' data-kind="covers"', "stop", tr("Anhalten"), "", !this._ok(id))}${this._nBt(this._nAt("n-cov", id, "close") + ' data-kind="covers"', "zu", tr("Schließen"), x === "close" ? "an" : "", !this._ok(id))}</div>${this._nMehr(id)}`);
    }
    // Beim Schließen für das ganze Haus bleiben Räume mit offenem Fenster offen, sonst sperrt man jemanden aus oder den Laden klemmt es ein.
    _nFahr(kind, key, x) {
      const one = key.includes(".");
      let ids = this._nIds(kind, key).filter((id) => this._ok(id) && (one || !this._asks(id)));
      if (x === "stop") { for (const id of ids) this._faehrt.delete(id); this._render(); if (ids.length) this._call("cover", "stop_cover", { entity_id: ids }); return; }
      if (one && (this._isGate(key) || this._asks(key)) && !this._confirmed(key)) return;
      if (key === "*" && x === "close") {
        const stay = this._index.all.filter((r) => r.covers.some((id) => ids.includes(id) && this._isOpen(id)) && r.windows.some((id) => this._on(id)));
        if (stay.length) { ids = ids.filter((id) => !stay.some((r) => r.covers.includes(id))); this._toast(tr("Bleibt offen, weil ein Fenster offen ist: {0}", stay.map((r) => r.name).join(", "))); }
      }
      if (!ids.length) return;
      for (const id of ids) if (this._s(id).attributes.current_position !== (x === "open" ? 100 : 0)) this._faehrt.set(id, { x, t: Date.now() });
      this._render(); setTimeout(() => this._schedule(), 30500);
      this._call("cover", `${x}_cover`, { entity_id: ids });
    }
    _nTor(id, room) {
      const x = this._nFaehrt(id), open = this._isOpen(id), armed = this._armed === id, label = tr(x ? "Anhalten" : open ? "Schließen" : "Öffnen");
      return this._nZeile(this._ic(id, "door"), this._name(id, room), x ? tr(x === "open" ? "Öffnet …" : "Schließt …") : this._coverText(id), { k: id, warm: open && !x, at: this._nAt("info", id), x: this._nBt(`${this._nAt("n-cov", id, x ? "stop" : open ? "close" : "open")} data-kind="gates"`, x ? "stop" : open ? "down" : "up", armed ? tr("Nochmal tippen") : label, `klein ${armed ? "heiss" : ""}`, !this._ok(id)) });
    }
    _nSchloss(id, room) {
      const s = this._s(id), w = this._busy.get(id), armed = this._armed === id, locked = s.state === "locked", moving = (!!w && w.at === s.last_changed) || ["locking", "unlocking", "opening"].includes(s.state);
      const text = !this._ok(id) ? "Nicht erreichbar" : moving ? "Moment …" : { locked: "Verriegelt", unlocked: "Nicht verriegelt", open: "Offen", jammed: "Klemmt" }[s.state] || "Unbekannt", x = locked ? "unlock" : "lock";
      return this._nZeile(locked ? "lock" : "unlock", this._name(id, room), tr(text), { k: id, warm: this._ok(id) && !locked && !moving, at: this._nAt("info", id), x: this._nBt(this._nAt("car", id, x), x, tr(moving ? "Moment …" : armed ? "Nochmal tippen" : locked ? "Entriegeln" : "Verriegeln"), `klein ${armed ? "heiss" : ""}`, !this._ok(id) || moving) });
    }
    _nTuer(id, gross) {
      const st = this._doors.get(id), armed = this._armed === `door:${id}`;
      return this._nBt(this._nAt("door", id), st === "done" ? "check" : "door", this._doorText(id), `${gross ? "gross" : ""} ${armed ? "heiss" : st === "done" ? "an" : ""}`, !this._ok(id) || st === "busy" || st === "done", `d-${id}`);
    }
    _nAlarm(id, room) {
      const s = this._s(id), [text] = this._ok(id) ? ALARM[s.state] || ["Unbekannt"] : ["Nicht erreichbar"], b = (x, label, ic) => { const armed = this._armed === `${id}|${x}`; return this._nBt(this._nAt("alarm", id, x), ic, tr(armed ? "Nochmal tippen" : label), armed ? "heiss" : "", false, x); };
      const keys = !this._ok(id) || !ALARM[s.state] || s.state === "disarming" ? "" : s.state === "disarmed" ? ARM.filter(([bit]) => this._can(id, bit)).map(([, x, label, ic]) => b(x, label, ic)).join("") : b("alarm_disarm", "Entschärfen", "unlock");
      return `<div data-k="${esc(id)}">${this._nGr(this._nZeile("shield", this._name(id, room), tr(text), { at: this._nAt("info", id), warm: ["triggered", "pending"].includes(s.state) }))}${keys && `<div class="n-zw drei">${keys}</div>`}</div>`;
    }
    // --- Schalter, Melder, Szenen
    _nSchalter(id, room) {
      const d = domain(id), name = this._name(id, room), ic = this._ic(id, "plug"), armed = this._armed === id;
      if (!this._ok(id)) return this._nZeile(ic, name, tr("Nicht erreichbar"), { k: id, at: this._nAt("info", id) });
      if (this._openers().includes(id)) return this._nZeile("door", name, "", { k: id, x: this._nTuer(id).replace('class="n-bt ', 'class="n-bt klein ') });
      if (PRESS.has(d)) return this._nZeile(this._ic(id, "play"), name, "", { k: id, at: this._nAt("info", id), x: this._nBt(this._nAt("press", id, d === "scene" && !this._sceneAsks(id) ? "direct" : ""), this._ran === id ? "check" : "play", tr(armed ? "Nochmal tippen" : this._ran === id ? "Gestartet" : "Starten"), `klein ${armed ? "heiss" : ""}`) });
      if (CATEGORY[d] === "helpers" || d === "fan" || d === "humidifier") return `<div class="kein" data-k="${esc(id)}">${this._switch(id, room)}</div>`;
      const on = this._on(id);
      return `<button class="n-tr" data-k="${esc(id)}" ${this._nAt("toggle", id)} data-e="${esc(id)}" role="switch" aria-checked="${on}">${icon(ic)}<span class="n-x"><span class="n-v">${esc(name)}</span><span class="n-k ${armed ? "n-warm" : ""}">${tr(armed ? "Nochmal tippen" : on ? "An" : "Aus")}</span></span><span class="n-schalter"></span></button>`;
    }
    _nMelder(id, room) {
      const dc = this._s(id).attributes.device_class, on = this._on(id), opening = OPENINGS.has(dc);
      return this._nZeile(this._ic(id, dc === "window" ? "window" : opening ? "door" : "air"), this._name(id, room), "", { k: id, at: this._nAt("info", id), warm: on && opening, re: tr(!this._ok(id) ? "Nicht erreichbar" : opening ? (on ? "Offen" : "Zu") : on ? "Erkannt" : "Ruhig") });
    }
    _nSzene(id, room) {
      const armed = this._armed === id, n = `${id} ${this._name(id)}`.toLowerCase();
      const ic = Object.entries({ moon: /nacht|schlaf|night|sleep|nuit|slaap/, sun: /morgen|hell|tag|morning|bright|matin/, tv: /fernseh|film|kino|movie|\btv\b/, door: /verlass|abwesen|leave|away|sortie/, flame: /gemüt|cozy|relax|entspann|kerze/, music: /party|musik|music/, bulb: /licht|light|lampe/ }).find(([, x]) => x.test(n))?.[0] || "spark";
      return `<button data-k="${esc(id)}" class="${armed ? "heiss" : this._ran === id ? "los" : ""}" ${this._nAt("press", id, this._sceneAsks(id) || domain(id) !== "scene" ? "" : "direct")} ${this._ok(id) ? "" : "disabled"}>${icon(this._ic(id, ic))}<span>${armed ? tr("Nochmal tippen") : esc(this._name(id, room))}</span></button>`;
    }
    // --- Musik und Fernseher
    _nBild(id) { const a = this._s(id).attributes, pic = a.entity_picture_local || a.entity_picture, src = pic && (this._hass.hassUrl?.(pic) ?? pic); return `<span class="n-co">${icon(this._nTv(id) ? "tv" : "music")}${src && !this._artBad.has(src) ? `<img data-art src="${esc(src)}" alt="" draggable="false">` : ""}</span>`; }
    _nTv(id) { return ["tv", "projector"].includes(this._s(id).attributes.device_class); }
    _nTitel(id) {
      const s = this._s(id), a = s.attributes, title = a.media_title || a.app_name || a.source || tr(this._plays(id) ? "Spielt" : s.state === "paused" ? "Pausiert" : this._nTv(id) ? "An" : "Bereit");
      return [title, a.media_artist || a.media_series_title || (a.media_title && (a.app_name || a.source)) || ""];
    }
    _nLebt(id) { return this._ok(id) && !["off", "standby", "unknown"].includes(this._s(id).state); }
    _nZeitbalken(id, zeit) {
      const a = this._s(id).attributes, d = Number(a.media_duration), p = Number(a.media_position); if (!(d > 0) || !Number.isFinite(p)) return "";
      const now = this._nStelle(d, p, Date.parse(a.media_position_updated_at) || Date.now(), this._s(id).state === "playing"), dat = `data-d="${d}" data-p="${p}" data-t="${Date.parse(a.media_position_updated_at) || Date.now()}" data-run="${this._s(id).state === "playing" ? 1 : ""}"`;
      return `<div class="n-fo" data-k="fo"><i ${dat} data-fo style="width:${((now / d) * 100).toFixed(1)}%"></i></div>${zeit ? `<div class="n-zt" data-k="zt"><span ${dat} data-fo="a">${this._clockText(now * 1000)}</span><span>${this._clockText(d * 1000)}</span></div>` : ""}`;
    }
    _nStelle(d, p, t, run) { return Math.max(0, Math.min(d, p + (run ? (Date.now() - t) / 1000 : 0))); }
    _nTasten(id) {
      const plays = this._plays(id), s = this._s(id), b = (x, ic, label, cls = "") => this._nRb(`${this._nAt("media", id, x)} data-k="${x}"`, ic, `${this._name(id)}: ${tr(label)}`, cls);
      const go = plays ? (this._can(id, 1) ? b("media_pause", "pause", "pausieren", "gr0") : this._can(id, 4096) ? b("media_stop", "stop", "anhalten", "gr0") : "") : this._can(id, 16384) && s.state !== "on" ? b("media_play", "play", "abspielen", "gr0") : "";
      const h = (this._can(id, 16) ? b("media_previous_track", "skipback", "voriger Titel") : "") + go + (this._can(id, 32) ? b("media_next_track", "skip", "nächster Titel") : "");
      return h && `<div class="n-mt" data-k="mt">${h}</div>`;
    }
    _nLaut(id, name) {
      const a = this._s(id).attributes, muted = !!a.is_volume_muted && !this._pending.has(id), v = this._pending.get(id) ?? (a.volume_level == null ? null : Math.round(a.volume_level * 100));
      if (this._can(id, 4) && v != null) return `<label class="n-vr" data-k="v-${esc(id)}" style="--v:${muted ? 0 : v}%">${icon(muted ? "mute" : "sound")}${name ? `<span>${esc(name)}</span>` : ""}<input type="range" min="0" max="100" data-s="vol" data-v="${esc(id)}" value="${v}" aria-label="${tr("Lautstärke")} ${esc(this._name(id))}"><b>${muted ? tr("Stumm") : percent(v)}</b></label>`;
      return this._can(id, 1024) ? `<div class="n-tr" data-k="v-${esc(id)}">${icon("sound")}<span class="n-x">${esc(name || tr("Lautstärke"))}</span>${this._nRb(this._nAt("media", id, "volume_down"), "minus", tr("leiser"))}${this._nRb(this._nAt("media", id, "volume_up"), "plus", tr("lauter"))}</div>` : "";
    }
    _nQuellen(id) {
      const a = this._s(id).attributes, l = list(a.source_list); if (!this._can(id, 2048) || !l.length) return "";
      return `<div class="n-chips" data-k="q" role="group" aria-label="${tr("Quelle")}">${l.length > 5 ? `<button ${this._nPop("source", id)}>${icon("tv")}${tr("Quelle")}${a.source ? `: ${esc(a.source)}` : ""}</button>` : l.map((q) => `<button ${this._nAt("source", id, q)} aria-pressed="${q === a.source}">${esc(q)}</button>`).join("")}</div>`;
    }
    _nMusik(id, room) {
      const name = this._name(id, room), tv = this._nTv(id), k = `data-k="${esc(id)}"`;
      if (!this._nLebt(id)) return this._nGr(this._nZeile(tv ? "tv" : "music", name, tr(this._ok(id) ? "Aus" : "Nicht erreichbar"), { at: this._nAt("info", id), ...(this._ok(id) && this._can(id, 128) && { x: this._nBt(this._nAt("media", id, "turn_on"), "power", tr("Einschalten"), "klein") }) }), "", id);
      const [title, who] = this._nTitel(id);
      return `<div class="n-gr n-mz" ${k}><div class="n-mk"><button ${this._nPop("n-spielt", id)} aria-label="${esc(name)}: ${tr("groß anzeigen")}">${this._nBild(id)}<span class="n-x"><span class="n-v">${esc(title)}</span><span class="n-k">${esc([who, name].filter(Boolean).join(" · "))}</span></span></button>${this._can(id, 256) ? this._nRb(this._nAt("media", id, "turn_off"), "power", `${name}: ${tr("ausschalten")}`) : ""}</div>${this._nZeitbalken(id)}${this._nTasten(id)}${this._nLaut(id)}${this._nQuellen(id)}</div>`;
    }
    _nSpielt(id) {
      if (!this._s(id) || !this._nLebt(id)) return this._sheet("spielt", [this._s(id) ? this._name(id) : "", "music"], this._s(id) ? this._nMusik(id) : "");
      const [title, who] = this._nTitel(id), group = list(this._s(id).attributes.group_members).filter((x) => this._s(x)), sp = [...new Set([id, ...group])];
      // Lautsprecher, die sich zusammenschalten lassen
      const others = this._can(id, 524288) ? this._index.all.flatMap((r) => r.media.map((x) => [x, r])).filter(([x]) => x !== id && this._ok(x) && this._can(x, 524288) && this._hass.entities[x]?.platform === this._hass.entities[id]?.platform) : [];
      return this._sheet(`spielt-${id}`, [this._name(id), "music"], `<div class="n-pl" data-k="pl">${this._nBild(id)}<div class="n-ps"><h3>${esc(title)}</h3>${who ? `<p>${esc(who)}</p>` : ""}${this._nZeitbalken(id, true)}${this._nTasten(id)}<div class="n-gr pad" data-k="laut">${sp.map((x) => this._nLaut(x, sp.length > 1 ? this._name(x) : "")).join("")}</div>${others.length ? `<div class="n-chips" data-k="grp">${others.map(([x, r]) => `<button ${this._nAt("n-grp", id, x)} aria-pressed="${group.includes(x)}">${icon(group.includes(x) ? "check" : "plus")}${esc(r.name || this._name(x))}</button>`).join("")}</div>` : ""}${this._nQuellen(id)}</div></div>`);
    }
    // --- Geräte als Kacheln
    _nKachel(o) {
      return `<div class="n-g n-gk ${o.an ? "an" : ""}" data-k="${esc(o.k)}" style="${o.c ? `--c:${o.c}` : ""}"><button class="n-alles" ${o.at} aria-label="${esc(tr("{0} öffnen", o.name))}"></button><div class="oben">${this._nRing(o.ic, o.p, o.an && !o.c ? "rgb(var(--gut))" : "")}${o.btn || ""}</div><div class="unten"><span class="n-v">${esc(o.name)}</span><span class="n-k ${o.warm ? "n-warm" : ""}">${esc(o.text)}</span></div></div>`;
    }
    _nAutoWert(c) { const main = [c.soc, c.fuel].find((x) => this._has(x)), p = main && this._s(main).attributes.unit_of_measurement === "%" ? Math.min(100, Math.max(0, Number(this._s(main).state) || 0)) : null; return [main, p]; }
    _nGross(wert, a, b, p, lädt) { return `<div class="n-gr pad" data-k="kopf"><div class="n-aw">${wert}<span class="n-x"><span class="n-v">${esc(a)}</span>${b ? `<span class="n-k">${esc(b)}</span>` : ""}</span></div>${p == null ? "" : `<div class="n-ab ${lädt ? "laed" : ""}"><i style="width:${p}%"></i></div>`}</div>`; }
    _nViewAuto(id) {
      const c = this._cars.get(id); if (!c) return this._sheet("car", ["Auto", "car"], "");
      const [main, p] = this._nAutoWert(c), lädt = this._carCharges(c), left = this._carLeft(c), waits = (x) => { const w = this._busy.get(x); return (w && w.at === this._s(x).last_changed) || ["locking", "unlocking", "opening"].includes(this._s(x).state); };
      const b = (x, a, ic, label) => this._nBt(this._nAt("car", x, a), ic, tr(waits(x) ? "Moment …" : this._armed === x ? "Nochmal tippen" : label), this._armed === x ? "heiss" : "", waits(x), x); let acts = "";
      if (this._has(c.lock)) { const l = this._s(c.lock).state === "locked"; acts += b(c.lock, l ? "unlock" : "lock", l ? "unlock" : "lock", l ? "Entriegeln" : "Verriegeln"); }
      if (this._has(c.climate)) { const on = this._s(c.climate).state !== "off"; if (Number(this._s(c.climate).attributes.supported_features) & (on ? 128 : 256)) acts += b(c.climate, on ? "turn_off" : "turn_on", "air", on ? "Klima aus" : "Klima an"); }
      const e = this._hass.entities, rest = c.ids.filter((x) => !e[x].entity_category && x !== c.lock), doors = rest.filter((x) => c.doors.includes(x)), of = (...d) => rest.filter((x) => d.includes(domain(x)) && !doors.includes(x)), part = (k, title, l) => (l.length ? this._nTeil(tr(title), `<div class="n-pi">${l.join("")}</div>`, k) : "");
      const facts = this._carFacts(c).filter(([, , x]) => x && !x.startsWith(tr("Lädt"))).map(([tone, ic, x]) => this._nZeile(ic, x, "", { warm: tone === "orange" })).join("");
      return this._sheet(`car-${id}`, [c.name, "car"], this._nFz(id, null) + (main ? this._nGross(`<span class="n-n">${this._val(main, 0)}</span>`, lädt ? (left ? tr("Lädt, noch {0}", left) : tr("Lädt")) : tr(main === c.fuel ? "Tank" : "Akku"), this._has(c.range) ? tr("{0} Reichweite", this._val(c.range, 0)) : "", p, lädt) : "") + (acts && `<div class="n-zw" data-k="acts">${acts}</div>`) + (facts && this._nTeil(tr("Zustand"), this._nGr(facts), "z"))
        + part("doors", "Türen und Klappen", doors.map((x) => (domain(x) === "cover" ? this._more(x, c) : this._detector(x, c)))) + part("do", "Steuern", [...of("button").map((x) => this._switch(x, c)), ...of("switch", "climate", "lock", "number", "select").map((x) => this._more(x, c))]) + part("values", "Werte", of("sensor", "binary_sensor", "device_tracker").map((x) => this._more(x, c))) + this._nAendern(id));
    }
    _nAkku(id) { const t = this._robotAkku(id), m = t.match(/\d+/); return m ? Number(m[0]) : null; }
    _nRobotKeys(id, gross) {
      const s = this._s(id), def = ROBOT[domain(id)], can = (k) => (Number(s.attributes.supported_features) & def[k][1]) > 0, runs = this._robotRuns(id), armed = this._armed === id, off = !this._ok(id);
      const b = (k, ic, label) => { const at = `${this._nAt("robot", id, k)}`; return gross ? this._nBt(at, ic, k === "start" && armed ? tr("Nochmal tippen") : tr(label), k === "start" && armed ? "heiss" : "", off, k === "home" ? k : "go") : this._nRb(`${at} data-k="${k === "home" ? k : "go"}"`, ic, `${this._name(id)}: ${tr(label)}`, k === "start" && armed ? "heiss" : "", off); };
      return (runs ? (can("pause") ? b("pause", "pause", "Pause") : can("stop") ? b("stop", "stop", "Anhalten") : "") : can("start") ? b("start", "play", "Starten") : "") + (can("home") && !["docked", "returning"].includes(s.state) && !off ? b("home", "home", "Zur Station") : "");
    }
    _nViewRobot(id) { const p = this._nAkku(id); return this._sheet(`robot-${id}`, [this._name(id), "robot"], this._nFz(id, null) + this._nGross(p == null ? this._nRing(ROBOT[domain(id)].ic) : `<span class="n-n">${percent(p)}</span>`, this._robotText(id), p == null ? "" : tr("Akku"), p) + `<div class="n-zw" data-k="acts">${this._nRobotKeys(id, true)}</div>${this._nMehr(id)}${this._nAendern(id)}`); }
    // Fertig, aber jemand hat „Erledigt“ getippt: gilt für alle Geräte desselben Benutzers.
    _nFertigSeit(id) { const m = this._machines.get(id); return READY.get(id) ?? Date.parse(this._s(m.state)?.last_changed); }
    _nMach(id) { const p = this._machState(id); return p === "done" && (this._snaps?.[`ok:${id}`]?.t || 0) >= this._nFertigSeit(id) ? "idle" : p; }
    _nMachText(id) { const m = this._machines.get(id), p = this._nMach(id), left = ["run", "pause"].includes(p) ? this._left(m) : null; return p === "bad" ? tr("Braucht Hilfe") : p === "done" ? tr("Fertig") : p === "pause" ? tr("Pausiert") : p === "run" ? (left ? tr("noch {0}", this._mins(left)).replace(/^./, (x) => x.toUpperCase()) : tr("Läuft")) : tr(this._phase(m) ? "Aus" : "Nicht erreichbar"); }
    _nWeit(id) { const e = Object.values(this._hass.entities).find((x) => x.device_id === id && /progress|fortschritt/.test(`${x.translation_key} ${x.entity_id}`) && this._s(x.entity_id)?.attributes.unit_of_measurement === "%"), v = e && Number(this._s(e.entity_id).state); return Number.isFinite(v) ? Math.min(100, Math.max(0, Math.round(v))) : null; }
    _nViewMach(id) {
      const m = this._machines.get(id); if (!m) return this._sheet("mach", ["Haushaltsgeräte", "washer"], "");
      const p = this._nMach(id), left = this._left(m), w = p === "run" ? this._nWeit(id) : null, at = this._nFertigSeit(id), day = (t) => `${this._day(new Date(t))}, ${this._time(new Date(t))}`;
      const sub = p === "run" && left ? tr("Fertig um {0}", this._time(new Date(Date.now() + left * 6e4))) : p === "done" ? tr("seit {0}", this._time(new Date(at))) : READY.get(id) ? tr("Zuletzt fertig: {0}", day(READY.get(id))) : "";
      const more = Object.values(this._hass.entities).filter((e) => e.device_id === id && !e.entity_category && ![m.time, m.state].includes(e.entity_id) && ["sensor", "binary_sensor"].includes(domain(e.entity_id)) && this._has(e.entity_id)).slice(0, 8);
      const cut = (n) => (n.toLowerCase().startsWith(`${m.name.toLowerCase()} `) ? n.slice(m.name.length + 1) : n);
      return this._sheet(`mach-${id}`, [m.name, "washer"], `<div class="s-gg" data-k="g">${this._nGerBild(id)}</div>` + this._nGross(w == null ? this._nRing("washer") : `<span class="n-n">${percent(w)}</span>`, this._nMachText(id), sub, w) + (p === "done" ? `<div class="n-zw" data-k="ok">${this._nBt(this._nAt("n-ok", id), "check", tr("Erledigt"))}</div>` : "") + (more.length ? this._nTeil(tr("Werte"), this._nGr(more.map((e) => this._nZeile(this._ic(e.entity_id, "dots"), cut(this._name(e.entity_id)), "", { k: e.entity_id, at: this._nAt("info", e.entity_id), re: this._val(e.entity_id) })).join("")), "w") : "") + this._nMehr(m.state));
    }
    _nMedia(id, room) { const [t] = this._nTitel(id), plays = this._plays(id); return this._nKachel({ k: id, ic: this._nTv(id) ? "tv" : "music", name: t, an: plays, c: "150,170,235", text: this._name(id, room), at: this._nPop("n-spielt", id), btn: this._can(id, 1) ? this._nRb(this._nAt("media", id, plays ? "media_pause" : "media_play"), plays ? "pause" : "play", `${this._name(id)}: ${tr(plays ? "pausieren" : "abspielen")}`) : "" }); }
    // Alles, was als Gerätekachel auf der Startseite stehen kann: [id, Name, zeigt gerade etwas?, Kachel]
    _nGeraete() {
      const flat = (k) => this._index.all.flatMap((r) => r[k]), c = this._config;
      return [...(c.hide_cars ? [] : [...this._cars.keys()].map((id) => [id, this._cars.get(id).name, true, () => this._nAuto(id)])), ...flat("robots").map((id) => [id, this._name(id), true, () => this._nRobot(id)]),
        ...[...this._machines.keys()].map((id) => [id, tr("{0}, wenn das Gerät läuft", this._machines.get(id).name), this._nMach(id) !== "idle", () => this._nHaushalt(id)]), ...(c.hide_media ? [] : flat("media").map((id) => [id, tr("{0}, wenn etwas läuft", this._name(id)), this._nLebt(id) && this._busyMedia(id), () => this._nMedia(id)]))];
    }
    // --- Pflanzen aus Blattwerk
    _nFindPflanzen(hide) {
      const by = new Map();
      for (const e of Object.values(this._hass.entities)) {
        if (e.platform !== "blattwerk" || !e.device_id || !this._s(e.entity_id) || e.hidden || hide.has(e.entity_id)) continue;
        const d = this._hass.devices[e.device_id], p = by.get(e.device_id) || by.set(e.device_id, { id: e.device_id, name: d?.name_by_user || d?.name || "", room: e.area_id || d?.area_id || "" }).get(e.device_id);
        p[e.translation_key] = e.entity_id;
      }
      return [...by.values()].filter((p) => p.state).sort((a, b) => a.name.localeCompare(b.name, lang));
    }
    _nDurst(room) { return this._plants.filter((p) => this._s(p.state)?.state === "thirsty" && (room == null || p.room === room)); }
    _nPflanze(p, wo) {
      const z = this._s(p.state)?.state, f = p.moisture && this._has(p.moisture) ? Math.round(Number(this._s(p.moisture).state)) : null, next = p.next_watering && this._has(p.next_watering) ? new Date(`${this._s(p.next_watering).state}T00:00:00`) : null, dry = z === "thirsty";
      const text = dry ? tr("Jetzt gießen") : z === "check" ? tr("Sensor prüfen") : z === "learning" ? tr("Lernt noch") : next ? tr("Gießen: {0}", this._day(next)) : tr("Gut");
      return this._nZeile(this._nRing("leaf", f, dry ? "rgb(var(--glut))" : ""), p.name, [wo && this._hass.areas[p.room]?.name, text, f != null && percent(f)].filter(Boolean).join(", "), { k: p.id, at: this._nAt("info", p.moisture || p.state), x: dry && p.watered ? `<button class="n-ok" ${this._nAt("n-giess", p.watered)}>${icon("drop")}${tr("Gegossen")}</button>` : "" });
    }
    _nWo(id) { const s = this._s(id); return s.state === "home" ? tr("Zu Hause") : s.state === "not_home" ? tr("Unterwegs") : ["unknown", "unavailable"].includes(s.state) ? tr("Unbekannt") : s.state; }
    // --- Startseite
    _nZahlen() {
      const c = this._config, wid = this._wid(), wa = wid ? this._s(wid).attributes : {}, out = [], add = (k, a, b, kind) => out.push([k, a, b, kind]);
      const temp = c.outdoor_temperature && this._has(c.outdoor_temperature) ? `${this._num(this._s(c.outdoor_temperature).state)}°` : wa.temperature != null ? `${this._num(wa.temperature)}°` : "";
      if (temp) add("temp", tr("Draußen"), temp, "n-wetter");
      const e = this._nStrom();
      if (e.solar != null) add("solar", tr("Solar"), this._power(e.solar), "n-solar");
      if (c.battery_soc && this._has(c.battery_soc)) add("akku", tr("Speicher"), this._val(c.battery_soc, 0), "n-speicher");
      if (e.home != null) add("home", tr("Verbrauch"), this._power(e.home), "n-verbrauch");
      else if (e.imp != null) add("netz", tr("Netzbezug"), this._power(e.imp), "n-verbrauch");
      const wind = c.wind && this._has(c.wind) ? this._val(c.wind, 0) : wa.wind_speed != null ? `${this._num(wa.wind_speed, 0)} ${wa.wind_speed_unit || "km/h"}` : "";
      if (wind) add("wind", tr("Wind"), wind, "n-wetter");
      const fc = !c.hide_forecast && this._nextDay();
      if (fc && this._loHi(fc)) add("fc", this._day(fc.d), this._loHi(fc).replace(/\u00a0.*$/, "°"), "n-wetter");
      return out;
    }
    _nStrom() {
      const c = this._config, w = (k) => this._watts(c[k]), solar = w("solar"), imp = w("grid_import"), exp = w("grid_export") || 0, chg = w("battery_charge") || 0, dis = w("battery_discharge") || 0;
      return { solar, imp, exp, chg, dis, home: solar != null && imp != null ? Math.max(0, solar + imp - exp + dis - chg) : null };
    }
    _nSkyBox(k) { return `<canvas class="n-sky" data-k="${k}" data-sky width="${this._skyW?.[k]?.[0] || 300}" height="${this._skyW?.[k]?.[1] || 120}" role="img" aria-label="${tr("Solarstrom über den Tag")}"></canvas>`; }
    // Der Sonnenstrom von heute als Polarlicht: Die Linie ist gemessen, der Schein darüber schmückt sie nur.
    _nSky() {
      for (const el of this.shadowRoot.querySelectorAll("canvas.n-sky")) {
        const W = el.clientWidth, H = el.clientHeight, k = el.dataset.k, p = this._energy?.kurve || []; if (!W || !H) continue;
        if (el.width !== W * 2 || el.height !== H * 2) { (this._skyW ??= {})[k] = [W * 2, H * 2]; el.width = W * 2; el.height = H * 2; el._bild = ""; }
        const d = new Date(), now = d.getHours() + d.getMinutes() / 60, key = `${W}|${H}|${this._energy?.at}|${Math.floor(now * 12)}`; if (el._bild === key) continue; el._bild = key;
        const g = el.getContext("2d"), klein = H < 100, most = Math.max(0.3, ...p.map((x) => x[1])), nz = (x) => 0.5 + 0.25 * Math.sin(x * 1.7) + 0.15 * Math.sin(x * 4.3 + 1) + 0.1 * Math.sin(x * 9.1 + 2);
        const at = (h) => { if (h > now) return 0; let i = p.findIndex((x) => x[0] >= h); if (i < 0) return p.at(-1)?.[1] || 0; const b = p[i], a = p[i - 1] || [0, 0], f = b[0] > a[0] ? (h - a[0]) / (b[0] - a[0]) : 1; return a[1] + (b[1] - a[1]) * f; }, fuss = klein ? 8 : 30, Y = (h) => H - fuss - (at(h) / most) * (H - fuss) * (klein ? 0.72 : 0.6);
        g.setTransform(2, 0, 0, 2, 0, 0); g.clearRect(0, 0, W, H); g.globalCompositeOperation = "lighter";
        for (let x = 0; x < W; x++) { const h = (x / W) * 24, y = Y(h), q = at(h) / most, s = (0.05 + 0.6 * q) * (0.55 + 0.6 * nz((x / W) * 46)), L = Math.max(4, Math.min(y - 2, 18 + H * 0.5 * (0.25 + 0.75 * q) * (0.6 + 0.5 * nz((x / W) * 17)))); if (h > now) break; const a = g.createLinearGradient(0, y - L, 0, y + 4); for (const [o, v] of [[0, 0], [0.45, 0.14], [0.8, 0.5], [1, 1]]) a.addColorStop(o, `rgba(142,214,190,${(s * v).toFixed(3)})`); g.fillStyle = a; g.fillRect(x, y - L, 1.6, L + 3); }
        g.globalCompositeOperation = "source-over"; g.lineWidth = 1.6; g.strokeStyle = "rgba(244,245,243,.25)"; g.beginPath(); g.moveTo((now / 24) * W, H - fuss); g.lineTo(W, H - fuss); g.stroke();
        g.strokeStyle = "rgba(244,245,243,.9)"; g.beginPath(); for (let h = 0; h <= now; h += 0.05) g.lineTo((h / 24) * W, Y(h)); g.stroke();
        g.fillStyle = "#fff"; g.beginPath(); g.arc((now / 24) * W, Y(now), klein ? 3 : 4.5, 0, 7); g.fill();
        if (!klein) { g.fillStyle = "#c3c8ca"; g.font = "13px system-ui,sans-serif"; g.textAlign = "center"; for (const h of [6, 12, 18]) g.fillText(this._time(new Date(2026, 0, 1, h)), (h / 24) * W, H - 8); }
      }
    }
    // Die Bereiche, die es in diesem Haus gibt, mit einem kurzen Stand
    _nBereiche() {
      const { all } = this._index, flat = (k) => all.flatMap((r) => r[k]), out = {}, on = all.filter((r) => r.lights.some((id) => this._on(id))).length;
      if (flat("lights").length) out.lights = on ? (lang === "de" ? `in ${plural(on, "Raum", "Räumen")} an` : tr("{0} an", flat("lights").filter((id) => this._on(id)).length)) : tr("Alle aus");
      const cov = flat("covers"); if (cov.length) out.covers = cov.some((id) => this._nFaehrt(id)) ? tr("fahren gerade") : this._nRollText(cov);
      if (flat("scenes").length) out.scenes = tr("nach Räumen");
      const t = all.filter((r) => r.area).map((r) => this._temp(r)).filter((x) => x != null), warm = all.filter((r) => r.climate.length || (r.area && r.air.length)); if (warm.length) out.climate = t.length ? tr("{0}° im Schnitt", this._num(t.reduce((a, b) => a + b, 0) / t.length)) : "";
      const med = flat("media"), run = med.filter((id) => this._plays(id)).length; if (med.length) out.media = run ? tr(run > 1 ? "{0} laufen" : "{0} läuft", run) : tr("Aus");
      const ger = this._nGeraete().filter(([id]) => !id.startsWith("media_player.")), busy = flat("robots").filter((id) => this._robotRuns(id)).length + [...this._machines.keys()].filter((id) => this._nMach(id) === "run").length;
      if (ger.length || flat("helpers").length || flat("more").length) out.geraete = busy ? tr(busy > 1 ? "{0} laufen" : "{0} läuft", busy) : tr("Alles ruhig");
      const gate = flat("gates").find((id) => this._isOpen(id)), free = flat("locks").filter((id) => this._ok(id) && !["locked", "locking", "unknown"].includes(this._s(id).state)).length, win = flat("windows").filter((id) => this._on(id)).length, guard = flat("alarms")[0];
      if (["gates", "locks", "windows", "alarms", "detectors", "cameras"].some((k) => flat(k).length)) out.sich = gate ? tr("{0} offen", this._name(gate)) : free ? tr("{0} nicht verriegelt", free) : win ? tr("{0} offen|Fenster", win) : guard && this._ok(guard) ? tr((ALARM[this._s(guard).state] || ["Unbekannt"])[0]) : tr("Alles zu");
      if (this._plants.length) { const d = this._nDurst().length; out.pflanzen = d ? tr("{0} gießen", d) : tr("Alle gut"); }
      if (flat("switches").length) { const n = flat("switches").filter((id) => !PRESS.has(domain(id)) && this._on(id)).length; out.switches = n ? tr("{0} an", n) : tr("Alle aus"); }
      const low = this._lowest(flat("batteries")); if (low != null || this._out.length || this._ups.length) out.zustand = this._out.length ? (this._out.length === 1 ? tr("1 Gerät fehlt") : tr("{0} Geräte fehlen", this._out.length)) : low != null && low <= 15 ? tr("Batterie bei {0}", percent(this._num(low, 0))) : tr("Alles gut");
      return out;
    }
    _nBar(all = this._nBereiche(), from = this._ui("bar")) { const l = list(from).filter((k) => all[k] != null).slice(0, 4); return l.length ? l : Object.keys(all).slice(0, 4); }
    // Ein Satz zum Raum: das Wichtigste zuerst
    _nStatus(r) {
      const open = r.windows.filter((id) => this._on(id)), low = this._nDurst(r.id), co2 = r.air.find((id) => this._s(id).attributes.device_class === "carbon_dioxide" && this._ok(id) && Number(this._s(id).state) > 1000), play = r.media.find((id) => this._plays(id)), bad = r.robots.find((id) => this._s(id).state === "error") || [...r.machines].find((id) => this._nMach(id) === "bad");
      if (r.alarms.some((id) => this._s(id).state === "triggered") || r.detectors.some((id) => this._alarms.includes(id) && this._alert(id))) return [tr("Alarm!"), true];
      const gate = r.gates.find((id) => this._isOpen(id)); if (gate) return [tr("{0} offen", this._name(gate, r)), true];
      if (open.length) return [open.length > 1 ? tr("{0} offen|Fenster", open.length) : tr("{0} offen", this._name(open[0], r)), true];
      if (bad) return [tr("Braucht Hilfe"), true];
      if (co2) return [tr("Bitte lüften"), true];
      if (low.length) return [tr("Gießen"), true];
      const free = r.locks.find((id) => this._ok(id) && this._s(id).state === "unlocked"); if (free) return [tr("Nicht verriegelt"), true];
      if (play) return [tr("{0} läuft", this._name(play, r)), false];
      const m = r.machines.find((id) => this._nMach(id) !== "idle"); if (m) return [`${this._machines.get(m).name}: ${this._nMachText(m)}`, false];
      if (r.windows.length) return [tr(r.windows.length > 1 ? "Fenster zu" : "{0} zu", this._name(r.windows[0], r)), false];
      if (r.locks.length && this._s(r.locks[0]).state === "locked") return [tr("Verriegelt"), false];
      if (r.humidity && this._ok(r.humidity)) return [tr("{0} Feuchte", this._val(r.humidity, 0)), false];
      return ["", false];
    }
    _nKa(id) {
      const name = this._name(id), url = this._ok(id) && !this._camBad.has(id) && this._camUrl(id);
      return `<button class="n-ka cam0" data-k="${esc(id)}" ${this._nPop("n-kamera", id)} aria-label="${esc(tr("{0}, Kamera öffnen", name))}">${url ? `<img data-cam="${esc(id)}" src="${esc(url)}" alt="" loading="lazy" draggable="false">` : `<span class="leer">${icon("camera")}${tr(this._ok(id) ? "Kein Bild" : "Nicht erreichbar")}</span>`}<b>${esc(name)}</b></button>`;
    }
    _nKams() { const hide = new Set(list(this._config.hide)), pins = [...new Set(list(this._config.cameras))].filter((id) => this._s(id) && !hide.has(id)); return this._config.hide_cameras ? [] : (pins.length ? pins : this._index.all.flatMap((r) => r.cameras)).slice(0, 4); }
    _nAlleKams() { return [...new Set([...this._nKams(), ...this._index.all.flatMap((r) => r.cameras)])]; }
    _nViewKameras() { return this._sheet("kameras", ["Alle Kameras", "camera"], `<div class="n-kg gross0">${this._nAlleKams().map((id) => this._nKa(id)).join("")}</div>`); }
    // --- Ein Raum: als Fenster über der Startseite, beim Anordnen und als eigene Karte als Seite
    _nHier() { return this._index?.rooms.get(this._config.view === "house" ? this._room : this._config.area); }
    _nTeile(r) {
      const out = [], add = (k, title, cls, items, extra = "", key = `items:${r.id}:${k}`) => { if (items.length) out.push([k, tr(title), cls, items.join(""), extra, key]); }, n = (k) => r[k].length;
      add("scenes", "Szenen", "n-szn", r.scenes.map((id) => this._nSzene(id, r)));
      add("lights", "Licht", "s-stapel", r.lights.map((id) => this._nLicht(id, r)), n("lights") > 1 ? `<span class="n-k">${esc(this._nLichtText(r.lights))}</span>${this._nPower(r.id, r.lights, r.name)}` : "");
      add("covers", "Rollläden", "s-fgr", r.covers.map((id) => this._nRollGross(id, r, r.covers.length === 1)), n("covers") > 1 ? `<span class="n-k">${esc(this._nRollText(r.covers))}</span>${this._nPfeile("covers", r.id, r.name)}` : "");
      add("gates", "Tore", "n-gr", r.gates.map((id) => this._nTor(id, r)));
      const cl = r.climate.map((id) => [id, this._nThermo(id, r)]);
      for (const id of [...r.air, ...list(this._config.charts_on).filter((x) => this._curveOn(x) && r.sensors.includes(x))]) cl.push([id, this._nMess(id, r)]);
      add("climate", "Klima", "n-kl", this._sorted(`items:${r.id}:climate`, cl, ([k]) => k).map(([, h]) => h));
      add("media", n("media") > 1 ? "Medien" : "Musik", "", r.media.map((id) => this._nMusik(id, r)));
      add("locks", "Schlösser", "n-gr", r.locks.map((id) => this._nSchloss(id, r)));
      add("alarms", "Alarmanlage", "", r.alarms.map((id) => this._nAlarm(id, r)));
      add("machines", "Haushaltsgeräte", "s-hh", this._sorted("machines", r.machines).map((id) => this._nHaushalt(id)), "", "machines");
      add("robots", "Roboter", "s-fz", r.robots.map((id) => this._nRobot(id, r)));
      add("cars", "Autos", "s-fz", this._sorted("cars", r.cars).map((id) => this._nAuto(id)), "", "cars");
      add("plants", "Pflanzen", "s-hh", this._plants.filter((p) => p.room === r.id).map((p) => this._nTopf(p)));
      add("switches", "Schalter", "n-gr", r.switches.map((id) => this._nSchalter(id, r)));
      add("windows", "Fenster und Türen", "n-gr", r.windows.map((id) => this._nFZeile(id, r)));
      add("detectors", "Melder", "n-gr", r.detectors.map((id) => this._nMelder(id, r)));
      add("cameras", "Kameras", "n-kg", r.cameras.map((id) => this._nKa(id)));
      add("more", "Weiteres", "n-pi", r.more.map((id) => this._more(id, r)));
      add("helpers", "Helfer", "n-pi", r.helpers.map((id) => this._helper(id, r)));
      const fit = this._fitness("room", r.id); if (fit) out.push(["fitness", tr("Fitness"), "n-pi", fit, "", "fitness"]);
      const low = this._lowest(r.batteries), rest = [];
      if (low != null) rest.push(this._nZeile("battery", tr("Akkus"), "", { k: "batteries", at: this._nPop("batteries", r.id), go: true, warm: low <= 15, re: tr("Niedrigster {0}", percent(this._num(low, 0))) }));
      if (r.sensors.length) rest.push(this._nZeile("list", tr("Weitere Sensoren"), "", { k: "sensors", at: this._nPop("sensors", r.id), go: true, re: lang === "de" ? plural(r.sensors.length, "Wert", "Werte") : tr("{0} Werte", r.sensors.length) }));
      add("rest", "Sonstiges", "n-gr", rest);
      return out;
    }
    _nWichtig(r) {
      const open = r.windows.filter((id) => this._on(id)), dry = this._nDurst(r.id), wz = (ic) => `<span class="n-wz">${icon(ic)}</span>`;
      return open.length + dry.length ? this._nTeil(tr("Jetzt wichtig"), this._nGr(open.map((id) => this._nZeile(wz("window"), tr("{0} ist offen", this._name(id, r)), tr("seit {0}", this._nSeit(this._s(id).last_changed)), { k: id, at: this._nAt("info", id) })).join("") + dry.map((p) => this._nPflanze(p)).join(""), "wi"), "wichtig") : "";
    }
    _nSeit(t) { const d = new Date(t || Date.now()); return Date.now() - d > 72e6 ? `${d.toLocaleDateString(lang, { weekday: "short" })} ${this._time(d)}` : this._time(d); }
    _nRaum(r) {
      const teile = this._nTeile(r), body = this._arrange(`room:${r.id}`, teile.map(([k, title, cls, h, extra]) => [k, this._nTeil(title, `<div class="${cls}">${h}</div>`, k, extra)])), t = this._temp(r), sub = [t != null && `${this._num(t)}${this._deg()}`, r.humidity && this._ok(r.humidity) && tr("{0} Feuchte", this._val(r.humidity, 0))].filter(Boolean).join(" · ");
      return this._sheet(`raum-${r.id}`, [r.name, "home"], (sub ? `<p class="n-p" data-k="sub">${esc(sub)}</p>` : "") + this._nWichtig(r) + (body ? `<div class="n-sp ${teile.length > 2 ? "zwei" : ""}" data-k="sp">${body}</div>` : `<p class="n-p">${tr("Diesem Raum sind noch keine Geräte zugeordnet. Sobald du in Home Assistant eins zuweist, erscheint es hier.")}</p>`) + (this._mayEdit() && body ? `<button class="n-bt" style="width:100%;margin-top:12px" data-k="ed" ${this._nAt("n-ordnen")}>${icon("move")}<span>${tr("Raum anordnen")}</span></button>` : ""));
    }
    // --- Fenster der Bereiche
    _nSheet(key, [title], body, extra = "") {
      const p = this._popup, back = p && (p.back || this._nOffen()), voll = ["n-spielt", "n-kamera"].includes(p?.kind);
      return `<div class="sheet" data-k="${esc(key)}"><div class="bar">${back ? `<button class="n-rb" data-a="n-zk" data-k="zk" aria-label="${tr("Zurück")}">${icon("back")}</button>` : voll ? '<span style="width:44px"></span>' : ""}<h2>${esc(tr(title))}</h2>${extra}<button class="n-rb" data-a="close" data-k="zu" aria-label="${tr("Schließen")}">${icon("close")}</button></div>${body}</div>`;
    }
    _nJeRaum(kind, title, f, cls) { return this._sheet(kind, title, this._index.groups.flatMap((g) => g.rooms).concat(this._index.all.filter((r) => !this._index.groups.some((g) => g.rooms.includes(r)))).filter((r) => r[kind].length).map((r) => this._nTeil(r.name, `<div class="${cls}">${r[kind].map((id) => f(id, r)).join("")}</div>`, r.id || "-")).join("")); }
    _nHeiz(id, name, sub = "", bad) {
      const s = this._s(id), a = s.attributes, gap = this._gap(a), goal = this._pending.get(id) ?? (gap ? a.target_temp_low : a.temperature), off = s.state === "off" && !this._pending.has(id), no = !this._ok(id), b = (x, ic, l) => this._nRb(this._nAt("temp", id, x), ic, `${name}: ${tr(l)}`, "", no);
      const text = no ? tr("Nicht erreichbar") : [a.current_temperature != null && `${this._num(a.current_temperature)}°`, off ? tr("Aus") : goal != null && tr("Ziel {0}", `${this._num(goal)}${gap ? `–${this._num(goal + gap)}` : ""}°`), sub].filter(Boolean).join(" · ");
      return this._nZeile(this._ic(id, "thermo"), name, text, { k: id, warm: bad, at: this._nAt(!this._config.hide_climate_mode && (list(a.hvac_modes).length > 1 || list(a.preset_modes).length) ? "heat" : "info", id), x: b(-1, "minus", "kälter") + b(1, "plus", "wärmer") });
    }
    // Klima im Zimmer: je Messwert eine Kachel mit eigener Farbe, die Kurve steht frei darunter.
    _nMess(id, r) {
      const s = this._s(id), dc = s.attributes.device_class, v = Number(s.state), co2 = dc === "carbon_dioxide", bad = co2 && v > 1000, [ic, f] = dc === "temperature" ? ["thermo", "255,188,140"] : dc === "humidity" ? ["drop", "140,198,240"] : bad ? ["air", "255,150,120"] : ["air", "142,214,190"];
      return `<button class="n-me ${bad ? "bad" : ""}" data-k="${esc(id)}" style="--f:${f}" ${this._nAt("info", id)}><span class="l">${icon(this._ic(id, ic))}<span>${esc({ carbon_dioxide: "CO₂", humidity: tr("Luftfeuchte"), pm25: tr("Feinstaub") }[dc] || this._name(id, r))}</span></span><span class="w"><span class="n-n">${this._ok(id) ? esc(this._val(id, dc === "humidity" ? 0 : 1)) : "–"}</span>${bad || !this._ok(id) ? `<span class="n-k">${tr(bad ? "Bitte lüften" : "Nicht erreichbar")}</span>` : ""}</span>${this._curve(id)}</button>`;
    }
    _nThermo(id, r) {
      const s = this._s(id), a = s.attributes, gap = this._gap(a), goal = this._pending.get(id) ?? (gap ? a.target_temp_low : a.temperature), no = !this._ok(id), off = s.state === "off" && !this._pending.has(id), name = this._name(id, r), b = (x, ic, l) => this._nRb(this._nAt("temp", id, x), ic, `${name}: ${tr(l)}`, "", no);
      const ziel = no ? tr("Nicht erreichbar") : off ? tr("Aus") : goal != null ? tr("Ziel {0}", `${this._num(goal)}${gap ? `–${this._num(goal + gap)}` : ""}°`) : "";
      return `<div class="n-me n-th" data-k="${esc(id)}" style="--f:255,168,138"><div class="z"><button class="auf" ${this._nAt(!this._config.hide_climate_mode && (list(a.hvac_modes).length > 1 || list(a.preset_modes).length) ? "heat" : "info", id)}><span class="l">${icon(this._ic(id, "thermo"))}<span>${esc(name)}</span></span><span class="w"><span class="n-n">${a.current_temperature == null ? "–" : `${this._num(a.current_temperature)}${this._deg()}`}</span></span></button><div class="st">${b(-1, "minus", "kälter")}<span>${esc(ziel)}</span>${b(1, "plus", "wärmer")}</div></div>${this._curve(id)}</div>`;
    }
    _nKlima() {
      const dc = (r, x) => r.air.find((id) => this._s(id).attributes.device_class === x && this._ok(id));
      return this._sheet("climate", BEREICH.climate, this._nEtagen((r) => r.climate.length || (r.area && r.air.length)).map((g) => this._nTeil(g.name, this._nGr(g.rooms.flatMap((r) => {
        const co2 = dc(r, "carbon_dioxide"), bad = co2 && Number(this._s(co2).state) > 1000, t = this._temp(r), sub = [r.humidity && this._ok(r.humidity) && tr("{0} Feuchte", this._val(r.humidity, 0)), co2 && `CO₂ ${this._val(co2, 0)}${bad ? tr(" · lüften") : ""}`].filter(Boolean).join(" · ");
        if (!r.climate.length) return [this._nZeile("thermo", r.name, sub, { k: r.id, warm: bad, at: this._nAt("room", r.id), re: t == null ? "" : `${this._num(t)}°` })];
        return r.climate.map((id, i) => {
          return this._nHeiz(id, r.climate.length > 1 ? `${r.name}, ${this._name(id, r)}` : r.name, i ? "" : sub, bad);
        });
      }).join("")), g.key)).join(""));
    }
    _nMedien() {
      const l = this._index.all.flatMap((r) => r.media.map((id) => [id, r])), live = l.filter(([id]) => this._nLebt(id)), rest = l.filter(([id]) => !this._nLebt(id)), n = ([id, r]) => this._nMusik(id, r).replace("</span></span></button>", "</span></span></button>");
      const sort = [...live].sort(([a], [b]) => this._plays(b) - this._plays(a));
      return this._sheet("media", BEREICH.media, sort.map(([id, r]) => this._nTeil(r.name || this._name(id), n([id, r]), id)).join("") + (rest.length ? this._nTeil(tr("Ausgeschaltet"), rest.map(([id]) => this._nMusik(id)).join(""), "aus") : ""));
    }
    _nViewGeraete() {
      const all = this._index.all, flat = (k) => all.flatMap((r) => r[k]), done = [...this._machines.keys()].filter((id) => this._nMach(id) === "done"), ga = (l) => l.length ? `<div class="n-ga">${l.join("")}</div>` : "";
      return this._sheet("geraete", BEREICH.geraete, (done.length ? this._nTeil(tr("Fertig"), this._nGr(done.map((id) => this._nZeile(`<span class="n-wz">${icon("washer")}</span>`, this._machines.get(id).name, tr("seit {0}", this._time(new Date(this._nFertigSeit(id)))), { k: id, at: this._nPop("n-mach", id), x: `<button class="n-ok" ${this._nAt("n-ok", id)}>${tr("Erledigt")}</button>` })).join(""), "wi gut"), "fertig") : "")
        + this._nTeil(tr("Haushaltsgeräte"), ga([...this._machines.keys()].map((id) => this._nHaushalt(id))), "mach") + this._nTeil(tr("Roboter"), ga(flat("robots").map((id) => this._nRobot(id))), "rob") + this._nTeil(tr(this._cars.size > 1 ? "Autos" : "Auto"), ga([...this._cars.keys()].map((id) => this._nAuto(id))), "cars")
        + all.filter((r) => r.helpers.length + r.more.length).map((r) => this._nTeil(r.name, `<div class="n-pi">${[...r.more.map((id) => this._more(id, r)), ...r.helpers.map((id) => this._helper(id, r))].join("")}</div>`, `h-${r.id}`)).join(""));
    }
    _nSicherheit() {
      const all = this._index.all, of = (k, f) => all.flatMap((r) => r[k].map((id) => f(id))).join(""), win = all.flatMap((r) => r.windows), open = win.filter((id) => this._on(id)).length, op = this._openers();
      return this._sheet("sich", BEREICH.sich, (of("alarms", (id) => id) ? this._nTeil(tr("Alarmanlage"), of("alarms", (id) => this._nAlarm(id)), "al") : "") + this._nTeil(tr("Türen und Tore"), this._nGr(of("locks", (id) => this._nSchloss(id)) + of("gates", (id) => this._nTor(id))) + (op.length ? `<div class="n-zw" data-k="op">${op.map((id) => this._nTuer(id)).join("")}</div>` : ""), "tore")
        + (of("cameras", (id) => id) ? this._nTeil(tr("Kameras"), `<div class="n-kg">${of("cameras", (id) => this._nKa(id))}</div>`, "kam") : "") + (win.length ? this._nTeil(tr("Fenster und Türen"), this._nGr(this._nZeile("window", tr("Fenster und Türen"), "", { at: this._nPop("windows"), go: true, warm: open > 0, re: open ? tr("{0} offen|Fenster", open) : tr("Alle zu") })), "win") : "")
        + (of("detectors", (id) => id) ? this._nTeil(tr("Melder"), this._nGr(of("detectors", (id) => this._nMelder(id))), "mel") : ""));
    }
    _nZustand() {
      const b = this._index.all.flatMap((r) => r.batteries).filter((id) => this._has(id)).sort((x, y) => Number(this._s(x).state) - Number(this._s(y).state)), low = b.filter((id) => Number(this._s(id).state) <= 15), row = (id) => this._nZeile("battery", this._name(id).replace(/\s*(Batterie|Battery level|Battery)$/i, ""), "", { k: id, at: this._nAt("info", id), re: this._val(id, 0) }), go = (ic, a, kind, n) => this._nZeile(ic, tr(a), "", { at: this._nPop(kind), go: true, re: n ? String(n) : tr("Keine|Geräte") });
      return this._sheet("zustand", BEREICH.zustand, this._nGr((this._config.hide_offline ? "" : go("unplug", "Nicht erreichbar", "offline", this._out.length)) + (this._config.hide_updates ? "" : go("update", "Updates", "updates", this._ups.length)), "", "oben") + (low.length ? this._nTeil(tr("Bald wechseln"), this._nGr(low.map(row).join(""), "wi"), "low") : "") + (b.length > low.length ? this._nTeil(tr("Batterien"), this._nGr(b.filter((id) => !low.includes(id)).map(row).join("")), "bat") : ""));
    }
    _nWert(ic, a, v, id) { return v == null || v === "" ? "" : this._nZeile(ic, tr(a), "", { k: a, re: v, ...(id && { at: this._nAt("info", id) }) }); }
    _nRumpf(f) { this._nurRumpf = true; try { return f(); } finally { this._nurRumpf = false; } }
    _nWetter() {
      const c = this._config, wid = this._wid(), s = wid && this._s(wid), wa = s?.attributes || {}, z = this._nZahlen().find(([k]) => k === "temp");
      return this._sheet("wetter", ["Wetter", "cloud"], (z ? this._nGross(`<span class="n-n">${esc(z[2])}</span>`, s ? this._hass.formatEntityState?.(s) || s.state : tr("Draußen"), wa.apparent_temperature != null ? tr("Gefühlt {0}", `${this._num(wa.apparent_temperature, 0)}°`) : "") : "") + (c.hide_forecast ? "" : `<div class="n-wx" data-k="wx">${this._nRumpf(() => this._viewForecast())}</div>`)
        + this._nTeil(tr("Gemessen"), this._nGr(this._nWert("drop", "Feuchte", c.outdoor_humidity ? this._val(c.outdoor_humidity, 0) : wa.humidity != null ? percent(this._num(wa.humidity, 0)) : "", c.outdoor_humidity) + this._nWert("air", "Wind", c.wind ? this._val(c.wind) : wa.wind_speed != null ? `${this._num(wa.wind_speed)} ${wa.wind_speed_unit || "km/h"}` : "", c.wind) + this._nWert("drop", "Regen heute", c.rain && this._val(c.rain), c.rain)), "m"));
    }
    _nSensoren(...keys) { const l = keys.flatMap((k) => list(this._config[k])).filter((id) => this._s(id)); return this._nTeil(tr("Sensoren"), this._nGr(l.map((id) => this._nZeile("pulse", this._name(id), "", { k: id, at: this._nAt("info", id), re: this._val(id) })).join("")), "sens"); }
    _nEnergie(kind) {
      const e = this._nStrom(), v = this._energy?.v || {}, k = (x) => (v[x] == null ? "" : this._kwh(v[x])), c = this._config, self = v.home > 0.05 && v.import != null ? percent(Math.round(Math.min(1, Math.max(0, 1 - v.import / v.home)) * 100)) : "";
      if (kind === "solar") return this._sheet("solar", ["Solar", "sun"], `<div class="n-himmel" data-k="sky">${this._nSkyBox("gross")}</div>` + this._nGr(this._nWert("sun", "Jetzt", this._power(e.solar)) + this._nWert("sun", "Heute bisher", k("solar")) + this._nWert("grid", "Wird gerade eingespeist", c.grid_export ? this._power(e.exp) : "") + this._nWert("grid", "Heute eingespeist", k("export")), "", "w") + this._nSensoren("solar", "grid_export"));
      if (kind === "speicher") return this._sheet("speicher", ["Speicher", "battery"], (this._has(c.battery_soc) ? this._nGross(`<span class="n-n">${this._val(c.battery_soc, 0)}</span>`, e.chg > 20 ? tr("Lädt mit {0}", this._power(e.chg)) : e.dis > 20 ? tr("Versorgt das Haus mit {0}", this._power(e.dis)) : tr("Ruht gerade"), "", Number(this._s(c.battery_soc).state), e.chg > 20) : "") + this._nTeil(tr("Heute"), this._nGr(this._nWert("down", "Geladen", k("charge")) + this._nWert("up", "Entnommen", k("discharge"))), "h") + this._nSensoren("battery_soc", "battery_charge", "battery_discharge"));
      return this._sheet("verbrauch", ["Verbrauch", "home"], this._nGr(this._nWert("home", "Jetzt", e.home != null && this._power(e.home)) + this._nWert("home", "Heute bisher", k("home")) + this._nWert("grid", "Gerade aus dem Netz", e.imp != null && this._power(e.imp)) + this._nWert("grid", "Heute aus dem Netz", k("import")) + this._nWert("check", "Selbst versorgt", self), "", "w") + this._nSensoren("grid_import", "grid_export"));
    }
    _nPersonen() { return this._sheet("personen", ["Personen", "person"], this._nGr(this._people().map((id) => this._nZeile(this._nAvatar(id), this._name(id), "", { k: id, at: this._nAt("info", id), re: this._nWo(id) })).join(""))); }
    _nAlles() {
      const all = this._nBereiche(), bar = this._nBar(all);
      return this._sheet("alles", ["Mehr", "list"], this._nGr(Object.keys(all).filter((k) => !bar.includes(k)).map((k) => this._nZeile(BEREICH[k][1], tr(BEREICH[k][0]), "", { k, at: this._nPop(`n-${k}`), go: true, re: all[k] })).join("") || this._nZeile("check", tr("Alles steht schon in der Leiste"), "")), this._nRb(this._nPop("n-leiste"), "pencil", tr("Leiste bearbeiten")));
    }
    // --- Kamera im Vollbild: Livevideo, wenn die Kamera es kann, sonst der Bildstrom
    _nKamEnd() { const g = this._kam; if (!g) return; this._kam = null; clearTimeout(g.wait); clearInterval(g.tick); g.el?.remove(); }
    async _nKamStart(id) {
      this._nKamEnd();
      const s = this._s(id), pic = this._ok(id) && s.attributes.entity_picture, g = (this._kam = { id, live: "", src: pic && this._ringUrl(this._ringMjpeg(pic)) });
      if (!pic || !(Number(s.attributes.supported_features) & 2)) return;
      g.live = "wait"; g.src = this._camUrl(id);
      const none = () => { if (this._kam !== g || g.live === "on") return; g.live = ""; g.el?.remove(); g.el = null; const p = this._s(id)?.attributes.entity_picture; g.src = p && this._ringUrl(this._ringMjpeg(p)); this._schedule(); };
      if (!(await this._videoReady(id))) return none();
      if (this._kam !== g) return;
      const el = Object.assign(document.createElement("ha-camera-stream"), { hass: this._hass, stateObj: this._s(id), muted: true, controls: true });
      el.addEventListener("load", (e) => {
        const from = e.composedPath().find((x) => /^HA-(WEB-RTC|HLS)-PLAYER$/.test(x.nodeName || "")); if (this._kam !== g || !from) return;
        const v = from.shadowRoot?.querySelector("video"), size = () => { if (this._kam === g && v.videoWidth) { g.ratio = v.videoWidth / v.videoHeight; this._schedule(); } }; if (v) { size(); v.addEventListener("resize", size); }
        clearTimeout(g.wait); g.live = "on"; this._schedule();
      });
      g.el = el; g.wait = setTimeout(none, 15000); this._schedule();
    }
    _nKamBad() {
      const g = this._kam; if (!g) return; const p = this._s(g.id)?.attributes.entity_picture;
      if (g.tick || !p) { clearInterval(g.tick); g.src = null; return this._schedule(); }
      const next = () => { g.src = this._ringUrl(`${p}${p.includes("?") ? "&" : "?"}n=${Date.now()}`); this._schedule(); }; g.tick = setInterval(next, 2000); next();
    }
    _nKamPut() { const g = this._kam, box = g?.el && this._dlg.querySelector(".lv"); if (!box) return; g.el.stateObj = this._s(g.id); g.el.hass = this._hass; if (g.el.parentNode !== box) box.replaceChildren(g.el); }
    _nGrossbild(g, marke, img) { return `<div class="n-gro ${g.live}" data-k="gro" style="--ar:${(g.ratio || 16 / 9).toFixed(4)}">${g.live ? '<div class="lv" data-k="lv" data-keep></div>' : ""}${g.live === "on" ? "" : g.src ? `<img ${img} data-k="still" src="${esc(g.src)}" alt="">` : `<span class="leer">${icon("camera")}${tr("Kein Bild")}</span>`}<span class="n-live" data-k="lt">${esc(marke)}</span></div>`; }
    _nKamera(id) {
      if (!this._s(id)) return this._sheet("kamera", ["Kamera", "camera"], "");
      if (this._kam?.id !== id) this._nKamStart(id);
      const g = this._kam, bell = list(this._bells).some((b) => this._ringCam(b) === id), op = bell ? this._openers() : [];
      return this._sheet(`kamera-${id}`, [this._name(id), "camera"], `<div class="n-kv" data-k="kv">${this._nGrossbild(g, tr(g.live === "wait" ? "Livebild wird geladen …" : g.live === "on" ? "Live" : g.tick ? "Einzelbilder" : "Live"), "data-kam0")}${op.length ? `<div class="n-zw">${op.map((x) => this._nTuer(x)).join("")}</div>` : ""}${this._nAlleKams().length > 1 ? `<div class="n-zw" data-k="alle">${this._nBt(this._nPop("n-kameras"), "camera", tr("Alle Kameras"))}</div>` : ""}</div>`, this._nRb(this._nAt("info", id), "list", tr("Details und Verlauf")));
    }
    // --- Es klingelt: nur die Haustür und was dazu gehört
    _nRingLicht() {
      const own = this._config.doorbell_light, g = this._ring, e = g && this._hass.entities[g.id], area = e?.area_id || this._hass.devices[e?.device_id]?.area_id;
      return own ? (this._s(own) ? [own] : []) : (this._index.rooms.get(area)?.lights || []).slice(0, 1);
    }
    _nKlingel() {
      const g = this._ring, d = this._hass.devices[this._hass.entities[g.id]?.device_id], name = d?.name_by_user || d?.name || this._name(g.id), laut = this._sound === "bell";
      const light = this._nRingLicht().map((id) => { const on = this._on(id); return this._nBt(this._nAt("toggle", id), "bulb", tr(on ? "{0} aus" : "{0} an|Licht", this._name(id)), on ? "an" : "", !this._ok(id), `l-${id}`); }).join("");
      return `<div class="sheet" data-k="kl"><div class="n-kh"><h2>${tr("Es klingelt")}</h2><p>${g.test ? tr("Nur ein Test") : esc(this._time(g.at))}</p></div>${this._nRb(this._nAt("ringclose"), "close", tr("Schließen"), "n-zuk")}<div class="n-kv" data-k="kv">${this._nGrossbild(g, name, "data-ring").replace("n-gro ", `n-gro ${laut ? "laeutet" : ""} `)}${this._openers().length ? `<div class="n-zw" data-k="op">${this._openers().map((id) => this._nTuer(id, true)).join("")}</div>` : ""}<div class="n-zw" data-k="rest">${this._nBt(this._nAt("n-ton"), "mute", tr(laut ? "Ton aus" : "Ton ist aus"), "", !laut, "ton")}${light}</div></div></div>`;
    }
    // --- Töne: echte Aufnahmen statt erzeugter Klänge
    _tonArt(slot) {
      const own = this._config[`sound_${slot}`] || "off"; if (!this._neu()) return own;
      if (slot === "bell") { const t = this._ui("ton"); return t === "aus" ? "off" : REC[t] ? t : own === "own" || own === "off" ? own : "vibraphon"; }
      const t = this._ui(`t:${slot}`); return (t ?? own !== "off") ? { done: "fertig", notice: "tresen", warn: "melder" }[slot] : "off";
    }
    _nKlLaut() { return Math.min(100, Math.max(5, Number(this._ui("kl") ?? this._config.sound_bell_volume ?? 70) || 70)); }
    async _nAufnahme(ctx, n) {
      if (KLINGT.has(n)) return KLINGT.get(n);
      const b = await ctx.decodeAudioData(Uint8Array.from(atob(AUFNAHME[n]), (z) => z.charCodeAt(0)).buffer), d = b.getChannelData(0), sr = b.sampleRate;
      let p = 0; for (const v of d) p = Math.max(p, Math.abs(v)); let i = 0; while (i < d.length && Math.abs(d[i]) < p * 0.06) i++;
      // Alle gleich laut, gemessen ab 500 Hertz: So geben kleine Lautsprecher sie wieder.
      const k = Math.exp((-2 * Math.PI * 500) / sr), w = Math.floor(sr * 0.3), q = new Float32Array(d.length); let y = 0, z = 0, e = 0, m = 0;
      for (let j = 0; j < d.length; j++) { y = k * (y + d[j] - z); z = d[j]; q[j] = y * y; e += q[j] - (j >= w ? q[j - w] : 0); m = Math.max(m, e); }
      const out = { b, ab: Math.max(0, i / sr - 0.008), v: Math.min(8, 0.2 / Math.sqrt(m / w)) }; KLINGT.set(n, out); return out;
    }
    async _nSpiel(n, slot, dauer) {
      try {
        const ctx = (SOUND.ctx ??= new (window.AudioContext || window.webkitAudioContext)());
        if (ctx.state !== "running") await Promise.race([ctx.resume(), new Promise((ok) => setTimeout(ok, 800))]);
        const s = await this._nAufnahme(ctx, n); if (ctx.state !== "running" || this._sound !== slot) return;
        SOUND.gain?.disconnect();
        const [, , abstand, schlag = [0], mal = 1] = REC[n], e = ctx.createGain(), k = ctx.createDynamicsCompressor(), out = (SOUND.gain = ctx.createGain()), t0 = ctx.currentTime + 0.04, l = s.b.duration - s.ab, v = s.v * mal;
        k.threshold.value = -12; k.ratio.value = 12; k.knee.value = 6; k.attack.value = 0.002; k.release.value = 0.15; out.gain.value = (slot === "bell" || slot === "probe" ? this._nKlLaut() / 100 : this._soundLevel(slot)) ** 1.5; e.connect(k).connect(out).connect(ctx.destination);
        for (let i = 0; i === 0 || (abstand && dauer && i * abstand < dauer - 1.4); i++) for (const o of schlag) {
          const q = ctx.createBufferSource(), g = ctx.createGain(), t = t0 + i * abstand + o; q.buffer = s.b; g.gain.setValueAtTime(v, t); g.gain.setValueAtTime(v, t + l - Math.min(0.8, l * 0.25)); g.gain.linearRampToValueAtTime(0, t + l); q.connect(g).connect(e); q.start(t, s.ab);
        }
        if (dauer) { e.gain.setValueAtTime(1, t0 + dauer - 1); e.gain.linearRampToValueAtTime(0, t0 + dauer); }
      } catch { /* kein Ton möglich */ }
    }
    _nProbe(n) {
      const stop = this._probe0 === n; this._hush(); this._probe0 = null; clearTimeout(this._probeT);
      if (!stop) { const d = REC[n][2] ? Math.min(REC[n][2], Number(this._ui("mal")) || 10) : 4; this._sound = "probe"; this._probe0 = n; this._nSpiel(n, "probe", REC[n][2] ? d : 0); this._probeT = setTimeout(() => { if (this._probe0 === n) { this._probe0 = null; if (this._sound === "probe") this._hush(); this._schedule(); } }, d * 1000 + 200); }
      this._render();
    }
    _nToene() {
      const now = this._nZeig("ton"), kind = REC[now] || now === "aus" ? now : (this._config.sound_bell || "off") === "off" ? "aus" : this._config.sound_bell === "own" ? "" : "vibraphon", play = (n) => this._nRb(this._nAt("n-probe", n), this._probe0 === n ? "stop" : "play", `${tr(REC[n][0])}: ${tr(this._probe0 === n ? "anhalten" : "anhören")}`, this._probe0 === n ? "run" : "");
      const row = (n) => `<div class="n-tr" data-k="${n}"><button class="auf" ${this._nAt("n-set", "ton", n)} aria-pressed="${kind === n}"><span class="n-tw"></span><span class="n-x"><span class="n-v">${tr(REC[n]?.[0] || "Kein Ton")}</span>${REC[n] ? `<span class="n-k">${tr(REC[n][1])}</span>` : ""}</span></button>${REC[n] ? play(n) : ""}</div>`;
      const other = (slot, n) => { const on = (this._nZeig(`t:${slot}`) ?? (this._config[`sound_${slot}`] || "off") !== "off") !== false; return `<div class="n-tr" data-k="${slot}"><button class="auf" ${this._nAt("n-flip", `t:${slot}`, on ? "0" : "1")} role="switch" aria-checked="${on}"><span class="n-x"><span class="n-v">${tr(REC[n][0])}${this._nAbw(`t:${slot}`)}</span><span class="n-k">${tr(REC[n][1])}</span></span><span class="n-schalter"></span></button>${play(n)}</div>`; }, v = this._nFuer() === "alle" ? this._nAlle("kl") ?? this._config.sound_bell_volume ?? 70 : this._nKlLaut();
      return this._sheet("toene", ["Töne", "sound"], `${this._nWofuer()}${this._bellOn() ? "" : `<div class="n-gr" data-k="hin"><p class="n-p" style="padding:10px 0">${tr("Auf diesem Gerät bleibt es still. Töne und das Klingelfenster kommen nur auf Dashboard-Geräten, also zum Beispiel auf dem Tablet an der Wand.")}</p><button class="n-ok" style="margin:0 0 12px" ${this._nAt("bell")}>${tr("Dieses Gerät dazu machen")}</button></div>`}
        ${this._nTeil(tr("Melodien"), this._nGr(["vibraphon", "spieluhr", "kalimba", "kalimba2", "gitarre"].map(row).join("")), "mel", this._nAbw("ton"))}${this._nTeil(tr("Klassisch"), this._nGr(["klassisch", "dreiklang", "aus"].map(row).join("")), "kla")}
        ${this._nTeil(tr("So lange klingelt es"), this._nGr(this._nSeg("mal", [5, 10, 20].map((x) => [x, tr("{0} Sek.", x)]), this._nZeig("mal"))) + `<p class="n-p">${tr("Danach geht der Ton von selbst aus. Er hört sofort auf, wenn du die Tür öffnest, „Ton aus“ tippst oder das Fenster schließt.")}</p>`, "mal", this._nAbw("mal"))}
        ${this._nTeil(tr("Lautstärke der Klingel"), `<div class="n-gr pad"><label class="n-vr" style="--v:${v}%">${icon("sound")}<input type="range" min="5" max="100" step="5" data-s="kl" value="${v}" aria-label="${tr("Lautstärke der Klingel")}"><b>${percent(v)}</b></label></div>`, "kl", this._nAbw("kl"))}
        ${this._nTeil(tr("Andere Töne"), this._nGr(other("done", "fertig") + other("notice", "tresen") + other("warn", "melder")), "and")}`);
    }
    // --- Anpassen
    _nAbw(k) { return k in this._own ? `<span class="n-abw">${tr(this._nFuer() === "alle" ? "Hier anders" : "Nur hier")}</span>` : ""; }
    _nWofuer() {
      const f = this._nFuer(), n = Object.keys(this._own).length;
      return `<div class="n-gr" data-k="fuer">${this._mayEdit() ? `<div class="n-seg">${[["alle", "Alle Geräte"], ["hier", "Nur dieses"]].map(([x, t]) => `<button ${this._nAt("n-fuer", x)} aria-pressed="${f === x}">${tr(t)}</button>`).join("")}</div>` : ""}<p class="n-p" style="padding:${this._mayEdit() ? 0 : "10px"} 0 10px">${tr(f === "alle" ? "Gilt im ganzen Haus. Ändern können das nur Administratoren." : "Gilt nur auf diesem Gerät. Alles andere kommt von „Alle Geräte“.")}</p>${n ? this._nZeile("", n === 1 ? tr("1 Einstellung ist hier anders") : tr("{0} Einstellungen sind hier anders", n), "", { x: `<button class="n-ok" style="margin:0" ${this._nAt("n-gleich")}>${tr("Angleichen")}</button>`, k: "n" }) : ""}</div>`;
    }
    _nFlip(k, name) { const on = this._nZeig(k) !== false; return `<button class="n-tr" data-k="${esc(k)}" ${this._nAt("n-flip", k, on ? "0" : "1")} role="switch" aria-checked="${on}"><span class="n-x"><span class="n-v" style="white-space:normal;font-weight:400">${esc(name)}${this._nAbw(k)}</span></span><span class="n-schalter"></span></button>`; }
    _nViewLeiste() {
      const all = this._nBereiche(), bar = this._nBar(all, this._nZeig("bar")), rest = Object.keys(all).filter((k) => !bar.includes(k)), b = (k, x, ic, l, off) => this._nRb(this._nAt("n-bar", k, x), ic, `${tr(BEREICH[k][0])}: ${tr(l)}`, "", off), row = (k, x) => this._nZeile(BEREICH[k][1], tr(BEREICH[k][0]), "", { k, x });
      return this._sheet("leiste", ["Leiste bearbeiten", "list"], `${this._nWofuer()}${this._nTeil(tr("In der Leiste"), this._nGr(bar.map((k, i) => row(k, b(k, "up", "up", "weiter nach vorn", !i) + b(k, "down", "down", "weiter nach hinten", i === bar.length - 1) + b(k, "weg", "minus", "aus der Leiste nehmen", bar.length < 2))).join("")), "in", this._nAbw("bar"))}${rest.length ? this._nTeil(tr("Unter „Mehr“"), this._nGr(rest.map((k) => row(k, b(k, "rein", "plus", "in die Leiste", bar.length > 3))).join("")), "mehr") : ""}<p class="n-p">${tr(bar.length > 3 ? "Die Leiste ist voll. Nimm erst etwas heraus." : "In die Leiste passen bis zu vier Bereiche.")}</p>`);
    }
    _nBarDo(k, x) { const l = this._nBar(this._nBereiche(), this._nZeig("bar")), i = l.indexOf(k); if (x === "rein") { if (l.length < 4) l.push(k); } else if (x === "weg") l.splice(i, 1); else { const j = i + (x === "up" ? -1 : 1); [l[i], l[j]] = [l[j], l[i]]; } this._nSetz("bar", l); }
    // --- Fenster öffnen, blättern, schließen
    _nView({ kind, room: x }) {
      switch (kind) {
        case "n-lights": case "lights": return x ? null : this._nBaum("lights");
        case "n-covers": case "covers": return x ? null : this._nBaum("covers");
        case "n-scenes": case "scenes": return this._nJeRaum("scenes", BEREICH.scenes, (id, r) => this._nSzene(id, r), "n-szn");
        case "n-switches": case "switches": return this._nJeRaum("switches", BEREICH.switches, (id, r) => this._nSchalter(id, r), "n-gr");
        case "n-climate": case "climate": return x ? null : this._nKlima();
        case "n-media": case "media": return this._nMedien();
        case "n-geraete": return this._nViewGeraete();
        case "n-sich": case "gates": case "locks": case "alarms": case "cameras": return this._nSicherheit();
        case "n-pflanzen": return this._nPflanzen();
        case "n-zustand": return this._nZustand();
        case "windows": return this._nFenster();
        case "n-wetter": case "forecast": return this._nWetter();
        case "n-solar": return this._nEnergie("solar"); case "n-speicher": return this._nEnergie("speicher"); case "n-verbrauch": return this._nEnergie("verbrauch");
        case "n-personen": return this._nPersonen(); case "n-alles": return this._nAlles(); case "n-anpassen": return this._nAnpassen(); case "n-leiste": return this._nViewLeiste(); case "n-toene": return this._nToene();
        case "n-licht": return this._nViewRaumteil("lights", x); case "n-rollo": return this._nViewRaumteil("covers", x); case "n-werte": return this._nWertewahl(); case "n-listen": return this._nListenwahl(); case "n-bild": return this._nViewBild(x); case "n-pflanze": return this._nViewPflanze(x); case "n-akku": return this._nAkkus(); case "n-hinweise": return this._nHinweise();
        case "n-roll": return this._nViewRoll(x); case "n-robot": return this._s(x) ? this._nViewRobot(x) : null; case "n-mach": return this._nViewMach(x); case "n-spielt": return this._nSpielt(x); case "n-kamera": return this._nKamera(x); case "n-kameras": return this._nViewKameras();
        case "car": return this._nViewAuto(x); case "lamp": return this._nLampe(x);
        default: return null;
      }
    }
    _nAuf(kind, x = "") { this._popup = { kind, room: x, back: this._popup ? { ...this._popup, top: this._dlg.scrollTop } : null }; if (kind !== "n-toene") this._probe0 = null; this._dlg.replaceChildren(); this._render(); this._dlg.scrollTop = 0; }
    _nRaumWeg(still) {
      if (!this._room || this._config.view !== "house") return; this._room = null;
      if (this._pushed && !still) { this._pushed = false; history.back(); } else { this._pushed = false; try { history.replaceState(null, "", location.pathname + location.search); } catch { /* Vorschau */ } }
    }
    _nNach() {
      this.shadowRoot.querySelectorAll(".n-ls").forEach((e) => { const w = e.clientWidth, h = e.clientHeight, g = Math.max(h, (Number(e.dataset.dim) * w) / 100) - 13, eng = [...e.firstElementChild.querySelectorAll("em,b")].some((c) => g > c.offsetLeft - 8 && g < c.offsetLeft + c.offsetWidth + 5); e.classList.toggle("eng", g > 8 && eng); });
      if (Date.now() - (this._slideAt || 0) > 1500) for (const el of this.shadowRoot.querySelectorAll('input[data-s="vol"],input[data-s="cov"],input[data-s="kl"]')) el.value = el.getAttribute("value");
      this._nSky(); this._nKamPut();
      // Wird das Fenster breiter oder schmaler, passt sich die Zahl der Termine und Spalten an.
      this._breite ??= new ResizeObserver(() => { const w = Math.round(this._root.clientWidth / 30); if (w && w !== this._breiteW) { this._breiteW = w; if (this._neu()) this._schedule(); } });
      if (!this._breiteAn) { this._breiteAn = true; this._breite.observe(this._root); }
    }
    // Häkchen, dann gleitet die Zeile hinaus und die Lücke schließt sich.
    async _nHinaus(b, fn) {
      const row = b.closest(".n-nz,.n-tr"); if (this._geht) return;
      if (!row || matchMedia("(prefers-reduced-motion:reduce)").matches) return fn();
      this._geht = true; b.classList.add("ok"); b.innerHTML = icon("check"); const wait = (ms) => new Promise((f) => setTimeout(f, ms));
      await wait(380); const side = !!row.closest("dialog") || this._root.clientWidth < 700, a = row.animate(side ? [{ transform: "none" }, { transform: "translateX(-12px)", offset: 0.22 }, { transform: "translateX(105%)", opacity: 0 }] : [{ transform: "none", opacity: 1 }, { transform: "translateY(-14px) scale(.95)", opacity: 0 }], { duration: side ? 460 : 300, easing: "cubic-bezier(.55,0,.3,1)", fill: "both" });
      await wait(side ? 460 : 300); const h = row.offsetHeight, z = side && row.animate([{ height: `${h}px`, minHeight: 0, overflow: "hidden" }, { height: 0, minHeight: 0, paddingBlock: 0, overflow: "hidden" }], { duration: 240, easing: "ease", fill: "both" });
      if (z) await wait(240); this._geht = false; fn(); a.cancel(); z?.cancel?.();
    }
    _nRueck(f) { this._unr = f; clearTimeout(this._unT); this._unT = setTimeout(() => { this._unr = null; this._schedule(); }, 6000); }
    _nOk(id) {
      const k = `ok:${id}`, was = this._snaps[k]; this._snaps[k] = { t: Date.now(), l: {} }; this._saveSnaps();
      this._nRueck(() => { this._snaps[k] = { t: 0, l: {} }; this._saveSnaps0(k); }); this._schedule(); return was;
    }
    // Zurücknehmen: Der gemeinsame Stand behält sonst den neueren Zeitpunkt.
    async _saveSnaps0(k) {
      try { localStorage.setItem("raum-dashboard:lichter", JSON.stringify(this._snaps)); } catch { /* Speicher gesperrt */ }
      try { await this._ws({ type: "frontend/set_user_data", key: "raum-dashboard", value: { ...this._snaps, [k]: { t: 0, l: {} } } }); } catch { /* bleibt auf diesem Gerät */ }
    }
    _nClick(a, v, x, b) {
      switch (a) {
        case "n-cov": this._nFahr(b.dataset.kind, v, x); return true;
        case "n-pos": this._dim(v, Number(x)); return true;
        case "n-auf": { const s = (this._auf ??= new Set()); if (!s.delete(v)) s.add(v); this._render(); return true; }
        case "n-art": this._art = v; this._render(); return true;
        case "n-zk": this._back(); return true;
        case "n-ok": this._nHinaus(b, () => this._nOk(v)); return true;
        case "n-tim": this._nHinaus(b, () => { const t = TIMER_AB.get(v); TIMER_AB.delete(v); this._nRueck(() => TIMER_AB.set(v, t)); this._schedule(); }); return true;
        case "n-seen": this._nHinaus(b, () => { const old = [...(this._seen[v] || [])]; this._tipOk(v); this._nRueck(() => this._mark(v, old)); this._schedule(); }); return true;
        case "n-giess": this._nHinaus(b, () => { this._call("button", "press", { entity_id: v }); }); return true;
        case "n-un": { const f = this._unr; this._unr = null; clearTimeout(this._unT); f?.(); this._render(); return true; }
        case "n-mehr": this._mehr = true; this._render(); return true;
        case "n-ton": this._hush("bell"); this._render(); return true;
        case "n-probe": this._nProbe(v); return true;
        case "n-set": this._nSetz(v, x === "-" ? "" : v === "mal" ? Number(x) : x); return true;
        case "n-flip": this._nSetz(v, x === "1"); return true;
        case "n-fuer": this._fuer = v; this._render(); return true;
        case "n-gleich": { const d = this._own.design; this._own = d ? { design: d } : {}; this._nOwnSave(); this._render(); return true; }
        case "n-bar": this._nBarDo(v, x); return true;
        case "n-ordnen": this._armed = null; this._popup = null; if (this._dlg.open) this._dlg.close(); this._edit = true; this._render(); this._loadLayout(); window.scrollTo?.(0, 0); return true;
        case "n-grp": this._call("media_player", list(this._s(v).attributes.group_members).includes(x) ? "unjoin" : "join", list(this._s(v).attributes.group_members).includes(x) ? { entity_id: x } : { entity_id: v, group_members: [x] }); return true;
        case "popup": if (v === "n-kamera" && this._popup?.kind === v) { this._popup.room = x; this._render(); } else this._nAuf(v, x); return true;
        case "startopen": this._nAuf("start"); return true;
        case "door": return false;
        case "close": this._nZu(); return true;
        default: return this._nNeuKlick(a, v, x);
      }
    }
    // ================================================================ Stil „Sanft“
    _neu() { return this._config?.style === "ruhig"; }
    async _nGrund() {
      const c = this._config, art = GRUND.some(([k]) => k === c.background_calm) ? c.background_calm : "schein", mood = STIMMUNG[c.background_mood] ? c.background_mood : "nacht", st = STIMMUNG[mood].slice(1), key = `ruhig|${art}|${mood}`;
      if (key === this._bgKey || !this.isConnected) return;
      this._bgKey = key; this._bgStop?.(); this._bgStop = null;
      this._bg.hidden = false; this._bg.classList.remove("xmas", "strong"); this._bg.classList.add("leise"); this._bg.replaceChildren();
      const view = document.createElement("div"); view.className = "view";
      view.style.background = `radial-gradient(90% 70% at 12% -5%,${st[0]},transparent 65%),radial-gradient(80% 70% at 95% 15%,${st[1]},transparent 62%),${st[2]}`;
      this._bg.append(view);
      if (art !== "still") this._bgStop = this._shader(view, SHADER[art], st.map((x) => [1, 3, 5].map((i) => parseInt(x.slice(i, i + 2), 16))), 1, 1, 0);
    }
    // --- Farben und Lichtregler: Pille, gefüllt in der Farbe der Lampe
    _nPastell(t) {
      if (!t) return "240,207,138";
      const [h, s = 0] = t.slice(1).split(",").map(Number), mix = (a, b, p) => a.map((x, i) => Math.round(x + (b[i] - x) * p));
      if (t[0] === "k") return mix([242, 198, 127], [230, 238, 247], Math.min(1, Math.max(0, (h - 2200) / 4300))).join();
      const S = 0.4 + (s / 100) * 0.5, L = 0.84 - (s / 100) * 0.13, a = S * Math.min(L, 1 - L), f = (n) => { const k = (n + h / 30) % 12; return Math.round(255 * (L - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); };
      return [f(0), f(8), f(4)].join();
    }
    _nHell(id) { return this._nPastell(this._tintNow(id)); }
    _nFarben(ids) {
      const on = ids.filter((id) => this._ok(id) && this._on(id)).sort((a, b) => this._nPct(b) - this._nPct(a)), a = on.length ? this._nHell(on[0]) : "240,207,138";
      return [a, on.map((id) => this._nHell(id)).find((x) => x !== a) || a];
    }
    _nMitte(ids) { const on = ids.filter((id) => this._on(id)); return on.length ? Math.max(1, Math.round(on.reduce((s, id) => s + this._nPct(id), 0) / on.length)) : 0; }
    // Mehrere Lampen: Die Füllung zeigt alle Farben, die gerade leuchten.
    _nGruppe(r, name, knopf = true) {
      const ids = r.lights.filter((id) => this._ok(id)), on = ids.filter((id) => this._on(id)), v = this._nMitte(ids), f = [...new Set(on.map((id) => this._nHell(id)))], dim = ids.some((id) => this._nDimmt(id));
      const more = !knopf || this._edit ? "" : `<button class="fb" ${this._nPop("n-licht", r.id)} aria-label="${esc(r.name)}: ${tr("Lampen einzeln")}">${f.length > 1 ? `<span class="s-punkte">${f.slice(0, 3).map((x) => `<i style="background:rgb(${x})"></i>`).join("")}</span>` : icon("zu")}</button>`;
      const at = `${this._nAt(on.length ? "lightsoff" : "lightson", r.id)}`, n = on.length ? tr("{0} an", on.length) : "";
      if (!dim) return `<div class="n-lr" data-k="alle"><button class="n-al ${on.length ? "on" : ""}" style="--c1:${f[0] || "240,207,138"};--c2:${f[1] || f[0] || "240,207,138"}" ${at}>${icon("bulb")}<span class="n-x">${esc(name)}</span><span class="z">${n || tr("Aus")}</span></button>${more}</div>`;
      const txt = v ? percent(v) : tr("Aus"), c = `${icon("bulb")}<em>${esc(name)}${n ? ` <small>${n}</small>` : ""}</em><b>${txt}</b>`;
      return `<div class="n-lr" data-k="alle"><button class="n-ls ${v ? "" : "aus"}" ${at} data-g="${esc(r.id)}" data-e="${esc(ids[0])}" data-dim="${v}" style="--v:${v}%;--q:${v / 100};--f:${f[0] || "240,207,138"}${f.length > 1 ? `;--m:linear-gradient(90deg,${f.map((x) => `rgb(${x})`).join()})` : ""}" aria-label="${esc(r.name)}, ${esc(name)}: ${txt}"><span>${c}</span><i aria-hidden="true">${c}</i></button>${more}</div>`;
    }
    _nRaumLicht(r, name = tr("Licht")) { const l = r.lights.filter((id) => this._ok(id)); return !l.length ? this._nLicht(r.lights[0], r) : l.length === 1 ? this._nLicht(l[0], r, { name, fb: true, ic: "bulb" }) : this._nGruppe(r, name); }
    // Alle Lampen eines Raums dimmen und dabei das Verhältnis untereinander behalten.
    _nDimAlle(key, v, start) {
      const ids = (this._index.rooms.get(key)?.lights || []).filter((id) => this._ok(id)), on = ids.filter((id) => this._on(id));
      if (!v) return this._lightsOff(key, [this._index.rooms.get(key)]);
      for (const id of on.length ? on : ids) if (this._nDimmt(id)) this._dim(id, on.length && start ? Math.min(100, Math.max(1, Math.round((this._nPct(id) * v) / start))) : v); else if (!on.length) this._call("light", "turn_on", { entity_id: id });
    }
    _nAusk(key, ids) {
      const on = ids.some((id) => this._on(id)), haus = key === "*", heiss = haus && this._armed === "*" && !on;
      return !ids.length || this._edit ? "" : `<button class="s-ausk ${on ? "an" : ""} ${heiss ? "heiss" : ""}" data-k="ausk" ${this._nAt(on ? "lightsoff" : "lightson", key)}>${icon("power")}<span>${tr(heiss ? "Nochmal tippen" : on ? (haus ? "Alle Lichter aus" : "Licht aus") : haus ? "Lichter wieder an" : "Licht wieder an")}</span></button>`;
    }
    // --- Rollläden als Fenster mit Landschaft
    _nFen(id, g) { return sFen(id, g, this._nPos(id), /doppel|double|dubbel/i.test(this._name(id)), S_PANZER[this._config.shutter_look] ? this._config.shutter_look : "hell"); }
    _nRollZeile(id, name) { return `<div class="s-roll" data-k="${esc(id)}"><button class="s-fbt" ${this._nPop("n-roll", id)} aria-label="${esc(this._name(id))}">${this._nFen(id)}</button><span>${name ? `<b>${esc(name)}</b>` : ""}<span class="${this._armed === id ? "off" : ""}">${esc(this._armed === id ? tr("Nochmal tippen") : this._nRollText([id]))}</span></span><div class="s-pf">${this._nPfeile("covers", id, this._name(id))}</div></div>`; }
    _nRollGross(id, r, eins) {
      const n = this._name(id, r).replace(/^Roll?l?laden\s+(?=\S)/i, ""), halb = this._can(id, 4) && !this._asks(id) && !this._config.hide_cover_position, p = Math.round(this._nPos(id));
      return `<article class="s-karte s-fk ${eins ? "eins" : ""}" data-k="${esc(id)}"><button class="s-fbt" ${this._nPop("n-roll", id)} aria-label="${esc(n)}">${this._nFen(id, 1)}</button><div class="z"><div><b>${esc(eins ? tr("Rollladen") : n)}</b><small class="${this._armed === id ? "off" : ""}">${esc(this._armed === id ? tr("Nochmal tippen") : this._nRollText([id]))}</small></div><div class="s-pf">${this._nPfeile("covers", id, n)}</div>${eins && halb ? `<button class="s-pille halb" ${this._nAt("n-pos", id, 50)} ${p === 50 || !this._ok(id) ? "disabled" : ""}>${tr("Halb")}</button>` : ""}</div></article>`;
    }
    // --- Fenster und Türen gezeichnet
    _nFArt(id) { return /terrass|balkon|patio|balcon/i.test(this._name(id)) ? "terrasse" : this._s(id).attributes.device_class === "window" ? "fenster" : "tuer"; }
    _nFPaar(ids) { if (ids.length !== 2 || !ids.every((id) => this._nFArt(id) === "fenster")) return null; const l = ids.find((id) => /links|left|gauche/i.test(this._name(id))), r = ids.find((id) => /rechts|right|droit/i.test(this._name(id))); return l && r && l !== r ? [l, r] : null; }
    _nFBild(ids) { const p = this._nFPaar(ids); return `<div class="s-paar">${p ? sDoppel(this._on(p[0]), this._on(p[1])) : ids.slice(0, 2).map((id) => sBild(this._nFArt(id), this._on(id))).join("")}</div>`; }
    _nFZeile(id, r, raum) { const on = this._on(id); return `<button class="n-tr" data-k="${esc(id)}" ${this._nAt("info", id)}><span class="s-fb0">${sBild(this._nFArt(id), on)}</span><span class="n-x"><span class="n-v">${esc(this._name(id, r))}</span>${raum ? `<span class="n-k">${esc(r.name)}</span>` : ""}</span><span class="re ${on ? "off" : ""}">${tr(!this._ok(id) ? "Nicht erreichbar" : on ? "Offen" : "Zu")}</span></button>`; }
    // --- Startseite: Bereiche in zwei Spalten
    _nWann(k) { return this._config[`when_${k}`] || "always"; }
    // Ein Thema bleibt noch eine Minute stehen, nachdem es ruhig geworden ist. Sonst springt die Seite.
    _nWichtigK(k) {
      if (this._nWann(k) !== "key") return true;
      const now = Date.now();
      if (this._nStoff(k)) { this._wach.set(k, now); return true; }
      const rest = 60000 - (now - (this._wach.get(k) || 0));
      if (rest > 0) { clearTimeout(this._wachT); this._wachT = setTimeout(() => this._schedule(), rest + 100); return true; }
      return false;
    }
    // Ist bei einem Thema gerade etwas los? Fehlt ein Gerät, gilt das auch, damit es nicht still verschwindet.
    _nStoff(k) {
      const all = this._index.all, flat = (x) => all.flatMap((r) => r[x]), weg = (l) => l.some((id) => !this._ok(id));
      switch (k) {
        case "tun": return this._nAufgaben().length > 0;
        case "licht": return flat("lights").some((id) => this._on(id));
        case "rollo": { const l = flat("covers"); return weg(l) || new Set(l.map((id) => Math.round(this._nPos(id)))).size > 1 || l.some((id) => this._nFaehrt(id)); }
        case "klima": return flat("climate").some((id) => !this._ok(id) || ["heating", "cooling"].includes(this._s(id).attributes.hvac_action) || (!this._s(id).attributes.hvac_action && this._s(id).state !== "off")) || all.some((r) => r.air.some((id) => this._s(id).attributes.device_class === "carbon_dioxide" && Number(this._s(id).state) > 1000));
        case "schalter": return flat("switches").some((id) => !PRESS.has(domain(id)) && this._on(id));
        case "fenster": return weg(flat("windows")) || flat("windows").some((id) => this._on(id));
        case "sicher": return this._nSicherText()[1];
        case "hinweis": return this._out.length + this._ups.length + this._hist.length > 0;
        case "pflanzen": return this._plants.some((p) => ["thirsty", "check"].includes(this._s(p.state)?.state));
        case "akku": { const l = this._lowest(flat("batteries")); return l != null && l <= 15; }
        case "kam": return this._nAlleKams().some((id) => !this._ok(id));
        case "ter": { const t = new Date(); t.setHours(48, 0, 0, 0); const v = this._events; return !!v?.bad || !!v?.items?.some((e) => e.a < t); }
        case "mus": return flat("media").some((id) => this._plays(id) || (this._nTv(id) && this._nLebt(id)));
        case "listen": return this._nListen().some((id) => { const l = this._lists.get(id); return l?.bad || l?.items?.some((i) => i.status !== "completed"); });
        case "fahr": return [...this._cars.values()].some((c) => { const [, p] = this._nAutoWert(c); return this._carCharges(c) || this._carLocked(c) === false || (p != null && p <= 15); }) || flat("robots").some((id) => this._robotRuns(id) || !this._ok(id) || this._s(id).state === "error" || (this._nAkku(id) ?? 100) <= 15);
        case "haushalt": return [...this._machines.keys()].some((id) => this._nMach(id) !== "idle");
        default: return true;
      }
    }
    _nListen() { const hide = new Set(list(this._config.hide)); return [...new Set(list(this._config.lists))].filter((id) => this._s(id) && !hide.has(id)); }
    _nSicherText() {
      const flat = (k) => this._index.all.flatMap((r) => r[k]), gate = flat("gates").find((id) => this._isOpen(id)), free = flat("locks").find((id) => this._ok(id) && !["locked", "locking", "unknown"].includes(this._s(id).state)), weg = [...flat("locks"), ...flat("gates"), ...flat("alarms")].some((id) => !this._ok(id)), al = flat("alarms")[0];
      return gate ? [tr("{0} offen", this._name(gate)), true] : free ? [tr("{0} offen", this._name(free)), true] : weg ? [tr("Nicht erreichbar"), true] : al ? [tr((ALARM[this._s(al).state] || ["Unbekannt"])[0]), this._s(al).state === "triggered"] : [tr("Alles zu"), false];
    }
    // Die Zeilen unter „Im ganzen Haus“: [Symbol, Farbe, Name, Stand, Fenster]
    _nZeilenDa() {
      const all = this._index.all, flat = (k) => all.flatMap((r) => r[k]), out = {}, on = all.filter((r) => r.lights.some((id) => this._on(id))).length, c = this._config, n = (k) => flat(k).length;
      if (n("lights")) out.licht = ["bulb", "licht", "Lichter", on ? (on === 1 ? tr("in einem Raum") : tr("in {0} Räumen", on)) : tr("Alle aus"), "lights"];
      if (n("covers")) out.rollo = ["blind", "roll", "Rollläden", flat("covers").some((id) => this._nFaehrt(id)) ? tr("fahren gerade") : this._nRollText(flat("covers")), "covers"];
      if (all.some((r) => r.climate.length || (r.area && r.air.length))) { const t = all.filter((r) => r.area).map((r) => this._temp(r)).filter((x) => x != null); out.klima = ["thermo", "klima", "Klima", t.length ? tr("{0}° im Schnitt", this._num(t.reduce((a, b) => a + b, 0) / t.length)) : "", "climate"]; }
      if (n("switches")) { const l = flat("switches").filter((id) => !PRESS.has(domain(id)) && this._on(id)).length; out.schalter = ["plug", "schalt", "Geräte und Schalter", l ? tr("{0} an", l) : tr("Alle aus"), "n-switches"]; }
      if (n("windows")) { const l = flat("windows").filter((id) => this._on(id)).length; out.fenster = ["window", l ? "warn" : "schalt", "Fenster und Türen", l ? tr("{0} offen|Fenster", l) : tr("Alle zu"), "windows"]; }
      if (["locks", "gates", "alarms", "detectors"].some(n) || this._openers().length) { const [t, laut] = this._nSicherText(); out.sicher = ["shield", laut ? "warn" : "schalt", "Sicherheit", t, "n-sich"]; }
      const h = (c.hide_offline ? 0 : this._out.length) + (c.hide_updates ? 0 : this._ups.length) + this._hist.length; out.hinweis = ["warn", h ? "warn" : "schalt", "Hinweise", h ? String(h) : tr("Keine|Hinweise"), "n-hinweise"];
      if (this._plants.length) { const d = this._nDurst().length; out.pflanzen = ["leaf", d ? "warn" : "schalt", "Pflanzen", d ? (d === 1 ? tr("Eine braucht Wasser") : tr("{0} brauchen Wasser", d)) : tr("Alles gut"), "n-pflanzen"]; }
      if (n("batteries")) { const l = flat("batteries").filter((id) => this._has(id) && Number(this._s(id).state) <= 15).length; out.akku = ["battery", l ? "rot" : "schalt", "Akkus", l ? tr("{0} fast leer", l) : tr("Alle gut"), "n-akku"]; }
      if (!c.hide_cameras && this._nAlleKams().length) out.kam = ["camera", "roll", "Kameras", String(this._nAlleKams().length), "n-kameras"];
      if (list(c.calendars).length) { const e = this._events?.items?.[0]; out.ter = ["calendar", "musik", "Termine", e ? `${this._day(e.a)}${e.all ? "" : ` ${this._time(e.a)}`}` : tr(this._events?.items ? "Keine Termine" : "Lädt …"), "events"]; }
      if (n("media") && !c.hide_media) { const l = flat("media").find((id) => this._plays(id)); out.mus = ["music", "musik", "Musik und Fernseher", l ? this._name(l) : tr("Aus"), "n-media"]; }
      const li = this._nListen(); if (li.length) { const o = li.reduce((s, id) => s + (this._lists.get(id)?.items || []).filter((i) => i.status !== "completed").length, 0); out.listen = ["cart", "schalt", "Listen", o ? tr("{0} offen", o) : tr("Leer"), li.length > 1 ? "n-listen" : "list", li.length > 1 ? "" : li[0]]; }
      for (const k in out) if (this._nWann(k) === "never") delete out[k];
      return out;
    }
    _nReihe(key, def) { const o = this._layout[key]; if (!o) return def; const at = (k) => { const i = o.indexOf(k); return i < 0 ? 999 : i; }; return [...def].sort((a, b) => at(a) - at(b)); }
    // Zwei Spalten: gespeichert als Liste mit „|“ dazwischen. Neues kommt an seinen üblichen Platz.
    _nPlan(key, def) {
      const o = this._layout[key], all = def.flat(); if (!o) return def.map((c) => [...c]);
      const cols = [[], []]; let c = 0; for (const k of o) if (k === "|") c = 1; else if (all.includes(k)) cols[c].push(k);
      def.forEach((l, i) => l.forEach((k, j) => { if (cols.flat().includes(k)) return; const vor = l.slice(0, j).reverse().find((x) => cols[i].includes(x)); vor ? cols[i].splice(cols[i].indexOf(vor) + 1, 0, k) : cols[i][j ? "push" : "unshift"](k); }));
      return cols;
    }
    _nWeg(key, k) { return this._showMode(key, k) === "never"; }
    _nGriff(name) { return `<button class="grip s-griff" aria-label="${esc(tr("{0} verschieben, mit Pfeiltasten", name))}">${icon("grip")}</button>`; }
    _nAuge(key, name) { const [l, k] = [key.slice(0, key.indexOf("/")), key.slice(key.indexOf("/") + 1)], weg = this._nWeg(l, k); return `<button class="n-rb s-aug ${weg ? "" : "an"}" data-k="auge" ${this._nAt("s-auge", key)} aria-pressed="${!weg}" aria-label="${esc(`${name}: ${tr(weg ? "einblenden" : "ausblenden")}`)}">${icon(weg ? "eyeoff" : "eye")}</button>`; }
    _nBlock(key, k, name, html, cls = "") {
      const weg = this._nWeg(key, k); if (!html || (!this._edit && weg)) return "";
      if (!this._edit) return `<div class="s-bl ${cls}" data-k="${esc(k)}">${html}</div>`;
      return `<div class="s-bl s-ed ${cls} ${weg ? "weg0" : ""}" data-k="${esc(k)}" data-zug="bl"><div class="s-bk" data-k="bk">${this._nGriff(name)}<b>${esc(name)}</b>${this._nAuge(`${key}/${k}`, name)}</div>${weg ? "" : `<div class="s-in" data-k="in">${html}</div>`}</div>`;
    }
    _nH(title, extra = "") { return `<h2>${esc(title)}${extra}</h2>`; }
    _nMehrKnopf(at, text) { return this._edit ? "" : `<button ${at}>${esc(text)}</button>`; }
    _nHaus() {
      const c = this._config, { all, groups } = this._index, flat = (k) => all.flatMap((r) => r[k]), T = new Map(), add = (k, name, f, cls) => T.set(k, [name, f, cls]);
      this._must = null; this._evN = 4;
      add("tun", tr("Aufgaben"), () => this._nTun());
      add("werte", tr("Werte"), () => this._nWerte());
      add("szenen", tr("Szenen und Schnellzugriff"), () => this._nSchnell());
      for (const g of groups) add(`g-${g.key}`, g.name, () => this._nEtage(g));
      add("fahr", tr("Autos und Roboter"), () => this._nFuhrpark());
      add("haushalt", tr("Haushaltsgeräte"), () => this._machines.size && this._nH(tr("Haushaltsgeräte")) + `<div class="s-hh">${this._sorted("machines", [...this._machines.keys()]).map((id) => this._nHaushalt(id)).join("")}</div>`);
      add("timers", tr("Timer"), () => { const l = flat("helpers").filter((id) => domain(id) === "timer" && ["active", "paused"].includes(this._s(id).state)); return l.length && this._nH(tr("Timer")) + `<div class="cats">${l.map((id) => this._timer(id)).join("")}</div>`; });
      add("status", tr("Status"), () => { const l = [...new Set(list(c.status))].filter((id) => this._s(id)); return l.length && this._nH(tr("Status")) + `<div class="cats">${l.map((id) => (domain(id) === "light" ? this._light(id) : domain(id) === "switch" ? this._switch(id) : this._more(id))).join("")}</div>`; });
      add("fitness", tr("Fitness"), () => { const f = this._fitness("house"); return f && this._nH(tr("Fitness")) + `<div class="cats">${f}</div>`; });
      add("pflanzen", tr("Pflanzen"), () => this._plants.length && this._nH(tr("Pflanzen")) + `<div class="s-hh">${this._plants.map((p) => this._nTopf(p)).join("")}</div>`);
      const links = [...T.keys()];
      add("liste", tr("Im ganzen Haus"), (col) => this._nHausliste(col));
      const kams = this._nKams(), alle = this._nAlleKams();
      add("kam", tr("Kameras"), (col) => kams.length && this._nH(tr("Kameras"), alle.length > 1 ? this._nMehrKnopf(this._nPop("n-kameras"), tr("Alle {0}|Kameras", alle.length)) : "") + `<div class="s-kams ${col ? "" : "breit"}">${kams.slice(0, col ? 1 : 4).map((id) => this._nKa(id)).join("")}</div>`);
      add("ter", tr("Termine"), () => list(c.calendars).length && this._nH(tr("Termine"), this._nMehrKnopf(this._nPop("events"), tr("Alle ansehen"))) + this._nTermine());
      for (const id of this._nListen()) add(`l-${id}`, this._name(id), () => this._nListe(id));
      add("mus", tr("Musik und Fernseher"), () => { if (c.hide_media) return ""; const l = all.flatMap((r) => r.media.map((id) => [id, r])), an = l.filter(([id]) => this._nLebt(id)).sort(([a], [b]) => this._plays(b) - this._plays(a)); return l.length && this._nH(tr("Musik und Fernseher"), l.length > 1 ? this._nMehrKnopf(this._nPop("n-media"), tr("Alle ansehen")) : "") + `<div class="s-stapel">${(an.length ? an.slice(0, 3) : l.slice(0, 1)).map(([id, r]) => this._nMusik(id, r)).join("")}</div>`; });
      const def = [links, [...T.keys()].filter((k) => !links.includes(k))], plan = (this._hausplan = this._nPlan("s:haus", def));
      const thema = (k) => (k.startsWith("l-") ? "listen" : WANN[k] ? k : null), bl = (k, i) => { const [name, f, cls] = T.get(k), t = thema(k); if (t && (this._nWann(t) === "never" || (!this._edit && !this._nWichtigK(t)))) return ""; return this._nBlock("s:haus", k, name, f(i) || "", `s-b-${k} ${cls || ""} ${i && k !== "liste" ? "nurgross" : ""}`); };
      const lights = flat("lights"), on = all.filter((r) => r.lights.some((id) => this._on(id))).length, name = this._hass.user?.name, gruss = name && !c.hide_greeting, lock = flat("locks")[0];
      const sub = [gruss && c.title, lights.length && (on ? (on === 1 ? tr("Licht in einem Raum") : tr("Licht in {0} Räumen", on)) : tr("Alle Lichter aus")), lock && this._ok(lock) && `${this._name(lock)} ${tr(this._s(lock).state === "locked" ? "verriegelt" : "offen")}`].filter(Boolean).join(", ");
      return `<div class="s-seite" data-k="haus">${this._nStreifen()}${this._nKopf(esc(gruss ? tr("Hallo, {0}", name) : c.title || tr("Unser Haus")), lights, false, sub)}${this._nLeisteEd()}<div class="s-haupt" data-k="haupt"><div data-col="0" data-k="c0">${plan[0].map((k) => bl(k, 0)).join("")}</div><aside data-col="1" data-k="c1">${this._edit ? `<p class="s-bh" data-k="bh">${tr("Diese Spalte steht nur auf breiten Bildschirmen. Am Handy bleibt davon die Liste „Im ganzen Haus“.")}</p>` : ""}${plan[1].map((k) => bl(k, 1)).join("")}</aside></div></div>`;
    }
    _nLeisteEd() {
      if (!this._edit) return ""; const reset = this._armed === "reset";
      return `<section class="s-edl" role="status" data-k="edl"><span><b>${tr("Anordnen")}</b><small>${tr("An den Punkten ziehen, das Auge blendet aus")}</small></span><button class="s-pille ${reset ? "frag" : ""}" ${this._nAt("reset")}>${tr(reset ? "Nochmal tippen" : "Zurücksetzen")}</button><button class="s-pille hell" ${this._nAt("done")}>${tr("Fertig")}</button></section>`;
    }
    _nKopf(title, lights, back, sub = "") {
      const haus = !this._inRoom, r = haus ? null : this._nHier(), ppl = haus && this._nAn("m:who") ? this._people() : [], it = (at, ic, a, b) => `<button ${at}>${icon(ic)}<span>${tr(a)}<small>${tr(b)}</small></span></button>`;
      const menu = this._edit ? "" : `<div class="s-mm" data-k="mm"><button class="n-rb" ${this._nAt("s-menue")} aria-label="${tr("Mehr")}" aria-expanded="${!!this._menue}">${icon("dots3")}</button>${this._menue ? `<div class="s-menu">${this._mayEdit() ? it(this._nAt("n-ordnen"), "move", "Anordnen", "Alles verschieben, ein- und ausblenden") + (haus ? it(this._nPop("n-werte"), "tune", "Werte auswählen", "Draußen, Solar, Speicher und mehr") : "") : ""}${it(this._nPop("n-toene"), "bell", "Töne", "Klingelton und Lautstärke")}${it(this._nPop("n-anpassen"), "home", "Dieses Gerät", "Klingelfenster, Startseite, Effekte")}</div>` : ""}</div>`;
      return `<header class="s-kopf" data-k="kopf">${back && !this._edit ? this._nRb(`${this._nAt("back")} data-k="zur"`, "back", tr("Zurück zur Hausübersicht")) : ""}<div data-k="t"><h1>${title}</h1>${sub ? `<p>${esc(sub)}</p>` : ""}</div>${ppl.length && !this._edit ? `<button class="s-leute" data-k="leute" ${this._nPop("n-personen")} aria-label="${tr("Personen")}">${[...ppl].sort((a, b) => (this._s(b).state === "home") - (this._s(a).state === "home")).slice(0, 5).map((id) => this._nAvatar(id)).join("")}</button>` : ""}${this._nAusk(r ? r.id : "*", lights)}${menu}</header>`;
    }
    _nAvatar(id) { const s = this._s(id), pic = s.attributes.entity_picture, i = this._people().indexOf(id); return `<span class="n-av ${s.state === "home" ? "" : "weg"}" style="--c:${["#f0cf8a", "#a9c8ec", "#c5b8ea", "#a8d8bd", "#efb0a6"][Math.max(0, i) % 5]}">${pic ? `<img src="${esc(this._hass.hassUrl?.(pic) ?? pic)}" alt="" draggable="false">` : esc(this._name(id).slice(0, 1).toUpperCase())}</span>`; }
    // --- Aufgaben. [Schlüssel, Symbol oder Bild, Farbe, Titel, Text, Ziel, was „Erledigt“ tut, Beschriftung]
    _nAufgaben() {
      const all = this._index.all, out = [], seit = (id) => tr("seit {0}", this._nSeit(this._s(id).last_changed)), an = (k) => this._ui(`m:${k}`) !== false;
      const offen = all.map((r) => [r, r.windows.filter((id) => this._on(id))]).filter(([, l]) => l.length);
      if (an("win")) {
        if (offen.length > 3) out.push(["win", "window", "warn", tr("{0} Fenster/Türen offen", offen.reduce((s, [, l]) => s + l.length, 0)), offen.map(([r]) => r.name).join(", "), this._nPop("windows")]);
        else for (const [r, l] of offen) out.push([`w-${r.id}`, this._nFBild(this._nFPaar(r.windows) ? r.windows : l), "warn", `${r.name}: ${l.length > 1 ? tr("{0} offen|Fenster", l.length) : tr("{0} offen", this._name(l[0], r))}`, seit(l[0]), r.area ? this._nAt("room", r.id) : this._nPop("windows")]);
        for (const id of all.flatMap((r) => r.gates).filter((x) => this._isOpen(x))) out.push([id, "door", "warn", tr("{0} ist offen", this._name(id)), seit(id), this._nPop("n-sich")]);
        for (const id of all.flatMap((r) => r.locks).filter((x) => this._s(x).state === "jammed")) out.push([id, "unlock", "rot", tr("{0} klemmt", this._name(id)), tr("Schloss"), this._nPop("n-sich")]);
      }
      if (an("ger")) {
        for (const [id, m] of this._machines) { const p = this._nMach(id); if (p === "done") out.push([id, "washer", "roll", tr("{0} ausräumen", m.name), tr("fertig seit {0}", this._time(new Date(this._nFertigSeit(id)))), this._nPop("n-mach", id), () => { this._snaps[`ok:${id}`] = { t: Date.now(), l: {} }; this._saveSnaps(); }]); else if (p === "bad") out.push([id, "washer", "warn", tr("{0} braucht Hilfe|Gerät", m.name), "", this._nPop("n-mach", id)]); }
        for (const id of all.flatMap((r) => r.robots).filter((x) => this._s(x).state === "error")) out.push([id, "robot", "licht", tr("{0} braucht Hilfe|Gerät", this._name(id)), this._robotText(id), this._nPop("n-robot", id)]);
      }
      if (an("pfl")) for (const p of this._nDurst()) out.push([`p-${p.id}`, "leaf", "schalt", tr("{0} gießen", p.name), this._hass.areas[p.room]?.name || tr("heute fällig"), this._nPop("n-pflanze", p.id), p.watered && (() => this._call("button", "press", { entity_id: p.watered })), "Gegossen"]);
      if (an("tim")) for (const [id, t] of TIMER_AB) if (Date.now() - t < 36e5 && this._s(id)) out.push([`t-${id}`, "timer", "licht", tr("{0} ist abgelaufen", this._name(id)), this._time(new Date(t)), this._nAt("info", id), () => TIMER_AB.delete(id)]);
      const low = all.flatMap((r) => r.batteries).filter((id) => this._has(id) && Number(this._s(id).state) <= 10); if (an("akku")) {
        if (low.length > 2) out.push(["akku", "battery", "rot", tr("{0} schwache Batterien", low.length), low.slice(0, 3).map((id) => this._name(id)).join(", "), this._nPop("n-akku")]);
        else for (const id of low) out.push([`b-${id}`, "battery", "rot", tr("Akku fast leer"), `${this._name(id).replace(/\s*(Batterie|Battery level|Battery)$/i, "")}, ${percent(this._num(this._s(id).state, 0))}`, this._nPop("n-akku")]);
      }
      return out;
    }
    _nTun() {
      const l = this._nAufgaben(), fert = this._fert;
      const row = ([k, ic, f, a, b, at, ok, wort]) => {
        if (fert.has(k)) return `<div class="weg" data-k="${esc(k)}"><div class="s-haken">${icon("check")}</div><span><b>${esc(a)}</b><small>${tr("Erledigt")}</small></span><button class="s-pille" ${this._nAt("s-undo", k)}>${tr("Rückgängig")}</button></div>`;
        return `<div data-k="${esc(k)}"><button class="s-tz" ${at}>${ic[0] === "<" ? ic : `<span class="s-ti" style="--c:var(--s-${f})">${icon(ic)}</span>`}<span><b>${esc(a)}</b>${b ? `<small>${esc(b)}</small>` : ""}</span></button>${ok ? `<button class="s-pille hell" ${this._nAt("s-ok", k)} aria-label="${esc(a)}: ${tr(wort || "Erledigt")}">${tr(wort || "Erledigt")}</button>` : ""}</div>`;
      };
      return `<section class="s-karte s-tun" aria-label="${tr("Aufgaben")}">${l.length ? l.map(row).join("") : `<div data-k="leer"><div class="s-haken">${icon("check")}</div><span><b>${tr("Alles erledigt")}</b></span></div>`}</section>`;
    }
    // Erst wenn die Bedenkzeit um ist, wird es wirklich weitergegeben. „Rückgängig“ bricht vorher ab.
    _nErledigt(k) {
      const x = this._nAufgaben().find((t) => t[0] === k); if (!x?.[6] || this._fert.has(k)) return;
      this._fert.set(k, setTimeout(async () => {
        const el = [...this._root.querySelectorAll(".s-tun>.weg")].find((e) => e.dataset.k === k);
        if (el && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
          const w = el.offsetWidth, h = el.offsetHeight, voll = w > el.parentElement.clientWidth - 4, o = { duration: 420, easing: "cubic-bezier(.4,0,.2,1)", fill: "forwards" };
          const a = voll ? el.animate([{ height: `${h}px`, minHeight: `${h}px`, opacity: 1 }, { height: 0, minHeight: 0, paddingTop: 0, paddingBottom: 0, opacity: 0 }], o) : el.animate([{ flexGrow: 0, flexBasis: `${w}px`, minWidth: 0, opacity: 1 }, { opacity: 0, offset: 0.5 }, { flexGrow: 0, flexBasis: "0px", minWidth: 0, paddingLeft: 0, paddingRight: 0, opacity: 0 }], o);
          await new Promise((f) => setTimeout(f, 440)); setTimeout(() => a.cancel(), 40);
        }
        if (!this._fert.has(k)) return; x[6](); this._ruht = k;
        // Bis Home Assistant die Änderung meldet, bleibt die Aufgabe weg.
        this._fert.set(k, setTimeout(() => { this._fert.delete(k); this._schedule(); }, 1)); this._schedule();
      }, 2200));
      this._render();
    }
    // --- Werte, Szenen, Etagen
    _nWerte() {
      const l = this._sorted("s:werte", this._nZahlen(), ([k]) => k).filter(([k]) => !this._nWeg("s:werte", k));
      return l.length ? `<section class="s-werte">${l.map(([k, a, b, kind]) => { const m = /^([-−\d.,–\s]+?)\s*(\D*)$/.exec(b) || [0, b, ""]; return `<button data-k="${k}" ${this._nPop(kind)}><small>${esc(a)}</small><span class="s-zahl">${esc(m[1])}<small>${esc(m[2])}</small></span></button>`; }).join("")}</section>` : "";
    }
    _nWertewahl() {
      const l = this._nReihe("s:werte", this._nZahlen().map(([k]) => k)), z = Object.fromEntries(this._nZahlen().map((x) => [x[0], x]));
      return this._sheet("werte", ["Werte auswählen", "tune"], this._nGr(l.map((k, i) => { const an = !this._nWeg("s:werte", k), b = (x, ic, w, off) => this._nRb(this._nAt("s-hoch", k, x), ic, `${z[k][1]}: ${tr(w)}`, "klein", off); return `<div class="n-tr" data-k="${k}"><span class="n-x"><span class="n-v">${esc(z[k][1])}</span><span class="n-k">${esc(z[k][2])}</span></span>${b(-1, "auf", "nach oben", !i)}${b(1, "zu", "nach unten", i === l.length - 1)}<button role="switch" aria-checked="${an}" ${this._nAt("s-auge", `s:werte/${k}`)} aria-label="${esc(tr("{0} zeigen", z[k][1]))}"><span class="n-schalter"></span></button></div>`; }).join("")) + `<p class="n-p">${tr("Welche Sensoren dahinterstehen, stellst du in den Karteneinstellungen von Home Assistant ein.")}</p>`);
    }
    _nSchnell() {
      const c = this._config, own = [...new Set([...(c.door_in_house ? this._openers() : []), ...list(c.buttons)])].filter((id) => this._s(id)), l = own.length ? own : this._index.all.flatMap((r) => r.scenes).slice(0, 6);
      return l.length ? `<section class="s-szenen" aria-label="${tr("Szenen")}">${this._sorted("quick", l).map((id) => this._nSzPille(id)).join("")}</section>` : "";
    }
    _nSzPille(id, room) {
      const d = domain(id), heiss = this._armed === id || this._armed === `door:${id}`, n = `${id} ${this._name(id)}`.toLowerCase(), k = `data-k="${esc(id)}"`, off = this._ok(id) ? "" : "disabled";
      if (this._openers().includes(id)) return `<button ${k} class="${heiss ? "frag" : this._doors.get(id) === "done" ? "los" : ""}" ${this._nAt("door", id)} ${off}>${icon("door")}<span>${esc(this._doorText(id))}</span></button>`;
      if (!PRESS.has(d)) { const on = this._on(id); return `<button ${k} class="${heiss ? "frag" : on ? "los" : ""}" ${this._nAt("toggle", id)} aria-pressed="${on}" ${off}>${icon(this._ic(id, d === "light" ? "bulb" : "plug"))}<span>${heiss ? tr("Nochmal tippen") : esc(this._name(id, room))}</span></button>`; }
      const ic = Object.entries({ moon: /nacht|schlaf|night|sleep|nuit|slaap/, sun: /morgen|hell|tag|morning|bright|matin/, tv: /fernseh|film|kino|movie|\btv\b/, door: /verlass|abwesen|leave|away|sortie/, flame: /gemüt|cozy|relax|entspann|kerze/, music: /party|musik|music/, bulb: /licht|light|lampe/ }).find(([, x]) => x.test(n))?.[0] || "spark";
      return `<button ${k} class="${heiss ? "frag" : this._ran === id ? "los" : ""}" ${this._nAt("press", id, d === "scene" ? (this._sceneAsks(id) ? "" : "direct") : this._config.buttons_direct && !room ? "direct" : "")} ${off}>${icon(this._ic(id, ic))}<span>${heiss ? tr("Nochmal tippen") : esc(this._name(id, room))}</span></button>`;
    }
    _nEtage(g) {
      const l = g.rooms.filter((r) => !this._nWeg(`rooms:${g.key}`, r.id)), gross = l.filter((r) => r.lights.length || r.covers.length), klein = l.filter((r) => !gross.includes(r));
      return l.length ? `${this._nH(g.name)}<div data-etage="${esc(g.key)}">${gross.length ? `<div class="s-gross" data-k="gr">${gross.map((r) => this._nKarte(r)).join("")}</div>` : ""}${klein.length ? `<div class="s-klein" data-k="kl">${klein.map((r) => this._nKlein(r)).join("")}</div>` : ""}</div>` : "";
    }
    _nKarte(r) {
      const on = r.lights.filter((id) => this._on(id)), [text, warm] = this._nStatus(r), t = this._temp(r), f = on.length ? this._nFarben(r.lights)[0] : "", z = r.covers.filter((id) => this._ok(id));
      const roll = !r.covers.length ? "" : r.covers.length === 1 ? this._nRollZeile(r.covers[0]) : `<div class="s-roll" data-k="roll"><button class="s-fbt" ${this._nPop("n-rollo", r.id)} aria-label="${esc(r.name)}: ${tr("Rollläden")}">${r.covers.slice(0, 2).map((id) => this._nFen(id)).join("")}</button><span>${esc(z.some((id) => this._nFaehrt(id)) ? tr("fährt gerade") : this._nRollText(r.covers))}</span><div class="s-pf">${this._nPfeile("covers", r.id, r.name)}</div></div>`;
      return `<article class="s-karte s-raum" data-k="${esc(r.id)}" ${this._edit ? 'data-zug="rm"' : ""} style="${f ? `background:linear-gradient(200deg,rgba(${f},.22),transparent 62%),var(--s-karte)` : ""}"><button class="s-auf0" ${this._nAt("room", r.id)} aria-label="${esc(tr("{0} öffnen", r.name))}"></button><div class="o"><div><h3>${esc(r.name)}</h3><small class="${warm ? "off" : ""}">${esc(text)}</small></div>${t == null ? "" : `<span class="s-zahl">${this._num(t)}°</span>`}${r.lights.length ? `<button class="n-rb s-pw geht ${on.length ? "an" : ""}" style="${f ? `--pf:rgb(${f})` : ""}" ${this._nAt(on.length ? "lightsoff" : "lightson", r.id)} aria-label="${esc(r.name)}: ${tr(on.length ? "Licht aus" : "Licht wieder an")}">${icon("power")}</button>` : ""}</div>${r.lights.length ? `<div class="geht">${this._nRaumLicht(r)}</div>` : ""}${roll && `<div class="geht">${roll}</div>`}${this._edit ? this._nGriff(r.name) : ""}</article>`;
    }
    _nKlein(r) {
      const t = this._temp(r); let [text, warm] = this._nStatus(r); if (!text) { const x = r.gates[0] ? this._coverText(r.gates[0]) : r.robots[0] ? this._robotText(r.robots[0]) : r.cars[0] ? this._cars.get(r.cars[0]).name : ""; text = x; }
      return `<article class="s-karte s-nk s-raum" data-k="${esc(r.id)}" ${this._edit ? 'data-zug="nb"' : ""}><button class="s-auf0" ${this._nAt("room", r.id)} aria-label="${esc(tr("{0} öffnen", r.name))}"></button><div><h3>${esc(r.name)}</h3><small class="${warm ? "off" : ""}">${esc(text)}</small></div>${t == null ? "" : `<span class="s-zahl">${this._num(t)}°</span>`}${this._edit ? this._nGriff(r.name) : ""}</article>`;
    }
    // --- Liste „Im ganzen Haus“. Steht ein Bereich schon selbst auf der Seite, braucht er keine Zeile.
    _nHausliste() {
      const da = this._nZeilenDa(), l = this._nReihe("s:zeilen", Object.keys(WANN)).filter((k) => da[k]), plan = this._hausplan || [[], []];
      const doppelt = (k) => { const b = k === "listen" ? this._nListen().map((id) => `l-${id}`) : [k], sicht = (c) => b.some((x) => plan[c].includes(x) && !this._nWeg("s:haus", x)); return !this._nWichtigK(k) ? 0 : sicht(0) ? 2 : sicht(1) ? 1 : 0; };
      const zl = (k, w) => { const [ic, f, t, s, kind, x] = da[k]; return `<button class="n-tr ${w ? "nurklein" : ""}" data-k="${k}" ${this._nPop(kind, x || "")}>${icon(ic, `s-c-${f}`)}<span class="n-x">${tr(t)}</span><small>${esc(s)}</small></button>`; };
      let h;
      if (this._edit) h = l.map((k) => { const [ic, f, t] = da[k], w = doppelt(k), weg = this._nWeg("s:zeilen", k); return `<div class="n-tr s-zl ${weg ? "weg0" : ""}" data-k="${k}" data-zug="zl">${icon(ic, `s-c-${f}`)}<span class="n-x">${tr(t)}${this._nWann(k) === "key" ? `<small>${tr("Nur wenn wichtig")}</small>` : w ? `<small>${tr("Eigener Bereich")}</small>` : ""}</span>${this._nAuge(`s:zeilen/${k}`, tr(t))}${this._nGriff(tr(t))}</div>`; }).join("");
      else {
        const offen = l.filter((k) => !this._nWeg("s:zeilen", k)), still = offen.filter((k) => !this._nWichtigK(k)), laut = offen.filter((k) => this._nWichtigK(k) && doppelt(k) !== 2);
        h = laut.map((k) => zl(k, doppelt(k))).join("") + (still.length && !this._config.collect_quiet ? `<button class="n-tr" data-k="rest" ${this._nAt("s-rest")} aria-expanded="${!!this._rest}">${icon("check", "s-c-schalt")}<span class="n-x">${tr(laut.some((k) => !doppelt(k)) ? "Sonst alles ruhig" : "Alles in Ordnung")}</span><small>${this._rest ? tr("Weniger") : tr("{0} mehr", still.length)}</small></button>${this._rest ? still.map((k) => zl(k, 0)).join("") : ""}` : !laut.length ? `<div class="n-tr" data-k="gut">${icon("check", "s-c-schalt")}<span class="n-x">${tr("Alles in Ordnung")}</span></div>` : "");
      }
      return `${this._nH(tr("Im ganzen Haus"))}<section class="s-karte s-liste">${h}</section>`;
    }
    _nTermine() {
      if (this._config.calendar_view === "month") return this._monthCard();
      const v = this._events; if (!v?.items?.length) return `<section class="s-karte s-ter"><p>${tr(v?.bad ? "Die Termine sind gerade nicht erreichbar." : v?.items ? "Keine Termine in den nächsten 60 Tagen." : "Lädt …")}</p></section>`;
      return `<button class="s-karte s-ter" ${this._nPop("events")} aria-label="${tr("Termine")}">${v.items.slice(0, 4).map((e, i) => `<span class="te" data-k="e${i}"><i>${esc(this._day(e.a))}</i><b>${esc(e.title)}</b><i>${esc(e.all ? "" : e.a < new Date() ? tr("läuft bis {0}", this._time(e.b)) : this._time(e.a))}</i></span>`).join("")}</button>`;
    }
    _nListe(id) {
      const l = this._lists.get(id), now = Date.now(), da = (l?.items || []).filter((i) => i.status !== "completed" || now - (this._hakAt?.get(i.uid) || 0) < 1600), rest = da.length - 5;
      return this._nH(this._name(id), this._nMehrKnopf(this._nPop("list", id), rest > 0 ? tr("{0} mehr", rest) : tr("Öffnen"))) + `<section class="s-karte s-liste s-li">${da.slice(0, 5).map((i) => `<button class="n-tr ${i.status === "completed" ? "fert" : ""}" data-k="${esc(i.uid)}" ${this._nAt("todo", id, i.uid)}><span class="hk">${icon("check")}</span><span class="n-x">${esc(i.summary)}${i.description ? `<small>${esc(i.description)}</small>` : ""}</span></button>`).join("") || `<div class="n-tr" data-k="leer"><span class="n-x">${tr(l?.bad ? "Die Liste ist gerade nicht erreichbar." : l?.items ? "Nichts offen" : "Lädt …")}</span></div>`}</section>`;
    }
    _nListenwahl() { return this._sheet("listen", ["Listen", "cart"], this._nGr(this._nListen().map((id) => this._nZeile(this._listLook(id)[0], this._name(id), "", { k: id, at: this._nPop("list", id), go: true, re: String((this._lists.get(id)?.items || []).filter((i) => i.status !== "completed").length) })).join(""))); }
    // --- Autos und Roboter mit eigenem Bild
    _nFoto(id) {
      const v = this._nAlle(`foto:${id}`); if (!v) return "";
      const k = `${id}|${v}`, da = this._fotos.get(k); if (da != null) return da;
      this._fotos.set(k, "");
      this._ws({ type: `frontend/get_${this._shared === false ? "user" : "system"}_data`, key: `raum-dashboard-bild-${id}` }).then((r) => { const b = r?.value?.[v.endsWith("r") ? "voll" : "frei"] || r?.value?.voll || ""; if (/^data:image\/(png|webp|jpeg);base64,/.test(b)) { this._fotos.set(k, b); this._schedule(); } }).catch(() => this._fotos.delete(k));
      return "";
    }
    _nWagen(id) { const n = [...this._cars.keys()].indexOf(id), l = this._nAlle(`lack:${id}`) || Object.values(LACK)[[4, 1, 6, 5][Math.max(0, n) % 4]]; return S_WAGEN.replaceAll("§i", id.replace(/\W/g, "_")).replaceAll("§l", /^#[0-9a-f]{6}$/i.test(l) ? l : LACK.Blau); }
    _nFBalken(p, lädt, f) { return p == null ? "" : `<div class="s-lade ${lädt ? "laedt" : ""}"><i style="width:${p}%;background:var(--s-${f || (p <= 15 ? "rot" : p < 30 ? "warn" : "schalt")})"></i></div>`; }
    _nFz(id, p, lädt) { const auto = this._cars.has(id), foto = this._nFoto(id); return `<div class="s-fzb" data-k="bild">${foto ? `<img src="${foto}" alt="" draggable="false">` : auto ? this._nWagen(id) : S_ROB[domain(id) === "lawn_mower" ? "maeher" : "saug"]}</div>${this._nFBalken(p, lädt)}`; }
    _nAuto(id) {
      const c = this._cars.get(id), [main, p] = this._nAutoWert(c), lädt = this._carCharges(c), left = lädt && this._carLeft(c), zu = this._carLocked(c), waits = (x) => { const w = this._busy.get(x); return (w && w.at === this._s(x).last_changed) || ["locking", "unlocking", "opening"].includes(this._s(x).state); };
      const text = [lädt ? (left ? tr("Lädt, noch {0}", left) : tr("Lädt")) : this._has(c.range) ? tr("{0} Reichweite", this._val(c.range, 0)) : "", zu === false ? tr("Nicht verriegelt") : ""].filter(Boolean).join(", ") || (zu ? tr("Verriegelt") : ""), b = (x, a, wort, akt) => `<button class="s-pille geht ${this._armed === x ? "frag" : akt ? "akt" : ""}" ${this._nAt("car", x, a)} ${waits(x) || !this._ok(x) ? "disabled" : ""}>${tr(waits(x) ? "Moment …" : this._armed === x ? "Nochmal tippen" : wort)}</button>`;
      let k = ""; if (this._has(c.lock)) { const l = this._s(c.lock).state === "locked"; k += b(c.lock, l ? "unlock" : "lock", l ? "Entriegeln" : "Verriegeln"); }
      if (this._has(c.climate)) { const on = this._s(c.climate).state !== "off"; if (Number(this._s(c.climate).attributes.supported_features) & (on ? 128 : 256)) k += b(c.climate, on ? "turn_off" : "turn_on", on ? "Klima aus" : "Klima an", on); }
      return this._nFzk(id, c.name, main ? this._val(main, 0) : "", p, lädt, text, zu === false, this._nPop("car", id), k);
    }
    _nFzk(id, name, wert, p, lädt, text, warm, at, knoepfe) { return `<article class="s-karte s-fzk" data-k="${esc(id)}"><button class="s-auf0" ${at} aria-label="${esc(tr("{0} öffnen", name))}"></button>${this._nFz(id, p, lädt)}<div class="o"><b>${esc(name)}</b><span class="s-zahl">${esc(wert)}</span></div><small class="${warm ? "off" : ""}">${esc(text)}</small>${knoepfe && `<div class="s-kn2">${knoepfe}</div>`}</article>`; }
    _nRobot(id, room) {
      const armed = this._armed === id, p = this._nAkku(id), def = ROBOT[domain(id)], s = this._s(id), can = (k) => (Number(s.attributes.supported_features) & def[k][1]) > 0, runs = this._robotRuns(id), off = !this._ok(id), b = (k, wort, cls = "") => `<button class="s-pille geht ${cls}" data-k="${k === "home" ? k : "go"}" ${this._nAt("robot", id, k)} ${off ? "disabled" : ""}>${tr(wort)}</button>`;
      const k = (runs ? (can("pause") ? b("pause", "Pause", "akt") : can("stop") ? b("stop", "Anhalten", "akt") : "") : can("start") ? b("start", armed ? "Nochmal tippen" : s.state === "paused" ? "Weiter" : "Starten", armed ? "frag" : "") : "") + (can("home") && !["docked", "returning"].includes(s.state) && !off ? b("home", "Zur Station") : "");
      return this._nFzk(id, this._name(id, room), p == null ? "" : percent(p), p, s.state === "docked" && p != null && p < 100, this._robotText(id), s.state === "error", this._nPop("n-robot", id), k);
    }
    _nFuhrpark() {
      const l = [...(this._config.hide_cars ? [] : this._sorted("cars", [...this._cars.keys()]).map((id) => this._nAuto(id))), ...this._index.all.flatMap((r) => r.robots).map((id) => this._nRobot(id))], a = !this._config.hide_cars && this._cars.size, b = this._index.all.some((r) => r.robots.length);
      return l.length && this._nH(tr(a && b ? "Autos und Roboter" : a ? "Autos" : "Roboter")) + `<div class="s-fz">${l.join("")}</div>`;
    }
    _nAendern(id) { return this._mayEdit() ? `<button class="s-aend" data-k="aend" ${this._nPop("n-bild", id)}>${icon("palette")}${tr(this._cars.has(id) ? "Farbe oder Bild ändern" : "Bild ändern")}</button>` : ""; }
    _nViewBild(id) {
      const auto = this._cars.has(id), v = this._nAlle(`foto:${id}`) || "", lack = this._nAlle(`lack:${id}`) || "", name = auto ? this._cars.get(id).name : this._name(id), eigen = lack && !Object.values(LACK).includes(lack);
      return this._sheet(`bild-${id}`, [name, "palette"], `<div data-k="b">${this._nFz(id, null)}</div>${this._nTeil(tr("Bild"), `<div class="s-wahlr"><button class="s-pille ${v ? "" : "hell"}" ${this._nAt("s-ohne", id)} aria-pressed="${!v}">${tr("Zeichnung")}</button><label class="s-pille ${v ? "hell" : ""}">${tr(this._fotoLauf ? "Moment …" : "Eigenes Bild")}<input type="file" accept="image/*" data-foto="${esc(id)}" hidden></label></div>`, "bi")}${v ? this._nGr(`<button class="n-tr" ${this._nAt("s-roh", id)} role="switch" aria-checked="${!v.endsWith("r")}" ${/^\d+[fr]g/.test(v) || /g/.test(v) ? "" : "disabled"}><span class="n-x"><span class="n-v">${tr("Hintergrund entfernen")}</span><span class="n-k">${esc(tr(/g/.test(v) ? "Von selbst freigestellt" : "Hier klappt das nicht. Stell das Motiv vorher am Handy frei."))}</span></span><span class="n-schalter"></span></button>`) : `<p class="n-p">${tr("Am besten ein Foto von der Seite vor einer ruhigen Fläche. Der Hintergrund wird dann von selbst entfernt.")}</p>${auto ? this._nTeil(tr("Farbe"), `<div class="s-lacke">${Object.entries(LACK).map(([n, f]) => `<button style="--c:${f}" ${this._nAt("s-lack", id, f)} aria-label="${tr(n)}" title="${tr(n)}" aria-pressed="${lack === f}"></button>`).join("")}<label class="s-eigf ${eigen ? "an" : ""}" style="--c:${eigen ? lack : "transparent"}" aria-label="${tr("Eigene Farbe")}">${eigen ? "" : icon("palette")}<input type="color" data-lackf="${esc(id)}" value="${lack || LACK.Blau}"></label></div>`, "fa") : ""}`}`);
    }
    async _nWahl(e) {
      const el = e.target, d = el.dataset || {};
      if (d.lackf) return this._nSetz(`lack:${d.lackf}`, e.target.value, false);
      const id = d.foto, datei = e.target.files?.[0]; if (!id || !datei) return;
      this._fotoLauf = true; this._render();
      try {
        const x = await sFrei(datei), v = `${Date.now()}${x.frei ? "g" : ""}f`;
        await this._ws({ type: `frontend/set_${this._shared === false ? "user" : "system"}_data`, key: `raum-dashboard-bild-${id}`, value: x });
        this._fotos.set(`${id}|${v}`, x.frei || x.voll); this._fotoLauf = false; this._nSetz(`foto:${id}`, v, false);
      } catch { this._toast(tr("Das Bild konnte nicht gespeichert werden.")); }
      this._fotoLauf = false; el.value = ""; this._render();
    }
    // --- Haushaltsgeräte und Pflanzen
    _nGerBild(id) { const n = this._machines.get(id).name.toLowerCase(), p = this._nMach(id); return S_GB[/trock|dry|sèche|droger/.test(n) ? "trockner" : /spül|geschirr|dish|vaisselle|vaatwas/.test(n) ? "spuel" : /wasch|wash|lave|was(machine)?/.test(n) ? "wasch" : "sonst"](p === "run"); }
    _nHaushalt(id) {
      const m = this._machines.get(id), p = this._nMach(id), w = p === "run" || p === "pause" ? this._nWeit(id) : p === "done" ? 100 : 0;
      return `<button class="s-karte s-hhk" data-k="${esc(id)}" ${this._nPop("n-mach", id)}>${this._nGerBild(id)}<span><b>${esc(m.name)}</b><small class="${p === "bad" ? "off" : ""}">${esc(p === "done" ? tr("fertig seit {0}", this._time(new Date(this._nFertigSeit(id)))) : this._nMachText(id))}</small>${this._nFBalken(w, p === "run", "roll")}</span></button>`;
    }
    _nTopfArt(p) { const n = p.name.toLowerCase(); return /basil|kräuter|minze|mint|petersil|herb|schnittlauch|rosmarin/.test(n) ? "basilikum" : /bogenhanf|sansev|aloe|yucca|drachen|dracaena|palme|gras/.test(n) ? "bogenhanf" : "monstera"; }
    _nPflText(p) { const z = this._s(p.state)?.state, d = p.next_watering && this._has(p.next_watering) ? new Date(`${this._s(p.next_watering).state}T00:00:00`) : null; return z === "thirsty" ? tr("Braucht Wasser") : z === "check" ? tr("Sensor prüfen") : z === "learning" ? tr("Lernt noch") : d && !isNaN(d) ? tr("Gießen: {0}", this._day(d)) : tr("Alles gut"); }
    _nFeucht(p) { return p.moisture && this._has(p.moisture) ? Math.round(Number(this._s(p.moisture).state)) : null; }
    _nTopf(p) { const dry = this._s(p.state)?.state === "thirsty"; return `<button class="s-karte s-hhk" data-k="${esc(p.id)}" ${this._nPop("n-pflanze", p.id)}>${sTopf(this._nTopfArt(p), dry)}<span><b>${esc(p.name)}</b><small class="${dry ? "off" : ""}">${esc(this._nPflText(p))}</small>${this._nFBalken(this._nFeucht(p), false, dry ? "warn" : "roll")}</span></button>`; }
    _nPflanzen() { return this._sheet("pflanzen", ["Pflanzen", "leaf"], `<div class="s-hh">${this._plants.map((p) => this._nTopf(p)).join("")}</div>`); }
    _nViewPflanze(id) {
      const p = this._plants.find((x) => x.id === id); if (!p) return this._sheet("pflanze", ["Pflanzen", "leaf"], "");
      const f = this._nFeucht(p), dry = this._s(p.state)?.state === "thirsty", k = p.moisture ? this._curve(p.moisture) : "", raum = this._hass.areas[p.room]?.name, t = p.room && this._index.rooms.get(p.room), hum = t && t.humidity && this._ok(t.humidity) ? this._val(t.humidity, 0) : "";
      return this._sheet(`pflanze-${id}`, [p.name, "leaf"], `<div class="s-pfk" data-k="k">${sTopf(this._nTopfArt(p), dry)}<div>${f == null ? "" : `<span class="s-zahl">${f}<small>${tr("% feucht")}</small></span>`}<p class="${dry ? "off" : ""}">${esc(this._nPflText(p))}</p>${raum ? `<small>${esc(raum)}</small>` : ""}</div></div>${p.watered ? `<button class="s-pille hell s-weit" data-k="gi" ${this._nAt("s-giess", p.watered)}>${icon(this._ran === p.watered ? "check" : "drop")}${tr("Gegossen")}</button>` : ""}${k ? this._nTeil(tr("Verlauf der Feuchte"), `<div class="s-karte s-verl">${k}</div>`, "v") : ""}${this._nTeil(tr("Standort"), this._nGr((t && this._temp(t) != null ? this._nWert("thermo", "Raumtemperatur", `${this._num(this._temp(t))}°`) : "") + this._nWert("drop", "Luftfeuchte", hum)), "o")}${this._nMehr(p.moisture || p.state)}`);
    }
    // --- Akkus und Hinweise
    _nAkkus() {
      const b = this._index.all.flatMap((r) => r.batteries).filter((id) => this._has(id)).sort((x, y) => Number(this._s(x).state) - Number(this._s(y).state));
      return this._sheet("akku", ["Akkus", "battery"], b.length ? `<div class="s-stapel">${b.map((id) => { const p = Math.min(100, Math.max(0, Math.round(Number(this._s(id).state)))), c = `<em>${esc(this._name(id).replace(/\s*(Batterie|Battery level|Battery)$/i, ""))}</em><b>${percent(p)}</b>`; return `<button class="n-ls s-akku" data-k="${esc(id)}" ${this._nAt("info", id)} style="--v:${p}%;--m:var(--s-${p <= 15 ? "rot" : p < 40 ? "warn" : "schalt"})"><span>${c}</span><i aria-hidden="true">${c}</i></button>`; }).join("")}</div>` : `<p class="n-p">${tr("Kein Gerät meldet einen Akkustand.")}</p>`);
    }
    _nHinweise() {
      const c = this._config, out = c.hide_offline ? [] : this._out, ups = c.hide_updates ? [] : this._ups, h = this._hist;
      return this._sheet("hinweise", ["Hinweise", "warn"], (h.length ? this._nTeil(tr("Frühere Warnungen"), this._nGr(h.map((x, i) => this._nZeile("check", x.text, `${x.name}, ${tr("vorbei seit {0}", this._nSeit(x.t))}`, { k: `h${i}` })).join("")), "h", `<span class="n-k"></span><button class="s-pille" ${this._nAt("s-histweg")}>${tr("Leeren")}</button>`) : "") + (out.length ? this._nTeil(tr("Nicht erreichbar"), this._nGr(out.map((d) => this._nZeile("unplug", d.name, d.room || tr("Ohne Raum"), { k: d.id, at: this._nAt("info", d.first) })).join("")), "o") : "") + (ups.length ? this._nTeil(tr("Updates"), this._nGr(ups.map((id) => this._nZeile("update", this._upName(id), tr("Update verfügbar"), { k: id, at: this._nAt("info", id) })).join("")), "u") : "") || this._nGr(this._nZeile("check", tr("Keine Hinweise"), "")));
    }
    // --- Ein Zimmer als eigene Seite
    _nOffen() { return null; }
    _nSeite(r) {
      const T = new Map(this._nTeile(r).map((x) => [x[0], x])), links = ["scenes", "lights", "covers", "gates", "cars", "robots", "machines", "cameras", "more"], alle = [...T.keys()], def = [alle.filter((k) => links.includes(k)), alle.filter((k) => !links.includes(k))];
      if (!def[0].length) def[0] = def[1].splice(0, Math.ceil(def[1].length / 2));
      const key = `cols:${r.id}:s`, plan = this._nPlan(key, def), bl = (k) => { const [, title, cls, h, extra] = T.get(k); return this._nBlock(key, k, title, `<div class="s-h">${this._nH(title)}${this._edit ? "" : extra}</div><div class="${cls}">${h}</div>`); };
      const g = this._index.groups.find((x) => x.rooms.includes(r)), sub = [g && this._index.groups.length > 1 && g.name, this._temp(r) != null && `${this._num(this._temp(r))}${this._deg()}`, r.humidity && this._ok(r.humidity) && tr("{0} Feuchte", this._val(r.humidity, 0))].filter(Boolean).join(", ");
      return `<div class="s-seite" data-k="r-${esc(r.id)}">${this._nStreifen()}${this._nKopf(esc((this._config.view === "room" && this._config.title) || r.name), r.lights, this._config.view === "house", sub)}${this._edit ? "" : this._nHin(r)}${this._nLeisteEd()}${alle.length ? `<div class="s-zwei ${plan[1].length ? "" : "ein"}" data-k="zwei"><div data-col="0" data-k="c0">${plan[0].map(bl).join("")}</div><div data-col="1" data-k="c1">${plan[1].map(bl).join("")}</div></div>` : `<p class="n-p">${tr("Diesem Raum sind noch keine Geräte zugeordnet. Sobald du in Home Assistant eins zuweist, erscheint es hier.")}</p>`}</div>`;
    }
    _nHin(r) {
      const l = r.windows.filter((id) => this._on(id)); if (!l.length) return "";
      const z = this._nZahlen().find(([k]) => k === "temp");
      return `<section class="s-karte s-hin" role="status" data-k="hin">${this._nFBild(this._nFPaar(r.windows) ? r.windows : l)}<div><b>${esc(l.length > 1 ? tr("{0} Fenster/Türen offen", l.length) : tr("{0} ist offen", this._name(l[0], r)))}</b><small>${esc(tr("seit {0}", this._nSeit(this._s(l[0]).last_changed)) + (z ? `, ${tr("draußen sind es {0}", z[2])}` : ""))}</small></div></section>`;
    }
    // --- Fenster „Lichter“, „Rollläden“ und „Fenster und Türen“
    _nBaum(kind) {
      const all = this._nEtagen((r) => r[kind].length), flat = this._index.all.flatMap((r) => r[kind]), licht = kind === "lights";
      const oben = licht ? `<div class="s-ganz" data-k="ganz">${this._nAusk("*", flat)}</div>` : `<div class="s-roll s-ganz" data-k="ganz"><span><b>${tr("Ganzes Haus")}</b><span>${esc(this._nRollText(flat))}</span></span><div class="s-pf">${this._nPfeile("covers", "*", tr("Ganzes Haus"))}</div></div>`;
      return this._sheet(kind, BEREICH[kind], oben + all.map((g) => this._nTeil(g.name, licht ? `<div class="s-stapel">${g.rooms.map((r) => this._nRaumLicht(r, r.name).replace('data-k="alle"', `data-k="${esc(r.id)}"`)).join("")}</div>` : `<div class="n-gr">${g.rooms.flatMap((r) => r.covers.map((id) => this._nRollZeile(id, r.covers.length > 1 ? `${r.name}, ${this._name(id, r)}` : r.name))).join("")}</div>`, g.key)).join(""));
    }
    _nViewRaumteil(kind, id) {
      const r = this._index.rooms.get(id) || this._index.all.find((x) => x.id === id); if (!r) return this._sheet("teil", ["", ""], "");
      return this._sheet(`${kind}-${id}`, [r.name, "bulb"], kind === "lights" ? `<div class="s-stapel">${r.lights.map((x) => this._nLicht(x, r)).join("")}</div>` : `<div class="n-gr">${r.covers.map((x) => this._nRollZeile(x, this._name(x, r))).join("")}</div>`);
    }
    _nFenster() {
      const l = this._index.all.flatMap((r) => r.windows.map((id) => [id, r])), open = l.filter(([id]) => this._on(id)), zu = l.filter(([id]) => !this._on(id));
      return this._sheet("windows", ["Fenster und Türen", "window"], (open.length ? this._nTeil(tr("Offen"), this._nGr(open.map(([id, r]) => this._nFZeile(id, r, true)).join("")), "offen") : "") + (zu.length ? this._nTeil(tr("Geschlossen"), this._nGr(zu.map(([id, r]) => this._nFZeile(id, r, true)).join("")), "zu") : ""));
    }
    // --- Dieses Gerät
    _nAnpassen() {
      const house = this._config.view === "house", st = this._start(), go = (ic, a, at, re = "") => this._nZeile(ic, tr(a), "", { at, go: true, re });
      return this._sheet("anpassen", ["Dieses Gerät", "tune"], this._nGr(`<button class="n-tr" data-k="bell" ${this._nAt("bell")} role="switch" aria-checked="${this._bellOn()}"><span class="n-x"><span class="n-v">${tr("Dashboard-Gerät")}</span><span class="n-k">${tr("Klingelfenster, Töne und die Uhr im Ruhezustand")}</span></span><span class="n-schalter"></span></button>` + (this._bellOn() && this._bells?.length ? go("bell", "Klingel testen", this._nAt("belltest")) : "") + (this._bellOn() && this._tonArt("warn") !== "off" ? go("warn", "Warnton testen", this._nAt("warntest")) : "") + (house ? go("home", "Start", this._nAt("startopen"), st.mode === "room" ? this._index.rooms.get(st.room)?.name || tr("Hausansicht") : tr(st.mode === "last" ? "Letzter Ort" : "Hausansicht")) : "") + this._nZeile("spark", tr("Effekte"), "", { at: this._nAt("effects"), re: tr({ eco: "Sparsam", full: "Voll" }[this._fx.mode] || (this._eco ? "Automatisch (sparsam)" : "Automatisch")) }))
        + (house ? this._nTeil(tr("Als Aufgabe zeigen"), this._nWofuer() + this._nGr([["win", "Offene Fenster, Türen und Tore"], ["ger", "Geräte, die fertig sind oder Hilfe brauchen"], ["pfl", "Pflanzen, die Wasser brauchen"], ["tim", "Abgelaufene Timer"], ["akku", "Fast leere Akkus"]].filter(([k]) => k !== "pfl" || this._plants.length).map(([k, n]) => this._nFlip(`m:${k}`, tr(n))).join("")), "auf") : "") + `<p class="n-p">${tr("Stil, Hintergrund und was auf der Startseite steht, stellst du in den Karteneinstellungen von Home Assistant ein.")}</p>`);
    }
    // --- Warnungen: großes Fenster, danach Streifen, danach „Vorbei“
    _nVorbei() {
      if (!this._histDa) { this._histDa = true; try { this._hist = (JSON.parse(localStorage.getItem(ALARME)) || []).filter((x) => Date.now() - x.t < 6048e5); } catch { /* Speicher gesperrt */ } }
      const jetzt = new Set(this._alarms.filter((id) => this._s(id) && this._alert(id)));
      for (const id of jetzt) { if (!this._alarmAn.has(id)) this._alarmAn.set(id, Date.now()); this._vorbei = this._vorbei.filter((x) => x.id !== id); }
      for (const id of [...this._alarmAn.keys()]) {
        if (jetzt.has(id) || !this._s(id) || !this._ok(id) || this._s(id).state === "unknown") continue;
        const x = { id, t: Date.now(), text: tr(this._danger(id)[0]), name: this._name(id) }, gesehen = SEEN.has(id);
        this._alarmAn.delete(id); this._vorbei = [x, ...this._vorbei.filter((y) => y.id !== id)]; this._hist = [x, ...this._hist].slice(0, 10); this._almk = null;
        try { localStorage.setItem(ALARME, JSON.stringify(this._hist)); } catch { /* Speicher gesperrt */ }
        if (gesehen) setTimeout(() => { this._vorbei = this._vorbei.filter((y) => y !== x); this._schedule(); }, 10000);
        this._schedule();
      }
    }
    _nRang(id) { return domain(id) === "alarm_control_panel" ? 1 : this._s(id).attributes.device_class === "moisture" ? 2 : 0; }
    _nStreifen() {
      const l = (this._alarms || []).filter((id) => this._s(id) && this._alert(id) && !this._warn.includes(id)).sort((a, b) => this._nRang(a) - this._nRang(b));
      return l.map((id) => `<button class="s-streif ${this._nRang(id) === 2 ? "blau" : ""}" data-k="s-${esc(id)}" ${this._nAt("s-zeig", id)}>${icon(this._danger(id)[1])}<span><b>${esc(tr(this._danger(id)[0]))}: ${esc(this._name(id))}</b><small>${tr("Der Melder schlägt noch an. Verschwindet von selbst, sobald er ruhig ist.")}</small></span></button>`).join("") + this._vorbei.map((x) => `<section class="s-streif gut" role="status" data-k="v-${esc(x.id)}">${icon("check")}<span><b>${tr("Vorbei: {0}", esc(x.text))}</b><small>${esc(tr("{0} ist seit {1} wieder ruhig. Steht noch unter Hinweise.", x.name, this._time(new Date(x.t))))}</small></span>${this._nRb(this._nAt("s-vorbei", x.id), "close", tr("Schließen"))}</section>`).join("");
    }
    _nWarn() {
      const ids = [...this._warn].sort((a, b) => this._nRang(a) - this._nRang(b)), id = ids[0], rest = ids.slice(1), panel = domain(id) === "alarm_control_panel", dc = this._s(id).attributes.device_class, wasser = dc === "moisture", titel = esc(tr(this._danger(id)[0])), seit = tr("seit {0}", this._time(new Date(this._s(id).last_changed || Date.now())));
      const text = { smoke: "Bring dich und andere zuerst in Sicherheit und ruf dann die Feuerwehr.", carbon_monoxide: "Das Gas ist giftig und nicht zu riechen. Geht sofort ins Freie und ruft dort die Feuerwehr.", gas: "Kein Licht schalten, keine Flamme. Geht ins Freie und ruft dort Hilfe.", moisture: "Dreh den Wasserhahn zu. Steht das Wasser hoch, geh nicht hinein, bevor der Strom aus ist." }[dc] || (panel ? "Die Alarmanlage hat ausgelöst." : "");
      const mehr = rest.length ? `<div class="s-ausser">${rest.map((x) => `<div>${icon(this._danger(x)[1])}<span><b>${esc(tr(this._danger(x)[0]))}</b><small>${esc(this._name(x))}</small></span></div>`).join("")}</div>` : "", kams = this._nAlleKams().slice(0, 6), ok = `<button class="h1" ${this._nAt("warnok")} autofocus>${tr("Verstanden")}</button>`, cls = `s-alarm ${wasser ? "blau" : ""}`;
      if (panel && this._almk && kams.length) return `<div class="${cls}" data-k="kam"><div class="ai weit"><div class="s-kopfk"><div class="s-puls still">${icon("shield")}</div><div><h1>${titel}</h1><small>${esc(this._name(id))}, ${esc(seit)}</small></div></div><div class="s-alk ${kams.includes(this._almk) ? "eine" : ""}">${kams.map((k) => this._nKa(k).replace(/data-a="popup" data-v="n-kamera" data-x="[^"]*"/, this._nAt("s-kam", k)).replace("n-ka cam0", `n-ka cam0 ${this._almk === k ? "gross" : ""}`)).join("")}</div><div class="s-at">${ok}<button ${this._nAt("s-kam", "")}>${icon("close")}${tr("Kameras schließen")}</button></div>${mehr}</div></div>`;
      const hahn = wasser && Object.keys(this._hass.states).find((x) => x.startsWith("valve.") && this._ok(x) && !this._hass.entities[x]?.hidden && /haupt|main|princip|hoofd/i.test(`${x} ${this._name(x)}`) && /wasser|water|eau/i.test(`${x} ${this._name(x)}`)), hz = hahn && this._s(hahn).state, lampen = this._index.all.flatMap((r) => r.lights).length;
      return `<div class="${cls}" data-k="a-${esc(id)}"><div class="ai"><div class="s-puls">${icon(panel ? "shield" : this._danger(id)[1])}</div><h1>${titel}</h1>${text ? `<p>${tr(text)}</p>` : ""}<p class="wann">${esc(this._name(id))}, ${esc(seit)}</p><div class="s-at">${ok}${hahn ? `<button class="${this._armed === hahn ? "frag" : ""}" ${this._nAt("s-hahn", hahn)} ${hz === "closed" ? "disabled" : ""}>${icon("drop")}${tr(hz === "closed" ? "Wasser ist abgestellt" : hz === "closing" ? "Moment …" : this._armed === hahn ? "Nochmal tippen" : "Hauptwasser abstellen")}</button>` : ""}${panel && kams.length ? `<button ${this._nAt("s-kam", "alle")}>${icon("camera")}${tr("Kameras ansehen")}</button>` : ""}${!wasser && dc !== "gas" && !panel && lampen ? `<button ${this._nAt("s-alleslicht")}>${icon("bulb")}${tr("Überall Licht an")}</button>` : ""}</div>${mehr}</div></div>`;
    }
    // --- Klicks dieses Stils
    _nVorher(e) {
      const b = e.target.closest?.("[data-a]"), innen = this._root.contains(e.target);
      if (this._menue && !e.target.closest?.(".s-mm")) { this._menue = false; this._render(); return true; }
      if (!this._edit || !innen) return false;
      if (Date.now() - (this._movedAt || 0) < 300) return true;
      if (b?.dataset.a === "s-auge") { const k = b.dataset.v, i = k.indexOf("/"); this._setShow(this._nWeg(k.slice(0, i), k.slice(i + 1)) ? "always" : "never", k, true); return true; }
      return !["done", "reset"].includes(b?.dataset.a);
    }
    _nNeuKlick(a, v, x) {
      if (this._menue && a !== "s-menue") this._menue = false;
      switch (a) {
        case "s-menue": this._menue = !this._menue; this._render(); return true;
        case "s-rest": this._rest = !this._rest; this._render(); return true;
        case "s-ok": this._nErledigt(v); return true;
        case "s-undo": clearTimeout(this._fert.get(v)); this._fert.delete(v); this._render(); return true;
        case "s-giess": this._call("button", "press", { entity_id: v }); this._ran = v; this._render(); setTimeout(() => { if (this._ran === v) this._ran = null; this._schedule(); }, 2500); return true;
        case "s-auge": { const i = v.indexOf("/"); this._setShow(this._nWeg(v.slice(0, i), v.slice(i + 1)) ? "always" : "never", v, true); return true; }
        case "s-hoch": { const l = [...this._nReihe("s:werte", this._nZahlen().map(([k]) => k))], i = l.indexOf(v), j = i + Number(x); if (l[j]) { [l[i], l[j]] = [l[j], l[i]]; this._saveLayout({ ...this._layout, "s:werte": mergeOrder(this._layout["s:werte"] || [], l) }); } return true; }
        case "s-lack": this._nSetz(`lack:${v}`, x, false); return true;
        case "s-ohne": this._nSetz(`foto:${v}`, "", false); return true;
        case "s-roh": { const k = this._nAlle(`foto:${v}`) || ""; this._nSetz(`foto:${v}`, k.slice(0, -1) + (k.endsWith("r") ? "f" : "r"), false); return true; }
        case "s-vorbei": this._vorbei = this._vorbei.filter((y) => y.id !== v); this._render(); return true;
        case "s-histweg": this._hist = []; try { localStorage.removeItem(ALARME); } catch { /* Speicher gesperrt */ } this._render(); return true;
        case "s-zeig": SEEN.delete(v); this._warn = [v]; this._render(); return true;
        case "s-kam": this._almk = !v ? null : this._almk === v ? "alle" : v; this._render(); return true;
        case "s-alleslicht": { const l = this._index.all.flatMap((r) => r.lights).filter((id) => this._ok(id)); this._expect(l, true, 255); this._call("light", "turn_on", { entity_id: l, brightness_pct: 100 }); this._render(); return true; }
        case "s-hahn": if (this._confirmed(v)) this._call("valve", "close_valve", { entity_id: v }); return true;
        case "todo": (this._hakAt ??= new Map()).set(x, Date.now()); setTimeout(() => this._schedule(), 1650); return false;
        default: return false;
      }
    }
    _nZu() {
      this._popup = null; this._probe0 = null; if (this._sound === "probe") this._hush();
      if (!this._dlg.open) return this._render();
      if (matchMedia("(prefers-reduced-motion:reduce)").matches) { this._dlg.close(); return this._render(); }
      this._dlg.classList.add("n-zu"); clearTimeout(this._zuT); this._zuT = setTimeout(() => { this._dlg.classList.remove("n-zu"); if (!this._popup) this._dlg.close(); this._schedule(); }, 170);
    }
    _nPlatz() { this._spaeter = this._popup ? { popup: this._popup, t: Date.now(), da: false } : null; }
    _nWeiter(lock) {
      const s = this._spaeter; if (!s) return; if (lock) { s.da = true; return; } if (!s.da) return;
      this._spaeter = null; if (this._popup || !this.isConnected || Date.now() - s.t > 6e5 || s.popup?.kind === "n-kamera") return;
      this._popup = s.popup; this._render();
    }
    // --- Anordnen: Ein Abbild folgt dem Finger, die anderen rücken weich nach.
    _nWeich(typ, tun) {
      const l = () => [...this._root.querySelectorAll(`[data-zug="${typ}"]`)], alt = new Map(l().map((e) => [e, e.getBoundingClientRect()])); tun();
      if (!matchMedia("(prefers-reduced-motion:reduce)").matches) for (const e of l()) { const a = alt.get(e), b = e.getBoundingClientRect(); if (a && (Math.abs(a.x - b.x) > 1 || Math.abs(a.y - b.y) > 1)) e.animate([{ transform: `translate(${a.x - b.x}px,${a.y - b.y}px)` }, { transform: "none" }], { duration: 200, easing: "cubic-bezier(.2,.8,.3,1)" }); }
    }
    _nMerke(el) {
      const typ = el.dataset.zug, ks = (n, s) => [...n.querySelectorAll(s)].map((x) => x.dataset.k), set = (key, now) => this._saveLayout({ ...this._layout, [key]: mergeOrder(this._layout[key] || [], now) });
      if (typ === "bl") { const [a, b] = this._root.querySelectorAll("[data-col]"); return set(this._inRoom ? `cols:${this._nHier().id}:s` : "s:haus", [...ks(a, ":scope>[data-zug=bl]"), "|", ...ks(b, ":scope>[data-zug=bl]")]); }
      if (typ === "zl") return set("s:zeilen", ks(el.parentElement, "[data-zug=zl]"));
      const f = el.closest("[data-etage]"); set(`rooms:${f.dataset.etage}`, ks(f, "[data-zug]"));
    }
    _nZieh(e) {
      const h = e.target.closest?.(".s-griff"), el = h?.closest("[data-zug]"); if (!el || e.button || this._drag) return;
      e.preventDefault();
      const typ = el.dataset.zug, q = el.getBoundingClientRect(), dx = e.clientX - q.x, dy = Math.min(e.clientY - q.y, 60), von = [el.parentElement, el.nextSibling]; let x = e.clientX, y = e.clientY, da = true, zuletzt = 0;
      const g = document.createElement("div"); g.className = "wrap neu edit s-geist"; g.style.cssText = `width:${q.width}px;transform:translate(${q.x}px,${y - dy}px)`; g.append(el.cloneNode(true)); this.shadowRoot.append(g);
      this._drag = true; el.classList.add("zieht"); try { h.setPointerCapture(e.pointerId); } catch { /* egal */ }
      const setz = () => {
        if (typ === "bl" || typ === "zl") {
          let ziel = el.parentElement;
          if (typ === "bl") { const [a, b] = this._root.querySelectorAll("[data-col]"), ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect(); ziel = rb.x > ra.right - 5 ? (x > rb.x - 14 ? b : a) : y > rb.y ? b : a; }
          const l = [...ziel.querySelectorAll(`:scope>[data-zug="${typ}"]`)].filter((z) => z !== el), vor = l.find((z) => { const r = z.getBoundingClientRect(); return r.y + r.height / 2 >= y; }) || null, soll = vor || null;
          if (el.parentElement === ziel && (soll ? el.nextElementSibling === soll : !el.nextElementSibling)) return false;
          this._nWeich(typ, () => ziel.insertBefore(el, soll)); return true;
        }
        const t = [...el.parentElement.children].find((z) => { if (z === el) return false; const r = z.getBoundingClientRect(); return x >= r.x && x <= r.right && y >= r.y && y <= r.bottom; }); if (!t) return false;
        const l = [...el.parentElement.children]; this._nWeich(typ, () => t[l.indexOf(t) > l.indexOf(el) ? "after" : "before"](el)); return true;
      };
      const lauf = () => { if (!da) return; g.style.transform = `translate(${x - dx}px,${y - dy}px) scale(1.02)`; if (y < 80) window.scrollBy(0, -11); else if (y > innerHeight - 70) window.scrollBy(0, 11); if (performance.now() - zuletzt > 230 && setz()) zuletzt = performance.now(); requestAnimationFrame(lauf); };
      const move = (m) => { if (m.pointerId === e.pointerId) { x = m.clientX; y = m.clientY; } }, ende = (ok) => {
        if (!da) return; da = false; this._stopMove = null; if (ok) setz(); else von[0].insertBefore(el, von[1]);
        window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", weg);
        el.classList.remove("zieht"); const n = el.getBoundingClientRect(); g.animate([{}, { transform: `translate(${n.x}px,${n.y}px)`, opacity: 0.4 }], { duration: 180, easing: "ease-out" }); setTimeout(() => g.remove(), 170);
        this._drag = false; this._movedAt = Date.now(); if (ok && (el.parentElement !== von[0] || el.nextSibling !== von[1])) this._nMerke(el); else this._schedule();
      }, up = (m) => { if (m.pointerId === e.pointerId) { x = m.clientX; y = m.clientY; ende(true); } }, weg = (m) => { if (m.pointerId === e.pointerId) ende(false); };
      this._stopMove = () => ende(false);
      window.addEventListener("pointermove", move); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", weg); requestAnimationFrame(lauf);
    }
    _nSchub(griff, dir, key) {
      const el = griff.closest("[data-zug]"); if (!el) return; const typ = el.dataset.zug, k = el.dataset.k, sib = dir < 0 ? el.previousElementSibling : el.nextElementSibling;
      if (typ === "bl" && /Left|Right/.test(key)) { const [a, b] = this._root.querySelectorAll("[data-col]"), ziel = key === "ArrowRight" ? b : a; if (el.parentElement === ziel) return; ziel.append(el); } else if (sib?.dataset.zug === typ) sib[dir < 0 ? "before" : "after"](el); else return;
      this._nMerke(el); [...this._root.querySelectorAll(`[data-zug="${typ}"]`)].find((z) => z.dataset.k === k)?.querySelector(".s-griff")?.focus();
    }
  }

  const AUFNAHME = {
    "vibraphon":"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",
    "spieluhr":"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",
    "kalimba":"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80DE1AvoAf5eCEYAqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUU0LjCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/zQsSjAAADSAAAAACqqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUU0LjCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/zQMSkAAADSAAAAACqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTQuMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NCxKMAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTQuMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NAxKQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/80LEowAAA0gAAAAAqqqqqqqqqqqqqqqqqqqqqqqqqqpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/80DEpAAAA0gAAAAAqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUU0LjCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/zQsSjAAADSAAAAACqqqqqqqqqqqqqqqqqqqqqqqqqqkxBTUU0LjCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqv/zQMSkAAADSAAAAACqqqqqqqqqqqqqqqqqqqqqqqqqTEFNRTQuMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NCxKMAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq//NAxKQAAANIAAAAAKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=",
    "kalimba2":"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",
    "gitarre":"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LA3QFVFplDCbPb+c8oh9nKkMMV+RGrM4xTNyjKYmA3N8YmByRpXt82/1KP/zQsThE4minZ4D1g69y9dYvA4OwgB9JFSsoCYSmf9mISByyoVW8eDIyRvk4XA7PrNYqfUYYszy8GJPHYyag3caEJKmy9nSrar+t72c3fy1MdUpByboA+KaZWotqKDUoxUHoNhXelmoJv/zQMTuF4IyhDZ7CvaSuOVGw5rLBrRaQK3LU7Nlj6E/H2SstQNIT8ZpOiiYoDQpKSUpMoiSD+RUnCDY+h1kUMn9Y6T36Bm/1E6OE1GFjSOJf890qt1ZTjlAA/vhdqpRXKB5djLc6+16//NCxOsecoKpnnsWni7jyPo8Rvgxe2/DlBbxcqz6U332JB+Pf6y9JMPCf03my6Nml/T+r4hI2FVjkAQAWLlfzlLfwOJfQCwbT+v/b47l/E3GBglLQAP87bIpTB+L1iN1eh5dxC1uZe5C//NAxM0XCaqIHnpgkKOvhzWWta1rGsLIlyamd1iHWv4gLOzmZTnEheQnD5m9CKGfdDt4woUHjzo07j4kGerzyrOmom5LuAB8YmmTDl04r1QSFd71nDnqbE25snfRtUzaqlWpOntbvrH/80LEyxWqLpj+ecWKS2h0Uo7t4lxPUxAxWvh4tHMU3WqSepFXiAO3oiDf0t+BRc2jvr9syG6ipKpIFTVi29sAP86XOHuDOKZ/ueFEYF84kY1Suf+jtcLwWR5h14k26ZxeRjJ0jIG4ccD/80DE0BLZypj+S0sKcAFe+sgOAUHfxNZgpCIZi4u7//IuL3/y5b/+5hMaMMQQORvwVoycoj1yT+xjA+TzPMffx9tHwBGFBsAaaAB//+01X0mQbNXzrV5jDlmsSzrsM0WLDOE/4ejCRf/zQsTfFQIKsb56y2LhXwmKJi8kLOOTlUt0D01ouY/L6p/ZiVesa+avUSZLETGI5CBEOnfUQg+T5Uef4XpL3539SXQ19aFoKTNNKS/gAf5zI8i9WuLq8WLLtvEozooqC5/0XBT1dgnLm//zQMTnGinepj56E09BgbrDwq/0R20gdn1RRatUe88O47NX28ln+v9EhEP/4BCJlRH9Emf/1AuyLm92d+5+/kmASi4TCYMCYYDAUCgUAgohN4WJCEquHCAr0cXETgCZbeHojAG1r4hM//NCxNkWse6A9sPUnEHIi3+M6LaLlIcTdSv5fIQgxwc4ap///J0hpuVCXJ4ipwvf9YoDhEMGgW//lWCzUof//8KqFkxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxNoVcc62X09YAlVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80LE3xeBetJfkIECVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/80DEpAAAA0gBwAAAVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQ==",
    "klassisch":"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TP1qcsEQZrXU5M8wUcUUSSPmRmplfrrrr7K+XgARFw2IDliKdf+u/8Z/7P/zQsTlFCnKrl9PaAL/clV65ylrdt+AMtZ5kkmJ67COIAq1atMT2jK0xMVq2vT1VVV/VVAQFS/wE6DQMqBo8VBqJQVWCp1QdiI9Bbyp1QNcqCsqGoMhqDTyx6jxEGoNHodV+22A///ACf/zQMTwJZIqYZWZoACmn1Kaabf//kSqqDEVVVVdNNKoSVphiP//+qpMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxLQUUMauP8wYAlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NAxL4IgAGOWAhES1VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",
    "dreiklang":"//NAxAAPWS5MN0MQAAgHLePc+IWiIVAwMXAMDeIiE4AAMpznoc+QjZG//U7znO6BAAQoAAMD4fUD9H//DEu8u//xPD//6/Of+oMKThcKIATjkvA4kkkAiNGBwaVEc0ElkZaDAGDZaab/80LEHRuyAtpXiWgCSZLmYUIWTgxi+ShcNDAeJ00JQ1Jc3di8suuY/QQY2SuXn/koheiRRtbyKRubpodBk67pf/000EGfWm6CGcSCoK2VfAeUDB9GVLsdq1ud////rm4AA9AB4tAdsaP/80DEChWrZsW/02gCzRaNkbqQSRpJlkZ0IIhmiJJ1r6c2pJUzUwSTRJpKFr3W6tv/rRCDHia////5JvrmaSDkw82ybHiIUW///////6yhZ5uUf//Sb///zr2SNIgzQh+r0ASD54bvw//zQsQOF/Nmxl5k1L7LEKZLN1q1+Ml1rSPBGoXKNEF/RPIOyczRK6ZTRMyMK3XW//68O+S3/2+334dJ0liUQ0iLmFlJqioYwZBz0/2/////1FlEQqD45/7dtv///F5dcjKAEsIfi1Bqgv/zQMQKFsNmwl5k1L6GMDhxuK7LSO+tqmjizMkEPxUjy0HtunpNWuo7cjC3qoKR/+11hhxsf/+v78TicpnqaQlCcdKml1LlSguD70//////+o7zQZJ/X1t9v///F5euQD6QuzYFzIlP//NCxAoWO2a5njUO2hMoJOtKdAtc5+0GoTZhtZtVW2pSSSKCuy3nBpGKGxjMFf+vCAGIEX///78TiSSZjBKLj54+HDg2Gw2Fbkigd///////6hvx0Z//////8q6qYASQheOQAoWFhABX//NAxA0W22axvjUkpnL5COoA5ErapsiEpIOVstVbZgXUy+auyE1unJQhdLqS//WcCMheV///+/afHSfOGw5p06fKqkEj7uxkJh639X/////zpL+YH///////OvVqBAOQg9RsOaxm3SP/80LEDBc6vqW+ok/CYwQJY+msmC5QJksKNE2BLyDrxmy2OtlcwM2bPOZtSYbg71sqkbLr/t3SCE2DByf///vyIho0MTN4mF1nqtocmyKlBnr//////8Qh/iZ///8mbUADkQXWQBpGEkz/80DECxXKqq2+NQ6+msfrbcpK9wx95kEqILSzJ7HW1Fk8gk9VBDkoW0WszMv/a9SwiNCgj///78uXE43KEEWJ80waFS8iVDv//+hRTjj1VWa1mzd2ZAIl9VVugD6guq2KQNYCqi0t0P/zQsQOFDKmrZ41DtpoSMqKb25RCU8HUlLzra606OuyssEm7tQd1G39d6kwgDhQh///6PzpUXDo9MJjEWMeQkS4hKh3///+n//8wZ0f//5BSiIAEuQfcjCBFkEoD7+aRmPrv3y0Am1Civ/zQMQZE0K+tl41DtrR51s2OqvpspDj8V2WYnzyK3X/9UMlCgT///0fnzB3pMVKmUQqIQ7///////yga8q3//+QL6ADlQWryX7cWlldkQDaiEmaXg1kT4TsgtWddR1taSSLIqqWykZY//NCxCcUo2apvE0OvjZe93W/9S9UIAIMJf//+j9HZ55tdXllMHFEIx6f//////KDPif//////5RlKQAEdAOXhDCiQcjdx+g5hB58GnUEYtDllsvEytJFu6+WCmgkfTZlGa//3CQEKSP///NAxDAUK2ahvB0K2v/0+LEKJscWIhTJHMplCx3///////jA3xEf6//////GMk42iBLmF2qxaBiGdZNvgyCSXoL2tVCBqDEfnW1qRqVZaCuPohT63UydJ//UqNUGCv///T9KH2dyk0j/80LEOhQzZrJeNRTaho5awMlv///////KCnxgKf//v///5RpNxpASZhdusRR9Fbk4UKBYQNKTA4R1FEIHIOttzraB1FdffyUJJGr1f/qkaDCH///p7M7GqXIkVcoOGHSoI29f//////j/80DERRRDZq5eNRTajF/DAmrp/9f///lGLkZQFmgPbrGgMrG7SWvQCdfQfaNPg0egx23OtnSfVPoP/H4toJ2QQZNbf0VJKlwGFv///V66dRmydE2WZIEtTUURWX9f//////yUNPGsVP/zQsRPFLq+ql4JqBb/T/8hTkaIFtgPSrCS48s/M+JLgk2K144Ine8JQweX8stmhiZM1B61pqOCVKetn9WnrUmq0UwGHP///TyCVRyQ4gGhhkugfKeVGYel////////FwaeTB9j2o9//v/zQMRYFiLCpl5NFL6lLkjQFmgfSkErLBSM8UfBMEWDj9QC1NnAk/CppuWWzMylk1Z/43CkfQOmtIxofq9CGSAw4////KN2NIlcgTNMYiN3DA8VYQgqM///////+UBnhct///rVSciA//NCxFoVksKmXjUOvhJmH3IwdPKVfyeRjQbCpwgcXhk59JHZSX3vLLajzalb643C6pNGtHQ/1rfCAAM1///5xuYJbnjJOxm6aRIscMVi7G/6v//////j8Njx/d/8v/8mTjcAFmQfdkAY//NAxF8Ver6mXk6mwkgeHN6/DjqQ+zLBslgRRaXgirBj/XLLZeTRST/5KFRNFNFkkFmX9lqUkoIgAoh///843PGk8xmzmWboaDSbH8b/q+r///+1VXx+G95RP//////+WT8bQD4gKIT/80LEZBd7ZqpeG+hmilo+PtqUHGKLWGhYpwaHkGKs9sN1syRQ/qtH4nH1VtX/6lwgFwOPr///9G7UQjEupxiC6lJExob////pXTTJvbQSDPR///////GuI5IEdYOMSG3QYl/+5hrCmrv/80DEYhQ7ZpGeRUraOqtgaTwf/VyVbSTQdSSvqkoNmtalzFl/qU6qEJIgdJf///o3LHointIDV0QophqhUqH//////+jJwuMeUf//////yr0v0AOVBZ6FudL6K3SSemalIgiKy/daRv/zQsRsFStmmb41Dr7hARwWhaCa5Kts37upmcawxHZGro/6toSFAOHr///9R7qdQJR5AmwsKLA4rQ////////xCMeUb//////yrqk5GyBroF26wiRAuKTvpHaEpoHyZtQWEjYVH+WWzNf/zQMRzFQtmmbyoz8KyToP10GF0LZXtQX+tS1KVhIcFAv///2/Qj9AbgjkAzMUHdQkfX//////8rFbeXiN6qv+7Wb//+dctuNASaBZGIOMlziNcXXNC8ditneHNcJMwru8lW6PS7eNw//NCxHkVw2aqXqDbwj6FaYvdIxQ+zrQWpFQSTA4q////Qtx6SPyecytKnkSk5MLg7///////5UONxLGun6P/ky5I0BbqF2qwV5fd9v3uQMeXhJ3owiXCpPyy3W22t1bi8EkrufqRfsup//NAxH4VQr6eXl0U2lejCJIQL///9vNQuqklowJq3H8uIwd///////8qJvgjbX6rv/XVTkrYFuoXaoCiOHXy9TfBIOgukrZaaEioMk+WW1K1Mu3rF4HmKtnSUx/qXXq0YSKCo////bj/80LEhBOKuqpeNRS+4YaaR5lCijJR+57EQeB30+v/////yp78Kop/ruF1LEhAEtgfSrGrPds/+VAOTFQ9496oIC4VZrfLPMDRH6qXFYGItWnq/1u5gpQSPDZ///9S3aPCpnQsYYNyyin/80DEkRSiwqpeRRTaGyGRsIBn///////xOHvxEBKtnyTv/IIsSQAW1B9qsKQj/hRMpgDbL+EdLhWurGQRFhUdUuWeViVpPU161JD8N73//U6nUEShd///9Z7nnzuksvGZoYLPnDQ4YP/zQsSZFSq+pl41DtouiX///////86Np+Nw2//9f///zjVORtAXaCdysMWjY89S9nmB06cNqKkYQAwY7bneXkWWjUs2dT0xdCYpupb1rf/Z1IqCI4k////OlrqYLoSWBMcfMUBOGBgv///zQMSgFitmql4T6Gr/////+I4J+FYk9f/rv///lGVByNgXaBdyQHFQF7edLKFM5jGTcJAQZH8s9bs/lxFAzcpjUDzIsgZ6Kn/664TJDD///9bdc6XTqjh4vzJJ1lecMWF0/r////////NCxKIWI2auXqDVwvkaQvpHv//////LB5UtuIgW2BdWMHHOKZr3qUcIJRL91u4Z6FVdeWem72XZqndRHDZdddlf9VmwmYDg////W3K8tJis6oROYKIGvQeN////v//ei4VQ74zLf/////NAxKUVU2aqXimoTv//lGUoD2AKaE+X23/YzuitloHgaCcKlZHUKzzzMp7qp9Ihw2Ot9Tf/WgETsCxnS///62/Zi5ICyDIGo6IHScmGBQt///7Gr1+/TOY9pgf4n///5BUqOxAXVh//80LEqhSjZqZeoZXCdjG17or3SICVzGk9RrEtBkfyzytjar2qToQXkQYnIpv3f/7LUE+Ch///+dbmyaJyzvsXzBEr1rMhdEt////v/rbftYjCF8on/9v/yCoACRAOxh9uMLpf+RcbY5r/80DEsxQSvoT8qY/Cw7kz6TRTQZnblnm35otkjFZdckU3tpf/1qCZgKH////LLdQidWtElyrZtCgO7bKAVBe9X//////yYL/UgW/9//qqApQtECrgpRT/WswubLMkWXcyE8gyAs7KFP/zQsS9FIq+ql6i5QrWz/1sepUkCwSDpp27/9dZgDUnA5J///+v3NYWoES0mP/chraqQ8D70+v/////xcEfhgNthTXSakJUQBcwJq9R/X/+dA4B13hRhcVsitZioK/15AZQxpY9EUxVZP/zQMTGFBLCol6iW8L2zFdG/4MAn///PsbPPYFsdMMJDGoZ7+Iwc///b////oNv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",
    "fertig":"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",
    "tresen":"//NAxAAMUAaOX0EQAHK5vpIXYnQAOUAAIA+XeH85KRPlDigQ+XB8u/IfE7w/8h/ghwfB9///5Q5bBA5//4YV/n8/2ut211kbcbcAQBdnOS0eG4SPmLkhMb3jpWPCuYY0wTqcCpBoliL/80LEKR6T0v5fjzgDsDsdGAcDQseJY1FojCAbOp5Qwww1Eq0+lDHz5wPx5EXGpFn8/seaeYYjioHY9Slu/nn3+/UIKeyoiwfmP1//////6G+d8z//7GDBtP//KA1M1brr9pJKrZQBaan/80DEChXTNupfyFADdZFk14lx1x606CwdAvE6iJU4mUhMMdzW17rOo9swoPW3NRQtG//nILhNdTTbHHFHZB8Kw5Y1Lo67s//mkISRazf/36t7f//////+EgKVlte9akhsgARwkMKXTP/zQsQNF2M6zlxK2uu6tj4aZddzUbzVHjId1nf1FJHkR8H5Gp4nVRr9HRrskfQKxu//s4siKaorLyzU2PnRymZq4W8jPSXf5dMr/+oYhD/////////6z3/7AZwvPoWXe94RW2VsAANplv/zQMQLFsM61n4y2rqu14EMawMbMvdXZ89jtFEL6/8H5zVGOY5dJy6ruHXPFtviouJKBnL1v/1k4ddd0UkbpoHwdJbpLTNXbmRPt/6Ab4en/////////7f/rATK6Ztt3hGj16zABBKx//NCxAsV8zrSfmmbBkUnd1Xj+SpaaPrRMEUTYAsBXWh69szkUi1pHjpejsTq7/+syD6FIke/+y2DiftpJLXNg6ELr/nT1//TALokf/9T///////t/+ZAbDahktu1e3x0WAA/LVctZN4C//NAxA8Vgzq+XniaFwgI1K+sVA10+5ycJrKoI6SkkDBqQsDRkvX1M7DyMQ1K/+kthPR7Ls2pfmwTIof/QMv/1BsDq3/bqf+uyv////7f/sBLxebocttze/ptOAATnMfOMSiJEw2rSy//80LEFBPbOrpeO2D/goGur/aiy7JLs7rYdxYpL/s6BLj4EKl//USJG/VtOG4VMUX3/uRf/5Aj//+r/0l/////2/+ozARk+YHql229n/q1XQAAzaIs+j3KrbXwUAZrf6q3f1+pBv/1oE//80DEIBDLOsZeOFqGD4Jyp//1MUf+1RuGFf/6Df/WLpb////Wr6////7f/nAUBtRVcl1Ce3h1gALBtnVefNIRev/iMEX3SiXPP6n3dEUoSKe3/VCoIhbv/6FA19zrubuSj42i+1RgX//zQsQ3E5s6ulxQ26Ivp+kXn/+4jAvt///////////6INsjPSqS23N7enRRAANmOyTXVU0RzKN+Dgd/Z1Wte6bLn/Ax7t/7j1GoU1v/90i8W1JKsjZalJC4ba2f+d//UCiNv////ov/1P/zQMREE2s+ul5Rm0KX//V//TAmpTZdlo2zn/p1mgAdScybeYRJpZPBgNvo45A/m0Ef/C2zxEYGbP/0EzRMSK//9J3TTums6feqOIs1prdBn6H/5iE7KL///19du//UyH/+r/+oVElS//NCxFET8zrCXlGbCltqm3gsdQBO1jz9DVY13Zbb+DgbX0nmvVKcc7iBigNxc/+gmSA/jdb/93001K1XdSxrPddO79//zMFZEW3///9JJX/1Jf////RBbyx1TkkC13gjNYBsi91oMjXu//NAxF0TYz6yXlDbCrv/xUbONiMj376+3BSvbHkKBXcFQug62/9A6VC6ZW//dlzV/7ZNfsYqT+v/9QdDb/1dS/97LdJf/r////+mC0lNlpdRs//srFoAHDHWxqmmfOrqvgwIArJrw7T/80LEahQ7Pq5ealruP9/AtmT41LqDNi274XM1KU37JRRKB0IEb/+2c+h5y+Y9J7P///iCLf//7/5jt/1////+gVpN2TB/ahkWAAQtOnPojJRdKfBEEByVgTQKpRmbwxtDPcKf9XtU6BX/80DEdRNzNsZeU9TuhaQZRkj///1ot5z2Q///1ihyR////+6/+r////7l0AkRUXwqTksqd3g1egAOnGzo1DXP8PwoI+uv01O6nVL5mqTwrSEks9/smgPcmCJS//dNupBPWf1MS5Y9yv/zQsSCEqM6jl5Q5QlE4kn+j/+4FELW//f6b/9u31f////piYm9CbUgF3IwGQATdB0QTcs2wPXiVCqX7r31L690LHR8kuy//qMwgQFvJ8l2/9/T9H876rf//rOBCQaH/v6q+39n/6v////zQMSTE+s6ql4oWhb/6yUArgmLqJb9+5/6v38gBeZr3aH7HWIJ41BCfbTR79795ibf/1FYqCdrP//q6vrOJ1MPUjq2ZTq9P/+PMXv/1////9Tf////WE3KNXbbs3v8fl6gGNVhZ2KT//NCxJ4SuzqCXlhmFZrasf4uCt/tV/Xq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fvpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqrv+GCSi2SQAqMd1WicZW/vb8XYsaWv/H87pze11/OsWkFw1o//qb7/80DE3w7CEopeMFpOr9v63Vo//X6wmIa//9et3//9FUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVqv29wSxuAFs3bNhYGo85t5+GERev7/er/W/U6qV1VF8cAswfkW//Uzr/0XV01f/zQsTiD6ISbl6IVaQrJfet00Xb/UyhwByRXZ/1+v/9SkxBTUU0LjCqqqqqqqqqqqofpAyWDbWUAQN0ilIPs0atdR6vh3xA/1+p9l6lrtrb11dTsZkYE+J2Ytf+cx6nXNn/Pbo7oLj22v/zQMTeDloOib6YWwrz3P5vqYAEGHof97/v8l//7laaTEFNRTQuMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/X5BLI4BCFDVSzLVTNEsr/B0O/X6/bKP7ttfS9FEoMQUI3//t+2J//NCxOUQWg6BnnhaFrO9w0r8+xvX9Ydyz//V9v//fbTVTEFNRTQuMFVVVVVVVVVVVVVVVW25IBbsP/tgBNDtZFFq7MtNl1dXxujF/V6vWv7+1ar/TYtjpCgMkf/kyZZNkdU02QlbSzNb//NAxO8SohJpvkROvGWvZwDR0IGx37K17m9vy3yW+xRMQU1FNC4wqqqqqqqqqqqqqnJJI1babtrgZHXsTpCI7Fqzr2DEO/dP+9t0VPrZUPMV2UWiANX/+pzetlot0Y+r1LKmjL9tt2j/80LE3w7KEoWeUJumeEQs6EQ8fJXUNwtPiv+v9jL69NWW22p7Zvf74AVGx8VUTxy5GuhieZo8zBEuhcrcRQdO3HlY1Hb285WOVzTj/7Ipo8kWArynzX//Gki1Ei1onWic6NMOIgSyIpP/80DE7BH6EnZeiFWgCS4SImJGlLJFoEi4SNjKfNBVEjdROtRz5TbLbLfHbXbZbafNf1LTRqNPlPc1aJ2opSSUqhlv8v74lUxBTUUFpAP0CXb8CFjRoKiyDQ8Uvird/qZqF/4sL/LmXf/zQsTuEooSnl5IVDL/FOKi16xT//1C7JYWFf/xTiotrUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMT/IHLupl5hzNdVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//NCxNQMMAYBvghEAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV",
    "melder":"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n8nI//3O7//f/2UbCMMAcEZVGurp9fUq53/1f/u+W//+RUxBTUU0LjBVVVVVVVVVVVVVVVVVVQrt9rZs1v5gvco62zTZcuXib/E/Zr//9f/x//NAxJkOsWKGXgpU6kfgacFHfX/4LJy+r/7UMlf//pVMI4ThYA+PHMK5dKZJmbpso+vXRahrsy9Fkdv2dJuz3v11L9SqX9FRqgQQphjIB4wQSFAFMVoTRMGpSZdPUxanrf9K78iFm1X/80LEuQuxZpZeCd+C8isjLiZC8gIgYqqnZ/EJhTVorGpMQU1FNC4wqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqBcvu1ure+2AO32st6zlVlf4T+/b/v/+///UkRTwI+OH/80DE0QshXpJeCJNmnlP9H7LhhflJm5m//bFb///cmkxBTUU0LjCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqoFS667bQ76YCBtUZOamalyD1nJN35+cps/6/L/6LR4F//zQsT+FqqyMDaYRcjCH/r9zXuig5NWL/v5H8j//gBltUxBTUU0LjBVVVVVVVVVVVVVVVVjpB6g9hhZmRQa6y5It/beszXZvRiN+vmL8p9ykX61t/31LSUdEIgizA2qAMDkwWimfcw7d//zQMTXDKFmhl44Wl633qtnrCImfj/+Ymlqd/XqGUa1TEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQpbt9//VvtgF7SF7pr3jHn+7q5FKX69Fz////NCxNcM2VqCXjhantZxpAJIQFn/Rp/9W9f+3176//6VTEFNRTQuMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQlNttttHvtgGu9tt9X9Eed+T/9+z/PL//NAxOwR4XIwVMhofP//yaQDrH/9/luH2f/9Pso//6VMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUJuS27bWbf4ByKPeupKPXPzcclHB7ZFP1+p//7RcBkGG/If+n/80LE0QthYo5eEFSejnNZ2Ey6nP7WGCZSfNuTe6zfWtVMQU1FNC4wVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVQWr/kBcloDCgVLD3HSKFXkk7pVd51lflluO/8KjP+W+VU+3+u38sp//80DEzgpxXopeOFi+DpMqMPBpBZbjxErewkWnTpEkpUxBTUU0LjBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQsTbDdFakl4IWL5VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVf/zQMTfDqAKWZ4QRAJVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV"
  };

  if (!customElements.get("raum-dashboard-card")) customElements.define("raum-dashboard-card", RaumDashboardCard);
  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === "raum-dashboard-card")) window.customCards.push({ type: "raum-dashboard-card", name: "Nordlicht", get description() { useLang(document.querySelector("home-assistant")?.hass); return tr("Baut das Dashboard für einen Raum oder das ganze Haus automatisch."); }, preview: false });
})();
