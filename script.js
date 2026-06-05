let sec = document.querySelector(".sec")
let min = document.querySelector(".min")
let hour = document.querySelector(".hour")

setInterval(() => {

    let date = new Date
    let s = date.getSeconds()
    let m = date.getMinutes()
    let h = date.getHours()
    console.log(s, m, h);

    sec.style.transform = `rotate(${6 * s}deg)`
    min.style.transform = `rotate(${6 * m}deg)`
    hourrotation = 30 * h + m / 2
    hour.style.transform = `rotate( ${hourrotation}deg)`

}, 1000);





let sec1 = document.querySelector(".sec1")
let min1 = document.querySelector(".min1")
let hour1 = document.querySelector(".hour1")


setInterval(() => {

    let date = new Date
    let s = date.getSeconds()
    let m = date.getMinutes()
    let h = date.getHours()
     
    hour1.textContent = h
    min1.textContent = m
    sec1.textContent = s


}, 1000);

