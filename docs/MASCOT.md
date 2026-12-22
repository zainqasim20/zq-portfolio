# Zain's 3D mascot

The hero shows a real 3D cartoon model of Zain (not just a picture), built in
Blender so it can rotate, move and be animated.

- Source: `scripts/blender/mascot.py` (procedural model: head, quiff hair,
  full beard, moustache, smile, big eyes, black blazer, lime pocket square,
  arms crossed). Object groups: `mascot` > `head_pivot` (rotates the head) and
  `body`.
- Build both outfits (dark = black blazer, light = light-grey blazer):
  ```bash
  blender -b -P scripts/blender/mascot.py -- <out_dir> dark 128 --glb
  blender -b -P scripts/blender/mascot.py -- <out_dir> light 128 --glb
  ```
  Each run writes `mascot-<outfit>.png` (render), `.glb` (website model) and
  `.blend` (editable Blender file). Copy the PNG + GLB to
  `public/media/profile/`, and the `.blend` files to `assets/originals/mascot/`.
- On the site: `components/brand/Mascot3D.tsx` loads the GLB with three.js.
  The head follows the mouse, the body floats and sways, visitors can drag to
  spin it, and the outfit swaps with the light/dark theme. The PNG render shows
  instantly while the model loads (and for reduced-motion users).
- To animate more later (wave, walk, turn): open the `.blend`, keyframe the
  `head_pivot` / `body` groups or add an armature, and re-export the GLB.

A ChatGPT concept image also exists in the ChatGPT app chat "Create 3D Mascot
Image" (photo-real style); the Blender model is the one used on the site.
