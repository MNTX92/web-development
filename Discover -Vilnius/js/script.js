// Show and hide attraction details

const detailsButtons = document.querySelectorAll(".details-button");

detailsButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const card = button.closest(".attraction-card");
        const details = card.querySelector(".extra-details");

        details.hidden = !details.hidden;

        if (details.hidden) {
            button.textContent = "View Details";
        } else {
            button.textContent = "Hide Details";
        }

        button.setAttribute("aria-expanded", String(!details.hidden));
    });
});


// Search and filter attractions

const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const attractionCards = document.querySelectorAll(".attraction-card");
const noResults = document.getElementById("no-results");

function filterAttractions() {

    const searchText = searchInput.value.toLowerCase().trim();
    const selectedCategory = categorySelect.value;

    let visibleCount = 0;

    attractionCards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesSearch = cardText.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            cardCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.hidden = false;
            visibleCount++;
        } else {
            card.hidden = true;
        }
    });

    // Show message if nothing is found

    if (noResults) {
        noResults.hidden = visibleCount !== 0;
    }
}

if (searchInput && categorySelect) {
    searchInput.addEventListener("input", filterAttractions);
    categorySelect.addEventListener("change", filterAttractions);
}


// Get saved favourites

const favouriteButtons = document.querySelectorAll(".favourite-button");

let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

favouriteButtons.forEach(function(button) {

    const card = button.closest(".attraction-card");
    const attractionId = card.dataset.id;

    // Check if already saved

    if (favourites.includes(attractionId)) {
        button.textContent = "Added to Favourites";
    }

    // Save attraction

    button.addEventListener("click", function() {

        if (!favourites.includes(attractionId)) {
            favourites.push(attractionId);

            localStorage.setItem("favourites", JSON.stringify(favourites));

            button.textContent = "Added to Favourites";
        }
    });
});


// Attraction information

const attractionsData = [
    {
        id: "gediminas",
        name: "Gediminas Tower",
        category: "Landmark",
        image: "media/images/gediminas.jpg",
        description: "A historic tower with beautiful views of Vilnius."
    },
    {
        id: "cathedral",
        name: "Vilnius Cathedral",
        category: "Landmark",
        image: "media/images/cathedral.jpg",
        description: "A famous religious and historical building."
    },
    {
        id: "oldtown",
        name: "Vilnius Old Town",
        category: "Culture",
        image: "media/images/oldtown.jpg",
        description: "Historic streets and traditional buildings."
    },
    {
        id: "threecrosses",
        name: "Three Crosses Hill",
        category: "Landmark",
        image: "media/images/cross.jpg",
        description: "A famous monument with views across the city."
    },
    {
        id: "garden",
        name: "Bernardine Garden",
        category: "Nature",
        image: "media/images/garden.jpg",
        description: "A peaceful park with gardens and walking paths."
    },
    {
        id: "uzupis",
        name: "Užupis District",
        category: "Culture",
        image: "media/images/uzupis.jpg",
        description: "A creative area known for its art and culture."
    }
];


// Display saved favourites

const favouritesList = document.getElementById("favourites-list");
const favouritesCount = document.getElementById("favourites-count");
const emptyFavourites = document.getElementById("empty-favourites");

function displayFavourites() {

    if (!favouritesList) {
        return;
    }

    favouritesList.innerHTML = "";

    const savedAttractions = attractionsData.filter(function(attraction) {
        return favourites.includes(attraction.id);
    });

    // Update the counter

    favouritesCount.textContent =
        "Saved attractions: " + savedAttractions.length;

    if (savedAttractions.length === 0) {
        emptyFavourites.hidden = false;
    } else {
        emptyFavourites.hidden = true;
    }

    // Add saved cards to the page

    savedAttractions.forEach(function(attraction) {

        favouritesList.innerHTML += `
            <article class="attraction-card">

                <img src="${attraction.image}" alt="${attraction.name}">

                <div class="card-content">

                    <span class="category-label">${attraction.category}</span>

                    <h3>${attraction.name}</h3>

                    <p>${attraction.description}</p>

                    <button class="remove-button" data-id="${attraction.id}">
                        Remove from Favourites
                    </button>

                </div>

            </article>
        `;
    });
}

displayFavourites();


// Remove saved attractions

if (favouritesList) {

    favouritesList.addEventListener("click", function(event) {

        if (event.target.classList.contains("remove-button")) {

            const attractionId = event.target.dataset.id;

            favourites = favourites.filter(function(id) {
                return id !== attractionId;
            });

            localStorage.setItem("favourites", JSON.stringify(favourites));

            displayFavourites();
        }
    });
}


// Contact form validation

const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email");
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value.trim();

        // Check name

        if (name.length < 2) {
            formFeedback.textContent = "Please enter your full name.";
            formFeedback.className = "form-error";
        }

        // Check email

        else if (email.value.trim() === "" || !email.validity.valid) {
            formFeedback.textContent = "Please enter a valid email address.";
            formFeedback.className = "form-error";
        }

        // Check subject

        else if (subject === "") {
            formFeedback.textContent = "Please select a subject.";
            formFeedback.className = "form-error";
        }

        // Check message

        else if (message.length < 10) {
            formFeedback.textContent = "Please enter at least 10 characters.";
            formFeedback.className = "form-error";
        }

        // Form is correct

        else {
            formFeedback.textContent = "Thank you! Your form has been validated.";
            formFeedback.className = "form-success";

            contactForm.reset();
        }
    });
}