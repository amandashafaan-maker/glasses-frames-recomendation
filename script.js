document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('webcamVideo');
    const startButton = document.getElementById('startButton');
    const analyzeButton = document.getElementById('analyzeButton');
    const faceShapeResult = document.getElementById('faceShapeResult');
    const frameRecResult = document.getElementById('frameRecResult');
    // Tambahan: Elemen Gambar
    const frameImage = document.getElementById('frameImage');
    
    let stream = null; 

    // Objek untuk memetakan bentuk wajah ke path gambar
    const imageMap = {
        'Oval': 'frame_oval.jpg',
        'Bulat': 'frame_bulat.jpg',
        'Kotak': 'frame_kotak.jpg',
        'Hati (Heart-Shaped)': 'frame_hati.jpg',
        'Intan (Diamond)': 'frame_intan.jpg',
        'Default': 'placeholder.jpg'
    };

    // --- Fungsi 1: Mengaktifkan Kamera ---
    startButton.addEventListener('click', async () => {
        if (stream) {
            // Jika kamera sudah aktif, hentikan
            stream.getTracks().forEach(track => track.stop());
            video.srcObject = null;
            startButton.textContent = 'Mulai Scan Wajah';
            analyzeButton.disabled = true;
            faceShapeResult.textContent = '--';
            frameRecResult.textContent = '--';
            frameImage.src = imageMap.Default; // Reset gambar
            stream = null;
            return;
        }

        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: true });
            video.srcObject = stream;
            
            video.onloadedmetadata = () => {
                video.play();
                startButton.textContent = 'Stop Kamera';
                analyzeButton.disabled = false;
            };

        } catch (err) {
            console.error("Error mengakses kamera: ", err);
            alert("Gagal mengakses kamera. Pastikan browser Anda mengizinkan akses kamera.");
        }
    });

    // --- Fungsi 2: Simulasi Analisis Wajah ---
    analyzeButton.addEventListener('click', () => {
        if (!stream) {
            alert("Silakan aktifkan kamera terlebih dahulu.");
            return;
        }

        const shapes = ['Oval', 'Bulat', 'Kotak', 'Hati (Heart-Shaped)', 'Intan (Diamond)'];
        
        // Pilih bentuk muka secara acak untuk simulasi
        const randomShape = shapes[Math.floor(Math.random() * shapes.length)];
        
        let recommendation;
        let imageFileName;

        // Tentukan rekomendasi dan nama file gambar berdasarkan bentuk muka
        switch (randomShape) {
            case 'Oval':
                recommendation = 'Hampir semua frame cocok, terutama frame Geometris, Kotak, atau bentuk Wayfarer.';
                imageFileName = imageMap.Oval;
                break;
            case 'Bulat':
                recommendation = 'Frame Sudut Tajam (Kotak atau Persegi Panjang) untuk memberikan kontras dan memperpanjang wajah.';
                imageFileName = imageMap.Bulat;
                break;
            case 'Kotak':
                recommendation = 'Frame Bulat, Oval, atau Cat-Eye untuk melembutkan garis wajah yang tegas.';
                imageFileName = imageMap.Kotak;
                break;
            case 'Hati (Heart-Shaped)':
                recommendation = 'Frame yang lebar di bagian bawah (seperti Aviator atau Wayfarer ringan) atau frame tanpa bingkai (rimless).';
                imageFileName = imageMap['Hati (Heart-Shaped)'];
                break;
            case 'Intan (Diamond)':
                recommendation = 'Frame Cat-Eye atau Oval dengan bingkai yang menonjol di bagian alis untuk menyeimbangkan tulang pipi yang lebar.';
                imageFileName = imageMap['Intan (Diamond)'];
                break;
            default:
                recommendation = 'Frame Bulat atau Kotak Klasik.';
                imageFileName = imageMap.Default;
                break;
        }

        // Tampilkan hasil simulasi
        faceShapeResult.textContent = randomShape;
        frameRecResult.textContent = recommendation;
        
        // Tambahan: Update sumber gambar
        frameImage.src = imageFileName;

        alert(`Analisis selesai! Bentuk wajah dideteksi sebagai ${randomShape}.`);
    });
});