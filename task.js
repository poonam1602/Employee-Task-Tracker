let taskNumber = localStorage.getItem("taskNumber");

if(taskNumber == null){
    taskNumber = 1;
}

document.getElementById("taskId").value = "T00" + taskNumber;
function saveTask(){
    if(document.getElementById("taskTable")){

displayTasks();

}

function displayTasks(){

    let tasks=JSON.parse(localStorage.getItem("tasks")) || [];
    let today = new Date();

let due = new Date(task.dueDate);

let dueMessage = "";

if(due < today){

    dueMessage = "❌ Overdue";

}

    let table="";

    tasks.forEach((task,index)=>{

        table += `
        <tr>

            <td>${task.id}</td>
            <td>${task.employee}</td>
            <td>${task.title}</td>
            <td>
    <span class="priority ${task.priority.toLowerCase()}">
        ${task.priority}
    </span>
</td>

<td>
    <span class="status ${task.status.toLowerCase().replace(" ","-")}">
        ${task.status}
    </span>
</td>
           <td>
    ${task.dueDate}<br>
    <small style="color:red">${dueMessage}</small>
</td>

            <td>
                <button onclick="editTask(${index})">
                Edit
                </button>
            </td>

            <td>
               <button onclick="editTask(${index})">
                Delete
                </button>
            </td>

        </tr>
        `;

    });

    document.getElementById("taskTable").innerHTML=table;

}

    let task = {
        id: document.getElementById("taskId").value,
        employee: document.getElementById("employeeName").value,
        title: document.getElementById("taskTitle").value,
        priority: document.getElementById("priority").value,
        dueDate: document.getElementById("dueDate").value,
        status: document.getElementById("status").value,
        description: document.getElementById("description").value
    };

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    localStorage.setItem("taskNumber", Number(taskNumber)+1);

    alert("Task Saved Successfully!");

    location.reload();

}
function deleteTask(index){

    if(confirm("Are you sure you want to delete this task?")){

        let tasks = JSON.parse(localStorage.getItem("tasks"));

        tasks.splice(index,1);

        localStorage.setItem("tasks", JSON.stringify(tasks));

        displayTasks();

    }

}

}
function editTask(index){

    localStorage.setItem("editIndex", index);

    window.location.href = "editTask.html";

}
if(window.location.pathname.includes("editTask.html")){

    let tasks = JSON.parse(localStorage.getItem("tasks"));

    let index = localStorage.getItem("editIndex");

    let task = tasks[index];

    document.getElementById("taskId").value = task.id;
    document.getElementById("employeeName").value = task.employee;
    document.getElementById("taskTitle").value = task.title;
    document.getElementById("priority").value = task.priority;
    document.getElementById("dueDate").value = task.dueDate;
    document.getElementById("status").value = task.status;
    document.getElementById("description").value = task.description;
}
function searchTask(){

    let value=document.getElementById("search").value.toLowerCase();

    let rows=document.querySelectorAll("#taskTable tr");

    rows.forEach(row=>{

        let employee=row.cells[1].innerText.toLowerCase();

        if(employee.includes(value))
            row.style.display="";
        else
            row.style.display="none";

    });


}
function updateTask(){

    let tasks = JSON.parse(localStorage.getItem("tasks"));

    let index = localStorage.getItem("editIndex");

    tasks[index] = {

        id: document.getElementById("taskId").value,
        employee: document.getElementById("employeeName").value,
        title: document.getElementById("taskTitle").value,
        priority: document.getElementById("priority").value,
        dueDate: document.getElementById("dueDate").value,
        status: document.getElementById("status").value,
        description: document.getElementById("description").value

    };

    localStorage.setItem("tasks", JSON.stringify(tasks));

    alert("Task Updated Successfully!");

    window.location.href = "viewTask.html";

}
if(window.location.pathname.includes("dashboard.html")){

    dashboardData();

}

function dashboardData(){

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    let total = tasks.length;

    let completed = tasks.filter(task => task.status === "Completed").length;

    let pending = tasks.filter(task => task.status === "Pending").length;

    let progress = tasks.filter(task => task.status === "In Progress").length;

    document.getElementById("totalTasks").innerHTML = total;

    document.getElementById("completedTasks").innerHTML = completed;
    let percentage = 0;

if(total > 0){

    percentage = Math.round((completed / total) * 100);

}

document.getElementById("progressBar").style.width = percentage + "%";

document.getElementById("progressText").innerHTML = percentage + "% Completed";

    document.getElementById("pendingTasks").innerHTML = pending;

    document.getElementById("progressTasks").innerHTML = progress;

}
function logout(){

    if(confirm("Do you want to Logout?")){

        window.location.href="login.html";

    }

}
let date = new Date();

let options = {

    weekday:"long",
    year:"numeric",
    month:"long",
    day:"numeric"

};

if(document.getElementById("todayDate")){

    document.getElementById("todayDate").innerHTML =
        date.toLocaleDateString("en-US", options);

}
