import { useState } from 'react';
import Head from 'next/head'; // Diimpor untuk mengubah judul tab browser

export default function Home() {
  const [tiktokUrl, setTiktokUrl] = useState('');
  const [videoData, setVideoData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    if (!tiktokUrl) return;
    setLoading(true);
    setVideoData(null);

    try {
      // Mengirim request dengan format JSON string yang sangat bersih
      const res = await fetch('/api/tiktok', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ url: tiktokUrl.trim() }),
      });
      
      const data = await res.json();
      
      if (res.ok && data.videoUrl) {
        setVideoData(data);
      } else {
        alert(data.error || "Video tidak ditemukan atau bersifat privat.");
      }
    } catch (err) {
      alert("Terjadi masalah saat menghubungi server lokal.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-teal-400 to-blue-500 flex flex-col items-center justify-center p-4">
      
      {/* Pengaturan Judul Tab Browser */}
      <Head>
        <title>TikTok Downloader - Download Video Tanpa Watermark</title>
        <meta name="description" content="Aplikasi download video TikTok tanpa watermark gratis" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-8 text-center">
        {/* PERBAIKAN: Mengubah nama aplikasi di tampilan utama */}
        <h1 className="text-4xl font-extrabold text-gray-800 mb-2">TikTok Downloader</h1>
        <p className="text-gray-500 mb-6">Download Video TikTok Tanpa Watermark secara Gratis</p>

        {/* Kotak Input Tautan */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input 
            type="text" 
            placeholder="Tempel tautan TikTok di sini..." 
            className="flex-1 p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-teal-500 text-lg text-gray-700"
            value={tiktokUrl}
            onChange={(e) => setTiktokUrl(e.target.value)}
          />
          <button 
            onClick={handleDownload}
            disabled={loading}
            className="bg-teal-500 hover:bg-teal-600 text-white font-bold px-8 py-4 rounded-xl text-lg transition duration-200 shadow-md disabled:opacity-50"
          >
            {loading ? 'Memproses...' : 'Download'}
          </button>
        </div>

        {/* Hasil Tautan Download Unduhan */}
        {videoData && (
          <div className="mt-8 p-6 bg-teal-50 rounded-xl border border-teal-200 flex flex-col items-center">
            <h3 className="font-bold text-gray-700 mb-4">{videoData.title}</h3>
            <a 
              href={videoData.videoUrl} 
              target="_blank"
              rel="noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3 rounded-lg shadow transition text-lg"
              download
            >
              📥 Simpan Video (No Watermark)
            </a>
          </div>
        )}
      </div>
    </div>
  );
}