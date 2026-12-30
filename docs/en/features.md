[Back to the overview](../../README.md) · **Features** · [Setup and use](setup.md) · [All options](options.md) · [Deutsch](../../docs/de/funktionen.md)

# Features

Everything Nordlicht shows and does. Most sections appear by themselves as soon as you have matching devices. You can hide or adjust them in the card editor under "Personalise"; the names of the settings are listed under [All options](options.md).

- [House and rooms](#house-and-rooms)
- [Lights](#lights)
- [Climate and history curves](#climate-and-history-curves)
- [Everyday life](#everyday-life)
- [Cameras, cars and robots](#cameras-cars-and-robots)
- [Tablet on the wall](#tablet-on-the-wall)
- [Safety](#safety)
- [Look](#look)

## House and rooms

![House view](../../images/house-en.jpg)

- **House view:** all rooms by floor with temperature, lights, blinds and windows. Solar, weather and fitness values are optional.
- **Room view:** every device in a room, sorted into lights, switches, blinds, gates, climate, windows and detectors.
- **Notices:** the status area shows devices that have been completely unavailable for at least 15 minutes, and available updates.
- **Scenes:** every room shows its scenes in a section of its own. One tap starts them. The card only asks if gates, doors, locks or the alarm system are part of the scene.
- **Quick access:** your own buttons for scenes, scripts and devices.
- **People:** shows who is at home, if you want it to.
- **Your order:** drag rooms, sections and devices to where you want them, right on the dashboard.
- **Only what you want to see:** for every section, tile and room in the house view, choose "Always show" or "Never show", and for many also "Only when it matters". [How to do it](setup.md#choosing-what-appears-and-when)
- **Start place:** each device can open at the last place, in the house view or always in the same room.

![Room view](../../images/room-en.jpg)

## Lights

- **Quick controls:** tap to switch, double-tap for 100 %, swipe to dim.
- **Lights that remember:** turn all lights off with one tap, and bring back the same ones at the same brightness with the next.
- **Lamp colour:** lamps with colour or adjustable white have a palette button in the room view. Pick from the colour wheel or enter a value such as `#FF8800`. Six favourites apply to all devices in the house, only administrators can change them.
- **Colour in the slider:** the slider of a colour lamp has the same colour as the lamp, warmer or cooler for white.

![House view, colour wheel and shopping list on the phone](../../images/phone-en.jpg)

## Climate and history curves

- **Climate:** heating, temperature, humidity, CO₂ and particulates of all rooms in one overview. Change mode, preset and fan speed right in the card.
- **Blind position:** swipe across a blind to open it halfway, for example. This works if it can move to a set position. Gates are left out.
- **Fans and humidifiers:** tap to switch, swipe to set the speed or target humidity. The button next to it opens more modes.
- **History curves:** temperature and air values show a fine curve of the last 24 hours in the room view. You decide which devices get one.

![Climate in all rooms and the view of a car](../../images/climate-en.jpg)

## Everyday life

- **Appliances:** washing machine, dryer and dishwasher with remaining time (Home Connect, Miele, LG ThinQ, SmartThings, Whirlpool, Electrolux).
- **Timers and settings:** timers, option lists, number values and times appear in their room. Running timers also show in the house view, and dashboard devices tell you when one has finished.
- **Music and TV:** speakers and TVs with picture, title, playback, volume and source. What is playing also appears in the house view.
- **Events and lists:** the next events from your calendars, and shopping and to-do lists to tick off and add to, for example from Bring. Shopping lists have a green cart, other lists a blue checklist. Lists that support details show them, and you can edit them, such as the quantity. You choose how much is shown: only the next event, five events (with location if you like) or a whole month; lists with their items or just the count.
- **Forecast:** the next day is shown below the weather. Tap it to see the coming hours and days.
- **Energy today:** yield, use and grid import since midnight. The values come from the Home Assistant energy dashboard or are calculated from your power sensors.

![Appliances, music, events and shopping list](../../images/today-en.jpg)

## Cameras, cars and robots

- **Cameras:** up to four pinned cameras appear right in the house view, all others are one tap away.
- **Cars:** charge or fuel level, range, lock and climate. The card finds common car integrations by itself, such as Tesla, VW, Audi, Škoda, BMW, Mercedes, Hyundai/Kia, Volvo, Renault and Ford. Only checked with simulated data so far, feedback is welcome.
- **Robots:** robot vacuums and lawn mowers with status and battery; start, pause or send them to the dock.

![Cameras and cars](../../images/cars-en.jpg)

## Tablet on the wall

- **Dashboard device:** turn this on for a wall tablet, for example. Only there do the doorbell window and small pop-ups appear, for a finished washing machine or an unavailable device. Phones and computers stay quiet.
- **Doorbell:** when someone rings, a large window shows the doorbell's live video, or single pictures if the camera has no video stream. You turn it on separately on each device. It only appears while the dashboard is open and the screen is on. It only makes a sound if you choose one.
- **Door opener:** the doorbell window can show an "Open door" button, the second tap confirms. A button, a script or a lock works best. The card turns a switch off again after a short time. If the device fails at that very moment, the switch stays on, so limit the time at the relay itself if you can.
- **Idle screen:** if nobody touches a dashboard device for 5 minutes, it shows a large clock with date, weather, the next event and running appliances. A tap brings the dashboard back. Doorbell and alerts always come first. You can change the time or turn it off. Temperature and humidity can come from your own sensors, and at night the clock can turn dimmer or red.
- **Sounds:** dashboard devices can play a sound when the doorbell rings, an alert appears, an appliance is done or another notice appears. Browsers allow sounds only after the page has been tapped once. Kiosk apps often have a setting such as "autoplay" for this. The doorbell, alerts and the other sounds each have their own volume. **Tip:** set the tablet itself to full volume and adjust the rest in the card. Alerts are then loud and everything else is as quiet as you like.
- **Reduced effects:** if a device cannot keep up, the card turns off effects there by itself.

![Doorbell, alert and clock](../../images/tablet-en.jpg)

To play a doorbell sound on speakers in your home, use an [automation](setup.md#sounds-on-speakers).

## Safety

- **Alert window:** smoke, gas, carbon monoxide, water or a triggered alarm system opens a large red window, which you can turn off for each detector. Rain sensors of weather stations are left out. It only appears on an open dashboard and does not replace a smoke alarm.
- **Locks and alarm system:** lock with one tap; unlocking, arming and disarming need a second tap. If a code is needed, Home Assistant asks for it in its own window.
- **Protection against slips:** gates, scripts and start buttons need a second tap. A quick double tap does not count. You can choose more devices that always ask.

## Look

- **Your look:** use your own picture, a gradient or an animated background. Icons you chose in Home Assistant are used too.

![Six animated backgrounds](../../images/backgrounds-en.jpg)

Top: aurora, silk and light rays. Bottom: waves, light points and Christmas.
