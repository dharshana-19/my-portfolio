// Smooth scroll to sections
const links = document.querySelectorAll(".nav-links a");
links.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});

// Scroll to contact section
function scrollToContact() {
    document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
}

// Toggle Skills Dropdown on click
function toggleDropdown() {
    const dropdown = document.getElementById("skillsDropdown");
    dropdown.classList.toggle("show");
}

// Close dropdown when clicking outside
window.onclick = function(event) {
    if (!event.target.matches('.dropbtn')) {
        const dropdowns = document.getElementsByClassName("dropdown-content");
        for (let i = 0; i < dropdowns.length; i++) {
            const openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}

