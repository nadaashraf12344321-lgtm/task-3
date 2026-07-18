function second() {
    console.log("Second Function");
}

function first() {
    console.log("First Function");
    second();
}

first();