import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import transaccionesRoutes from './routes/transacciones.js'; // 👈 FALTABA ESTO

const app = express();

/** Configuración CORS */
const corsOptions = {
    origin: ['http://localhost:5173', 'http://localhost:5174'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

/** Middlewares */
app.use(morgan('dev'));
app.use(express.json());

/** 💸 CONECTAR RUTAS */
app.use('/api/transacciones', transaccionesRoutes);

/** Ruta básica */
app.get('/', (req, res) => {
    res.json({ message: 'API funcionando 🔥' });
});

/** Health check */
app.get('/health', (req, res) => {
    res.json({ ok: true });
});

/** Manejo de errores */
app.use((err, req, res, next) => {
    console.error('ERROR NO CONTROLADO:', err);

    res.status(500).json({
        message: 'Error interno del servidor',
        error: process.env.NODE_ENV === 'development'
            ? err.message
            : undefined
    });
});

export default app;