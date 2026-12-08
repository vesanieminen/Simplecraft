# 🧱 Elocraft

![Elocraft — a kid's house in the meadow at golden hour](docs/screenshots/hero.jpg)

A colorful, controller-first voxel sandbox for kids — inspired by Minecraft
Creative mode, built for a 5-year-old and a parent on one couch.

- 🎮 **Play online right now:** <https://vesanieminen.github.io/Simplecraft/>
  (the repository is still named `Simplecraft`, its older name — same game)
  (in-browser save, see [How the world saves](#how-the-world-saves) — a split-screen
  couch session also works on one machine with two controllers plugged into it)
- No accounts, no internet needed after install, no external services.
- Two controllers on one computer = instant split screen (up to 4 players).
- A big world to explore: **128 × 128 × 64** blocks (four times the size of
  the first build), generated from a seed you choose.
- **Four worlds to pick from** at the start — Meadow, Islands, Mountains and
  Deep Forest — plus any seed, with a live map preview.
- A world that saves itself and survives restarts (one save per world).
- **Eight friendly animals** — sheep, bunnies, chickens, cows, and new
  pigs, horses, cats and foxes — each with a voice of its own.
- **Five kinds of fish** live in the lakes and the sea — minnows and sunfish
  travel in moving schools, and the golden fish is a rare glittering sight.
- **🎣 Fishing** — aim at the water, press the left trigger (LT / L2), and when the
  bobber dives, press again for a fish (see *Fishing* below).
- **🎒 A fish satchel** — every catch waits in the kid's pouch (see the 🐟
  chip on the HUD) until they press **D-pad ▾** / **I** and eat it right in
  the world, for a tasty boost.
- **Doors you can open, proper stairs, 🏠 roof tiles to finish a house with,
  🧗 ladders you can climb, treasure
  chests hidden in every world,
  slabs, saplings that grow into trees** — and planks that finally look like
  planks.
- **🛤️ Mine carts** — lay a line of track, set a cart down, hop in and it rolls.
  Red rails throw it along, and every world hides an abandoned railway with a
  cart standing in the middle of it (see *Mine carts* below).
- Glowing stars to collect, bouncy blocks, musical blocks, and a world
  full of textured flowers, grass tufts, lakes, and trees.

## Choosing your world

![Pick a world and a seed before anyone joins — with a live map preview](docs/screenshots/worlds.jpg)

Before anybody joins, press **Y / △** on a controller (or **F** on the
keyboard) to open the world chooser:

- 🌍 **World** — Meadow · Islands · Mountains · Deep Forest (left/right).
- 🎲 **Seed** — step it up and down, or hit **✨ Surprise me!** for a random one.
- The picture above is drawn from the same heightmap math the generator uses,
  so what you see is what you get.
- **▶ Start this world!** — every (world, seed) pair is saved separately, so
  each family member can keep their own builds.
- Grown-ups can also switch worlds mid-game from *Start → Grown-Ups → Choose
  World*, and the URL takes both: `?seed=12345&world=2`
  (`world` = 0 Meadow, 1 Islands, 2 Mountains, 3 Deep Forest).

## Fishing 🎣

Any lake, pond or flooded sandpit will do: stand on the shore, **aim at the
water** and press the left trigger (**LT / L2**, or **E** on the keyboard) — your
kid swings a little rod and a bobber arcs out and plops onto the surface. A
moment later something bites: the bobber dives and plops, so press the pet
button *again*. Too early and the hook comes up empty; too late and the fish
gets away.

- What bites mostly lives where you are fishing. **Minnows and sunfish
  travel in schools** that drift through the water together; puffers and
  bass prowl alone; the **golden fish** is rare and worth a fistful of stars.
- Every fish is worth stars with a splash and a fanfare — and then it goes
  into your **satchel** 🎒. The 🐟 chip under your name counts the catch, and
  **D-pad ▾** (or **I** on the keyboard) opens the pouch right in the world:
  pick a fish and eat it for a tasty boost.
  Minnows and puffers make your legs **boingy** 🦘, sunfish and bass make
  your feet **zoomy** 🌈, and a golden fish does both at once.
- The fish are shy — paddle up to a school and the whole flock darts away.
  Blasting a pond dry is not the way to catch lunch either: the fish rescue
  themselves to the nearest water and new ones drift in over time.

## My Worlds (saved games)

Because every world autosaves, the game keeps a list of them all:
**💾 My Worlds** — from *Start → Grown-Ups → My Worlds*, or *📚 My saved
worlds* inside the world chooser at the welcome screen.

- Every world you have ever played is listed, most recent first, with a map
  preview, the world theme, the seed, how many blocks are saved, and how long
  ago you last played.
- Highlight a world and press **A** to move the whole family into it — the
  builds come back exactly as you left them, saplings keep growing and lit
  dynamite keeps burning. Players start at the world's spawn point.
- 💾 **Save this world now** for grown-ups who want the belt *and* braces
  (autosave already fires a second after any change).
- 🗑 **Delete**: highlight a world and press **Y / △** (or **F**) — the row
  answers **SURE?** and a second press wipes that world for good. Moving the
  cursor away cancels; nothing else can be deleted by mistake.
- On the GitHub Pages site this list comes from that browser's storage; on
  the home server it comes from the server (plus anything you saved while it
  was briefly asleep).

## Launch

```bash
npm install
npm run dev
```

Then open **http://localhost:3000** — that's it. The terminal prints the
exact address to use from other computers.

Production mode (faster):

```bash
npm run build
npm start
```

## Playing together

### Two controllers, one computer (split screen)

![Two players sharing one world, each with their own camera and HUD](docs/screenshots/split.jpg)

1. Plug in two controllers (Xbox, PlayStation, or any standard pad).
2. Open the game in a browser. (Optional: press **Y / △** first to pick a
   world — see [Choosing your world](#choosing-your-world).)
3. **Player 1 presses any button** on their controller → pick a color, name
   and **costume** (**LB/RB** on the join card cycles Kid, Astronaut, Robot,
   Wizard, Dino, Cat and Knight) → press **A / ✕** to join.
4. **Player 2 presses any button** on the *other* controller → join card
   appears in a new half of the screen → confirm.
5. Split screen activates automatically. Side-by-side on wide screens,
   top/bottom on tall ones (change it in Grown-Up Settings).

Up to **four players** can join on one computer (2×2 grid). Just press a
button on each additional controller. You can also mix: player 1 on
keyboard + player 2 on a controller.

### Someone is finished playing

- **Start → 🚪 Leave** (press **A** twice — kids press everything, so it asks):
  that player goes home, *their part of the split screen closes* and the others
  get the space back. Their builds stay in the world.
- Press any button on that controller a moment later and a fresh join card
  appears, so a sibling can take the seat over.
- If the **last** player leaves, the welcome screen comes back.
- A controller that merely *falls asleep* keeps its seat and shows a wake-up
  card. A grown-up can clear those with
  *Start → 🧑 Grown-Ups → 💤 Waiting Players* (two presses again) — the
  sleeping players go home and the screen closes up.

### Other computers on the home network (LAN)

The dev server binds to `0.0.0.0`, so other computers on the same Wi-Fi
can open the address the terminal prints, e.g. `http://192.168.1.50:3000`.
(Sharing one world across computers — true multiplayer sync — is the next
milestone; see Roadmap. Today, each computer gets the same saved world.)

## Controller controls

| Button | Action |
|---|---|
| Left stick | Walk / swim / fly sideways |
| Right stick | Look around / aim |
| A / ✕ | Jump (hold while flying = up) |
| LT / L2 | **Build AND do the nice thing** — place the selected block (doors, ladders, chests, everything) *and* pet animals, open/close doors, open chests, cast & reel the fishing line, scoop or pour with the bucket. When the aim holds both a pet and a spot to build, the nice thing wins. Hold while flying = down |
| RT / R2 | **Break block** |
| X / ☐ | Also **Break block** (an extra alias for muscle memory) |
| LB / L1 | Previous block · previous costume on the join card |
| RB / R1 | Next block · next costume on the join card |
| Y / △ | Open the block palette (before anyone joins: choose a world) |
| D-pad | Navigate menus |
| Start / Options | Player menu (fly, camera, **costume**, home, help…) |
| B / ◯ | **Crouch** (sneak: slow, squat, never walks off ledges — tap again to stand) · Back / close in menus |

Everything is doable with a controller only — joining, palettes, menus,
settings, help, everything. The block palette is a real grid: **left/right**
step through blocks and **up/down** jump a whole row, so finding the one you
want is four presses, not twenty.

## Keyboard & mouse (optional)

WASD move · arrow keys look · Space jump · Ctrl crouch · RMB place · LMB break ·
Q/R cycle blocks · F palette · E pet animals / open doors · Esc menu · Enter confirm.

*(The trigger layout settled in November 2026, over two sittings: first the
kids wanted the comfy left trigger to do the building (they build far more
than they dig), then they wanted **everything** on it — "actions should
happen with the L2/LT button: placing a block, petting an animal, doors,
ladders". So **LT / L2 is both hands**: the nice thing (pet · open · pour ·
reel · spin) if the aim holds one, otherwise the block. **RT / R2 breaks**,
and **X / ☐** kept its break alias. Keyboard: **E** pets and opens,
**R-Click** builds, **L-Click** breaks — unchanged all year. The Grown-Ups
cannot turn this back; muscle memory will follow.)*

## Flowers you can actually pick

![Textured flowers, sunflowers and grass tufts — breakable with RT](docs/screenshots/plants.jpg)

Flowers, sunflowers and grass tufts are real textured plants: each one is a
pair of crossed quads painted from a procedural 32-px atlas (drawn in code,
still no image files). They sway in with the world, you walk straight through
them — and **RT / R2 breaks them**, because the break button also targets
things that aren't solid. Water sources and bedrock stay indestructible
(travelling water can be broken — see the water section), and plants
never get in the way when you place a block (the two aim at slightly
different things so both just work).

## Doors, slabs, stairs, ladders and saplings 🚪

New in the palette (Y / △), right next to the planks they're built from:

- **🚪 Door** — **two blocks high and half a block thick**, painted like a
  real door: two panels below, a tall panel with a little window above,
  hinges on one side and a brass knob at hand height. One press of the build
  trigger puts the whole thing in — no stacking blocks to size it. Press
  **LT / L2 / E** while looking at any part of it and the whole door swings
  open with a wooden creak: closed it keeps the rain (and cows) out, open
  it's a thin standing panel you walk straight through. Break any half and
  the whole door comes down. It stands the way you placed it, and it
  *remembers* which way it opens across saves and restarts.
- **⬛ Slab** — a flat wooden plate exactly **half a block tall**: walk into it
  from any side and you step up onto it, no jumping. Two stacked are a full
  block, a ring of them is a kerb, a shelf or a low garden wall. (Naming
  confession: this is the block the palette used to call *Stairs*. It is now
  called what it always was — and the real stairs below are new. Old worlds
  keep their plates exactly as they built them; they are simply labelled
  **Slab** now.)
- **🪜 Stairs** — a **proper step**: one half of the cell is a half-high tread,
  the other half is full height. Build one and it points *away* from you, so
  its riser leans against the wall you were aiming at and the step climbs away
  from where you are standing. Walk up the tread side and you climb a **whole
  block** without ever touching the jump button — tread, riser, tread. Put the
  next one one block over and one block up and you walk straight up a whole
  staircase, half a block per step: four steps is a door-step, eight is a wall.
  Walking into the back of a step is a real climb (jump, or spin it round),
  because a step has a front. If it landed the wrong way round, aim at it and press
  **LT / L2 / E**: it spins a quarter turn on the spot. Each step remembers which
  way it points, across saves and restarts.
- **🏠 Roof Tile** — the block a house finishes with. Terracotta tiles in the
  only shape a pitched roof can have in a world of cubes: half the cell is a
  tread, half of it is the rise to the next tile. Aim where you want the roof to
  go and press build — the tile leans against the wall you were aiming at and
  climbs *away* from you — then step one cell over and one block up and lay the
  next. Four tiles is a garden shed; a row up, a ridge, and a mirrored row back
  down the other side is a house. The courses are painted on the sides and the
  risers *and* on the tops, so the roofline reads as a roof from the meadow and
  from the sky. Tiles are solid, so kids can walk up the pitch to look after a
  roof (or sit on it). Aim at one and press **LT / L2 / E** to spin it a quarter
  turn, and every tile remembers which way it climbs across saves and restarts —
  the same shape, spin and memory as **🪜 Stairs**.
- **🧗 Ladder** — lean a ladder on a wall and **hold jump to climb it**. It is
  not a solid block: you walk *into* it, not onto it, and the moment you are
  in its cell gravity simply lets go. Hold jump for a steady hand-over-hand
  climb, hold the sneak/dive button (**Ctrl** / **B** / **◯** / **D-pad ▾** —
  the same button you use to dive in water) to slide back down, and hold
  nothing to cling to the rungs. Climb to the top rung and keep holding jump:
  the last bit is automatic — the kid swings over onto whatever the ladder
  leans against, so a ladder up a cliff becomes *getting on the wall*.
  Ladders need a wall: you can only place one against a solid block (or on
  top of another ladder), and it nails itself to the face you were aiming at,
  exactly like a stair points against a wall. Placed the wrong way round? Aim
  at it and press **LT / L2 / E**: it spins a quarter turn. Which wall it leans
  on survives saves and restarts.
- **🌳 Sapling** — plant one on clear ground, run off to build something,
  and about half a minute later it grows into a full tree — trunk, leaves
  and all, with a little sparkle and a toast. Saplings you leave behind
  keep growing the next time you join. (Chop the tree, plant the next one.)

And the wood shelf is complete: **logs** with bark sides and growth-ring
ends, **planks**, and **leaves** were already in the palette — now the whole
tree, from sapling to plank, is buildable by hand.

## Mine carts 🚃

![A line of track through the meadow: a crossing, a red rail, and a climb onto the shoulder](docs/screenshots/carts.jpg)

Track and rides, the way the big game does them — no switches to flip and no
power to wire up.

- **🛤️ Rail** — lay a line of track anywhere there is ground under it. Each piece
  works out its joins from the rails next door: bend the line and it bends, four
  rails meeting make a **crossing** (drawn as a crossing, ridden as one), and a
  rail placed one block up beside another makes a **climb** — a cart rolls up or
  down through that one cell. Track is not solid: kids walk over it, animals
  stroll across it, nobody trips.
- **⚡ Powered rail** — a red rail in the line. Any cart rolling over it is
  thrown along at a good clip, which is how a cart survives the whole length of a
  long line. A cart *parked* on one sets off by itself.
- **🚃 Mine cart** — a palette tool like the bucket rather than a block: aim at a
  rail (or at the grass) and press the build trigger, and a cart is set down
  there. Carts are saved, so the one you left at the top of the hill is still
  there when you come back.
- **Riding** — walk up to a cart and press **LT / L2 / E**: the kid sits down in
  the tub, **and the cart starts rolling** — the hop is the starting handle, so a
  ride begins the moment they get in. Aim at it and the button works from a few
  cells away; stand beside it and it works without even looking (that is what the
  🚃 toast promises). The
  **left stick leans the cart** — forward is the throttle, back is
  the brake, and leaning back on a parked cart turns it round and sends it the
  other way. At a junction the cart goes **the way the rider is looking**: look
  down the branch you want and lean in. That is the whole steering. Get out with
  the sneak buttons (**B / ◯ / Ctrl**) or **A**.
- **End of the line** — a cart that runs out of track leaves the sleepers, drops
  to the ground, rolls a little way and sits. Lay a rail under it and it is back
  on wheels. Two carts on one line bump and catch up; a running cart shoves kids
  and animals along (gently — nobody gets hurt).
![A kid leaning into the cart: the stick is the throttle, and the corner goes the way they are looking](docs/screenshots/carts-riding.jpg)

- **Every world hides an abandoned railway** beyond the starting meadow, laid
  along the contours with a red rail every few sleepers and a cart standing in
  the middle of the line. It comes out of the seed, like the treasure chests, so
  the same world keeps the same line forever — follow the sleepers and you have a
  ride without placing a single block.

## Treasure chests 📦

Every world hides **twelve treasure chests** out in the wild — never on the
starting meadow, always on dry ground with the sky above them, so the first
one is a walk rather than a step. They come out of the seed, so the same world
hides the same twelve treasures forever, and the hint ticker likes to nudge:
**🗝️ Find a treasure chest!**

A chest is a squat wooden box (0.85 of a block tall) painted with a brass lock,
an iron-banded lid seen from above and dark boards underneath. Look at one and
press **LT / L2 / E** — the same trigger that pets animals, swings doors and turns
stairs — and the lid comes up: gold particles, a jingle, and a toast telling
everybody on the couch what was inside. The treasure is rolled when the lid
lifts, and there is no inventory in this game, so the treasure is something
that *happens*:

- **⭐ A pile of stars** — four stars straight onto that player's counter.
- **🌟 Stars jumped out** — three real collectible stars pop out and hover over
  the chest until somebody grabs them.
- **🌈 Zoomy boots** — run half again as fast for thirty seconds, with a
  **🌈 Zoomy!** badge on that player's HUD while it lasts.
- **🦘 Boing boots** — mega jumps for thirty seconds (a **🦘 Boingy!** badge).
- **🐣 A surprise animal friend** — a random animal hops out of the chest and
  adopts that spot, voice included.
- **💎 A GIANT diamond** — twenty-five stars, and by far the rarest find.

An opened chest **stays opened**: press the button again and it tells you the
treasure is already yours, so nobody shakes the same chest twice. And it looks
opened the way a chest really does — **only the top opens**. The box keeps the
exact same sides and height it had when it was shut (so it is still the same
thing to stand on), while its top becomes an opening you can look down into:
a plank rim, the inside of the walls, and the gold still lying at the bottom
of them, with the lid hinged at the back and leaning up behind. Stack a block
on the opening and the inside tucks away — nobody draws an interior that
nothing can see. Chests are also in the block
palette, so children can hide their own — and one chest per (world, seed) pair
is a fair game of hide and seek.

## The whole barnyard 🐷

The meadow used to have sheep, bunnies, chickens and cows. Now there are
**eight kinds**, all box-built, all wandering, all harmless, all petable
with **LT / L2** (they hop and say hello):

- **🐷 Pig** — pink, flat snout, curly tail; goes *oink oink*.
- **🐴 Horse** — tall, brown, dark mane and tail, white blaze; a proper
  sliding whinny.
- **🐱 Cat** — orange, white chest, tail standing straight up; meows.
- **🦊 Fox** — dark-tipped ears and a big white-tipped tail; yips twice.

Roughly thirty animals live in each world. The kind list is dealt out
round-robin so every meadow really gets the full zoo, and the shy critters
(foxes, horses) stay rarer than the farm regulars. Every voice is
synthesized in code, like every pixel.

## Everything is painted, blocks and kids alike

![Every block type, painted from the atlas](docs/screenshots/blocks.jpg)

There are no flat-coloured cubes in Elocraft: every block is drawn
into one procedural 32-px atlas at startup — grass with a fringe over dirt,
dirt clods, stone boulders with cracks, sand grain, bark and growth rings on
log ends, planks with real board gaps, staggered joints and nail heads,
offset bricks over mortar, leaves with twigs, water with waves, the glow-block
sun, bouncy springs, sparkle stars, a music
note, bedrock boulders, scorched crater rims, painted doors, treasure chests
(lock, lid, gold inside) and the dynamite
bundle. The
eight candy colours keep their own bright tint and multiply a near-white
weave through it, so a Red block still reads as Red — it just looks like
painted building brick instead of solid plastic. Glass and water are painted
too, through the same see-through material.

The children are dressed the same way: a knitted jumper (collar, a stitched
pocket and two buttons on the front), denim trousers with a seam down the
leg, and the same little face as always. All of it is near-white weave, so
each player's chosen colour tints straight through — Strawberry stays
Strawberry, it is just knitted now.

Still no image files: every pixel above is drawn in code, exactly like the
flowers and the sky.

## Swimming — and how to get out

Lakes, rivers and the Islands world are properly swimmable: you bob at the
surface, paddle with the move stick and hold **A / ✕** to kick upward. Once
your head is clear of the water, that same button *pushes you out* — a real
jump, so you hop onto the bank or the rim of a pool instead of paddling in
circles. Fully submerged, kick up to the surface first. If a bank is more than
a block above the water, place a block or dig a step to make a stair.

## Water flows 💧

Water behaves like the big game, down to the numbers. The sea is made of
**source** blocks: eternal, and unbreakable — you will never drain the ocean
or fall through it. But dig into the shore and the sea **flows in**, and it
obeys the same rules the big game uses:

1. **It spreads exactly seven blocks.** A spring pushes travelling water out
   up to seven cells — one ninth thinner per cell — and then stops. That tidy
   ring is the reach, not a limitation: it is precisely how far water spreads
   in the big game.
2. **It only spreads where it has something under it.** Water never leans out
   into thin air: a cell spreads sideways only into a neighbour with ground (or
   settled water) below it.
3. **Where it runs out of ground, it falls — straight down.** Not diagonally,
   not a step at a time: the whole drop at once, in a single flow step, and the
   block under a fall is filled at *full strength* — exactly like the big game,
   where "a fluid can flow much farther if it flows downward occasionally".
   So a hillside flood is a staircase of waterfalls that each land at full
   force, and the pool at the bottom of a fall runs the full seven blocks
   again from where the water lands.
4. **It beelines for the drop.** Before spreading sideways, a cell looks (four
   cells of flat walking) for the nearest way down, and only flows the
   lowest-weight directions. Near a cliff that means water cuts one cell wide
   straight to the edge and goes over — no shallow lake fanning out over every
   shelf. On a flat floor, where nothing drops, it fans out symmetrically the
   way you would expect a puddle to.
5. **Two sources feed a third.** Where a stream is squeezed between two
   springs — beside and beside, or beside and above — it becomes a spring
   itself. Dig a scoop in a 2×2 pond and a third source grows to fill it,
   the same trick kids use for infinite water outside. (New springs are
   eternal like the sea; break the ones you don't want with a bucket first.)

- **Flowing water is real shallow water, at the big game's exact heights.**
  A spring's surface stands eight-ninths of the way up its cell, and travelling
  water loses exactly one ninth per cell of reach — the seventh cell is a thin
  one-ninth sheet. The surface is smoothed across cell corners, so a flood is
  one continuous sheet of water rather than a stack of tiles.
- **Break the flow to fight a flood.** Travelling water *can* be broken with
  RT / R2: scoop a gap across your trench and everything beyond it loses its
  chain to a source and gives up — the shallow end first, then back up the
  channel towards the water. Or just fill the trench with blocks. Sources never
  break. (This drying is the one place we borrow from Bedrock: Java's water
  never drains by itself, but a flood that never ends is no fun for kids —
  and the water bucket relies on it.)
- Sand sinks through it (and the displaced water rides up), flowers get
  washed over, and a fresh world's sea sits perfectly still until somebody
  changes something under it.

## The water bucket 🪣

The water block in the palette became a **tool**: every kid always carries
exactly one bucket, full or empty (the name under the crosshair says which).

- **Empty, look at a spring, press the left trigger (LT / L2)** — the
  bucket comes back full. Only a *source* fills it: travelling water is too
  thin to carry, which is the whole water sim in one sentence.
- **Full, look at a gap, press the same trigger** — a new eternal spring appears right
  there, and the water sets off spreading exactly like the sea does. Moats,
  waterfalls and indoor ponds are one bucket away.
- **Scoop the spring back out and the flood runs home**: travelling water can
  only stand where something deeper is holding it up, so once its spring is gone
  the water collapses from the shallow end and the dry line walks back up the
  channel towards where the water came from — the same trick the big game plays
  when you remove a source.
- The bucket's full/empty state is session-only, like the fish satchel:
  going home empties it.

## Rain, snow and the wandering sun 🌦️

Clouds drift across the sky, and now and then it **rains** — a soft hiss, a
silver curtain, occasionally a faraway crack of thunder through a heavy
downpour. Snow falls sometimes too, silent and slow. And the sun *circles*:
sunrise turns the world gold, noon is the bright blue you know, sunset goes
orange, and night is a deep starlit blue that never, ever goes truly black —
a pitch-black sky frightens kids, so the lights have a floor under them.

Grown-ups control the sky (*Start → 🧑 Grown-Ups*):

| Row | Choices |
|---|---|
| **🌦️ Weather** | Sometimes (a few minutes of dry, maybe a short shower) · Never · Always rain · Always snow |
| **☀️ Day & Night** | Day and night (the sun circles ~12 real minutes) · Always day · Always night · No sun or moon |
| **🌒 Shadows** | On · Off — the sun and moon throw blocky shadows; Off is the gentle choice for old tablets |

Both choices are saved on the tablet, and a parked sun parks instantly —
bedtime stories at perpetual sunset, or a rainstorm that never stops,
whichever the family wants.

![The wall and the tower throw long blocky moon-shadows across the meadow at dusk](docs/screenshots/shadows.jpg)

Everything above also lights the world: **shadows** are on by default, so
cliffs, walls, towers, animals and kids all shade the meadow — with a
soft moon shadow through the night. The sharpness suits itself to the
machine: smooth PCF shadows on any real graphics chip, crisp blocky ones
on old tablets, and the 🌒 Shadows row turns them off entirely.

## Treasure chests — and the grown-up switch 🔒

(See [Treasure chests](#treasure-chests-) above for the loot.) Because chests
are placeable now, there is a **🧑 Grown-Ups → 🧰 Treasure Chests: On/Off** row:
with it **Off**, the chest leaves the palette and no kid can place one — the
world's hidden chests are still there to find, but the loot spigot is closed.

## Dynamite 🧨

![A stick of dynamite with its fuse burning down](docs/screenshots/dynamite.jpg)

Dynamite sits in the block palette **and** on the shoulder-button favourites,
so a five-year-old finds it in two presses. Set one down and **it lights
immediately**: the fuse spits sparks and shrinks, the stick rattles, a chunky
yellow "!" bobs over it, and it hisses — the ticks get faster and louder until
it goes **BOOM** about two and a half seconds later. You *hear* the fuse
running out, so children learn to run clear without anyone having to tell them.

- **The blast really moves the world.** A sphere about three and a half blocks
  across of dirt, stone, wood, bricks, glass and plants is carved out, chunky
  debris flies off in the colours of whatever went, smoke drifts up, the sky
  flashes and the crater rim stays scorched. Bedrock and water always win, so
  the floor never collapses under anybody.
- **Everybody is fine.** Players and animals are launched into the air,
  completely unharmed, and land on their feet — a cartoon tumble, no health
  bar, no game over. The screen gives one warm little punch and each nearby
  camera shakes, so the kick is felt as well as seen.
- **Chain reactions.** Sticks near a blast catch light too, so a line of them
  goes off one after another.
- **Hitting a burning stick with RT / R2 does not take it off** — you bonk the
  stub and it pops almost at once, which is the fun way to hurry one along.
- Sticks are ordinary blocks: they live in the save, other blasts can carve
  them away, and one you left lying around is still burning when you come
  back. **Reset World** in the Grown-Ups menu (or a fresh world) tidies the
  mess, and every block a blast removed is undone the same way.

## How the world saves

- **On the GitHub Pages site** the game runs entirely in your browser: the
  world is saved in that browser's local storage (per computer, per
  browser). Great for playing instantly; for a shared family world, run
  the game from a computer at home as below.
- The terrain you start with is generated from a **seed + world theme**
  (default `20261102`, Meadow). Only player edits (blocks placed/removed,
  stars collected, and — since save **version 2** — doors and the way each
  one swings) are stored — a few KB, not the whole world.
- Grown-Up settings that belong to the whole browser — the **split-screen
  layout** and **sound on/off** — keep their own small `lbw-settings` key
  and come back after any reload. (Freeze is deliberately *not* remembered:
  the world always wakes up alive.)
- Edits are saved through the local server to
  `world-data/world-<seed>-<world>.json` (atomic write + backup + corruption
  recovery), with a browser-cache fallback if the server is briefly
  unreachable. Each world you choose gets its own file, so nobody overwrites
  anybody else's house. `GET /api/world/list` returns the saved worlds (seed,
  theme, last saved, edit count) for the My Worlds menu; a small
  `lbw-world-index` localStorage key does the same job when there is no
  server.
- Restart the server any time; your buildings are still there.
- **Reset the world** deliberately from *Start → Grown-Ups → Reset World*
  (asks twice).
- Grown-Up Settings (Start → 🧑 Grown-Ups) also has **Freeze Game** — the
  whole world stops dead, animals and players included, so a parent can
  pause the adventure — **Choose World** to move the family to a new
  world/theme/seed mid-game, **My Worlds** to play an old saved world again,
  and the **Split Screen** switch
  (Smart · Left/Right · Up/Down · 2×2 Grid).
- Use a different world per family with `?seed=12345&world=1` in the URL
  (each world + seed gets its own saved edits).

## Troubleshooting

- **Controller not detected** — browsers only expose gamepads after a
  button press and usually need one "activation": click the page once,
  press a button. Chrome/Edge/Steam Link work best. Firefox works but
  may need `gamepad.enabled`.
- **Both players joined with one controller** — press the *other*
  controller's button *first*; each controller is bound to whoever
  pressed it. A disconnected controller keeps its player's seat warm:
  press any button on it (or any new pad) to resume the same character.
- **Mouse cursor steals focus** — keyboard player 1 uses Esc for menus;
  game keeps running for everyone else.
- **Block won't place** — you can never place a block inside yourself or
  an animal (you'd get stuck); back up half a step.
- **Paddling in circles in the water** — hold the jump button: at the surface
  it pushes you out onto the bank. If the bank is higher than that, place a
  block or dig a step to make a stair out.
- **Low framerate on an old laptop** — close other tabs; the renderer is
  capped at 1.5× pixel ratio; quarter (4-player) panes cost the most.

## Testing status (honest)

Automated (Playwright, real Chromium, 71 tests): game loads error-free,
keyboard-only join, controller join/move/jump/build/cycle, palette with
D-pad, per-player menu + fly toggle, split-screen activation, 2×2
four-player grid, independent movement, one player's palette not pausing
the other, resize re-layout, controller disconnect/resume UI, and world
persistence across a server-backed reload. Plants render
from the textured atlas and **RT breaks them** (while water and bedrock
refuse to break and plants never block placement), the Grown-Up menu items
really work (Freeze stops the whole world dead, split-screen layouts cycle
through Smart/Left-Right/Up-Down/2×2, Reset World wipes edits, Choose World
starts a new theme+seed and the preview canvas actually paints a map), the
welcome-screen world picker (theme, surprise seed, start), menu
sub-screens receiving controller input, `?seed=…&world=…` handling, and
walking into a pond then **hopping back out** with the jump button held; a
player **leaving** so their half of the split screen really closes (pane, HUD
and card removed, the others go full screen, the freed controller can invite a
new player, and the welcome screen returns when the last one leaves), plus
clearing controller-asleep players from Grown-Up Settings. Dynamite is covered
too: placing a stick lights it, the blast carves a crater and scorches the rim
while bedrock and water shrug it off and the fuse meshes are cleaned up, RT
re-lights a burning stick instead of removing it, one blast lights its
neighbours (chain reaction), and a stick you left in the world is still
there — still burning — after a reload. The new art is checked too: the
atlas is decoded in the page and every cell must be drawn and different from
all the others, painted blocks must really reach the textured mesh channels
(including see-through glass and water), and the avatars must be wearing
cloth, denim and a jumper front. And no black hole in the sky, from any angle.
And no see-through terrain around a squat block: hidden-face culling is only
allowed against a neighbour that really fills its cell, which is why the walls
around a treasure chest (0.85 of a cell tall) keep their faces — a regression
this round, counted quad by quad in one chunk.
New this round: a **two-block-high, half-a-block-deep door** gets built with
one press of LT, stops a walking kid right at the panel (not
half a block short of it), swings open under the same trigger, lets them walk
through, closes from the other side, comes down as a whole door when any half
is broken, and reappears after a reload from the save with its swing;
the **block palette** really walks its grid — left/right step cells, up/down
jump whole rows and wrap; **releasing the mouse button stops building** (the
endless auto-placing bug: the swap left `mouseup` on the old mapping, so a
released right button stayed held forever); **slabs** (the half-plate the
palette used to call *Stairs*) step you up automatically from every side; real
**stairs** point away from whoever builds them, walk you up a whole block with
the jump button never touched, stop you at the back riser, spin a quarter turn
under the pet button, and keep the way they point across a reload (saves are
now **version 3**, which carries `stairFacing`); **treasure chests** hide
twelve per generated world, the pet button lifts the lid, one of six random
treasures really changes the world (stars on the counter, stars hovering over
the chest, a speed or jump boost, a new animal friend), an opened chest pays
out nothing twice and stays open after a reload; a planted sapling grows
into a recorded full tree; **first person** hides a body from its own camera
via three.js layers while every other camera keeps seeing it; the 10-row
player menu really **fits inside a half-height stacked pane**; grown-up
layout + sound settings come back from `lbw-settings` after a reload; and
all **eight animal kinds** live in every meadow.
New this round: **mine carts**. The joins a rail cell makes are read cell by
cell — a crossing really joins on all four sides, and a climb reads LINK_UP out
of the lower cell and LINK_DOWN back into the upper one — and the chunk mesh is
decoded to prove the mesher painted the *matching* rail art, so the track a kid
sees is the track a cart drives by. A cart set down on a red rail is thrown
along, runs clean off a dead end, lands on the grass and stops, and is back on
wheels when somebody lays track underneath it. A kid boards, leans the stick to
get going, takes the corner they were looking at, and hops out on the sneak
button, landing on their feet beside the cart. Carts come back across a reload
facing the way they were left (the save is now **version 6**, which carries the
cart map), and a cart that was taken away leaves a marked-empty cell behind so
the server's merge cannot bring it back to life.
New this round: **🏠 roof tiles**, and a cart that starts the moment a kid hops
in. A roof tile is the step shape wearing terracotta: the mesher draws exactly
the two boxes physics collides with, and the test decodes the atlas art off the
mesh UVs to prove both the sides and the walkable tops really carry the courses.
A row of tiles climbs away from whoever is raising the roofline, walking up them
lifts a kid half a block at a time with the jump button never touched, the pet
button spins one a quarter turn on the spot, and the roofline comes back after a
reload out of the same `stairFacing` map the stairs already use — no new field in
the save. A hop aboard is now the starting handle: the cart rolls off under the
kid (the e2e boards a parked cart, measures it leaving the cell it stood in, and
still finds the rider sitting in it).

```bash
npm test          # e2e suite (starts its own server on :3100)
npm run typecheck
```

**Physical controllers: tested on real hardware.** The family played it with an
**Xbox One** pad and a **PS5 DualSense** — both worked fine: joining, both
sticks, building, palette, menus, split screen and waking a sleeping
controller. The items below are what to re-check after any input change; the
**LT-builds-and-pets / RT-breaks trigger remap** (November 2026, round two),
the **door / slab / stairs / sapling** blocks, the **treasure chests** (**LT**
opens a lid, and a boost badge appears on the HUD), the **first-person
visibility fix**, the **Leave / Waiting Players** rows, and the **My Worlds**
saved-game list, and the **mine carts** (🛤️ ⚡ 🚃: laying track by aiming, setting
a cart down, boarding — the cart should be **rolling as soon as the hop lands** —
leaning the stick, hopping out), and the **🏠 roof tiles** (build one against a
wall so it climbs away from you, walk up the pitch, spin one with the pet button)
all still owe the couch a turn. Virtual pads in the automated
tests drive the exact same input abstraction (dead zones, edge detection,
button mapping all shared) — a good regression net, still not a substitute for
hardware QA.

1. Press **Y / △** on a pad at the welcome screen → the world chooser opens
   on that pad: D-pad moves, left/right switch world and seed, **✨ Surprise
   me!** rolls a seed, **A** starts that world. The map picture should match
   the world you end up in.
2. Press A on each pad → two join cards appear. In a card: D-pad changes
   name/color, A joins, B cancels.
3. Right stick looks around on both pads simultaneously.
4. **LT builds AND pets / RT breaks** (the November 2026 remap — check both
   pads really follow it): LT on free ground lays the selected block; LB/RB
   cycle; Y opens the palette; D-pad + A picks a block while the other kid
   keeps running around.
5. Walk up to a flower and hold **RT** — it pops into particles (and the
   block behind it survives, so you can also dig the ground under it).
   **X** breaks too, same action. Walk up to a sheep and tap **LT** — it hops
   and beeps *and no block goes down*, even with a brick selected (the nice
   thing outranks the build). Then LT on free ground beside the sheep: block.
   Hold **LT** with the trigger on a door: it opens the door once — it does
   *not* also wall the doorway in.
5b. Place a **door** with LT: it should stand two blocks high out of one
   press, half a block thick. Look at it (any half) and tap **LT**: the whole
   door swings open with a creak, walk through, tap LT from the other side to
   close it. Break the top half with **RT**: the whole door comes down. Place
   a **slab**: you step up onto the flat plate from any side, no jumping.
   Place **stairs** with LT: they should point *away* from you (riser against
   whatever you were aiming at); walk up the tread side and you climb a whole
   block without jumping, walk into the back and you stop at the riser; aim
   at one and tap **LT** and it turns a quarter turn (no block lands on it).
   Find (or place) a **treasure chest** and tap **LT**: the lid
   comes up, a toast names the treasure, and a boost (if you drew Zoomy or
   Boing boots) shows a badge on that player's HUD — tap LT again and the chest
   says it is empty. Plant a **sapling**, wait a moment:
   a tree. In the **block palette**, check the D-pad really goes up/down as
   well as left/right. Check all of this on the pad, not just in the
   automated tests, and build/break a few times on both triggers.
5d. Find the abandoned railway (or lay a line of **🛤️** yourself) and set a
    **🚃** down on it: aiming at a rail should place the cart, aiming at thin air
    should refuse. Walk up to it and tap **LT** — the kid climbs in. **Lean the
    left stick forward** and the cart sets off; pull the stick back and it slows,
    stops, and on a parked cart turns round and goes the other way. At a fork,
    **look** down the branch you want and lean in — the cart should follow the
    look, not the stick. Tap **B / ◯** (or **A**) and the kid hops out beside it.
    Ride one into a sheep: the animal is shoved, nobody is hurt, the cart keeps
    rolling. And lay a **⚡** in the line: a cart parked on it should start by
    itself.
6. Walk into a lake and hold **A** — you kick up to the surface, then hop out
   onto the bank instead of paddling in circles (works from the Islands sea too).
7. Start menu → Fly ON → A rises, **LT** descends (held LT in flight is the
   descent button only — it does not lay blocks down on the way), gentle
   landing.
8. Start → Grown-Ups: **Freeze Game** stops players *and* animals dead
   (menus still work), **Split Screen** cycles the layout, **Choose World**
   opens the picker, **Reset World** asks twice. Open **💾 My Worlds**: the
   D-pad walks the saved-world list and the map picture follows the
   highlight, **A** on a world loads it, **Y / △** on a world asks once
   (**SURE?**) and deletes on the second press, and from the welcome
   screen's chooser **📚 My saved worlds** ↔ **🌍 New world…** swap
   back and forth.
9. Unplug a controller mid-game → "controller asleep" appears → plug in
   (or press another pad) → same character resumes.
10. Start → 🚪 **Leave** → press **A** twice: that half of the screen closes,
    the other player goes full screen, and the sleeping seat is cleared by
    Start → 🧑 Grown-Ups → 💤 **Waiting Players** (also two presses). A moment
    later, a button on the left controller should open a fresh join card.
11. Analog: gentle stick tilts walk slowly; menus don't machine-gun.

## Roadmap

Implemented: a 128 × 128 × 64 voxel world (four world themes + any seed,
picked on a screen with a live map preview), building, textured plants,
eight kinds of animals, doors, slabs, real stairs, treasure chests with random
treasure hidden in every world, saplings that grow into trees, rails and
rideable mine carts (with an abandoned railway hidden in every world),
stars, special blocks, audio, particles, complete controller UX,
2–4 player split screen, per-world persistence with a saved-worlds menu, and
remembered grown-up settings.

Next (designed for): LAN multiplayer — the architecture already separates
*local player*, *remote player*, *controller*, *camera*, and *network
player*; the save API already merges concurrent writers, so Socket.IO
sync is the next step.

## Tech

TypeScript · Three.js · Vite · Node/Express (+ `ws` ready) · Playwright.
All art, models, and sounds are original and procedural — no Minecraft
assets. Original code, MIT-style for your family's fun.
