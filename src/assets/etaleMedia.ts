import heroImg from './images/hero_nordic_studio_1794567387994.jpg';
import darkStudioImg from './images/hero_conqdev_studio_1794567004593.jpg';
import stripServerImg from './images/conq_strip_server_1794566648663.jpg';
import archHorizonImg from './images/conq_arch_horizon_1794566648882.jpg';
import projCanvasImg from './images/conq_work_cad_1794566650605.jpg';
import projCloudImg from './images/conq_work_cloud_1794566649871.jpg';
import projMobileImg from './images/conq_work_mobile_1794566651005.jpg';
import codingLoungeImg from './images/nordic_salon_lab_1794567800382.jpg';
import computeGalleryImg from './images/nordic_compute_gallery_1794567800360.jpg';
import hardwarePrismImg from './images/dev_proj_runtime_1794565120917.jpg';

export const etaleMedia = {
  hero: heroImg,
  stripArt: stripServerImg,
  hull: archHorizonImg,
  projCanvas: projCanvasImg,
  projRuntime: projCloudImg,
  projSystem: projMobileImg,
  relief: computeGalleryImg,
  glass: codingLoungeImg,
  frameBg: darkStudioImg,
  frameRocks: hardwarePrismImg,
} as const;
