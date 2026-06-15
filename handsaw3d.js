import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const canvas = document.getElementById('handsaw3d');
const section = document.getElementById('model3d-section');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 500);
camera.position.set(0, 0, 10);

scene.add(new THREE.AmbientLight(0xffffff, 1.6));
const key = new THREE.DirectionalLight(0xffffff, 3.5);
key.position.set(5, 8, 6); scene.add(key);
const fill = new THREE.DirectionalLight(0xff6622, 0.7);
fill.position.set(-5, 2, -3); scene.add(fill);

function resize() {
  const w = section.offsetWidth, h = section.offsetHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
resize();
window.addEventListener('resize', resize);

let model = null;
let rotX = 0, rotY = 0;
let isDragging = false, prevX = 0, prevY = 0;
let t = 0; // idle animation clock

canvas.addEventListener('mousedown', e => { isDragging = true; prevX = e.clientX; prevY = e.clientY; canvas.style.cursor = 'grabbing'; });
window.addEventListener('mouseup', () => { isDragging = false; canvas.style.cursor = 'grab'; });
window.addEventListener('mousemove', e => {
  if (!isDragging || !model) return;
  rotY += (e.clientX - prevX) * 0.008;
  rotX += (e.clientY - prevY) * 0.005;
  rotX = Math.max(-0.5, Math.min(0.5, rotX));
  prevX = e.clientX; prevY = e.clientY;
});

new GLTFLoader().load('handsaw.glb', gltf => {
  model = gltf.scene;
  const box = new THREE.Box3().setFromObject(model);
  const center = new THREE.Vector3();
  box.getCenter(center);
  model.position.sub(center);
  const size = new THREE.Vector3();
  box.getSize(size);
  const fovRad = camera.fov * Math.PI / 180;
  camera.position.z = (Math.max(size.x, size.y, size.z) / 2) / Math.tan(fovRad / 2) * 0.65;
  camera.updateProjectionMatrix();
  scene.add(model);
  canvas.style.opacity = '1';
}, undefined, err => console.error('GLB error:', err));

function animate() {
  requestAnimationFrame(animate);
  t += 0.008;
  if (model) {
    model.rotation.y = rotY + Math.sin(t * 0.7) * 0.06;
    model.rotation.x = rotX + Math.sin(t * 0.5) * 0.03;
    model.position.y = Math.sin(t) * 0.04;
  }
  renderer.render(scene, camera);
}
animate();
