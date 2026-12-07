
let button = document.getElementById("showBtn");

button.addEventListener("click", function() {

    let now = new Date();

    document.getElementById("result").innerHTML =
        "Current Date and Time: " + now;

});
