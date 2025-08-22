import React, {useState} from 'react'

function TodoPractica() {
    const [listas, setListas]= useState([]);
    const [texto, setTexto]= useState();

    const añadirTexto =(texto)=>{
        const nuevoTexto= [...listas];
        nuevoTexto.push ({id: Date.now(), texto})//Se agrega el push para agregar todos los datos que se quieren ver del arreglo
        setListas(nuevoTexto);
    };
    const eliminarTexto = (id)=>{
      const añadirTexto = listas.filter((lista)=> lista.id !== id)
      setListas(añadirTexto);
    };
    const renderTexto =()=>{
        return listas.map((lista) =>(
            <li key={lista.id}>
            {lista.texto} (ID: {lista.id})
            <button onClick={()=> eliminarTexto(lista.id) }>x</button>
            </li>
        ));
    };
    const botonEliminarTODO = (id)=>{
        setListas(listas.filter((lista)=> lista.id !==id));
    };
const limpiarTodo = ()=> {
    setListas([]);
};
const nullTareas = ()=>{
    if (listas.length ===0) {
       return <p><b>No hay Tareas por hacer</b></p>
    }
    return listas.map((lista)=>(
        <li key={lista.id}>
            {lista.texto} (ID: {lista.id})
            <button onClick={()=> botonEliminarTODO(lista.id)}>X</button>
        </li>
    ))
}

  return (
    <div>
      <h1><b>Lista de las tareas</b></h1>
      <input type="text" 
      placeholder='Digite aqui su tarea'
      value={texto}
      onChange={(e) => setTexto(e.target.value)}/>
      <button onClick={() => texto.trim() !=="" ? (añadirTexto(texto), setTexto("")):null }>Añadir Tarea</button>
      <ul>{nullTareas()}</ul>
      <button onClick={limpiarTodo}>❌</button>
    
      
    </div>
  )
}

export default TodoPractica
