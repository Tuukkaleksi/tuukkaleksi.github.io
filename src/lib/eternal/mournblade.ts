import {
  BoxGeometry, BufferGeometry, CylinderGeometry, DirectionalLight, DoubleSide,
  ExtrudeGeometry, Float32BufferAttribute, Group, HemisphereLight, Mesh,
  MeshPhongMaterial, OrthographicCamera, Scene, Shape, TorusGeometry, WebGLRenderer,
} from "three";

// A lightweight study model based on the blade in the chapel still.
export function createScene(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-4, 4, 4, -4, .1, 50);
  camera.position.z = 16;
  const mount = new Group();
  const sword = new Group();
  mount.rotation.z = -.7;
  mount.add(sword);
  scene.add(mount);

  const key = new DirectionalLight(0xffecc9, 2.2);
  const edge = new DirectionalLight(0xc8e8ff, 2.7);
  const back = new DirectionalLight(0xffbb6a, 3.4);
  edge.position.set(-5, 1, 3);
  back.position.set(1, -3, -4);
  scene.add(key, edge, back, new HemisphereLight(0xfffaff, 0x8e9dc4, 1.15));

  const metal = (color: number, specular = 0x495c73, shininess = 38) =>
    new MeshPhongMaterial({ color, specular, shininess, flatShading: true, side: DoubleSide });
  const silver = metal(0xb9cde0, 0xffffff, 72);
  const iron = metal(0x52667b);
  const steel = metal(0x263344, 0x26344a, 28);
  const dark = metal(0x101b2c, 0x151f2c);
  const brass = metal(0xc88b42, 0xffcb70, 56);
  const leather = metal(0x251e20, 0x1e130e, 10);
  const parts: BufferGeometry[] = [];

  function part(geometry: BufferGeometry, material: MeshPhongMaterial, x: number, y: number, z=0) {
    parts.push(geometry);
    const mesh = new Mesh(geometry,material);
    mesh.position.set(x,y,z);
    sword.add(mesh);
    return mesh;
  }
  function band(y: number, r: number, h: number, material: MeshPhongMaterial) {
    return part(new CylinderGeometry(r,r,h,12),material,0,y);
  }
  // Polygonal cross-sections form a taper, cutting edge and recessed fuller.
  const stations = [
    [2.67,.65,.56,.11], [1.71,.66,.56,.11], [1.52,.66,.51,.11],
    [-3.34,.625,.482,.1], [-3.83,.39,.244,.065], [-4.47,.001,.001,0],
  ];
  const faces = [silver,steel,iron,dark,steel,iron,steel,silver];
  for (const sign of [-1,1]) {
    const sections = stations.map(([y,w,b,d])=>{
      const g = d*.55;
      return [[-w,y,0],[-b,y,d],[-g,y,d],[-g*.57,y,d*.58],[0,y,d*.54],
        [g*.57,y,d*.58],[g,y,d],[b,y,d],[w,y,0]].map(([x,y,z])=>[x,y,z*sign]);
    });
    faces.forEach((face,i)=>{
      const vertices: number[] = [];
      sections.slice(1).forEach((next,index)=>{
        const row = sections[index];
        vertices.push(...row[i],...next[i],...row[i+1], ...row[i+1],...next[i],...next[i+1]);
      });
      const geometry = new BufferGeometry();
      geometry.setAttribute("position",new Float32BufferAttribute(vertices,3));
      geometry.computeVertexNormals();
      part(geometry,face,0,0);
    });
  }

  // Swept quillons and ferrules.
  for (const sign of [-1,1]) {
    const shape = new Shape();
    shape.moveTo(0,2.77);
    for(const [x,y] of [[.62,2.76],[.94,2.69],[1.04,2.57],[.98,2.52],[.62,2.61],[0,2.6]]) {
      shape.lineTo(sign*x,y);
    }
    shape.closePath();
    part(new ExtrudeGeometry(shape,{depth:.23,bevelThickness:.045,bevelSize:.038,bevelSegments:1}),iron,0,0,-.115);
    part(new BoxGeometry(.06,.24,.34),brass,.84*sign,2.64).rotation.z = -.2*sign;
    const decor = new Group();
    decor.rotation.y = sign === -1 ? Math.PI : 0;
    sword.add(decor);
    function diamond(y:number,z:number,r:number,m:MeshPhongMaterial) {
      const jewel = part(new BoxGeometry(r,r,.06),m,0,y,z);
      jewel.rotation.z = Math.PI/4;
      decor.add(jewel);
    }
    diamond(2.68,.17,.5,silver);
    diamond(2.68,.215,.44,dark);
    diamond(2.68,.258,.28,brass);
    diamond(2.68,.31,.23,iron);
    diamond(2.68,.356,.16,steel);
    diamond(4.24,.185,.165,brass);
    diamond(4.24,.215,.133,dark);

    for (const a of [-1,1]) {
      const arc = part(new TorusGeometry(.27,.015,5,28,2.63),silver,0,2.02,.12);
      arc.rotation.z = a === 1 ? -1.315 : Math.PI-1.315;
      decor.add(arc);
    }
    for (const angle of [-.54,.54]) {
      for (const y of [-1,1]) {
        const line = part(new BoxGeometry(.018,.256,.013),silver,Math.sign(angle)*y*.066,2.02+y*.111,.127);
        line.rotation.z = angle;
        decor.add(line);
      }
    }
  }
  band(3.43,.124,1.39,leather);
  for(let i=0;i<14;i++) band(2.89+i*.085,.132,.068,i%2?dark:steel).rotation.z=.22;
  for(const y of [2.82,2.88,4.03,4.08]) band(y,.153,.045,brass);
  band(4.22,.21,.23,iron);
  band(4.25,.214,.031,brass);
  part(new CylinderGeometry(.12,.21,.12,10),steel,0,4.395);
  let angle = 0;
  return {
    resize(w:number,h:number) {
      renderer.setPixelRatio(Math.min(2, 1440/w, window.devicePixelRatio*1.6));
      renderer.setSize(w,h,false);
      camera.right = 4*w/h;
      camera.left = -camera.right;
      camera.updateProjectionMatrix();
    },
    rotate(delta:number) { angle+=delta; },
    draw(t:number) {
      sword.rotation.y=angle+.32*Math.sin(.63*t)-.19;
      mount.position.y=.056*Math.sin(t*.85);
      key.position.set(3.4*Math.cos(.72*t),4+Math.sin(.6*t),5);
      renderer.render(scene,camera);
    },
    dispose() {
      parts.forEach(g=>g.dispose());
      [silver,iron,steel,dark,brass,leather].forEach(m=>m.dispose());
      renderer.dispose();
    },
  };
}
