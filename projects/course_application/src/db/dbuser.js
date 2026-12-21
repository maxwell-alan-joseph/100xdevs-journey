import mongoose from "mongoose";

const dbSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    passwordHash: {type: String, required: true},
    roles: {
        type: String,
        enum: ["student", "admin"],
        default: "student" 
    }
})

export const dbModel = mongoose.model ("dbModel", dbSchema);