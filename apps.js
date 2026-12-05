let increment = document.querySelector("#increment");
let count = document.querySelector("#count");

increment.addEventListener("click", () => {
    if (parseInt(count.value) +1 <= 5) {
        count.value = parseInt(count.value) +1;
        console.log(parseInt(count.value));
        increment.style.cursor = "pointer"
    } else{
        increment.style.cursor = "not-allowed";
    
    }
});

let decrement = document.querySelector("#decrement");
let counter = document.querySelector("#count");

decrement.addEventListener("click", () => {
    if (parseInt(count.value) -1 >= 1) {
        count.value = parseInt(counter.value) -1;
        console.log(parseInt(count.value));
        decrement.style.cursor = "pointer"
    } else{
        decrement.style.cursor = "not-allowed";
    
    }
});

let counting = document.querySelector("#count")
let timer;

counting.addEventListener("input", function() {
    clearTimeout(timer);

    timer = setTimeout(function () {
        if (counting.value ===""){
            return;
        }
    if (counting.value>5) {
       counting.value = 5;
    }
    if (counting.value < 1) {
        counting.value = 1;
    }
}, 500);
});
