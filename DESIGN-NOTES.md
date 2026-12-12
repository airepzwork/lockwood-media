# Design notes — landing page

Decisions that are **not** visible in the markup but must not be undone. Read this before
changing layout, spacing, or motion.

## 1. 1240 is the card area; the page margin sits outside it

`.wrap` is `max-width: calc(1240px + 2 * margin)` with `box-sizing: border-box` and
`padding-inline` of 20 / 40 / 64 at the breakpoints. Padding is outer furniture, not part of
the 1240.

Consequence, and the reason this is written down: the shelf must measure **286px per card at
1440** (4 columns, 32px gutters, inside 1240). Putting the padding *inside* the 1240 still looks
plausible and silently produces **254px cards** — which is what the first build did, and it was
rejected on review. If you change the container, re-measure the card.

## 2. The hover lift belongs to covers only

Two motion groups exist, and only two:

- cover hover — `translateY(-6px)` + deeper shadow, 180ms
- shelf reveal — opacity + 10px rise, 420ms, 60ms stagger, once on intersection

The lift is a **cover affordance**. Text links — store links, product links, social links — get
colour and underline only, never a lift or a scale. A text list that moves under the cursor
fights the editorial register of the page. "Restoring motion #2" by adding a lift to the store
list is a regression, not a fix.

Both groups collapse to zero under `prefers-reduced-motion: reduce`, and the reveal forces its
end state visible so nothing is left hidden.

## 3. The reveal may only hide cards under `html.js`

A short inline script adds `js` to `documentElement` **before first paint**; the hiding rule is
`.js .book { opacity: 0 }`. Never move that gate, and never hide the shelf unconditionally: if a
script fails, the page must still show every book. Losing the shelf to a JS error is the one
failure this design cannot survive, because the shelf is the page.

## 4. The link set is frozen

17 external destinations — store roots, product pages, Amazon, and socials — are fixed values.
They may be moved, restyled, or regrouped. Their `href` values may not be rewritten,
normalised, or "fixed". Any redesign that changes one has broken the commercial surface of the
page.

## 5. Payhip returns 403 from datacenter IPs

`payhip.com` answers `403` with a Cloudflare "Sorry, you have been blocked" page to requests
from this host, on every Payhip URL including the store root, and it is independent of
User-Agent. The links are correct; the block is environmental. Do not "repair" those URLs in
response to a 403 seen from a build machine.
