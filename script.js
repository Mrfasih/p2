
const left = document.querySelector(".left");
const right = document.querySelector(".right");
const imgdiv = document.querySelector(".img-div");
const images = imgdiv.querySelectorAll("img");
let presentimage = 1;
let timeout;

function update() {
  
    if (presentimage < 1) {
        presentimage = images.length;
    } else if (presentimage > images.length) {
        presentimage = 1;
    }
    imgdiv.style.transform = `translateX(-${(presentimage - 1) * 500}px)`;
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        presentimage++;
        update();
    }, 3000);
}

left.addEventListener("click", () => {
    presentimage--;
    update();
});

right.addEventListener("click", () => {
    presentimage++;
    update();
});

update();