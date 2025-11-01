let page = 1;
let perPage = 12;
let gallery = document.getElementById('gallery');
let loadMoreBtn = document.getElementById('loadMore');

loadMoreBtn.addEventListener('click', loadMoreImages);

function loadMoreImages() {
  let url = 'https://pixabay.com/api/?key=51134316-d309189e8ec433f1b8c55e1e0&editors_choice=true&image_type=photo&per_page=' + perPage + '&page=' + page;

  fetch(url)
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      renderData(data);
      page = page + 1;
    });
}
function renderData(data) {
  data.hits.forEach(function(hit) {
    let img = document.createElement('img');
    img.src = hit.webformatURL;
    img.alt = hit.tags;
    img.className = 'image-card';
    gallery.appendChild(img);
  });
}

loadMoreImages();