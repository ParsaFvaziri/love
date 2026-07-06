const loveName = document.getElementById("loveName");

const continueButton = document.getElementById("continueButton");

const welcomePage = document.getElementById("welcomePage");

const loadingPage = document.getElementById("loadingPage");

const transitionPage = document.getElementById("transitionPage");

const lovePage = document.getElementById("lovePage");

continueButton.addEventListener(

    "click",

    () => {

        if (loveName.value.trim() === "") {

            loveName.focus();

            return;

        }

        welcomePage.classList.remove("active");

        loadingPage.classList.add("active");

        startLoading();

    }

);

function showTransitionPage() {

    loadingPage.classList.remove("active");

    transitionPage.classList.add("active");

    startTransition();

}

function showLovePage() {
    
    transitionPage.classList.remove("active");

    lovePage.classList.add("active");

    startLoveRain();

}