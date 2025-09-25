const express = require("express");
const app = express();
const port = 3000;
const logger = require('./logger')
const bookRouters = require('./books'); 

app.use(logger)
app.use(express.json());
app.use("/api/books",bookRouters);

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });