/*=========================================
            ANIMATION.JS
=========================================*/

/*=========================================
        HERO ENTRANCE
=========================================*/

window.addEventListener("load", () => {

    const heroElements = document.querySelectorAll(
        ".hero-content > *, .hero-image"
    );

    heroElements.forEach((element, index) => {

        element.style.opacity = "0";
        element.style.transform = "translateY(40px)";

        setTimeout(() => {

            element.style.transition = "all .8s ease";
            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }, index * 150);

    });

});

/*=========================================
        FLOATING CARDS
=========================================*/

document.querySelectorAll(".floating-card").forEach((card, index) => {

    card.style.animation = `float ${4 + index}s ease-in-out infinite`;

});

/*=========================================
        PARALLAX EFFECT
=========================================*/

window.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    document.querySelectorAll(".circle, .glow").forEach(item => {

        item.style.transform = `translate(${x}px, ${y}px)`;

    });

});

/*=========================================
        BUTTON RIPPLE EFFECT
=========================================*/

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        const size = Math.max(rect.width, rect.height);

        ripple.style.width = ripple.style.height = size + "px";

        ripple.style.left = e.clientX - rect.left - size / 2 + "px";

        ripple.style.top = e.clientY - rect.top - size / 2 + "px";

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

/*=========================================
        TYPING EFFECT
=========================================*/

const typingElement = document.querySelector(".typing");

if (typingElement) {

    const words = [
        "Python Developer",
        "Django Developer",
        "AI Enthusiast",
        "Machine Learning Engineer",
        "Full Stack Developer"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const current = words[wordIndex];

        if (!deleting) {

            typingElement.textContent =
                current.substring(0, charIndex++);

            if (charIndex > current.length) {

                deleting = true;

                setTimeout(typeEffect, 1500);

                return;
            }

        } else {

            typingElement.textContent =
                current.substring(0, charIndex--);

            if (charIndex < 0) {

                deleting = false;

                wordIndex = (wordIndex + 1) % words.length;

            }

        }

        setTimeout(typeEffect, deleting ? 50 : 100);

    }

    typeEffect();

}

/*=========================================
        SCROLL PROGRESS BAR
=========================================*/

const progressBar = document.createElement("div");

progressBar.className = "scroll-progress";

document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {

    const totalHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress =
        (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});

/*=========================================
        CURSOR GLOW
=========================================*/

const cursor = document.createElement("div");

cursor.className = "cursor-glow";

document.body.appendChild(cursor);

window.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});

/*=========================================
        CARD TILT EFFECT
=========================================*/

document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        const rotateX = ((y / rect.height) - 0.5) * -10;

        const rotateY = ((x / rect.width) - 0.5) * 10;

        card.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)
             translateY(-8px)`;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";

    });

});

console.log("Animations Loaded ✨");