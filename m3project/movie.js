import { MOVIE_API_KEY } from "./config";
const moviesContainer = document.body.querySelector(".movies-container")


let movieData;
async function fetchData(title){
  const response = await fetch(`https://www.omdbapi.com/?apikey=${MOVIE_API_KEY}&s=${title}`)
  console.log(response)

  const data =  await response.json();
  if(data.Response){
    console.log(data);

    while(moviesContainer.firstChild)moviesContainer.removeChild(moviesContainer.firstChild);
    data.Search.forEach((movie)=>{
      const container = document.createElement("div");
      container.classList.add("container");
      container.innerHTML =  `<div>
      <img class="movie-poster" src = "${movie.Poster}" >
      <div class="movie-details">
      
      <h2 class="movie-title">${movie.Title}</h2>
      <p class="movie-year">${movie.Year}</p>
      </div>
    </div>`
moviesContainer.appendChild(container)
      
    })
  
  }
}

const searchInput = document.body.querySelector("#search-input");
const searchButton = document.body.querySelector("#search-button");

window.addEventListener('keydown',(e)=>{
  if(e.key==="Enter")
  movieData = fetchData(searchInput.value)
})

searchButton.addEventListener('click',(e)=>{
  movieData = fetchData(searchInput.value);
})







