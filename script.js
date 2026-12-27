let box1 = document.querySelector("#mid1");

box1.addEventListener("mouseenter", function() {
    document.body.style.backgroundColor = "rgba(249, 14, 14, 1)"
});

box1.addEventListener("mouseleave", function() {
    document.body.style.backgroundColor = "rgba(17, 234, 86, 0.9)"
});

let box2 = document.querySelector("#mid2");

box2.addEventListener("mouseenter", function() {
    document.body.style.backgroundColor = "rgb(3, 3, 3)"
});

box2.addEventListener("mouseleave", function() {
    document.body.style.backgroundColor = "rgba(229, 243, 243, 0.49)"
});

let box3 = document.querySelector("#mid3");

box3.addEventListener("mouseenter", function() {
    document.body.style.backgroundColor = "rgb(202, 202, 44)"
});

box3.addEventListener("mouseleave", function() {
    document.body.style.backgroundColor = "#fdffffe6"
});