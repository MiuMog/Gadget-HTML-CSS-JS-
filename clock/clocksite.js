function gettimerdeg() {
    const time = new Date();
    const hours = time.getHours();
    const minutes = time.getMinutes();
    const seconds = time.getSeconds();

    const hh = String(hours).padStart(2, "0");
    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");


    long.style.transform = `translate(-50%, -100%) rotate(${minutes*6}deg)`
    midol.style.transform = `translate(-50%, -100%) rotate(${(hours % 12) *30}deg)`
    short.style.transform = `translate(-50%, -100%) rotate(${seconds*6}deg)`

    clock.textContent = `${hh}:${mm}:${ss}`


    }

const long = document.getElementById("long");
const midol = document.getElementById("midol");
const short = document.getElementById("short");
const clock = document.getElementById("clock_deg");


gettimerdeg();
setInterval(gettimerdeg, 1000);
