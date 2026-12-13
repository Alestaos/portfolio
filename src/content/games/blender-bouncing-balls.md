---
title: "Bouncing Balls — Blender Animation"
summary: "My first Blender animation: two rubber balls bouncing side by side, keyed against my own reference footage and refined in the Graph Editor, rendered in EEVEE at 720p."
year: 2026
cover: ../../assets/projects/blender-bouncing-balls/01-final-render.png
coverAlt: "Blender render of a pink ball and a light-blue ball in mid-bounce over a wooden laminate floor, each with a soft shadow beneath it, in front of an off-white wall with a white skirting board."
role: "Animation, modelling, materials and lighting (coursework)"
engine: "Blender (EEVEE)"
platforms: []
teamSize: 1
status: "released"
course: "MSc Computing (Games & XR), 3D Animation Pipeline"
tags: ["Blender", "Animation", "Graph Editor", "Materials", "Lighting", "Coursework"]
featured: true
featuredOrder: 4
order: 0
draft: false
added: 2026-12-06T10:30:39.000Z
videos:
  - src: /videos/blender-bouncing-balls/final-render.mp4
    poster: ../../assets/projects/blender-bouncing-balls/01-final-render.png
    caption: "Final render: EEVEE, 1280 × 720, 30fps, frames 29–150."
gallery:
  - src: ../../assets/projects/blender-bouncing-balls/02-reference-in-camera-view.png
    alt: "Blender camera view with a portrait phone clip of a bare wall, skirting board and wooden floor set as the camera's background image, and the orange selected sphere lined up with the ball in the footage."
    caption: "My reference clip as the camera's background image, with the ball matched to the footage at frame 50."
  - src: ../../assets/projects/blender-bouncing-balls/03-ball-1-z-curve.webp
    alt: "Blender Graph Editor showing Ball 1's Z Location curve: sharp V-shaped floor contacts all at 0.83 and bounce peaks that shrink from about 1.70 down to 0.90."
    caption: "Ball 1's height curve after the fix: every floor contact at 0.83 and each bounce lower than the last."
  - src: ../../assets/projects/blender-bouncing-balls/04-ball-2-z-curve.png
    alt: "Ball 2's final Z Location curve in the Graph Editor: a run of shrinking bounces with level floor contacts, ending in a flat line as the ball rolls out."
    caption: "Ball 2's final curve: shrinking bounces, level contacts and a flat roll-out."
  - src: ../../assets/projects/blender-bouncing-balls/05-rubber-material.webp
    alt: "Blender shader editor for the Ball Rubber 1 material: a pink Principled BSDF with Roughness 0.4, IOR 1.5 and Specular IOR Level 0.3, and a Noise Texture at Scale 200 feeding a Bump node at Strength 0.1, above a preview of the pink ball."
    caption: "The rubber material: Principled BSDF with a fine noise bump for grain."
---

## What it is

My first animation in Blender, made for the second assessment of the 3D Animation Pipeline
module on my MSc in Computing (Games & XR). The brief was a two-ball animation, using our own
footage as reference.

## The reference footage

The only bouncy ball to hand was a spiky massage ball, so I had it thrown while I filmed at
60fps on my phone. Three of the six clips caught a usable bounce, and I picked two with
contrasting movement. Ball 1 travels away from the camera and hits the wall. Ball 2 comes towards
the camera, bounces back, then forwards again with quicker bounces.

## How it was made

- **Matching the footage:** each clip was set as the camera's background image. I worked at
  30fps, so I made 30fps copies of the clips to keep them in step with the scene.
- **Depth, not scale:** a ball near the camera looks bigger, so I set each ball's size once and
  moved it in depth to match the footage, rather than animating its scale.
- **Footage vs the floor:** Blender's camera didn't exactly match my phone's, so the ball floated
  above the floor where the footage showed a contact. My rule from then on: the footage sets the
  timing and rough position, and the floor and wall decide the contacts.
- **Beyond the footage:** Ball 1's clip ran out around frame 86, so I carried on its bounce
  decay myself to bring it to a natural stop.
- **Graph Editor:** the Z Location curve showed that Ball 1 gained height at frame 93 and sank
  through the floor at frame 100. I set every floor contact to 0.83, made each bounce lower than
  the last, and used Vector and Free handles for sharp contacts. For Ball 2 the footage made a
  later bounce look higher than an earlier one, which a real ball can't do, so I raised the
  earlier peak instead.
- **Materials:** smooth rubber balls instead of the spiky reference, using a Principled BSDF
  with a noise bump. The floor is Poly Haven's Laminate Floor 03, lightened and rescaled to match
  the footage, and the wall is my own procedural paint material after two plaster textures
  looked blotchy, one more like a car park than a painted wall.
- **Render:** EEVEE at 1280 × 720 and 30fps.

## Scope

Playing the balls one after the other would have come closer to the brief's suggested ten
seconds. I chose to run them at the same time instead, so the two movements can be compared
side by side. The final clip is about four seconds.

## What I learned

Animation isn't only about copying positions from footage. Spacing, timing and real physics
matter as much, and the Graph Editor shows problems that playback hides. Next time I'd record
longer, more varied reference clips. The best outcome was finding out how much I enjoy Blender.

## Credits

- Floor texture: *Laminate Floor 03* by Charlotte Baglioni (photography) and Dario Barresi
  (processing), Poly Haven, CC0.
- AI use: Claude explained Blender concepts as I worked, made the 30fps copies of my reference
  clips and checked still frames from my renders. The animation, modelling and materials are my
  own work.
