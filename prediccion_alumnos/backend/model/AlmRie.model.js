import { schema, model } from mongoose;

const Esqueleto_tabla = new Schema ({
    Alumno: string,
    Matricula: string,
    Materia: string,
    Calificacion: number,
    Asistencia: number, 
    Grado: number,
    Riesgo: {
        type: string,
        enum: ["Alto", "Medio", "Bajo"],
        default: "Bajo"
    }
})
const Tabla = model (" Tabla de alumnos en riesgo de reprobación ", Esqueletotabla)