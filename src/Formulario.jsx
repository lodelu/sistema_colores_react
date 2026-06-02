import { useState,useContext } from "react"
import Contexto from "./Contexto";

function Formulario({crearColor}){

    let {token} = useContext(Contexto)

    let [textoInput,setTextoInput] = useState("")
    let [error,setError] = useState(false);

    return <form onSubmit={evento => {
                    evento.preventDefault()
                    setError(false)
                    if(/^(\d{1,3},){2}\d{1,3}$/.test(textoInput)){
                        let valores = textoInput.split(",").map(n => Number(n));
                        let i = 0;
                        let valido = true;
                    
                        while(valido && i < valores.length){ 
                            valido = valores[i] <= 255;
                            i++;
                        }
                        
                        if(valido){
                            let [r,g,b] = valores;
                            return fetch("https://api-colores-clase-kappa.vercel.app/nuevo", {
                                        method : "POST",
                                        body : JSON.stringify({r,g,b}),
                                        headers : {
                                            "Content-type" : "application/json",
                                            "Authorization" : "Bearer " + token
                                        }
                                    })
                                    .then(respuesta => {
                                        if(respuesta.status != 201){
                                            throw "error para el usuario"
                                        }
                                        return respuesta.json()
                                    })
                                    .then( ({_id}) => {
                                        let objColor = {
                                            r,g,b, _id
                                        };
                                        crearColor(objColor)
                                        return setTextoInput("")
                                    })
                                    .catch(error => console.log(error))
                        }
                    }

                    setError(true)
                }} >

                <input type="text" placeholder="rrr,ggg,bbb" value={textoInput} onChange={evento => setTextoInput(evento.target.value)} />
                { //aquí le decimos que por defecto el error no debe verse
                    error ?
                    <p className="error">Debe escribir 3 números enrte 0 y 255 separados con comas.</p>
                    : null
                }
                <input type="submit" value="crear color" />
            </form>
}

export default Formulario