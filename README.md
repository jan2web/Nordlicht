<p align="center"><img src="https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/logo.svg" width="120" alt="Logo"></p>

# Nordlicht

**English** · [Deutsch](https://github.com/jan2web/Nordlicht/blob/main/README.de.md)

A Home Assistant card that builds your dashboard for you. Pick a room and it finds the lights, switches, blinds, heating and sensors in it. Assign a new device to the room and it shows up by itself.

![House view with all rooms](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/house.png)

The card follows the language set in Home Assistant: German, English, French and Dutch. Everyone else sees English.

## Features

- **Room view:** every device in a room, sorted into lights, switches, blinds, gates, climate, windows and detectors.
- **House view:** all rooms by floor with temperature, lights, blinds and windows. Solar, weather and fitness values are optional.
- **Cameras:** up to four pinned cameras appear right in the house view, all others are one tap away.
- **Robots:** robot vacuums and lawn mowers with status and battery; start, pause or send them to the dock.
- **Music and TV:** speakers and TVs with picture, title, playback, volume and source. What is playing also appears in the house view.
- **Locks and alarm system:** lock with one tap; unlocking, arming and disarming need a second tap. If a code is needed, Home Assistant asks for it in its own window.
- **Alert window:** smoke, gas, carbon monoxide, water or a triggered alarm system opens a large red window, which you can turn off for each detector. Rain sensors of weather stations are left out. It only appears on an open dashboard and does not replace a smoke alarm.
- **Notices:** the status area shows devices that have been completely unavailable for at least 15 minutes, and available updates.
- **Appliances:** washing machine, dryer and dishwasher with remaining time (Home Connect, Miele, LG ThinQ, SmartThings, Whirlpool, Electrolux).
- **Dashboard device:** turn this on for a wall tablet, for example. Only there do the doorbell window and small pop-ups appear, for a finished washing machine or an unavailable device. Phones and computers stay quiet.
- **Idle screen:** if nobody touches a dashboard device for 5 minutes, it shows a large clock with date, weather, the next event and running appliances. A tap brings the dashboard back. Doorbell and alerts always come first. You can change the time or turn it off. Temperature and humidity can come from your own sensors, and at night the clock can turn dimmer or red.
- **Sounds:** dashboard devices can play a sound when the doorbell rings, an alert appears, an appliance is done or another notice appears. Browsers allow sounds only after the page has been tapped once. Kiosk apps often have a setting such as "autoplay" for this. The doorbell, alerts and the other sounds each have their own volume. **Tip:** set the tablet itself to full volume and adjust the rest in the card. Alerts are then loud and everything else is as quiet as you like.
- **Door opener:** the doorbell window can show an "Open door" button, the second tap confirms. A button, a script or a lock works best. The card turns a switch off again after a short time. If the device fails at that very moment, the switch stays on, so limit the time at the relay itself if you can.
- **Climate:** heating, temperature, humidity, CO₂ and particulates of all rooms in one overview. Change mode, preset and fan speed right in the card.
- **Blind position:** swipe across a blind to open it halfway, for example. This works if it can move to a set position. Gates are left out.
- **Fans and humidifiers:** tap to switch, swipe to set the speed or target humidity. The button next to it opens more modes.
- **Timers and settings:** timers, option lists, number values and times appear in their room. Running timers also show in the house view, and dashboard devices tell you when one has finished.
- **Lamp colour:** lamps with colour or adjustable white have a palette button in the room view. Pick from the colour wheel or enter a value such as `#FF8800`. Six favourites apply to all devices in the house, only administrators can change them.
- **History curves:** temperature and air values show a fine curve of the last 24 hours in the room view. You decide which devices get one.
- **Forecast:** the next day is shown below the weather. Tap it to see the coming hours and days.
- **Energy today:** yield, use and grid import since midnight. The values come from the Home Assistant energy dashboard or are calculated from your power sensors.
- **People:** shows who is at home, if you want it to.
- **Events and lists:** the next events from your calendars, and shopping lists to tick off and add to, for example from Bring. Lists that support details show them, and you can edit them, such as the quantity. Shopping lists get a shopping cart, all other lists a checklist. You choose how much is shown: only the next event, five events or a whole month; lists with their items or just the count.
- **Doorbell:** when someone rings, a large window shows the doorbell's live video, or single pictures if the camera has no video stream. You turn it on separately on each device. It only appears while the dashboard is open and the screen is on, and it makes no sound.
- **Cars:** charge or fuel level, range, lock and climate. The card finds common car integrations by itself, such as Tesla, VW, Audi, Škoda, BMW, Mercedes, Hyundai/Kia, Volvo, Renault and Ford. Only checked with simulated data so far, feedback is welcome.
- **Scenes:** every room shows its scenes in a section of its own. One tap starts them. The card only asks if gates, doors, locks or the alarm system are part of the scene.
- **Quick access:** your own buttons for scenes, scripts and devices.
- **Reduced effects:** if a device cannot keep up, the card turns off effects there by itself.
- **Lights that remember:** turn all lights off with one tap, and bring back the same ones at the same brightness with the next.
- **Quick controls:** tap to switch, double-tap for 100 %, swipe to dim.
- **Your order:** drag rooms, sections and devices to where you want them, right on the dashboard.
- **Only what you want to see:** while arranging the house view, tap a section, a tile or a room and choose “Always”, “Only when it matters” or “Never”. “Batteries”, for example, then only appears when one is almost empty. This applies to every device in the house. Alerts still appear.
- **Start where you like:** each device opens the dashboard where you were last, in the house view or always in the same room. Set it next to “Effects”.
- **Swipe windows away:** on phones and tablets, swipe a window down to close it.
- **Your look:** use your own picture, a gradient or an animated background. Icons you chose in Home Assistant are used too.
- **Protection against slips:** gates, scripts and start buttons need a second tap. A quick double tap does not count. You can choose more devices that always ask.

| Room view | On the phone |
|---|---|
| ![Room view](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/room.png) | ![Phone view](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/phone.png) |

The pictures show a made-up home.

## Installation

Nordlicht is installed through the Marketplace, which is built into Home Assistant since version 2026.11.

[![Open Nordlicht in the Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=jan2web&repository=Nordlicht&category=plugin)

1. Click the button, then install "Nordlicht".
2. Reload the page in your browser.

<details>
<summary>Without the button</summary>

1. Go to Settings → Marketplace and choose "Add from link".
2. Enter `https://github.com/jan2web/Nordlicht` and choose "Dashboard" if you are asked for the type.
3. Install "Nordlicht" and reload the page.

If Home Assistant doesn't find the card, go to Settings → Dashboards → ⋮ → Resources and add `/local/community/Nordlicht/raum-dashboard.js` as a JavaScript module.

</details>

<details>
<summary>Older Home Assistant with HACS</summary>

1. In [HACS](https://hacs.xyz), open ⋮ → "Custom repositories".
2. Add `https://github.com/jan2web/Nordlicht` with the type "Dashboard".
3. Search for "Nordlicht", install it and reload the page.

I have only tested the card with Home Assistant 2026.12.

</details>

## Setup, step by step

**1. Assign your devices to rooms.** The card only shows what has an area in Home Assistant. Go to Settings → Devices & services, open a device, tap the pencil and choose its area. You manage the rooms themselves under Settings → Areas.

**2. Sort the rooms into floors** (optional). The house view groups the rooms by floor. You set the floors on the same page as the areas.

**3. Create a dashboard.** Go to Settings → Dashboards, add a new empty dashboard and open it.

**4. Make the view full width.** Tap the pencil at the top right, edit the view and choose "Panel (single card)" as its type.

**5. Add the card.** Tap "Add card", search for "Nordlicht" and choose "Whole house" or "One room" with the room you want.

**6. Check the result.** Look whether everything landed in the right place before you use it every day. The card controls real devices, including blinds, heating and gates.

That is all you need. Cameras, quick access, solar, weather, fitness and the background are optional. You find them in the card editor under "Personalise".

> [!TIP]
> Start with the house view. It opens every room with one tap, so you don't need a separate dashboard for each room.

<details>
<summary>Prefer YAML?</summary>

```yaml
type: custom:raum-dashboard-card
view: house
```

For a single room:

```yaml
type: custom:raum-dashboard-card
view: room
area: living_room # the ID of your area
```

</details>

## How to use it

| What you want | What you do |
|---|---|
| Open a room | Tap its tile in the house view |
| Turn a light on or off | Tap it. Dimmable lights come back at their last brightness. |
| Full brightness | Double-tap a dimmable light |
| Dim | Swipe left or right on the light |
| All lights off | Tap "All lights off", or the round button on a room tile for just that room |
| Same lights back on | Tap the same button again. For the whole house, a second tap confirms. |
| Move blinds | Use the arrows, the square stops them |
| Set a blind to a certain position | Swipe left or right on the blind |
| Start a timer | Tap it. Another tap pauses it, the cross cancels it. |
| Change the heating | Tap plus or minus |
| Open a gate, start a script | Tap twice: the first tap asks, the second one confirms |
| See all lights, blinds or batteries at once | Tap the coloured button in the house view |
| See all cameras | Tap "Cameras" in the house view |
| Start a mower | Tap start twice, the second tap confirms |
| Make this device a dashboard device (doorbell window and pop-ups) | Tap the move icon (or the sliders icon without administrator rights), then "Dashboard device: Off". "Test doorbell" and "Test pop-up" show both as a trial. If Home Assistant reports kiosk mode, it is on by itself |
| Unlock a car | Tap "Unlock" twice, the second tap confirms |
| Change the effects on this device | Tap the move icon (or the sliders icon without administrator rights), then "Effects": Automatic, Reduced or Full |
| See live video | Tap the camera picture |
| See details or a chart | Tap a sensor or value, or hold down a light or switch |

### Changing the order

1. Tap the cross with the arrows at the top.
2. Drag the tiles by their handles. With a keyboard, use the arrow keys on a handle.
3. Tap "Done". "Reset" restores the automatic order.

On wide screens, the card spreads the blocks of a room across the columns so that few gaps remain. If you don't like the result, drag a block by its handle into another column. The card remembers your arrangement for each number of columns, so a monitor and a tablet can differ.

The order applies to all users, and only administrators can change it. Older versions of Home Assistant can only save it per user. Rooms stay on their floor and devices in their category. Other open devices show the new order after a reload.

### Sounds on speakers

The card plays sounds only on the dashboard device itself. For speakers in the house, use an automation in Home Assistant. It also runs when no dashboard is open. Put the sound file into "My media" under "Media" and adjust the names:

```yaml
alias: Doorbell on speakers
triggers:
  - trigger: state
    entity_id: event.front_door_bell
    not_from: ["unavailable", "unknown"]
    not_to: ["unavailable", "unknown"]
actions:
  - action: media_player.play_media
    target:
      entity_id: [media_player.kitchen, media_player.hallway]
    data:
      media_content_id: media-source://media_source/local/doorbell.mp3
      media_content_type: music
      announce: true
```

To ring only where someone is, replace the part under `actions:` and repeat it for every room with a presence sensor:

```yaml
  - if:
      - condition: state
        entity_id: binary_sensor.kitchen_presence
        state: "on"
    then:
      - action: media_player.play_media
        target:
          entity_id: media_player.kitchen
        data:
          media_content_id: media-source://media_source/local/doorbell.mp3
          media_content_type: music
          announce: true
```

`announce` interrupts playing music only briefly. Not every speaker supports it; leave the line out if yours doesn't.

### Something missing?

| Problem | Solution |
|---|---|
| A device doesn't appear | Check that it has an area and isn't hidden in Home Assistant. Settings and diagnostic values are left out on purpose. |
| A device is in the wrong category | The category follows the [device type](#how-devices-are-sorted). |
| An unwanted device appears | Add it in the card editor under "Never show these devices" |
| The arrange button is missing | Only administrators see it |
| An update doesn't show up | Reload with Ctrl + F5, or close the app completely and open it again |
| It stutters on an old tablet | Choose a picture or gradient instead of an animated background |

## Options

### General

| Option | Meaning |
|---|---|
| `view` | `room` for one room, `house` for the whole house |
| `area` | The room, only for `room` |
| `title` | Your own title |
| `hide` | Devices that should never appear (list) |
| `hide_areas` | Rooms to leave out of the house view (list). Their devices still count in the summaries and for "all lights off". |
| `hide_greeting` | `true` hides the greeting with the user's name |
| `soft_look` | `true` makes cards more transparent and colours paler, with less contrast |

### House view

| Option | Meaning |
|---|---|
| `solar` | Solar power sensors (list) |
| `grid_import`, `grid_export` | Power from and to the grid |
| `battery_soc`, `battery_charge`, `battery_discharge` | Home battery level, charging and discharging |
| `hide_energy` | `true` hides today's energy |
| `outdoor_temperature`, `outdoor_humidity`, `wind`, `rain` | Weather sensors. If not set, the card uses the Home Assistant weather forecast, except for rain. |
| `weather` | Weather service for weather and forecast, if you have several |
| `hide_forecast` | `true` hides the forecast |
| `cameras` | Pinned cameras (list, up to 4). The small pictures refresh about every 30 seconds while they are visible. |
| `hide_cameras` | `true` hides the cameras in the house view |
| `buttons` | Your own quick access buttons (list): scenes, scripts, buttons, lights, switches, fans, timers, option lists and number values |
| `hide_light_color` | `true` hides the lamp colour button |
| `hide_climate_mode` | `true` hides the climate mode button |
| `hide_cover_position` | `true` turns off swiping for blinds |
| `hide_helpers` | `true` hides timers, option lists, number values and times |
| `no_balance` | `true`: blocks in a room keep a fixed order instead of filling the columns evenly |
| `charts` | History curves in the room view: `air` (temperature and air values, default), `all` (all readings), `pick` (only `charts_on`) or `off` |
| `charts_hours` | Period of the curves in hours: 6, 24 (default) or 72 |
| `charts_on` | Always show these devices with a curve (list). They get their own tile in their room. |
| `charts_off` | Never show these devices with a curve (list) |
| `always_ask` | Devices that always need a second tap (list), for example a gate set up as a switch |
| `buttons_direct` | `true` starts scripts and buttons without asking too. Scenes only ask if they contain gates, doors, locks or the alarm system. |
| `warn_off` | Detectors or alarm systems that should not open an alert window |
| `warn_more` | More detectors with an alert window (`binary_sensor` entities) |
| `hide_warnings` | `true` turns the alert window off completely |
| `no_popup_done` | `true`: no pop-up when an appliance is done |
| `no_popup_timer` | `true` turns off the pop-up for finished timers |
| `no_popup_offline` | `true`: no pop-up for unavailable devices |
| `no_swipe_close` | `true`: windows don't close by swiping down |
| `popup_updates` | `true`: pop-up for new updates (off by default) |
| `idle_temperature`, `idle_humidity` | Sensors for temperature and humidity on the clock |
| `night_mode` | Clock at night: `off` (default), `dim` or `red` |
| `night_from`, `night_to` | Night hours, default `"22:00"` to `"06:30"` |
| `night_switch` | Optional: a switch or helper that controls the night instead of the times |
| `sound_bell`, `sound_warn`, `sound_done`, `sound_notice` | Sound for doorbell, alerts, finished appliances and other notices: `off` (default), `ding`, `gong`, `melody`, `soft` or `alarm`, for the doorbell also `own` |
| `sound_bell_file` | Own sound if `sound_bell` is `own` |
| `sound_bell_volume` | Doorbell volume in percent, same as `sound_volume` if not set |
| `sound_warn_volume` | Alert volume in percent, default 100 |
| `sound_volume` | Volume of the other sounds in percent, default 70 |
| `sound_quiet` | `true`: at night only alerts make a sound |
| `idle_after` | Minutes without a touch until the clock appears on dashboard devices: `"1"`, `"2"`, `"5"` (default), `"10"`, `"30"`, or `"0"` for never |
| `offline_off` | Devices that are never reported as unavailable, such as a printer that is usually off (list of device IDs) |
| `hide_offline`, `hide_updates`, `hide_machines` | `true` hides unavailable devices, updates or appliances |
| `show_people` | `true` shows who is at home |
| `people` | Show only these people (empty: everyone) |
| `calendars` | Calendars whose events are shown |
| `calendar_view` | `list` (next five events, default), `full` (the same five with location), `next` (only the next event) or `month` (whole month) |
| `lists` | Shopping and to-do lists (`todo` entities) |
| `shopping_lists` | Lists to show as shopping lists. Lists from Bring and similar services, or with "shopping" in the name, are recognised on their own |
| `list_view` | `items` (with items, default) or `count` (only the count) |
| `hide_media` | `true` hides playing devices in the house view |
| `doorbells` | More doorbells that are not found automatically (list of `event` or `binary_sensor` entities) |
| `door_openers` | Door openers in the doorbell window (list of buttons, scripts, locks or switches) |
| `door_seconds` | A switch turns off again after this many seconds, default 5 |
| `door_direct` | `true`: open with the first tap |
| `door_in_house` | `true`: door opener also in the quick access of the house view |
| `doorbell_camera` | Camera for the doorbell window if it is not part of the same device as the doorbell |
| `cars` | More cars that are not found automatically (list of device IDs, easiest to pick in the card editor) |
| `hide_cars` | `true` hides the cars in the house view |
| `status` | More devices for the status area (list) |

### Fitness

| Option | Meaning |
|---|---|
| `fitness` | Fitness sensors (list). They may be hidden in Home Assistant. |
| `fitness_place`, `fitness_area` | House view only: `house` (default), `room` or `both`, and the room |

Anyone who can open the dashboard can see these values.

### Background

| Option | Meaning |
|---|---|
| `background` | `default`, `image`, `gradient`, `aurora`, `silk`, `rays`, `waves`, `points` or `christmas` |
| `background_image` | Upload a picture or give its address, for example `/local/picture.jpg` |
| `background_color_1` to `background_color_3` | Two or three colours for the gradient and all animated backgrounds except `christmas` |
| `background_angle` | Direction in degrees, for `gradient` and `silk` |
| `background_speed` | Speed in percent, 0 to 300 |
| `background_strength` | Brightness of `aurora`, `silk`, `rays` and `waves` in percent, 20 to 200 |
| `background_dim` | Dimming in percent. If not set, the card picks a value that keeps text readable. |

Animated backgrounds need more computing power. On older wall tablets, a picture or gradient is the better choice.

## How devices are sorted

| Device type in Home Assistant | Category |
|---|---|
| Light | Lights |
| Switch, outlet, fan, humidifier, button, script | Outlets and switches |
| Shutter, blind | Blinds |
| Garage door, gate | Gate |
| Heating, indoor air, batteries | Climate |
| Window and door sensor | Windows and doors |
| Motion, smoke, water | Detectors |
| Scene | Scenes |
| Car (all its values) | Cars |
| Camera | Cameras |
| Robot vacuum, lawn mower | Robots |
| Washing machine, dryer, dishwasher, oven | Appliances |
| Media player (TV, speaker, receiver) | Music and TV |
| Door lock | Locks |
| Alarm control panel | Alarm system |
| Valve, siren | More devices |
| Timer, option list, number value, time | Timers and settings |

A blind counts as a gate because of its device type or because its name ends in "gate" or the German "tor". Hidden devices, settings and diagnostic values are left out.

## Privacy

The card only talks to your Home Assistant. The one exception: if you use an internet address for the background picture, your browser loads it from there. The order and the last light states are stored in Home Assistant and in your browser.

## About this project

This is a hobby project that started in my own home. **The code and this description were written with AI** (Claude by Anthropic). I decide what goes in and use the card at home myself.

So far it has only been tested in my own Home Assistant (version 2026.12), so yours may behave differently. It comes without a warranty.

Found a bug or have an idea? [Open an issue](https://github.com/jan2web/Nordlicht/issues). Please remove private details such as names and addresses from texts and screenshots first. I look after this in my spare time, so a reply can take a while.

## License

[MIT](https://github.com/jan2web/Nordlicht/blob/main/LICENSE): you may use, change and share the card freely.
