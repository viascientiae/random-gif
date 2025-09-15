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
