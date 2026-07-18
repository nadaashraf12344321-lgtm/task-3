function loadData(callback) {
    setTimeout(function () {
        console.log("Data Loaded");
        callback();
    }, 2000);
}

function done() {
    console.log("Finished");
}

loadData(done);