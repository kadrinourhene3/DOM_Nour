const taskInput = document.querySelector('#taskInput');
const addTaskButton = document.querySelector('#addTaskButton');
const taskList = document.querySelector('#taskList');
const errorMessage = document.querySelector('#errorMessage');
const clearAllButton = document.querySelector('#clearAllButton');


window.addEventListener('DOMContentLoaded', loadTasks);


function addTask(taskTextParam = null) {
    const taskText = taskTextParam || taskInput.value.trim();

    if (!taskText) {
        errorMessage.textContent = "Veuillez entrer une tâche.";
        return;
    }

    errorMessage.textContent = "";

    const li = document.createElement('li');
    li.classList.add('task');

    const span = document.createElement('span');
    span.textContent = taskText;
    li.appendChild(span);

    const doneButton = document.createElement('button');
    doneButton.textContent = "Terminer";
    doneButton.classList.add('done');

    
    const editButton = document.createElement('button');
    editButton.textContent = "Modifier";
    editButton.classList.add('edit');


    const deleteButton = document.createElement('button');
    deleteButton.textContent = "Supprimer";
    deleteButton.classList.add('delete');

    li.append(doneButton, editButton, deleteButton);
    taskList.appendChild(li);
    taskInput.value = "";

   
    doneButton.addEventListener('click', () => {
        span.classList.toggle('completed');
        saveTasks(); 
    });


    editButton.addEventListener('click', () => {
        if (editButton.textContent === "Modifier") {
            const inputEdit = document.createElement('input');
            inputEdit.type = "text";
            inputEdit.value = span.textContent;
            inputEdit.classList.add('edit-mode');

            li.insertBefore(inputEdit, span);
            li.removeChild(span);
            editButton.textContent = "Sauvegarder";
        } else {
            const newText = li.querySelector('input').value.trim();
            if (newText === "") {
                errorMessage.textContent = "Le texte de la tâche ne peut pas être vide.";
                return;
            }

            span.textContent = newText;
            li.insertBefore(span, li.querySelector('input'));
            li.removeChild(li.querySelector('input'));
            editButton.textContent = "Modifier";
            errorMessage.textContent = "";
            saveTasks(); 
        }
    });

    
    deleteButton.addEventListener('click', () => {
        li.remove();
        saveTasks(); 
    });

    
    saveTasks();
}


function saveTasks() {
    const tasks = [];
    document.querySelectorAll('.task').forEach(li => {
        const text = li.querySelector('span').textContent;
        const completed = li.querySelector('span').classList.contains('completed');
        tasks.push({ text, completed });
    });

    localStorage.setItem('tasks', JSON.stringify(tasks));
}


function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem('tasks')) || [];

    savedTasks.forEach(task => {
        addTask(task.text);

     
        const lastTask = taskList.lastElementChild.querySelector('span');
        if (task.completed) {
            lastTask.classList.add('completed');
        }
    });
}


clearAllButton.addEventListener('click', () => {
    taskList.innerHTML = "";
    localStorage.removeItem('tasks'); 
});


addTaskButton.addEventListener('click', () => addTask());

