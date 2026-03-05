function addBook(){

let input = document.getElementById("bookInput");
let bookName = input.value;

let li = document.createElement("li");

let span = document.createElement("span");
span.textContent = bookName;

let button = document.createElement("button");
button.textContent = "Delete";

button.onclick = function(){
li.remove();
};

li.appendChild(span);
li.appendChild(button);

document.getElementById("bookList").appendChild(li);

input.value = "";

}