import express from 'express';
import cors from 'cors';
import { pool } from './db';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/register', async (req, res) => {
    try {
    const result = await pool.query('SELECT * FROM Users');
    res.json(result.rows);
    } catch (error) {
    res.status(500).json({ error: 'error al obtener datos' });
    }
});

app.post('/api/register', async (req, res) => {
    const { cedula, nombre, apellido, email, clave, telefono } = req.body;
    try {
    const result = await pool.query(
        'INSERT INTO Users(cedula, nombre, apellido, email, clave, telefono) VALUES ($1, $2, $3, $4, $5, $6) RETURNING "iduser", nombre, apellido, email;',
        [cedula || null, nombre, apellido, email, clave, telefono || null]
    );
    res.status(201).json(result.rows[0]);
    } catch (error: any) {
    console.error('Error SQL:', error);

    if (error.code === '23505') {
        return res.status(400).json({ error: 'El correo o la cédula ya están registrados.' });
    }

    res.status(500).json({ error: 'Error al registrar el usuario en la base de datos' });
    }
});

app.get('/api/login', async (req, res) => {
    try {
    const result = await pool.query('SELECT * FROM Users');
    res.json(result.rows);
    } catch (error) {
    res.status(500).json({ error: 'error al obtener datos' });
    }
});

app.post('/api/login', async (req, res) => {
    const { cedula, nombre, apellido, email, clave, telefono } = req.body;
    try {
    const result = await pool.query(
        'SELECT * FROM Users WHERE email = $1 AND clave = $2',
        [email, clave]
    );
    res.status(200).json(result.rows[0]);
    } catch (error: any) {

    console.error('Error SQL:', error);

    if (error.code === 'P0002') {
        return res.status(400).json({ error: 'El usuario no existe' });
    }
    }
});

app.listen(process.env.PORT || 3000, () => {
    console.log(`Servidor backend corriendo en http://localhost:${process.env.PORT || 3000}`);
});

//npx tsx server/index.ts para server