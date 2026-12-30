[Back to the overview](../../README.md) · [Features](features.md) · [Setup and use](setup.md) · **All options** · [Deutsch](../../docs/de/optionen.md)

# All options

Almost everything can be set in the card editor under "Personalise". This page helps if you prefer YAML or want to know exactly what a setting does. All options are optional.

## General

| Option | Meaning |
|---|---|
| `view` | `room` for one room, `house` for the whole house |
| `area` | The room, only for `room` |
| `title` | Your own title |
| `hide` | Devices that should never appear (list) |
| `hide_areas` | Rooms to leave out of the house view (list). Their devices still count in the summaries and for "all lights off". |
| `hide_greeting` | `true` hides the greeting with the user's name |
| `soft_look` | `true` makes cards more transparent and colours paler, with less contrast |
| `always_ask` | Devices that always need a second tap (list), for example a gate set up as a switch |

## Lamps, climate and history curves

| Option | Meaning |
|---|---|
| `hide_light_color` | `true` hides the lamp colour button |
| `hide_climate_mode` | `true` hides the climate mode button |
| `hide_cover_position` | `true` turns off swiping for blinds |
| `hide_helpers` | `true` hides timers, option lists, number values and times |
| `no_balance` | `true`: blocks in a room keep a fixed order instead of filling the columns evenly |
| `charts` | History curves in the room view: `air` (temperature and air values, default), `all` (all readings), `pick` (only `charts_on`) or `off` |
| `charts_hours` | Period of the curves in hours: 6, 24 (default) or 72 |
| `charts_on` | Always show these devices with a curve (list). They get their own tile in their room. |
| `charts_off` | Never show these devices with a curve (list) |

## Solar and weather

| Option | Meaning |
|---|---|
| `solar` | Solar power sensors (list) |
| `grid_import`, `grid_export` | Power from and to the grid |
| `battery_soc`, `battery_charge`, `battery_discharge` | Home battery level, charging and discharging |
| `hide_energy` | `true` hides today's energy |
| `outdoor_temperature`, `outdoor_humidity`, `wind`, `rain` | Weather sensors. If not set, the card uses the Home Assistant weather forecast, except for rain. |
| `weather` | Weather service for weather and forecast, if you have several |
| `hide_forecast` | `true` hides the forecast |

## Quick access and status

| Option | Meaning |
|---|---|
| `buttons` | Your own quick access buttons (list): scenes, scripts, buttons, lights, switches, fans, timers, option lists and number values |
| `buttons_direct` | `true` starts scripts and buttons without asking too. Scenes only ask if they contain gates, doors, locks or the alarm system. |
| `status` | More devices for the status area (list) |
| `hide_offline`, `hide_updates`, `hide_machines` | `true` hides unavailable devices, updates or appliances |
| `offline_off` | Devices that are never reported as unavailable, such as a printer that is usually off (list of device IDs) |

## Cameras, doorbell and door opener

| Option | Meaning |
|---|---|
| `cameras` | Pinned cameras (list, up to 4). The small pictures refresh about every 30 seconds while they are visible. |
| `hide_cameras` | `true` hides the cameras in the house view |
| `doorbells` | More doorbells that are not found automatically (list of `event` or `binary_sensor` entities) |
| `doorbell_camera` | Camera for the doorbell window if it is not part of the same device as the doorbell |
| `door_openers` | Door openers in the doorbell window (list of buttons, scripts, locks or switches) |
| `door_seconds` | A switch turns off again after this many seconds, default 5 |
| `door_direct` | `true`: open with the first tap |
| `door_in_house` | `true`: door opener also in the quick access of the house view |

## People, events and lists

| Option | Meaning |
|---|---|
| `show_people` | `true` shows who is at home |
| `people` | Show only these people (empty: everyone) |
| `calendars` | Calendars whose events are shown |
| `calendar_view` | `list` (next five events, default), `full` (the same five with location), `next` (only the next event) or `month` (whole month) |
| `lists` | Shopping and to-do lists (`todo` entities) |
| `shopping_lists` | Lists to show as shopping lists. Lists from Bring and similar services, or with "shopping" in the name, are recognised on their own. |
| `list_view` | `items` (with items, default) or `count` (only the count) |

## Cars, music and TV

| Option | Meaning |
|---|---|
| `cars` | More cars that are not found automatically (list of device IDs, easiest to pick in the card editor) |
| `hide_cars` | `true` hides the cars in the house view |
| `hide_media` | `true` hides playing devices in the house view |

## Alerts and pop-ups

| Option | Meaning |
|---|---|
| `warn_off` | Detectors or alarm systems that should not open an alert window |
| `warn_more` | More detectors with an alert window (`binary_sensor` entities) |
| `hide_warnings` | `true` turns the alert window off completely |
| `no_popup_done` | `true`: no pop-up when an appliance is done |
| `no_popup_timer` | `true` turns off the pop-up for finished timers |
| `no_popup_offline` | `true`: no pop-up for unavailable devices |
| `popup_updates` | `true`: pop-up for new updates (off by default) |
| `no_swipe_close` | `true`: windows don't close by swiping down |

## Sounds

| Option | Meaning |
|---|---|
| `sound_bell`, `sound_warn`, `sound_done`, `sound_notice` | Sound for doorbell, alerts, finished appliances and other notices: `off` (default), `ding`, `gong`, `melody`, `soft` or `alarm`, for the doorbell also `own` |
| `sound_bell_file` | Own sound if `sound_bell` is `own` |
| `sound_bell_volume` | Doorbell volume in percent, same as `sound_volume` if not set |
| `sound_warn_volume` | Alert volume in percent, default 100 |
| `sound_volume` | Volume of the other sounds in percent, default 70 |
| `sound_quiet` | `true`: at night only alerts make a sound |

## Clock on dashboard devices

| Option | Meaning |
|---|---|
| `idle_after` | Minutes without a touch until the clock appears on dashboard devices: `"1"`, `"2"`, `"5"` (default), `"10"`, `"30"`, or `"0"` for never |
| `idle_temperature`, `idle_humidity` | Sensors for temperature and humidity on the clock |
| `night_mode` | Clock at night: `off` (default), `dim` or `red` |
| `night_from`, `night_to` | Night hours, default `"22:00"` to `"06:30"` |
| `night_switch` | Optional: a switch or helper that controls the night instead of the times |

## Fitness

| Option | Meaning |
|---|---|
| `fitness` | Fitness sensors (list). They may be hidden in Home Assistant. |
| `fitness_place`, `fitness_area` | House view only: `house` (default), `room` or `both`, and the room |

Anyone who can open the dashboard can see these values.

## Background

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
