const myqsl = require("mysql");
const { error } = require("node:console");
const log = console.log;

const conn = myqsl.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'TabunganMyGuweh'
});

conn.connect((error) => {
    if(error){
        log('koneksi gagal rek');
        return;
    }
    //log('koneksi berhasil lek')
})

module.exports = conn;
