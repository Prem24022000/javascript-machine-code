const input = document.querySelector("input");
const heading = document.querySelector("h1 span");

function debounce(cb, delay) {
  let timeout;

  return (...arg) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      cb(arg);
    }, delay);
  };
}

const updatedDebouce = debounce((text) => {
  heading.textContent = text;
}, 1000);

input.addEventListener("input", (e) => {
  updatedDebouce(e.target.value);
});
