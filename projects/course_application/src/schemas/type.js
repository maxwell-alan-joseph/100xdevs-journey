import zod from "zod";

export const signupSchema = zod.object({
    name: zod.string().min(3),
    email: zod.email(),
    password: zod.string().min(8)
})

export const signinSchema = zod.object({
    email: zod.email(),
    password: zod.string().min(8)
});