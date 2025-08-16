// game-section-one
let slide = document.getElementById("slide");
let left = document.getElementById("leftBtn");
let right = document.getElementById("rightBtn");

slide.addEventListener("wheel", (e)=>{
    e.preventDefault();
    slide.scrollLeft += e.deltaY;
});

right.addEventListener("click", ()=>{
    slide.style.scrollBehavior = "smooth";
    slide.scrollLeft += 1160;
});

left.addEventListener("click", ()=>{
    slide.style.scrollBehavior = "smooth";
    slide.scrollLeft -= 1160;
});

//game-discount

function leftbtn(){
    let first = document.getElementById("first-discount");
    first.style.display="flex";

    let second = document.getElementById("second-discount");
    second.style.display="none";
}

function rightbtn(){
    let first = document.getElementById("first-discount");
    first.style.display="none";

    let second = document.getElementById("second-discount");
    second.style.display="flex";
}