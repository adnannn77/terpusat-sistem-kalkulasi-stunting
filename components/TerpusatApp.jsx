"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import NotificationModal from "@/components/NotificationModal";
import ParallaxEffects from "@/components/ParallaxEffects";
import { hitungSkrining, eksporCsv } from "@/lib/anthro";
import {
  KOLABORATOR_KKNT,
  LEVEL_HASIL_SKRINING,
  GLOSARIUM_MEDIS,
  PANDUAN_GIZI_LOKAL,
  KONTAK_PUSKESMAS,
} from "@/lib/data";

const INITIAL_FORM = {
  namaAnak: "",
  gender: "L",
  usiaBulan: "0",
  tinggiCm: "",
  beratKg: "",
  lilaCm: "",
  riwayatBblr: false,
  asiEksklusif: false,
  airKarstKapur: false,
  jambanSehat: false,
};

export default function TerpusatApp() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [hasil, setHasil] = useState(null);
  const [daftarSesi, setDaftarSesi] = useState([]);
  const [notification, setNotification] = useState(null);

  function showNotif(judul, pesan, tipe = "info") {
    setNotification({ judul, pesan, tipe });
  }

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const usia = Number(form.usiaBulan);
    const tinggi = Number(form.tinggiCm);
    const berat = Number(form.beratKg);
    const lila = Number(form.lilaCm);

    if (!form.usiaBulan || Number.isNaN(usia) || usia < 0 || usia > 60) {
      showNotif(
        "Usia belum sesuai",
        "Masukkan usia anak antara 0 sampai 60 bulan agar dapat dihitung dengan standar WHO.",
        "peringatan"
      );
      return;
    }

    if (!form.tinggiCm || Number.isNaN(tinggi) || tinggi < 40 || tinggi > 130) {
      showNotif(
        "Tinggi badan belum lengkap",
        "Masukkan tinggi atau panjang badan anak antara 40 sampai 130 cm.",
        "peringatan"
      );
      return;
    }

    if (!form.beratKg || Number.isNaN(berat) || berat < 1.5 || berat > 35) {
      showNotif(
        "Berat badan belum lengkap",
        "Masukkan berat badan anak antara 1,5 sampai 35 kg.",
        "peringatan"
      );
      return;
    }

    if (!form.lilaCm || Number.isNaN(lila) || lila < 7 || lila > 25) {
      showNotif(
        "Ukuran LiLA belum sesuai",
        "Masukkan Lingkar Lengan Atas (LiLA) anak antara 7 sampai 25 cm.",
        "peringatan"
      );
      return;
    }

    const res = hitungSkrining({
      namaAnak: form.namaAnak,
      gender: form.gender,
      usiaBulan: usia,
      tinggiCm: tinggi,
      beratKg: berat,
      lilaCm: lila,
      riwayatBblr: form.riwayatBblr,
      asiEksklusif: form.asiEksklusif,
      airKarstKapur: form.airKarstKapur,
      jambanSehat: form.jambanSehat,
    });

    setHasil(res);
    setDaftarSesi((prev) => [res, ...prev]);

    const tipeNotif =
      res.tone === "tinggi"
        ? "bahaya"
        : res.tone === "waspada"
          ? "peringatan"
          : "sukses";

    showNotif(
      `Status: ${res.statusRisiko}`,
      `Z-Score TB/U ${res.zscoreTb > 0 ? "+" : ""}${res.zscoreTb} SD (${res.kategoriZscore}). ${res.artiZscore}`,
      tipeNotif
    );
  }

  function handleResetForm() {
    setForm(INITIAL_FORM);
    setHasil(null);
    showNotif(
      "Formulir dikosongkan",
      "Anda dapat memasukkan data pengukuran anak baru untuk pengecekan berikutnya.",
      "info"
    );
  }

  function handleExportCsv() {
    if (daftarSesi.length === 0) {
      showNotif(
        "Belum ada hasil pengecekan",
        "Lakukan minimal satu kali kalkulasi skrining terlebih dahulu sebelum mengunduh file CSV.",
        "peringatan"
      );
      return;
    }

    eksporCsv(daftarSesi);
    showNotif(
      "File CSV berhasil diunduh",
      "Kolom Tinggi Badan (cm) dan Berat Badan (kg) sudah dipisahkan agar rapi saat dibuka di Excel.",
      "sukses"
    );
  }

  function handleClearSession() {
    if (daftarSesi.length === 0) return;
    setDaftarSesi([]);
    showNotif(
      "Daftar sesi dibersihkan",
      "Seluruh hasil pengecekan sementara di halaman ini telah dihapus. Sistem tidak menyimpan data ke server.",
      "info"
    );
  }

  return (
    <>
      <ParallaxEffects />
      <Navbar />

      <main>
        {/* Hero */}
        <section id="beranda" className="hero-section">
          <div className="container">
            <div className="hero-top">
              <div>
                <h1 className="hero-title">
                  Tumbuh Emas Rutin Pantau Usia Sehat Anak Tepus
                </h1>
                <p className="hero-subtitle">
                  <strong>TERPUSAT</strong> membantu orang tua, pengasuh, dan kader
                  Posyandu di Kapanewon Tepus mengecek tumbuh kembang balita usia 0
                  sampai 60 bulan berdasarkan standar WHO, lengkap dengan arti
                  sederhana istilah medis dan langkah mitigasi gizi.
                </p>

                <div className="hero-cta-row">
                  <a href="#skrining" className="btn-pill btn-primary">
                    Mulai Cek Tumbuh Kembang
                  </a>
                  <a href="#istilah-medis" className="btn-pill btn-surface">
                    Pahami Istilah Medis
                  </a>
                </div>

                <p className="hero-note">
                  Khusus wilayah Kapanewon Tepus, Gunungkidul. Fokus kalkulasi
                  cepat dan informasi kesehatan tanpa menyimpan data pribadi ke
                  server.
                </p>
              </div>

              <div className="hero-photo-wrap parallax-frame">
                <img
                  src="/assets/hero-posyandu.jpg"
                  alt="Pemantauan kesehatan dan pengukuran tumbuh kembang balita"
                  width={640}
                  height={480}
                  fetchPriority="high"
                  data-parallax-speed="-0.11"
                  className="hero-photo parallax-media"
                />
              </div>
            </div>

            <div className="pillars-grid" aria-label="Empat fungsi utama TERPUSAT">
              <article className="pillar-card mint">
                <span className="pillar-badge">Untuk Umum</span>
                <h2>Kalkulasi Cepat</h2>
                <p>
                  Dapat dipakai langsung oleh orang tua di rumah maupun kader
                  saat layanan Posyandu berlangsung.
                </p>
              </article>

              <article className="pillar-card sky">
                <span className="pillar-badge">Bahasa Jelas</span>
                <h2>Arti Sederhana</h2>
                <p>
                  Istilah medis seperti Z-Score TB/U dan LiLA tetap dipakai dan
                  dijelaskan maknanya dengan bahasa sehari-hari.
                </p>
              </article>

              <article className="pillar-card butter">
                <span className="pillar-badge">Tanpa Server</span>
                <h2>Privasi Terjaga</h2>
                <p>
                  Perhitungan berjalan di perangkat Anda. Hasil dapat diunduh
                  sebagai file CSV/Excel dengan kolom TB dan BB terpisah.
                </p>
              </article>

              <article className="pillar-card blush">
                <span className="pillar-badge">Rujukan Resmi</span>
                <h2>Mitigasi Tepus</h2>
                <p>
                  Dilengkapi saran gizi lokal pesisir Tepus serta kontak UPT
                  Puskesmas Tepus I dan Tepus II.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Kalkulator Skrining */}
        <section id="skrining" className="section-space">
          <div className="container">
            <div className="section-slab mint" data-8b-motion="swell" data-8b-enter="92">
              <div className="section-header">
                <h2>Cek Tumbuh Kembang Balita</h2>
                <p>
                  Masukkan hasil pengukuran tinggi badan, berat badan, dan
                  lingkar lengan atas anak. Hasil akan menampilkan status risiko
                  serta langkah awal yang bisa dilakukan keluarga.
                </p>
              </div>

              <div className="calc-layout">
                <form className="form-card" onSubmit={handleSubmit} noValidate>
                  <div className="form-grid">
                    <div className="field full">
                      <label htmlFor="nama-anak">Nama anak (opsional)</label>
                      <input
                        id="nama-anak"
                        type="text"
                        className="input-field"
                        placeholder="Boleh dikosongkan jika hanya ingin menghitung"
                        value={form.namaAnak}
                        onChange={(e) => handleChange("namaAnak", e.target.value)}
                      />
                    </div>

                    <div className="field full">
                      <label>Jenis kelamin</label>
                      <div className="gender-group" role="group" aria-label="Pilih jenis kelamin">
                        <button
                          type="button"
                          className={`gender-pill ${form.gender === "L" ? "active" : ""}`}
                          aria-pressed={form.gender === "L"}
                          onClick={() => handleChange("gender", "L")}
                        >
                          Laki-laki (L)
                        </button>
                        <button
                          type="button"
                          className={`gender-pill ${form.gender === "P" ? "active" : ""}`}
                          aria-pressed={form.gender === "P"}
                          onClick={() => handleChange("gender", "P")}
                        >
                          Perempuan (P)
                        </button>
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="usia-bulan">Usia anak (bulan)</label>
                      <input
                        id="usia-bulan"
                        type="number"
                        min="0"
                        max="60"
                        step="1"
                        className="input-field"
                        placeholder="0 sampai 60"
                        value={form.usiaBulan}
                        onChange={(e) => handleChange("usiaBulan", e.target.value)}
                      />
                      <span className="field-hint">Rentang balita: 0 sampai 60 bulan.</span>
                    </div>

                    <div className="field">
                      <label htmlFor="tinggi-cm">Tinggi / Panjang Badan (cm)</label>
                      <input
                        id="tinggi-cm"
                        type="number"
                        min="40"
                        max="130"
                        step="0.1"
                        className="input-field"
                        placeholder="Contoh: 85.5"
                        value={form.tinggiCm}
                        onChange={(e) => handleChange("tinggiCm", e.target.value)}
                      />
                      <span className="field-hint">Diukur dalam satuan sentimeter (cm).</span>
                    </div>

                    <div className="field">
                      <label htmlFor="berat-kg">Berat Badan (kg)</label>
                      <input
                        id="berat-kg"
                        type="number"
                        min="1.5"
                        max="35"
                        step="0.1"
                        className="input-field"
                        placeholder="Contoh: 11.2"
                        value={form.beratKg}
                        onChange={(e) => handleChange("beratKg", e.target.value)}
                      />
                      <span className="field-hint">Diukur dalam satuan kilogram (kg).</span>
                    </div>

                    <div className="field">
                      <label htmlFor="lila-cm">LiLA (cm)</label>
                      <input
                        id="lila-cm"
                        type="number"
                        min="7"
                        max="25"
                        step="0.1"
                        className="input-field"
                        placeholder="Contoh: 13.5"
                        value={form.lilaCm}
                        onChange={(e) => handleChange("lilaCm", e.target.value)}
                      />
                      <span className="field-hint">
                        Arti sederhana: lingkar lengan atas anak untuk melihat
                        kecukupan gizi.
                      </span>
                    </div>

                    <div className="field full">
                      <label>Faktor pendukung kesehatan dan lingkungan</label>
                      <div className="toggle-list">
                        <label className="toggle-item" htmlFor="chk-bblr">
                          <input
                            id="chk-bblr"
                            type="checkbox"
                            checked={form.riwayatBblr}
                            onChange={(e) =>
                              handleChange("riwayatBblr", e.target.checked)
                            }
                          />
                          <span className="toggle-text">
                            <strong>Riwayat BBLR (Berat Badan Lahir Rendah)</strong>
                            <span>Centang bila bayi lahir dengan berat kurang dari 2,5 kg.</span>
                          </span>
                        </label>

                        <label className="toggle-item" htmlFor="chk-asi">
                          <input
                            id="chk-asi"
                            type="checkbox"
                            checked={form.asiEksklusif}
                            onChange={(e) =>
                              handleChange("asiEksklusif", e.target.checked)
                            }
                          />
                          <span className="toggle-text">
                            <strong>ASI Eksklusif 6 bulan pertama</strong>
                            <span>Centang bila anak hanya mendapat ASI selama 0 sampai 6 bulan.</span>
                          </span>
                        </label>

                        <label className="toggle-item" htmlFor="chk-karst">
                          <input
                            id="chk-karst"
                            type="checkbox"
                            checked={form.airKarstKapur}
                            onChange={(e) =>
                              handleChange("airKarstKapur", e.target.checked)
                            }
                          />
                          <span className="toggle-text">
                            <strong>Sumber air minum dari sumur karst kapur</strong>
                            <span>Centang bila air rumah tangga berpotensi mengandung endapan kapur.</span>
                          </span>
                        </label>

                        <label className="toggle-item" htmlFor="chk-jamban">
                          <input
                            id="chk-jamban"
                            type="checkbox"
                            checked={form.jambanSehat}
                            onChange={(e) =>
                              handleChange("jambanSehat", e.target.checked)
                            }
                          />
                          <span className="toggle-text">
                            <strong>Menggunakan jamban sehat tertutup</strong>
                            <span>Saluran pembuangan bersih dan tidak mencemari sumber air sekitar.</span>
                          </span>
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="btn-pill btn-primary">
                      Hitung Status Pertumbuhan
                    </button>
                    <button
                      type="button"
                      className="btn-pill btn-surface"
                      onClick={handleResetForm}
                    >
                      Kosongkan Form
                    </button>
                  </div>
                </form>

                <div className="result-card" aria-live="polite">
                  {!hasil ? (
                    <div className="result-empty">
                      <h3>Hasil skrining akan tampil di sini</h3>
                      <p>
                        Isi formulir di samping lalu tekan{" "}
                        <strong>Hitung Status Pertumbuhan</strong>. Anda akan
                        mendapat angka Z-Score TB/U, status LiLA, arti
                        sederhananya, serta saran mitigasi gizi yang relevan.
                      </p>
                      <p>
                        Catatan medis: hasil ini merupakan skrining awal
                        informatif, bukan pengganti diagnosis dokter atau bidan.
                      </p>
                    </div>
                  ) : (
                    <div>
                      <div className={`status-banner ${hasil.tone}`}>
                        <span className="status-banner-label">
                          {hasil.namaAnak} ({hasil.gender === "L" ? "Laki-laki" : "Perempuan"},{" "}
                          {hasil.usiaBulan} bulan)
                        </span>
                        <h3>{hasil.statusRisiko}</h3>
                        <p>{hasil.ringkasan}</p>
                      </div>

                      <div className="metrics-grid">
                        <div className="metric-box">
                          <span className="label">Z-Score TB/U</span>
                          <div className="value">
                            {hasil.zscoreTb > 0 ? "+" : ""}
                            {hasil.zscoreTb.toFixed(2)} SD
                          </div>
                          <p className="plain">
                            <strong>{hasil.kategoriZscore}.</strong>{" "}
                            {hasil.artiZscore}
                          </p>
                        </div>

                        <div className="metric-box">
                          <span className="label">LiLA (Lingkar Lengan Atas)</span>
                          <div className="value">{hasil.lilaCm.toFixed(1)} cm</div>
                          <p className="plain">
                            <strong>{hasil.statusLila}.</strong> {hasil.artiLila}
                          </p>
                        </div>

                        <div className="metric-box">
                          <span className="label">Tinggi Badan (TB)</span>
                          <div className="value">{hasil.tinggiCm.toFixed(1)} cm</div>
                          <p className="plain">
                            Standar rata-rata WHO seusia: {hasil.medianWho} cm.
                          </p>
                        </div>

                        <div className="metric-box">
                          <span className="label">Berat Badan (BB)</span>
                          <div className="value">{hasil.beratKg.toFixed(1)} kg</div>
                          <p className="plain">
                            Dicatat terpisah dari tinggi badan agar mudah dibaca
                            di Excel/CSV.
                          </p>
                        </div>
                      </div>

                      <div className="rule-box">
                        <strong>Dasar penentuan hasil:</strong> {hasil.decisionRule}
                      </div>

                      <h4 style={{ marginBottom: 10, fontSize: 18 }}>
                        Langkah mitigasi dan saran gizi
                      </h4>
                      <ul className="mitigation-list">
                        {hasil.rekomendasi.map((item) => (
                          <li key={item.judul}>
                            <strong>{item.judul}</strong>
                            <span>{item.isi}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="print-action-row no-print" style={{ marginTop: 18 }}>
                        <button
                          type="button"
                          className="btn-pill btn-secondary"
                          onClick={() => window.print()}
                        >
                          Cetak / Simpan PDF
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Temporary in-memory list for CSV/Excel export */}
              <div className="session-wrap">
                <div className="session-head">
                  <div>
                    <h3>Hasil Pengecekan Sesi Ini</h3>
                    <p>
                      Hanya tampil sementara selama halaman dibuka (tidak disimpan
                      di server atau penyimpanan lokal). Kolom Tinggi Badan dan
                      Berat Badan dipisahkan agar rapi saat diunduh ke Excel/CSV.
                    </p>
                  </div>
                  <div className="session-actions no-print">
                    <button
                      type="button"
                      className="btn-pill btn-primary"
                      onClick={handleExportCsv}
                    >
                      Unduh CSV / Excel
                    </button>
                    {daftarSesi.length > 0 && (
                      <button
                        type="button"
                        className="btn-pill btn-secondary"
                        onClick={() => window.print()}
                      >
                        Cetak / Simpan PDF
                      </button>
                    )}
                    {daftarSesi.length > 0 && (
                      <button
                        type="button"
                        className="btn-pill btn-danger"
                        onClick={handleClearSession}
                      >
                        Bersihkan Daftar
                      </button>
                    )}
                  </div>
                </div>

                {daftarSesi.length === 0 ? (
                  <p style={{ color: "var(--caption)", fontSize: 15 }}>
                    Belum ada hasil pengecekan pada sesi ini. Hitung minimal satu
                    data balita di atas untuk memunculkan tabel dan mengunduh file
                    CSV.
                  </p>
                ) : (
                  <div className="table-scroll">
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>Nama Anak</th>
                          <th>JK</th>
                          <th>Usia (Bln)</th>
                          <th>Tinggi Badan (cm)</th>
                          <th>Berat Badan (kg)</th>
                          <th>LiLA (cm)</th>
                          <th>Z-Score TB/U</th>
                          <th>Status Risiko</th>
                        </tr>
                      </thead>
                      <tbody>
                        {daftarSesi.map((row, idx) => (
                          <tr key={`${row.namaAnak}-${idx}`}>
                            <td>{row.namaAnak}</td>
                            <td>{row.gender}</td>
                            <td>{row.usiaBulan}</td>
                            <td>{row.tinggiCm.toFixed(1)}</td>
                            <td>{row.beratKg.toFixed(1)}</td>
                            <td>{row.lilaCm.toFixed(1)}</td>
                            <td>
                              {row.zscoreTb > 0 ? "+" : ""}
                              {row.zscoreTb.toFixed(2)} SD
                            </td>
                            <td>
                              <span className={`status-chip ${row.tone}`}>
                                {row.statusRisiko}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Level Hasil Skrining */}
        <section id="level-skrining" className="section-space no-print">
          <div className="container">
            <div className="section-slab surface" data-8b-motion="swell" data-8b-enter="90">
              <div className="section-header">
                <h2>Arti Level Hasil Skrining</h2>
                <p>
                  Hasil kalkulasi dibagi menjadi 3 tingkat risiko agar orang tua
                  dan kader Posyandu mudah memahami kondisi anak serta langkah
                  tindak lanjut yang perlu dilakukan.
                </p>
              </div>

              <div className="levels-grid">
                {LEVEL_HASIL_SKRINING.map((item) => (
                  <article
                    key={item.level}
                    className={`level-card ${item.tone}`}
                    data-8b-motion="press"
                    data-8b-enter="90"
                  >
                    <div className="level-card-head">
                      <span className="level-step">{item.level}</span>
                      <span className={`status-chip ${item.tone}`}>
                        {item.status}
                      </span>
                    </div>
                    <p className="level-desc">{item.arti}</p>
                    <div className="level-meta">
                      <p>
                        <strong>Acuan:</strong> {item.kriteria}
                      </p>
                      <p>
                        <strong>Tindak lanjut:</strong> {item.tindakLanjut}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Panduan Gizi Lokal */}
        <section id="panduan-gizi" className="section-space">
          <div className="container">
            <div className="section-slab butter" data-8b-motion="swell" data-8b-enter="90">
              <div className="section-header">
                <h2>Panduan Gizi Lokal Kapanewon Tepus</h2>
                <p>
                  Pencegahan gagal tumbuh dapat dimulai dari dapur rumah dengan
                  bahan makanan yang mudah ditemukan di wilayah Tepus dan
                  pengolahan air minum yang bersih.
                </p>
              </div>

              <div className="nutrition-layout">
                <div className="nutrition-photo-frame parallax-frame">
                  <img
                    src="/assets/nutrition-local.jpg"
                    alt="Ilustrasi bahan pangan bergizi lokal untuk makanan pendamping anak"
                    width={640}
                    height={480}
                    data-parallax-speed="-0.09"
                    className="nutrition-photo parallax-media"
                  />
                </div>

                <div className="nutrition-cards">
                  {PANDUAN_GIZI_LOKAL.map((item) => (
                    <article key={item.judul} className="nutrition-item">
                      <span className={`nutrition-age ${item.warna}`}>
                        {item.usia}
                      </span>
                      <h3>{item.judul}</h3>
                      <p>{item.deskripsi}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Glosarium Medis Sederhana */}
        <section id="istilah-medis" className="section-space">
          <div className="container">
            <div className="section-slab sky" data-8b-motion="swell" data-8b-enter="90">
              <div className="section-header">
                <h2>Istilah Medis Posyandu & Arti Sederhananya</h2>
                <p>
                  Agar orang tua dan pengasuh mudah membaca hasil pemeriksaan
                  anak, istilah medis tetap ditampilkan bersama penjelasan yang
                  sederhana.
                </p>
              </div>

              <div className="glossary-grid">
                {GLOSARIUM_MEDIS.map((item) => (
                  <article
                    key={item.istilah}
                    className="glossary-card"
                    data-8b-motion="press"
                    data-8b-enter="90"
                  >
                    <span className={`glossary-term ${item.warna}`}>
                      {item.istilah}
                    </span>
                    <p>{item.artiSederhana}</p>
                    <p className="cara-baca">
                      <strong>Cara membaca:</strong> {item.caraBaca}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Kontak Puskesmas Kapanewon Tepus */}
        <section id="kontak" className="section-space">
          <div className="container">
            <div className="section-slab surface">
              <div className="section-header">
                <h2>Kontak Puskesmas Kapanewon Tepus</h2>
                <p>
                  Bila hasil skrining menunjukkan status waspada atau risiko
                  tinggi, segera konsultasikan dengan tenaga kesehatan resmi di
                  seluruh Puskesmas wilayah Kapanewon Tepus berikut ini.
                </p>
              </div>

              <div className="contacts-grid">
                {KONTAK_PUSKESMAS.map((pkm) => (
                  <article key={pkm.nama} className={`contact-card ${pkm.warna}`}>
                    <h3>{pkm.nama}</h3>

                    <div className="contact-row">
                      <strong>Alamat</strong>
                      <span>{pkm.wilayah}</span>
                    </div>

                    <div className="contact-row">
                      <strong>Telepon / Kontak</strong>
                      <span>{pkm.telepon}</span>
                    </div>

                    <div className="contact-row">
                      <strong>Informasi Layanan</strong>
                      <span>{pkm.layanan}</span>
                    </div>

                    <p style={{ fontSize: 14, color: "var(--ink)" }}>
                      {pkm.catatan}
                    </p>

                    <div className="contact-actions">
                      <a href={pkm.teleponHref} className="btn-pill btn-primary">
                        Hubungi {pkm.telepon}
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              <div className="scope-note">
                <strong>Batasan wilayah dan fungsi sistem:</strong> TERPUSAT
                dirancang khusus untuk layanan informasi kesehatan dan skrining
                awal balita (0 sampai 60 bulan) di wilayah Kapanewon Tepus,
                Kabupaten Gunungkidul. Untuk diagnosis resmi, penanganan medis,
                atau keadaan darurat, selalu rujuk ke UPT Puskesmas Tepus I, UPT
                Puskesmas Tepus II, atau Poskesdes/Pustu terdekat.
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <div>
              <div className="footer-wordmark" data-8b-motion="press" data-8b-enter="98">TERPUSAT</div>
              <p className="footer-desc">
                Tumbuh Emas Rutin Pantau Usia Sehat Anak Tepus. Kalkulator
                antropometri balita berbasis standar WHO dan informasi mitigasi
                gizi untuk masyarakat umum serta Posyandu di Kapanewon Tepus.
              </p>
            </div>

            <div className="footer-links">
              <a href="#beranda">Beranda</a>
              <a href="#skrining">Mulai Skrining</a>
              <a href="#panduan-gizi">Panduan Gizi</a>
              <a href="#istilah-medis">Istilah Medis</a>
              <a href="#kontak">Kontak</a>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-address">
              Kapanewon Tepus, Kabupaten Gunungkidul, Daerah Istimewa
              Yogyakarta. Fokus informasi medis dan kesehatan anak.
            </p>

            <div className="footer-ornament" aria-hidden="true">
              <span className="footer-ornament-cap">‹</span>
              <span className="footer-ornament-line" />
              <span className="footer-ornament-label">KKNT-39 UDB</span>
              <span className="footer-ornament-line" />
              <span className="footer-ornament-cap">›</span>
            </div>

            <div className="footer-meta-row">
              <div className="footer-copyright">
                © {new Date().getFullYear()} KKNT-39 UNIVERSITAS DUTA BANGSA.
              </div>

              <div className="footer-collaborators">
                <span className="footer-collab-label">KOLABORATOR:</span>
                <div className="footer-collab-links">
                  {KOLABORATOR_KKNT.map((item, idx) => (
                    <span key={item.nama} className="footer-collab-item">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {item.nama}
                      </a>
                      {idx < KOLABORATOR_KKNT.length - 1 && (
                        <span className="footer-collab-sep" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <NotificationModal
        notification={notification}
        onClose={() => setNotification(null)}
      />
    </>
  );
}
