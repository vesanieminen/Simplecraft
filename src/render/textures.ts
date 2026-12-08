/**
 * Procedural textures (no external assets), all drawn on canvases:
 *  - a horizontal atlas of 32x32 *plant* cells (red flower, sunflower, grass
 *    tuft) sampled by the cross-quads with alpha-test cutout;
 *  - a horizontal atlas of 32x32 *block* cells: every block in the game is
 *    painted from here rather than flat-tinted (grass, dirt, stone, planks,
 *    bricks, glass, the candy colours, bedrock, scorch, dynamite…);
 *  - one extra *tileable* sheet for water (waterTexture), which lives outside
 *    the atlas so the sea can scroll without dragging its neighbours with it.
 *
 * A block face is only a few dozen pixels on screen and side faces lose about
 * half their brightness to the baked face shading, ambient occlusion and
 * Lambert light — so all of this is authored chunky and very bright.
 */

import * as THREE from 'three';
import {
  ATLAS_BOUNCY, ATLAS_BRICKS, ATLAS_CELL_COUNT, ATLAS_CHEST_BOTTOM, ATLAS_CHEST_INSIDE, ATLAS_CHEST_LID,
  ATLAS_CHEST_OPEN_TOP, ATLAS_CHEST_SIDE, ATLAS_DIRT, ATLAS_DOOR, ATLAS_DOOR_TOP, ATLAS_DYNAMITE_CAP, ATLAS_LADDER,
  ATLAS_DYNAMITE_SIDE, ATLAS_GLASS, ATLAS_GLOW, ATLAS_GRASS_SIDE, ATLAS_GRASS_TOP,
  ATLAS_LEAVES, ATLAS_LOG_END, ATLAS_LOG_SIDE, ATLAS_MUSIC, ATLAS_PLANKS, ATLAS_POWERED_RAIL, ATLAS_POWERED_RAIL_CROSS,
  ATLAS_RAIL, ATLAS_RAIL_CROSS, ATLAS_ROCK, ATLAS_ROOF_SIDE, ATLAS_ROOF_TOP,
  ATLAS_SAND, ATLAS_SCORCH, ATLAS_SPARKLE, ATLAS_STONE, ATLAS_WATER, ATLAS_WEAVE,
  PLANT_ATLAS_CELLS,
} from '../core/blocks';

export const PLANT_CELLS = PLANT_ATLAS_CELLS; // atlas cells side by side

/** number of cells in the block atlas (side by side) */
export const BLOCK_CELLS = ATLAS_CELL_COUNT;

export const S = 32; // cell size in px

function stem(ctx: CanvasRenderingContext2D, ox: number, x0: number, y0: number, y1: number, w: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(ox + x0, y0, w, y1 - y0);
}

function drawFlower(ctx: CanvasRenderingContext2D, ox: number, petal: string, center: string): void {
  // stems (three slightly leaning)
  stem(ctx, ox, 14, 14, 32, 2, '#3e7d35');
  stem(ctx, ox, 10, 18, 32, 2, '#478c3d');
  stem(ctx, ox, 19, 20, 32, 2, '#356b2e');
  // leaves
  ctx.fillStyle = '#4a9440';
  ctx.fillRect(ox + 8, 24, 5, 2);
  ctx.fillRect(ox + 19, 26, 5, 2);
  // petals: a chunky flower head
  ctx.fillStyle = petal;
  ctx.fillRect(ox + 11, 4, 10, 10);
  ctx.fillRect(ox + 8, 7, 16, 5);
  ctx.fillRect(ox + 13, 1, 6, 4);
  ctx.fillRect(ox + 13, 13, 6, 3);
  // bright petal tips
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(ox + 11, 4, 10, 2);
  // center
  ctx.fillStyle = center;
  ctx.fillRect(ox + 14, 7, 5, 5);
}

function drawTuft(ctx: CanvasRenderingContext2D, ox: number): void {
  // blades of grass fanning out, drawn as thin leaning bars
  const blades: [number, number, number][] = [
    [15, 6, 3], // [x at top, top y, width]
    [9, 10, 3],
    [21, 9, 3],
    [5, 16, 2],
    [26, 15, 2],
    [12, 4, 2],
    [19, 5, 2],
  ];
  for (let b = 0; b < blades.length; b++) {
    const [tx, ty, w] = blades[b];
    const base = 32;
    const shade = b % 3 === 0 ? '#4d9c43' : b % 3 === 1 ? '#5cae4e' : '#3f8536';
    ctx.fillStyle = shade;
    // simple leaning blade: fill a quad from base up to the tip
    const bx = 16 + (tx - 16) * 0.35;
    ctx.beginPath();
    ctx.moveTo(ox + bx - w, base);
    ctx.lineTo(ox + tx - w / 2, ty);
    ctx.lineTo(ox + tx + w / 2, ty);
    ctx.lineTo(ox + bx + w, base);
    ctx.closePath();
    ctx.fill();
  }
  // a couple of seed heads
  ctx.fillStyle = '#8fbf6a';
  ctx.fillRect(ox + 11, 12, 3, 4);
  ctx.fillRect(ox + 20, 14, 3, 4);
}

let cached: THREE.CanvasTexture | null = null;

/**
 * A baby tree for the sapling block: little trunk, a leafy hand of a crown.
 * Big enough that a planted sapling reads as "this will be a tree".
 */
function drawSapling(ctx: CanvasRenderingContext2D, ox: number): void {
  // trunk
  stem(ctx, ox, 14, 20, 32, 3, '#7a5230');
  stem(ctx, ox, 15, 20, 32, 1, '#a3754a');
  // two roots flaring into the ground line
  ctx.fillStyle = '#7a5230';
  ctx.fillRect(ox + 11, 30, 3, 2);
  ctx.fillRect(ox + 19, 30, 3, 2);
  // crown: chunky leaf clusters, bright where the sun hits
  ctx.fillStyle = '#3f8536';
  ctx.fillRect(ox + 8, 10, 16, 11);
  ctx.fillRect(ox + 11, 7, 10, 3);
  ctx.fillRect(ox + 5, 14, 4, 6);
  ctx.fillRect(ox + 23, 14, 4, 6);
  ctx.fillStyle = '#5cae4e';
  ctx.fillRect(ox + 10, 9, 12, 6);
  ctx.fillStyle = '#8ade68';
  ctx.fillRect(ox + 12, 8, 6, 3);
  ctx.fillRect(ox + 8, 12, 3, 3);
  // a couple of leaf tips poking out
  ctx.fillStyle = '#4d9c43';
  ctx.fillRect(ox + 6, 10, 3, 3);
  ctx.fillRect(ox + 24, 11, 3, 3);
}

export function plantAtlasTexture(): THREE.CanvasTexture {
  if (cached) return cached;
  const canvas = document.createElement('canvas');
  canvas.width = S * PLANT_CELLS;
  canvas.height = S;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawFlower(ctx, 0, '#ff5f5f', '#ffd23e');
  drawFlower(ctx, S, '#ffd23e', '#e2762d');
  drawTuft(ctx, S * 2);
  drawSapling(ctx, S * 3);
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  cached = tex;
  return tex;
}

// ---------------------------------------------------------------- block atlas

/** little pixel-art disc, drawn a pixel at a time so it stays chunky */
function disc(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string): void {
  ctx.fillStyle = color;
  for (let y = -r; y <= r; y++) {
    for (let x = -r; x <= r; x++) {
      if (x * x + y * y > r * r + r * 0.6) continue;
      ctx.fillRect(cx + x, cy + y, 1, 1);
    }
  }
}

function rect(ctx: CanvasRenderingContext2D, ox: number, x: number, y: number, w: number, h: number, color: string): void {
  ctx.fillStyle = color;
  ctx.fillRect(ox + x, y, w, h);
}

/** deterministic speckle: paper, grit, sand — never the same twice per cell */
function speckle(ctx: CanvasRenderingContext2D, ox: number, color: string, density: number, seed = 7): void {
  let s = seed;
  const rnd = (): number => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
  ctx.fillStyle = color;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) if (rnd() < density) ctx.fillRect(ox + x, y, 1, 1);
  }
}

/** a hard outline around the whole face, which is what makes a block a block */
function outline(ctx: CanvasRenderingContext2D, ox: number, color: string): void {
  rect(ctx, ox, 0, 0, S, 1, color);
  rect(ctx, ox, 0, S - 1, S, 1, color);
  rect(ctx, ox, 0, 0, 1, S, color);
  rect(ctx, ox, S - 1, 0, 1, S, color);
}

// --- the dynamite bundle -----------------------------------------------------

const DYNAMITE_STICKS: [number, number][] = [[1, 10], [12, 21], [23, 30]]; // [x0, x1]

/** one stick of dynamite, standing up, from x0..x1 */
function stick(ctx: CanvasRenderingContext2D, ox: number, x0: number, x1: number, topY: number): void {
  const w = x1 - x0 + 1;
  ctx.fillStyle = '#ff7d5c'; // the stick body
  ctx.fillRect(ox + x0, topY, w, S - topY);
  ctx.fillStyle = '#ffcdb9'; // light side
  ctx.fillRect(ox + x0, topY, 2, S - topY);
  ctx.fillStyle = '#e0492a'; // shadow side
  ctx.fillRect(ox + x1 - 1, topY, 2, S - topY);
  ctx.fillStyle = '#8e2b18'; // the gap between sticks
  ctx.fillRect(ox + x1, topY, 2, S - topY);
}

/** sides of the dynamite block: a bundle of three sticks in a paper wrapper */
function drawDynamiteSides(ctx: CanvasRenderingContext2D, ox: number): void {
  for (const [x0, x1] of DYNAMITE_STICKS) stick(ctx, ox, x0, x1, 1);
  // the kraft-paper band holding the bundle together, with stitching
  ctx.fillStyle = '#ffefd2';
  ctx.fillRect(ox, 12, S, 6);
  ctx.fillStyle = '#a8875a';
  ctx.fillRect(ox, 11, S, 1);
  ctx.fillRect(ox, 18, S, 1);
  ctx.fillStyle = '#6e5638';
  for (let x = 2; x < S; x += 5) ctx.fillRect(ox + x, 14, 2, 2);
  // hand-drawn "careful!" spark stamped under the band (no fonts, no assets)
  ctx.fillStyle = '#7a2a17';
  ctx.fillRect(ox + 15, 22, 2, 7);
  ctx.fillRect(ox + 12, 25, 8, 2);
  for (const [dx, dy] of [[-3, -3], [3, -3], [-3, 4], [3, 4]]) {
    ctx.fillRect(ox + 16 + dx, 25 + dy, 2, 2);
  }
  // paper foot of the bundle + dark rim along the top
  ctx.fillStyle = '#f2ddba';
  ctx.fillRect(ox, 29, S, 3);
  ctx.fillStyle = '#a8875a';
  ctx.fillRect(ox, 28, S, 1);
  ctx.fillStyle = '#8e2b18';
  ctx.fillRect(ox, 0, S, 1);
}

/** top/bottom of the dynamite block: the ends of the bundle + the fuse hole */
function drawDynamiteEnds(ctx: CanvasRenderingContext2D, ox: number): void {
  ctx.fillStyle = '#ff7d5c';
  ctx.fillRect(ox, 0, S, S);
  for (const [x0, x1] of DYNAMITE_STICKS) {
    const cx = Math.round((x0 + x1) / 2), cy = 16;
    disc(ctx, ox + cx, cy, 6, '#8e2b18');
    disc(ctx, ox + cx, cy, 5, '#e0492a');
    disc(ctx, ox + cx, cy, 4, '#ff7d5c');
    disc(ctx, ox + cx - 1, cy - 1, 2, '#ffcdb9');
  }
  // fuse hole in the middle stick, with a short stub of fuse
  disc(ctx, ox + 16, 16, 2, '#6e5638');
  ctx.fillStyle = '#a8875a';
  ctx.fillRect(ox + 15, 13, 2, 4);
  outline(ctx, ox, '#f2ddba');
}

// --- ground ------------------------------------------------------------------

/** dirt: soft clods of two browns */
function drawDirt(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#c07f49');
  speckle(ctx, ox, '#9c6534', 0.12, 3);
  for (const [x, y, r] of [[5, 7, 3], [20, 5, 2], [12, 19, 3], [26, 22, 2], [3, 26, 2]] as const) {
    disc(ctx, ox + x, y, r, '#a06a37');
    disc(ctx, ox + x - 1, y - 1, r - 1, '#d29259');
  }
}

/** grass top: bright green with little blade tufts */
function drawGrassTop(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#75c751');
  speckle(ctx, ox, '#5cab3f', 0.14, 11);
  ctx.fillStyle = '#8ade68';
  for (let i = 0; i < 26; i++) ctx.fillRect(ox + ((i * 7 + 3) % S), (i * 11 + 5) % S, 1, 3);
  ctx.fillStyle = '#4f9a35';
  for (let i = 0; i < 12; i++) ctx.fillRect(ox + ((i * 13 + 2) % S), (i * 5 + 9) % S, 2, 1);
}

/** grass side: the dirt block with a green fringe hanging over the top */
function drawGrassSide(ctx: CanvasRenderingContext2D, ox: number): void {
  drawDirt(ctx, ox);
  rect(ctx, ox, 0, 0, S, 5, '#75c751');
  rect(ctx, ox, 0, 5, S, 1, '#4f9a35');
  ctx.fillStyle = '#8ade68';
  for (let x = 0; x < S; x += 3) ctx.fillRect(ox + x, 1, 2, 3);
  ctx.fillStyle = '#75c751';
  for (const x of [1, 6, 13, 18, 24, 29]) ctx.fillRect(ox + x, 6, 2, 2);
  ctx.fillStyle = '#3f7d2b';
  outline(ctx, ox, '#3f7d2b');
  rect(ctx, ox, 0, 0, S, 1, '#8ade68');
}

/** scorch: what the rim of a crater looks like afterwards */
function drawScorch(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#8b6748');
  speckle(ctx, ox, '#4c3a2a', 0.18, 19);
  for (const [x, y, r] of [[7, 8, 4], [21, 6, 3], [14, 20, 4], [27, 24, 3]] as const) {
    disc(ctx, ox + x, y, r, '#3a2c20');
    disc(ctx, ox + x - 1, y - 1, r - 2, '#6b4f37');
  }
  ctx.fillStyle = '#2c211a';
  ctx.fillRect(ox + 2, 14, 12, 1); // cracks the blast left behind
  ctx.fillRect(ox + 18, 12, 11, 1);
  outline(ctx, ox, '#5b4430');
}

// --- stone, sand and wood ----------------------------------------------------

/** stone: cool grey boulders with dark cracks between them */
function drawStone(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#a7afba');
  for (const [x, y, w, h] of [[1, 1, 13, 12], [16, 2, 14, 10], [2, 15, 11, 13], [15, 14, 15, 15]] as const) {
    rect(ctx, ox, x, y, w, h, '#bcc4cd');
    rect(ctx, ox, x, y, w, 1, '#d3dae1');
    rect(ctx, ox, x, y + h - 1, w, 1, '#8b939e');
  }
  rect(ctx, ox, 14, 0, 2, S, '#868e99');
  rect(ctx, ox, 0, 13, S, 2, '#868e99');
  speckle(ctx, ox, '#98a0aa', 0.08, 5);
}

/** bedrock: the same idea, darker and sturdier */
function drawRock(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#666d7a');
  for (const [x, y, w, h] of [[1, 1, 13, 13], [16, 3, 13, 11], [3, 17, 12, 13], [18, 17, 12, 12]] as const) {
    rect(ctx, ox, x, y, w, h, '#7a8290');
    rect(ctx, ox, x, y, w, 1, '#949cab');
    rect(ctx, ox, x, y + h - 1, w, 1, '#4c525d');
  }
  speckle(ctx, ox, '#4c525d', 0.12, 37);
}

/** sand: pale grains */
function drawSand(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#f7e3ae');
  speckle(ctx, ox, '#e6cd8f', 0.16, 17);
  speckle(ctx, ox, '#fff6d8', 0.10, 23);
}

/** log side: bark with vertical grain */
function drawLogSide(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#9a6738');
  for (const [x, w, c] of [
    [1, 3, '#75491f'], [7, 2, '#b47c46'], [11, 4, '#75491f'],
    [18, 3, '#b47c46'], [23, 2, '#75491f'], [27, 4, '#87582b'],
  ] as const) rect(ctx, ox, x, 0, w, S, c);
  speckle(ctx, ox, '#653d18', 0.07, 13);
  rect(ctx, ox, 0, 0, S, 1, '#75491f');
  rect(ctx, ox, 0, S - 1, S, 1, '#75491f');
}

/** log end: growth rings */
function drawLogEnd(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#d5a96e');
  disc(ctx, ox + 16, 16, 14, '#c2925a');
  disc(ctx, ox + 16, 16, 11, '#d5a96e');
  disc(ctx, ox + 16, 16, 8, '#c2925a');
  disc(ctx, ox + 16, 16, 5, '#d5a96e');
  disc(ctx, ox + 16, 16, 2, '#ad7c46');
  outline(ctx, ox, '#75491f');
}

/** planks: four boards with real gaps, staggered butt joints, grain and nails */
function drawPlanks(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#a97e46'); // the dark gap behind the boards
  for (const y of [0, 8, 16, 24]) {
    rect(ctx, ox, 0, y, S, 7, '#f2c98c'); // the board
    rect(ctx, ox, 0, y, S, 1, '#ffe3ae'); // bright top edge
    rect(ctx, ox, 0, y + 6, S, 1, '#d3a463'); // shaded bottom edge
    // long pale grain streaks
    ctx.fillStyle = '#e2b473';
    for (let i = 0; i < 4; i++) {
      const gx = (i * 7 + y * 3 + 2) % 24;
      ctx.fillRect(ox + gx, y + 1 + (i % 3) * 2, 6 + (i % 2) * 4, 1);
    }
    // staggered butt joint: where one board ends and the next begins
    const seam = (y / 8) % 2 === 0 ? 6 : 22;
    rect(ctx, ox, seam, y, 1, 7, '#a97e46');
    rect(ctx, ox, seam + 1, y, 1, 7, '#ffe3ae');
    // nail heads near both ends
    for (const nx of [3, S - 5]) {
      ctx.fillStyle = '#7c5a2e';
      ctx.fillRect(ox + nx, y + 2, 2, 2);
      ctx.fillStyle = '#fff7e0';
      ctx.fillRect(ox + nx, y + 2, 1, 1);
    }
  }
}

/** bricks: red bricks over pale mortar, rows offset */
function drawBricks(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#f0e6d2');
  for (let row = 0; row < 4; row++) {
    const y = row * 8;
    const off = row % 2 === 0 ? 0 : 8;
    for (let col = -1; col < 3; col++) {
      const x = col * 16 + off;
      rect(ctx, ox, x + 1, y + 1, 14, 6, '#e35c40');
      rect(ctx, ox, x + 1, y + 1, 14, 1, '#f78060');
      rect(ctx, ox, x + 1, y + 6, 14, 1, '#b03d27');
    }
  }
}

/** door: wooden boards, two recessed panels, hinges and a round brass knob */
function drawDoor(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#c98d52'); // the door slab
  for (const x of [2, 10, 18, 26]) rect(ctx, ox, x, 1, 1, S - 2, '#a86e3a'); // board gaps
  speckle(ctx, ox, '#b87c44', 0.06, 43);
  rect(ctx, ox, 0, 0, S, 2, '#e0aa70'); // frame top
  rect(ctx, ox, 0, S - 2, S, 2, '#8a5a2c'); // frame bottom (shadow side)
  rect(ctx, ox, 0, 0, 2, S, '#e0aa70'); // frame left…
  rect(ctx, ox, S - 2, 0, 2, S, '#8a5a2c'); // …and right
  // two recessed panels: light face, dark inset edge
  for (const [py, ph] of [[5, 11], [19, 9]] as const) {
    rect(ctx, ox, 5, py, 22, ph, '#d9a766');
    rect(ctx, ox, 5, py, 22, 1, '#96632f');
    rect(ctx, ox, 5, py, 1, ph, '#96632f');
    rect(ctx, ox, 5, py + ph - 1, 22, 1, '#efd0a0');
    rect(ctx, ox, 26, py, 1, ph, '#efd0a0');
  }
  // hinges on the left edge
  ctx.fillStyle = '#5c4a38';
  ctx.fillRect(ox + 1, 4, 4, 3);
  ctx.fillRect(ox + 1, 24, 4, 3);
  ctx.fillStyle = '#8f7a5f';
  ctx.fillRect(ox + 1, 4, 4, 1);
  ctx.fillRect(ox + 1, 24, 4, 1);
  // brass knob on the right
  disc(ctx, ox + 27, 16, 2, '#8a5a2c');
  disc(ctx, ox + 27, 16, 2, '#f2c14e');
  ctx.fillStyle = '#fff3c4';
  ctx.fillRect(ox + 26, 15, 1, 1);
}

/**
 * The upper half of the two-block door: the same slab and frame, one tall
 * panel, and a little window so a kid can see who is on the other side.
 */
function drawDoorTop(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#c98d52'); // the door slab
  for (const x of [2, 10, 18, 26]) rect(ctx, ox, x, 1, 1, S - 2, '#a86e3a'); // board gaps
  speckle(ctx, ox, '#b87c44', 0.06, 71);
  rect(ctx, ox, 0, 0, S, 2, '#e0aa70'); // frame top
  rect(ctx, ox, 0, S - 2, S, 2, '#8a5a2c'); // frame bottom (shadow side)
  rect(ctx, ox, 0, 0, 2, S, '#e0aa70'); // frame left…
  rect(ctx, ox, S - 2, 0, 2, S, '#8a5a2c'); // …and right
  // one tall recessed panel, same style as the lower half's panels
  rect(ctx, ox, 5, 5, 22, 22, '#d9a766');
  rect(ctx, ox, 5, 5, 22, 1, '#96632f');
  rect(ctx, ox, 5, 5, 1, 22, '#96632f');
  rect(ctx, ox, 5, 26, 22, 1, '#efd0a0');
  rect(ctx, ox, 26, 5, 1, 22, '#efd0a0');
  // the window: dark reveal, pale glass, glazing bars and one bright pane
  rect(ctx, ox, 9, 9, 14, 14, '#6c4f30');
  rect(ctx, ox, 10, 10, 12, 12, '#cfe6f2');
  rect(ctx, ox, 10, 10, 12, 1, '#9fc4d8');
  rect(ctx, ox, 15, 10, 1, 12, '#7d9fb3');
  rect(ctx, ox, 10, 15, 12, 1, '#7d9fb3');
  ctx.fillStyle = '#f4fbff';
  ctx.fillRect(ox + 11, 11, 3, 3);
}

// --- the treasure chest ------------------------------------------------------

/** wooden boards for a chest face: warm base, darker gaps between the boards */
function chestBoards(ctx: CanvasRenderingContext2D, ox: number, base: string, gap: string, seed: number): void {
  rect(ctx, ox, 0, 0, S, S, base);
  for (const x of [1, 9, 17, 25]) rect(ctx, ox, x, 0, 1, S, gap);
  speckle(ctx, ox, gap, 0.05, seed);
}

/** a handful of gold coins, the whole point of the chest (`dy` slides the pile) */
function goldPile(ctx: CanvasRenderingContext2D, ox: number, dy = 0): void {
  disc(ctx, ox + 11, 25 + dy, 5, '#e0a52e');
  disc(ctx, ox + 21, 24 + dy, 6, '#f2c14e');
  disc(ctx, ox + 16, 27 + dy, 5, '#ffd23e');
  disc(ctx, ox + 8, 21 + dy, 3, '#ffd23e');
  disc(ctx, ox + 25, 20 + dy, 3, '#e0a52e');
  ctx.fillStyle = '#fff6ac';
  for (const [x, y] of [[9, 22], [20, 21], [15, 25]] as const) ctx.fillRect(ox + x, y + dy, 2, 2);
}

/**
 * The shut chest's four sides: boards, a lighter lid band across the top, iron
 * corners and a big brass lock dead centre, so every side says "treasure".
 */
function drawChestSide(ctx: CanvasRenderingContext2D, ox: number): void {
  chestBoards(ctx, ox, '#c08a4e', '#96632f', 61);
  rect(ctx, ox, 0, 0, S, 9, '#d9a766'); // the lid
  rect(ctx, ox, 0, 9, S, 1, '#7a4d22'); // where the lid meets the box
  rect(ctx, ox, 0, 0, S, 1, '#efd0a0');
  // iron corners and a strap down to the lock
  ctx.fillStyle = '#6b7482';
  for (const [x, y] of [[0, 10], [S - 3, 10], [0, S - 4], [S - 3, S - 4]] as const) {
    ctx.fillRect(ox + x, y, 3, 4);
  }
  rect(ctx, ox, 14, 9, 4, 5, '#f2c14e');
  rect(ctx, ox, 14, 13, 4, 1, '#a8762a'); // the hasp's hinge line
  // the lock: brass plate, dark keyhole, bright edge
  rect(ctx, ox, 11, 14, 10, 9, '#8a5a2c');
  rect(ctx, ox, 12, 15, 8, 7, '#f2c14e');
  rect(ctx, ox, 12, 15, 8, 1, '#fff3c4');
  disc(ctx, ox + 16, 18, 2, '#5c3d1c');
  ctx.fillStyle = '#5c3d1c';
  ctx.fillRect(ox + 15, 18, 2, 3);
  outline(ctx, ox, '#6e4520');
}

/** the lid seen from above: pale boards with a brass strap and rivets down the middle */
function drawChestLid(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#e8bf86');
  for (const y of [1, 8, 15, 22, 29]) rect(ctx, ox, 0, y, S, 1, '#c99a5f');
  rect(ctx, ox, 13, 0, 6, S, '#f2c14e');
  rect(ctx, ox, 13, 0, 1, S, '#fff3c4');
  rect(ctx, ox, 18, 0, 1, S, '#a8762a');
  ctx.fillStyle = '#8a5a2c';
  for (const y of [3, 14, 26]) ctx.fillRect(ox + 15, y, 2, 2);
  ctx.fillStyle = '#ffd23e';
  for (const y of [3, 14, 26]) ctx.fillRect(ox + 15, y, 1, 1);
  outline(ctx, ox, '#7a4d22');
}

/** the underside: dark boards crossed by iron braces */
function drawChestBottom(ctx: CanvasRenderingContext2D, ox: number): void {
  chestBoards(ctx, ox, '#6b472a', '#4c331d', 73);
  rect(ctx, ox, 0, 6, S, 3, '#5c6470');
  rect(ctx, ox, 0, 23, S, 3, '#5c6470');
  rect(ctx, ox, 6, 0, 3, S, '#5c6470');
  rect(ctx, ox, 23, 0, 3, S, '#5c6470');
  ctx.fillStyle = '#98a3b2';
  for (const [x, y] of [[7, 7], [24, 7], [7, 24], [24, 24]] as const) ctx.fillRect(ox + x, y, 1, 1);
  outline(ctx, ox, '#33241a');
}

/**
 * The climbing ladder. Two upright rails and bright rungs on a dark recessed
 * back — seen from a kid's camera a side face loses about half its light to
 * FACE_SHADE, so the wood is painted pale and the gaps deep.
 */
function drawLadder(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#5a3d22'); // the shadowed wall behind the ladder
  for (const y of [3, 9, 15, 21, 27]) rect(ctx, ox, 0, y, S, 2, '#493119'); // plank gaps
  for (const x of [5, 23]) { // the two rails, with a lit edge on each
    rect(ctx, ox, x, 0, 4, S, '#c89257');
    rect(ctx, ox, x, 0, 1, S, '#e6b478');
  }
  for (const y of [2, 11, 20, 29]) { // rungs: bright in the middle so they pop
    rect(ctx, ox, 5, y, 22, 3, '#e0b070');
    rect(ctx, ox, 5, y, 22, 1, '#f7d9a4');
    rect(ctx, ox, 5, y + 2, 22, 1, '#a8713a');
  }
  outline(ctx, ox, '#493119');
}

/**
 * Railway track. Steel on wooden sleepers on a bed of grit, running left to
 * right across the cell (the mesher transposes the UVs for the other way
 * round). A rail plate is only a few pixels tall on screen and its top face is
 * the only part usually visible, so the steel is painted almost white.
 */
function drawRail(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#5d5647'); // the ballast bed
  speckle(ctx, ox, '#726a58', 0.16, 61);
  for (const x of [3, 11, 19, 27]) { // sleepers, laid across the line
    rect(ctx, ox, x, 3, 4, S - 6, '#7c5227');
    rect(ctx, ox, x, 3, 1, S - 6, '#a3703c');
  }
  railPair(ctx, ox, 7, 21, '#aeb7c6', '#f2f6fb', '#616a79'); // the two steel rails
  outline(ctx, ox, '#3c372d');
}

/** two steel rails: a mid tone, a lit top edge and a shadow under each */
function railPair(ctx: CanvasRenderingContext2D, ox: number, y1: number, y2: number, mid: string, lit: string, dim: string): void {
  for (const y of [y1, y2]) {
    rect(ctx, ox, 0, y, S, 4, mid);
    rect(ctx, ox, 0, y, S, 1, lit);
    rect(ctx, ox, 0, y + 3, S, 1, dim);
  }
}

/** a crossing: the line carries on both ways, so steel runs both directions */
function drawRailCross(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#5d5647');
  speckle(ctx, ox, '#726a58', 0.16, 83);
  for (const y of [2, 9, 21, 28]) { // sleepers along both directions
    rect(ctx, ox, 0, y, S, 3, '#7c5227');
    rect(ctx, ox, 0, y, S, 1, '#a3703c');
  }
  for (const x of [2, 9, 21, 28]) {
    rect(ctx, ox, x, 0, 3, S, '#7c5227');
    rect(ctx, ox, x, 0, 1, S, '#a3703c');
  }
  railPair(ctx, ox, 8, 20, '#aeb7c6', '#f2f6fb', '#616a79'); // left-right
  railPairV(ctx, ox, 8, 20, '#aeb7c6', '#f2f6fb', '#616a79'); // and up-down
  outline(ctx, ox, '#3c372d');
}

/** the same pair of steel rails, standing up and down the cell */
function railPairV(ctx: CanvasRenderingContext2D, ox: number, x1: number, x2: number, mid: string, lit: string, dim: string): void {
  for (const x of [x1, x2]) {
    rect(ctx, ox, x, 0, 4, S, mid);
    rect(ctx, ox, x, 0, 1, S, lit);
    rect(ctx, ox, x + 3, 0, 1, S, dim);
  }
}

/**
 * The powered rail: the same steel on a red-painted bed with a bright band
 * down the middle, so a kid can see from far off where the cart gets a shove.
 */
function drawPoweredRail(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#8e3b2c'); // the painted bed
  speckle(ctx, ox, '#a4482f', 0.16, 47);
  for (const x of [3, 11, 19, 27]) {
    rect(ctx, ox, x, 3, 4, S - 6, '#5f3d24');
    rect(ctx, ox, x, 3, 1, S - 6, '#7c5227');
  }
  railPair(ctx, ox, 7, 21, '#b7c0cf', '#f7fbff', '#5f6673');
  rect(ctx, ox, 0, 14, S, 4, '#ffd24a'); // the booster band
  rect(ctx, ox, 0, 14, S, 1, '#fff2b0');
  outline(ctx, ox, '#4a2118');
}

/** the powered crossing: a boost whichever way the cart came */
function drawPoweredRailCross(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#8e3b2c');
  speckle(ctx, ox, '#a4482f', 0.16, 29);
  for (const y of [2, 9, 21, 28]) {
    rect(ctx, ox, 0, y, S, 3, '#5f3d24');
    rect(ctx, ox, 0, y, S, 1, '#7c5227');
  }
  for (const x of [2, 9, 21, 28]) {
    rect(ctx, ox, x, 0, 3, S, '#5f3d24');
    rect(ctx, ox, x, 0, 1, S, '#7c5227');
  }
  railPair(ctx, ox, 8, 20, '#b7c0cf', '#f7fbff', '#5f6673');
  railPairV(ctx, ox, 8, 20, '#b7c0cf', '#f7fbff', '#5f6673');
  rect(ctx, ox, 14, 0, 4, S, '#ffd24a');
  rect(ctx, ox, 14, 0, 1, S, '#fff2b0');
  outline(ctx, ox, '#4a2118');
}

/** the inside of the chest's walls, seen when you look down into an opened chest */
function drawChestInside(ctx: CanvasRenderingContext2D, ox: number): void {
  // the inside of a box is darker and smoother than its outside: plain boards,
  // a shadow at the bottom where the treasure lies, and the brass hinge band
  // along the top edge where the lid used to sit
  chestBoards(ctx, ox, '#7d5433', '#5c3d24', 89);
  rect(ctx, ox, 0, 0, S, 3, '#a8763f');
  rect(ctx, ox, 0, 3, S, 1, '#4c331d');
  rect(ctx, ox, 4, 1, 4, 1, '#f2c14e'); // the lid's hinge
  rect(ctx, ox, 24, 1, 4, 1, '#f2c14e');
  rect(ctx, ox, 0, 26, S, 6, '#3d2a1a'); // the dark foot of the inside
  for (const [x, y] of [[3, 27], [12, 29], [22, 27], [28, 30]] as const) rect(ctx, ox, x, y, 2, 1, '#2b1f16');
  outline(ctx, ox, '#3d2a1a');
}

/** the same chest seen from above: dark rim, a heaped-up pile of gold and gems */
function drawChestOpenTop(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#33241a');
  rect(ctx, ox, 3, 3, 26, 26, '#6e4520');
  rect(ctx, ox, 5, 5, 22, 22, '#2b1f16');
  goldPile(ctx, ox);
  disc(ctx, ox + 16, 17, 4, '#f2c14e');
  disc(ctx, ox + 16, 17, 2, '#fff3c4');
  // two cut gems glinting in the pile
  for (const [x, y, c] of [[8, 15, '#6fd3e8'], [24, 14, '#ff7ab8']] as const) {
    ctx.fillStyle = c;
    ctx.fillRect(ox + x, y, 3, 3);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(ox + x, y, 1, 1);
  }
  outline(ctx, ox, '#1f1710');
}

// --- see-through and special blocks -----------------------------------------

/** leaves: chunky green lumps with darker veins and gaps */
function drawLeaves(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#57b84a');
  for (const [x, y] of [[2, 2], [12, 1], [22, 3], [5, 12], [17, 13], [27, 15], [3, 23], [13, 25], [24, 26]] as const) {
    disc(ctx, ox + x + 3, y + 3, 4, '#6ccd59');
    disc(ctx, ox + x + 2, y + 2, 2, '#86e071');
  }
  ctx.fillStyle = '#347c2c';
  for (const [x, y] of [[8, 8], [20, 9], [10, 20], [26, 21]] as const) {
    ctx.fillRect(ox + x, y, 1, 4); // little twigs
    ctx.fillRect(ox + x - 2, y + 2, 2, 1);
    ctx.fillRect(ox + x + 2, y + 1, 2, 1);
  }
  speckle(ctx, ox, '#47953b', 0.09, 29);
}

/** glass: barely-there blue, one bright streak and a frame you can see */
function drawGlass(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#dff2fa');
  ctx.fillStyle = '#ffffff';
  for (const [x, y, w, h] of [[4, 3, 2, 12], [7, 3, 1, 8], [18, 8, 2, 14], [21, 12, 1, 7]] as const) {
    ctx.fillRect(ox + x, y, w, h);
  }
  ctx.fillStyle = '#a8d8ea';
  ctx.fillRect(ox, 0, S, 2);
  ctx.fillRect(ox, S - 2, S, 2);
  ctx.fillRect(ox, 0, 2, S);
  ctx.fillRect(ox + S - 2, 0, 2, S);
}

/** water: blue with wave lines and a little foam */
function drawWater(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#5cb4ee');
  ctx.fillStyle = '#8fd2f7';
  for (let y = 2; y < S; y += 6) {
    for (let x = 0; x < S; x += 8) {
      ctx.fillRect(ox + x, y, 5, 2);
      ctx.fillRect(ox + x + 4, y + 2, 4, 1);
    }
  }
  ctx.fillStyle = '#3a8ecb';
  for (let y = 5; y < S; y += 6) ctx.fillRect(ox, y, S, 1);
  ctx.fillStyle = '#e8f8ff';
  ctx.fillRect(ox + 6, 14, 3, 1);
  ctx.fillRect(ox + 22, 26, 4, 1);
}

/** glow block: a little sun */
function drawGlow(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#ffe774');
  disc(ctx, ox + 16, 16, 9, '#fff6ac');
  disc(ctx, ox + 16, 16, 5, '#fffef4');
  ctx.fillStyle = '#f6bd3e';
  for (const [x, y, w, h] of [
    [2, 2, 4, 1], [2, 2, 1, 4], [26, 2, 4, 1], [29, 2, 1, 4],
    [2, 28, 4, 1], [2, 25, 1, 4], [26, 29, 4, 1], [29, 25, 1, 4],
  ] as const) ctx.fillRect(ox + x, y, w, h);
}

/** bouncy block: springs in a row, so you know what it does */
function drawBouncy(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#ff77a5');
  ctx.fillStyle = '#ffd8e7';
  for (let y = 2; y < S; y += 8) {
    for (let x = 0; x < S; x += 8) {
      ctx.fillRect(ox + x + 3, y, 2, 2);
      ctx.fillRect(ox + x + 1, y + 2, 2, 2);
      ctx.fillRect(ox + x + 5, y + 2, 2, 2);
      ctx.fillRect(ox + x, y + 4, 2, 2);
      ctx.fillRect(ox + x + 6, y + 4, 2, 2);
    }
  }
  ctx.fillStyle = '#e0537f';
  ctx.fillRect(ox, S - 2, S, 2);
}

/** sparkle block: lavender with little four-point stars */
function drawSparkle(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#c6a3f5');
  for (const [x, y] of [[6, 5], [20, 3], [12, 15], [26, 18], [4, 25], [21, 27]] as const) {
    ctx.fillStyle = '#f7eeff';
    ctx.fillRect(ox + x, y - 2, 2, 6);
    ctx.fillRect(ox + x - 2, y, 6, 2);
  }
  speckle(ctx, ox, '#ad82e2', 0.09, 31);
}

/** music block: a chunky quaver (drawn with rects — no fonts involved) */
function drawMusic(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#8fe0d0');
  ctx.fillStyle = '#2f6f65';
  ctx.fillRect(ox + 12, 6, 2, 16); // stem
  ctx.fillRect(ox + 14, 6, 6, 2); // flag
  ctx.fillRect(ox + 18, 8, 2, 4);
  disc(ctx, ox + 10, 22, 4, '#2f6f65'); // note head
  ctx.fillStyle = '#eafffb';
  for (const [x, y] of [[4, 4], [26, 6], [24, 26]] as const) {
    ctx.fillRect(ox + x, y, 3, 1);
    ctx.fillRect(ox + x + 1, y - 1, 1, 3);
  }
}

/**
 * A terracotta roof tile, seen from the side: courses of curved tiles with
 * their rounded ends showing, and the shadow line where each course overlaps
 * the one below. Bright and chunky — a side face loses half its brightness.
 */
function drawRoofSide(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#c9563f'); // terracotta body
  // four courses of tiles: a light crown and a dark overlap line
  for (let row = 0; row < 4; row++) {
    const y = row * 8;
    ctx.fillStyle = '#f08a63'; // the lit crown of the course
    for (let c = 0; c < 4; c++) {
      const x = c * 8;
      ctx.fillRect(ox + x + 1, y + 1, 6, 4);
      ctx.fillRect(ox + x + 2, y, 4, 1);
    }
    ctx.fillStyle = '#8e3222'; // the gap under the next course's overlap
    ctx.fillRect(ox, y + 6, S, 2);
    ctx.fillStyle = '#e2704e';
    ctx.fillRect(ox, y + 5, S, 1);
  }
  // glaze highlights, and grit where the rain has run
  speckle(ctx, ox, 'rgba(255,214,190,0.30)', 0.05, 71);
  speckle(ctx, ox, 'rgba(120,40,25,0.35)', 0.04, 83);
  outline(ctx, ox, '#7d2b1c');
}

/**
 * The same tile seen from above (the tread you walk on, and the top of the rise
 * the next tile sits on): rows of overlapping courses running one way, so a
 * field of them reads as a roof even from the sky.
 */
function drawRoofTop(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#d9614a');
  for (let row = 0; row < 4; row++) {
    const y = row * 8;
    // the course: a lit band, then the rounded leading edge catching the sun
    ctx.fillStyle = '#f79468';
    ctx.fillRect(ox, y + 1, S, 4);
    ctx.fillStyle = '#ffb98f';
    ctx.fillRect(ox, y + 1, S, 1);
    // the joints between tiles in this course
    ctx.fillStyle = '#a03a26';
    for (let c = 0; c < 4; c++) ctx.fillRect(ox + c * 8 + 3, y, 2, 7);
    // the shadow the next course throws over this one
    ctx.fillStyle = '#8e3222';
    ctx.fillRect(ox, y + 6, S, 2);
  }
  speckle(ctx, ox, 'rgba(255,222,200,0.28)', 0.05, 97);
  outline(ctx, ox, '#7d2b1c');
}

/** the candy colours: near-white weave, so the block's own tint multiplies through */
function drawWeave(ctx: CanvasRenderingContext2D, ox: number): void {
  rect(ctx, ox, 0, 0, S, S, '#ffffff');
  ctx.fillStyle = '#ececec';
  for (let x = 0; x < S; x += 4) ctx.fillRect(ox + x, 0, 2, S);
  ctx.fillStyle = '#f6f6f6';
  for (let y = 0; y < S; y += 4) ctx.fillRect(ox, y, S, 2);
  ctx.fillStyle = '#dcdcdc';
  ctx.fillRect(ox, 0, S, 1);
  ctx.fillRect(ox, S - 1, S, 1);
  ctx.fillRect(ox, 0, 1, S);
  ctx.fillRect(ox + S - 1, 0, 1, S);
  speckle(ctx, ox, '#efefef', 0.07, 41);
}

type CellArt = (ctx: CanvasRenderingContext2D, ox: number) => void;

/** every atlas cell, keyed by its id from core/blocks.ts */
const BLOCK_ART: Record<number, CellArt> = {
  [ATLAS_DYNAMITE_SIDE]: drawDynamiteSides,
  [ATLAS_DYNAMITE_CAP]: drawDynamiteEnds,
  [ATLAS_GRASS_TOP]: drawGrassTop,
  [ATLAS_GRASS_SIDE]: drawGrassSide,
  [ATLAS_DIRT]: drawDirt,
  [ATLAS_STONE]: drawStone,
  [ATLAS_SAND]: drawSand,
  [ATLAS_LOG_SIDE]: drawLogSide,
  [ATLAS_LOG_END]: drawLogEnd,
  [ATLAS_PLANKS]: drawPlanks,
  [ATLAS_BRICKS]: drawBricks,
  [ATLAS_GLASS]: drawGlass,
  [ATLAS_LEAVES]: drawLeaves,
  [ATLAS_WATER]: drawWater,
  [ATLAS_GLOW]: drawGlow,
  [ATLAS_BOUNCY]: drawBouncy,
  [ATLAS_SPARKLE]: drawSparkle,
  [ATLAS_MUSIC]: drawMusic,
  [ATLAS_ROCK]: drawRock,
  [ATLAS_SCORCH]: drawScorch,
  [ATLAS_WEAVE]: drawWeave,
  [ATLAS_DOOR]: drawDoor,
  [ATLAS_DOOR_TOP]: drawDoorTop,
  [ATLAS_CHEST_SIDE]: drawChestSide,
  [ATLAS_CHEST_LID]: drawChestLid,
  [ATLAS_CHEST_BOTTOM]: drawChestBottom,
  [ATLAS_CHEST_INSIDE]: drawChestInside,
  [ATLAS_CHEST_OPEN_TOP]: drawChestOpenTop,
  [ATLAS_LADDER]: drawLadder,
  [ATLAS_RAIL]: drawRail,
  [ATLAS_RAIL_CROSS]: drawRailCross,
  [ATLAS_POWERED_RAIL]: drawPoweredRail,
  [ATLAS_POWERED_RAIL_CROSS]: drawPoweredRailCross,
  [ATLAS_ROOF_SIDE]: drawRoofSide,
  [ATLAS_ROOF_TOP]: drawRoofTop,
};

let cachedBlock: THREE.CanvasTexture | null = null;

let cachedWater: THREE.CanvasTexture | null = null;

/**
 * Water gets its own *tileable* sheet rather than a cell of the block atlas:
 * a flowing surface wants to move, and sliding the atlas's UVs would drag the
 * neighbouring artwork across the sea. Every wave here is a whole number of
 * periods across the tile, so it wraps without a seam, and `Game` drifts the
 * texture's offset a little every frame — ponds shimmer, floods look like they
 * are running.
 */
export function waterTexture(): THREE.CanvasTexture {
  if (cachedWater) return cachedWater;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext('2d')!;
  const img = ctx.createImageData(S, S);
  const px = img.data;
  const TAU = Math.PI * 2;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      // three crossing wave trains, all whole periods across the tile
      const w = Math.sin((x / S) * TAU * 2)
        + Math.sin((y / S) * TAU * 2 + 1.2)
        + 0.6 * Math.sin(((x + y) / S) * TAU * 3 + 0.5);
      const t = (w + 2.6) / 5.2; // 0..1
      let r: number, g: number, b: number;
      if (t > 0.76) { r = 0xe8; g = 0xf8; b = 0xff; } // foam sparkle
      else if (t > 0.58) { r = 0x8f; g = 0xd2; b = 0xf7; } // crest
      else if (t > 0.32) { r = 0x5c; g = 0xb4; b = 0xee; } // body
      else { r = 0x3a; g = 0x8e; b = 0xcb; } // trough
      const i = (y * S + x) * 4;
      px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  // same reason as the block atlas: tints in this game are plain linear values
  tex.colorSpace = THREE.NoColorSpace;
  cachedWater = tex;
  return tex;
}

export function blockAtlasTexture(): THREE.CanvasTexture {
  if (cachedBlock) return cachedBlock;
  const canvas = document.createElement('canvas');
  canvas.width = S * BLOCK_CELLS;
  canvas.height = S;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let cell = 0; cell < BLOCK_CELLS; cell++) {
    const art = BLOCK_ART[cell];
    if (!art) throw new Error(`block atlas: cell ${cell} has no artwork`);
    art(ctx, S * cell);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  // These faces are lit like every other block, and block colours in this game
  // are used as plain linear values — decoding the canvas as sRGB would make
  // the artwork much darker than the flat-tint blocks next to it.
  tex.colorSpace = THREE.NoColorSpace;
  cachedBlock = tex;
  return tex;
}
