import { useState } from "react"
import Header from "./components/Header"
import Guitar from "./components/Guitar"
import { db } from "./data/db"


function App() {

  const [data, setData] = useState(db)
  const [carrito, setCarrito] = useState([])


  function addToCarrito(item) {
    const itemExists = carrito.findIndex(guitar => guitar.id === item.id)
    if (itemExists >= 0) {
        const updatedCarrito = [...carrito]
        updatedCarrito[itemExists].quantity ++ 
        setCarrito(updatedCarrito)
    } else {
      item.quantity = 1
      setCarrito([...carrito, item])
    }

  }

    return (
      <>

        <Header 
          carrito={carrito}
        />


        <main class="container-xl mt-5">
          <h2 class="text-center">Nuestra Colección</h2>

          <div class="row mt-5">

            {data.map((guitar) => (
              <Guitar
                key={guitar.id}
                guitar={guitar}
                setCarrito={setCarrito}
                addToCarrito={addToCarrito}
              />
            ))}


          </div>
        </main>


        <footer class="bg-dark mt-5 py-5">
          <div class="container-xl">
            <p class="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
          </div>
        </footer>

      </>
    )
  }

  export default App
