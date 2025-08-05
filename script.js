const addBtn=document.getElementById("add-btn")
const inputBox=document.getElementById("input-box")
const taskListContainer=document.getElementById("task-list-container")
let events;
function addTask(){
    let inputBoxValue=inputBox.value.trim();
    let existingTodo=JSON.parse(localStorage.getItem("todo"))||[];
    let todoArray=[existingTodo,inputBoxValue]
    localStorage.setItem("todo",JSON.stringify(todoArray))
    if(addBtn.innerHTML==="Edit"){
        events.target.previousElementSibling.innerHTML=inputBoxValue;
        inputBox.value="";
        addBtn.innerHTML="Add";


    }
    else{
        let inputBoxValue=inputBox.value.trim()
        if(inputBoxValue.length>0){
            let taskContainer=document.createElement("p");
            taskContainer.className="task-container"
    // console.log(inputBox.value);
            let taskList=document.createElement("li");
            taskContainer.innerHTML=inputBoxValue;
            let editBtn=document.createElement("button");
            editBtn.innerHTML="Edit";
            editBtn.className="edit-btn"
            let deleteBtn=document.createElement("button")
            deleteBtn.innerHTML="Delete"
            deleteBtn.className="delete-btn"
            taskListContainer.append(taskList);
            taskList.append(taskContainer,editBtn,deleteBtn);
            inputBox.value="";
            alert("Task added Successfully");
        }
        else{
            alert("Add any task");
        }
    }
}
function updateTask(e){
    if(e.target.innerHTML==="Delete"){
        e.target.parentElement.remove();
        alert("Task deleted successfully");
    }
    else if(e.target.innerHTML==="Edit"){
        inputBox.value=e.target.previousElementSibling.innerHTML;
        addBtn.innerHTML="Edit";
        events=e;
        
    }
    

}
addBtn.addEventListener("click",addTask);
taskListContainer.addEventListener("click",updateTask)