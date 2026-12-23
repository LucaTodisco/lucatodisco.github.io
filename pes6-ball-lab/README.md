# PES6 Ball Lab

Free ball editor for **Pro Evolution Soccer 6** (PC). Paint directly on the 3D ball, export the PNG, play.
It is a single web page: nothing to install, works offline, and your files never leave your computer.

**Try it online:** https://lucatodisco.github.io/pes6-ball-lab/  
**Offline version:** [download from MEGA](https://mega.nz/file/ZY12kTTS#xb89-2KZCBiV9tEjnAx5pHMbuIU9DsYEY9pm-AK0I14)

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
- One-click install (Chrome and Edge on PC): writes the PNG, the model and the `map.txt` line into your `balls` folder, and keeps a backup of `map.txt`
- Random ball generator, quick views, keyboard shortcuts (press **?** in the editor), works on phones too
- Exports PNG at 512, 1024 or 2048, with the `map.txt` line ready to paste

## How to use it
1. Open the page in Chrome or Edge.
2. Start from the base ball, or load your own models with **Load .bin** or **Open an existing ball**.
3. Paint, then press **Export PNG**.
4. Press **Install in the game** and choose your `balls` folder. Done!

To install by hand instead: put the PNG in `GDB\balls\Custom`, the model in `GDB\balls\mdl`, and paste the line into `map.txt` before `#EndMap`.

Back up your `map.txt` before editing it.

## Good to know
- Only the base ball `balllab_32.bin` is included, and it was made for this project. No third-party models are included.
- Models and textures you load belong to their authors: credit them and respect their terms before sharing your work.
- Saved projects contain any custom `.bin` you used.

## Credits
Made by [lucatodisco](https://linktr.ee/lucatodisco) with the help of Claude.
League: [LT PES League ITA](https://linktr.ee/lt.pesleagueita)
Support: [Ko-fi](https://ko-fi.com/lucatodisco)

Free fan project, not affiliated with Konami.
