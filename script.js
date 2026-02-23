document.addEventListener("DOMContentLoaded", function () {

    const ul = document.getElementById("listcon");
    const input = document.getElementById("input");
    const addBtn = document.getElementById("addBtn");

    // Add button click
    addBtn.addEventListener("click", addTask);

    // Add task function
    function addTask() {
        if (input.value.trim() === "") return;

        const li = document.createElement("li");
        li.textContent = input.value;

        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";

        // Delete functionality
        delBtn.addEventListener("click", function () {
            li.remove();
        });

        li.appendChild(delBtn);
        ul.appendChild(li);

        input.value = "";
    }

});