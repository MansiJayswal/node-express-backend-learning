import express from 'express';
import { readFileSync } from 'fs';
const usersData = JSON.parse(readFileSync('./src/dummyData.json', 'utf-8'));
import fs from 'fs';
const app = express();
// Middleware is needed to parse request body incase of post,patch,delete requests
app.use(express.json()); // Parse JSON bodies
app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
const users = usersData;
app.get('/api/v1/users', (req, res) => {
    res.json(users);
});
app.get('/api/v1/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find((user) => user.id === userId);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    res.json(user);
});
app.post('/api/v1/users', (req, res) => {
    const newUser = req.body;
    users.push({ ...newUser, id: users.length + 1 });
    fs.writeFile('./dummyData.json', JSON.stringify(users), (err) => {
        if (err) {
            return res.status(500).json({ message: 'Failed to save user' });
        }
        return res.status(201).json({ ...newUser, "message": "User created successfully" });
    });
});
app.patch('/api/v1/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find((user) => user.id === userId);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    const updatedUser = { ...user, ...req.body };
    users[users.indexOf(user)] = updatedUser;
    res.json(updatedUser);
});
app.delete('/api/v1/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const user = users.find((user) => user.id === userId);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }
    users.splice(users.indexOf(user), 1);
    res.status(204).send();
});
export default app;
