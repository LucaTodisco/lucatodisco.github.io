# PES6 Ball Lab 1.2

Free ball editor for **Pro Evolution Soccer 6** (PC). Paint directly on the 3D ball, export the PNG, play.
It is a single web page: nothing to install, works offline, and your files never leave your computer.

**Try it online:** https://lucatodisco.github.io/pes6-ball-lab/  
**Offline version:** [download from MEGA](https://mega.nz/folder/BYsAmZ5Q#qcVHluRajTo3GdpjJB6GcA)

![PES6 Ball Lab](anteprima.png)

**Languages:** English, Italiano, Español, Français. Translation corrections and suggestions are welcome.

This is not meant to replace the ball makers of the PES 6 community, whose work is on another level. It is a more accessible way in for anyone who wants to try making their own.

## Features
- Brush, line, eraser and panel fill, painted straight on the 3D ball across the seams
- Symmetry detected from the ball model: paint one panel, get them all
- Stickers (text, shapes, your own images) you can drag, rotate, resize and repeat
- Ready-made patterns: 32 panels, stars, circles, stripes, gradients, marble, textures
- Opens your own ball models (`.bin`) and your existing `balls` folder through `map.txt`
- Moves a design from one ball model to another
- Random ball generator, quick views, keyboard shortcuts (press **Guide** in the editor), works on phones too
- Exports PNG at 512, 1024 or 2048, with the `map.txt` line ready to paste

## How to use it
1. Open the page in Chrome or Edge.
2. Start from the base ball, or load your own models with **Load .bin** or **Open an existing ball**.
3. Paint, then press **Export PNG**.

### Installing the ball in the game
1. Make a copy of `map.txt`, which is in `GDB\balls`, so you can put it back if anything goes wrong.
2. Put the PNG in `GDB\balls\Custom` (create the folder if it isn't there).
3. Check that the model (`.bin`) is in `GDB\balls\mdl`. The editor lets you download the base one.
4. Open `map.txt` in Notepad and paste the line the editor gives you before `#EndMap`.
5. Save and restart PES 6.

## Good to know
- Only the base ball `balllab_32.bin` is included, and it was made for this project. No third-party models are included.
- Models and textures you load belong to their authors: credit them and respect their terms before sharing your work.
- Saved projects contain any custom `.bin` you used.

## Changelog
**1.2** (23 December 2026)
- New look, shared with the other PES6 tools: dark top bar, light blue accents, larger text
- Language buttons (IT EN ES FR) instead of the menu
- On phones, Export PNG is always visible at the top

**1.1.1** (23 December 2026)
- Renaming layers is easier: pencil button, F2 or the Name field
- Layers are dragged by their handle

**1.1** (23 December 2026)
- French translation
- Random ball generator, quick views, keyboard shortcuts and a help window
- Layers can be renamed and dragged; exact values can be typed
- Multi-line text, paste images, replace images, copy stickers to the back
- Phone layout, step-by-step install instructions, clear message when 3D graphics are not available

**1.0** (22 December 2026)
- First release

## Credits
Made by [Luca Todisco](https://linktr.ee/lucatodisco) with the help of Claude.
League: [LT PES League ITA](https://linktr.ee/lt.pesleagueita)
Support: [Ko-fi](https://ko-fi.com/lucatodisco)

Free fan project, not affiliated with Konami.
