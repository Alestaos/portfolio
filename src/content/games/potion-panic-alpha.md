---
title: "Potion Panic — Alpha"
summary: "The Alpha of Potion Panic, my first Unreal Engine 5 game: race the clock as the world's least-qualified wizard, carrying ingredients to the cauldron to fill potion orders."
year: 2026
cover: ../../assets/projects/potion-panic-alpha/01-gameplay.webp
coverAlt: "Third-person view of the grey Unreal mannequin in a walled room with a wooden floor under a blue sky, with coloured ingredient spheres and a cauldron behind it, and the score, timer and the order for a Potion of Unwanted Visions in white text at the top left."
role: "Solo developer (coursework)"
engine: "Unreal Engine 5"
platforms: ["Windows"]
teamSize: 1
status: "prototype"
course: "MSc Computing (Games & XR), Software Engineering 1"
tags: ["Unreal Engine", "Blueprints", "Game development", "Coursework"]
featured: false
order: -4
draft: false
added: 2026-12-13T11:00:00.000Z
itchUrl: https://alestaos.itch.io/potion-panic-alpha
videos:
  - src: https://alestaosmedia.blob.core.windows.net/videos/potion-panic-alpha/01.mp4
    poster: ../../assets/projects/potion-panic-alpha/posters/gameplay.webp
    caption: "A full round of the Alpha, from the first order to the win screen, recorded in the Unreal editor (no sound)."
gallery:
  - src: ../../assets/projects/potion-panic-alpha/02-main-menu.webp
    alt: "The Potion Panic main menu: an illustrated parchment in a wizard's workshop explaining how to move, how to pick up and drop ingredients, the goal and how you lose, ending with 'Remember: Mistakes are expected. Explosions are optional.'"
    caption: "The main menu doubles as the instructions. I wrote the text and made some of the background, and ChatGPT put the final image together."
  - src: ../../assets/projects/potion-panic-alpha/03-room-blockout.webp
    alt: "Unreal editor view of a rectangular room built from white brick wall pieces around a wooden floor, on a grey grid."
    caption: "Blocking out the room from a modular kit, wall piece by wall piece."
  - src: ../../assets/projects/potion-panic-alpha/04-cauldron.webp
    alt: "The mannequin standing behind a black cauldron in the foreground, with a pink ingredient sphere in the air beyond it, 'Wrong Ingredient' in small text at the top left and the score dropped to 225."
    caption: "Drop the wrong ingredient in the cauldron and you lose 5 points."
  - src: ../../assets/projects/potion-panic-alpha/05-win-screen.webp
    alt: "The mannequin beside the cauldron with 'YOU WIN, Final Score: 285' and Play Again and Main Menu buttons in the middle of the screen."
    caption: "Finish all four orders before the timer runs out to win, then play again or go back to the menu."
---

## What it is

You play the world's least-qualified wizard. Potion orders come in, and you carry the right
ingredients to the cauldron before the timer runs out, while your familiar follows you round the
room. It's my first Unreal Engine project, made for the Alpha assessment of Software Engineering 1
on my MSc in Computing (Games & XR).

The Alpha is about the core loop and the Blueprint behind it: carrying ingredients, the cauldron,
orders, score and time. The art was saved for the [Beta](/games/potion-panic-beta), so the
ingredients here are coloured spheres with name labels and the player is Unreal's grey mannequin.

## How it plays

- **Move** with W A S D, **look** with the mouse and **jump** with Space.
- **E** picks up an ingredient and **E** again drops it.
- Right ingredient: **+10**. Order complete: **+50**. Wrong ingredient: **−5**.
- Finish all four orders to win. If the 120-second timer runs out first, you lose.

The potions include the Potion of Explosive Flatulence, the Potion of Unwanted Visions and the
Potion of Questionable Transformation, made from things like a Potato of Destiny, a Questionable
Egg and a Pickled Eyeball.

## What I built

- **Main menu and levels:** a menu widget, a Level Blueprint to start the game, and a packaged
  Windows build.
- **Ingredients:** physics objects you can carry and drop, built as a parent Blueprint with a
  child for each ingredient, with floating name labels.
- **The cauldron:** a trigger that checks each ingredient against the current order.
- **Orders, score and timer:** four orders in a row, shown on a HUD with the score and time left.
- **Win and lose:** an end screen with Play Again and Main Menu.
- **The familiar:** a basic AI that checks where you are every 0.4 seconds and follows you,
  stopping 200 units away. It started as a patrol, and I changed it to follow the player.
- **Version control:** the project lives in Diversion, which handles Unreal's large binary files.

## Known issues at the Alpha

- A short hitch when the game level first loads in the packaged build.
- The familiar is an unrigged placeholder, so it glides instead of walking.
- The ingredients are coloured spheres for now.

## Credits

- *Medieval Room Kit* by 1Luka2 (Fab, CC BY 4.0).
- From Fab: *Enchanted Potion Room*, *Magic Props: Free Low Poly Asset Pack* (including the
  cauldron), an *Alchemy Potions* pack, a stylised wizard hat and a wizard's desk.
- Epic Games: the Third Person template and Level Prototyping content.
- AI use (the module allowed open use, and every use was logged): Claude helped me scope the
  idea down to an Alpha, walked me through Unreal step by step, and found bugs from my
  screenshots and logs. ChatGPT put the main menu image together from my text and part of the
  background. The game idea, the scope, the names and score values are mine, and I built every
  Blueprint myself.
