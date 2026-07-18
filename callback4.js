function login(callback) {
    console.log("Login Success");
    callback();
}

function nextStep() {
    console.log("Open Home Page");
}

login(nextStep);