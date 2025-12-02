// Declaración del array principal
let listaDeTareas = [];

let otraTarea = confirm("¿Quieres añadir tareas?");

while (otraTarea) {
    let nuevaTarea = prompt("Añada nueva tarea");

    if (nuevaTarea === ""){
        alert("la tarea no puede estar vacia");
    } else {
        listaDeTareas.push(nuevaTarea)
        otraTarea = confirm("¿Quieres añadir tareas?");
    }
}

//Se muestran los datos usando forEach
console.log("---Lista de tareas por hacer---");

listaDeTareas.forEach((tarea, index) => {
    console.log((index + 1) + ". " + tarea);
});

//Extra
//Se muestran en una tabla las tareas
console.log("---Lista de tareas por hacer---");
console.table(listaDeTareas);

