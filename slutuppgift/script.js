function visaInfo(button) {

    let info = button.nextElementSibling;

    if (info.style.display === "block") {
        info.style.display = "none";
        button.innerText = "Visa mer";
    }

    else {
        info.style.display = "block";
        button.innerText = "Visa mindre";
    }
}


function scrollToMovies() {

    document.getElementById("filmer")
    .scrollIntoView({ behavior: "smooth" });

}


function darkMode() {

    document.body.classList.toggle("dark");

}
