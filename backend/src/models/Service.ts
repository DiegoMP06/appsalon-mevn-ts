import { Schema, model, Document } from 'mongoose';

export interface IService extends Document {
    name: string;
    price: number;
}

const serviceSchema = new Schema<IService>({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    price: {
        type: Number,
        required: true,
        trim: true,
    },
});

const Service = model<IService>('Service', serviceSchema);

export default Service;
