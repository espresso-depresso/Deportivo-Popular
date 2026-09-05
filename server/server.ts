import express from 'express';
import cors from 'cors';
import { z} from 'zod';
import {agregarUsuarios} from './db.ts'
import {verificarUsuarios} from './db.ts'
import jwt from 'jsonwebtoken';

const app=express();
app.use(cors());
app.use(express.json());



const JWT_SECRET = process.env.JWT_SECRET || 'TOKEN';
const registroSchema=z.object({
    nombre: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
    apellido: z.string().min(3, "El apellido debe tener al menos 3 caracteres"),
    telefono: z.string().min(7, "El telefono debe tener al menos 11 caracteres"),
    cedula: z.string().min(7, "La cedula debe tener al menos 7 caracteres"),
    email:  z.string().email("Debe ser un correo electrónico válido"),
    clave:  z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
    });

const loginSchema=z.object({
    email:  z.string().email("Debe ser un correo electrónico válido"),
    clave:  z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
    });


app.post('/api/register',async(req,res)=>{
try {

    
    const resultado=registroSchema.safeParse(req.body);
    if (!resultado.success){
                return res.status(400).json({
                    errores:resultado.error.flatten().fieldErrors
                });
        }
    const { nombre, apellido, telefono, cedula, email, clave } = resultado.data;
    
    await agregarUsuarios(nombre, apellido, telefono, cedula, email, clave);

    res.status(201).json({ message: 'Usuario registrado con éxito' });
    } catch (error) {
        res.status(500).json({ error: 'Error al registrar usuario' });
    }
});
//

app.post('/api/login',async(req,res)=>{
try {
    const resultado=loginSchema.safeParse(req.body);
    if (!resultado.success){
                return res.status(400).json({
                    errores:resultado.error.flatten().fieldErrors
                });
        }
    const {email, clave } = resultado.data;
    
    const usuario = await verificarUsuarios(email, clave);    
    if(!usuario){
            return res.status(401).json({ error: 'Credenciales inválidas' });
        }
    const accessToken = jwt.sign(
            { id: usuario.id, email: usuario.email },
            JWT_SECRET,
            { expiresIn: '1h' }
        );
    return res.status(200).json({ message: 'Usuario verificado con éxito' , accessToken});
    
    } catch (error) {
        res.status(500).json({ error: 'Error al verificar usuario' });
    }
});


//npx tsx server/server.ts


app.listen(3000,()=>console.log('backend'));
