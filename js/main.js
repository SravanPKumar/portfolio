/*=========================================
            MAIN.JS
=========================================*/

/*=========================================
        DOM ELEMENTS
=========================================*/

const header = document.querySelector(".header");

const menuBtn = document.getElementById("menu-btn");

const closeBtn = document.getElementById("closeMenu");

const mobileMenu = document.getElementById("mobileMenu");

const scrollTopBtn = document.getElementById("scrollTop");

const navLinks = document.querySelectorAll(".nav-links a, .mobile-menu a");

const sections = document.querySelectorAll("section");

const counters = document.querySelectorAll(".counter");

/*=========================================
        MOBILE MENU
=========================================*/

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        mobileMenu.classList.add("active");

    });

}

if(closeBtn){

    closeBtn.addEventListener("click",()=>{

        mobileMenu.classList.remove("active");

    });

}

navLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        mobileMenu.classList.remove("active");

    });

});

/*=========================================
        STICKY NAVBAR
=========================================*/

window.addEventListener("scroll",()=>{

    if(window.scrollY > 80){

        header.classList.add("scrolled");

    }

    else{

        header.classList.remove("scrolled");

    }

});

/*=========================================
        BACK TO TOP
=========================================*/

window.addEventListener("scroll",()=>{

    if(window.scrollY > 500){

        scrollTopBtn.classList.add("show");

    }

    else{

        scrollTopBtn.classList.remove("show");

    }

});

scrollTopBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/*=========================================
        ACTIVE NAVIGATION
=========================================*/

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop=section.offsetTop-120;

        const sectionHeight=section.clientHeight;

        if(window.scrollY>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active");

        }

    });

});

/*=========================================
        SMOOTH SCROLL
=========================================*/

navLinks.forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(

            this.getAttribute("href")

        );

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

/*=========================================
        COUNTER ANIMATION
=========================================*/

const observer=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter=entry.target;

            const target=+counter.dataset.target;

            let count=0;

            const speed=target/80;

            const update=()=>{

                if(count<target){

                    count+=speed;

                    counter.innerText=Math.ceil(count);

                    requestAnimationFrame(update);

                }

                else{

                    counter.innerText=target;

                }

            };

            update();

            observer.unobserve(counter);

        }

    });

},{
    threshold:.6
});

counters.forEach(counter=>{

    observer.observe(counter);

});

/*=========================================
        PROJECT FILTER
=========================================*/

const filterButtons=document.querySelectorAll(".filter-btn");

const projects=document.querySelectorAll(".project-card");

filterButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        filterButtons.forEach(btn=>{

            btn.classList.remove("active");

        });

        button.classList.add("active");

        const value=button.dataset.filter;

        projects.forEach(project=>{

            if(

                value==="all" ||

                project.classList.contains(value)

            ){

                project.style.display="block";

            }

            else{

                project.style.display="none";

            }

        });

    });

});

/*=========================================
        IMAGE HOVER EFFECT
=========================================*/

const images=document.querySelectorAll(".project-image img");

images.forEach(image=>{

    image.addEventListener("mousemove",(e)=>{

        const rect=image.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        image.style.transformOrigin=`${x}px ${y}px`;

    });

});

/*=========================================
        SCROLL REVEAL
=========================================*/

const revealItems=document.querySelectorAll(

    ".project-card,.skill-card,.info-card,.certificate-card,.timeline-item,.stat-card,.contact-card"

);

const revealObserver=new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("visible");

        }

    });

},{
    threshold:.15
});

revealItems.forEach(item=>{

    item.classList.add("hidden-item");

    revealObserver.observe(item);

});

/*=========================================
        PAGE LOADED
=========================================*/

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});

console.log("Portfolio Loaded Successfully 🚀");