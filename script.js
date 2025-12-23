const create = document.getElementById("create")
const taskname = document.getElementById("taskname")
const tasklist = document.querySelector(".tasks")

const task_html = `
<input type="checkbox">
<p>Lorem ipsum dolor sit amet.</p>
<button>X</button>`

let tasks = localStorage.getItem("saved") ? JSON.parse(localStorage.getItem("saved")) : {}

function createtask(task, dft) {
    const newTask = document.createElement("div")
    newTask.classList.add("task")
    newTask.innerHTML = task_html

    const par = newTask.querySelector("p")
    const check = newTask.querySelector("input")
    const close = newTask.querySelector("button")

    par.textContent = task
    check.checked = dft ? dft : false

    check.addEventListener("change", () => {
        tasks[task] = check.checked
        localStorage.setItem("saved", JSON.stringify(tasks))
        console.log(tasks)
    })
    close.addEventListener("click", () => {
        delete tasks[task]
        localStorage.setItem("saved", JSON.stringify(tasks))
        newTask.remove()
    })

    tasklist.appendChild(newTask)
    tasks[task] = false
    localStorage.setItem("saved", JSON.stringify(tasks))
}

create.addEventListener("click", () => {
    const task = taskname.value
    if (tasks[task]) {
        alert("Task already exists.")
    } else {
        createtask(task)
    }
})

for (const [key, value] of Object.entries(tasks)) {
    createtask(key, value)
}