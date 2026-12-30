import {
  AdditiveBlending, BufferAttribute, BufferGeometry, Color, OrthographicCamera,
  Points, Scene, ShaderMaterial, WebGLRenderer,
} from "three";

// Coordinates match the 1838 × 856 landscape. The image and WebGL canvas share a crop.
export function createScene(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(0, 1838, 856, 0, 0.1, 1500);
  camera.position.z = 900;

  const positions: number[] = [];
  const attributes: number[] = [];
  const colors: number[] = [];
  function point(x: number, y: number, type: number, size: number, phase: number, color: string) {
    positions.push(x, 856 - y, Math.random() * 400);
    attributes.push(type, size, phase);
    colors.push(...new Color(color).toArray());
  }
  const rand = Math.random;
  for (let i = 0; i < 145; i++) {
    point(rand() * 1810, rand() * 270, 0, 1 + rand() * 2.4, rand(), "#d6caff");
  }
  for (let i = 0; i < 36; i++) {
    point(1625 + 20 * (rand() - 0.5), 557, 1, 1.8 + rand() * 3, rand(), "#ffb858");
  }
  for (let i = 0; i < 76; i++) {
    point(rand() * 1838, 485 + rand() * 350, 2, 1 + rand() * 4, rand(), i % 2 ? "#fec46d" : "#bba2ff");
  }
  for (let i = 0; i < 56; i++) {
    point(0, 0, 3, 3 - i / 30, i / 56, "#ffe4da");
  }
  // A small band of sun glints along the distant water.
  for (let i = 0; i < 65; i++) {
    const y = rand();
    point(1296 - y * 135 + (rand() - 0.5) * (50 + y * 170), 474 + y * 182, 4, rand() * 11 + 3, rand(), "#ffba76");
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  geometry.setAttribute("params", new BufferAttribute(new Float32Array(attributes), 3));
  geometry.setAttribute("tint", new BufferAttribute(new Float32Array(colors), 3));
  const material = new ShaderMaterial({
    transparent: true, depthWrite: false, blending: AdditiveBlending,
    uniforms: { seconds: { value: 0 }, scale: { value: 1 }, drift: { value: 0 } },
    vertexShader: `
      uniform float seconds, scale, drift;
      attribute vec3 params, tint;
      varying vec4 light;
      varying float glint;
      void main() {
        vec3 p = position;
        float kind = params.x, seed = params.z, a = seed * 6.283;
        float t = seconds;
        float alpha = 0.55 + 0.42 * sin(a + t * (0.9 + seed));
        glint = 0.;
        if (kind == 1.) {
          float age = fract(t * (0.32 + seed * 0.35) + seed);
          p.xy += vec2(age * 45. + sin(a + age * 10.) * age * 18., age * 125.);
          alpha = pow(1. - age, 1.6);
        } else if (kind == 2.) {
          p.xy += vec2(sin(t * 0.4 + a) * 29. + drift * p.z * 0.08, cos(t * 0.6 + a) * 16.);
          alpha *= 0.64;
        } else if (kind == 3.) {
          float travel = mod(t + 0.65, 9.) * 0.78;
          p.xy = vec2(1280. - mod(floor((t + 0.65) / 9.), 3.) * 180., 819.)
               + vec2(-480.,-162.) * (travel - seed * 0.21);
          alpha = (1. - seed) * smoothstep(0.,0.18,travel) * (1. - smoothstep(0.65,1.,travel));
        } else if (kind == 4.) {
          glint = 1.;
          alpha = pow(max(0.,sin(t * 2.8 + a)),4.) * 0.65;
        }
        light = vec4(tint, alpha);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
        gl_PointSize = max(1., params.y * scale);
      }`,
    fragmentShader: `
      varying vec4 light;
      varying float glint;
      void main() {
        if (glint > 0. && abs(gl_PointCoord.y - .5) > .12) discard;
        gl_FragColor = light;
        #include <colorspace_fragment>
      }`,
  });
  const points = new Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);
  let pointer = 0;
  const move = (e: PointerEvent) => { pointer = e.clientX / window.innerWidth - 0.5; };
  window.addEventListener("pointermove", move, { passive: true });

  return {
    resize(width: number) {
      const scale = Math.min(1.25, width / 1838 * devicePixelRatio);
      renderer.setSize(1838 * scale, 856 * scale, false);
      material.uniforms.scale.value = scale;
    },
    draw(seconds: number) {
      material.uniforms.seconds.value = seconds;
      material.uniforms.drift.value += (pointer - material.uniforms.drift.value) * 0.08;
      renderer.render(scene, camera);
    },
    dispose() {
      window.removeEventListener("pointermove", move);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
