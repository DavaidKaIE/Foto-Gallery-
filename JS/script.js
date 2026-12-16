const search = document.getElementById("search");
const cards = document.querySelectorAll(".photo-card");
const noResults = document.getElementById("no-results");

search.addEventListener("input", function() {

    let visiblePhotos = 0;
    const searchText = search.value.toLowerCase().trim().replace("#", "");

    cards.forEach(function(card) {

        const name = card.dataset.name;

        if (name.includes(searchText)) {
            card.style.display = "block";
            visiblePhotos++;
        } else {
            card.style.display = "none";
        }

    });

    if (visiblePhotos === 0) {
        noResults.style.display = "block";
    } else {
        noResults.style.display = "none";
    }

});