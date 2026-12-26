import {
  getBody, getFileInput, getOverlay, getPreviewImage, getCancelButton,
  getHashtagsInput, getDescriptionInput, getUploadForm
} from './dom.js';
import { initValidation } from './validation.js';
import { setupEventHandlers } from './event-handlers.js';
import { showEditForm, hideEditForm } from './form-manager.js';
import { resetImageFormState } from './image-processor.js';

const initUploadForm = () => {
  const fileInput = getFileInput();
  const overlay = getOverlay();
  const body = getBody();
  const previewImage = getPreviewImage();
  const cancelButton = getCancelButton();
  const hashtagsInput = getHashtagsInput();
  const descriptionInput = getDescriptionInput();
  const uploadForm = getUploadForm();

  if (!fileInput) {
    throw new Error('Элемент загрузки файла не найден');
  }
  if (!previewImage) {
    throw new Error('Элемент превью изображения не найден');
  }

  const pristine = initValidation(uploadForm, hashtagsInput, descriptionInput);

  const onFileInputChange = (evt) => {
    const file = evt.target.files[0];

    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        previewImage.src = e.target.result;
        showEditForm(overlay, body);
      };
      reader.readAsDataURL(file);
    } else {
      fileInput.value = '';
    }
  };

  const handleCancelClick = (evt) => {
    evt.preventDefault();
    resetImageFormState();
    hideEditForm(overlay, body, fileInput, previewImage, hashtagsInput, descriptionInput, pristine);
  };

  const handleFormSubmitSuccess = () => {
    resetImageFormState();
    hideEditForm(overlay, body, fileInput, previewImage, hashtagsInput, descriptionInput, pristine);
  };

  fileInput.addEventListener('change', onFileInputChange);

  setupEventHandlers(
    fileInput,
    cancelButton,
    overlay,
    hashtagsInput,
    descriptionInput,
    uploadForm,
    pristine,
    showEditForm,
    hideEditForm,
    previewImage,
    body,
    handleCancelClick,
    handleFormSubmitSuccess
  );
};

export { initUploadForm };
