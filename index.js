const express = require('express');
const app = express();
const PORT = 8180;
const namesRoutes = require('./routes/names-routes');



app.get('/',(req, res) => {
    console.log('request received');
    res.send('I am active');
});

app.use('/names', namesRoutes);




app.listen( PORT, () => {
  console.log(`Server is running on port ${PORT} `);
});