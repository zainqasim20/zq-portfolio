# Zain's 3D cartoon character (hero of the homepage)

The homepage hero shows a 3D cartoon of Zain in front of his giant name. It
needs TWO images of the same pose, one outfit per theme:

| File (drop into `public/media/profile/`) | Theme | Outfit |
|---|---|---|
| `character-dark.png` | dark mode (default) | black blazer, black shirt, lime-green pocket square + lime sneaker accents |
| `character-light.png` | light mode | light grey / off-white blazer, white shirt, same lime accents |

Requirements: transparent background (PNG), 2048×2048, character from the knees
or waist up, centred, facing slightly to the left, friendly confident smile,
arms crossed or one hand in pocket. The hero code picks the images up
automatically (`components/brand/HeroCharacter.tsx`); until they exist the 3D
ZQ logo stands in.

## How to make them in ChatGPT (best likeness: it can see the photo)

1. New chat, attach `assets/originals/photos/zain-portrait-original.webp`.
2. Paste:

> Turn the man in this photo into a high-end 3D cartoon character (Pixar /
> Disney 3D style, soft subsurface skin, detailed hair and beard, same face
> shape, beard and hairstyle as the photo so he is clearly recognisable).
> Waist-up, standing, body turned slightly left, arms crossed, confident
> friendly smile. Outfit: matte black blazer over a black shirt, a small
> lime-green (#C8FF3D) pocket square. Studio lighting with a soft lime rim
> light from the right. Transparent background, no text, no logo, 2048×2048 PNG.

3. Then ask: "Same character, same pose and lighting, but change the outfit to
   a light grey blazer and white shirt, keep the lime pocket square."
4. Save as `character-dark.png` and `character-light.png` into
   `public/media/profile/` (or `assets/incoming/` and tell Claude).
