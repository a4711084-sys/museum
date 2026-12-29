const ART_WIDTH = {"oud": 1.02, "kufiya": 1.03, "key": 1.5, "jar": 1.03, "tatreez": 1.03, "olive": 1.03};

function imageUrl(path) {
  return location.protocol === 'file:' ? window.IMAGES[path] : path;
}

AFRAME.registerComponent('pic', {
  schema: { type: 'string' },
  init: function () {
    this.el.setAttribute('material', 'src', imageUrl(this.data));
  }
});

AFRAME.registerComponent('exhibit', {
  schema: { type: 'string' },
  init: function () {
    const art = document.createElement('a-plane');
    art.setAttribute('material', 'shader: flat');
    art.setAttribute('material', 'src', imageUrl('images/' + this.data + '.png'));
    art.setAttribute('width', ART_WIDTH[this.data]);
    art.setAttribute('height', 1.5);
    art.setAttribute('position', '0 2.2 0');
    art.classList.add('clickable');
    art.setAttribute('animation__in', 'property: scale; to: 1.15 1.15 1; startEvents: mouseenter; dur: 250');
    art.setAttribute('animation__out', 'property: scale; to: 1 1 1; startEvents: mouseleave; dur: 250');

    const panel = document.createElement('a-plane');
    panel.setAttribute('material', 'shader: flat');
    panel.setAttribute('material', 'src', imageUrl('labels/' + this.data + '.png'));
    panel.setAttribute('width', 1.9);
    panel.setAttribute('height', 0.95);
    panel.setAttribute('position', '0 0.8 0.05');
    panel.setAttribute('visible', false);

    art.addEventListener('click', function () {
      panel.setAttribute('visible', !panel.getAttribute('visible'));
    });
    this.el.append(art, panel);
  }
});

AFRAME.registerComponent('hotspot', {
  schema: { x: { type: 'number' }, z: { type: 'number' } },
  init: function () {
    const data = this.data;
    this.el.addEventListener('click', function () {
      document.querySelector('#rig').setAttribute('position', { x: data.x, y: 0, z: data.z });
      const sound = document.querySelector('#clickSound');
      sound.currentTime = 0;
      sound.play();
      document.querySelectorAll('[hotspot]').forEach(showHotspot);
    });
    const el = this.el;
    el.sceneEl.addEventListener("loaded", function () { showHotspot(el); });
  }
});

function showHotspot(el) {
  const rig = document.querySelector('#rig').getAttribute('position');
  const d = el.getAttribute('hotspot');
  const here = Math.abs(rig.x - d.x) < 0.1 && Math.abs(rig.z - d.z) < 0.1;
  el.setAttribute('visible', !here);
  el.querySelector('.target').classList.toggle('clickable', !here);
  const cursor = document.querySelector('[raycaster]');
  if (cursor && cursor.components.raycaster) cursor.components.raycaster.refreshObjects();
}

window.addEventListener('DOMContentLoaded', function () {
  const scene = document.querySelector('a-scene');
  const cursor = document.querySelector('#cursor');
  document.querySelector('#startBtn').addEventListener('click', function () {
    document.querySelector('#start').style.display = 'none';
    const ambient = document.querySelector('#ambient');
    ambient.volume = 0.5;
    ambient.play();
    if (!AFRAME.utils.device.isMobile()) {
      cursor.setAttribute('cursor', 'rayOrigin', 'mouse');
      cursor.setAttribute('visible', false);
    }
  });
  scene.addEventListener('enter-vr', function () {
    cursor.setAttribute('cursor', 'rayOrigin', 'entity');
    cursor.setAttribute('visible', true);
  });
});
