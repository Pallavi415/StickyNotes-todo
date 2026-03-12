const container = document.getElementById("notes");
const addBtn = document.getElementById("addNote");

function getNotes(){
return JSON.parse(localStorage.getItem("notes") || "[]");
}

function saveNotes(notes){
localStorage.setItem("notes", JSON.stringify(notes));
}

function render(){

container.innerHTML="";

const notes = getNotes();

notes.forEach((note,index)=>{

const el = document.createElement("div");
el.className="note";

const textarea = document.createElement("textarea");
textarea.value = note.text;

const del = document.createElement("span");
del.className="delete";
del.textContent="❌";

const time = document.createElement("div");
time.className="time";
time.textContent=note.date;

textarea.oninput = () => {

notes[index].text = textarea.value;
notes[index].date = new Date().toLocaleString();

saveNotes(notes);
render();

};

del.onclick = () => {

notes.splice(index,1);
saveNotes(notes);
render();

};

el.appendChild(del);
el.appendChild(textarea);
el.appendChild(time);

container.appendChild(el);

});

}

addBtn.onclick = () => {

const notes = getNotes();

notes.push({
text:"",
date:new Date().toLocaleString()
});

saveNotes(notes);

render();

};

render();