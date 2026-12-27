# The Dissent: See First (Favorites) guide, 4:5

`dissent_see_first_4x5.mp4` is the finished video (1080x1350, 30 fps).

To rebuild, work in a directory holding these scripts and `logo.png`:

1. Extract the screen recording (not committed): `ffmpeg -i recording.mp4 -vf "crop=590:1132:0:74" -r 30 src/%04d.png`
2. Unpack `npm pack @fontsource/anek-bangla` into `fonts/fontsource-anek-bangla-6.0.0/`
3. `python3 blur.py` (hides follower names), `python3 build.py`, `node render.js`
