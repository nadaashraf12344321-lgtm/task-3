function test() {
    console.log("Task 1");

    setTimeout(function () {
        console.log("Task 2");
    }, 0);

    console.log("Task 3");
}

test();