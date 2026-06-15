import mongoose from "mongoose";// libreria para conexion de bases de datos
import express from "express"//libreria para crear servidores
import cors from "cors"//librearia para darle seguridad al servidor
import dotenv from "dotenv"// libreria para configurar el documento .env
import {test} from "./backend/controllers/AlmRie.controller.js"



dotenv.config()
mongoose.connect(process.env.url_bd)
.then(() => console.log("todo salio chido mijo"))
.catch((error) => console.log("no jalo la perra"));

const app = express (""); // Creacion de un servidor local 
app.use(cors('')); // cors para seguridad el servidor 
app.listen(4000,() => console.log("esta jalando bien, no escucha borroso"))

test ();