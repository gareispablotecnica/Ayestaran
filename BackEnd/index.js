const express= require('express')
const dotenv= require('dotenv')
const cors= require('cors')
const path= require('path')

dotenv.config()
// ------------------------> Puerto alternativo
const PORT= process.env.PORT || 3001

const App=express()

App.use(cors())
App.use(express.json())

App.listen(PORT,()=>{
    console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}`)
})

App.get('/',(req,res)=>{
    // res.send('Bienvenido')
    res.sendFile(path.join(__dirname,'./src/Pages/index.html'))
})

App.use(express.static('src'))