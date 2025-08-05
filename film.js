let id = window.location.hash.slice(1)
console.log(id)

addEventListener("hashchange", (event) => {
    id = window.location.hash.slice(1);
    console.log(id); 
});



fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=48c761ef39d8c6b662e304b81f3f3e92&language=en-US`)
    .then(response => response.json())
    .then(json => renderFilm(json))

    function renderSimilar(response){
        let main = document.getElementById("secondCarouselCnt");
        while (main.firstChild) {
            main.removeChild(main.firstChild);
          }
        let actualSlide = 0;
        let itemsInSlide = 8;
        let allSlides = Math.ceil(response.results.length / itemsInSlide);
        for(i = 0; i < allSlides; i++){
            let carouselItem = document.createElement("div");
            carouselItem.classList.add("carousel-item");
            carouselItem.classList.add("carouselItem");
    
            if(i==0){
                carouselItem.classList.add("active");
            } 
            carouselItem.setAttribute("data-index",i) 
            document.getElementById("secondCarouselCnt").appendChild(carouselItem); 
        } 
        let counter = 0
        response.results.map((item, index) => {
            
            if(counter == itemsInSlide){
                counter = 0;
                actualSlide++;
            }
            counter ++;
            let mainItemContainer = document.createElement("div");
            mainItemContainer.classList.add("main-item-container");
    
            let itemImg = document.createElement("img");
            itemImg.classList.add("item-img");
            itemImg.setAttribute("src", `https://www.themoviedb.org/t/p/w1280/${item.poster_path}`);
            itemImg.setAttribute("id", item.id);
            itemImg.addEventListener("click",() => {
                fetch(`https://api.themoviedb.org/3/movie/${item.id}?api_key=48c761ef39d8c6b662e304b81f3f3e92&language=en-US`)
                    .then(response => response.json())
                    .then(json => renderFilm(json))
                    window.scrollTo(0, 0);

            })
    
            let itemImgLink = document.createElement("a");
            itemImgLink.setAttribute("href", `film.html#${item.id}`)
            itemImgLink.appendChild(itemImg);
    
            mainItemContainer.appendChild(itemImgLink);
    
            let itemDesc = document.createElement("div");
            itemDesc.classList.add("item-desc");
            mainItemContainer.appendChild(itemDesc);
    
            let itemTitle = document.createElement("div");
            itemTitle.classList.add("item-title");
            itemTitle.append(item.title)
            itemDesc.appendChild(itemTitle);
    
            document.getElementsByClassName("carouselItem")[actualSlide].appendChild(mainItemContainer);
        })
    
    }

function renderFilm(item){
    let main = document.getElementById("app");
        while (main.firstChild) {
            main.removeChild(main.firstChild);
          }
    let mainContainer = document.createElement("div");
    mainContainer.classList.add("mainContiner")
    app.appendChild(mainContainer);

    let mainFilmCnt = document.createElement("div")
    mainFilmCnt.classList.add("mainFilmCnt");
    mainContainer.appendChild(mainFilmCnt);

    let filmDesc = document.createElement("div");
    filmDesc.classList.add("filmDescription");
    mainFilmCnt.appendChild(filmDesc);
    filmDesc.style.backgroundImage = `url('https://image.tmdb.org/t/p/w1920_and_h800_multi_faces/${item.backdrop_path}')`;

    let filmDescBg = document.createElement("div");
    filmDescBg.classList.add("filmDescBg");
    filmDesc.appendChild(filmDescBg);
    
    let filmPosterCnt = document.createElement("div");
    filmPosterCnt.classList.add("filmPosterCnt");
    filmDescBg.appendChild(filmPosterCnt);

    let filmPosterImg = document.createElement("img");
    filmPosterImg.setAttribute("src", `https://www.themoviedb.org/t/p/w1280/${item.poster_path}`)
    filmPosterImg.classList.add("filmPosterImg");
    filmPosterCnt.appendChild(filmPosterImg);

    let filmInformation = document.createElement("div");
    filmInformation.classList.add("filmInformation");
    filmDescBg.appendChild(filmInformation);
    
    let filmReleased = document.createElement("div");
    filmReleased.classList.add("infoRow");
    filmInformation.appendChild(filmReleased);
    let dateDesc = document.createElement("div");
    dateDesc.classList.add("filmDesc");
    dateDesc.append("Released date: ");
    filmReleased.append(dateDesc);
    let date = document.createElement("div");
    date.classList.add("date");
    filmReleased.appendChild(date);
    let releasedNode = document.createTextNode(item.release_date);
    date.appendChild(releasedNode);
    

    let filmGenres = document.createElement("div");
    filmGenres.classList.add("infoRow");
    filmInformation.appendChild(filmGenres);
    let genreDesc = document.createElement("div");
    genreDesc.classList.add("filmDesc");
    genreDesc.append("Genres: ")
    filmGenres.appendChild(genreDesc);
    let genres = document.createElement("div");

    item.genres.forEach(element => {
        genres.classList.add("genres");
        let genre = document.createElement("div");
        genre.classList.add("genre");
        let genreNode = document.createTextNode(element.name);
        genre.appendChild(genreNode);
        genres.appendChild(genre);
    })
    filmGenres.appendChild(genres);

    let filmOrginalTitle = document.createElement("div");
    filmOrginalTitle.classList.add("infoRow");
    filmInformation.appendChild(filmOrginalTitle);
    let titleDesc = document.createElement("div");
    titleDesc.classList.add("filmDesc");
    titleDesc.append("Orginal title: ")
    filmOrginalTitle.appendChild(titleDesc);
    let title = document.createElement("div");
    title.classList.add("title");
    filmOrginalTitle.appendChild(title);
    let orginalTitle = document.createTextNode(item.original_title);
    title.appendChild(orginalTitle);

    let filmRuntime = document.createElement("div");
    filmRuntime.classList.add("infoRow");
    filmInformation.appendChild(filmRuntime);
    let runtimeDesc = document.createElement("div");
    runtimeDesc.classList.add("filmDesc");
    runtimeDesc.append("Runtime: ")
    filmRuntime.appendChild(runtimeDesc);
    let runtime = document.createElement("div");
    runtime.classList.add("runtime");
    filmRuntime.appendChild(runtime);
    let runtimeText = document.createTextNode(item.runtime);
    runtime.appendChild(runtimeText);

    let filmTagline = document.createElement("div");
    filmTagline.classList.add("filmTagline");
    filmInformation.appendChild(filmTagline);
    let tagline = document.createElement("p");
    filmTagline.appendChild(tagline);
    tagline.append(item.tagline);

    let filmBottom = document.createElement("div");
    filmBottom.classList.add("filmBottom");
    mainFilmCnt.appendChild(filmBottom);
    let overview = document.createElement("div");
    overview.classList.add("overview");
    filmBottom.appendChild(overview);
    let overviewInfo = document.createElement("div");
    overviewInfo.classList.add("overviewInfo");
    filmBottom.appendChild(overviewInfo);
    let overviewP = document.createElement("p");
    overview.appendChild(overviewP);
    overviewP.append(item.overview);
    
    let productionCountriesRow = document.createElement("div");
    productionCountriesRow.classList.add("overviewInfoRow");
    overviewInfo.appendChild(productionCountriesRow);
    let productionCountriesDesc = document.createElement("div");
    productionCountriesDesc.classList.add("productionCountriesDesc");
    productionCountriesDesc.append("Production coutries:")
    productionCountriesRow.appendChild(productionCountriesDesc);
    let productionCountries = document.createElement("div");
    productionCountries.classList.add("productionCountries");
    item.production_countries.forEach(element => {
        let country = document.createElement("div");
        country.append(element.name);
        productionCountries.appendChild(country);
    })
    productionCountriesRow.appendChild(productionCountries);

    let productionCompaniesRow = document.createElement("div");
    productionCompaniesRow.classList.add("overviewInfoRow");
    overviewInfo.appendChild(productionCompaniesRow);
    let productionCompaniesDesc = document.createElement("div");
    productionCompaniesDesc.classList.add("productionCompaniesDesc");
    productionCompaniesDesc.append("Production companies: ");
    productionCompaniesRow.appendChild(productionCompaniesDesc);
    let productionCompanies = document.createElement("div");
    productionCompanies.classList.add("productionCompanies");
    item.production_companies.forEach(element => {
        let companiesRow = document.createElement("div");
        companiesRow.classList.add("companiesRow");
        productionCompanies.appendChild(companiesRow);
        let logo = document.createElement("img");
        logo.setAttribute("src", `https://www.themoviedb.org/t/p/w1280/${element.logo_path}`);
        companiesRow.appendChild(logo);
        let companyName = document.createElement("div");
        companyName.append(element.name);
        companiesRow.appendChild(companyName);

    })
    productionCompaniesRow.appendChild(productionCompanies);

    let productionLanguagesSpokenRow = document.createElement("div");
    productionLanguagesSpokenRow.classList.add("overviewInfoRow");
    overviewInfo.appendChild(productionLanguagesSpokenRow);
    let productionLanguagesSpokenDesc = document.createElement("div");
    productionLanguagesSpokenDesc.classList.add("productionLanguagesSpokenDesc");
    productionLanguagesSpokenDesc.append("Spoken languages: ");
    productionLanguagesSpokenRow.appendChild(productionLanguagesSpokenDesc);
    let productionLanguagesSpoken = document.createElement("div");
    productionLanguagesSpoken.classList.add("productionLanguagesSpoken");
    item.spoken_languages.forEach(element => {
        let spokenRow = document.createElement("div");
        spokenRow.classList.add("spokenRow");
        productionLanguagesSpoken.appendChild(spokenRow);
        
        let language = document.createElement("div");
        language.append(element.english_name);
        spokenRow.appendChild(language);
    })
    productionLanguagesSpokenRow.appendChild(productionLanguagesSpoken);

    let productionLanguagesRow = document.createElement("div");
    productionLanguagesRow.classList.add("overviewInfoRow");
    overviewInfo.appendChild(productionLanguagesRow);
    let productionLanguagesDesc = document.createElement("div");
    productionLanguagesDesc.classList.add("productionLanguagesDesc");
    productionLanguagesDesc.append("Orginal languages: ");
    productionLanguagesRow.appendChild(productionLanguagesDesc);
    let productionLanguages = document.createElement("div");
    productionLanguages.classList.add("productionLanguages");
    productionLanguages.append(item.original_language)
    productionLanguagesRow.appendChild(productionLanguages);



    fetch(`https://api.themoviedb.org/3/movie/${id}/similar?api_key=48c761ef39d8c6b662e304b81f3f3e92`)
        .then(response => response.json())
        .then(response => renderSimilar(response))
}

