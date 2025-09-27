// Inject CSS dynamically
const style = document.createElement('style');
style.textContent = `
:root{--bg:#fffafc;--panel:#fff3f6;--text:#2b2b2b;--accent:#ffb6c1;--accent-2:#ffd6e8;--card-radius:14px;}
[data-theme="dark"]{--bg:#1e1e2f;--panel:#2c2c3c;--text:#f0f0f0;--accent:#ff7f50;--accent-2:#ff9f7f;}
body{margin:0;font-family:'Poppins',sans-serif;background:var(--bg);color:var(--text);}
button{padding:8px 10px;border-radius:10px;border:none;background:linear-gradient(90deg,var(--accent),var(--accent-2));color:white;cursor:pointer;}
.ghost{background:transparent;border:1px dashed rgba(0,0,0,0.06);color:var(--text);}
.panel{background:var(--panel);padding:12px;border-radius:var(--card-radius);margin:12px;}
.list{display:flex;flex-direction:column;gap:8px;max-height:300px;overflow:auto;}
.item{padding:8px;border-radius:10px;background:#fff3f6;display:flex;flex-direction:column;gap:6px;}
`;
document.head.appendChild(style);

// Inject HTML dynamically
document.getElementById('container').innerHTML = `
<div style="display:flex; min-height:100vh;">
  <div style="width:200px; background:var(--panel); padding:12px;">
    <h2>Menu</h2>
    <button onclick="showHome()">Home</button>
    <button onclick="showCompletedTasks()">Completed Tasks</button>
  </div>
  <div style="flex:1; padding:12px;">
    <h1>StudPal</h1>
    <div class="panel">
      <h3>Notes</h3>
      <input id="noteTitle" type="text" placeholder="Title"/>
      <textarea id="noteText" placeholder="Take a note..."></textarea>
      <div class="btn-group">
        <button id="addNoteBtn">Add</button>
        <button id="clearNotes" class="ghost">Clear All</button>
      </div>
      <div class="list" id="notesList"></div>
    </div>
    <div class="panel">
      <h3>Tasks</h3>
      <input id="taskName" type="text" placeholder="Task"/>
      <input id="taskSubject" type="text" placeholder="Subject"/>
      <input id="taskDeadline" type="date"/>
      <select id="taskCategory"><option>Category</option><option>Major</option><option>Core</option></select>
      <select id="taskLabel"><option>Label</option><option>Academics</option><option>Personal</option></select>
      <div class="btn-group">
        <button id="addTaskBtn">Add Task</button>
        <button id="clearTasks" class="ghost">Clear All</button>
      </div>
      <div class="list" id="tasksList"></div>
    </div>
  </div>
</div>
`;

// ---------- JS Logic (Notes & Tasks) ----------
let notes = JSON.parse(localStorage.getItem('stm_notes')||'[]');
const notesListEl = document.getElementById('notesList');
const noteTitle = document.getElementById('noteTitle');
const noteText = document.getElementById('noteText');

function saveNotes(){ localStorage.setItem('stm_notes', JSON.stringify(notes)); }
function renderNotes(){
  notesListEl.innerHTML='';
  notes.forEach((n,i)=>{
    const div = document.createElement('div'); div.className='item';
    div.innerHTML = `<input type="text" value="${n.title}"/><textarea>${n.text}</textarea>
      <button class="ghost" onclick="deleteNote(${i})">Delete</button>`;
    notesListEl.appendChild(div);
    div.querySelector('input').addEventListener('input',e=>{notes[i].title=e.target.value; saveNotes();});
    div.querySelector('textarea').addEventListener('input',e=>{notes[i].text=e.target.value; saveNotes();});
  });
}
function deleteNote(i){ notes.splice(i,1); saveNotes(); renderNotes(); }
document.getElementById('addNoteBtn').addEventListener('click',()=>{
  if(!noteTitle.value&&!noteText.value)return;
  notes.unshift({title:noteTitle.value,text:noteText.value});
  noteTitle.value=''; noteText.value='';
  saveNotes(); renderNotes();
});
document.getElementById('clearNotes').addEventListener('click',()=>{
  if(confirm('Clear all notes?')){ notes=[]; saveNotes(); renderNotes(); }
});
renderNotes();

// Tasks
let tasks = JSON.parse(localStorage.getItem('stm_tasks')||'[]');
const tasksListEl = document.getElementById('tasksList');
const taskName = document.getElementById('taskName');
const taskSubject = document.getElementById('taskSubject');
const taskDeadline = document.getElementById('taskDeadline');
const taskCategory = document.getElementById('taskCategory');
const taskLabel = document.getElementById('taskLabel');

function saveTasks(){ localStorage.setItem('stm_tasks', JSON.stringify(tasks)); }
function renderTasks(){
  tasksListEl.innerHTML='';
  tasks.forEach((t,i)=>{
    const div = document.createElement('div'); div.className='item';
    div.innerHTML = `<input type="text" value="${t.name}"/>
      <input type="text" value="${t.subject}"/>
      <input type="date" value="${t.deadline}"/>
      <select><option>Category</option><option ${t.category==='Major'?'selected':''}>Major</option><option ${t.category==='Core'?'selected':''}>Core</option></select>
      <select><option>Label</option><option ${t.label==='Academics'?'selected':''}>Academics</option><option ${t.label==='Personal'?'selected':''}>Personal</option></select>
      <button class="ghost" onclick="deleteTask(${i})">Delete</button>`;
    tasksListEl.appendChild(div);
  });
}
function deleteTask(i){ tasks.splice(i,1); saveTasks(); renderTasks(); }
document.getElementById('addTaskBtn').addEventListener('click',()=>{
  if(!taskName.value)return;
  tasks.unshift({name:taskName.value,subject:taskSubject.value,deadline:taskDeadline.value,category:taskCategory.value,label:taskLabel.value});
  taskName.value=''; taskSubject.value=''; taskDeadline.value=''; taskCategory.value=''; taskLabel.value='';
  saveTasks(); renderTasks();
});
document.getElementById('clearTasks').addEventListener('click',()=>{
  if(confirm('Clear all tasks?')){ tasks=[]; saveTasks(); renderTasks(); }
});
renderTasks();

// Functions for sidebar buttons
function showHome(){ renderTasks(); }
function showCompletedTasks(){ renderTasks(); } // Can add completed filtering later
