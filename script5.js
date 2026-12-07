let input = document.getElementById("taskInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");

button.addEventListener("click", function() {

    let task = input.value;

    if (task !== "") {

        let li = document.createElement("li");

        li.textContent = task;

        list.appendChild(li);

        input.value = "";
    }

});
