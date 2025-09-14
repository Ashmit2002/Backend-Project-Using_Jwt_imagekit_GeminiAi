require('dotenv').config()
const app = require('./src/app')
const connectDB = require('./src/db/db')

//connect to MongoDB
connectDB();

app.listen(3000,(req,res)=>{
    console.log('server is running on port')
})