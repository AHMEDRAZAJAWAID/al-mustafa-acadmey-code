import express from 'express'

const app = express()
const PORT = 5000

// body parser
app.use(express.json())



app.get('/', (req, res) => {
    res.send(new Date().toString().slice(0, 24))
})

let allUsers = []

app.get('/users', (req, res) => {
    allUsers.push(...req.body)
    res.send(allUsers)
})

app.post('/users',(req, res)=>{
    res.send('user added successfully')
})



app.listen(PORT, () => {
    console.log("server is running...")
})


