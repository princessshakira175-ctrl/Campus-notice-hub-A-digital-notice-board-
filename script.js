let isStaff = false;
let editIndex = -1;
let notices = JSON.parse(localStorage.getItem("notices")) || [
{title:"Exam Timetable Out",cat:"Exam",dept:"Software Development",msg:"Final exam timetable is now available.",views:12,date:"29 Nov 2026",expiry:"2026-12-10T14:00"},
{title:"Lecture Cancelled",cat:"Lecture",dept:"All Departments",msg:"Monday Web Development lecture cancelled.",views:8,date:"28 Nov 2026",expiry:"2026-12-01T10:00"},
{title:"Fees Deadline",cat:"Fees",dept:"All Departments",msg:"Pay 50% fees before 5th Dec to sit exams.",views:25,date:"27 Nov 2026",expiry:"2026-12-05T17:00"}
];

function formatTime(exp){
  if(!exp) return "No expiry";
  let d = new Date(exp);
  let hours = d.getHours();
  let mins = d.getMinutes().toString().padStart(2,'0');
  let ampm = hours >= 12 ? "PM" : "AM";
  let h12 = hours % 12 || 12;
  let datePart = d.toDateString().slice(4);
  return datePart + " " + h12 + ":" + mins + " " + ampm;
}

function isExpired(exp){
  if(!exp) return false;
  return new Date(exp) < new Date();
}

function display(list){
  let box = document.getElementById("list");
  box.innerHTML = "";
  list.forEach((n, index)=>{
    let expBadge = isExpired(n.expiry) ? `<span class="expired">EXPIRED</span>` : `<small>Expires: ${formatTime(n.expiry)}</small>`;
    box.innerHTML += `<div class="card">
    <span class="cat">${n.cat}</span> ${expBadge} <small>👁️ ${n.views||0}</small>
    <h3>${n.title}</h3><small>${n.dept} | Posted: ${n.date || ""}</small><p>${n.msg}</p>
    ${isStaff ? `<button class="edit" onclick="editNotice(${index})">✏️ Edit</button><button class="del" onclick="deleteNotice(${index})">Delete</button>` : ""}
    </div>`;
  });
}

function showAll(){ display(notices); }
function filterCat(c){ display(notices.filter(n=>n.cat===c)); }
function searchNotice(){
  let word = document.getElementById("searchBox").value.toLowerCase();
  display(notices.filter(n=> (n.title+n.msg).toLowerCase().includes(word)));
}
function staffLogin(){
  let pin = prompt("Enter Staff PIN (1234):");
  if(pin==="1234"){
    isStaff = true;
    document.getElementById("postBox").style.display="block";
    document.getElementById("loginStatus").innerText="👤 Staff Mode";
    document.getElementById("logoutBtn").style.display="inline";
    display(notices);
  } else alert("Wrong PIN!");
}
function logout(){
  isStaff=false;
  document.getElementById("postBox").style.display="none";
  document.getElementById("loginStatus").innerText="👤 Student Mode";
  document.getElementById("logoutBtn").style.display="none";
  display(notices);
}
function editNotice(i){
  let n = notices[i];
  editIndex = i;
  document.getElementById("title").value = n.title;
  document.getElementById("cat").value = n.cat;
  document.getElementById("dept").value = n.dept;
  document.getElementById("expiry").value = n.expiry || "";
  document.getElementById("msg").value = n.msg;
  document.getElementById("formTitle").innerText = "✏️ Editing: " + n.title;
  document.getElementById("publishBtn").innerText = "Save Changes";
  document.getElementById("cancelBtn").style.display = "block";
  window.scrollTo(0, document.body.scrollHeight);
  alert("Now fix your mistake in the form below and tap Save Changes");
}
function cancelEdit(){
  editIndex = -1;
  document.getElementById("title").value="";
  document.getElementById("msg").value="";
  document.getElementById("formTitle").innerText="+ Post New Notice (Staff Only)";
  document.getElementById("publishBtn").innerText="Publish Notice";
  document.getElementById("cancelBtn").style.display="none";
}
function addNotice(){
  let t=document.getElementById("title").value;
  let c=document.getElementById("cat").value;
  let d=document.getElementById("dept").value;
  let e=document.getElementById("expiry").value;
  let m=document.getElementById("msg").value;
  if(!t||!m){ alert("Fill Title and Message"); return; }
  if(editIndex >= 0){
    notices[editIndex].title = t;
    notices[editIndex].cat = c;
    notices[editIndex].dept = d;
    notices[editIndex].expiry = e;
    notices[editIndex].msg = m;
    alert("Notice Updated!");
    cancelEdit();
  } else {
    let today = new Date().toDateString().slice(4);
    notices.unshift({title:t,cat:c,dept:d,msg:m,views:0,date:today,expiry:e});
    alert("Notice Posted Offline!");
  }
  localStorage.setItem("notices", JSON.stringify(notices));
  display(notices);
}
function deleteNotice(i){
  if(confirm("Delete this notice?")){
    notices.splice(i,1);
    localStorage.setItem("notices", JSON.stringify(notices));
    display(notices);
  }
}
display(notices);