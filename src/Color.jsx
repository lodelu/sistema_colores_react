import { useState } from "react"
import ModalBorrar from "./ModalBorrar"
import ModalEditar from "./ModalEditar"

function Color({id,r,g,b, borrarColor,editarColor}){

    let [borrar,setBorrar] = useState(false)
    let [editar,setEditar] = useState(false) 

    return  <>
                 <li style={{
                        backgroundColor : `rgb(${[r,g,b].join(",")})`
                    }}>
                    <span>{r},{g},{b}</span>
                    <button onClick={() => setEditar(true)}>editar</button>
                    <button onClick={ () => setBorrar(true)}>borrar</button>
                </li>
                {   //si borrar es true, modal borrar, de lo contrario nada; sirve para mostrar u ocultar el modal de confirmación en la pantalla según el valor del estado borrar.
                    borrar ? <ModalBorrar id={id} borrarColor={borrarColor} setBorrar={setBorrar} /> : null
                }
                {
                    editar ? <ModalEditar id={id} r={r} g={g} b={b} editarColor={editarColor} setEditar={setEditar} /> : null
                }
            </>
}

export default Color