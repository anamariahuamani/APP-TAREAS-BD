//base de datos simulada 
//esta variable simula una respuesta de tipo json desde el servidor
let tasks = [];

//funcion para renderizar(accion de crear elementos en mi navegador) tareas existententes  en mi respuesta de api 
const renderTasks = () =>{
    const containerTasks = document.querySelector('#tasks');
    containerTasks.innerHTML = "";
    tasks.forEach((el) => {
        const div = document.createElement('div'); 
        div.className = 'task' + (el.done?" done":"");
        div.innerHTML = `
        <span>${el.Text}</span>
        <div>
            <button onclick="toggleDone(${el.id})">${el.done ? '❌' : '✅'}</button>
            <button onclick="editTask(${el.id})">✏️</button>
            <button onclick="deleteTask(${el.id})">🗑️</button>
        </div>
        `;
        containerTasks.appendChild(div);
    });
}

// creando funcion para agregar una tarea
const addTask = (text) => {
    const input = document.querySelector('#taskInput');
    // validacion para evitar espacio en blanco
    const cleanText = input.value.trim();
    // validacion para agregar tarea vacia
    if (!cleanText) {
        alert('Por favor ingresa una tarea válida');
        return;
    }
    // crear nuestro objeto
    const newTask = {
        id: Date.now(), //simular ID de base de datos
        Text: cleanText,
        done: false,
        title: cleanText,
    };
    //agregar la nueva tarea a la lista de tareas
    //tasks.push(newTask); // usando metodos 
    tasks = [...tasks, newTask]; // con es6 destructuring
    //limpiar input
    input.value = '';
    //renderizar las tareas
    renderTasks();
   
}
//marca tareas como completado
const toggleDone=(id)=>{
    tasks=tasks.map(el=>
        el.id === id?{...el,done:!el.done}:el
    )
    renderTasks()
}