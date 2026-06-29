const { eq } = require('drizzle-orm');
const db=require('../db/index')
const { userTable } = require('../models/index');
const { hashedPasswordWithSalt } = require('../utils/hash');


const getUserByEmail=async(email)=>{
    const [existingUser]=await db
    .select({
        id:userTable.id,
        firstname:userTable.firstname,
        lastname:userTable.lastname,
        email:userTable.email,
        salt:userTable.salt,
        password:userTable.password
    })
    .from(userTable)
    .where(eq(userTable.email,email))

    return existingUser;

}
module.exports={getUserByEmail}