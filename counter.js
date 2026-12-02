let count = +(localStorage.getItem("count")) || 0;
document.querySelector(".screen").innerHTML = count; // <-- YAHAN LIKHEIN

document.querySelector(".button1").addEventListener("click", () => {
  count++;
  document.querySelector(".screen").innerHTML = count;
  localStorage.setItem("count", count);
});

document.querySelector(".button2").addEventListener("click", () => {
  count = 0;
  document.querySelector(".screen").innerHTML = count;
  localStorage.setItem("count", count); // <-- Reset save karne ke liye
});
