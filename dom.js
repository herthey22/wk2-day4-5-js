// Select by ID
let heading = document.getElementById("title");
console.log(heading.innerText);  // Hello World 🌍

// Select by Class
let paragraph = document.getElementsByClassName("text")[0];
console.log(paragraph.innerText); // This is a paragraph


// Select by Tag
let buttons = document.getElementsByTagName("button");
console.log(buttons.length); // 1

btn.addEventListener("click", function () {
    heading.innerText = "Button Clicked 🚀";
    paragraph.style.color = "blue";
});



