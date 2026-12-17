# Floating chat and WhatsApp controls

## Root causes

- The launcher contained two icon spans. A later `.assistant-launcher-icon`
  rule set `display: grid` and overrode `.assistant-launcher-close { display:
  none }`, so the close icon appeared beside or behind the chat icon even in
  the closed state.
- The open launcher had higher-specificity width and height rules that changed
  it from 54px to 56px.
- A global art-direction rule forced `border-radius: 0 !important` onto every
  pseudo-element. It also affected `.float-wa::after`, creating the visible
  square-looking WhatsApp ring.
- The launcher and WhatsApp elements had conflicting earlier 56px/52px sizing
  and pill rules, with the latest shared overrides unable to cover every
  open-state selector.

## Fix

- Removed the global element/pseudo-element zero-radius rule.
- Added scoped 54px geometry for `.assistant-launcher` and `.float-wa`.
- Added explicit open-state sizing for
  `.assistant-launcher[aria-expanded="true"]`.
- Scoped launcher icon visibility:
  - Closed state shows `.assistant-launcher-chat` only.
  - Open state hides `.assistant-launcher-chat` and shows
    `.assistant-launcher-close` inside the navy 54px launcher.
- Kept `.assistant-close` as the legitimate panel header close control and
  gave it a circular 38px target.
- Scoped `.float-wa::after` to `border-radius: 50%`.

Existing WhatsApp destinations, chat open/close JavaScript, accessible names,
tooltips and keyboard-focus behaviour remain unchanged.

## Verification

Browser checks covered `/` and `/ar/` plus `/ar/appointment.html` at 1920,
1440, 1280, 1024, 768, 390 and 360px.

Verified:

- Closed and open launcher size: 54px by 54px.
- Launcher radius: 50%.
- WhatsApp size: 54px by 54px.
- WhatsApp element and decorative ring radius: 50%.
- Closed launcher shows only the chat icon.
- Open launcher shows only the close icon inside the navy circle.
- The panel close remains a separate circular control inside the open widget.
- Closed/open state spacing remains 10px.
- No overflow or missing accessible label was found.
