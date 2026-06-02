import { useState,useContext } from "react"
import { useNavigate, Navigate } from "react-router-dom"
import Contexto from "./Contexto"

function Login(){

    let {token,setToken} = useContext(Contexto)
    let [error,setError] = useState(false)

    let [usuario,setUsuario] = useState("")
    let [password,setPassword] = useState("")

    return  token ? <Navigate to="/"/> :
                    <section className="login">
                        <form onSubmit={ evento => {
                            evento.preventDefault()

                            fetch("https://api-colores-clase-kappa.vercel.app/login",{
                                method : "POST",
                                body : JSON.stringify({usuario,password}),
                                headers : {
                                    "Content-type" : "application/json"
                                }
                            })
                            .then(respuesta => {
                                if(respuesta.status != 200){
                                    throw respuesta.status
                                }
                                return respuesta.json()
                            })
                            .then( ({token}) => {
                                setToken(token)
                            })
                            .catch (status => {
                                setError(true)
                            })
                        }}>
                            <input type="text" value={usuario} onChange={evento => setUsuario(evento.target.value)} placeholder="nombre de usuario"/>
                            <input type="password" value={password} onChange={evento => setPassword(evento.target.value)} placeholder="contraseña"/>
                            {
                                error ? <p className="error">usuario y/o contraseña incorrecta</p> : null
                            }
                            <input type="submit" value="log in"/>
                        </form>
                    </section>
            
}

export default Login