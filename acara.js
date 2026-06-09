let nomor = 1;
let totalKeseluruhan = 0;

function tambahBahan(){

    const nama = document.getElementById("namaBahan").value;
    const harga = parseInt(document.getElementById("hargaBahan").value);
    const jumlah = parseInt(document.getElementById("jumlahBahan").value);

    if(nama === "" || isNaN(harga) || isNaN(jumlah)){
        alert("Lengkapi data terlebih dahulu!");
        return;
    }

    const totalBahan = harga * jumlah;

    const tabel = document.getElementById("daftarBahan");

    let row = tabel.insertRow();

    row.insertCell(0).innerHTML = nomor++;
    row.insertCell(1).innerHTML = nama;
    row.insertCell(2).innerHTML = "Rp " + harga.toLocaleString('id-ID');
    row.insertCell(3).innerHTML = jumlah;
    row.insertCell(4).innerHTML = "Rp " + totalBahan.toLocaleString('id-ID');

    let aksi = row.insertCell(5);
    aksi.innerHTML = '<button onclick="hapusBaris(this,' + totalBahan + ')">Hapus</button>';

    totalKeseluruhan += totalBahan;

    document.getElementById("totalHarga").innerHTML =
    totalKeseluruhan.toLocaleString('id-ID');

    document.getElementById("namaBahan").value = "";
    document.getElementById("hargaBahan").value = "";
    document.getElementById("jumlahBahan").value = "";
}

function hapusBaris(btn, totalBahan){

    let row = btn.parentNode.parentNode;
    row.remove();

    totalKeseluruhan -= totalBahan;

    document.getElementById("totalHarga").innerHTML =
    totalKeseluruhan.toLocaleString('id-ID');
}
