import { useContext } from "react"
import Contexto from "./Contexto"

function ModalBorrar({id,borrarColor,setBorrar}){

    let {token} = useContext(Contexto)

    return <div className="modal-borrar">
                <div>
                    <button onClick={ () => setBorrar(false) }>cancelar</button>
                    <button onClick={ () => {
                        fetch("https://api-colores-clase-kappa.vercel.app/borrar/" + id, {
                                        method : "DELETE",
                                        headers : {
                                            "Authorization" : "Bearer " + token
                                        }
                                    })
                                    .then(respuesta => {
                                        if(respuesta.status != 204){
                                            throw "error para el usuario"
                                        }
                                        borrarColor(id)
                                    })
                                    .catch(error => console.log(error))
                    } }>borrar</button>
                </div>
            </div>
}

export default ModalBorrar