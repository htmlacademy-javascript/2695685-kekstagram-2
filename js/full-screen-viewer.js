import { isEscapeKey } from './util.js';
import {
  getBigPicture,
  getBody,
  getCommentsContainer,
  getCommentCountElement,
  getCommentsLoaderElement,
  getShownCommentCountElement,
  getTotalCommentCountElement,
  getLikesCountElement,
  getCaptionElement,
  getImageElement
} from './dom.js';

const COMMENTS_PER_PAGE = 5;
let currentCommentsShown = 0;

let cachedBigPicture = null;

const closeFullScreen = () => {
  const body = getBody();

  if (cachedBigPicture) {
    cachedBigPicture.classList.add('hidden');
  }
  if (body) {
    body.classList.remove('modal-open');
  }
  currentCommentsShown = 0;
};

const setupCloseHandlers = () => {
  if (!cachedBigPicture) {
    return;
  }

  const closeButton = cachedBigPicture.querySelector('.big-picture__cancel');
  if (!closeButton) {
    return;
  }

  closeButton.addEventListener('click', closeFullScreen);

  document.addEventListener('keydown', (evt) => {
    if (isEscapeKey(evt)) {
      closeFullScreen();
    }
  });
};

const updateCommentCount = (shown, total) => {
  const shownEl = getShownCommentCountElement();
  const totalEl = getTotalCommentCountElement();

  if (!shownEl || !totalEl) {
    return;
  }

  shownEl.textContent = shown;
  totalEl.textContent = total;
};

const createCommentElement = (comment) => {
  const commentEl = document.createElement('li');
  commentEl.className = 'social__comment';

  const img = document.createElement('img');
  img.className = 'social__picture';
  img.src = comment.avatar;
  img.alt = comment.name;

  const textEl = document.createElement('p');
  textEl.className = 'social__text';
  textEl.textContent = comment.message;

  commentEl.appendChild(img);
  commentEl.appendChild(textEl);

  return commentEl;
};

const renderComments = (comments) => {
  const commentsContainer = getCommentsContainer();
  const totalComments = comments.length;

  const endIndex = Math.min(currentCommentsShown + COMMENTS_PER_PAGE, totalComments);
  const commentsToShow = comments.slice(currentCommentsShown, endIndex);

  commentsToShow.forEach((comment) => {
    const commentElement = createCommentElement(comment);
    commentsContainer.appendChild(commentElement);
  });

  currentCommentsShown = endIndex;
  updateCommentCount(currentCommentsShown, totalComments);

  const commentsLoaderEl = getCommentsLoaderElement();
  if (currentCommentsShown >= totalComments && commentsLoaderEl) {
    commentsLoaderEl.classList.add('hidden');
  }
};

const fillPostData = (photoData) => {
  const imageEl = getImageElement();
  const likesEl = getLikesCountElement();
  const totalCommentsEl = getTotalCommentCountElement();
  const captionEl = getCaptionElement();

  if (imageEl) {
    imageEl.src = photoData.url;
  }
  if (likesEl) {
    likesEl.textContent = photoData.likes;
  }
  if (totalCommentsEl) {
    totalCommentsEl.textContent = photoData.comments.length;
  }
  if (captionEl) {
    captionEl.textContent = photoData.descriptions || '';
  }
};

const showInterfaceElements = () => {
  const commentCountEl = getCommentCountElement();
  const commentsLoaderEl = getCommentsLoaderElement();

  if (commentCountEl) {
    commentCountEl.classList.remove('hidden');
  }
  if (commentsLoaderEl) {
    commentsLoaderEl.classList.remove('hidden');
  }
};

const clearComments = () => {
  const commentsContainer = getCommentsContainer();
  if (commentsContainer) {
    commentsContainer.replaceChildren();
  }
  currentCommentsShown = 0;
};

const setupLoadMoreHandler = () => {
  const commentsLoaderEl = getCommentsLoaderElement();
  if (!commentsLoaderEl) {
    return;
  }

  commentsLoaderEl.addEventListener('click', () => {
    const savedComments = cachedBigPicture?.dataset.currentComments;
    if (savedComments) {
      renderComments(JSON.parse(savedComments));
    }
  });
};

const openFullScreen = (photoData) => {
  if (!cachedBigPicture) {
    throw new Error('Элемент .big-picture не найден в DOM');
  }

  cachedBigPicture.dataset.currentComments = JSON.stringify(photoData.comments);

  fillPostData(photoData);

  showInterfaceElements();

  clearComments();

  renderComments(photoData.comments);

  cachedBigPicture.classList.remove('hidden');
  getBody().classList.add('modal-open');
};

const initGallery = () => {
  cachedBigPicture = getBigPicture();

  if (!cachedBigPicture) {
    throw new Error('Элемент .big-picture не найден в DOM при инициализации');
  }

  setupCloseHandlers();
  setupLoadMoreHandler();
};

const initThumbnailHandlers = (photoDataList) => {
  const picturesContainer = document.querySelector('.pictures');

  if (!picturesContainer) {
    return;
  }

  picturesContainer.addEventListener('click', (evt) => {
    const thumbnail = evt.target.closest('.picture');
    if (!thumbnail) {
      return;
    }

    const index = Number(thumbnail.dataset.id);
    const photoData = photoDataList[index];

    if (photoData) {
      openFullScreen(photoData);
    }
  });
};

export {initGallery, initThumbnailHandlers};
