const API_URL = "http://localhost:5000/api";

const token = localStorage.getItem("token");


if (!token) {

    window.location.href =
        "login.html";
}


// GET TASKS
async function getTasks() {

    const response = await fetch(
        `${API_URL}/tasks`,
        {

            headers: {
                Authorization:
                    `Bearer ${token}`
            }
        }
    );

    const tasks = await response.json();

    const taskList =
        document.getElementById("taskList");

    taskList.innerHTML = "";


    tasks.forEach(task => {

        const li = document.createElement("li");

        li.innerText = task.title;

        taskList.appendChild(li);
    });
}


// ADD TASK
async function addTask() {

    const title =
        document.getElementById("taskInput").value;


    await fetch(
        `${API_URL}/tasks`,
        {

            method: "POST",

            headers: {

                "Content-Type":
                    "application/json",

                Authorization:
                    `Bearer ${token}`
            },

            body: JSON.stringify({
                title
            })
        }
    );

    document.getElementById(
        "taskInput"
    ).value = "";

    getTasks();
}


// LOGOUT
function logout() {

    localStorage.removeItem("token");

    window.location.href =
        "login.html";
}


getTasks();