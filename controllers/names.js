const footballers = ['Messi', 'Ronaldo', 'Neymar'];
const fruits = ['Apple', 'Pineapple', 'Mango'];

const myFruits = (req, res) => {
    res.send(fruits);
}



 const myFootballers =(req, res) => {
    res.send(footballers);
 }

 module.exports = {
    myFruits,
    myFootballers
 }