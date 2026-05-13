let movies = [

 {
        title: "Avengers",
        category: "Action",
        rating: "9.0",
        description: "Superhero action movie",
        image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcRXef9DJnZiq5az0UnjkmvkQufOQ5MFnF7HATYRUXN913swRuH1",
        cast: "Robert Downey Jr",
        year: "2019",
        duration: "3h"
    },

    {
        title: "Joker",
        category: "Thriller",
        rating: "8.5",
        description: "Psychological thriller",
        image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTpUmwovSMuKoOYabMp6hrK0TAIbFkzPFn0lMXQUK1rwtYoJhQT",
        cast: "Joaquin Phoenix",
        year: "2019",
        duration: "2h"
    },

    {
        title: "Hangover",
        category: "Comedy",
        rating: "8.0",
        description: "Comedy entertainment",
        image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQk5ckVFjc5at3VoGx2tWBGjtG9AITCnKqvrzZdnj93JMvq51KF",
        cast: "Bradley Cooper",
        year: "2011",
        duration: "2h"
    },
    {
        title: "Deadpool & Wolverine2024",
        category: "Comedy",
        rating: "7.5",
        description: "Action/ comedy movie",
        image: "https://lh4.googleusercontent.com/proxy/cQkUk4s3hOBMJol7NLlXRVQxR4CkG3_oMlX716AK4V9FKdRKrfJokCLKZ-_txOSMFLg0YrJ2JyonHMbHCodTQzhmMZUStHsvOSPkAf2MWcZteJrQz_3_2Q",
        cast: "Shawn Levy",
        year: "2024",
        duration: "2h 8m"
    },
    {
        title: "Avatar: The Way of Water",
        category: "Action",
        rating: "9.0",
        description: "Jake Sully lives with his newfound family formed on the extrasolar moon Pandora. Once a familiar threat returns to finish what was previously started, Jake must work with Neytiri and the army of the Na'vi race to protect their home.",
        image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSHAILTOQDx1YgNRjFS2cOQ079UnNqeZra5KCbnSV8N-aWWt34l",
        cast: "James Cameron",
        year: "2022",
        duration: "3h 12m"
    },
    {
        title: "Mercy",
        category: "Thriller",
        rating: "7.7",
        description: "Set in the near future, a detective accused of murdering his wife has 90 minutes to prove his innocence to an advanced AI judge.",
        image: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS2-fPAhw1GQhW2Iqm-fdXrcrK95-CeahvrrUVq3Q4jLIclmzvU",
        cast: "Timur Bekmambetov",
        year: "2026",
        duration: "1h 39m"
    },
    {
        title: " The Thursday Murder Club2025 ",
        category: "Comedy",
        rating: "6.5",
        description: "Mystery/Comedy  ",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcpEMdtohfVldvE_Rlc5DLokJuSjabnY7ll56dbu1bUxByEtI8",
        cast: "Chris Columbus",
        year: "2025",
        duration: "1h 58m"
    },
    {
        title: "Mortal Kombat II",
        category: "Action",
        rating: "7.0",
        description: "Superhero action movie",
        image: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTYMmsX93U6wwaR-ADG6ecLxLzbCb3A5DfUsij95FXH-K5DlGjf",
        cast: "Simon McQuoid",
        year: "2026",
        duration: "1h 56m"
    }

];


let movieContainer =
document.getElementById("movieContainer");

let recentContainer =
document.getElementById("recentContainer");

let watchlistContainer =
document.getElementById("watchlistContainer");

let watchlistMovies = [];

let recentMovies = [];


// Display Movies

function displayMovies(movieList) {

    movieContainer.innerHTML = "";

    if(movieList.length == 0) {

        document.getElementById("emptyMessage")
        .classList.remove("hidden");

        return;
    }

    document.getElementById("emptyMessage")
    .classList.add("hidden");

    movieList.forEach(function(movie, index) {

        let card = document.createElement("div");

        card.classList.add(
            "movie-card",
            "bg-gray-900",
            "rounded",
            "p-3",
            "shadow-lg"
        );

        card.innerHTML = `

        <img src="${movie.image}"
             class="w-full h-72 object-cover rounded">

        <h2 class="text-2xl font-bold mt-3">
            ${movie.title}
        </h2>

        <p class="text-red-500">
            ${movie.category}
        </p>

        <p>
            ⭐ ${movie.rating}
        </p>

        <p class="mt-2">
            ${movie.description}
        </p>

        <button class="watchBtn bg-red-600 px-4 py-2 rounded mt-3">
            Add to Watchlist
        </button>

        <button class="detailBtn bg-blue-600 px-4 py-2 rounded mt-3 ml-2">
            View Details
        </button>

        <div class="details hidden mt-3">

            <p>Cast: ${movie.cast}</p>
            <p>Year: ${movie.year}</p>
            <p>Duration: ${movie.duration}</p>

        </div>

        `;

        movieContainer.appendChild(card);

    });

    addEvents();

}

displayMovies(movies);


// Search

document.getElementById("searchInput")
.addEventListener("keyup", function() {

    let value = this.value.toLowerCase();

    let filteredMovies = movies.filter(function(movie) {

        return movie.title.toLowerCase()
        .includes(value);

    });

    displayMovies(filteredMovies);

});


// Category Filter

let categoryButtons =
document.querySelectorAll(".category-btn");

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let category = this.innerText;

        if(category == "All") {

            displayMovies(movies);

        }

        else {

            let filteredMovies = movies.filter(function(movie) {

                return movie.category == category;

            });

            displayMovies(filteredMovies);

        }

    });

});


// Rating Filter

document.getElementById("ratingFilter")
.addEventListener("change", function() {

    let value = this.value;

    if(value == "all") {

        displayMovies(movies);

    }

    else {

        let filteredMovies = movies.filter(function(movie) {

            return movie.rating >= value;

        });

        displayMovies(filteredMovies);

    }

});


// Dark Mode

document.getElementById("darkModeBtn")
.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

});


// Sidebar Toggle

document.getElementById("menuBtn")
.addEventListener("click", function() {

    document.getElementById("sidebar")
    .classList.toggle("hidden");

});


// Sidebar Navigation

document.getElementById("homeBtn")
.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


document.getElementById("trendingBtn")
.addEventListener("click", function() {

    document.getElementById("trendingSection")
    .scrollIntoView({
        behavior: "smooth"
    });

});


document.getElementById("watchlistBtn")
.addEventListener("click", function() {

    document.getElementById("watchlistSection")
    .scrollIntoView({
        behavior: "smooth"
    });

});


document.getElementById("recentBtn")
.addEventListener("click", function() {

    document.getElementById("recentSection")
    .scrollIntoView({
        behavior: "smooth"
    });

});


// Events

function addEvents() {

    let watchButtons =
    document.querySelectorAll(".watchBtn");

    watchButtons.forEach(function(button, index) {

        button.addEventListener("click", function() {

            this.innerText = "Added ✓";

            this.classList.remove("bg-red-600");

            this.classList.add("bg-green-600");

            watchlistMovies.push(movies[index]);

            recentMovies.push(movies[index]);

            displayWatchlist();

            displayRecent();

        });

    });


    let detailButtons =
    document.querySelectorAll(".detailBtn");

    detailButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            let details =
            this.nextElementSibling;

            details.classList.toggle("hidden");

        });

    });

}


// Display Watchlist

function displayWatchlist() {

    watchlistContainer.innerHTML = "";

    watchlistMovies.forEach(function(movie) {

        let div = document.createElement("div");

        div.classList.add(
            "bg-gray-800",
            "p-3",
            "rounded"
        );

        div.innerHTML = `

        <img src="${movie.image}"
             class="rounded">

        <h2 class="text-xl mt-3">
            ${movie.title}
        </h2>

        <p class="text-red-500">
            ${movie.category}
        </p>

        `;

        watchlistContainer.appendChild(div);

    });

}


// Recently Watched

function displayRecent() {

    recentContainer.innerHTML = "";

    recentMovies.forEach(function(movie) {

        let div = document.createElement("div");

        div.classList.add(
            "bg-gray-800",
            "p-3",
            "rounded"
        );

        div.innerHTML = `

        <img src="${movie.image}"
             class="rounded">

        <h2 class="text-xl mt-3">
            ${movie.title}
        </h2>

        `;

        recentContainer.appendChild(div);

    });

}