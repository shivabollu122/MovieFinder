let search = document.getElementById("submit_button");
let movie = document.getElementById("movie_heading");
let image = document.getElementById("movie_poster");

search.addEventListener("click", async () => {

    let heroname = document.getElementById("hero_name").value.toLowerCase();
    let heroinename = document.getElementById("heroine_name").value.toLowerCase();
    let directorname = document.getElementById("director_name").value.toLowerCase();

    try {
        let response = await fetch("MoviesAPI.json");
        let data = await response.json();

        let result = data.find(m =>
            m.heroname.toLowerCase() === heroname &&
            m.Director.toLowerCase() === directorname &&
            m.heroine.toLowerCase() === heroinename
        );

        if (result) {
            movie.textContent = result.MovieName;
            image.src=result.poster;  
        } else {
            movie.textContent = "Movie not found";
            image.src="";
        }

    } catch (error) {
        console.log("Error fetching movie:", error);
    }
});

search.addEventListener("click",()=>{
    document.getElementById("hero_name").value="";
    document.getElementById("heroine_name").value="";
    document.getElementById("director_name").value="";
})
