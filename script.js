
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");

menuButton.addEventListener("click", function() {
    navigation.classList.toggle("open");

    const ouvert = navigation.classList.contains("open");

    menuButton.textContent = ouvert ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", ouvert);
});

const liens = navigation.querySelectorAll("a");

liens.forEach(function(lien) {
    lien.addEventListener("click", function() {
        navigation.classList.remove("open");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
    });
});
