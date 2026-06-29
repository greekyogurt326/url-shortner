require('dotenv').config();
const { defineConfig } =require( 'drizzle-kit');
const config= defineConfig({
  out: './drizzle',
  schema: './models/index.js',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
  tablesFilter: ['users'],
});

//i forgot to export this thing
module.exports = config;