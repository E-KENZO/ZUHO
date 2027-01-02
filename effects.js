'use strict';

// =========================
// ❄️ Snow Effect
// =========================
const snowContainer = document.createElement("div");
snowContainer.style.position = "fixed";
snowContainer.style.top = "0";
snowContainer.style.left = "0";
snowContainer.style.width = "100%";
snowContainer.style.height = "100%";
snowContainer.style.pointerEvents = "none";
snowContainer.style.overflow = "hidden";
snowContainer.style.zIndex = "9998";
document.body.appendChild(snowContainer);

function createSnowflake() {

    const snow = document.createElement("div");

    snow.innerHTML = "❄";

    snow.style.position = "absolute";
    snow.style.left = Math.random() * window.innerWidth + "px";
    snow.style.top = "-30px";
    snow.style.color = "#fff";
    snow.style.fontSize = (10 + Math.random() * 18) + "px";
    snow.style.opacity = Math.random();

    const duration = 5 + Math.random() * 5;
    const drift = (Math.random() - .5) * 200;

    snow.animate([
        {
            transform: "translate(0,0)"
        },
        {
            transform: `translate(${drift}px,${window.innerHeight + 40}px)`
        }
    ],{
        duration: duration * 1000,
        easing:"linear"
    });

    snowContainer.appendChild(snow);

    setTimeout(()=>{
        snow.remove();
    },duration*1000);

}

setInterval(createSnowflake,180);
