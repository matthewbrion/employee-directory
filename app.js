import express from 'express';
const app = express();
import employees from '#db/employees';

app.get('/', (req, res) => {
    res.send('Hello employees!');
});

app.get('/employees', (req, res) => {
    res.send(employees);
});

app.get('/employees/random', (req, res) => {
    const randomIndex = Math.floor(Math.random() * employees.length)
    const employee = employees[randomIndex];
    res.send(employee);
})

app.get('/employees/:id', (req, res) => {
    const { id } = req.params;
    const employee = employees.find(emp => emp.id === Number(id));
    if (!employee) {
        res.status(404).send('Employee not found.')
    } else {
        res.send(employee);
    }
})

export default app