const { randomBytes, createHmac } = require('crypto')
const hashedPasswordWithSalt=(password,salt=undefined)=>{
    const salt=salt??randomBytes(256).toString('hex')
    const hashedPassword=createHmac('sha256',salt).update(password).digest('hex')
    
    return {salt,hashedPassword}
}
module.exports={hashedPasswordWithSalt}