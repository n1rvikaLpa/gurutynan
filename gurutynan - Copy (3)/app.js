const hamburgerMenu = document.getElementById("hamburger-menu")
const navLinks = document.querySelector(".nav-links")
const navLinksA = document.querySelectorAll(".nav-links a")

// Add a click event listener to the hamburger menu itself
hamburgerMenu.addEventListener("click", () => {
    hamburgerMenu.classList.toggle("active")
    navLinks.classList.toggle("active")
})

// **Optional:** Add a click event listener to the entire document to close the menu when clicked outside
document.addEventListener("click", (event) => {
    if (
        event.target !== hamburgerMenu &&
        !hamburgerMenu.contains(event.target) &&
        navLinks.classList.contains("active")
    ) {
        hamburgerMenu.classList.remove("active")
        navLinks.classList.remove("active")
    }
})

navLinksA.forEach((link) => {
    link.addEventListener("click", (e) => {
        e.preventDefault()

        const targetId = link.getAttribute("href").substring(1) // Remove the "#"
        const targetSection = document.getElementById(targetId)

        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop,
                behavior: "smooth",
            })
        }
    })
})
