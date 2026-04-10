import 'dotenv/config';
import mongoose from 'mongoose';
import app from './app.js';
import { setServers } from "node:dns/promises";

// DNS (opcional pero útil en Atlas)
setServers(["1.1.1.1", "8.8.8.8"]);

const { MONGODB_URI, PORT = 3000 } = process.env;

/**
 * Validación de variables de entorno
 */
if (!MONGODB_URI) {
    console.error('❌ Falta la variable MONGODB_URI en el .env');
    process.exit(1);
}

/**
 * Conexión a MongoDB Atlas
 */
mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log('✅ Conectado a MongoDB Atlas');

        app.listen(PORT, () => {
            console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('❌ Error conectando a MongoDB:', err.message);
        process.exit(1);
    });

/**
 * Eventos de conexión
 */
mongoose.connection.on('connected', () => {
    console.log('📡 MongoDB conectado');
});

mongoose.connection.on('error', (err) => {
    console.error('❌ MongoDB runtime error:', err);
});

mongoose.connection.on('disconnected', () => {
    console.warn('⚠️ MongoDB desconectado');
});

/**
 * Cierre limpio del servidor
 */
process.on('SIGINT', async () => {
    await mongoose.connection.close();
    console.log('🛑 Conexión a MongoDB cerrada');
    process.exit(0);
});