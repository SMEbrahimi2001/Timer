const theTimer = document.querySelector(".timer");
var timer = [0,0,0,0]; //! [0 :minute, 0: second, 0:10^-1 Second, 0: timerWatch];
const testArea = document.querySelector('#test-area');
var runnigTimer = false;
const orginText = document.querySelector("#origin-text p").innerHTML;
const textWrapper = document.querySelector(".test-wrapper");
const resetButton = document.querySelector("#reset");
var interval;
function leadingZero(time){
    if(time<=9){
        time = "0"+time;
    }
    return time;
}
// ! run timer
function runTimer(){
    let currentTime =leadingZero (timer[0])+':'+leadingZero (timer[1])+':'+leadingZero( timer[2]);
    theTimer.innerHTML = currentTime;
    console.log("Timer");
    timer[3]++;
    timer[0]= Math.floor( timer[3]/100/60);
    timer[1]= Math.floor( timer[3]/100) - (timer[0]*60);
    timer[2]= Math.floor( timer[3] - (timer[1]*100) - (timer[0]*6000));
}

// ! setInterval: founction that give u Timer Handler for update page

function startTmer(){
    let textLength = testArea.value.length;
    if(textLength == 0 & runnigTimer == false){
        interval = setInterval(runTimer,10);
        runnigTimer = true;
    } 
}

// ! Founction Spell check
// ! clearInterval : founction that get input from setInterval and remove time
function spellCheck(){
    let textEntered = testArea.value;
    let originTextMatch = orginText.substring(0,textEntered.length);

    if(textEntered == orginText){
        textWrapper.style.borderColor= "green";
        clearInterval(interval);
    } else {
        if( textEntered == originTextMatch){
            textWrapper.style.borderColor= "yellow";
        } else{
            textWrapper.style.borderColor= "red";
        }
    }
}
testArea.addEventListener("keypress",startTmer);
testArea.addEventListener("keyup",spellCheck);

resetButton.addEventListener("click",reset);
function reset(){
    clearInterval(interval);
    interval = null;
    timer = [0,0,0,0];
    runnigTimer= false;

    testArea.value="";
    theTimer.innerHTML="00:00:00";
    textWrapper.style.borderColor= "gray";
}