const BASE_URL = 'https://31.javascript.htmlacademy.pro/kekstagram';

const sendFormData = async (formData) => {
  const submitButton = document.querySelector('.img-upload__submit');

  try {
    submitButton.disabled = true;
    submitButton.textContent = 'Отправка...';

    const response = await fetch(BASE_URL, {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error(`Ошибка отправки данных: ${error.message}`);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Отправить';
  }
};

const getData = async (endpoint) => {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    throw new Error(`Ошибка получения данных: ${error.message}`);
  }
};

export { sendFormData, getData };
