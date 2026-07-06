const canvas = document.getElementById("backgroundCanvas");

const ctx = canvas.getContext("2d");

let hearts = [];

const heartCount = 140;

function resizeCanvas() {

    canvas.width = window.innerWidth;

    canvas.height = window.innerHeight;

}

window.addEventListener(

    "resize",

    resizeCanvas

);

resizeCanvas();

function random(min, max) {

    return Math.random() * (max - min) + min;

}

function Heart() {

    this.reset();

}

Heart.prototype.reset = function () {

    this.x = random(0, canvas.width);

    this.y = random(-canvas.height, 0);

    this.size = random(8, 22);

    this.speed = random(1, 3);

    this.swing = random(.2, 1.2);

    this.angle = random(0, Math.PI * 2);

    this.alpha = random(.3, 1);

    this.color = `hsl(${random(340,360)},100%,${random(55,70)}%)`;

};
Heart.prototype.update = function () {

    this.y += this.speed;

    this.angle += .02;

    this.x += Math.sin(this.angle) * this.swing;

    if (this.y > canvas.height + 30) {

        this.reset();

        this.y = -30;

    }

};

Heart.prototype.draw = function () {

    ctx.save();

    ctx.translate(

        this.x,

        this.y

    );

    ctx.fillStyle = this.color;

    ctx.globalAlpha = this.alpha;

    ctx.font = this.size + "px Arial";

    ctx.fillText(

        "❤",

        0,

        0

    );

    ctx.restore();

};
function createHearts() {

    hearts = [];

    for (

        let i = 0;

        i < heartCount;

        i++

    ) {

        hearts.push(

            new Heart()

        );

    }

}

function animateHearts() {

    ctx.clearRect(

        0,

        0,

        canvas.width,

        canvas.height

    );

    hearts.forEach(heart => {

        heart.update();

        heart.draw();

    });

    requestAnimationFrame(

        animateHearts

    );

}

createHearts();

animateHearts();
