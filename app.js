const express = require('express');
const app = express();
const sequelize = require('./db');

const routes = require('./routes');
const cookieParser = require('cookie-parser');

app.use(express.json());
app.use(express.urlencoded({extended:false}));

app.use(morgan("dev"));
app.use(cookieParser());