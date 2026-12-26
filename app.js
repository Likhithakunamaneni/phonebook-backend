const express=require('express');
const mongoose=require('mongoose')
const config=require('./utils/config')
const logger=require('./utils/logger')
const personsRouter=require('./controllers/persons')
const middleware=require('./utils/middleware')

const app=express();
app.use(express.json());

app.use(middleware.requestLogger)

app.use('/api/persons',personsRouter)


app.use(middleware.unknownEndPoint)
app.use(middleware.errorHandler)

module.exports=app