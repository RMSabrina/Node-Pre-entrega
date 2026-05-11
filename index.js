const URL_API = "https://fakestoreapi.com/"

const comando_consola = process.argv.slice(2);
const metodo_solicitado = comando_consola[0];
const metodos_validos = ["DELETE", "GET","POST"];

if(metodos_validos.includes(metodo_solicitado))
  {
    switch (metodo_solicitado) {
    case "GET":
      if(comando_consola[1] == "products"){
        await get_all();
      }
      else if (comando_consola[1].startsWith("products/")){
        const partes = comando_consola[1].split("/"); 
        const productoId = partes[1]; 
        await get_by_id(productoId);
      }
      break;

    case "POST":
      await post_producto();
      break;
    
    case "DELETE":
      const partes = comando_consola[1].split("/"); 
      const productoId = partes[1]; 
      await delete_by_id(productoId);
      break;

    default:
      console.log("Método no reconocido o faltan argumentos.");
      break;
  }
}
else {
  console.log("Método no reconocido. Los métodos reconocidos son: GET, POST y DELETE");
}

async function get_all() {
  try {
    const response = await fetch(`${URL_API}products`);
    if (!response.ok) {
      const textoError = await response.text(); // Leer la respuesta como texto plano para ver qué HTML está mandando
      console.log(`Error del servidor (Status: ${response.status}):`, textoError);
      return;
    }

    const data = await response.json();
    console.log(data);

  } catch (error) {
    console.error("Hubo un problema de conexión:", error);
  }
}

async function get_by_id(id) {
  try {
    const response = await fetch(`${URL_API}products/${id}`);
    if (!response.ok) {
      const textoError = await response.text();
      console.log(`Error del servidor (Status: ${response.status}):`, textoError);
      return;
    }

    const data = await response.json();
    console.log(data);

  } catch (error) {
    console.error("Hubo un problema de conexión:", error);
  }
}

async function post_producto() {
  try {
    const [titulo, precio, categoria] = comando_consola.slice(2);
    if (!titulo || !precio || !categoria) {
      console.log("Error: Faltan datos para crear el producto.");
      console.log("Uso correcto: npm run start POST products <titulo> <precio> <categoria>");
      console.log("Ejemplo: npm run start POST products T-Shirt-Rex 300 remeras");
    
      return; 
    }

    const product = { title: titulo, price: precio, category: categoria };
    const response = await fetch(`${URL_API}products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    })

    if (!response.ok) {
      const textoError = await response.text();
      console.log(`Error del servidor (Status: ${response.status}):`, textoError);
      return;
    }

    const data = await response.json();
    console.log(data);

  } catch (error) {
    console.error("Hubo un problema de conexión:", error);
  }
}

async function delete_by_id(id) {
  try {
    const response = await fetch(`${URL_API}products/${id}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      const textoError = await response.text();
      console.log(`Error del servidor (Status: ${response.status}):`, textoError);
      return;
    }

    const data = await response.json();
    console.log(data);

  } catch (error) {
    console.error("Hubo un problema de conexión:", error);
  }
}

