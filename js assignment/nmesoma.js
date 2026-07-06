/ Question 1


// Select the heading, paragraphs and button
const heading = document.getElementById('heading');
const paragraph = document.querySelectorAll('p');
const button = document.getElementById('myButton');
const firstSection = document.querySelector('section');

// Display the selected elements in the console
console.log(heading);
console.log(paragraph);
console.log(button);

// Change the heading text when the page loads
heading.textContent = "Welcome to JavaScript";

// Add a new paragraph when the button is clicked
button.addEventListener("click", function () {
    const newParagraph = document.createElement('p');
    newParagraph.textContent = "This is a new paragraph added to the document.";
    newParagraph.style.marginTop = "10px";
    firstSection.appendChild(newParagraph);
})

// Question 2


// Select the input, button and task list
const list = document.getElementById('task');
const addTaskButton = document.getElementById('addTaskButton');
const taskList = document.getElementById('taskList');

// Add a new task when the button is clicked
addTaskButton.addEventListener("click", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Do nothing if the input is empty
    if (list.value.trim() === "") {
        return;
    }

    // Create a new list item
    const newTask = document.createElement("li");
    newTask.textContent = list.value;
    newTask.style.marginBottom = "10px";

    // Mark the task as completed when clicked
    newTask.addEventListener("click", function () {
        newTask.style.textDecoration = "line-through";
    });

    // Create a delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.style.marginLeft = "10px";

    // Delete the task when the button is clicked
    deleteButton.addEventListener("click", function () {
        newTask.remove();
    });

    // Add the button to the task
    newTask.appendChild(deleteButton);

    // Add the task to the list
    taskList.appendChild(newTask);

    // Clear the input field
    list.value = "";
});


// Question 3


// Select the nested divs and button
const outer = document.getElementById('outer');
const middle = document.getElementById('middle');
const inner = document.getElementById('inner');
const clickMeButton = document.getElementById('clickMeButton');

// Log when the outer div is clicked
outer.addEventListener("click", function () {
    console.log("Outer Div Clicked");
});

// Log when the middle div is clicked
middle.addEventListener("click", function () {
    console.log("Middle Div Clicked");
});

// Log when the inner div is clicked
inner.addEventListener("click", function () {
    console.log("Inner Div Clicked");
});

// Stop the click event from bubbling to parent elements
clickMeButton.addEventListener("click", function (event) {
    event.stopPropagation();
    console.log("Button Clicked");
});