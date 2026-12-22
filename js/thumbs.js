import { getRandomInt, getRandomArrayName } from './util.js';
import { NAMES, MESSAGES } from './data.js';

const ARRAY_LEN = 25;

const generateComments = () => {
  const commentsCount = getRandomInt(0, 30);
  const comments = [];
  const usedIds = new Set();

  const generateMessage = () => {
    const count = getRandomInt(1, 2);
    const result = [];
    for (let i = 0; i < count; i++) {
      result.push(MESSAGES[getRandomInt(0, MESSAGES.length - 1)]);
    }
    return result.join(' ');
  };

  for (let i = 0; i < commentsCount; i++) {
    let commentsId;
    do {
      commentsId = getRandomInt(1, 100000);
    } while (usedIds.has(commentsId));
    usedIds.add(commentsId);

    comments.push({
      id: commentsId,
      avatar: `img/avatar-${getRandomInt(1, 6)}.svg`,
      message: generateMessage(),
      name: getRandomArrayName(NAMES)
    });
  }

  return comments;
};

const generatePost = (index) => ({
  id: index + 1,
  url: `photos/${index + 1}.jpg`,
  likes: getRandomInt(15, 200),
  descriptions: `Описание фотографии №${index + 1}`,
  comments: generateComments()
});

const getThumbs = () => Array.from({ length: ARRAY_LEN }, (_, index) => generatePost(index));

export { getThumbs };
