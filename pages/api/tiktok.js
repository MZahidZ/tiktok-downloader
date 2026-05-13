export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Hanya menerima POST' });
  }

  try {
    let url = "";
    if (req.body) {
      if (typeof req.body === 'object') {
        url = req.body.url;
      } else if (typeof req.body === 'string') {
        try {
          const parsed = JSON.parse(req.body);
          url = parsed.url;
        } catch (e) {
          url = req.body;
        }
      }
    }

    if (!url || typeof url !== 'string' || !url.includes("tiktok.com")) {
      return res.status(400).json({ error: "Tautan TikTok tidak valid!" });
    }

    // Menggunakan API publik TikWM langsung yang super stabil tanpa RapidAPI Key
    const response = await fetch('https://www.tikwm.com/api/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        url: url,
        hd: '1' // Mengambil kualitas HD jika tersedia
      })
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: "Gagal terhubung ke server video." });
    }

    const result = await response.json();

    // Membaca struktur data bawaan TikWM API
    if (result && result.data) {
      const videoUrl = result.data.play; // Link video tanpa watermark
      const title = result.data.title || "Video TikTok";
      
      return res.status(200).json({ title, videoUrl });
    } else {
      return res.status(400).json({ error: result.msg || "Video tidak ditemukan atau privat." });
    }

  } catch (error) {
    console.error("Crash:", error.message);
    return res.status(500).json({ error: `Server crash: ${error.message}` });
  }
}