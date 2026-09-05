import { Pool } from 'pg';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import bcrypt from 'bcrypt';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '.env') });

export const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: String(process.env.DB_PASSWORD || ''),
    port: Number(process.env.DB_PORT),
});


export const agregarUsuarios=async(nombre, apellido, telefono, cedula, email, clave)=>{

    try{
        const hashedPassword = await bcrypt.hash(clave, 10);
        const result =await pool.query("INSERT INTO Users (nombre, apellido, telefono, cedula, email, clave) VALUES ($1,$2,$3,$4,$5,$6);",[nombre, apellido, telefono, cedula, email, hashedPassword]);
    }catch(error){
        console.error('problema en la base',error);
        throw error;
    }

};


export const verificarUsuarios=async(email, clave)=>{

    try{
       const result = await pool.query('SELECT * FROM Users WHERE email = $1;', [email]);
        if (result.rows.length === 0) return null;

        const usuario = result.rows[0];
        const match = await bcrypt.compare(clave, usuario.clave);
        if (!match) return null;

        return usuario;
    }catch(error){
        console.error('problema en la base',error);
        throw error;
    }

};