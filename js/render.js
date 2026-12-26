import { getData } from './api.js';
import{debounce} from './util.js';

// Функция для показа блока фильтров
const showFiltersBlock = () => {
  const filtersBlock = document.querySelector('.img-filters');
  if (filtersBlock) {
    filtersBlock.classList.remove('img-filters--inactive');
    return true;
  }
  return false;
};

const renderThumbs = (thumbsList) => {
  const template = document.querySelector('#picture').content.querySelector('a');
  const picturesContainer = document.querySelector('.pictures');

  if (!template || !picturesContainer) {
    return;
  }

  picturesContainer.querySelectorAll('.picture').forEach((el) => el.remove());

  const fragment = document.createDocumentFragment();

  thumbsList.forEach((data, index) => {
    const element = template.cloneNode(true);
    const img = element.querySelector('.picture__img');
    const likes = element.querySelector('.picture__likes');
    const comments = element.querySelector('.picture__comments');

    if (img) {
      img.src = data.url;
      img.alt = data.description || 'Фотография пользователя';
    }
    if (likes) {
      likes.textContent = data.likes;
    }
    if (comments) {
      comments.textContent = data.comments?.length || 0;
    }
    element.dataset.id = index;
    fragment.appendChild(element);
  });
  picturesContainer.appendChild(fragment);

  showFiltersBlock();
};

const getRandomPhotos = (photos, count = 10) => {
  const shuffled = [...photos].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, photos.length));
};

const sortByComments = (photos) =>
  [...photos].sort((a, b) => (b.comments?.length || 0) - (a.comments?.length || 0));


let currentFilter = 'default';
let allPhotosData = [];
let isDataLoaded = false;

const applyFilter = () => {
  if (!isDataLoaded || !allPhotosData.length) {
    return;
  }

  let filteredPhotos = [];

  switch (currentFilter) {
    case 'random':
      filteredPhotos = getRandomPhotos(allPhotosData, 10);
      break;
    case 'discussed':
      filteredPhotos = sortByComments(allPhotosData);
      break;
    default:
      filteredPhotos = allPhotosData;
  }

  renderThumbs(filteredPhotos);
};

const debouncedApplyFilter = debounce(applyFilter, 500);

const setupFilterHandlers = () => {
  if (!showFiltersBlock()) {
    return false;
  }

  const filterButtons = document.querySelectorAll('.img-filters__button');
  const defaultFilterButton = document.getElementById('filter-default');

  if (!filterButtons.length) {
    return false;
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', (evt) => {
      filterButtons.forEach((btn) =>
        btn.classList.remove('img-filters__button--active')
      );

      evt.target.classList.add('img-filters__button--active');

      currentFilter = evt.target.id.replace('filter-', '');

      debouncedApplyFilter();
    });
  });

  if (defaultFilterButton) {
    defaultFilterButton.classList.add('img-filters__button--active');
  }

  return true;
};

const loadThumbsFromServer = async () => {
  if (isDataLoaded) {
    applyFilter();
    setupFilterHandlers();
    return allPhotosData;
  }

  try {
    allPhotosData = await getData('/data');
    isDataLoaded = true;

    applyFilter();
    setupFilterHandlers();
    return allPhotosData;
  } catch (error) {
    throw new Error(`Критическая ошибка загрузки: ${error.message}`);
  }
};

export { renderThumbs, loadThumbsFromServer, setupFilterHandlers };
