const express = require('express');
const cors = require('cors');
const connectDb = require('./databaseConnection');
const routes = require('./routes');
require('dotenv').config();

const smallBookServer = express();

// ✅ MiddleWare (must come BEFORE routes)
smallBookServer.use(cors());
smallBookServer.use(express.json());

// ✅ Connect to MongoDB
connectDb();

// ✅ Use routes
smallBookServer.use('/', routes);

// Default route
// smallBookServer.get('/', (req, res) => {
//   res.send("Server Running Successfully");
// });

const PORT = process.env.PORT || 4000;

// ✅ Start server
smallBookServer.listen(PORT, () => {
  console.log(`✅ Server running successfully at http://localhost:${PORT}`);
});
