---
title: "The Overengineered Cup of Tea — Blender Previz"
summary: "A Rube Goldberg-style contraption that gets a sugar cube into a cup of tea. Filmed as reference, storyboarded, then blocked out and animated in Blender."
year: 2026
cover: ../../assets/projects/blender-overengineered-cup-of-tea/01-spoon-tipping.jpg
coverAlt: "Grey Blender previz render: a teaspoon tipping over the rim of a cup at the end of a platform, with a sugar cube sliding off its bowl."
role: "Concept, storyboard, animation and camera (coursework)"
engine: "Blender (EEVEE)"
platforms: []
teamSize: 1
status: "in-development"
course: "MSc Computing (Games & XR), 3D Animation Pipeline"
tags: ["Blender", "Animation", "Previz", "Graph Editor", "Storyboard", "Coursework"]
featured: false
order: -6
draft: false
videos:
  - src: https://alestaosmedia.blob.core.windows.net/videos/blender-overengineered-cup-of-tea/01.mp4
    poster: ../../assets/projects/blender-overengineered-cup-of-tea/01-spoon-tipping.jpg
    caption: "The previz, rendered in EEVEE: 1 minute at 24fps."
gallery:
  - src: ../../assets/projects/blender-overengineered-cup-of-tea/02-gate-and-first-ramp.jpg
    alt: "A ball held at the top of a ramp by a thin upright gate, on a grey raised platform."
    caption: "The start: a deck of cards holds the ball until it slides away."
  - src: ../../assets/projects/blender-overengineered-cup-of-tea/03-bottle.jpg
    alt: "A grey cylinder lying on its side on a platform between upright cartons."
    caption: "The bottle, pushed by a carton, rolls across the middle platform."
  - src: ../../assets/projects/blender-overengineered-cup-of-tea/04-carton-tipping.jpg
    alt: "A carton tipping forwards at the edge of a platform, its top corner about to catch the next carton."
    caption: "Finally, a domino: the one carton that actually needed to fall."
  - src: ../../assets/projects/blender-overengineered-cup-of-tea/05-teaspoon-over-cup.jpg
    alt: "A teaspoon carrying a sugar cube pushed out over the rim of a cup."
    caption: "The teaspoon carries the sugar cube out over the cup."
---

## What it is

My third assessment for the 3D Animation Pipeline module on my MSc in Computing (Games & XR): a
ridiculously complicated contraption. This is part A, the previz. The goal was simple: get a
sugar cube into a cup of tea using objects lying around the apartment. Two balls, two ramps, a
row of empty cartons, a bottle and a teaspoon move it along from left to right across a series of
raised platforms.

## How it was made

- **Reference footage:** we didn't have the materials (or the time) to build the full machine,
  so we filmed each interaction on its own. That let us change a ramp's slope or repeat a
  collision without resetting everything. Where a hand gave something a push, I worked out which
  object would replace it in Blender.
- **Storyboard and animatic:** I storyboarded each step beside the footage, then timed the
  panels into an animatic with captions and a temporary clink for the sugar landing in the cup.
- **Blocking out:** cubes for the platforms, ramps and cartons, and a cylinder for the bottle.
  The teaspoon is a flattened sphere joined to a stretched cube, with its origin set where it
  pivots.
- **Scene organisation:** cartons named in the order they move, and collections for each
  sequence, the environment, and the camera and light. This made the Graph Editor much easier
  to work in.
- **Timing and spacing:** main movements keyed first, then refined in the Graph Editor. Bézier
  easing on the deck of cards, Quadratic Ease In on the balls so they pick up speed down the
  ramps, and mostly linear slides for the cartons.
- **Camera:** an orthographic camera angled slightly so you can see into the cup. It tracks left
  to right, drops with each level, then closes in on the teaspoon and holds as the cube falls.

## What went wrong, and the fixes

- **The carton that slowed down:** the tipping carton eased into contact, then appeared to
  start falling all over again. I kept the acceleration up to the point of contact and made the
  rest of the rotation linear.
- **The bottle that went nowhere:** it rotated perfectly well, in the same spot. The next carton
  was moving on its own. I corrected the bottle's end position and checked that the two actually
  touched.
- **The drop:** horizontal and vertical movement edited separately, so the carton keeps moving
  forwards while it falls, with an Ease Out recoil when it lands.

## What I learned

I could get a movement right in isolation and still have the animation make very little sense.
I'd checked that the bottle rotated and that the carton moved, but not that they touched.

## Next: part B

In January I'll add materials and textures, a label on the bottle so you can see it turn, and a
simple setting for the contraption. For all the planning that went into getting a sugar cube into
a cup of tea, there's still no tea in the cup.

## Credits

- **Concept and filming:** my partner, who has a background in robotics and mechatronics, helped
  with the concept and filmed the reference footage with me.
- **AI:** I used ChatGPT to review the footage, troubleshoot Blender and keep notes on my process
  as I went.
