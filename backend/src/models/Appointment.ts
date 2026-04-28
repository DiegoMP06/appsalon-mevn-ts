import { Schema, model, Document, Types } from 'mongoose';

export interface IAppointment extends Document {
    services: Types.ObjectId[];
    date: Date;
    time: string;
    amount: number;
    user: Types.ObjectId;
}

const appointmentSchema = new Schema<IAppointment>(
    {
        services: [
            {
                type: Schema.Types.ObjectId,
                ref: 'Service',
            },
        ],
        date: {
            type: Date,
            required: true,
        },
        time: {
            type: String,
            required: true,
            trim: true,
        },
        amount: {
            type: Number,
            required: true,
        },
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
    },
    {
        timestamps: true,
    },
);

const Appointment = model<IAppointment>('Appointment', appointmentSchema);

export default Appointment;
