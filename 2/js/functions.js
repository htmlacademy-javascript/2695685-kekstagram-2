function checkLength(str, maxLength) {
  return str.length <= maxLength;
}

checkLength('hello world!', 20);
checkLength('hello world!', 18);
checkLength('hello world!', 10);

function isPalindrome(str) {
  const normalized = str.replaceAll(' ', '').toLowerCase();
  let reversed = '';

  for (let i = normalized.length - 1; i >= 0; i--) {
    reversed += normalized[i];
  }

  return reversed === normalized;
}

isPalindrome('топот');
isPalindrome('ДовОд');
isPalindrome('Кекс');
