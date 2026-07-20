// theme.js
/*=========================================
            THEME TOGGLE
=========================================*/

const body = document.body;

const themeBtn = document.getElementById("theme-toggle");

const moonIcon = document.querySelector(".moon");

const sunIcon = document.querySelector(".sun");

/*=========================================
        LOAD SAVED THEME
=========================================*/

const savedTheme = localStorage.getItem("portfolio-theme");

if(savedTheme === "light"){

    body.classList.add("light");

}

updateThemeIcon();

/*=========================================
        BUTTON CLICK
=========================================*/

themeBtn.addEventListener("click",()=>{

    body.classList.toggle("light");

    if(body.classList.contains("light")){

        localStorage.setItem(
            "portfolio-theme",
            "light"
        );

    }

    else{

        localStorage.setItem(
            "portfolio-theme",
            "dark"
        );

    }

    updateThemeIcon();

});

/*=========================================
        CHANGE ICON
=========================================*/

function updateThemeIcon(){

    if(body.classList.contains("light")){

        moonIcon.style.display="none";

        sunIcon.style.display="block";

    }

    else{

        moonIcon.style.display="block";

        sunIcon.style.display="none";

    }

}