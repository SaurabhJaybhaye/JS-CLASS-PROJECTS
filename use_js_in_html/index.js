// let pTag = document.getElementById("p");
// let classes = document.getElementsByClassName("my-class");
// let tags = document.getElementsByTagName("p");
// let queryID = document.querySelector("#para");
// let queryClass = document.querySelector(".my-class");
// let queryTag = document.querySelector("p");

// console.log("id", pTag);
// console.log("classes", classes);
// console.log("ID", queryID);
// console.log("class", queryClass);
// console.log("Tag", queryTag);
const newDiv = document.createElement("div");

function changeText() {
  let heading = document.getElementById("heading");
  heading.innerText = "Welcome to Techno-amaze";
  newDiv.innerText = "This is a new div!";
  document.body.appendChild(newDiv);
}

function removeText() {
  let heading = document.getElementById("heading");
  heading.innerText = "";
}

// document.innerText = newDiv;
