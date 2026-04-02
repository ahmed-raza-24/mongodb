const express = require('express')
const app = express()

app.use(express.json())

app.get('/', (req, res) => {
  res.send('Hello! My server is running 🚀')
})

app.get('/users', (req, res)=>{
    res.json([
        {id: 1, name: 'Alice'},
        {id: 2, name: 'Bob'},
        {id: 3, name: 'Jack'}
    ])
})

app.post('/users', (req, res)=>{
    const newUser = req.body
    console.log("Received:", newUser)
    res.json({message: 'user created', user: newUser})
})

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
})