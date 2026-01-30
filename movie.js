const users = [
  { name: "Devika", email: "devika@gmail.com", password: "devika123" },
  { name: "Anu", email: "anu@gmail.com", password: "anu123" },
  { name: "Manu", email: "manu@gmail.com", password: "manu123" }
];

// ===== LOGIN FUNCTION =====
function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  if (email === "" || password === "") {
    errorMsg.innerText = "Please enter email and password";
    return;
  }

  const user = users.find(
    u => u.email === email && u.password === password
  );

  if (user) {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("moviePage").style.display = "block";
    errorMsg.innerText = "";
  } else {
    errorMsg.innerText = "Invalid email or password";
  }
}

// ===== MOVIE SEARCH FUNCTION =====
async function searchMovies() {
  const searchInput = document.getElementById("searchInput").value.trim();
  const moviesDiv = document.getElementById("movies");

  moviesDiv.innerHTML = "";

  if (searchInput === "") {
    moviesDiv.innerHTML = "<p>Enter movie name</p>";
    return;
  }

  const apiKey = "2857fc2d"; // OMDB API KEY
  const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${searchInput}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.Response === "True") {
      data.Search.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";

        const poster =
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/150";

        card.innerHTML = `
          <img src="${poster}">
          <h4>${movie.Title}</h4>
          <p>${movie.Year}</p>
        `;

        moviesDiv.appendChild(card);
      });
    } else {
      moviesDiv.innerHTML = `<p>${data.Error}</p>`;
    }

  } catch (err) {
    moviesDiv.innerHTML = "<p>Error fetching movies</p>";
    console.error(err);
  }
}