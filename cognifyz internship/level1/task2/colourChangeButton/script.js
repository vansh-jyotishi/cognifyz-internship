const btn = document.getElementById("colorBtn");
btn.addEventListener("click", () => {
  if (btn.style.backgroundColor === "coral") {
    btn.style.backgroundColor = "teal";
  } else {
    btn.style.backgroundColor = "coral";
  }
});
