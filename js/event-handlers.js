import { isEscapeKey } from './util.js';
import { sendFormData } from './api.js';
import { resetImageFormState } from './image-processor.js';

let currentSuccessElement = null;
let currentErrorElement = null;

let isErrorShown = false;

const errorEventHandlers = {
  keydown: null,
  click: null
};

const removeSuccessMessage = () => {
  if (currentSuccessElement && currentSuccessElement.parentNode) {
    currentSuccessElement.parentNode.removeChild(currentSuccessElement);
    currentSuccessElement = null;
  }
};

const removeErrorEventListeners = () => {
  if (errorEventHandlers.keydown) {
    document.removeEventListener('keydown', errorEventHandlers.keydown);
    errorEventHandlers.keydown = null;
  }

  if (errorEventHandlers.click) {
    document.removeEventListener('click', errorEventHandlers.click);
    errorEventHandlers.click = null;
  }
};

const removeErrorMessage = () => {
  if (currentErrorElement && currentErrorElement.parentNode) {
    currentErrorElement.parentNode.removeChild(currentErrorElement);
    currentErrorElement = null;
    isErrorShown = false;
    removeErrorEventListeners();
  }
};

const onSuccessKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    removeSuccessMessage();
  }
};

const onSuccessClickOutside = (evt) => {
  if (!currentSuccessElement?.contains(evt.target)) {
    removeSuccessMessage();
  }
};

const onErrorKeydown = (evt) => {
  if (isEscapeKey(evt) && isErrorShown) {
    evt.preventDefault();
    removeErrorMessage();
    removeErrorEventListeners();
  }
};

const onErrorClickOutside = (evt) => {
  if (!currentErrorElement?.contains(evt.target)) {
    removeErrorMessage();
  }
};

const addErrorEventListeners = () => {
  errorEventHandlers.keydown = onErrorKeydown;
  errorEventHandlers.click = onErrorClickOutside;

  document.addEventListener('keydown', errorEventHandlers.keydown);
  document.addEventListener('click', errorEventHandlers.click);
};

const addSuccessEventListeners = () => {
  document.addEventListener('keydown', onSuccessKeydown);
  document.addEventListener('click', onSuccessClickOutside);
};

const removeSuccessEventListeners = () => {
  document.removeEventListener('keydown', onSuccessKeydown);
  document.removeEventListener('click', onSuccessClickOutside);
};

const showSuccessMessage = () => {
  const successTemplate = document.querySelector('#success');
  if (!successTemplate) {
    return;
  }

  const fragment = successTemplate.content.cloneNode(true);
  currentSuccessElement = fragment.firstElementChild;

  if (!currentSuccessElement) {
    return;
  }

  document.body.appendChild(currentSuccessElement);

  const successButton = currentSuccessElement.querySelector('.success__button');
  if (successButton) {
    successButton.addEventListener('click', () => {
      removeSuccessMessage();
      removeSuccessEventListeners();
    });
  }

  addSuccessEventListeners();
};

const showErrorMessage = (errorMessage) => {
  const errorTemplate = document.querySelector('#error');
  if (!errorTemplate) {
    return;
  }

  const fragment = errorTemplate.content.cloneNode(true);
  currentErrorElement = fragment.firstElementChild;

  if (!currentErrorElement) {
    return;
  }

  const errorText = currentErrorElement.querySelector('.error__title');
  if (errorText) {
    errorText.textContent = errorMessage || 'Произошла ошибка при отправке данных';
  }

  document.body.appendChild(currentErrorElement);

  const errorButton = currentErrorElement.querySelector('.error__button');
  if (errorButton) {
    errorButton.addEventListener('click', () => {
      removeErrorMessage();
    });
  }

  isErrorShown = true;
  addErrorEventListeners();
};

const setupEventHandlers = (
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
  onCancelClick,
  onSubmitSuccess
) => {
  if (cancelButton && onCancelClick) {
    cancelButton.addEventListener('click', onCancelClick);
  }

  if (uploadForm) {
    uploadForm.addEventListener('submit', async (evt) => {
      evt.preventDefault();

      if (!pristine || !pristine.validate()) {
        return;
      }

      try {
        const formData = new FormData(uploadForm);

        await sendFormData(formData);

        showSuccessMessage();
        onSubmitSuccess();
      } catch (error) {
        showErrorMessage('Не удалось отправить форму. Проверьте подключение и попробуйте ещё раз.');
      }
    });
  }

  document.addEventListener('keydown', (evt) => {
    if (isEscapeKey(evt) && overlay && !overlay.classList.contains('hidden')) {
      if (isErrorShown) {
        evt.preventDefault();
        removeErrorMessage();
        return;
      }

      const isInInput = document.activeElement === hashtagsInput || document.activeElement === descriptionInput;
      if (!isInInput) {
        evt.preventDefault();
        hideEditForm(overlay, body, fileInput, previewImage, hashtagsInput, descriptionInput, pristine);
        resetImageFormState();
      }
    }
  });

  if (overlay) {
    overlay.addEventListener('click', (evt) => {
      if (!evt.target.closest('.img-upload__wrapper')) {
        hideEditForm(overlay, body, fileInput, previewImage, hashtagsInput, descriptionInput, pristine);
        resetImageFormState();
      }
    });
  }
};

export { setupEventHandlers, showSuccessMessage, showErrorMessage };
