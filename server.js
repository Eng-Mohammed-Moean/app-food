const express = require('express')
const color = require('colors')
const cors = require('cors')
const morgan = require('morgan')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const app = express()
const port = process.env.PORT || 8080


//dot env config
dotenv.config()


// Connect to DB
connectDB()

// Middleware
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

// Routes

app.use('/api/v1', require('./routes/test'));
app.use('/api/v1/auth', require('./routes/authRoute'))
app.use('/api/v1/user', require('./routes/userRoute'))

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`.white.bgMagenta)
})

