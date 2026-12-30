import {
  AdditiveBlending, BufferAttribute, BufferGeometry, MathUtils, PerspectiveCamera,
  Points, PointsMaterial, Scene, WebGLRenderer,
} from "three";
import { heroScrollProgress } from "./scrollProgress";

export function createParticles(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new PerspectiveCamera(55, 1, 0.1, 100);
  camera.position.z = 5;

  const positions = new Float32Array(120 * 3);
  for (let i = 0; i < positions.length; i += 3) {
    positions[i] = MathUtils.randFloatSpread(14);
    positions[i + 1] = MathUtils.randFloatSpread(8);
    positions[i + 2] = MathUtils.randFloatSpread(6);
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  const material = new PointsMaterial({
    size: 0.04,
    transparent: true,
    opacity: 0.25,
    depthWrite: false,
    blending: AdditiveBlending,
  });
  const points = new Points(geometry, material);
  scene.add(points);

  return {
    setColor(color: string) {
      material.color.set(color);
    },
    resize(width: number, height: number) {
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    },
    draw(seconds: number, x: number, y: number) {
      points.rotation.y = seconds * 0.04 + heroScrollProgress.current * 1.2 + x * 0.25;
      points.rotation.x = y * 0.12;
      points.position.x = x * 0.4;
      points.position.y = -y * 0.22;
      renderer.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
