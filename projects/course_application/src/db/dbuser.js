import mongoose from "mongoose"

const dbSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, uniqe: true},
    passwordHash: {type: String, required: true},
    roles: {
        type: String,
        enums: ["student", "admin"],
        default: true
    }
})

export const User = mongoose.model("User", dbSchema);