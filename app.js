fetch("https://api.themoviedb.org/3/movie/550?api_key=48c761ef39d8c6b662e304b81f3f3e92")
.then(response => response.json())
.then(response => console.log(response))


fetch("https://api.themoviedb.org/3/movie/now_playing?api_key=48c761ef39d8c6b662e304b81f3f3e92")
.then(response => response.json())
//.then(response => console.log(response.results.length))
.then(response => renderNowPlaying(response))


function addCarouselData(response,number){
    response.results.map((item,index)=>{
        let carouselItem = document.createElement("div");
        carouselItem.classList.add("carousel-item");
        if(index == 0){
            carouselItem.classList.add("active");
        }
        document.getElementsByClassName("carousel-inner")[number].appendChild(carouselItem);

        let carouselItemImg = document.createElement("img");
        carouselItemImg.classList.add("d-block");
        carouselItemImg.classList.add("w-100");
        carouselItemImg.setAttribute("src", `https://image.tmdb.org/t/p/w1920_and_h800_multi_faces/${item.backdrop_path}`);
        carouselItemImg.setAttribute("alt", item.title);
        carouselItemImg.setAttribute("id", item.id);

        let carouselItemImgLink = document.createElement("a");
        carouselItemImgLink.appendChild(carouselItemImg);
        carouselItemImgLink.setAttribute("href",`film.html#${item.id}`)
        carouselItem.appendChild(carouselItemImgLink);

        let carouselCaption = document.createElement("div");
        carouselCaption.classList.add("carousel-caption");
        carouselCaption.classList.add("d-none");
        carouselCaption.classList.add("d-md-block");
        carouselCaption.style.backgroundColor = "rgba(80, 163, 162, 0.5)"
        carouselItem.appendChild(carouselCaption);

        let carouselCaptionTitle = document.createElement("h5");
        if(item.title){
            carouselCaptionTitle.append(item.title);
        } else { 
            carouselCaptionTitle.append(item.name);
        }
        carouselCaption.appendChild(carouselCaptionTitle);


        let carouselCaptionDesc = document.createElement("p");
        carouselCaptionDesc.append(item.overview);
        carouselCaption.appendChild(carouselCaptionDesc);       
    })
}

  




function secondCarousel(response){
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
        itemImg.addEventListener("click",() => {renderFilmPage(item.id)})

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

function renderNowPlaying(props){
    addCarouselData(props,0);
    secondCarousel(props);
}
 
        fetch('https://api.themoviedb.org/3/trending/tv/week?api_key=48c761ef39d8c6b662e304b81f3f3e92&language=en-US')
        .then(response => response.json())
        .then(response => addCarouselData(response,2))
        .catch(err => console.error(err));

        fetch('https://api.themoviedb.org/3/trending/person/week?api_key=48c761ef39d8c6b662e304b81f3f3e92&language=en-US')
        .then(response => response.json())
        .then(response => renderPeopleCarousel(response))
        .catch(err => console.error(err));

        fetch('https://api.themoviedb.org/3/trending/person/week?api_key=48c761ef39d8c6b662e304b81f3f3e92&language=en-US')
        .then(response => response.json())
        .then(response => console.log(response))
        .catch(err => console.error(err));


        function renderPeopleCarousel(response){
            let actualSlide = 0;
            let itemsInSlide = 5;
            let allSlides = Math.ceil(response.results.length / itemsInSlide);
            for(i = 0; i < allSlides; i++){
                let carouselItem = document.createElement("div");
                carouselItem.classList.add("carousel-item");
                carouselItem.classList.add("carouselPeopleItem");
                let carouselItemInner = document.createElement("div");
                carouselItemInner.classList.add("carousel-item-inner");
                if(i==0){
                    carouselItem.classList.add("active");
                } 
                carouselItem.setAttribute("data-index",i);
                carouselItem.appendChild(carouselItemInner);
                document.getElementById("peopleCarousel").appendChild(carouselItem); 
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
                itemImg.setAttribute("src", `https://media.themoviedb.org/t/p/w600_and_h900_bestv2/${item.profile_path}`)
                itemImg.setAttribute("id", item.id);
                itemImg.addEventListener("click",() => {renderPeoplePage(item.id)})
                
                let itemImgLink = document.createElement("a");
                itemImgLink.setAttribute("href", `person.html#${item.id}`)
                itemImgLink.appendChild(itemImg);
                mainItemContainer.appendChild(itemImgLink);
        
                let itemDesc = document.createElement("div");
                itemDesc.classList.add("item-desc");
                mainItemContainer.appendChild(itemDesc);
        
                let itemTitle = document.createElement("div");
                itemTitle.classList.add("item-title");
                itemTitle.append(item.name)
                itemDesc.appendChild(itemTitle);
           
                document.getElementsByClassName("carousel-item-inner")[actualSlide].appendChild(mainItemContainer);
            })
        }

        function renderPeoplePage(id){
          console.log(id);
        }

        function renderFilmPage(id){
          console.log(id);
        }
   

        
        
