const img = document.createElement("img");
document.body.append(img);

async function getGIF(gifSearchTerm) {
  const response = await fetch(
    `https://api.giphy.com/v1/gifs/translate?api_key=BjgbRXlJOREG1H4Bdalj77KoK5qwdLea&s=${gifSearchTerm}`
  );
  const imageData = await response.json();
  img.src = imageData.data.images.original.url;
}

const newGIFBtn = document.createElement("button");
newGIFBtn.textContent = "New GIF";
document.body.append(newGIFBtn);

newGIFBtn.addEventListener("click", function () {
  getGIF("cats");
});

const searchBox = document.createElement("input");
const searchBtn = document.createElement("button");
searchBtn.textContent = "Search GIF";
document.body.append(searchBox, searchBtn);

searchBtn.addEventListener("click", function () {
  let searchQuery = searchBox.value;
  getGIF(searchQuery);
});

getGIF("cats");
