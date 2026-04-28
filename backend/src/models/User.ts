import bcrypt from 'bcryptjs';
import { Document, Schema, model } from 'mongoose';
import { uniqueId } from '../utils/index.js';

export interface IUser extends Document {
    name: string;
    password: string;
    email: string;
    token: string;
    verified: boolean;
    admin: boolean;
    checkPassword: (inputPassword: string) => Promise<boolean>;
}

const userSchema = new Schema<IUser>(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            trim: true,
            unique: true,
            lowercase: true,
        },
        token: {
            type: String,
            default: () => uniqueId(),
        },
        verified: {
            type: Boolean,
            default: false,
        },
        admin: {
            type: Boolean,
            default: false,
        },
    },
    {
        timestamps: true,
    },
);

userSchema.pre<IUser>('save', async function () {
    if (!this.isModified('password')) {
        return;
    }

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    } catch (error) {
        throw new Error('Error al hashear el password', { cause: error });
    }
});

userSchema.methods.checkPassword = async function (
    inputPassword: string,
): Promise<boolean> {
    return await bcrypt.compare(inputPassword, this.password);
};

const User = model<IUser>('User', userSchema);

export default User;
