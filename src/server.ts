import express from 'express';
import authRoutes from "./routes/authRoutes";
import { dbConnection } from './config/db';

const app = express();//crea una instancia con el servidor

app.use(express.json());/*este es un middleware, que nos permite leer la informacion que llega, utilizando, req.body, sin esta instruccion, el valor de req.body seria "Undefined"
*/

//Conectar DB
dbConnection();


app.use("/", authRoutes);/*Esto le dice a express, que utilice todas las rutas que estan definidas en el archivo authRoutes, le da permiso a express de utilizar esas rutas*/

app.get("/", (req, res) => {
  res.send("API funcionando");
})

export default app;