// Smooth counter animation
const counters = document.querySelectorAll(".count");
counters.forEach(counter => {
  const target = +counter.getAttribute("data-target");
  const update = () => {
    const value = +counter.innerText;
    const increment = target / 50;
    if (value < target) {
      counter.innerText = Math.ceil(value + increment);
      setTimeout(update, 50);
    } else {
      counter.innerText = target + "+";
    }
  };
  update();
});
