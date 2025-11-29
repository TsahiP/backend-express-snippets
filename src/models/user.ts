import mongoose from 'mongoose';
import { Password } from '../services/password';
import { transform } from 'typescript';
const { Schema } = mongoose;

interface UserAttrs {
    email: string,
    password: string
}
// an interface that describes the properties
// that a User Model has
interface UserModel extends mongoose.Model<UserDoc> {
    build(attrs: UserAttrs): UserDoc;
}

const userSchema = new Schema({
    email: { type: String, required: true },
    password: { type: String, required: true },
}, {
    toJSON: {
        transform(doc, ret: any) {
            ret.id = ret._id;
            delete ret._id;
            delete ret.password;
            delete ret.__v;
        }
    }
})

userSchema.pre('save', async function (done) {
    if (this.isModified('password')) {
        const password = this.get('password');
        if (password) {
            const hashPw = await Password.toHash(password);
            this.set('password', hashPw);
        }
    }
})

userSchema.statics.build = (attrs: UserAttrs) => {
    return new User(attrs);
}

// an interface that describes the properties
// that a User Document has
interface UserDoc
    extends mongoose.Document {
    email: string,
    password: string;
    createdAt: string;
}


const User = mongoose.model<UserDoc, UserModel>('User', userSchema);



export { User };