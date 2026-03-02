const db = require("./koneksi");
const inquirer = require("inquirer");
//const prompt = inquirer.createPromptModule;
const log = console.log;

//fungsi jika aplikasi pertama kali di jalankan
function menuUtama(){
    log('\n============================');
    log('===== TABUNGAN BERGUWEH =====');
    log('============================\n');

    // user di minta untuk meng input pilihan ingin menjalankan fungsi apa
    inquirer.prompt([
            {   
                type: 'list',
                name: 'pilihan',
                message: 'pilihan Operator',
                choices:[
                    '1.Menabung',
                    '2.Menghapus',
                    '3.Melihat Tabungan',
                    '4.Keluar']
            }
        ]).then((jawaban) =>{
            switch(jawaban.pilihan){
                case '1.Menabung':
                    menabung()
                    break;
                case '2.Menghapus':
                    menghapus()
                    break;
                case '3.Melihat Tabungan':
                    tampil()
                    break;
                case '4.Keluar':
                    log('see you')
                    process.exit()
                    break;
            }
        });
}

function menabung(){
    const tanggalHariIni = new Date().toISOString().split('T')[0];
    inquirer.prompt([
        {
            name: 'siapa',
            message: 'siapa yang mau nabung?'
        },
        {
            name: 'nominal',
            message: 'mau nabung berapa?',
            validate: (input) => !isNaN(input),true : 'Harus angka rek' 
        },
        {
            name: 'tanggal',
            message: 'nabung tanggal berapa? (YYYY-MM-DD)',
            default: tanggalHariIni
        }
    ]).then((jawaban) =>{

        const querySimpan = "INSERT INTO Nabung(NamaPenabung,Jenis,Nominal,Tanggal) VALUES (?,'Masuk',?,?)";

        db.query(querySimpan,[jawaban.siapa,jawaban.nominal,jawaban.tanggal],(err,result) => {
            if(err) throw err;
                log('berhasil menabung')
                console.table(result);
            
            menuUtama();
        })
    })
}

function menghapus(){
    db.query("SELECT * FROM Nabung",(err,result) =>{
        if(err) throw err;
        console.table(result);


        inquirer.prompt([
            {
                name: 'id',
                message: 'tabungan dengan ID berapa yang mau hapus :'
            }
        ]).then((jawaban) =>{
            db.query("DELETE FROM Nabung WHERE Id = ?",[jawaban.id],(err,result) =>{
                if(err) throw err;
                log('berhasil mengapus data')
                console.table(result);
            })
            menuUtama();
        })
    });
}


function tampil(){
    db.query("SELECT * FROM Nabung",(err, result) => {
        if(err) throw err;
        console.table(result)
        menuUtama();
    })
}

menuUtama();


