




const toggleButton = document.getElementById("menu-toggle");
const menu = document.getElementById("mobile-menu");

toggleButton.addEventListener("click", () => {
    menu.classList.toggle("active");
    // Change icon
    if (menu.classList.contains("active")) {
        toggleButton.innerHTML = "&times;"; // × (cross)
    } else {
        toggleButton.innerHTML = "&#9776;"; // ☰ (hamburger)
    }
});



// Text-Field (Limited Specials page)

document.querySelectorAll(".booking input[required]").forEach((field) => {
    const error = document.createElement("p");
    error.className = "field-error";
    field.insertAdjacentElement("afterend", error);

    field.addEventListener("blur", () => {
        const empty = field.value.trim() === "";
        error.textContent = empty ? "This field is required." : "";
        field.classList.toggle("field-invalid", empty);
    });

    field.addEventListener("input", () => {
        if (field.value.trim()) {
            error.textContent = "";
            field.classList.remove("field-invalid");
        }
    });
});


//Header animation
gsap.from("header", {
    opacity: 0,
    delay: 0.2,
    duration: 1,
    ease: "power2.out"
});


// Marquee on Homepage (Culinary Bliss Corner)

gsap.to(".culinary-marquee-track", {
    xPercent: -33.333,
    duration: 20,
    repeat: -1,
    ease: "none"
});


//Basic Animation (section)



