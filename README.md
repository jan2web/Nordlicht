<p align="center"><img src="https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/logo.svg" width="120" alt="Logo"></p>

# Nordlicht

**English** · [Deutsch](https://github.com/jan2web/Nordlicht/blob/main/README.de.md)

A Home Assistant card that builds your dashboard for you. Pick a room and it finds the lights, switches, blinds, heating and sensors in it. Assign a new device to the room and it shows up by itself.

![House view with rooms, solar values, weather and quick access](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/house-en.jpg)

**[Installation](#installation)** · **[Features](https://github.com/jan2web/Nordlicht/blob/main/docs/en/features.md)** · **[Setup and use](https://github.com/jan2web/Nordlicht/blob/main/docs/en/setup.md)** · **[All options](https://github.com/jan2web/Nordlicht/blob/main/docs/en/options.md)**

## At a glance

- **Builds itself.** Rooms, floors and devices come from Home Assistant.
- **Your whole home on one page.** Lights, blinds, climate, open windows, cameras, cars, appliances, music, events and shopping lists.
- **Quick to use.** Tap to switch, swipe to dim, pick colours from the wheel. Gates, door openers and start buttons ask first.
- **Made for the tablet on the wall.** With a doorbell window, alerts, sounds and a clock when nobody is using it.
- **Your look.** Your own picture, a gradient or an animated background, and every tile where you want it.
- **Four languages.** English, German, French and Dutch, following Home Assistant. Everyone else sees English.

## A closer look

### A room and everything in it

![Room view with scenes, lamps, blinds, climate and music](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/room-en.jpg)

### On the phone

![Three phones: house view, lamp colour and shopping list](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/phone-en.jpg)

### On a wall tablet

![Doorbell window, smoke alert, clock by day and red clock at night](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/tablet-en.jpg)

### Everyday life and cars

| Appliances, music, events and lists | Cameras and cars |
|---|---|
| ![Washing machine, music, events and shopping list](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/today-en.jpg) | ![Two cameras and two cars](https://raw.githubusercontent.com/jan2web/Nordlicht/main/images/cars-en.jpg) |

The pictures show a made-up home. Everything the card can do is listed under [Features](https://github.com/jan2web/Nordlicht/blob/main/docs/en/features.md).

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

## What next?

Assign your devices to areas in Home Assistant, create an empty dashboard and add the "Nordlicht" card. That's all you need. Every step is explained under [Setup and use](https://github.com/jan2web/Nordlicht/blob/main/docs/en/setup.md).

## Privacy

The card only talks to your Home Assistant. The one exception: if you use an internet address for the background picture, your browser loads it from there. The order and the last light states are stored in Home Assistant and in your browser.

## About this project

This is a hobby project that started in my own home. **The code and this description were written with AI** (Claude by Anthropic). I decide what goes in and use the card at home myself.

So far it has only been tested in my own Home Assistant (version 2026.12), so yours may behave differently. It comes without a warranty.

Found a bug or have an idea? [Open an issue](https://github.com/jan2web/Nordlicht/issues). Please remove private details such as names and addresses from texts and screenshots first. I look after this in my spare time, so a reply can take a while.

## License

[MIT](https://github.com/jan2web/Nordlicht/blob/main/LICENSE): you may use, change and share the card freely.
