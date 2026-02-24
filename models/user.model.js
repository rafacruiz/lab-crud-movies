import { Schema, model } from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            match: /^\S+@\S+\.\S+$/,
        },
        password: {
            type: String,
            required: true,
            minlength: 5,
        },
        fullName: {
            type: String,
            required: true,
            trim: true,
        },
        bio: {
            type: String,
            trim: true,
        },
        birthDate: {
            type: Date,
            required: true,
            validate: function (value) {
                // Calcula la edad y devuelve true si es >= 18
                const today = new Date();
          const age = today.getFullYear() - value.getFullYear();
          const monthDiff = today.getMonth() - value.getMonth();
          if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < value.getDate())) {
            return age - 1 >= 18;
          }
          return age >= 18;
            },
            message: "User must be at least 18 years old",
        }
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform: (doc, ret) => {
                delete ret.password;
                delete ret._id;
                delete ret.__v
            },
        },
    },
);

userSchema.pre("save", async function () {
    if (this.isModified("password")) {
        this.password = await bcrypt.hash(this.password, 10);
    }
});

const Users = model('User', userSchema);

export default Users;