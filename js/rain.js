const loveRain = document.getElementById("loveRain");

const colors = [

    "#ff004c",

    "#ff3366",

    "#ff6699",

    "#ff1493",

    "#ff0080",

    "#ffffff",

    "#ff1744",

    "#ff4081"

];

let rainInterval;

function startLoveRain() {

    clearInterval(rainInterval);

    rainInterval = setInterval(() => {

        createLoveText();

    }, 450);

}
window.addEventListener(

    "resize",

    () => {

        const texts = document.querySelectorAll(".loveText");

        texts.forEach(text => {

            if (text.offsetTop > window.innerHeight) {

                text.remove();

            }

        });

    }

);
function createLoveText() {

    const text = document.createElement("div");

    text.className = "loveText";

    text.innerHTML =
        "I Love You " + loveName.value;

    text.style.left =
        Math.random() * window.innerWidth + "px";

    text.style.top = "-80px";

    text.style.fontSize =
        Math.random() * 30 + 20 + "px";

    text.style.color =
        colors[
            Math.floor(
                Math.random() * colors.length
            )
        ];

    text.style.animationDuration =
        Math.random() * 4 + 10 + "s";

    text.style.transform =
        `rotate(${Math.random()*40-20}deg)`;
        text.style.opacity =
        Math.random() * .4 + .6;
    
    text.style.filter =
        `blur(${Math.random() * .4}px)`;
    
    text.style.zIndex =
        Math.floor(Math.random() * 5);

    loveRain.appendChild(text);

    setTimeout(() => {

        if (text.parentNode) {
    
            text.remove();
    
        }
    
    }, 9000);

}