const glitchText = document.querySelector(".glitch");

const glitchWords = [

    "Preparing Your Surprise...",

    "Loading Emotions...",

    "Please Wait...",

    "Almost Ready...",

    "Creating Magic..."

];

let glitchTimer = null;

function randomWord() {

    return glitchWords[

        Math.floor(

            Math.random() * glitchWords.length

        )

    ];

}

function startGlitch() {

    let counter = 0;

    glitchTimer = setInterval(() => {

        glitchText.innerHTML = randomWord();

        counter++;

        if (counter >= 25) {

            clearInterval(glitchTimer);

            setTimeout(() => {

                openLovePage();

            }, 1000);

        }

    }, 180);

}