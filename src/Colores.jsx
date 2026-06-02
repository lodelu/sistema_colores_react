import { useState , useEffect, useContext} from "react"
import { Navigate } from "react-router-dom"
import Formulario from "./Formulario"
import Color from "./Color"
import Contexto from "./Contexto"


function Colores(){

    let {token,setToken} = useContext(Contexto)

    let [colores,setColores] = useState([])

    useEffect(() => {
        fetch("https://api-colores-clase-kappa.vercel.app/colores", {
                headers : {
                    "Authorization" : "Bearer " + token
                }
            })
            .then(respuesta => respuesta.json())
            .then( colores => setColores(colores)) 
    },[]) // solo se ejecutará al cargar el componente, osea una vez

    //ESTO ES UNA RECETA;  cada vez que necesitemos añadir algo a nuestro estado lo que vamos a hacer es recibir la cosa nueva (color) que vamos a hacer y le diremos SetColores (cambiar el estado) y creamos un nuevo array con todo lo que teniamos y añadir el nuevo
    function crearColor(color){
        setColores([...colores,color])
    }


    //esto es una receta, siempre vamos a eliminar asi con react
    function borrarColor(id){
        setColores(colores.filter( color => color._id != id) ) //si el callback retorna true se queda, si retorna false se filtra
    }

    function editarColor(id,r,g,b){
        setColores(colores.map( color => {
            if(color._id == id){
                //si hay un cambio en alguno de ellos modificalo, de lo contrario dejalo
                color.r = r != null ? r : color.r
                color.g = g != null ? g : color.g
                color.b = b != null ? b : color.b
            }
            return color //independientemente de lo que pase yo quiero retornar el color
        }))
    }

    return  <>
                {
                    ! token ? <Navigate to="/login/"/> : 
                    <>           
                    <Formulario crearColor={crearColor}/>
                    <ul>
                        {
                            colores.map(({_id,r,g,b}) =>  
                            <Color key={_id} id={_id} r={r} g={g} b={b} borrarColor={borrarColor} editarColor={editarColor} />)
                        }
                    </ul>
                    <button className="logout" onClick={() => {
                        setToken(null)
                        setColores([]) //clean up
                    }}>cerrar sesión</button>
                    </>
                }
            </>
    
 
}

export default Colores