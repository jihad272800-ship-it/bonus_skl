// ============================================================
// 📌 DAILY MOOD TRACKER — Proyek Mini ReactJS untuk Pemula
// ============================================================

import { useState } from "react";

// ============================================================
// 🎨 STYLE OBJEK — CSS-in-JS
// ============================================================

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #fdf6ec 0%, #fce8d5 50%, #f5d5c0 100%)",
    fontFamily: "'Georgia', serif",
    padding: "24px 16px 60px",
    boxSizing: "border-box",
  },
  card: {
    maxWidth: "580px",
    margin: "0 auto",
    background: "#fffdf9",
    borderRadius: "24px",
    boxShadow: "0 8px 40px rgba(180,120,80,0.13)",
    overflow: "hidden",
    border: "1.5px solid #f0ddd0",
  },
  header: {
    background: "linear-gradient(135deg, #e8855a 0%, #d4604a 100%)",
    padding: "32px 32px 24px",
    textAlign: "center",
  },
  headerTitle: {
    color: "#fff",
    fontSize: "26px",
    fontWeight: "bold",
    margin: "0 0 6px",
    textShadow: "0 2px 8px rgba(0,0,0,0.15)",
  },
  headerSubtitle: {
    color: "rgba(255,255,255,0.85)",
    fontSize: "14px",
    margin: 0,
    fontStyle: "italic",
  },
  body: {
    padding: "28px 28px 24px",
  },
  sectionLabel: {
    fontSize: "13px",
    fontWeight: "bold",
    color: "#b5693a",
    textTransform: "uppercase",
    letterSpacing: "1.2px",
    marginBottom: "12px",
    display: "block",
  },
  moodRow: {
    display: "flex",
    gap: "12px",
    marginBottom: "24px",
    flexWrap: "wrap",
  },
  textarea: {
    width: "100%",
    minHeight: "100px",
    padding: "14px",
    borderRadius: "12px",
    border: "1.5px solid #f0ddd0",
    background: "#fff9f5",
    fontSize: "15px",
    fontFamily: "'Georgia', serif",
    color: "#5a3a2a",
    resize: "vertical",
    outline: "none",
    boxSizing: "border-box",
    lineHeight: "1.6",
  },
  moodDisplay: {
    borderRadius: "16px",
    padding: "20px",
    textAlign: "center",
    marginBottom: "24px",
    transition: "background 0.4s",
  },
  moodEmojiBesar: {
    fontSize: "64px",
    display: "block",
    marginBottom: "8px",
    lineHeight: 1,
  },
  moodNama: {
    fontSize: "20px",
    fontWeight: "bold",
    marginBottom: "6px",
  },
  moodPesan: {
    fontSize: "14px",
    fontStyle: "italic",
    lineHeight: "1.5",
    opacity: 0.85,
  },
  tombolSimpan: {
    display: "block",
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(135deg, #e8855a, #d4604a)",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "16px",
    transition: "opacity 0.2s, transform 0.1s",
    boxShadow: "0 4px 16px rgba(212,96,74,0.25)",
  },
  divider: {
    border: "none",
    borderTop: "1.5px solid #f0ddd0",
    margin: "28px 0",
  },
  riwayatHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
    flexWrap: "wrap",
    gap: "8px",
  },
  riwayatItem: {
    background: "#fff9f5",
    border: "1.5px solid #f0ddd0",
    borderRadius: "14px",
    padding: "16px",
    marginBottom: "12px",
    display: "flex",
    gap: "14px",
    alignItems: "flex-start",
  },
  riwayatEmoji: {
    fontSize: "36px",
    lineHeight: 1,
    flexShrink: 0,
  },
  riwayatNama: {
    fontWeight: "bold",
    color: "#5a3a2a",
    fontSize: "15px",
    marginBottom: "4px",
  },
  riwayatCatatan: {
    color: "#7a5a48",
    fontSize: "14px",
    marginBottom: "6px",
    lineHeight: "1.5",
    fontStyle: "italic",
  },
  riwayatWaktu: {
    fontSize: "12px",
    color: "#b5a09a",
  },
  kosong: {
    textAlign: "center",
    color: "#c0a898",
    fontSize: "14px",
    padding: "24px 0",
    fontStyle: "italic",
  },
  tombolKecil: {
    padding: "8px 16px",
    borderRadius: "8px",
    border: "1.5px solid",
    fontSize: "13px",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "opacity 0.2s",
  },
};

// ============================================================
// 📦 DATA MOOD
// ============================================================

const daftarMood = [
  {
    id: "senang",
    nama: "Senang",
    emoji: "😊",
    pesan: "Hari ini luar biasa! Tetap semangat dan terus berkarya.",
    warnaBg: "#fff7e0",
    warnaTeks: "#a07020",
    warnaBorder: "#f5d880",
  },
  {
    id: "biasa",
    nama: "Biasa",
    emoji: "😐",
    pesan: "Hari yang biasa tetap bisa menjadi hari yang produktif.",
    warnaBg: "#f0f4ff",
    warnaTeks: "#4060b0",
    warnaBorder: "#bbd0ff",
  },
  {
    id: "sedih",
    nama: "Sedih",
    emoji: "😭",
    pesan: "Tidak apa-apa merasa sedih. Tetap kuat dan jangan menyerah.",
    warnaBg: "#f5f0ff",
    warnaTeks: "#7040b0",
    warnaBorder: "#d0b0ff",
  },
];

// ============================================================
// ⚛️ KOMPONEN UTAMA
// ============================================================

export default function App() {

  // STATE
  const [moodDipilih, setMoodDipilih] = useState(null);
  const [catatan, setCatatan] = useState("");
  const [riwayat, setRiwayat] = useState([]);

  // Cari objek mood yang sedang dipilih
  const moodObj = daftarMood.find((m) => m.id === moodDipilih);

  // ============================================================
  // 💾 FUNGSI: simpanMood
  // ============================================================
  function simpanMood() {
    if (!moodDipilih) {
      alert("Silakan pilih mood terlebih dahulu! 😊");
      return;
    }

    const sekarang = new Date();
    const tanggalFormatted = sekarang.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const waktuFormatted = sekarang.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const dataBaru = {
      id: sekarang.getTime(),
      moodId: moodDipilih,
      nama: moodObj.nama,
      emoji: moodObj.emoji,
      catatan: catatan.trim(),
      waktu: `${tanggalFormatted} - ${waktuFormatted}`,
    };

    setRiwayat([dataBaru, ...riwayat]);
    setCatatan("");
  }

  // ============================================================
  // 📥 FUNGSI: downloadRiwayatMood
  // ============================================================
  function downloadRiwayatMood() {
    if (riwayat.length === 0) {
      alert("Belum ada riwayat mood untuk diunduh! 📋");
      return;
    }

    // Buat isi file TXT
    let isiFile = "=================================\n";
    isiFile += "DAILY MOOD TRACKER\n";
    isiFile += "=================================\n\n";

    riwayat.forEach((item) => {
      isiFile += `Tanggal: ${item.waktu}\n`;
      isiFile += `Mood: ${item.nama} ${item.emoji}\n`;
      isiFile += `Catatan: ${item.catatan || "(tidak ada catatan)"}\n`;
      isiFile += "\n---------------------------------\n\n";
    });

    // Buat Blob dan download
    const blob = new Blob([isiFile], { type: "text/plain" });
    const urlSementara = URL.createObjectURL(blob);
    const elemenLink = document.createElement("a");
    elemenLink.href = urlSementara;
    elemenLink.download = "riwayat-mood.txt";
    elemenLink.click();
    URL.revokeObjectURL(urlSementara);
  }

  // ============================================================
  // 🔄 FUNGSI: resetData
  // ============================================================
  function resetData() {
    const konfirmasi = window.confirm(
      "Yakin ingin menghapus semua data?"
    );
    if (!konfirmasi) return;

    setMoodDipilih(null);
    setCatatan("");
    setRiwayat([]);
  }

  // ============================================================
  // 🖼️ RENDER
  // ============================================================
  return (
    <div style={styles.page}>
      <div style={styles.card}>

        {/* HEADER */}
        <div style={styles.header}>
          <h1 style={styles.headerTitle}>📔 Daily Mood Tracker</h1>
          <p style={styles.headerSubtitle}>Catat perasaanmu setiap hari</p>
        </div>

        <div style={styles.body}>

          {/* PILIH MOOD */}
          <span style={styles.sectionLabel}>✨ Bagaimana perasaanmu hari ini?</span>
          <div style={styles.moodRow}>
            {daftarMood.map((mood) => {
              const sedangDipilih = moodDipilih === mood.id;
              return (
                <button
                  key={mood.id}
                  onClick={() => setMoodDipilih(mood.id)}
                  style={{
                    flex: 1,
                    minWidth: "100px",
                    padding: "12px 8px",
                    borderRadius: "12px",
                    border: `2px solid ${sedangDipilih ? mood.warnaBorder : "#f0ddd0"}`,
                    background: sedangDipilih ? mood.warnaBg : "#fff9f5",
                    cursor: "pointer",
                    fontSize: "14px",
                    fontWeight: sedangDipilih ? "bold" : "normal",
                    color: sedangDipilih ? mood.warnaTeks : "#8a6a58",
                    transition: "all 0.2s",
                    transform: sedangDipilih ? "scale(1.04)" : "scale(1)",
                    boxShadow: sedangDipilih ? `0 4px 16px ${mood.warnaBorder}88` : "none",
                  }}
                >
                  <div style={{ fontSize: "28px", marginBottom: "4px" }}>
                    {mood.emoji}
                  </div>
                  {mood.nama}
                </button>
              );
            })}
          </div>

          {/* TAMPILAN MOOD TERPILIH */}
          {moodObj && (
            <div
              style={{
                ...styles.moodDisplay,
                background: moodObj.warnaBg,
                border: `1.5px solid ${moodObj.warnaBorder}`,
              }}
            >
              <span style={styles.moodEmojiBesar}>{moodObj.emoji}</span>
              <div style={{ ...styles.moodNama, color: moodObj.warnaTeks }}>
                {moodObj.nama}
              </div>
              <div style={{ ...styles.moodPesan, color: moodObj.warnaTeks }}>
                {moodObj.pesan}
              </div>
            </div>
          )}

          {/* CATATAN HARIAN */}
          <span style={styles.sectionLabel}>📝 Catatan Harian</span>
          <textarea
            style={styles.textarea}
            placeholder="Ceritakan harimu di sini... (opsional)"
            value={catatan}
            onChange={(e) => setCatatan(e.target.value)}
          />

          {/* TOMBOL SIMPAN */}
          <button
            style={styles.tombolSimpan}
            onClick={simpanMood}
            onMouseOver={(e) => (e.target.style.opacity = "0.85")}
            onMouseOut={(e) => (e.target.style.opacity = "1")}
          >
            💾 Simpan Mood
          </button>

          <hr style={styles.divider} />

          {/* RIWAYAT MOOD */}
          <div style={styles.riwayatHeader}>
            <span style={{ ...styles.sectionLabel, margin: 0 }}>
              📋 Riwayat Mood ({riwayat.length})
            </span>
            {riwayat.length > 0 && (
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  style={{ ...styles.tombolKecil, borderColor: "#7a9a5a", color: "#7a9a5a", background: "#f5faf0" }}
                  onClick={downloadRiwayatMood}
                >
                  📥 Download .txt
                </button>
                <button
                  style={{ ...styles.tombolKecil, borderColor: "#d06060", color: "#d06060", background: "#fff5f5" }}
                  onClick={resetData}
                >
                  🔄 Reset Data
                </button>
              </div>
            )}
          </div>

          {riwayat.length === 0 ? (
            <p style={styles.kosong}>
              📭 Belum ada riwayat mood. Mulai simpan moodmu!
            </p>
          ) : (
            riwayat.map((item) => (
              <div key={item.id} style={styles.riwayatItem}>
                <span style={styles.riwayatEmoji}>{item.emoji}</span>
                <div>
                  <div style={styles.riwayatNama}>{item.nama}</div>
                  <div style={styles.riwayatCatatan}>
                    {item.catatan || "(tidak ada catatan)"}
                  </div>
                  <div style={styles.riwayatWaktu}>🕐 {item.waktu}</div>
                </div>
              </div>
            ))
          )}

        </div>
      </div>
    </div>
  );
}