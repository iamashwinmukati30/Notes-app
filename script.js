
const createBtn = document.querySelector("#Create-Notes");
const notesContainer = document.querySelector(".notes-container");
let notes = document.querySelectorAll(".input-box")

function show() {
    notesContainer.innerHTML = localStorage.getItem("notes")
}
show();

function updateStorage() {
    localStorage.setItem("notes", notesContainer.innerHTML)
}

createBtn.addEventListener("click", () => {
    let para = document.createElement("p");
    let img = document.createElement("img");
    para.className = "input-box";
    para.setAttribute("contenteditable", "true");
    img.src = "images/delete.png";
    notesContainer.appendChild(para).appendChild(img);
})

notesContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "IMG") {
        e.target.parentElement.remove();
        updateStorage();
        
    }
    else if (e.target.tagName === "P") {
        notes = document.querySelectorAll(".input-box")
        notes.forEach(nt => {
            nt.onkeyup = function () {
                updateStorage();

            }
        });
    }
});
document.addEventListener("keydown",event =>{
    if(event.key==="Enter"){
        document.execCommand('insertLineBreak');
        event.preventDefault();
    }
})

