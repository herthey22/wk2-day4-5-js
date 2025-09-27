// Accessing and manipulating DOM elements or selecting elements

//accessing the h1 tag by id and printing its text
let title = document.getElementById("mainTitle");
console.log(title.innerText);

//adding more p tags and checking length and indexes
let notes = document.getElementsByClassName("note");
console.log(notes[0].innerText);
console.log(notes[1].innerText);
console.log(notes.length);
console.log(notes[notes.length - 1].innerText);
console.log(notes[notes.length - 2].innerText);

//counting the buttons
let btns = document.getElementsByTagName("button");
console.log("Total buttons:", btns.length);


//changing content of an element

//changing  p tag by innerText
let msg = document.getElementById("message");
msg.innerText = "Welcome to DOM";
console.log(msg.innerText);

// changing element using innerHTML
let htmlMsg = document.getElementById("htmlMessage");
htmlMsg.innerHTML = "<b>Bold</b> and <i>Italic</i>";
//document.getElementById("htmlMessage").innerHTML = htmlMsg.innerHTML;



//changing Styling of an element


let colorText = document.getElementById("colorText");
colorText.style.color = "blue";


//event listener
//click me 
let btn1 = document.getElementById("btn1");
btn1.addEventListener("click", function () {
    title.innerText = "You clicked me!";
});

//hover me
let btn2 = document.getElementById("btn2");
btn2.addEventListener("mouseover", function () {
    btn2.style.backgroundColor = "yellow";
});


