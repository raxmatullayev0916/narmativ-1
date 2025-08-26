let hours = document.querySelector(".hours")
let minutes = document.querySelector(".minutes")
let s = document.querySelector(".s")
let m = document.querySelector(".m")
let h = document.querySelector(".h")

function clock() {
    let kalendar = new Date()
    let soat = kalendar.getHours()
    let minut = kalendar.getMinutes()
    let sekund = kalendar.getSeconds()

    if (soat < 10) {
        soat = "0" + soat
    }
    if (minut < 10) {
        minut = "0" + minut
    }

    // raqamli soat
    hours.innerHTML = soat
    minutes.innerHTML = minut

    // analog soat
    m.style.transform = `rotate(${minut * 6}deg)`
    s.style.transform = `rotate(${sekund * 6}deg)`
    h.style.transform = `rotate(${soat * 30}deg)`

}

// har 1 soniyada yangilansin
setInterval(clock, 1000)
clock()



// tablar 
let tabsItem = [...document.querySelectorAll(".tabsItem")] // massiv
let tabsContentItem = [...document.querySelectorAll(".tabsContentItem")]

for (let i = 0; i < tabsItem.length; i++) {
    tabsItem[i].addEventListener("click", function () {
        for (let k = 0; k < tabsContentItem.length; k++) {
            tabsItem[k].classList.remove("active")
            tabsContentItem[k].classList.remove("active")
        }
        tabsItem[i].classList.add("active")
        tabsContentItem[i].classList.add("active")
    })
}


let stopwatchBtn = document.querySelector(".stopwatch__btn")
let stopwatchHours = document.querySelector(".stopwatch__hours")
let stopwatchMinutes = document.querySelector(".stopwatch__minutes")
let stopwatchSeconds = document.querySelector(".stopwatch__seconds")
let tabsLinkSpan = document.querySelector(".tabsLink__span")


let interval // vaqtni ushlash 
let hoursss = 0
let minutesss = 0
let secundsss = 0

function updateStopwatch() {
    stopwatchHours.innerHTML = String(hoursss).padStart(2, "0")
    stopwatchMinutes.innerHTML = String(minutesss).padStart(2, "0")
    stopwatchSeconds.innerHTML = String(secundsss).padStart(2, "0")
}
updateStopwatch() 

function startStopwatch() {
    interval = setInterval(() => {
        secundsss++
        if (secundsss >= 60) {
            secundsss = 0
            minutesss++
        }

        if (minutes >= 60) {
            minutesss = 0
            hoursss++
        }
        updateStopwatch()
    }, 1000);
}

function stopStopwatch(){
    clearInterval(interval)
}

function restartStopwatch(){
    hoursss = 0 
    minutesss = 0
    secundsss = 0
    updateStopwatch()
}

stopwatchBtn.addEventListener("click", function () {
    if (stopwatchBtn.innerHTML == "start") {
        stopwatchBtn.innerHTML = "stop"
        tabsLinkSpan.classList.add("active")
        startStopwatch()
    } else if (stopwatchBtn.innerHTML == "stop") {
        stopwatchBtn.innerHTML = "restart"
        tabsLinkSpan.classList.add("active_clear")
        stopStopwatch()
    } else if (stopwatchBtn.innerHTML == "restart") {
        stopwatchBtn.innerHTML = "start"
        tabsLinkSpan.classList.remove("active_clear")
        restartStopwatch()
    }
})
