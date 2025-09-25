const express = require('express');
const app = express();
require('dotenv').config();
const sequelize = require('./connections/db-connection');
const path = require('path');
const fs = require('fs');

const port = process.env.PORT || 3000;
app.use(express.json());
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
    console.log('Uploads directory created');
}
app.use('/uploads', express.static(uploadDir));

const routes = require('./routes/employee-route');
app.use('/api', routes);
(async () => {
    try {
        await sequelize.authenticate()
        console.log('Connection has been established successfully.');
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.log('Unable to connect to the database:', error);
    }
})()