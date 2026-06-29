const {z}=require('zod')
const signUpPostRequestBodySchema=z.object({
    firstname:z.string(),
    lastname:z.string().optional(),
    email:z.string().email(),
    password:z.string().min(3)
})
const loginPostRequestBodySchema=z.object({
    email:z.string().email(),
    password:z.string().min(3)

})
module.exports={signUpPostRequestBodySchema,loginPostRequestBodySchema}