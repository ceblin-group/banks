# Ceblin banks

Banks and mobile money networks by country, with their logos, for any Ceblin app (Tooji, and
whatever comes next). Ghana for now: 29 banks and savings & loans by sort code, and MTN, Telecel
and AirtelTigo.

## Why a repo of its own

The logos stay out of the apps. An app keeps the list (`banks.json`, a few kilobytes) and shows
each logo from this repo through jsDelivr, so no app grows by the size of the pictures, and a
new or corrected logo reaches every app at once.

## Using it

Logos, by URL (pinned to the major version, so a change that breaks paths never reaches an app):

    https://cdn.jsdelivr.net/gh/ceblin-group/banks@1/logos/gh/banks/040100.webp
    https://cdn.jsdelivr.net/gh/ceblin-group/banks@1/logos/gh/momo/mtn.webp

The list, by URL:

    https://cdn.jsdelivr.net/gh/ceblin-group/banks@1/banks.json

Or in code, as a git dependency (`"@ceblin/banks": "github:ceblin-group/banks#v1.0.0"`):

    import { banksOf, bankLogoUrl, momoLogoUrl } from "@ceblin/banks";
    bankLogoUrl("040100"); // GCB's logo URL, or null

An app that may be offline shows the bank's initials (or the network's colour tile, from
`colour`, `text` and `initials`) until the logo loads.

## Adding a bank or a logo

- Logos are the bank's own, never redrawn: 128 px WebP, named by the bank's code, under
  `logos/<country>/banks/` (mobile money under `logos/<country>/momo/`).
- Add or change the entry in `banks.json` and set its `logo` path.
- Tag a release: `v1.x.y` for additions (apps get it within a day, jsDelivr's cache), `v2.0.0`
  only when paths or fields change, and update the apps' `@1` to `@2` then.

Still missing: Telecel's logo, ARB Apex Bank's and SISL's.

## The logos

Each logo is the trademark of its bank or network. They are here only to show people which bank
or network they are choosing, as the banks' own apps and payment pages do.
