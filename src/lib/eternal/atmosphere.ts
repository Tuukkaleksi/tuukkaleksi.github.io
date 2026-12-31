import {
  AdditiveBlending, InstancedBufferAttribute, InstancedBufferGeometry,
  Mesh, PerspectiveCamera, PlaneGeometry, Scene, ShaderMaterial, WebGLRenderer,
} from "three";

// A single instanced draw. Nearer flecks drift out of focus as they pass the lens.
export function createScene(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(55, 1, .1, 50);
  const blade = new PlaneGeometry(1, 1);
  const geometry = new InstancedBufferGeometry();
  geometry.index = blade.index;
  geometry.setAttribute("position", blade.attributes.position);
  geometry.setAttribute("uv", blade.attributes.uv);
  const seeds = new Float32Array(680 * 4);
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
  geometry.setAttribute("seed", new InstancedBufferAttribute(seeds, 4));
  const uniforms = {
    elapsed: { value: 0 }, aspect: { value: 1 }, rain: { value: 0 },
  };
  const material = new ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, uniforms, blending: AdditiveBlending,
    vertexShader: `
      uniform float elapsed, aspect, rain;
      attribute vec4 seed;
      varying vec2 coord;
      varying float light, blur;
      void main(){
        float depth = 1.65 + 14.0 * seed.z;
        float speed = mix(.027 + seed.w*.046, -.7 - seed.w*.34, rain);
        float age = fract(seed.y + elapsed*speed);
        float sway = .04 * sin(elapsed*.95 + seed.x*10.) + .085*sin(elapsed*.52 + seed.w*31.);
        float x = seed.x + mix(sway, -.17*age, rain);
        vec3 p = vec3((x-.5)*aspect*1.22, (age-.5)*1.12, -1.0)*depth;
        float size = .016 + .044*seed.w*seed.w;
        blur = 1.0-smoothstep(1.7,4.0,depth);
        float angle = mix(sway*6. - .25, .18, rain);
        vec2 s = mix(vec2(.82,1.3)*(1.0+blur*1.7),vec2(.24,10.0),rain)*size;
        vec2 d = position.xy * s;
        p.xy += mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*d;
        coord = uv*2.-1.;
        light = (1.-blur*.67)*smoothstep(0.,.26,age)*(1.-smoothstep(.77,1.,age));
        light *= .6 + .4 * sin(elapsed*2.7 + seed.y*29.);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
      }`,
    fragmentShader: `
      uniform float rain;
      varying vec2 coord;
      varying float light, blur;
      void main(){
        float r=dot(coord,coord);
        float core=exp(-r*mix(14.,3.,blur));
        float haze=exp(-r*4.);
        vec3 color=mix(vec3(1.,.34,.056) + vec3(.2,.37,.11)*core,vec3(.69,.78,.87),rain);
        gl_FragColor=vec4(color,light*(core+.24*haze)*mix(1.,.38,rain));
      }`,
  });
  const motes = new Mesh(geometry,material);
  motes.frustumCulled = false;
  scene.add(motes);
  let target = 0;
  const drift = (e: PointerEvent) => { target = (e.clientX / window.innerWidth - .5) * .28; };
  window.addEventListener("pointermove", drift, { passive: true });

  return {
    resize(w: number, h: number) {
      uniforms.aspect.value = camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(1.25, devicePixelRatio, 1920 / w));
      renderer.setSize(w, h, false);
    },
    draw(seconds: number) {
      const rain = canvas.dataset.rain === "true";
      geometry.instanceCount = rain ? 680 : Math.round(120 * Math.min(1.9,camera.aspect));
      uniforms.rain.value = Number(rain);
      uniforms.elapsed.value = seconds;
      camera.position.x += (target - camera.position.x)*.045;
      renderer.render(scene, camera);
    },
    dispose() {
      window.removeEventListener("pointermove", drift);
      geometry.dispose();
      blade.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
