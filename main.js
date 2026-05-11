


const daym = document.querySelector("#day")

const hourm = document.querySelector("#hour")

const minm = document.querySelector("#min")

const secm = document.querySelector("#sec")
const newyears = "1 Jan 2027";






function countdown(){

const newyeardate = new Date(newyears)
const  currentDate = new Date()
const dif = (newyeardate - currentDate)
const days =Math.floor(dif /(1000*60*60*24))
const min = Math.floor(dif/(1000*60))
const hours = Math.floor(dif/(1000*60*60))
const secound = Math.floor(dif/1000)
console.log(days,hours,secound);
daym.innerHTML=days
hourm.innerHTML=hours
minm.innerHTML=min
secm.innerHTML= secound

}
countdown()
setInterval(countdown,1000)