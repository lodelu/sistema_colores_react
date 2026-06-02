// esta podría ser llamada app.jsx
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { useState } from 'react'
import Login from './Login'
import Colores from './Colores'
import Contexto from './Contexto'

const nuestroRouter = createBrowserRouter([
     {
        path : "/login",
        element : <Login />,
    },
    {
        path : "/",
        element : <Colores />,
    }

])

function Principal(){
        let [token, setToken] = useState(null)


    return  <Contexto.Provider value={{token, setToken}}>
                <RouterProvider router={nuestroRouter}></RouterProvider>
            </Contexto.Provider>
            
}

export default Principal