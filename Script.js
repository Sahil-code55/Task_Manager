const form = document.querySelector("form");
const inp1 = document.querySelector("input");
const inp2 = document.querySelector("#priority");
const inp3 = document.querySelector("#date");
let tasksbox = document.querySelector(".task")
let clearbtn = document.querySelector("#clearallbutton")
let count = document.querySelector("#count")
let submit =  document.querySelector("#submitbtn")
let NavAllBtn = document.querySelector("#nav-all")
let NavAllIncomplete = document.querySelector("#nav-incomplete")
let NavAllComplete = document.querySelector("#nav-complete")

let checkbox = document.querySelector("#checkbox")





let taskListArray =[]
let editIndex = null;

let ui = ()=>{
    tasksbox.innerHTML = ""
    taskListArray.forEach((elem ,index)=>{
tasksbox.innerHTML +=`<div class="taskcard">
           <div class="taskleft">
            <input type="checkbox"  id="checkbox">
            <div class="taskleft-lefttext">
                <h3>${elem.task}</h3>
                <div class="lefttext-bottom">
                    <span><i class="ri-calendar-todo-line"></i>${elem.dateTime} </span>
                    <button class=" ${elem.level}" >${elem.level}</button>
                </div>
            </div>
           </div> 
           <div class="taskright">
            <button onclick="editTask('${elem.task}')" id="editbtn"><i class="ri-pencil-ai-line"></i></button>
            <button onclick="deleteTask('${index}')" id="deletebtn"><i class="ri-delete-bin-line"></i></button>
           </div>  
        </div>`
      
    })


}

form.addEventListener("submit",function(e){
 e.preventDefault()

let task = e.target[0].value;
let level = e.target[1].value;
let dateTime = e.target[2].value;

if(task.trim() ===""|| level ==="" || dateTime === ""){
    alert("Fill Your Task First");
return;
}

// edit button
let obj ={
    task,
    level,
    dateTime
} 
if(editIndex !==null){
      taskListArray[editIndex] =obj; 
      editIndex = null; 
}else{
taskListArray.push(obj);
}

ui()

form.reset()
});

// edit task button
const editTask =(taskvalue)=>{
let material = taskListArray.find((elem)=>{ return elem.task === taskvalue});
editIndex = taskListArray.findIndex((elem)=>{ return elem.task === taskvalue}); 
    form[0].value = material.task;
    form[1].value = material.level;
    form[2].value = material.dateTime;
  submit.textContent = "Save Changes"  
}

// delete button
const deleteTask =(index)=>{
 taskListArray.splice(index,1);
ui();
}
// clear button
clearbtn.addEventListener("click",()=>{
    taskListArray = [];
    ui();
})











NavAllBtn.addEventListener("click",function(){
    NavAllBtn.classList.toggle("active")
});

NavAllComplete.addEventListener("click",function(){
    NavAllComplete.classList.toggle("active")
});

NavAllIncomplete.addEventListener("click",function(){
    NavAllIncomplete.classList.toggle("active")
});

checkbox.addEventListener("click",function(e){
console.log(e.target);

})

console.log(taskListArray)