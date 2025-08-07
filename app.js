const express = require('express');
const indexRouter = require('./routes/indexRouter');
const path = require("node:path");
const app = express();
const port = process.env.PORT || 8000;

app.use(express.urlencoded({ extended: true }));

// views
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use('/', indexRouter);

app.listen(port, ()=> console.log(`Server is running at port ${port}`))