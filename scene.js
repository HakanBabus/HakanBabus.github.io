import {
  WebGLRenderer, Scene, PerspectiveCamera, AnimationMixer, LoopOnce, Vector3, Box3, Clock, MathUtils,
  PMREMGenerator, DirectionalLight, HemisphereLight, PCFSoftShadowMap, ACESFilmicToneMapping,
  GLTFLoader, OrbitControls, RoomEnvironment, MeshoptDecoder
} from './vendor/three-0.170.0.js';

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);

/* One small viewer: renders only while it is on screen. */
async function viewer(host, src, { eye, target, fov, frame, tick, light = [1.2, 2.4, 1.6], reach = 0.6 }) {
  const gl = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  const gltf = await loader.loadAsync(src).catch(e => { gl.dispose(); throw e; });
  gl.toneMapping = ACESFilmicToneMapping;
  gl.shadowMap.enabled = true;
  gl.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene(), cam = new PerspectiveCamera(fov, 1, 0.01, 30);
  const env = new PMREMGenerator(gl);
  scene.environment = env.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  env.dispose();
  const sun = new DirectionalLight(0xfff1dc, 3);
  sun.position.set(...light);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.004;
  sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 0.1, far: 8 });
  scene.add(sun, new HemisphereLight(0xcfe8ff, 0xb08d6a, 0.7), gltf.scene);
  gltf.scene.traverse(o => {
    if (!o.isMesh) return;
    o.castShadow = o.receiveShadow = true;
    if (o.material.transmission) Object.assign(o.material, { transmission: 0, transparent: true, opacity: 0.6 });
  });

  cam.position.set(...eye);
  const orbit = new OrbitControls(cam, gl.domElement);
  orbit.target.set(...target);
  Object.assign(orbit, { enableZoom: false, enablePan: false, enableDamping: true, minPolarAngle: 0.9, maxPolarAngle: 1.52 });
  const away = cam.position.clone().sub(orbit.target);
  const size = () => {
    const w = host.clientWidth, h = host.clientHeight;
    gl.setPixelRatio(Math.min(devicePixelRatio, w < 700 ? 1.75 : 2));
    gl.setSize(w, h, false);
    cam.aspect = w / h;
    const k = frame(cam, w, h);
    const dir = cam.position.clone().sub(orbit.target).normalize();
    cam.position.copy(orbit.target).addScaledVector(dir, away.length() * k);
    cam.updateProjectionMatrix();
    dirty = true;
  };

  let dirty = true, seen = false, raf = 0;
  const clock = new Clock();
  const loop = () => {
    raf = seen && !document.hidden ? requestAnimationFrame(loop) : 0;
    const dt = Math.min(clock.getDelta(), 0.05);
    const moved = orbit.update();
    if (tick(dt) || moved || dirty) { gl.render(scene, cam); dirty = false; }
  };
  const wake = () => { if (!raf && seen && !document.hidden) { clock.getDelta(); raf = requestAnimationFrame(loop); } };
  new ResizeObserver(() => { size(); wake(); }).observe(host);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; wake(); }).observe(host);
  document.addEventListener('visibilitychange', wake);
  size();
  tick(0);
  gl.render(scene, cam);
  gl.domElement.setAttribute('aria-hidden', 'true');
  gl.domElement.addEventListener('webglcontextlost', () => { host.classList.remove('live'); gl.domElement.remove(); });
  host.append(gl.domElement);
  host.classList.add('live');
  return { gltf, dom: gl.domElement, redraw: () => { dirty = true; } };
}

async function fern(calm) {
  const host = document.querySelector('#fern'), replay = document.querySelector('#replay');
  let mix = null, act = {}, drops = [], head, rest, step = 'rest', at = 0, blinkIn = 2;
  const look = { x: 0, y: 0, tx: 0, ty: 0 };

  const only = (name, from = 0) => {
    const a = act[name];
    a.reset();
    a.time = from;
    a.setEffectiveWeight(1).play();
    return a;
  };
  const go = name => {
    step = name;
    at = 0;
    if (name === 'wait') {
      for (const a of Object.values(act)) a.stop();
      only('grow').paused = true;
    }
    if (name === 'pour') only('pour');
    if (name === 'grow') only('grow');
    if (name === 'joy') { act.pour.stop(); only('joy'); }
    if (name === 'rest') act.joy.stop();
  };
  const next = { wait: ['pour', 1.1], pour: ['grow', 2.1], grow: ['joy', 2.7], joy: ['rest', 1.1] };

  const tick = dt => {
    if (!mix) return true;
    at += dt;
    const n = next[step];
    if (n && at > n[1]) go(n[0]);
    if (step === 'grow' && at > 0.4 && act.pour.isRunning() === false && act.pour.getEffectiveWeight() === 1) act.pour.fadeOut(0.7);
    blinkIn -= dt;
    if (blinkIn < 0 && !calm.matches) { only('blink'); blinkIn = 2.5 + Math.random() * 3; }
    mix.update(dt);
    const wet = step === 'pour' || (step === 'grow' && at < 0.3);
    for (const d of drops) d.visible = wet;
    if (step === 'rest' && !calm.matches) {
      look.x = MathUtils.damp(look.x, look.tx, 5, dt);
      look.y = MathUtils.damp(look.y, look.ty, 5, dt);
      head.quaternion.copy(rest);
      head.rotateY(look.x);
    } else { look.x = look.y = 0; }
    return !calm.matches || step !== 'rest';
  };

  const v = await viewer(host, 'models/fern.glb', {
    eye: [0.3, 0.27, 1.32], target: [0.07, 0.165, 0], fov: 28, tick,
    frame(cam, w, h) {
      if (w > 860) { cam.setViewOffset(w, h, -w * 0.265, -h * 0.13, w, h); return Math.max(1.12, 1.85 / (w / h)); }
      cam.setViewOffset(w, h, -w * 0.035, -h * 0.06, w, h); return Math.max(0.78, 0.8 / (w / h));
    }
  });
  const root = v.gltf.scene;
  mix = new AnimationMixer(root);
  for (const c of v.gltf.animations) {
    act[c.name] = mix.clipAction(c);
    act[c.name].setLoop(LoopOnce, 1);
    act[c.name].clampWhenFinished = true;
  }
  root.traverse(o => { if (/^drop_\d+$/.test(o.name)) drops.push(o); });
  head = root.getObjectByName('head');
  rest = head.quaternion.clone();

  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = v.dom.getBoundingClientRect();
    look.tx = MathUtils.clamp((e.clientX - r.left) / r.width - 0.7, -0.7, 0.4) * 1.1;
  }, { passive: true });
  replay.hidden = false;
  replay.addEventListener('click', () => { go('wait'); v.redraw(); });
  if (!calm.matches) go('wait');
}

async function toolbox(calm) {
  const host = document.querySelector('#toolbox'), range = document.querySelector('#lid');
  let mix = null, act = null, now = 1, want = 1, shown = false;
  const v = await viewer(host, 'models/toolbox.glb', {
    eye: [0.62, 0.55, 1.1], target: [0, 0.17, 0], fov: 30, reach: 0.7,
    frame: () => 1,
    tick(dt) {
      if (!mix) return true;
      if (Math.abs(now - want) < 0.0005 && shown) return false;
      now = calm.matches ? want : MathUtils.damp(now, want, 9, dt);
      if (Math.abs(now - want) < 0.0005) now = want;
      shown = true;
      act.time = now * act.getClip().duration * 0.9999;
      mix.update(0);
      return true;
    }
  });
  mix = new AnimationMixer(v.gltf.scene);
  act = mix.clipAction(v.gltf.animations[0]);
  act.play();
  document.querySelector('#box-label').hidden = false;
  range.addEventListener('input', () => { want = range.value / 100; });
}

export async function start(calm) {
  const box = document.querySelector('#toolbox');
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    toolbox(calm).catch(err => console.warn('3D off:', err.message));
  }, { rootMargin: '600px' }).observe(box);
  await fern(calm);
}
