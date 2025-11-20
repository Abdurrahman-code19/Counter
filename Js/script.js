const c1 = document.getElementById('counter');

let count = 0;

function increment() {
    count = count + 1;
    c1.innerText = count;
}

function decrement() {
    count = count - 1;
    c1.innerText = count;
}


function reset() {
    count = 0;
    c1.innerText = count;
}

function save() {
    alert("Count saved: " + count);
}