import { useState, useContext } from "react"
import Contexto from "./Contexto";

function ModalEditar({id,r,g,b,editarColor,setEditar}){

    let {token} = useContext(Contexto)

    let [valor,setValor] = useState(0);
    let color = (evento) => {
        setValor(evento.target.value);
    }

    let [rEditar, setREditar] = useState(r)
    let [gEditar, setGEditar] = useState(g)
    let [bEditar, setBEditar] = useState(b)

    let colorFondo = `rgb(${rEditar}, ${gEditar}, ${bEditar})`;

    return  <div className="modal-editar" >
                <div>
                    <section className="color" style={{ backgroundColor : colorFondo}}></section>
                    <input type="range" min="0" max="255" defaultValue={rEditar} onChange={(e) => setREditar(e.target.value)}/>
                    <input type="range" min="0" max="255" defaultValue={gEditar} onChange={(e) => setGEditar(e.target.value)} />
                    <input type="range" min="0" max="255" defaultValue={bEditar} onChange={(e) => setBEditar(e.target.value)}/>

                    <button onClick={ () => setEditar(false) }>cancelar</button>
                    <button onClick={ () => {
                        fetch ("https://api-colores-clase-kappa.vercel.app/actualizar/" + id, {
                                        method : "PUT",
                                        body : JSON.stringify({
                                            r : rEditar,
                                            g : gEditar,
                                            b : bEditar,
                                        }),
                                        headers : {
                                            "Content-type" : "application/json",
                                            "Authorization" : "Bearer " + token
                                        }
                                    })
                                    .then(respuesta => {
                                        if(respuesta.status != 204){
                                            throw "error para el usuario"
                                        }
                                        editarColor(
                                            id,
                                            rEditar != r ? rEditar : null,
                                            gEditar != g ? gEditar : null,
                                            bEditar != b ? bEditar : null
                                        )
                                        setEditar(false)
                                    })
                                    .then( ({_id}) => {
                                        let objColor = {
                                            r,g,b, _id
                                        };
                                        crearColor(objColor)
                                        return setTextoInput("")
                                    })
                                    .catch(error => console.log(error))
                        
                    }}>guardar</button>
                </div>
            </div>
}

export default ModalEditar