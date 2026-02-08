const count=document.querySelector(".count")
const box=document.querySelector(".box")
let cnt=0

function getCount(){
    count.textContent = cnt
    if(cnt>0){
        box.style.border="3px solid green"
        count.style.color="green"
    }
    else if(cnt<0){
        box.style.border="3px solid red"
        count.style.color="red"
    }else{
        box.style.border="none"
        count.style.color=""
    }
}

function Increase(){
    getCount()
    cnt++
}

function Decrease(){
    cnt--
    getCount()
}

function Reset(){
    cnt = 0
    getCount()
}

Increase()
