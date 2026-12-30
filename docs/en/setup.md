[Back to the overview](../../README.md) · [Features](features.md) · **Setup and use** · [All options](options.md) · [Deutsch](../../docs/de/einrichten.md)

# Setup and use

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
| Close a window | Tap the cross, or swipe the window down on a phone or tablet |
| Choose what this device shows when it opens | Tap the move icon (or the sliders icon without administrator rights), then "Start": last place, house view or a fixed room |
| See live video | Tap the camera picture |
| See details or a chart | Tap a sensor or value, or hold down a light or switch |

## Changing the order

1. Tap the cross with the arrows at the top.
2. Drag the tiles by their handles. With a keyboard, use the arrow keys on a handle.
3. Tap "Done". "Reset" restores the automatic order.

On wide screens, the card spreads the blocks of a room across the columns so that few gaps remain. If you don't like the result, drag a block by its handle into another column. The card remembers your arrangement for each number of columns, so a monitor and a tablet can differ.

The order applies to all users, and only administrators can change it. Older versions of Home Assistant can only save it per user. Rooms stay on their floor and devices in their category. Other open devices show the new order after a reload.

## Choosing what appears and when

1. In the house view, tap the cross with the arrows at the top.
2. Tap a section, a tile or a room.
3. Choose "Always show" or "Never show". Where it makes sense there is also "Only when it matters", for example when a light is on.
4. Tap "Done".

This applies to all devices in the house. While arranging, hidden items stay faintly visible so that you can find them again. Alerts still appear.

## Sounds on speakers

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

## Something missing?

| Problem | Solution |
|---|---|
| A device doesn't appear | Check that it has an area and isn't hidden in Home Assistant. Settings and diagnostic values are left out on purpose. |
| A device is in the wrong category | The category follows the [device type](options.md#how-devices-are-sorted). |
| An unwanted device appears | Add it in the card editor under "Never show these devices" |
| The arrange button is missing | Only administrators see it |
| An update doesn't show up | Reload with Ctrl + F5, or close the app completely and open it again |
| It stutters on an old tablet | Choose a picture or gradient instead of an animated background |
