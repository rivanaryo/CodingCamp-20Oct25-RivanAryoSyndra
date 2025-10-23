// file: logic/script.js

// Tunggu sampai DOM (struktur HTML) selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
    // 1. Dapatkan elemen form dan output
    const form = document.getElementById('message-form');
    const outputName = document.getElementById('output-name');
    const outputDate = document.getElementById('output-date');
    const outputGender = document.getElementById('output-gender');
    const outputMessageText = document.getElementById('output-message-text');
    const outputTime = document.getElementById('output-time');
    
    // Fungsi untuk mendapatkan waktu saat ini
    function getCurrentTime() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit', 
            second: '2-digit' 
        };
        // Menggunakan format Indonesia (id-ID)
        return now.toLocaleTimeString('id-ID', options); 
    }
    
    // Tampilkan waktu saat ini saat halaman dimuat
    outputTime.textContent = getCurrentTime();

    // ----------------------------------------------------
    // FUNGSI VALIDASI
    // ----------------------------------------------------
    function validateForm(nama, tanggal, jenisKelamin) {
        let isValid = true;
        let errorMessage = '';

        // Cek Nama (Wajib Diisi)
        if (nama.trim() === '') {
            errorMessage += '• Nama harus diisi.\n';
            isValid = false;
        }

        // Cek Tanggal (Wajib Diisi)
        if (tanggal === '') {
            errorMessage += '• Tanggal harus diisi.\n';
            isValid = false;
        }
        
        // Cek Jenis Kelamin (Wajib Diisi)
        if (jenisKelamin === 'Tidak Diisi') {
            errorMessage += '• Jenis Kelamin harus dipilih.\n';
            isValid = false;
        }

        if (!isValid) {
            // Tampilkan pesan error ke pengguna
            alert('Mohon lengkapi data wajib berikut:\n\n' + errorMessage);
        }

        return isValid;
    }
    // ----------------------------------------------------

    // 2. Tambahkan event listener untuk submit form
    form.addEventListener('submit', function(event) {
        // Mencegah form melakukan pengiriman default (page refresh)
        event.preventDefault(); 
        
        // 3. Ambil nilai dari input
        const nama = document.getElementById('nama').value;
        const tanggal = document.getElementById('tanggal').value;
        const pesan = document.getElementById('pesan').value;
        
        // Ambil nilai radio button yang terpilih (Jenis Kelamin)
        const selectedGender = document.querySelector('input[name="jenis_kelamin"]:checked');
        const jenisKelamin = selectedGender ? selectedGender.value : 'Tidak Diisi';

        // 4. Lakukan Validasi pada kolom WAJIB
        if (validateForm(nama, tanggal, jenisKelamin)) {
            // Jika validasi BERHASIL:

            // Perbarui konten di output message
            outputName.textContent = nama;
            outputDate.textContent = tanggal;
            outputGender.textContent = jenisKelamin;
            // Pesan tetap ditampilkan, meskipun kosong, karena opsional
            outputMessageText.textContent = pesan.trim() === '' ? '(Tidak ada pesan)' : pesan; 
            
            // Perbarui waktu saat pesan dikirim
            outputTime.textContent = getCurrentTime();
            
            // Reset formulir setelah submit
            form.reset();
        } 
        // Jika validasi GAGAL, alert sudah ditampilkan di validateForm().
    });
});