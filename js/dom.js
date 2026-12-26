const getBigPicture = () => document.querySelector('.big-picture');
const getBody = () => document.body;
const getFileInput = () => document.querySelector('#upload-file');
const getOverlay = () => document.querySelector('.img-upload__overlay');
const getPreviewImage = () => document.querySelector('.img-upload__preview img');
const getCancelButton = () => document.querySelector('.img-upload__cancel');
const getHashtagsInput = () => document.querySelector('.text__hashtags');
const getDescriptionInput = () => document.querySelector('.text__description');
const getUploadForm = () => document.querySelector('#upload-select-image');
const getScaleSmallerButton = () => document.querySelector('.scale__control--smaller');
const getScaleBiggerButton = () => document.querySelector('.scale__control--bigger');
const getScaleValueField = () => document.querySelector('.scale__control--value');
const getEffectsList = () => document.querySelector('.effects');
const getEffectLevelSlider = () => document.querySelector('.effect-level__slider');
const getEffectLevelValue = () => document.querySelector('.effect-level__value');
const getEffectLevelContainer = () => document.querySelector('.img-upload__effect-level');


const getCommentsContainer = () => {
  const bigPicture = getBigPicture();
  return bigPicture?.querySelector('.social__comments') || null;
};

const getCommentCountElement = () => {
  const bigPicture = getBigPicture();
  return bigPicture?.querySelector('.social__comment-count') || null;
};

const getCommentsLoaderElement = () => {
  const bigPicture = getBigPicture();
  return bigPicture?.querySelector('.comments-loader') || null;
};

const getShownCommentCountElement = () => {
  const bigPicture = getBigPicture();
  return bigPicture?.querySelector('.social__comment-shown-count') || null;
};

const getTotalCommentCountElement = () => {
  const bigPicture = getBigPicture();
  return bigPicture?.querySelector('.social__comment-total-count') || null;
};

const getLikesCountElement = () => {
  const bigPicture = getBigPicture();
  return bigPicture?.querySelector('.likes-count') || null;
};

const getCaptionElement = () => {
  const bigPicture = getBigPicture();
  return bigPicture?.querySelector('.social__caption') || null;
};

const getImageElement = () => {
  const bigPicture = getBigPicture();
  return bigPicture?.querySelector('.big-picture__img img') || null;
};
export {
  getBigPicture,
  getBody,
  getFileInput,
  getOverlay,
  getPreviewImage,
  getCancelButton,
  getHashtagsInput,
  getDescriptionInput,
  getUploadForm,
  getCommentsContainer,
  getCommentCountElement,
  getCommentsLoaderElement,
  getShownCommentCountElement,
  getTotalCommentCountElement,
  getLikesCountElement,
  getCaptionElement,
  getImageElement,
  getScaleSmallerButton,
  getScaleBiggerButton,
  getScaleValueField,
  getEffectsList,
  getEffectLevelSlider,
  getEffectLevelValue,
  getEffectLevelContainer
};
