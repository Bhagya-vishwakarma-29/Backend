const express = require('express');
const cors = require('cors');
require('dotenv').config();
const routes = require('./routes');
const app = express();
const { errorHandler } = require('./middlewares/error.middleware');
const port =   process.env.PORT ||3000;
app.use(cors());
app.use(express.json());
app.use('/api', routes);
app.use(errorHandler);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
