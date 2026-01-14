import express from 'express';
import db from './config/database.js';
import users from './models/UserModels.js';
import obat from './models/ObatModels.js';
import router from './routes/index.js';

const app = express();

try {
    await db.authenticate(); 
    console.log('Database connected...');
    await users.sync();
    await obat.sync();
} catch (error) {
    console.error('Connection error:', error);
}

app.use(express.json());
app.use(router)

app.listen(3000, () => {
    console.log('Server running on port 3000');
});