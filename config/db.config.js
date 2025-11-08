const { PrismaClient } = require('@prisma/client');

const db = new PrismaClient();

db.$connect()
  .then(() => {
    console.log('Database connected successfully');
  })
  .catch((error) => {
    console.error('Database connection failed:', error);
  });



module.exports = db;

