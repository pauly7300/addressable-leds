# How addressable LEDs work

Three linked teaching pages. Plain HTML, CSS and JavaScript: no build step, no server code, no outside requests.

- `index.html`: the strip, from one bit to 50 pixels in real time
- `controller.html`: how the controller makes a 1 or a 0
- `pixel.html`: what the chip inside each LED does
- `glossary.js`: shared definitions, pop-overs, and the links between pages
- `fonts/`: Barlow, under the SIL Open Font License (license files included)

## Deliberate choices, not bugs

- **Desktop only.** These pages are designed for desktop and laptop screens, about 1280 x 720 and up, and for projectors. Phone and tablet layouts are out of scope by the owner's decision. Do not add mobile layouts, and do not trade away desktop features or space to support small screens.
- **Fast-forwarding.** At the slowest speeds, the pages speed through the reset gap, and the strip page also speeds through pixels that are off screen. The status line and the slowdown figure show it. Without this, a viewer would wait minutes for each latch.
- **The packet train is a simplification.** "Bit by bit" is the closer view of the real signal. Both are kept on purpose.
- **Repeated pictures.** In real time, the strip page sends each picture several times before the pattern moves, so the motion stays slow enough to follow.
- **Early blending.** In "Making the color", the blinking fades to a steady color before it gets fast. This avoids flashing that could affect people with photosensitive epilepsy. Do not remove it.
- **No framework or build step.** Keep it plain HTML, CSS and JavaScript.

## Try it

Open `index.html` in a browser. Or, from this folder, run `python3 -m http.server 8000` and visit http://localhost:8000

## Host it

Copy the whole folder to any static web host, keeping the file names together. It works at the top of a site or in a subfolder.

## Change it

- Definitions: edit the list at the top of `glossary.js`. All three pages update.
- Explanations: in each page, look for `VIEWS` and `BITS` (`index.html`) or `TEXT` (the other two).
- Page names and links: `PAGES` in `glossary.js`.
- Link previews: the `og:` tags at the top of each page, and `preview.png`. They contain the site's full address, so update all three pages if it moves.
