import {
  BoxGeometry, Color, DirectionalLight, Group, HemisphereLight, InstancedMesh,
  Matrix4, MeshLambertMaterial, OrthographicCamera, Scene, WebGLRenderer,
} from "three";

type Block = [x: number, y: number, z: number, w: number, h: number, d: number, color: number];

// All coordinates are local to the island. Split the static terrain and moving
// details into two draw calls, so rotating the model never rebuilds the terrain.
export function createScene(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-12, 12, 11, -11, 0.1, 100);
  camera.position.set(13, 14, 23);
  camera.lookAt(0, 0, 0);
  const island = new Group();
  const sun = new DirectionalLight(0xffe0b5, 2.45);
  sun.position.set(-6, 9, 4);
  const rim = new DirectionalLight(0xcc9aff, 2.25);
  rim.position.set(4, 5, -8);
  scene.add(island, sun, rim, new HemisphereLight(0xfff0ff, 0x947de2, 1.65));

  // Seed the variations so the still and live views match on every visit.
  let seed = 539;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const choose = (palette: number[]) => palette[Math.floor(random() * palette.length)];
  const blocks: Block[] = [];
  const box = (...block: Block) => blocks.push(block);
  const rock = [0x625691, 0x443968, 0x7867ae, 0x544979, 0x514386];
  const moss = [0x76bd95, 0x72b28b, 0x4ca584, 0x5bad89];
  const water = [0x439de5, 0x45b9e8, 0x4891eb, 0x5ecbe7];
  const stream = (z: number) => z > 1 ? -2 : z > -3 ? -3 : -4;
  for (let x = -7; x <= 7; x++) {
    for (let z = -7; z <= 7; z++) {
      const r = Math.hypot(x, z);
      const river = x === stream(z) || x === stream(z) + 1;
      if (r > 7.25 + random() * .5 && !(river && z === 7)) continue;
      const depth = 1.8 + (7.5 - r) * .75 + random() * 1.85;
      box(x, -depth / 2, z, .995, depth, .995, choose(rock));
      box(x, -.32, z, 1, .7, 1, choose([0x795684, 0x906587, 0x855678]));
      if (river) {
        box(x, .18, z, 1, .34, 1, choose(water));
        if (random() > .5) box(x, .36, z, .65, .025, .09, 0xbafaff);
        continue;
      }
      const path = x >= 0 && x <= 2 && z > 0;
      box(x, .27, z, 1, .54, 1, path ? choose([0xd8a273, 0xf1c187, 0xe9b884]) : choose(moss));
      if (path || (Math.abs(x - 1) < 3 && z <= 1 && z >= -4)) continue;
      if (random() < .47) {
        const h = random() * .38 + .18;
        box(x, .54 + h / 2, z, .17, h, .16, 0x40856c);
        box(x, .56 + h, z, .24, .24, .24, choose([0xffcf68, 0xff81ad, 0xfff5cf, 0x81d674]));
      }
      if (r > 6 && random() < .4) {
        const h = .7 + random() * 1.85;
        box(x * 1.06, .48 - h / 2, z * 1.06, .55, h, .48, 0x398072);
      }
    }
  }

  // The river breaks into thin, staggered ribbons as it leaves the cliff.
  for (let i = 0; i < 10; i++) {
    const length = 3.8 + random() * 2.5;
    box(-2.4 + i * .2, .35 - length / 2, 7.6, .2, length, .22, choose(water));
  }
  for (const [x, z, size] of [[-5, 2, 1.2], [-6, -2, 1.4], [-4, 4, .76], [5, -3, 1.39],
    [6, 1, .9], [4, 4, .62], [-1, -5, 1.2], [2, -5, .95]]) {
    box(x, .5 + size, z, .48 * size, size * 2, size * .48, 0x623960);
    for (let i = 0; i < 4; i++) {
      const span = (2.9 - .67 * i) * size;
      const shade = [0x234666, 0x215d72, 0x298279, 0x5abc9c][i];
      const y = .55 + size * (1.55 + i * .91);
      box(x, y, z, span, 1.1 * size, span * .66, shade);
      box(x, y + .03, z, span * .66, 1.1 * size, span, shade);
    }
  }

  // Cabin, ridge tiles, window frames, doorstep, lantern and fence.
  const beams = 0x4a2848;
  box(1, .74, -1.5, 5.7, .4, 5, 0x534060);
  for (let i = 0; i < 9; i++) {
    box(1, 1.1 + i * .4, -1.5, 5.45, .39, 4.65, i % 2 ? 0xb66045 : 0xc07750);
  }
  for (const x of [-1.57, 3.57]) {
    for (const z of [.77, -3.78]) box(x, 2.7, z, .36, 3.65, .36, beams);
  }
  for (let i = 0; i < 7; i++) {
    const r = 3.0 - i * .46;
    const y = 4.4 + i * .45;
    box(1, y, -1.5, r * 2, .48, 4.61, 0xa45542);
    for (const sign of [-1, 1]) {
      box(1 + r * sign, y, -1.5, .74, .57, 5.95, 0x4b2646);
      for (let j = 0; j < 8; j++) {
        box(1 + r * sign, y + .31, -4.11 + j * .75, .72, .22, .74,
          choose([0xc7485b, 0xf46d57, 0xde5063, 0xe25348]));
      }
    }
  }
  box(1, 7.48, -1.5, .68, .3, 6, 0xff9967);
  box(2.6, 6.7, -2.7, .82, 2.7, .84, 0x8c5263);
  box(2.6, 8.08, -2.7, 1.09, .3, 1.08, beams);
  box(1, 2.3, .92, 1.32, 2.8, .25, beams);
  box(1, 2.25, 1.08, 1.02, 2.58, .12, 0x884348);
  box(1.33, 2.08, 1.19, .14, .14, .16, 0xffce68);
  box(1, .76, 1.51, 2.22, .43, .95, 0x9e5e47);
  for (const [x, y] of [[-.62, 2.86], [2.62, 2.86], [1, 5.19]]) {
    box(x, y, .94, 1.3, 1.52, .22, beams);
    for (const dx of [-.26, .26]) for (const dy of [-.32, .32]) {
      box(x + dx, y + dy, 1.07, .435, .54, .12, dy < 0 ? 0xff9f33 : 0xffeb78);
    }
    box(x, y - .78, 1, 1.55, .13, .52, beams);
  }
  for (const z of [-2.7, -.83]) {
    box(3.75, 2.72, z, .25, 1.8, 1.34, beams);
    box(3.9, 2.72, z, .12, 1.45, 1, 0xffc33e);
    box(3.98, 2.72, z, .1, .12, 1, beams);
  }
  for (const x of [3.1, 4.4, 5.7]) box(x, 1.19, 3, .26, 1.46, .26, beams);
  for (const y of [1, 1.56]) box(4.4, y, 3, 3.14, .18, .24, 0xaf634d);
  box(3.1, 2.22, 3, .42, .62, .42, 0xffcf54);
  box(3.1, 2.58, 3, .59, .14, .59, beams);

  const cube = new BoxGeometry();
  const material = new MeshLambertMaterial();
  const matrix = new Matrix4();
  const color = new Color();
  function place(mesh: InstancedMesh, index: number, [x, y, z, w, h, d, tint]: Block) {
    mesh.setMatrixAt(index, matrix.makeScale(w, h, d).setPosition(x, y, z));
    mesh.setColorAt(index, color.setHex(tint));
  }
  const fixed = new InstancedMesh(cube, material, blocks.length);
  blocks.forEach((block, i) => place(fixed, i, block));
  const moving = new InstancedMesh(cube, material, 46);
  moving.frustumCulled = false;
  island.add(fixed, moving);
  let angle = 0;
  return {
    resize(w: number, h: number) {
      const span = Math.max(10.95, 11.6 * h / w);
      camera.top = span;
      camera.right = span * w / h;
      camera.bottom = -span;
      camera.left = -camera.right;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
      renderer.setSize(w, h, false);
    },
    rotate(delta: number) { angle += delta; },
    draw(t: number) {
      island.rotation.y = angle + Math.sin(t * .28) * .18;
      island.position.y = Math.sin(t * 1.1) * .25;
      for (let i = 0; i < moving.count; i++) {
        if (i < 6) {
          const age = (t / 4 + i / 6) % 1;
          const size = .6 * (1 - age);
          place(moving, i, [2.6 + age * age * 2, 8.6 + age * 3, -2.7, size, size, size, 0xdec9ff]);
        } else if (i < 22) {
          const age = (t * .76 + i * .37) % 1;
          place(moving, i, [-2.4 + (i * 3 % 10) * .2, .15 - 6.9 * age, 7.74, .12, .48, .11, 0x98efff]);
        } else {
          const a = i * 2.4 + t * .045;
          const size = .1 + .07 * Math.sin(t * 1.5 + i);
          place(moving, i, [Math.cos(a) * 9.2, Math.sin(i * 5 + t * .5) * 4, Math.sin(a) * 9.2, size, size, size, 0xffdd85]);
        }
      }
      moving.instanceMatrix.needsUpdate = true;
      renderer.render(scene, camera);
    },
    dispose() {
      fixed.dispose();
      moving.dispose();
      cube.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
