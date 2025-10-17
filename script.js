var hourSpan = document.getElementById("hour");
var minuteSpan = document.getElementById("minute");
var secondSpan = document.getElementById("second");

setInterval(()=>{
    var currTime = new Date();
var hour = currTime.getHours();
var minute = currTime.getMinutes();
var second = currTime.getSeconds();


if(hour>12){
    hour = hour-12
}
if(hour<10){
    hour = "0" + hour;
}
if(minute<10){
    minute = "0" + minute;
}
if(second<10){
    second = "0" + second;
}
hourSpan.innerText = hour;
minuteSpan.innerText = minute;
secondSpan.innerText = second;

},1000)