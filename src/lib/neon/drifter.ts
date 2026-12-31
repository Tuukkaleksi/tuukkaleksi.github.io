import {
  AdditiveBlending, BufferGeometry, CanvasTexture, ConeGeometry, CylinderGeometry,
  DirectionalLight, DoubleSide, Float32BufferAttribute, Group, HemisphereLight,
  Mesh, MeshBasicMaterial, MeshPhongMaterial, OrthographicCamera, Scene,
  SphereGeometry, Sprite, SpriteMaterial, WebGLRenderer, type Material,
} from "three";

type Point = [number, number, number];
const mix = (a: Point, b: Point, t: number): Point =>
  [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];

// A faceted study of the Drifter in the Fleet still. The nose points down -Z.
export function createScene(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-4, 4, 4, -4, .1, 50);
  camera.position.set(0, 9.5, 11);
  camera.lookAt(0, 0, 0);
  const ship = new Group();
  const key = new DirectionalLight(0xffdfc4, 2.45);
  const rim = new DirectionalLight(0x69edff, 2.15);
  key.position.set(-5, 9, 2);
  rim.position.set(3, -2, -4);
  scene.add(ship, key, rim, new HemisphereLight(0xfff5f1, 0x7d9de4, 1.65));

  const paint = (color:number) => new MeshPhongMaterial({
    color, specular: 0x323340, shininess: 25, side: DoubleSide, flatShading: true,
  });
  const white = paint(0xfde5cb), pearl = paint(0xdcd2c7), stripe = paint(0xf42f14);
  const foil = paint(0x515977), graphite = paint(0x17223c);
  const glass = new MeshPhongMaterial({ color:0x101833, specular:0x97afff, shininess:56 });
  const plasma = new MeshBasicMaterial({ color:0x81ffff });
  const flame = new MeshBasicMaterial({ color:0x31faff, transparent:true, opacity:.68, blending:AdditiveBlending, depthWrite:false });
  function mesh(geo:BufferGeometry, mat:Material, x=0, y=0, z=0) {
    const part = new Mesh(geo,mat);
    part.position.set(x,y,z);
    ship.add(part);
    return part;
  }
  function panel(mat:Material, ...points:Point[]) {
    const geo = new BufferGeometry();
    geo.setAttribute("position",new Float32BufferAttribute(points.flat(),3));
    geo.setIndex(points.length === 4 ? [0,1,2,0,2,3] : [0,1,2]);
    geo.computeVertexNormals();
    mesh(geo,mat);
  }

  const glow = document.createElement("canvas");
  glow.width=glow.height=64;
  const ctx=glow.getContext("2d")!;
  const gradient=ctx.createRadialGradient(32,32,1,32,32,32);
  gradient.addColorStop(0,"#ceffff");
  gradient.addColorStop(.26,"#00eeffb0");
  gradient.addColorStop(1,"#00eeff00");
  ctx.fillStyle=gradient;
  ctx.fillRect(0,0,64,64);
  const texture=new CanvasTexture(glow);
  const halo=new SpriteMaterial({map:texture, blending:AdditiveBlending, transparent:true, depthWrite:false});
  const jets:Mesh[]=[];
  const nose:Point=[0,0,-3.45], spine:Point=[0,.47,-.5], keel:Point=[0,-.37,.1], tail:Point=[0,.02,2.26];
  for(const sign of [-1,1]) {
    const tip:Point=[sign*3.13,-.11,2.36], root:Point=[sign*.66,.23,-.88];
    const aft:Point=[sign*.98,.04,1.71], inlet:Point=[sign*.78,.29,.12];
    const outer:Point=[sign*1.22,-.09,1.7], joint:Point=[sign*.39,.25,1.48];
    panel(white,nose,root,spine);
    panel(pearl,spine,root,inlet,joint);
    panel(white,spine,joint,tail);
    panel(foil,inlet,aft,joint);
    panel(white,inlet,root,outer);
    panel(foil,outer,inlet,aft);
    panel(graphite,nose,root,keel);
    panel(graphite,keel,root,outer,tail);
    panel(foil,tail,outer,aft,joint);
    // Starboard identification stripe follows the taper of the wing.
    function wing(a:number,b:number,material:Material) {
      panel(material,mix(root,tip,a),mix(root,tip,b),mix(outer,tip,b),mix(outer,tip,a));
    }
    if(sign>0) {
      wing(0,.35,white); wing(.35,.52,stripe); wing(.52,.54,white);
      wing(.54,.56,stripe); wing(.56,1,white);
    } else wing(0,1,white);
    const lip:Point=[sign*1.22,-.21,1.68];
    panel(pearl,tip,outer,lip);
    panel(foil,tip,root,lip);
    panel(graphite,root,outer,lip);
    for(const [z,r,h,m] of [
      [1.32,.37,.93,graphite],[1.75,.34,.15,foil],[1.85,.31,.14,graphite],[1.94,.23,.06,plasma],
    ] as const) {
      mesh(new CylinderGeometry(r*.94,r,h,18),m,sign*.616,-.12,z).rotation.x=Math.PI/2;
    }
    const jet=mesh(new ConeGeometry(.21,1.5,18),flame,sign*.616,-.12,2.65);
    jet.rotation.x=Math.PI/2;
    jets.push(jet);
    const light=new Sprite(halo);
    light.position.set(sign*.616,-.12,2.06);
    light.scale.setScalar(1.7);
    ship.add(light);
  }
  const canopy=mesh(new SphereGeometry(1,32,18),glass,0,.32,-1.47);
  canopy.scale.set(.387,.29,.99);
  canopy.rotation.x=-.135;
  const trim=mesh(new SphereGeometry(1,24,12),graphite,0,.252,-1.46);
  trim.scale.set(.43,.23,1.05);
  trim.rotation.x=-.135;

  let angle=-.64;
  return {
    resize(w:number,h:number) {
      renderer.setPixelRatio(Math.min(2,1440/w,window.devicePixelRatio*1.6));
      renderer.setSize(w,h,false);
      camera.top=Math.max(2.94,4.18*h/w);
      camera.bottom=-camera.top;
      camera.right=camera.top*w/h;
      camera.left=-camera.right;
      camera.updateProjectionMatrix();
    },
    rotate(delta:number) { angle+=delta; },
    draw(t:number) {
      ship.rotation.y=angle+.13*Math.sin(.63*t);
      ship.rotation.z=.048*Math.cos(t*.8);
      ship.position.y=.12*Math.sin(t*1.2);
      for(const jet of jets) {
        jet.scale.y=.83+.14*Math.sin(t*9);
        jet.position.z=1.97+.75*jet.scale.y;
      }
      renderer.render(scene,camera);
    },
    dispose() {
      for(const part of ship.children) if(part instanceof Mesh) part.geometry.dispose();
      for(const m of [white,pearl,stripe,foil,graphite,glass,plasma,flame,halo]) m.dispose();
      texture.dispose();
      renderer.dispose();
    },
  };
}
