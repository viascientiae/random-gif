const img = document.createElement("img");

document.body.append(img);

fetch(
  "https://api.giphy.com/v1/gifs/translate?api_key=BjgbRXlJOREG1H4Bdalj77KoK5qwdLea&s=cats"
)
  .then(function (response) {
    return response.json();
  })
  .then(function (response) {
    img.src = response.data.images.original.url;
  });

const newGIFBtn = document.createElement("button");

newGIFBtn.textContent = "New GIF";

document.body.append(newGIFBtn);

newGIFBtn.addEventListener("click", function () {
  fetch(
    "https://api.giphy.com/v1/gifs/translate?api_key=BjgbRXlJOREG1H4Bdalj77KoK5qwdLea&s=cats"
  )
    .then(function (response) {
      return response.json();
    })
    .then(function (response) {
      img.src = response.data.images.original.url;
    });
});

const searchBox = document.createElement("input");
const searchBtn = document.createElement("button");
searchBtn.textContent = "Search GIF";

document.body.append(searchBox, searchBtn);

searchBtn.addEventListener("click", function () {
    let searchQuery = searchBox.value;
    fetch(
    `https://api.giphy.com/v1/gifs/translate?api_key=BjgbRXlJOREG1H4Bdalj77KoK5qwdLea&s=${searchQuery}`
  )
    .then(function (response) {
      return response.json();
    })
    .then(function (response) {
      img.src = response.data.images.original.url;
    });
});
