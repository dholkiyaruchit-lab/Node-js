import {z} from "zod";

const validate = z.object({
    name:z.string(),
    email:z.string(),
    password:z.string().minLength(6).maxLength(50),
})

export default validate;