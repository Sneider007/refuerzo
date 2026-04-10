import { Schema, model } from 'mongoose';

const transaccionSchema = new Schema(
{
    id_cuenta: {
        type: String,
        required: true,
        trim: true
    },

    monto: {
        type: Schema.Types.Decimal128,
        required: true
    },

    tipo: {
        type: String,
        required: true,
        enum: ["Débito", "Crédito"],
        trim: true
    },

    descripcion: {
        type: String,
        trim: true,
        default: ''
    },

    timestamp: {
        type: Date,
        default: Date.now
    }
},
{
    timestamps: true
}
);

export default model('transacciones', transaccionSchema);