const form = document.querySelector("form");
let taskBar = document.querySelector(".task");
let formBtn = document.querySelector("#submitbtn");
const checkbox = document.querySelector("#checkTrigger");



const TasksArray =[]
let updateIndex = null

let ui =()=>{
  taskBar.innerHTML = ""
  TasksArray.forEach((elem,index)=>{
    taskBar.innerHTML +=`<div class="taskcard">
           <div class="taskleft">
            <input  type="checkbox" id ="checkboxTrigger"
             ${elem.completed ? "checked" : ""}
              onchange="completeTask(${index})">
            <div class="taskleft-lefttext">
                
                <h3 style ="text-decoration : ${elem.completed ?"line-through" : "none"};
                 text-decoration-thickness: 3px;
                 text-decoration-color: #9d0000;
                ">${elem.taskData}</h3>
                <div class="lefttext-bottom">
                    <span><i class="ri-calendar-todo-line"></i>${elem.taskDate} </span>
                    <button class=" ${elem.taskLevel}" >${elem.taskLevel}</button>
                </div>
            </div>
           </div> 
           <div class="taskright">
            <button onclick="editTask('${elem.taskData}')" id="editbtn"><i class="ri-pencil-ai-line"></i></button>
            <button onclick="deleteTask('${index}')" id="deletebtn"><i class="ri-delete-bin-line"></i></button>
           </div>  
        </div>`

  })
}

form.addEventListener("submit",function(e){
         e.preventDefault();
        //  form value
         let taskData = e.target[0].value;
         let taskLevel = e.target[1].value;
         let taskDate = e.target[2].value;

        //  validations for form
        if(taskData.trim() ==="" || taskDate ==="" || taskLevel ===""){
            alert("Fill the Form First");
            return;
        }


        // put form data in obj to push it in main array
         let obj = {
            taskData,
            taskDate,
            taskLevel,
            completed: false
         }
        // inset form data in main array
        if(updateIndex !== null){
            TasksArray[updateIndex] = obj;
            updateIndex = null
            formBtn.innerHTML = `Add Task <i class="plus-icon ri-add-large-line"></i>`

        }else{
       TasksArray.push(obj)
        }
       
       ui();
       form.reset();
              console.log(TasksArray);
})

// edit button feature
 const editTask = (task)=>{
  let Task =  TasksArray.find((elem)=> elem.taskData === task);
 updateIndex = TasksArray.findIndex((elem)=> elem.taskData === task);
  form[0].value = Task.taskData;
  form[1].value = Task.taskLevel;
  form[2].value = Task.taskDate;
  formBtn.textContent ="Save Changes"
}

const deleteTask = (index)=>{
    TasksArray.splice(index ,1);
    ui();
}

const completeTask = (index)=>{
TasksArray[index].completed  = !TasksArray[index].completed;
ui()

}    