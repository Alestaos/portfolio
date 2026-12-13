---
title: "Potion Panic — Beta"
summary: "The Beta of Potion Panic: a real wizard, real ingredients, a lit and furnished room, sound and music, my first C++ class, and changes from two rounds of playtesting."
year: 2026
cover: ../../assets/projects/potion-panic-beta/00-wizard-and-hud.webp
coverAlt: "Potion Panic in play: the hooded blue wizard seen from behind in a brick room lit by a fireplace, with a cauldron on purple-glowing stones, framed Score 0 and Time 111 panels at the top and a parchment order for a Potion of Unwanted Visions on the right."
role: "Solo developer (coursework)"
engine: "Unreal Engine 5"
platforms: ["Windows"]
teamSize: 1
status: "in-development"
course: "MSc Computing (Games & XR), Software Engineering 1"
tags: ["Unreal Engine", "Blueprints", "C++", "Game development", "Playtesting", "Coursework"]
featured: false
order: 1
draft: false
itchUrl: https://alestaos.itch.io/potion-panic-beta-1
videos:
  - src: https://alestaosmedia.blob.core.windows.net/videos/potion-panic-beta/01.mp4
    poster: ../../assets/projects/potion-panic-beta/posters/gameplay.webp
    caption: "A full round of the Beta, from the first order to the win screen (no sound)."
gallery:
  - src: ../../assets/projects/potion-panic-beta/02-room-in-play.webp
    alt: "The wizard by the bed, looking across the room to the fireplace and the cauldron on its ring of purple-lit stones, under a stone ceiling."
    caption: "The smaller room, with the ceiling Tim asked for and the lighting pass."
  - src: ../../assets/projects/potion-panic-beta/03-portal-in-play.webp
    alt: "The wizard near a window, with a swirling blue and white portal filling the arched doorway in the brick wall beside them."
    caption: "The portal in the doorway, made with my own material."
  - src: ../../assets/projects/potion-panic-beta/01-potion-brewed.webp
    alt: "A blue potion bottle pops up with the words 'Potion of Unwanted Visions' in front of a purple-lit cauldron, with framed Score 70 and Time 105 panels at the top."
    caption: "The 'potion brewed' popup, added after Tim's playtest. Taken from my screencast."
  - src: ../../assets/projects/potion-panic-beta/04-wizard-retargeted.webp
    alt: "A hooded wizard in a purple and blue robe standing on the wooden floor among coloured ingredient spheres, with a 'Pickled Eyeball' label."
    caption: "The new wizard in game for the first time, after retargeting, before the ingredients got their models."
---

## What it is

The Beta of [Potion Panic](/games/potion-panic-alpha), my Unreal Engine 5 comedy game for
Software Engineering 1 on my MSc in Computing (Games & XR). You're still the world's
least-qualified wizard, racing the clock to carry the right ingredients to the cauldron, but the
Alpha's grey mannequin and coloured spheres are gone.

## What's new since the Alpha

- **Player:** a wizard model, retargeted onto Unreal's mannequin animations.
- **Room:** smaller, with a ceiling, a swirling portal in the doorway, mist, and trees and grass
  outside the windows.
- **Ingredients:** real models instead of spheres. They respawn when used, stay put until you
  carry them, and their labels only show when you're close.
- **Architecture:** the cauldron talks to ingredients through an interface (`BPI_Consumable`)
  instead of casting.
- **UI:** a restyled HUD with framed score, timer and order panels, and a "potion brewed" popup.
- **Feel:** a lighting pass with locked exposure, 3D sound for the bubbling cauldron, the
  crackling fire and the plop of an ingredient going in, plus background music.

## My first C++ class

`AIngredientBase` is a C++ base class for the ingredients. If an ingredient gets lost, for
example knocked out of the room, it sends it back to its plate. Claude wrote the class and
explained it line by line; I built it, reparented the ingredients onto it, tested it and found a
bug in it.

## Playtesting

Tim played it on 5 December. He finished his first round and found the win "satisfying", but in
the second round he walked into an ingredient and kicked it clean out of the room, then did the
same to the second one. With no way to reset, the round couldn't be finished. He also found the
cauldron hard to get close enough to, missed any feedback when a potion was made, and said the
scene felt static.

From his notes I:

- let the player walk through dropped ingredients instead of kicking them,
- added the C++ class that sends lost ingredients home (his idea),
- made the cauldron's catchment area bigger,
- added the potion popup, the sound and the ceiling, and did a lighting pass.

He retested on 7 December. Nearly everything from the first session was fixed, and he gave it
4 out of 5 and said he'd play again. The stones round the cauldron were still fiddly, but the
build was feature-frozen by then, so I parked them.

**Limits:** there was one tester, and he wasn't a cold tester. With more time I'd test with two or
three people who'd never seen the game.

## Known issues

- The room can take a few seconds to appear the first time you launch the game.
- The stones round the cauldron are fiddly to get over.
- Two of the same ingredient side by side have overlapping labels.
- The popup text can be hard to read against the room.
- The window wall has a texture issue.

## Credits

- **Models (Fab):** *Medieval Room Kit* by 1Luka2 (CC BY 4.0); *Enchanted Potion Room (Free)*
  by StellarMagic; *Wizard for Battle Polyart* by Dungeon Mason (the player); *Alien Flora* by
  OlegVerenko (AI-generated, per its listing); *Cartoon Free Food Pack* by Mnostva Art;
  *low poly eye* by Hotboom; *Not So Happy Easters* by Andy Cuccaro; *Cauldron Of Eyes* by
  nheitzman; *Stylized Fried Pork Knuckle and Vegetables* by Daria Borovleva; *Grass Material
  Pack* by Stone Material; *Low Poly Tree Set* by Zulhilmi Zakaria; plus *Magic Props*, an
  *Alchemy Potions* pack, a stylised wizard hat and a wizard's desk.
- **Sound (Pixabay):** *MagicCauldronBubbling* by katzlbt, *Fire Crackling Sound* by
  SoundReality and *Plop Sound made with my mouth* by BlueSiren.
- **Font:** Lilita One (Google Fonts, SIL Open Font License).
- **Portal:** a nebula texture from Magnific.com that I distorted in Photoshop, in my own
  material.
- **Music:** "Potion Panic". Lyrics and story by me, restructured for Suno by ChatGPT, music by
  Suno.
- **Epic Games:** the Third Person template and Level Prototyping content.
- **AI use** (the module allowed open use, and every use was logged):
  - **Claude** compared wizard models and gave me steps for retargeting, ingredient respawn,
    the interface and the HUD. It sorted Tim's feedback by priority and wrote the C++ class.
  - **ChatGPT** regenerated the HUD frames from my Illustrator concept after the file got
    corrupted, made the five placeholder potion bottles from my prompts, and put the menu image
    together.
  - I chose what to change, built it all in Unreal, ran the playtests and decided what to act
    on.
