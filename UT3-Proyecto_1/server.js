const express = require('express');
/*carga Express, la librería que se instalo con npm desde el git bash*/

const app = express();
/*crea la aplicacion
 express es una función y al llamarla,
se crea app, que es el servidor. 
Todo lo que se configure ira con app*/

const PUERTO = 3000;
/*el navegador entrará por localhost:3000.
 Lo guardo en la constante PUERTO
para poder cambiarlo en un solo sitio si hace falta. */

app.use(express.static('public'));
/*si el navegador pide una página, el servidor busca el archivo
en la carpeta public y se lo entrega tal cual*/

app.listen(PUERTO, () => {
  /*arranca el servidor y lo deja escuchando en ese puerto.
  La función flecha se ejecuta una sola vez, cuando ya está listo*/
  console.log(`Servidor en http://localhost:${PUERTO}`);
  /*muestra este mensaje en la consola para saber que arranco*/
});