import { loadThumbsFromServer } from './render.js';
import { initGallery, initThumbnailHandlers } from './full-screen-viewer.js';
import { initUploadForm } from './image-upload.js';
import { initScaleControls } from './image-processor.js';

let thumbsList = null;

const initApp = async () => {
  try {
    thumbsList = await loadThumbsFromServer();

    initGallery();
    initThumbnailHandlers(thumbsList);
    initScaleControls();
    initUploadForm();
  } catch (error) {
    throw new Error(`Ошибка инициализации: ${error.message}`);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});
