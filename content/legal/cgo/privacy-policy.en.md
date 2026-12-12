# Classic Games Online privacy policy

Effective date: 2026-12-12
Version: 1.0

This policy explains what information the Classic Games Online app ("CGO", "the app") handles, why, and the choices you have. It is written to match what the app does today. Sections marked **When enabled** describe planned features that are not active in the current version; they will only apply once a future update turns them on, and this policy will be updated before that happens.

- Controller: Bryan Oxley
- Contact: <bryanoxley1999@gmail.com>

## Summary

| Topic | Today |
|-------|-------|
| Account or sign-in | None. The app works without an account. |
| Data sent over the internet by the app | None. Games, settings, and usage data stay on your device. |
| Usage data (analytics) | Recorded on your device only. You can turn it off in Settings. |
| Problem reports | Sent only if you choose to, through your own email app. |
| Advertising | None today. Rewarded ads are planned (see "When enabled: rewarded ads"). |
| Audience | All ages. The app is not directed at children. |

## Information stored on your device

### Settings

Your preferences (sound on or off, reduced motion, motion mode, haptics, language, and the usage data choice) are saved in a file on your device (`cgo_settings.cfg` in the app's private storage). They are not sent anywhere.

### Usage data (analytics)

To learn where the games are hard to use, the app records simple gameplay events, for example a match starting or ending, a round score, a match being abandoned, an action the rules did not allow (with the reason), and a problem report being sent (with its category only).

- Each event has a name, a timestamp, and a few small values (such as game mode, round number, result, or duration in seconds). Events never include your name, email address, contacts, location, device identifiers, or anything you type.
- Events are written to a file in the app's private storage on your device (`analytics/events.jsonl`, with at most one older backup file; the log is capped at about 512 KB before it rotates).
- The current version does **not** upload these events. They stay on your device.
- You can turn this off at any time in **Settings > Share anonymous usage data**. When it is off, no new events are recorded.

### Game progress

Matches against bots are played entirely on your device.

## Problem reports

In **Settings > Report a problem** you can write a message to us. When you tap send, the app opens your own email app with a draft addressed to <bryanoxley1999@gmail.com>. Nothing is sent unless you send that email yourself, and your email provider handles it under its own terms. We will see your email address because the message comes from your account.

The draft contains the category you picked (bug, usability, or suggestion), your message, and, only if **Include device info** is checked (it is checked by default and you can uncheck it), these fields:

| Field | Example | Purpose |
|-------|---------|---------|
| `app_version` | `1.0.0` | Know which version has the problem |
| `os_name` | `Android` | Know which system it runs on |
| `locale` | `es` | Know the app language |
| `screen_size` | `1080x2400` | Reproduce layout problems |
| `game_id` | `conga` | Know which game you were playing |

Each field is limited to 100 characters. No other device information is added. We use reports only to fix problems and improve the app, and we keep them only as long as needed for that.

## Data retention and deletion

- Settings and usage data stay on your device until you delete them.
- Uninstalling the app, or clearing the app's storage in your device settings, deletes all of this data. The app does not keep a copy elsewhere.
- Emails you send us are kept only as long as needed to handle your report. To ask for a report to be deleted, write to <bryanoxley1999@gmail.com>.

## Children

CGO is designed for a general audience of teens, adults, and older players. It is not directed at children, and we do not knowingly collect personal information from children. The current version does not collect personal information from anyone. If you believe a child has sent us a problem report containing personal information, contact <bryanoxley1999@gmail.com> and we will delete it.

## When enabled: rewarded ads

A future version plans to offer optional rewarded ads through Google AdMob, used only to unlock cosmetic items (such as card designs). This section applies only once that update ships.

- Ads are shown only when you tap an offer that states the reward. They never interrupt a match and never give a gameplay advantage.
- To serve and measure ads, Google AdMob may collect your device's advertising ID, IP address, and information about your device and ad interactions, as described in Google's policies: <https://policies.google.com/technologies/partner-sites>.
- In the European Economic Area, the United Kingdom, and Switzerland, the app will ask for your consent through Google's User Messaging Platform before ads use personal data, and you can change your choice later in the app.
- You can reset or delete your advertising ID, or opt out of personalized ads, in your device settings.
- The app will still treat the audience as not child-directed.

## When enabled: online features

A future version may add online features (for example accounts, online play, leaderboards, cloud-saved cosmetics, or uploading the usage data described above to our server). This section applies only once those features ship.

- Before any data leaves your device for our servers, this policy will be updated to list exactly what is sent, why, where it is stored, and how long it is kept.
- Usage data uploads would keep the same rules as today: no names, emails, contacts, or location, and the Settings opt-out would still apply.
- Account features would include a way to delete your account and its data.

## Security

Data on your device is stored in the app's private storage, which other apps cannot read on a standard Android device. The app does not request location, contacts, camera, microphone, or storage permissions.

## Your rights

Depending on where you live, you may have rights to access, correct, delete, or object to the use of your personal information. Because the current version keeps data on your device, you can exercise most of these directly by changing Settings or uninstalling the app. For anything else, including problem report emails, contact <bryanoxley1999@gmail.com>.

## Changes to this policy

We will update this policy when the app changes how it handles information, and change the effective date above. Material changes, such as enabling ads or online features, will be announced in the app before they take effect.

## Change log

| Version | Date | Change |
|---------|------|--------|
| 1.0 | 2026-12-12 | First version: on-device settings and usage data, email problem reports; planned rewarded ads and online features described as "When enabled". |
