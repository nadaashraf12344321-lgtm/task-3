function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function finish() {
    console.log("Welcome");
}

greet("Habiba", finish);