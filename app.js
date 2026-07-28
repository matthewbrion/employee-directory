import express from 'express';
const app = express();
import employees from '#db/employees';

app.get('/', (req, res) => {
    res.send('Hello employees!');
});

app.get('/employees', (req, res) => {
    res.send(employees);
});

app.get('/employees/:id', (req, res) => {
    
})

export default app