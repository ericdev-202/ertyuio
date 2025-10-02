const mysql = require('mysql2/promise');

const db = mysql.createPool({
    host: "localhost",
    user: 'root',
    password: 'Root@1234q',
    database: 'Geomird'
});

module.exports = db;
