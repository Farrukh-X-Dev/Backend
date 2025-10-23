let express = require('express');
let app = express()

let port = 5173

app.get('/' , (req , res) => {
    res.send('Hello World')
})
app.listen(port , ()=> console.log(`Server is running on ${port} `))