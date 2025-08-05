const app = document.getElementById("app");

let id = window.location.hash.slice(1)
if (id.length == 0) {
    fetch(`https://api.themoviedb.org/3/movie/popular?api_key=48c761ef39d8c6b662e304b81f3f3e92`)
    .then(response => response.json())
    .then(response => renderGenre(response))
} else if (id == "toprated") {
    fetch(`https://api.themoviedb.org/3/movie/top_rated?api_key=48c761ef39d8c6b662e304b81f3f3e92&page=1`)
            .then(response => response.json())
            .then(response => renderGenre(response))
} else {
    fetch(`https://api.themoviedb.org/3/discover/movie?api_key=48c761ef39d8c6b662e304b81f3f3e92&with_genres=${id}`)
            .then(response => response.json())
            .then(response => renderGenre(response))
            
}

addEventListener("hashchange", (event) => {
    id = window.location.hash.slice(1);
    if (id.length == 0) {
        fetch(`https://api.themoviedb.org/3/movie/popular?api_key=48c761ef39d8c6b662e304b81f3f3e92`)
            .then(response => response.json())
            .then(response => renderGenre(response))
    } else if (id == "toprated") {
        fetch(`https://api.themoviedb.org/3/movie/top_rated?api_key=48c761ef39d8c6b662e304b81f3f3e92&page=1`)
            .then(response => response.json())
            .then(response => renderGenre(response))
    } else {
        fetch(`https://api.themoviedb.org/3/discover/movie?api_key=48c761ef39d8c6b662e304b81f3f3e92&with_genres=${id}`)
            .then(response => response.json())
            .then(response => renderGenre(response))
    }
});


function renderGenre(response){
    let main = document.getElementById("app");
        while (main.firstChild) {
            main.removeChild(main.firstChild);
          }  
    const app = document.getElementById("app");
    response.results.forEach(item => {
        console.log(item);
        let mainFilmCnt = document.createElement("div");
        mainFilmCnt.classList.add("moviemainFilmCnt");
        app.appendChild(mainFilmCnt);

        let filmPoster = document.createElement("img");
        filmPoster.classList.add("filmPoster");
        filmPoster.setAttribute("src",`https://www.themoviedb.org/t/p/w1280/${item.poster_path}` )

        let itemImgLink = document.createElement("a");
        itemImgLink.setAttribute("href", `film.html#${item.id}`)
        itemImgLink.appendChild(filmPoster);
        mainFilmCnt.appendChild(itemImgLink);


        let moviesFilmInfo = document.createElement("div");
        moviesFilmInfo.classList.add("moviesFilmInfo");
        mainFilmCnt.appendChild(moviesFilmInfo);

        let moviesFilmTitle = document.createElement("div");
        moviesFilmTitle.classList.add("moviesFilmTitle");
        moviesFilmTitle.append(item.title)
        moviesFilmInfo.appendChild(moviesFilmTitle);

        let moviesRating = document.createElement("div");
        moviesRating.classList.add("moviesRating");
        moviesRating.append(item.vote_average);
        moviesFilmInfo.appendChild(moviesRating);

    })
  
}

function renderMovies(){

}