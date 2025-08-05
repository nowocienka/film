let id = window.location.hash.slice(1)
console.log(id)

fetch(`https://api.themoviedb.org/3/person/${id}?api_key=48c761ef39d8c6b662e304b81f3f3e92&language=en-US`)
    .then(response => response.json())
    .then(json => renderPerson(json))


let app = document.getElementById("app");
function renderPerson(item){
    console.log(item)
    let mainContainer = document.createElement("div");
    mainContainer.classList.add("mainContiner")
    app.appendChild(mainContainer);

    let personData = document.createElement("div");
    personData.classList.add("personData");
    mainContainer.appendChild(personData);

    let imgCnt = document.createElement("img");
    imgCnt.classList.add("imgCnt")
    imgCnt.setAttribute("src", `https://media.themoviedb.org/t/p/w600_and_h900_bestv2/${item.profile_path}`)
    personData.appendChild(imgCnt)

    let personInformation = document.createElement("div");
    personInformation.classList.add("personInformation");
    personData.appendChild(personInformation);

    let personName = document.createElement("div");
    let personNameText = document.createTextNode("Name: "+item.name);
    personName.appendChild(personNameText);
    personInformation.appendChild(personName);

    let personBirthday = document.createElement("div");
    let personBirthdayText = document.createTextNode("Birthday: "+item.birthday);
    personBirthday.appendChild(personBirthdayText);
    personInformation.appendChild(personBirthday);

    let personPlaceOfBd = document.createElement("div");
    let personPlaceOfBdText = document.createTextNode("Place of birth: "+item.place_of_birth);
    personPlaceOfBd.appendChild(personPlaceOfBdText);
    personInformation.appendChild(personPlaceOfBd);

    let biography = document.createElement("div");
    biography.classList.add("biography");
    mainContainer.appendChild(biography)

    let biographyText = document.createElement("p");
    biography.appendChild(biographyText);

    let biographyTextNode = document.createTextNode(item.biography);
    biographyText.appendChild(biographyTextNode);
;
}