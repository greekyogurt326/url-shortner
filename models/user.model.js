const {pgTable,uuid, varchar,text,timestamp}=require('drizzle-orm/pg-core')
const { timeStamp } = require('node:console')
const userTable=pgTable('users',{
    id:uuid().primaryKey().defaultRandom(),
    firstname:varchar('first_name',{length:55}).notNull(),
    lastname:varchar('last_name',{length:55}),
    email:varchar({length:255}).notNull().unique(),
    password:text().notNull(),
    salt:text().notNull(),

    createdAt:timestamp('created_At').defaultNow().notNull(),

})
module.exports={userTable}