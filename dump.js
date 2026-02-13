//Backend functions
const express = require('express')
const app = express()
const PORT = 3000
app.get('/', (req, res) => {
    res.send('Hello World!')
}   )
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})    


//Control Flow: Decision making
const number = 10   
if (number > 0) {
    console.log("Positive number")
} else if (number < 0) {
    console.log("Negative number")
}
else {    console.log("Zero")
}
//Loops: Repeating code 
for (let i = 0; i < 5; i++) {
    console.log(i)
}

