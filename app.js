const express=require('express')
const app=express()
const path =require('path')
const ownersRouter=require('./routes/ownersRouter')
const productsRouter=require('./routes/productsRouter')
const usersRouter=require('./routes/usersRouter')
const indexRouter=require('./routes/index')
const cookieParser = require('cookie-parser')
const expressSession=require('express-session')
const flash= require('connect-flash')
require('dotenv').config()


const db=require('./config/db.connection')

app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,'public')))
app.set('view engine', 'ejs')
app.use(flash())
app.use(expressSession({
    resave:false,
    saveUninitialized:false,
    secret: 'keyboard cat',

}))


app.use('/',indexRouter)
app.use('/owners', ownersRouter)
app.use('/products', productsRouter)
app.use('/users',usersRouter)

app.listen(3000)