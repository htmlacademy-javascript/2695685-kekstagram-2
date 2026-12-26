import {
  getScaleSmallerButton,
  getScaleBiggerButton,
  getScaleValueField,
  getPreviewImage,
  getEffectsList,
  getEffectLevelSlider,
  getEffectLevelValue,
  getEffectLevelContainer,
  getHashtagsInput,
  getDescriptionInput,
  getFileInput
} from './dom.js';
import { SCALE, EFFECTS, DEFAULT_EFFECT } from './data.js';

const getCurrentEffect = () => {
  const effectsList = getEffectsList();
  if (!effectsList) {
    return DEFAULT_EFFECT;
  }

  const activeEffect = effectsList.querySelector('.effects__radio:checked');
  return activeEffect ? activeEffect.value : DEFAULT_EFFECT;
};

const applyScaleToImage = (scalePercent) => {
  const scaleValue = scalePercent / 100;
  const previewImage = getPreviewImage();
  if (previewImage) {
    previewImage.style.transform = `scale(${scaleValue})`;
  }
};

const updateScale = (newValue) => {
  const clampedValue = Math.max(
    SCALE.MIN_VALUE,
    Math.min(SCALE.MAX_VALUE, newValue)
  );

  const valueField = getScaleValueField();
  valueField.value = `${clampedValue}%`;

  applyScaleToImage(clampedValue);
};

const applyEffectToImage = (effect, value) => {
  const previewImage = getPreviewImage();
  if (!previewImage) {
    return;
  }
  const effectConfig = EFFECTS[effect];
  if (effect === 'none' || !effectConfig.filter) {
    previewImage.style.filter = 'none';
    return;
  }

  const unit = effectConfig.unit || '';
  previewImage.style.filter = `${effectConfig.filter}(${value}${unit})`;
};

const createEffectSlider = (slider, effect) => {
  noUiSlider.create(slider, {
    start: [EFFECTS[effect].min],
    connect: 'lower',
    range: {
      min: EFFECTS[effect].min,
      max: EFFECTS[effect].max
    },
    step: EFFECTS[effect].step,
    format: {
      to: (value) => Math.round(value * 100) / 100, // округление до 2 знаков
      from: (value) => parseFloat(value)
    }
  });
};

const addSliderEventListeners = (slider) => {
  slider.noUiSlider.on('update', (values, handle) => {
    const currentEffect = getCurrentEffect();
    const effectConfig = EFFECTS[currentEffect];
    const value = Number(values[handle]);
    const valueDisplay = getEffectLevelValue();
    if (valueDisplay) {
      valueDisplay.textContent = `${value}${effectConfig.unit}`;
      valueDisplay.value = value;
    }

    applyEffectToImage(currentEffect, value);
  });
};

const initEffectSlider = () => {
  const slider = getEffectLevelSlider();
  const container = getEffectLevelContainer();

  if (!slider || !container) {
    // eslint-disable-next-line no-console
    console.warn('Элементы слайдера эффекта не найдены');
    return;
  }

  try {
    container.classList.add('hidden');

    createEffectSlider(slider, DEFAULT_EFFECT);

    addSliderEventListeners(slider);
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Ошибка инициализации слайдера эффекта:', error);
  }
};

const updateEffectSlider = (effect) => {
  const slider = getEffectLevelSlider();
  const container = getEffectLevelContainer();
  const valueDisplay = getEffectLevelValue();

  if (!slider || !slider.noUiSlider || !container || !valueDisplay) {
    return;
  }

  const effectConfig = EFFECTS[effect];

  if (effect === 'none') {
    container.classList.add('hidden');
    getPreviewImage().style.filter = 'none';
    valueDisplay.textContent = '0';
    valueDisplay.value = '0';

    slider.noUiSlider.set(0);
  } else {
    slider.noUiSlider.updateOptions({
      range: { min: effectConfig.min, max: effectConfig.max },
      step: effectConfig.step,
      start: [effectConfig.max]
    });

    container.classList.remove('hidden');
    valueDisplay.textContent = `${effectConfig.max}${effectConfig.unit}`;

    applyEffectToImage(effect, effectConfig.max);
  }
};

const resetScale = () => {
  updateScale(SCALE.DEFAULT_VALUE);
};

const resetEffect = () => {
  const effectsList = getEffectsList();
  if (!effectsList) {
    return;
  }

  const effectButtons = effectsList.querySelectorAll('.effects__radio');
  effectButtons.forEach((button) => {
    button.checked = false;
  });


  const originalEffectButton = effectsList.querySelector('#effect-none');
  if (originalEffectButton) {
    originalEffectButton.checked = true;
  }

  updateEffectSlider('none');

  const valueDisplay = getEffectLevelValue();
  if (valueDisplay) {
    valueDisplay.value = '0';
  }
};

const initEffectsControls = () => {
  const effectsList = getEffectsList();
  if (!effectsList) {
    return;
  }

  effectsList.addEventListener('change', (e) => {
    if (e.target.matches('.effects__radio')) {
      updateEffectSlider(e.target.value);
    }
  });
};

const initScaleControls = () => {
  const smallerButton = getScaleSmallerButton();
  const biggerButton = getScaleBiggerButton();
  const valueField = getScaleValueField();

  valueField.value = `${SCALE.DEFAULT_VALUE}%`;
  applyScaleToImage(SCALE.DEFAULT_VALUE);

  if (smallerButton) {
    smallerButton.addEventListener('click', () => {
      const currentValue = parseInt(valueField.value, 10);
      updateScale(currentValue - SCALE.STEP);
    });
  }

  if (biggerButton) {
    biggerButton.addEventListener('click', () => {
      const currentValue = parseInt(valueField.value, 10);
      updateScale(currentValue + SCALE.STEP);
    });
  }

  initEffectSlider();

  initEffectsControls();

  updateEffectSlider(DEFAULT_EFFECT);
};

const resetImageFormState = () => {
  resetScale();

  resetEffect();

  const hashtagsInput = getHashtagsInput();
  const descriptionInput = getDescriptionInput();
  if (hashtagsInput) {
    hashtagsInput.value = '';
  }
  if (descriptionInput) {
    descriptionInput.value = '';
  }

  const fileInput = getFileInput();
  if (fileInput) {
    fileInput.value = '';
  }

  const previewImage = getPreviewImage();
  if (previewImage) {
    previewImage.src = 'img/upload-default-image.jpg';
  }
};

export { initScaleControls, resetImageFormState, getCurrentEffect };
