const HoursE1 = document.getElementById("Hours");
const MinutesE1 = document.getElementById("Minutes");
const SecondsE1 = document.getElementById("Seconds");
const ampmE1 = document.getElementById("ampm");

function UpdateClock() {
    let h = new Date().getHours();
    let m = new Date().getMinutes();
    let s = new Date().getSeconds();
    let ampm = h >= 12 ? "PM" : "AM";
    h = h % 12;
    h = h ? h : 12; //if h=0 then h=12
    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    HoursE1.innerText = h;
    MinutesE1.innerText = m;
    SecondsE1.innerText = s;
    ampmE1.innerText = ampm;

    setInterval(UpdateClock, 1000);
}
UpdateClock();