const debounce = (fn, delay) => {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};

const debounceFunc = (func, delay = 500) => debounce(func, delay)();

module.exports = {
  debounceFunc,
};
