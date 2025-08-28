// tanggal, tahun, putih. kesehatan, mengucap

let tanggal = document.getElementById('tanggal');
let tahun = document.getElementById('tahun');
let putih = document.getElementById('putih');
let kesehatan = document.getElementById('kesehatan');
let ucap = document.getElementById('ucap');

let bo1 = document.getElementById('bo1')
let bo2 = document.getElementById('bo2')
let bo3 = document.getElementById('bo3')
let bo4 = document.getElementById('bo4')
let bo5 = document.getElementById('bo5')

let jawab = document.getElementById("jawab")
let klik = document.getElementById("klik")
let misi = document.getElementById("misi")
let misi1 = document.getElementById("misi1")
let soal = document.getElementById("soal")

function popper() {
    const colors = ['#ff0a54', '#ff477e', '#ff85a1', '#fbb1bd', '#f9bec7', '#fff'];
    const numConfetti = 110;

    for (let i = 0; i < numConfetti; i++) {
        let confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = `${Math.random() * 8 + 4}px`;
        confetti.style.height = confetti.style.width;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.top = '-10px';
        confetti.style.left = `${Math.random() * 100}vw`;
        confetti.style.opacity = Math.random();
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = 9999;

        document.body.appendChild(confetti);

        let fallDuration = Math.random() * 1 + 2;
        confetti.animate([
            { transform: `translateY(0) rotate(0deg)` },
            { transform: `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 720}deg)` }
        ], {
            duration: fallDuration * 1000,
            easing: 'ease-out',
            iterations: 1
        });

        setTimeout(() => {
            confetti.remove();
        }, fallDuration * 1000);
    }
}


function kirim() {
    let valTanggal = tanggal.value.toLowerCase();
    let valTahun = tahun.value.toLowerCase();
    let valPutih = putih.value.toLowerCase();
    let valKesehatan = kesehatan.value.toLowerCase();
    let valUcap = ucap.value.toLowerCase();

    nilaiTanggal = false
    nilaiTahun = false
    nilaiPutih = false
    nilaiKesehatan = false
    nilaiUcap = false

    if (valTanggal == "18 agustus"){
        nilaiTanggal = true
        bo1.textContent = "1. Benar - 18 AGUSTUS"
    }
    if (valTahun == "2"){
        nilaiTahun = true
        bo2.textContent = "2. Benar - 2"
    }
    if (valPutih == "putih"){
        nilaiPutih = true
        bo3.textContent = "3. Benar - PUTIH"
    }
    if (valKesehatan == "kesehatan"){
        nilaiKesehatan = true
        bo4.textContent = "4. Benar - KESEHATAN"
    }
    if (valUcap == "bismillah"){
        nilaiUcap = true
        bo5.textContent = "5. Benar - BISMILLAH"
    }

    if (nilaiTanggal == true && nilaiPutih == true && nilaiTahun == true && nilaiUcap == true && nilaiKesehatan == true){
        jawab.classList.add("d-none")
        klik.classList.remove("d-none")
        klik.classList.add("ani")
        soal.innerHTML = "Hari ini tanggal <b>18 AGUSTUS</b> adalah hari yg sangat spesial bagi kita, terimakasih sayang sudah nemenin aku sampai saat ini. Kita udah <b>2</b> tahun bareng dan semoga terus2 sampai selamanya nggeh. Jangan lupa minum air <b>PUTIH</b> dan jaga <b>KESEHATAN</b> biar ngga sakit. Semangat sayang nyelesaiin puzzle nyaa, semoga bisa sampai akhir nggeh. Sebelum lanjut doa dulu nggeh, kalo mau memulai sesuatu baiknya mengucap <b>BISMILLAH</b>"
        misi1.textContent = "KAMU SUDAH MENYELESAIKAN PUZZLE INI. MONGGO KLIK TOMBOL DIBAWAH UNTUK LANJUT KE MISI SELANJUTNYA!"
        misi.textContent = "!SELAMAT!"
        popper()
    }

    console.log(nilaiTanggal)
    console.log(nilaiTahun)
    console.log(nilaiPutih)
    console.log(nilaiKesehatan)
    console.log(nilaiUcap)
}