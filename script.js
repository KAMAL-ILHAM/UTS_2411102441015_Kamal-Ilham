let nomorUrut = 1;

document.getElementById('dataForm').addEventListener('submit', function(event) {
    event.preventDefault(); 
    
    const nama = document.getElementById('nama').value;
    const semester = document.getElementById('semester').value;
    
    const prodiValue = document.getElementById('prodi').value;
    
    let prodiTampil;

    switch (prodiValue) {
        case 'Teknik Informatika':
            prodiTampil = 'TI';
            break;
        case 'Teknik Mesin':
            prodiTampil = 'TM';
            break;
        case 'Teknik Geologi':
            prodiTampil = 'TG';
            break;
        case 'Teknik Sipil':
            prodiTampil = 'TS';
            break;
        default:
            prodiTampil = prodiValue; 
    }

    console.log("Data Mahasiswa Baru:", {
        Nomor: nomorUrut,
        Nama: nama,
        Semester: semester,
        Prodi: prodiValue, 
        TampilanProdi: prodiTampil 
    });

    const tabelBody = document.getElementById('tabelBody');

    const barisBaru = tabelBody.insertRow();
    const selNo = barisBaru.insertCell(0);
    const selNama = barisBaru.insertCell(1);
    const selInfo = barisBaru.insertCell(2);

    selNo.innerHTML = nomorUrut;
    selNama.innerHTML = nama;
    
    selInfo.innerHTML = `<div><strong>Prodi:</strong> <span>${prodiTampil}</span></div>
                        <div><strong>Semester:</strong> <span>${semester}</span></div>`; 

    nomorUrut++;

    document.getElementById('dataForm').reset();
    
});