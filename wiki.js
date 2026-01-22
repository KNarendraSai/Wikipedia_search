let searchResultsEL = document.getElementById("searchResults");
let searchInput = document.getElementById("searchInput");
let spinnerEL = document.getElementById("spinner");

function createAndAppendOfEachItem(eachitem) {
    let {
        title,
        description,
        link
    } = eachitem;


    // itemcontainer
    let itemcontainer = document.createElement("div");
    itemcontainer.classList.add("result-item");
    searchResultsEL.appendChild(itemcontainer);
    // title
    let titleElement = document.createElement("a");
    titleElement.classList.add("result-title");
    titleElement.href = link;
    titleElement.target = "_blank";
    titleElement.textContent = title;
    itemcontainer.appendChild(titleElement);

    // break
    itemcontainer.appendChild(document.createElement("br"));
    // url
    let urlEL = document.createElement("a");
    urlEL.classList.add("result-url");
    urlEL.href = link;
    urlEL.target = "_blank";
    urlEL.textContent = link;
    itemcontainer.appendChild(urlEL);
    // break
    itemcontainer.appendChild(document.createElement("br"));
    // discription
    let descriptionEL = document.createElement("p");
    descriptionEL.classList.add("link-description");
    descriptionEL.textContent = description;
    itemcontainer.appendChild(descriptionEL);

}


function searchwikipedia(search_results) {
    for (let eachitem of search_results) {
        createAndAppendOfEachItem(eachitem);

    }
}

function discription(event) {
    if (event.key === "Enter") {
        spinnerEL.classList.toggle("d-none");
        searchResultsEL.textContent = "";
        let searchInputvalue = searchInput.value;
        let url = "https://apis.ccbp.in/wiki-search?search=" + searchInputvalue;
        let option = {
            method: "GET"
        };
        fetch(url, option)
            .then(function(response) {
                return response.json();
            })
            .then(function(jsondata) {
                spinnerEL.classList.toggle("d-none");
                let {
                    search_results
                } = jsondata;
                searchwikipedia(search_results);
            });
    }

}

searchInput.addEventListener("keydown", discription);