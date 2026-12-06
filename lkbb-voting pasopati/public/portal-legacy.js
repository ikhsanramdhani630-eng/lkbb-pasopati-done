        (function () {
            "use strict";

            /* =========================================================
               0. PENYIMPANAN AMAN (SAFE STORAGE WRAPPER)
               ========================================================= */
            const memoryStoreFallback = {};
            const safeStore = {
                get: function (key) {
                    try {
                        return window.localStorage.getItem(key);
                    } catch (e) {
                        return Object.prototype.hasOwnProperty.call(memoryStoreFallback, key)
                            ? memoryStoreFallback[key]
                            : null;
                    }
                },
                set: function (key, val) {
                    try {
                        window.localStorage.setItem(key, val);
                    } catch (e) {
                        memoryStoreFallback[key] = String(val);
                    }
                },
                remove: function (key) {
                    try {
                        window.localStorage.removeItem(key);
                    } catch (e) {
                        delete memoryStoreFallback[key];
                    }
                }
            };

            /* =========================================================
               HELPER FORMAT CATATAN WAKTU TAMPIL PASUKAN
               ========================================================= */
            function getSchoolPerfTimeInfo(sc) {
                if (!sc) {
                    return { hasTime: false, min: "", sec: "", shortText: "Belum Diinput", printText: ".... Menit .... Detik" };
                }
                const hasMin = sc.perfMinutes !== undefined && sc.perfMinutes !== null && String(sc.perfMinutes).trim() !== "";
                const hasSec = sc.perfSeconds !== undefined && sc.perfSeconds !== null && String(sc.perfSeconds).trim() !== "";
                if (!hasMin && !hasSec) {
                    return { hasTime: false, min: "", sec: "", shortText: "Belum Diinput", printText: ".... Menit .... Detik" };
                }
                const m = String(Math.max(0, Math.min(59, Number(sc.perfMinutes) || 0))).padStart(2, "0");
                const s = String(Math.max(0, Math.min(59, Number(sc.perfSeconds) || 0))).padStart(2, "0");
                return {
                    hasTime: true,
                    min: m,
                    sec: s,
                    shortText: m + ":" + s,
                    printText: m + " Menit " + s + " Detik"
                };
            }

            /* =========================================================
               LOGO VEKTOR PRATAMA (TRI DHARMA VIDYA ABHINAYA) & PDF GENERATOR
               ========================================================= */
            const PRATAMA_LOGO_SVG =
                '<svg viewBox="0 0 240 240" width="60" height="60" xmlns="http://www.w3.org/2000/svg">' +
                    '<polygon points="120,10 226,88 185,216 55,216 14,88" fill="#FFFFFF" stroke="#000000" stroke-width="4.5"/>' +
                    '<polygon points="120,18 217,90 179,209 61,209 23,90" fill="none" stroke="#000000" stroke-width="2"/>' +
                    '<text x="120" y="64" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="22" fill="#000000" letter-spacing="0.8">PRATAMA</text>' +
                    /* Mahkota 5 titik permata sesuai logo asli */
                    '<path d="M107,84 L109,75 L114,80 L117,73 L120,79 L123,73 L126,80 L131,75 L133,84 Z" fill="#000000"/>' +
                    '<circle cx="109" cy="73" r="1.5" fill="#000000"/>' +
                    '<circle cx="117" cy="71" r="1.5" fill="#000000"/>' +
                    '<circle cx="120" cy="69" r="1.7" fill="#000000"/>' +
                    '<circle cx="123" cy="71" r="1.5" fill="#000000"/>' +
                    '<circle cx="131" cy="73" r="1.5" fill="#000000"/>' +
                    '<rect x="107" y="85.5" width="26" height="1.8" fill="#000000"/>' +
                    '<rect x="108.5" y="88.5" width="23" height="1.5" fill="#000000"/>' +
                    /* Elang Garudha PRATAMA Simetris */
                    '<path d="M120,96 C116.5,96 114,98.5 114,102 L108,104.5 L114,106.5 C113,115 115,127 120,141 C125,127 127,115 126,106.5 C126,100 123.5,96 120,96 Z" fill="#000000"/>' +
                    '<path d="M114,107 C96,95 75,81 58,69 C66,89 85,106 112,115 Z" fill="#000000"/>' +
                    '<path d="M113,115 C94,109 75,107 62,106 C74,116 92,120 113,122 Z" fill="#000000"/>' +
                    '<path d="M114,122 C100,124 87,129 77,136 C89,137 102,133 115,129 Z" fill="#000000"/>' +
                    '<path d="M126,107 C144,95 165,81 182,69 C174,89 155,106 128,115 Z" fill="#000000"/>' +
                    '<path d="M127,115 C146,109 165,107 178,106 C166,116 148,120 127,122 Z" fill="#000000"/>' +
                    '<path d="M126,122 C140,124 153,129 163,136 C151,137 138,133 125,129 Z" fill="#000000"/>' +
                    '<path d="M120,140 L108,163 L120,157 L132,163 Z" fill="#000000"/>' +
                    '<path d="M112,135 L98,153 L110,149 Z" fill="#000000"/>' +
                    '<path d="M128,135 L142,153 L130,149 Z" fill="#000000"/>' +
                    /* Rangkaian Padi Kiri & Kanan dengan bulir penuh */
                    '<path d="M117,183 C74,170 46,136 40,88" fill="none" stroke="#000000" stroke-width="2.2"/>' +
                    '<path d="M123,183 C166,170 194,136 200,88" fill="none" stroke="#000000" stroke-width="2.2"/>' +
                    '<g fill="#000000">' +
                        '<ellipse cx="106" cy="177" rx="7" ry="2.8" transform="rotate(22 106 177)"/>' +
                        '<ellipse cx="94" cy="171" rx="7" ry="2.8" transform="rotate(28 94 171)"/>' +
                        '<ellipse cx="82" cy="163" rx="7" ry="2.8" transform="rotate(35 82 163)"/>' +
                        '<ellipse cx="71" cy="153" rx="7" ry="2.8" transform="rotate(42 71 153)"/>' +
                        '<ellipse cx="61" cy="142" rx="7" ry="2.8" transform="rotate(49 61 142)"/>' +
                        '<ellipse cx="53" cy="130" rx="7" ry="2.8" transform="rotate(56 53 130)"/>' +
                        '<ellipse cx="47" cy="117" rx="7" ry="2.8" transform="rotate(63 47 117)"/>' +
                        '<ellipse cx="43" cy="103" rx="7" ry="2.8" transform="rotate(70 43 103)"/>' +
                        '<ellipse cx="40" cy="89" rx="6.5" ry="2.6" transform="rotate(78 40 89)"/>' +
                        '<ellipse cx="101" cy="183" rx="6.5" ry="2.6" transform="rotate(-12 101 183)"/>' +
                        '<ellipse cx="89" cy="178" rx="6.5" ry="2.6" transform="rotate(-6 89 178)"/>' +
                        '<ellipse cx="77" cy="170" rx="6.5" ry="2.6" transform="rotate(2 77 170)"/>' +
                        '<ellipse cx="65" cy="161" rx="6.5" ry="2.6" transform="rotate(10 65 161)"/>' +
                        '<ellipse cx="55" cy="150" rx="6.5" ry="2.6" transform="rotate(18 55 150)"/>' +
                        '<ellipse cx="46" cy="138" rx="6.5" ry="2.6" transform="rotate(26 46 138)"/>' +
                        '<ellipse cx="39" cy="125" rx="6.5" ry="2.6" transform="rotate(34 39 125)"/>' +
                        '<ellipse cx="34" cy="111" rx="6.5" ry="2.6" transform="rotate(42 34 111)"/>' +
                        '<ellipse cx="134" cy="177" rx="7" ry="2.8" transform="rotate(-22 134 177)"/>' +
                        '<ellipse cx="146" cy="171" rx="7" ry="2.8" transform="rotate(-28 146 171)"/>' +
                        '<ellipse cx="158" cy="163" rx="7" ry="2.8" transform="rotate(-35 158 163)"/>' +
                        '<ellipse cx="169" cy="153" rx="7" ry="2.8" transform="rotate(-42 169 153)"/>' +
                        '<ellipse cx="179" cy="142" rx="7" ry="2.8" transform="rotate(-49 179 142)"/>' +
                        '<ellipse cx="187" cy="130" rx="7" ry="2.8" transform="rotate(-56 187 130)"/>' +
                        '<ellipse cx="193" cy="117" rx="7" ry="2.8" transform="rotate(-63 193 117)"/>' +
                        '<ellipse cx="197" cy="103" rx="7" ry="2.8" transform="rotate(-70 197 103)"/>' +
                        '<ellipse cx="200" cy="89" rx="6.5" ry="2.6" transform="rotate(-78 200 89)"/>' +
                        '<ellipse cx="139" cy="183" rx="6.5" ry="2.6" transform="rotate(12 139 183)"/>' +
                        '<ellipse cx="151" cy="178" rx="6.5" ry="2.6" transform="rotate(6 151 178)"/>' +
                        '<ellipse cx="163" cy="170" rx="6.5" ry="2.6" transform="rotate(-2 163 170)"/>' +
                        '<ellipse cx="175" cy="161" rx="6.5" ry="2.6" transform="rotate(-10 175 161)"/>' +
                        '<ellipse cx="185" cy="150" rx="6.5" ry="2.6" transform="rotate(-18 185 150)"/>' +
                        '<ellipse cx="194" cy="138" rx="6.5" ry="2.6" transform="rotate(-26 194 138)"/>' +
                        '<ellipse cx="201" cy="125" rx="6.5" ry="2.6" transform="rotate(-34 201 125)"/>' +
                        '<ellipse cx="206" cy="111" rx="6.5" ry="2.6" transform="rotate(-42 206 111)"/>' +
                    '</g>' +
                    '<text x="120" y="198" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="9.6" fill="#000000" letter-spacing="0.5">TRI DHARMA VIDYA ABHINAYA</text>' +
                '</svg>';

            const PRATAMA_LOGO_IMAGE =
                '<img class="pdf-banner-logo-img" src="/assets/pratama-eagle-pentagon-badge.png" alt="Lambang Pratama">';

            /* =========================================================
               FORMAT LEMBAR CETAK & PDF 2-KOLOM FORMAL (PERSIS CONTOH PDF)
               ========================================================= */
            const SIGNATURE_LABELS = {
                juri1: "JURI PBB 1",
                juri2: "JURI PBB 2",
                varfor: "JURI VARFOR",
                kostum: "JURI KOSTUM",
                makeup: "JURI MAKE UP"
            };
            let activeReportSignatures = {};

            function schoolSignatureMap(schoolId) {
                const rec = juriRecords.find(function (r) { return r.schoolId === schoolId; });
                return rec && rec.signatures && typeof rec.signatures === "object" ? rec.signatures : {};
            }

            function signatureItemsHtml(signatures, variant) {
                const items = [];
                Object.keys(signatures || {}).forEach(function (key) {
                    const src = signatures[key];
                    if (typeof src !== "string" || src.indexOf("data:image") !== 0) return;
                    const label = SIGNATURE_LABELS[key] || key;
                    if (variant === "pdf") {
                        items.push(
                            '<div class="pdf-signature-item">' +
                                '<img src="' + src + '" alt="' + escapeHtml(label) + '">' +
                                '<span>' + escapeHtml(label) + '</span>' +
                            '</div>'
                        );
                    } else if (variant === "admin") {
                        items.push(
                            '<div>' +
                                '<img class="admin-signature-img" src="' + src + '" alt="' + escapeHtml(label) + '">' +
                                '<div class="admin-signature-label">' + escapeHtml(label) + '</div>' +
                            '</div>'
                        );
                    } else {
                        items.push(
                            '<div class="signature-chip">' +
                                '<div class="signature-chip-label">' + escapeHtml(label) + '</div>' +
                                '<img src="' + src + '" alt="' + escapeHtml(label) + '">' +
                            '</div>'
                        );
                    }
                });
                return items.join("");
            }

            function renderOfficialRekapSheet(sc) {
                const container = document.getElementById("officialRekapPrintSheet");
                if (!container || !sc) return;

                const timeInfo = getSchoolPerfTimeInfo(sc);
                const materiKey = sc.level === "SD" ? "SD" : "SMP_SMA";
                const pbbSections = JURI_MATERI[materiKey] || [];
                const pbbDetails = sc.details.PBB || [];
                const pbbByNo = {};
                pbbDetails.forEach(function (r) { pbbByNo[r.no] = r; });

                const secLetters = ["A", "B", "C", "D", "E", "F", "G"];
                let pbbSumJ1 = 0, pbbSumJ2 = 0, pbbSumTot = 0;
                let pbbBodyHtml = "";

                pbbSections.forEach(function (sec, sIdx) {
                    const letter = secLetters[sIdx] || "";
                    pbbBodyHtml +=
                        '<tr class="pdf-sec-row">' +
                            '<td class="pdf-num">' + (letter ? (letter + ".") : "") + '</td>' +
                            '<td colspan="4">' + escapeHtml(sec.sec) + '</td>' +
                        '</tr>';

                    sec.items.forEach(function (it, iIdx) {
                        const row = pbbByNo[it.no] || { j1: 0, j2: 0, score: 0 };
                        const j1 = Number(row.j1 !== undefined ? row.j1 : row.score) || 0;
                        const j2 = Number(row.j2 !== undefined ? row.j2 : 0) || 0;
                        const tot = Number(row.score !== undefined ? row.score : (j1 + j2)) || 0;
                        pbbSumJ1 += j1;
                        pbbSumJ2 += j2;
                        pbbSumTot += tot;

                        pbbBodyHtml +=
                            '<tr>' +
                                '<td class="pdf-num">' + (iIdx + 1) + '</td>' +
                                '<td style="text-transform:uppercase;">' + escapeHtml(it.name) + '</td>' +
                                '<td class="pdf-val">' + j1 + '</td>' +
                                '<td class="pdf-val">' + j2 + '</td>' +
                                '<td class="pdf-val">' + tot + '</td>' +
                            '</tr>';
                    });
                });

                pbbBodyHtml +=
                    '<tr class="pdf-sum-row">' +
                        '<td colspan="2" style="text-align:center;">JUMLAH</td>' +
                        '<td class="pdf-val">' + pbbSumJ1 + '</td>' +
                        '<td class="pdf-val">' + pbbSumJ2 + '</td>' +
                        '<td class="pdf-val">' + pbbSumTot + '</td>' +
                    '</tr>' +
                    '<tr class="pdf-tot-highlight">' +
                        '<td colspan="2" style="text-align:center;">JUMLAH TOTAL PBB</td>' +
                        '<td colspan="3" style="text-align:center;font-size:7pt;">' + pbbSumTot + '</td>' +
                    '</tr>';

                /* Kolom Kanan: Variasi & Formasi */
                const vfDetails = sc.details.VARFOR || [];
                const variasiItems = vfDetails.filter(function (r) { return r.no <= 7; });
                const formasiItems = vfDetails.filter(function (r) { return r.no >= 8; });
                let sumVariasi = 0, sumFormasi = 0;

                const variasiRowsHtml = variasiItems.map(function (r, idx) {
                    const val = Number(r.score) || 0;
                    sumVariasi += val;
                    const cleanName = String(r.name || "").replace(/^(VARIASI|FORMASI)\s*:\s*/i, "");
                    return '<tr><td class="pdf-num">' + (idx + 1) + '</td><td style="text-transform:uppercase;">' + escapeHtml(cleanName) + '</td><td class="pdf-val">' + val + '</td></tr>';
                }).join("");

                const formasiRowsHtml = formasiItems.map(function (r, idx) {
                    const val = Number(r.score) || 0;
                    sumFormasi += val;
                    const cleanName = String(r.name || "").replace(/^(VARIASI|FORMASI)\s*:\s*/i, "");
                    return '<tr><td class="pdf-num">' + (idx + 1) + '</td><td style="text-transform:uppercase;">' + escapeHtml(cleanName) + '</td><td class="pdf-val">' + val + '</td></tr>';
                }).join("");

                const sumVarforAll = sumVariasi + sumFormasi;

                /* Kostum */
                let sumKostum = 0;
                const kostumRowsHtml = (sc.details.KOSTUM || []).map(function (r, idx) {
                    const val = Number(r.score) || 0;
                    sumKostum += val;
                    return '<tr><td class="pdf-num">' + (idx + 1) + '</td><td style="text-transform:uppercase;">' + escapeHtml(r.name) + '</td><td class="pdf-val">' + val + '</td></tr>';
                }).join("");

                /* Make Up */
                let sumMakeup = 0;
                const makeupRowsHtml = (sc.details.MAKEUP || []).map(function (r, idx) {
                    const val = Number(r.score) || 0;
                    sumMakeup += val;
                    return '<tr><td class="pdf-num">' + (idx + 1) + '</td><td style="text-transform:uppercase;">' + escapeHtml(r.name) + '</td><td class="pdf-val">' + val + '</td></tr>';
                }).join("");

                /* Danton / Komandan */
                let dantonJ1 = 0, dantonJ2 = 0, dantonTot = 0;
                const dantonRowsHtml = (sc.details.KOMANDAN || []).map(function (r, idx) {
                    const j1 = Number(r.j1 !== undefined ? r.j1 : r.score) || 0;
                    const j2 = Number(r.j2 !== undefined ? r.j2 : 0) || 0;
                    const tot = Number(r.score !== undefined ? r.score : (j1 + j2)) || 0;
                    dantonJ1 += j1; dantonJ2 += j2; dantonTot += tot;
                    return (
                        '<tr>' +
                            '<td class="pdf-num">' + (idx + 1) + '</td>' +
                            '<td style="text-transform:uppercase;">' + escapeHtml(r.name) + '</td>' +
                            '<td class="pdf-val">' + j1 + '</td>' +
                            '<td class="pdf-val">' + j2 + '</td>' +
                            '<td class="pdf-val">' + tot + '</td>' +
                        '</tr>'
                    );
                }).join("");

                /* Penalti */
                let sumPenalti = 0;
                const penaltiRowsHtml = (sc.details.PENGURANGAN || []).map(function (r, idx) {
                    const val = Number(r.score) || 0;
                    sumPenalti += val;
                    return (
                        '<tr>' +
                            '<td class="pdf-num">' + (idx + 1) + '</td>' +
                            '<td style="text-transform:uppercase;">' + escapeHtml(r.name) + '</td>' +
                            '<td class="pdf-val">' + (val > 0 ? ("-" + val) : "0") + '</td>' +
                        '</tr>'
                    );
                }).join("");

                const juaraUtama = pbbSumTot + dantonTot;
                const juaraUmum = Math.max(0, juaraUtama + sumVarforAll - sumPenalti);

                container.innerHTML =
                    '<div class="pdf-sheet-wrap">' +
                        '<div class="pdf-top-banner">' +
                            '<div class="pdf-banner-logo">' + PRATAMA_LOGO_IMAGE + '</div>' +
                            '<div class="pdf-banner-center">' +
                                '<div class="pdf-banner-title">REKAP NILAI TINGKAT ' + escapeHtml(sc.levelLabel) + '</div>' +
                                '<div class="pdf-banner-sub">LOMBA KETANGKASAN BARIS-BERBARIS</div>' +
                                '<div class="pdf-banner-event">LKBB PASOPATI CHAMPIONSHIP III</div>' +
                            '</div>' +
                            '<div class="pdf-school-box">' +
                                '<div class="pdf-school-box-lbl">NAMA SEKOLAH</div>' +
                                '<div class="pdf-school-box-val">' + escapeHtml(sc.name) + '</div>' +
                            '</div>' +
                        '</div>' +

                        '<div class="pdf-two-col-grid">' +
                            /* KOLOM KIRI: TABEL LENGKAP PBB + DANTON/KOMANDAN + PENALTI */
                            '<div>' +
                                '<table class="pdf-tbl">' +
                                    '<thead>' +
                                        '<tr><th colspan="5" style="font-size:6.8pt;background:#C9C9C9;">PBB MURNI</th></tr>' +
                                        '<tr>' +
                                            '<th style="width:20px;">NO</th>' +
                                            '<th>MATERI</th>' +
                                            '<th style="width:30px;">JURI 1</th>' +
                                            '<th style="width:30px;">JURI 2</th>' +
                                            '<th style="width:32px;">TOTAL</th>' +
                                        '</tr>' +
                                    '</thead>' +
                                    '<tbody>' + pbbBodyHtml + '</tbody>' +
                                '</table>' +

                                '<table class="pdf-tbl">' +
                                    '<thead>' +
                                        '<tr><th colspan="5" style="font-size:6.5pt;background:#C9C9C9;">DANTON / KOMANDAN</th></tr>' +
                                        '<tr><th style="width:20px;">NO</th><th>MATERI</th><th style="width:30px;">JURI 1</th><th style="width:30px;">JURI 2</th><th style="width:32px;">TOTAL</th></tr>' +
                                    '</thead>' +
                                    '<tbody>' +
                                        dantonRowsHtml +
                                        '<tr class="pdf-sum-row"><td colspan="2" style="text-align:center;">JUMLAH</td><td class="pdf-val">' + dantonJ1 + '</td><td class="pdf-val">' + dantonJ2 + '</td><td class="pdf-val">' + dantonTot + '</td></tr>' +
                                        '<tr class="pdf-tot-highlight"><td colspan="2" style="text-align:center;">JUMLAH TOTAL DANTON</td><td colspan="3" style="text-align:center;">' + dantonTot + '</td></tr>' +
                                    '</tbody>' +
                                '</table>' +

                                '<div class="pdf-mid-strip">' +
                                    '<div class="pdf-mid-cell"><div class="pdf-mid-lbl">JUMLAH PBB + DANTON</div><div class="pdf-mid-big">' + juaraUtama + '</div></div>' +
                                    '<div class="pdf-mid-cell"><div class="pdf-mid-lbl">CATATAN WAKTU</div><div class="pdf-mid-big" style="font-size:7pt;">' + escapeHtml(timeInfo.printText) + '</div></div>' +
                                '</div>' +

                                '<table class="pdf-tbl" style="margin-bottom:0;">' +
                                    '<thead>' +
                                        '<tr><th colspan="3" style="font-size:6.5pt;background:#C9C9C9;">PENALTI / PENGURANGAN NILAI</th></tr>' +
                                        '<tr><th style="width:20px;">NO</th><th>KRITERIA</th><th style="width:34px;">POIN</th></tr>' +
                                    '</thead>' +
                                    '<tbody>' +
                                        penaltiRowsHtml +
                                        '<tr class="pdf-sum-row"><td colspan="2" style="text-align:center;">TOTAL PENGURANGAN</td><td class="pdf-val">' + (sumPenalti > 0 ? ("-" + sumPenalti) : "0") + '</td></tr>' +
                                    '</tbody>' +
                                '</table>' +
                            '</div>' +

                            /* KOLOM KANAN: VARIASI & FORMASI, KOSTUM, MAKE UP, REKAP AKHIR */
                            '<div>' +
                                '<table class="pdf-tbl">' +
                                    '<thead>' +
                                        '<tr><th colspan="3" style="font-size:6.5pt;background:#C9C9C9;">VARIASI &amp; FORMASI</th></tr>' +
                                        '<tr><th style="width:20px;">NO</th><th>KRITERIA PENILAIAN</th><th style="width:34px;">NILAI</th></tr>' +
                                    '</thead>' +
                                    '<tbody>' +
                                        '<tr class="pdf-sec-row"><td class="pdf-num">A.</td><td colspan="2">VARIASI</td></tr>' +
                                        variasiRowsHtml +
                                        '<tr class="pdf-sum-row"><td colspan="2" style="text-align:center;">JUMLAH VARIASI</td><td class="pdf-val">' + sumVariasi + '</td></tr>' +
                                        '<tr class="pdf-sec-row"><td class="pdf-num">B.</td><td colspan="2">FORMASI</td></tr>' +
                                        formasiRowsHtml +
                                        '<tr class="pdf-sum-row"><td colspan="2" style="text-align:center;">JUMLAH FORMASI</td><td class="pdf-val">' + sumFormasi + '</td></tr>' +
                                        '<tr class="pdf-tot-highlight"><td colspan="2" style="text-align:center;">JUMLAH TOTAL VARIASI FORMASI</td><td class="pdf-val">' + sumVarforAll + '</td></tr>' +
                                    '</tbody>' +
                                '</table>' +

                                '<table class="pdf-tbl">' +
                                    '<thead>' +
                                        '<tr><th colspan="3" style="font-size:6.5pt;background:#C9C9C9;">KOSTUM</th></tr>' +
                                        '<tr><th style="width:20px;">NO</th><th>KRITERIA PENILAIAN</th><th style="width:34px;">NILAI</th></tr>' +
                                    '</thead>' +
                                    '<tbody>' +
                                        kostumRowsHtml +
                                        '<tr class="pdf-sum-row"><td colspan="2" style="text-align:center;">JUMLAH KOSTUM</td><td class="pdf-val">' + sumKostum + '</td></tr>' +
                                    '</tbody>' +
                                '</table>' +

                                '<table class="pdf-tbl">' +
                                    '<thead>' +
                                        '<tr><th colspan="3" style="font-size:6.5pt;background:#C9C9C9;">MAKE UP</th></tr>' +
                                        '<tr><th style="width:20px;">NO</th><th>KRITERIA PENILAIAN</th><th style="width:34px;">NILAI</th></tr>' +
                                    '</thead>' +
                                    '<tbody>' +
                                        makeupRowsHtml +
                                        '<tr class="pdf-sum-row"><td colspan="2" style="text-align:center;">JUMLAH NILAI MAKE UP</td><td class="pdf-val">' + sumMakeup + '</td></tr>' +
                                    '</tbody>' +
                                '</table>' +

                                '<div class="pdf-bottom-split">' +
                                    '<table class="pdf-tbl" style="margin-bottom:0;">' +
                                        '<thead><tr><th colspan="2" style="background:#C9C9C9;">REKAP AKHIR</th></tr></thead>' +
                                        '<tbody>' +
                                            '<tr><td style="font-weight:800;">PBB</td><td class="pdf-val" style="width:48px;">' + pbbSumTot + '</td></tr>' +
                                            '<tr><td style="font-weight:800;">DANTON</td><td class="pdf-val">' + dantonTot + '</td></tr>' +
                                            '<tr class="pdf-sum-row"><td>JUARA UTAMA</td><td class="pdf-val">' + juaraUtama + '</td></tr>' +
                                            '<tr><td style="font-weight:800;">VARIASI FORMASI</td><td class="pdf-val">' + sumVarforAll + '</td></tr>' +
                                            '<tr><td style="font-weight:800;">KOSTUM</td><td class="pdf-val">' + sumKostum + '</td></tr>' +
                                            '<tr><td style="font-weight:800;">MAKE UP</td><td class="pdf-val">' + sumMakeup + '</td></tr>' +
                                            '<tr><td style="font-weight:800;">PENGURANGAN NILAI</td><td class="pdf-val">' + (sumPenalti > 0 ? ("-" + sumPenalti) : "0") + '</td></tr>' +
                                            '<tr class="pdf-tot-highlight"><td>JUARA UMUM</td><td class="pdf-val">' + juaraUmum + '</td></tr>' +
                                        '</tbody>' +
                                    '</table>' +
                                '</div>' +
                            '</div>' +
                        '</div>' +
                        '<div class="pdf-signature-strip">' + signatureItemsHtml(schoolSignatureMap(sc.id), "pdf") + '</div>' +
                    '</div>';
            }

            /* =========================================================
               GENERATOR FILE .PDF ASLI 1 LEMBAR A4 (UNDUH LANGSUNG TANPA DIALOG PRINT)
               ========================================================= */
            function pdfEsc(str) {
                return String(str || "")
                    .replace(/[^\x20-\x7E]/g, " ")
                    .replace(/\\/g, "\\\\")
                    .replace(/\(/g, "\\(")
                    .replace(/\)/g, "\\)");
            }

            function pdfFit(str, maxChars) {
                const s = String(str || "").toUpperCase().replace(/[^\x20-\x7E]/g, " ").trim();
                return s.length > maxChars ? (s.slice(0, maxChars - 2) + "..") : s;
            }

            function assembleRawPdf(streamCommands, logoImage) {
                const streamStr = streamCommands.join("\n");
                const hasLogo = Boolean(logoImage && logoImage.data);
                const pageResources = "/Font << /F1 4 0 R /F2 5 0 R >>" +
                    (hasLogo ? " /XObject << /PratamaLogo 7 0 R >>" : "");
                const objects = [
                    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
                    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
                    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << " + pageResources + " >> /Contents 6 0 R >>\nendobj\n",
                    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
                    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
                    "6 0 obj\n<< /Length " + streamStr.length + " >>\nstream\n" + streamStr + "\nendstream\nendobj\n"
                ];
                if (hasLogo) {
                    objects.push(
                        "7 0 obj\n<< /Type /XObject /Subtype /Image /Width " + logoImage.width +
                        " /Height " + logoImage.height +
                        " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " +
                        logoImage.data.length + " >>\nstream\n" + logoImage.data +
                        "\nendstream\nendobj\n"
                    );
                }

                let pdf = "%PDF-1.4\n";
                const offsets = [0];
                for (let i = 0; i < objects.length; i++) {
                    offsets.push(pdf.length);
                    pdf += objects[i];
                }
                const xrefPos = pdf.length;
                pdf += "xref\n0 " + (objects.length + 1) + "\n";
                pdf += "0000000000 65535 f \n";
                for (let i = 1; i <= objects.length; i++) {
                    pdf += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
                }
                pdf += "trailer\n<< /Size " + (objects.length + 1) + " /Root 1 0 R >>\nstartxref\n" + xrefPos + "\n%%EOF";

                const bytes = new Uint8Array(pdf.length);
                for (let i = 0; i < pdf.length; i++) {
                    bytes[i] = pdf.charCodeAt(i) & 0xFF;
                }
                return new Blob([bytes], { type: "application/pdf" });
            }

            function loadPratamaLogoPdfImage() {
                return new Promise(function (resolve, reject) {
                    const image = new Image();
                    image.onload = async function () {
                        try {
                            const canvas = document.createElement("canvas");
                            canvas.width = image.naturalWidth;
                            canvas.height = image.naturalHeight;
                            const context = canvas.getContext("2d");
                            if (!context) throw new Error("Canvas tidak tersedia.");
                            context.fillStyle = "#FFFFFF";
                            context.fillRect(0, 0, canvas.width, canvas.height);
                            context.drawImage(image, 0, 0);

                            const jpegBlob = await new Promise(function (resolveBlob) {
                                canvas.toBlob(resolveBlob, "image/jpeg", 0.96);
                            });
                            if (!jpegBlob) throw new Error("Konversi logo ke JPEG gagal.");

                            const bytes = new Uint8Array(await jpegBlob.arrayBuffer());
                            let data = "";
                            const chunkSize = 0x8000;
                            for (let i = 0; i < bytes.length; i += chunkSize) {
                                data += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
                            }
                            resolve({ data: data, width: canvas.width, height: canvas.height });
                        } catch (error) {
                            reject(error);
                        }
                    };
                    image.onerror = function () {
                        reject(new Error("File logo tidak dapat dimuat."));
                    };
                    image.src = "/assets/pratama-eagle-pentagon-badge.png";
                });
            }

            function triggerBlobDownload(blob, filename) {
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = filename;
                document.body.appendChild(a);
                a.click();
                setTimeout(function () {
                    if (a.parentNode) a.parentNode.removeChild(a);
                    URL.revokeObjectURL(url);
                }, 800);
            }

            function buildSchoolSinglePagePdfBlob(sc, logoImage) {
                const timeInfo = getSchoolPerfTimeInfo(sc);
                const ops = [];
                function drawRect(x, topY, w, h, fillGray, lineW) {
                    const y = 841.89 - topY - h;
                    if (fillGray !== null && fillGray !== undefined) {
                        ops.push(fillGray + " g " + x.toFixed(2) + " " + y.toFixed(2) + " " + w.toFixed(2) + " " + h.toFixed(2) + " re f");
                    }
                    if (lineW && lineW > 0) {
                        ops.push("0 G " + lineW + " w " + x.toFixed(2) + " " + y.toFixed(2) + " " + w.toFixed(2) + " " + h.toFixed(2) + " re S");
                    }
                }
                function drawText(txt, x, topY, size, bold, align, boxW) {
                    const y = 841.89 - topY;
                    const font = bold ? "/F2" : "/F1";
                    const clean = pdfEsc(txt);
                    let tx = x;
                    if (align === "center" && boxW) {
                        const approxW = clean.length * size * 0.50;
                        tx = x + Math.max(2, (boxW - approxW) / 2);
                    } else if (align === "right" && boxW) {
                        const approxW = clean.length * size * 0.50;
                        tx = x + Math.max(2, boxW - approxW - 3);
                    }
                    ops.push("0 g BT " + font + " " + size.toFixed(1) + " Tf " + tx.toFixed(2) + " " + y.toFixed(2) + " Td (" + clean + ") Tj ET");
                }
                function drawPratamaVector(bx, bTopY, bw, bh) {
                    const cx = bx + bw / 2;
                    const cy = 841.89 - (bTopY + bh / 2) - 0.5;
                    const rOuter = 22.8;
                    const rInner = 20.8;
                    const outerPts = [];
                    const innerPts = [];
                    for (let i = 0; i < 5; i++) {
                        const rad = ((i * 72 - 90) * Math.PI) / 180;
                        outerPts.push((cx + rOuter * Math.cos(rad)).toFixed(2) + " " + (cy - rOuter * Math.sin(rad)).toFixed(2));
                        innerPts.push((cx + rInner * Math.cos(rad)).toFixed(2) + " " + (cy - rInner * Math.sin(rad)).toFixed(2));
                    }
                    /* Bingkai Segi Lima Ganda Sesuai Logo Asli */
                    ops.push("0 G 1.05 w " + outerPts[0] + " m " + outerPts[1] + " l " + outerPts[2] + " l " + outerPts[3] + " l " + outerPts[4] + " l h S");
                    ops.push("0 G 0.50 w " + innerPts[0] + " m " + innerPts[1] + " l " + innerPts[2] + " l " + innerPts[3] + " l " + innerPts[4] + " l h S");

                    /* Teks PRATAMA di bagian atas segi lima */
                    drawText("PRATAMA", bx, bTopY + 13.8, 5.2, true, "center", bw);

                    /* Mahkota 5 puncak kecil di bawah PRATAMA */
                    const crY = cy + 6.8;
                    ops.push("0 g " +
                        (cx - 3.6).toFixed(2) + " " + crY.toFixed(2) + " m " +
                        (cx - 3.1).toFixed(2) + " " + (crY + 2.4).toFixed(2) + " l " +
                        (cx - 1.8).toFixed(2) + " " + (crY + 1.1).toFixed(2) + " l " +
                        (cx - 1.1).toFixed(2) + " " + (crY + 2.8).toFixed(2) + " l " +
                        cx.toFixed(2) + " " + (crY + 1.3).toFixed(2) + " l " +
                        (cx + 1.1).toFixed(2) + " " + (crY + 2.8).toFixed(2) + " l " +
                        (cx + 1.8).toFixed(2) + " " + (crY + 1.1).toFixed(2) + " l " +
                        (cx + 3.1).toFixed(2) + " " + (crY + 2.4).toFixed(2) + " l " +
                        (cx + 3.6).toFixed(2) + " " + crY.toFixed(2) + " l h f");
                    ops.push("0 G 0.45 w " + (cx - 3.4).toFixed(2) + " " + (crY - 0.7).toFixed(2) + " m " + (cx + 3.4).toFixed(2) + " " + (crY - 0.7).toFixed(2) + " l S");

                    /* Siluet Elang PRATAMA Presisi di Tengah */
                    const ey = cy - 1.2;
                    ops.push("0 g " +
                        cx.toFixed(2) + " " + (ey + 5.5).toFixed(2) + " m " +
                        (cx - 1.8).toFixed(2) + " " + (ey + 4.5).toFixed(2) + " l " +
                        (cx - 3.0).toFixed(2) + " " + (ey + 3.8).toFixed(2) + " l " +
                        (cx - 1.7).toFixed(2) + " " + (ey + 3.0).toFixed(2) + " l " +
                        (cx - 13.8).toFixed(2) + " " + (ey + 9.2).toFixed(2) + " l " +
                        (cx - 5.6).toFixed(2) + " " + (ey + 1.7).toFixed(2) + " l " +
                        (cx - 12.8).toFixed(2) + " " + (ey + 3.0).toFixed(2) + " l " +
                        (cx - 5.2).toFixed(2) + " " + (ey - 0.5).toFixed(2) + " l " +
                        (cx - 10.0).toFixed(2) + " " + (ey - 2.6).toFixed(2) + " l " +
                        (cx - 3.0).toFixed(2) + " " + (ey - 1.9).toFixed(2) + " l " +
                        (cx - 5.0).toFixed(2) + " " + (ey - 7.3).toFixed(2) + " l " +
                        cx.toFixed(2) + " " + (ey - 4.9).toFixed(2) + " l " +
                        (cx + 5.0).toFixed(2) + " " + (ey - 7.3).toFixed(2) + " l " +
                        (cx + 3.0).toFixed(2) + " " + (ey - 1.9).toFixed(2) + " l " +
                        (cx + 10.0).toFixed(2) + " " + (ey - 2.6).toFixed(2) + " l " +
                        (cx + 5.2).toFixed(2) + " " + (ey - 0.5).toFixed(2) + " l " +
                        (cx + 12.8).toFixed(2) + " " + (ey + 3.0).toFixed(2) + " l " +
                        (cx + 5.6).toFixed(2) + " " + (ey + 1.7).toFixed(2) + " l " +
                        (cx + 13.8).toFixed(2) + " " + (ey + 9.2).toFixed(2) + " l " +
                        (cx + 1.7).toFixed(2) + " " + (ey + 3.0).toFixed(2) + " l " +
                        (cx + 1.7).toFixed(2) + " " + (ey + 4.5).toFixed(2) + " l h f");

                    /* Lengkungan Tangkai & Bulir Padi Kiri-Kanan Presisi */
                    ops.push("0 G 0.65 w " +
                        (cx - 1.2).toFixed(2) + " " + (cy - 10.4).toFixed(2) + " m " +
                        (cx - 12.2).toFixed(2) + " " + (cy - 7.4).toFixed(2) + " " +
                        (cx - 16.0).toFixed(2) + " " + (cy + 0.4).toFixed(2) + " " +
                        (cx - 15.2).toFixed(2) + " " + (cy + 7.2).toFixed(2) + " c S");
                    ops.push("0 G 0.65 w " +
                        (cx + 1.2).toFixed(2) + " " + (cy - 10.4).toFixed(2) + " m " +
                        (cx + 12.2).toFixed(2) + " " + (cy - 7.4).toFixed(2) + " " +
                        (cx + 16.0).toFixed(2) + " " + (cy + 0.4).toFixed(2) + " " +
                        (cx + 15.2).toFixed(2) + " " + (cy + 7.2).toFixed(2) + " c S");

                    function drawGrain(gx, gy, deg) {
                        const rad = (deg * Math.PI) / 180;
                        const c = Math.cos(rad);
                        const s = Math.sin(rad);
                        const a = 1.65, b = 0.68;
                        const p1x = gx + a * c, p1y = gy + a * s;
                        const p2x = gx - b * s, p2y = gy + b * c;
                        const p3x = gx - a * c, p3y = gy - a * s;
                        const p4x = gx + b * s, p4y = gy - b * c;
                        ops.push("0 g " + p1x.toFixed(2) + " " + p1y.toFixed(2) + " m " +
                            p2x.toFixed(2) + " " + p2y.toFixed(2) + " l " +
                            p3x.toFixed(2) + " " + p3y.toFixed(2) + " l " +
                            p4x.toFixed(2) + " " + p4y.toFixed(2) + " l h f");
                    }

                    const grainPts = [
                        [-3.6, -9.8, 22], [-6.2, -8.8, 30], [-8.8, -7.2, 38],
                        [-11.0, -5.2, 46], [-12.8, -2.8, 54], [-14.0, -0.2, 62],
                        [-14.8, 2.5, 70], [-15.1, 5.2, 78],
                        [-4.5, -11.0, -14], [-7.3, -9.9, -6], [-10.0, -8.2, 4],
                        [-12.4, -6.0, 14], [-14.2, -3.4, 24], [-15.5, -0.5, 34],
                        [-16.3, 2.4, 44]
                    ];
                    grainPts.forEach(function (pt) {
                        drawGrain(cx + pt[0], cy + pt[1], pt[2]);
                        drawGrain(cx - pt[0], cy + pt[1], -pt[2]);
                    });

                    /* Semboyan Bawah Segi Lima */
                    drawText("TRI DHARMA VIDYA ABHINAYA", bx, bTopY + bh - 5.2, 2.55, true, "center", bw);
                }

                const M = 16;
                const W = 595.28 - M * 2;
                let topY = 16;

                /* Header Banner + Logo Pratama + Kotak Sekolah */
                const bannerH = 48;
                const logoW = 62;
                const schoolBoxW = 164;
                const centerW = W - logoW - schoolBoxW;

                drawRect(M, topY, W, bannerH, 1.0, 1.1);
                drawRect(M, topY, logoW, bannerH, 1.0, 1.1);
                const logoSize = Math.min(logoW - 10, bannerH - 8);
                const logoX = M + (logoW - logoSize) / 2;
                const logoTop = topY + (bannerH - logoSize) / 2;
                const logoY = 841.89 - logoTop - logoSize;
                ops.push("q " + logoSize + " 0 0 " + logoSize + " " + logoX + " " + logoY + " cm /PratamaLogo Do Q");

                drawText("REKAP NILAI TINGKAT " + pdfFit(sc.levelLabel, 18), M + logoW, topY + 16, 10.5, true, "center", centerW);
                drawText("LOMBA KETANGKASAN BARIS-BERBARIS", M + logoW, topY + 28.5, 8.0, true, "center", centerW);
                drawText("LKBB PASOPATI CHAMPIONSHIP III", M + logoW, topY + 40, 6.8, false, "center", centerW);

                drawRect(M + logoW + centerW, topY, schoolBoxW, 14.5, 0.85, 1.1);
                drawRect(M + logoW + centerW, topY + 14.5, schoolBoxW, bannerH - 14.5, 1.0, 1.1);
                drawText("NAMA SEKOLAH", M + logoW + centerW, topY + 10.5, 6.8, true, "center", schoolBoxW);
                drawText(pdfFit(sc.name, 26), M + logoW + centerW, topY + 35, 8.8, true, "center", schoolBoxW);

                topY += bannerH + 6;

                /* KOLOM KIRI: PBB MURNI */
                const leftX = M;
                const leftW = 278;
                const cNo = 19, cJ1 = 27, cJ2 = 27, cTot = 30;
                const cMat = leftW - cNo - cJ1 - cJ2 - cTot;
                let ly = topY;

                drawRect(leftX, ly, leftW, 13, 0.78, 0.8);
                drawText("PBB MURNI", leftX, ly + 9.5, 7.5, true, "center", leftW);
                ly += 13;

                drawRect(leftX, ly, cNo, 12, 0.86, 0.7);
                drawRect(leftX + cNo, ly, cMat, 12, 0.86, 0.7);
                drawRect(leftX + cNo + cMat, ly, cJ1, 12, 0.86, 0.7);
                drawRect(leftX + cNo + cMat + cJ1, ly, cJ2, 12, 0.86, 0.7);
                drawRect(leftX + cNo + cMat + cJ1 + cJ2, ly, cTot, 12, 0.86, 0.7);
                drawText("NO", leftX, ly + 8.5, 6.2, true, "center", cNo);
                drawText("MATERI", leftX + cNo, ly + 8.5, 6.2, true, "center", cMat);
                drawText("JURI 1", leftX + cNo + cMat, ly + 8.5, 6.0, true, "center", cJ1);
                drawText("JURI 2", leftX + cNo + cMat + cJ1, ly + 8.5, 6.0, true, "center", cJ2);
                drawText("TOTAL", leftX + cNo + cMat + cJ1 + cJ2, ly + 8.5, 6.0, true, "center", cTot);
                ly += 12;

                const materiKey = sc.level === "SD" ? "SD" : "SMP_SMA";
                const pbbSections = JURI_MATERI[materiKey] || [];
                const pbbByNo = {};
                (sc.details.PBB || []).forEach(function (r) { pbbByNo[r.no] = r; });
                const secLetters = ["A", "B", "C", "D", "E", "F", "G"];
                let pbbSumJ1 = 0, pbbSumJ2 = 0, pbbSumTot = 0;

                pbbSections.forEach(function (sec, sIdx) {
                    const rh = 11.4;
                    drawRect(leftX, ly, cNo, rh, 0.93, 0.6);
                    drawRect(leftX + cNo, ly, leftW - cNo, rh, 0.93, 0.6);
                    drawText((secLetters[sIdx] || "") + ".", leftX, ly + 8.3, 6.2, true, "center", cNo);
                    drawText(pdfFit(sec.sec, 48), leftX + cNo + 3, ly + 8.3, 6.2, true, "left", leftW - cNo);
                    ly += rh;

                    sec.items.forEach(function (it, iIdx) {
                        const row = pbbByNo[it.no] || { j1: 0, j2: 0, score: 0 };
                        const j1 = Number(row.j1 !== undefined ? row.j1 : row.score) || 0;
                        const j2 = Number(row.j2 !== undefined ? row.j2 : 0) || 0;
                        const tot = Number(row.score !== undefined ? row.score : (j1 + j2)) || 0;
                        pbbSumJ1 += j1;
                        pbbSumJ2 += j2;
                        pbbSumTot += tot;

                        const irh = 11.4;
                        drawRect(leftX, ly, cNo, irh, 1.0, 0.55);
                        drawRect(leftX + cNo, ly, cMat, irh, 1.0, 0.55);
                        drawRect(leftX + cNo + cMat, ly, cJ1, irh, 1.0, 0.55);
                        drawRect(leftX + cNo + cMat + cJ1, ly, cJ2, irh, 1.0, 0.55);
                        drawRect(leftX + cNo + cMat + cJ1 + cJ2, ly, cTot, irh, 1.0, 0.55);

                        drawText(String(iIdx + 1), leftX, ly + 8.3, 6.2, false, "center", cNo);
                        drawText(pdfFit(it.name, 46), leftX + cNo + 3, ly + 8.3, 6.1, false, "left", cMat);
                        drawText(String(j1), leftX + cNo + cMat, ly + 8.3, 6.2, true, "center", cJ1);
                        drawText(String(j2), leftX + cNo + cMat + cJ1, ly + 8.3, 6.2, true, "center", cJ2);
                        drawText(String(tot), leftX + cNo + cMat + cJ1 + cJ2, ly + 8.3, 6.2, true, "center", cTot);
                        ly += irh;
                    });
                });

                drawRect(leftX, ly, cNo + cMat, 12, 0.88, 0.7);
                drawRect(leftX + cNo + cMat, ly, cJ1, 12, 0.88, 0.7);
                drawRect(leftX + cNo + cMat + cJ1, ly, cJ2, 12, 0.88, 0.7);
                drawRect(leftX + cNo + cMat + cJ1 + cJ2, ly, cTot, 12, 0.88, 0.7);
                drawText("JUMLAH", leftX, ly + 8.5, 6.3, true, "center", cNo + cMat);
                drawText(String(pbbSumJ1), leftX + cNo + cMat, ly + 8.5, 6.3, true, "center", cJ1);
                drawText(String(pbbSumJ2), leftX + cNo + cMat + cJ1, ly + 8.5, 6.3, true, "center", cJ2);
                drawText(String(pbbSumTot), leftX + cNo + cMat + cJ1 + cJ2, ly + 8.5, 6.3, true, "center", cTot);
                ly += 12;

                drawRect(leftX, ly, cNo + cMat, 13.5, 0.80, 0.8);
                drawRect(leftX + cNo + cMat, ly, cJ1 + cJ2 + cTot, 13.5, 0.80, 0.8);
                drawText("JUMLAH TOTAL PBB", leftX, ly + 9.5, 6.8, true, "center", cNo + cMat);
                drawText(String(pbbSumTot), leftX + cNo + cMat, ly + 9.8, 7.8, true, "center", cJ1 + cJ2 + cTot);
                ly += 18;

                /* DANTON / KOMANDAN DI KOLOM KIRI */
                let dantonJ1 = 0, dantonJ2 = 0, dantonTot = 0;
                drawRect(leftX, ly, leftW, 13, 0.78, 0.8);
                drawText("DANTON / KOMANDAN", leftX, ly + 9.5, 7.2, true, "center", leftW);
                ly += 13;

                drawRect(leftX, ly, cNo, 12, 0.86, 0.7);
                drawRect(leftX + cNo, ly, cMat, 12, 0.86, 0.7);
                drawRect(leftX + cNo + cMat, ly, cJ1, 12, 0.86, 0.7);
                drawRect(leftX + cNo + cMat + cJ1, ly, cJ2, 12, 0.86, 0.7);
                drawRect(leftX + cNo + cMat + cJ1 + cJ2, ly, cTot, 12, 0.86, 0.7);
                drawText("NO", leftX, ly + 8.5, 6.0, true, "center", cNo);
                drawText("MATERI", leftX + cNo, ly + 8.5, 6.0, true, "center", cMat);
                drawText("JURI 1", leftX + cNo + cMat, ly + 8.5, 5.8, true, "center", cJ1);
                drawText("JURI 2", leftX + cNo + cMat + cJ1, ly + 8.5, 5.8, true, "center", cJ2);
                drawText("TOTAL", leftX + cNo + cMat + cJ1 + cJ2, ly + 8.5, 5.8, true, "center", cTot);
                ly += 12;

                (sc.details.KOMANDAN || []).forEach(function (r, idx) {
                    const j1 = Number(r.j1 !== undefined ? r.j1 : r.score) || 0;
                    const j2 = Number(r.j2 !== undefined ? r.j2 : 0) || 0;
                    const tot = Number(r.score !== undefined ? r.score : (j1 + j2)) || 0;
                    dantonJ1 += j1; dantonJ2 += j2; dantonTot += tot;

                    const drh = 12;
                    drawRect(leftX, ly, cNo, drh, 1.0, 0.55);
                    drawRect(leftX + cNo, ly, cMat, drh, 1.0, 0.55);
                    drawRect(leftX + cNo + cMat, ly, cJ1, drh, 1.0, 0.55);
                    drawRect(leftX + cNo + cMat + cJ1, ly, cJ2, drh, 1.0, 0.55);
                    drawRect(leftX + cNo + cMat + cJ1 + cJ2, ly, cTot, drh, 1.0, 0.55);

                    drawText(String(idx + 1), leftX, ly + 8.6, 6.2, false, "center", cNo);
                    drawText(pdfFit(r.name, 46), leftX + cNo + 3, ly + 8.6, 6.1, false, "left", cMat);
                    drawText(String(j1), leftX + cNo + cMat, ly + 8.6, 6.2, true, "center", cJ1);
                    drawText(String(j2), leftX + cNo + cMat + cJ1, ly + 8.6, 6.2, true, "center", cJ2);
                    drawText(String(tot), leftX + cNo + cMat + cJ1 + cJ2, ly + 8.6, 6.2, true, "center", cTot);
                    ly += drh;
                });

                drawRect(leftX, ly, cNo + cMat, 12, 0.88, 0.7);
                drawRect(leftX + cNo + cMat, ly, cJ1, 12, 0.88, 0.7);
                drawRect(leftX + cNo + cMat + cJ1, ly, cJ2, 12, 0.88, 0.7);
                drawRect(leftX + cNo + cMat + cJ1 + cJ2, ly, cTot, 12, 0.88, 0.7);
                drawText("JUMLAH", leftX, ly + 8.5, 6.3, true, "center", cNo + cMat);
                drawText(String(dantonJ1), leftX + cNo + cMat, ly + 8.5, 6.3, true, "center", cJ1);
                drawText(String(dantonJ2), leftX + cNo + cMat + cJ1, ly + 8.5, 6.3, true, "center", cJ2);
                drawText(String(dantonTot), leftX + cNo + cMat + cJ1 + cJ2, ly + 8.5, 6.3, true, "center", cTot);
                ly += 12;

                drawRect(leftX, ly, cNo + cMat, 13.5, 0.80, 0.8);
                drawRect(leftX + cNo + cMat, ly, cJ1 + cJ2 + cTot, 13.5, 0.80, 0.8);
                drawText("JUMLAH TOTAL DANTON", leftX, ly + 9.5, 6.8, true, "center", cNo + cMat);
                drawText(String(dantonTot), leftX + cNo + cMat, ly + 9.8, 7.8, true, "center", cJ1 + cJ2 + cTot);
                ly += 18;

                /* STRIP JUARA UTAMA & CATATAN WAKTU DI KOLOM KIRI */
                const juaraUtama = pbbSumTot + dantonTot;
                drawRect(leftX, ly, leftW / 2, 24, 0.96, 0.9);
                drawRect(leftX + leftW / 2, ly, leftW / 2, 24, 0.96, 0.9);
                drawText("JUMLAH PBB + DANTON", leftX, ly + 8.5, 6.0, true, "center", leftW / 2);
                drawText(String(juaraUtama), leftX, ly + 19.5, 9.5, true, "center", leftW / 2);
                drawText("CATATAN WAKTU", leftX + leftW / 2, ly + 8.5, 6.0, true, "center", leftW / 2);
                drawText(pdfFit(timeInfo.printText, 22), leftX + leftW / 2, ly + 19.5, 7.8, true, "center", leftW / 2);
                ly += 29;

                /* TABEL PENALTI / PENGURANGAN NILAI DI KOLOM KIRI */
                let sumPenalti = 0;
                const pNo = 19, pVal = 36;
                const pKrit = leftW - pNo - pVal;
                drawRect(leftX, ly, leftW, 13, 0.78, 0.8);
                drawText("PENALTI / PENGURANGAN NILAI", leftX, ly + 9.5, 7.2, true, "center", leftW);
                ly += 13;

                drawRect(leftX, ly, pNo, 12, 0.86, 0.7);
                drawRect(leftX + pNo, ly, pKrit, 12, 0.86, 0.7);
                drawRect(leftX + pNo + pKrit, ly, pVal, 12, 0.86, 0.7);
                drawText("NO", leftX, ly + 8.5, 6.0, true, "center", pNo);
                drawText("KRITERIA PELANGGARAN", leftX + pNo, ly + 8.5, 6.0, true, "center", pKrit);
                drawText("POIN", leftX + pNo + pKrit, ly + 8.5, 6.0, true, "center", pVal);
                ly += 12;

                (sc.details.PENGURANGAN || []).forEach(function (r, idx) {
                    const val = Number(r.score) || 0;
                    sumPenalti += val;
                    const prh = 12;
                    drawRect(leftX, ly, pNo, prh, 1.0, 0.55);
                    drawRect(leftX + pNo, ly, pKrit, prh, 1.0, 0.55);
                    drawRect(leftX + pNo + pKrit, ly, pVal, prh, 1.0, 0.55);
                    drawText(String(idx + 1), leftX, ly + 8.6, 6.1, false, "center", pNo);
                    drawText(pdfFit(r.name, 54), leftX + pNo + 3, ly + 8.6, 6.0, false, "left", pKrit);
                    drawText(val > 0 ? ("-" + val) : "0", leftX + pNo + pKrit, ly + 8.6, 6.2, true, "center", pVal);
                    ly += prh;
                });

                drawRect(leftX, ly, pNo + pKrit, 13, 0.88, 0.75);
                drawRect(leftX + pNo + pKrit, ly, pVal, 13, 0.88, 0.75);
                drawText("TOTAL PENGURANGAN NILAI", leftX, ly + 9.2, 6.5, true, "center", pNo + pKrit);
                drawText(sumPenalti > 0 ? ("-" + sumPenalti) : "0", leftX + pNo + pKrit, ly + 9.2, 6.8, true, "center", pVal);

                /* KOLOM KANAN: VARIASI & FORMASI, KOSTUM, MAKE UP, REKAP AKHIR */
                const rightX = leftX + leftW + 8;
                const rightW = W - leftW - 8;
                const rNo = 19, rVal = 36;
                const rKrit = rightW - rNo - rVal;
                let ry = topY;

                function drawSimpleTableHeader(title, col2Label, col3Label) {
                    drawRect(rightX, ry, rightW, 13, 0.78, 0.8);
                    drawText(title, rightX, ry + 9.5, 7.2, true, "center", rightW);
                    ry += 13;

                    drawRect(rightX, ry, rNo, 12, 0.86, 0.7);
                    drawRect(rightX + rNo, ry, rKrit, 12, 0.86, 0.7);
                    drawRect(rightX + rNo + rKrit, ry, rVal, 12, 0.86, 0.7);
                    drawText("NO", rightX, ry + 8.5, 6.0, true, "center", rNo);
                    drawText(col2Label, rightX + rNo, ry + 8.5, 6.0, true, "center", rKrit);
                    drawText(col3Label, rightX + rNo + rKrit, ry + 8.5, 6.0, true, "center", rVal);
                    ry += 12;
                }

                /* Variasi & Formasi */
                drawSimpleTableHeader("VARIASI & FORMASI", "KRITERIA PENILAIAN", "NILAI");
                const vfDetails = sc.details.VARFOR || [];
                const variasiItems = vfDetails.filter(function (r) { return r.no <= 7; });
                const formasiItems = vfDetails.filter(function (r) { return r.no >= 8; });
                let sumVariasi = 0, sumFormasi = 0;

                drawRect(rightX, ry, rNo, 12, 0.93, 0.6);
                drawRect(rightX + rNo, ry, rightW - rNo, 12, 0.93, 0.6);
                drawText("A.", rightX, ry + 8.6, 6.2, true, "center", rNo);
                drawText("VARIASI", rightX + rNo + 3, ry + 8.6, 6.2, true, "left", rightW - rNo);
                ry += 12;

                variasiItems.forEach(function (r, idx) {
                    const val = Number(r.score) || 0;
                    sumVariasi += val;
                    const cleanName = String(r.name || "").replace(/^(VARIASI|FORMASI)\s*:\s*/i, "");
                    const rh = 12;
                    drawRect(rightX, ry, rNo, rh, 1.0, 0.55);
                    drawRect(rightX + rNo, ry, rKrit, rh, 1.0, 0.55);
                    drawRect(rightX + rNo + rKrit, ry, rVal, rh, 1.0, 0.55);
                    drawText(String(idx + 1), rightX, ry + 8.6, 6.1, false, "center", rNo);
                    drawText(pdfFit(cleanName, 54), rightX + rNo + 3, ry + 8.6, 6.0, false, "left", rKrit);
                    drawText(String(val), rightX + rNo + rKrit, ry + 8.6, 6.2, true, "center", rVal);
                    ry += rh;
                });

                drawRect(rightX, ry, rNo + rKrit, 12, 0.88, 0.7);
                drawRect(rightX + rNo + rKrit, ry, rVal, 12, 0.88, 0.7);
                drawText("JUMLAH VARIASI", rightX, ry + 8.5, 6.2, true, "center", rNo + rKrit);
                drawText(String(sumVariasi), rightX + rNo + rKrit, ry + 8.5, 6.2, true, "center", rVal);
                ry += 12;

                drawRect(rightX, ry, rNo, 12, 0.93, 0.6);
                drawRect(rightX + rNo, ry, rightW - rNo, 12, 0.93, 0.6);
                drawText("B.", rightX, ry + 8.6, 6.2, true, "center", rNo);
                drawText("FORMASI", rightX + rNo + 3, ry + 8.6, 6.2, true, "left", rightW - rNo);
                ry += 12;

                formasiItems.forEach(function (r, idx) {
                    const val = Number(r.score) || 0;
                    sumFormasi += val;
                    const cleanName = String(r.name || "").replace(/^(VARIASI|FORMASI)\s*:\s*/i, "");
                    const rh = 12;
                    drawRect(rightX, ry, rNo, rh, 1.0, 0.55);
                    drawRect(rightX + rNo, ry, rKrit, rh, 1.0, 0.55);
                    drawRect(rightX + rNo + rKrit, ry, rVal, rh, 1.0, 0.55);
                    drawText(String(idx + 1), rightX, ry + 8.6, 6.1, false, "center", rNo);
                    drawText(pdfFit(cleanName, 54), rightX + rNo + 3, ry + 8.6, 6.0, false, "left", rKrit);
                    drawText(String(val), rightX + rNo + rKrit, ry + 8.6, 6.2, true, "center", rVal);
                    ry += rh;
                });

                drawRect(rightX, ry, rNo + rKrit, 12, 0.88, 0.7);
                drawRect(rightX + rNo + rKrit, ry, rVal, 12, 0.88, 0.7);
                drawText("JUMLAH FORMASI", rightX, ry + 8.5, 6.2, true, "center", rNo + rKrit);
                drawText(String(sumFormasi), rightX + rNo + rKrit, ry + 8.5, 6.2, true, "center", rVal);
                ry += 12;

                const sumVarforAll = sumVariasi + sumFormasi;
                drawRect(rightX, ry, rNo + rKrit, 13.5, 0.80, 0.8);
                drawRect(rightX + rNo + rKrit, ry, rVal, 13.5, 0.80, 0.8);
                drawText("JUMLAH TOTAL VARIASI FORMASI", rightX, ry + 9.5, 6.6, true, "center", rNo + rKrit);
                drawText(String(sumVarforAll), rightX + rNo + rKrit, ry + 9.8, 7.6, true, "center", rVal);
                ry += 18.5;

                /* Kostum */
                drawSimpleTableHeader("KOSTUM", "KRITERIA PENILAIAN", "NILAI");
                let sumKostum = 0;
                (sc.details.KOSTUM || []).forEach(function (r, idx) {
                    const val = Number(r.score) || 0;
                    sumKostum += val;
                    const rh = 12.2;
                    drawRect(rightX, ry, rNo, rh, 1.0, 0.55);
                    drawRect(rightX + rNo, ry, rKrit, rh, 1.0, 0.55);
                    drawRect(rightX + rNo + rKrit, ry, rVal, rh, 1.0, 0.55);
                    drawText(String(idx + 1), rightX, ry + 8.7, 6.1, false, "center", rNo);
                    drawText(pdfFit(r.name, 62), rightX + rNo + 3, ry + 8.7, 5.8, false, "left", rKrit);
                    drawText(String(val), rightX + rNo + rKrit, ry + 8.7, 6.2, true, "center", rVal);
                    ry += rh;
                });
                drawRect(rightX, ry, rNo + rKrit, 13.5, 0.80, 0.8);
                drawRect(rightX + rNo + rKrit, ry, rVal, 13.5, 0.80, 0.8);
                drawText("JUMLAH TOTAL KOSTUM", rightX, ry + 9.5, 6.6, true, "center", rNo + rKrit);
                drawText(String(sumKostum), rightX + rNo + rKrit, ry + 9.8, 7.6, true, "center", rVal);
                ry += 18.5;

                /* Make Up */
                drawSimpleTableHeader("MAKE UP", "KRITERIA PENILAIAN", "NILAI");
                let sumMakeup = 0;
                (sc.details.MAKEUP || []).forEach(function (r, idx) {
                    const val = Number(r.score) || 0;
                    sumMakeup += val;
                    const rh = 12.2;
                    drawRect(rightX, ry, rNo, rh, 1.0, 0.55);
                    drawRect(rightX + rNo, ry, rKrit, rh, 1.0, 0.55);
                    drawRect(rightX + rNo + rKrit, ry, rVal, rh, 1.0, 0.55);
                    drawText(String(idx + 1), rightX, ry + 8.7, 6.1, false, "center", rNo);
                    drawText(pdfFit(r.name, 64), rightX + rNo + 3, ry + 8.7, 5.7, false, "left", rKrit);
                    drawText(String(val), rightX + rNo + rKrit, ry + 8.7, 6.2, true, "center", rVal);
                    ry += rh;
                });
                drawRect(rightX, ry, rNo + rKrit, 13.5, 0.80, 0.8);
                drawRect(rightX + rNo + rKrit, ry, rVal, 13.5, 0.80, 0.8);
                drawText("JUMLAH TOTAL MAKE UP", rightX, ry + 9.5, 6.6, true, "center", rNo + rKrit);
                drawText(String(sumMakeup), rightX + rNo + rKrit, ry + 9.8, 7.6, true, "center", rVal);
                ry += 18.5;

                /* Rekap Akhir (Lebar Penuh Kolom Kanan) */
                const juaraUmum = Math.max(0, juaraUtama + sumVarforAll - sumPenalti);
                const rekBoxW = rightW;
                const rekValW = 54;
                const rekLblW = rekBoxW - rekValW;
                let rby = ry;

                drawRect(rightX, rby, rekBoxW, 13.5, 0.78, 0.85);
                drawText("REKAP AKHIR", rightX, rby + 9.6, 7.3, true, "center", rekBoxW);
                rby += 13.5;

                const rekapRows = [
                    { lbl: "PBB MURNI", val: String(pbbSumTot), mode: "normal" },
                    { lbl: "DANTON / KOMANDAN", val: String(dantonTot), mode: "normal" },
                    { lbl: "JUARA UTAMA", val: String(juaraUtama), mode: "sub" },
                    { lbl: "VARIASI & FORMASI", val: String(sumVarforAll), mode: "normal" },
                    { lbl: "KOSTUM", val: String(sumKostum), mode: "normal" },
                    { lbl: "MAKE UP", val: String(sumMakeup), mode: "normal" },
                    { lbl: "PENGURANGAN NILAI", val: sumPenalti > 0 ? ("-" + sumPenalti) : "0", mode: "normal" },
                    { lbl: "JUARA UMUM", val: String(juaraUmum), mode: "gold" }
                ];

                rekapRows.forEach(function (rr) {
                    const bg = rr.mode === "gold" ? 0.78 : (rr.mode === "sub" ? 0.88 : 1.0);
                    const isB = rr.mode !== "normal";
                    const rowH = rr.mode === "gold" ? 15 : 13;
                    drawRect(rightX, rby, rekLblW, rowH, bg, 0.7);
                    drawRect(rightX + rekLblW, rby, rekValW, rowH, bg, 0.7);
                    drawText(rr.lbl, rightX + 6, rby + (rowH === 15 ? 10.6 : 9.2), isB ? 7.2 : 6.6, isB, "left", rekLblW);
                    drawText(rr.val, rightX + rekLblW, rby + (rowH === 15 ? 10.8 : 9.2), isB ? 8.0 : 6.9, true, "center", rekValW);
                    rby += rowH;
                });

                return assembleRawPdf(ops, logoImage);
            }

            function buildAdminSummaryPdfBlob(records) {
                const ops = [];
                function drawRect(x, topY, w, h, fillGray, lineW) {
                    const y = 841.89 - topY - h;
                    if (fillGray !== null && fillGray !== undefined) {
                        ops.push(fillGray + " g " + x.toFixed(2) + " " + y.toFixed(2) + " " + w.toFixed(2) + " " + h.toFixed(2) + " re f");
                    }
                    if (lineW && lineW > 0) {
                        ops.push("0 G " + lineW + " w " + x.toFixed(2) + " " + y.toFixed(2) + " " + w.toFixed(2) + " " + h.toFixed(2) + " re S");
                    }
                }
                function drawText(txt, x, topY, size, bold, align, boxW) {
                    const y = 841.89 - topY;
                    const font = bold ? "/F2" : "/F1";
                    const clean = pdfEsc(txt);
                    let tx = x;
                    if (align === "center" && boxW) {
                        const approxW = clean.length * size * 0.50;
                        tx = x + Math.max(2, (boxW - approxW) / 2);
                    }
                    ops.push("0 g BT " + font + " " + size.toFixed(1) + " Tf " + tx.toFixed(2) + " " + y.toFixed(2) + " Td (" + clean + ") Tj ET");
                }

                const M = 18;
                const W = 595.28 - M * 2;
                let y = 20;

                drawRect(M, y, W, 38, 0.92, 1.1);
                drawText("REKAPITULASI NILAI RESMI DEWAN JURI - LKBB PASOPATI CHAMPIONSHIP III", M, y + 15, 10.2, true, "center", W);
                drawText("TOTAL PESERTA TERSIMPAN: " + records.length + " SEKOLAH", M, y + 29, 7.6, false, "center", W);
                y += 46;

                const cols = [24, 152, 42, 42, 42, 40, 38, 38, 38, 48, 55];
                const headers = ["NO", "SEKOLAH", "TINGKAT", "WAKTU", "PBB", "DANTON", "VARFOR", "KOSTUM", "MAKEUP", "UTAMA", "UMUM"];
                let cx = M;
                for (let i = 0; i < cols.length; i++) {
                    drawRect(cx, y, cols[i], 14, 0.82, 0.8);
                    drawText(headers[i], cx, y + 9.8, 6.2, true, "center", cols[i]);
                    cx += cols[i];
                }
                y += 14;

                records.slice(0, 50).forEach(function (rec) {
                    const sc = schoolsData.find(function (s) { return s.id === rec.schoolId; }) || rec;
                    const tInfo = getSchoolPerfTimeInfo(sc);
                    const pbb = sc.pbb !== undefined ? sc.pbb : (rec.pbbTotal || 0);
                    const dtn = sc.komandan !== undefined ? sc.komandan : (rec.komandanTotal || 0);
                    const vf = sc.varfor !== undefined ? sc.varfor : (rec.varforTotal || 0);
                    const kos = sc.kostum !== undefined ? sc.kostum : (rec.kostumTotal || 0);
                    const mk = sc.makeup !== undefined ? sc.makeup : (rec.makeupTotal || 0);
                    const pen = sc.pengurangan || 0;
                    const utama = pbb + dtn;
                    const umum = Math.max(0, utama + vf - pen);

                    const vals = [
                        String(sc.no || rec.schoolNo || "-"),
                        pdfFit(sc.name || rec.schoolName, 30),
                        pdfFit(sc.levelLabel || rec.levelLabel, 10),
                        tInfo.hasTime ? tInfo.shortText : "-",
                        String(pbb),
                        String(dtn),
                        String(vf),
                        String(kos),
                        String(mk),
                        String(utama),
                        String(umum)
                    ];
                    let rx = M;
                    for (let i = 0; i < cols.length; i++) {
                        drawRect(rx, y, cols[i], 13.5, 1.0, 0.6);
                        drawText(vals[i], rx + (i === 1 ? 3 : 0), y + 9.5, 6.2, i >= 9, i === 1 ? "left" : "center", cols[i]);
                        rx += cols[i];
                    }
                    y += 13.5;
                });

                return assembleRawPdf(ops);
            }

            /* =========================================================
               1. DATA MASTER 50 SEKOLAH & AKUN LOGIN
               ========================================================= */
            const DEFAULT_SCHOOLS = [
                { id: "SD-01", no: "01", level: "SD", levelLabel: "SD/MI", name: "MI AL GIFARI (A)", pbbJ1: 312, pbbJ2: 318, komandanJ1: 42, komandanJ2: 43, varfor: 148, kostum: 82, makeup: 76, pengurangan: 0 },
                { id: "SD-02", no: "02", level: "SD", levelLabel: "SD/MI", name: "MIS NURUL AMIN", pbbJ1: 304, pbbJ2: 308, komandanJ1: 40, komandanJ2: 40, varfor: 141, kostum: 79, makeup: 74, pengurangan: 5 },
                { id: "SD-03", no: "03", level: "SD", levelLabel: "SD/MI", name: "SDN CITAPEN 01", pbbJ1: 325, pbbJ2: 327, komandanJ1: 44, komandanJ2: 44, varfor: 156, kostum: 86, makeup: 81, pengurangan: 0 },
                { id: "SD-04", no: "04", level: "SD", levelLabel: "SD/MI", name: "MIS RAUDLATUL WILDAN (B)", pbbJ1: 295, pbbJ2: 295, komandanJ1: 38, komandanJ2: 38, varfor: 136, kostum: 77, makeup: 72, pengurangan: 10 },
                { id: "SD-05", no: "05", level: "SD", levelLabel: "SD/MI", name: "MI AL GIFARI (B)", pbbJ1: 318, pbbJ2: 322, komandanJ1: 42, komandanJ2: 43, varfor: 150, kostum: 84, makeup: 79, pengurangan: 0 },
                { id: "SD-06", no: "06", level: "SD", levelLabel: "SD/MI", name: "SDN PANCAWATI 01", pbbJ1: 288, pbbJ2: 290, komandanJ1: 36, komandanJ2: 37, varfor: 130, kostum: 75, makeup: 70, pengurangan: 0 },
                { id: "SD-07", no: "07", level: "SD", levelLabel: "SD/MI", name: "MIS DARUSSALAM", pbbJ1: 306, pbbJ2: 309, komandanJ1: 39, komandanJ2: 40, varfor: 144, kostum: 80, makeup: 75, pengurangan: 5 },
                { id: "SD-08", no: "08", level: "SD", levelLabel: "SD/MI", name: "SDIT BIRRU WATTAQWA", pbbJ1: 310, pbbJ2: 314, komandanJ1: 41, komandanJ2: 41, varfor: 146, kostum: 81, makeup: 77, pengurangan: 0 },
                { id: "SD-09", no: "09", level: "SD", levelLabel: "SD/MI", name: "MIS RAUDLATUL WILDAN (A)", pbbJ1: 298, pbbJ2: 302, komandanJ1: 38, komandanJ2: 39, varfor: 138, kostum: 78, makeup: 73, pengurangan: 0 },
                { id: "SD-10", no: "10", level: "SD", levelLabel: "SD/MI", name: "SDN SETIA DARMA", pbbJ1: 320, pbbJ2: 324, komandanJ1: 43, komandanJ2: 43, varfor: 152, kostum: 85, makeup: 80, pengurangan: 0 },

                { id: "SMP-01", no: "01", level: "SMP", levelLabel: "SMP/MTs", name: "SMP BINA PUTERA BOGOR", pbbJ1: 372, pbbJ2: 376, komandanJ1: 46, komandanJ2: 46, varfor: 168, kostum: 90, makeup: 85, pengurangan: 0 },
                { id: "SMP-02", no: "02", level: "SMP", levelLabel: "SMP/MTs", name: "MTS TARBIYATUL AZHAR", pbbJ1: 364, pbbJ2: 368, komandanJ1: 44, komandanJ2: 45, varfor: 162, kostum: 88, makeup: 82, pengurangan: 5 },
                { id: "SMP-03", no: "03", level: "SMP", levelLabel: "SMP/MTs", name: "SMPN 18 KOTA BOGOR", pbbJ1: 377, pbbJ2: 381, komandanJ1: 47, komandanJ2: 47, varfor: 172, kostum: 92, makeup: 87, pengurangan: 0 },
                { id: "SMP-04", no: "04", level: "SMP", levelLabel: "SMP/MTs", name: "SMP AS-SYUJAIYAH", pbbJ1: 354, pbbJ2: 358, komandanJ1: 43, komandanJ2: 43, varfor: 158, kostum: 85, makeup: 80, pengurangan: 0 },
                { id: "SMP-05", no: "05", level: "SMP", levelLabel: "SMP/MTs", name: "SMPN 1 CIAWI (A)", pbbJ1: 368, pbbJ2: 372, komandanJ1: 45, komandanJ2: 45, varfor: 165, kostum: 89, makeup: 84, pengurangan: 10 },
                { id: "SMP-06", no: "06", level: "SMP", levelLabel: "SMP/MTs", name: "SMP NEGERI 1 CISARUA", pbbJ1: 361, pbbJ2: 363, komandanJ1: 43, komandanJ2: 44, varfor: 160, kostum: 87, makeup: 81, pengurangan: 0 },
                { id: "SMP-07", no: "07", level: "SMP", levelLabel: "SMP/MTs", name: "MTS SIROJUL IHSAN", pbbJ1: 348, pbbJ2: 350, komandanJ1: 42, komandanJ2: 42, varfor: 154, kostum: 83, makeup: 78, pengurangan: 0 },
                { id: "SMP-08", no: "08", level: "SMP", levelLabel: "SMP/MTs", name: "SMPN 1 CIAWI (B)", pbbJ1: 365, pbbJ2: 367, komandanJ1: 44, komandanJ2: 44, varfor: 163, kostum: 88, makeup: 83, pengurangan: 5 },
                { id: "SMP-09", no: "09", level: "SMP", levelLabel: "SMP/MTs", name: "SMP KUSUMA BANGSA BOGOR", pbbJ1: 340, pbbJ2: 344, komandanJ1: 41, komandanJ2: 41, varfor: 150, kostum: 81, makeup: 76, pengurangan: 0 },
                { id: "SMP-10", no: "10", level: "SMP", levelLabel: "SMP/MTs", name: "SMPN 2 CIGOMBONG", pbbJ1: 358, pbbJ2: 360, komandanJ1: 43, komandanJ2: 44, varfor: 159, kostum: 86, makeup: 81, pengurangan: 0 },
                { id: "SMP-11", no: "11", level: "SMP", levelLabel: "SMP/MTs", name: "SMP 1 ATAP CARINGIN", pbbJ1: 370, pbbJ2: 372, komandanJ1: 45, komandanJ2: 46, varfor: 166, kostum: 90, makeup: 85, pengurangan: 0 },
                { id: "SMP-12", no: "12", level: "SMP", levelLabel: "SMP/MTs", name: "MTS FATHAN MUBINA", pbbJ1: 350, pbbJ2: 352, komandanJ1: 42, komandanJ2: 42, varfor: 155, kostum: 84, makeup: 79, pengurangan: 5 },
                { id: "SMP-13", no: "13", level: "SMP", levelLabel: "SMP/MTs", name: "MTS INSAN TAKWA", pbbJ1: 344, pbbJ2: 346, komandanJ1: 41, komandanJ2: 42, varfor: 152, kostum: 82, makeup: 77, pengurangan: 0 },
                { id: "SMP-14", no: "14", level: "SMP", levelLabel: "SMP/MTs", name: "MTS AR-ROSYID 2", pbbJ1: 336, pbbJ2: 340, komandanJ1: 40, komandanJ2: 40, varfor: 148, kostum: 80, makeup: 75, pengurangan: 0 },
                { id: "SMP-15", no: "15", level: "SMP", levelLabel: "SMP/MTs", name: "SMP PGRI TUGU 207", pbbJ1: 362, pbbJ2: 364, komandanJ1: 44, komandanJ2: 44, varfor: 161, kostum: 87, makeup: 82, pengurangan: 0 },
                { id: "SMP-16", no: "16", level: "SMP", levelLabel: "SMP/MTs", name: "SMP NEGERI 2 CIAWI", pbbJ1: 352, pbbJ2: 354, komandanJ1: 42, komandanJ2: 43, varfor: 156, kostum: 84, makeup: 80, pengurangan: 10 },
                { id: "SMP-17", no: "17", level: "SMP", levelLabel: "SMP/MTs", name: "MTS DARUL FALAH CITEUREUP", pbbJ1: 366, pbbJ2: 368, komandanJ1: 45, komandanJ2: 45, varfor: 164, kostum: 89, makeup: 84, pengurangan: 0 },
                { id: "SMP-18", no: "18", level: "SMP", levelLabel: "SMP/MTs", name: "SMPN 1 CARINGIN", pbbJ1: 332, pbbJ2: 336, komandanJ1: 39, komandanJ2: 40, varfor: 145, kostum: 79, makeup: 74, pengurangan: 0 },
                { id: "SMP-19", no: "19", level: "SMP", levelLabel: "SMP/MTs", name: "SMP 12 KOTA BOGOR", pbbJ1: 356, pbbJ2: 358, komandanJ1: 43, komandanJ2: 43, varfor: 158, kostum: 85, makeup: 81, pengurangan: 5 },
                { id: "SMP-20", no: "20", level: "SMP", levelLabel: "SMP/MTs", name: "MTS FATHUSSA'ADAH", pbbJ1: 360, pbbJ2: 362, komandanJ1: 44, komandanJ2: 44, varfor: 160, kostum: 86, makeup: 82, pengurangan: 0 },

                { id: "SMA-01", no: "01", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMAN 1 CIJERUK", pbbJ1: 392, pbbJ2: 396, komandanJ1: 48, komandanJ2: 49, varfor: 178, kostum: 94, makeup: 89, pengurangan: 0 },
                { id: "SMA-02", no: "02", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMK WIKRAMA BOGOR", pbbJ1: 386, pbbJ2: 390, komandanJ1: 47, komandanJ2: 48, varfor: 174, kostum: 92, makeup: 87, pengurangan: 5 },
                { id: "SMA-03", no: "03", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMK KUSUMA BANGSA YASTIA", pbbJ1: 396, pbbJ2: 400, komandanJ1: 49, komandanJ2: 49, varfor: 182, kostum: 96, makeup: 91, pengurangan: 0 },
                { id: "SMA-04", no: "04", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMK BINA PROFESI", pbbJ1: 380, pbbJ2: 384, komandanJ1: 46, komandanJ2: 47, varfor: 170, kostum: 90, makeup: 85, pengurangan: 0 },
                { id: "SMA-05", no: "05", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMK MUHAMMADIYAH 2 CILEUNGSI", pbbJ1: 384, pbbJ2: 388, komandanJ1: 47, komandanJ2: 47, varfor: 172, kostum: 91, makeup: 86, pengurangan: 10 },
                { id: "SMA-06", no: "06", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMK BINA MANDIRI BOGOR", pbbJ1: 377, pbbJ2: 379, komandanJ1: 46, komandanJ2: 46, varfor: 168, kostum: 89, makeup: 84, pengurangan: 0 },
                { id: "SMA-07", no: "07", level: "SMA", levelLabel: "SMA/SMK/MA", name: "MAN 6 JAKARTA", pbbJ1: 372, pbbJ2: 376, komandanJ1: 45, komandanJ2: 45, varfor: 165, kostum: 88, makeup: 83, pengurangan: 0 },
                { id: "SMA-08", no: "08", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMA TUNAS HARAPAN", pbbJ1: 390, pbbJ2: 392, komandanJ1: 48, komandanJ2: 48, varfor: 176, kostum: 93, makeup: 88, pengurangan: 5 },
                { id: "SMA-09", no: "09", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMA PARADIGMA TANGERANG", pbbJ1: 368, pbbJ2: 370, komandanJ1: 44, komandanJ2: 45, varfor: 162, kostum: 86, makeup: 81, pengurangan: 0 },
                { id: "SMA-10", no: "10", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMK BAKTI INSANI", pbbJ1: 382, pbbJ2: 386, komandanJ1: 47, komandanJ2: 47, varfor: 171, kostum: 91, makeup: 86, pengurangan: 0 },
                { id: "SMA-11", no: "11", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMKN 4 BEKASI (A)", pbbJ1: 374, pbbJ2: 378, komandanJ1: 45, komandanJ2: 46, varfor: 166, kostum: 88, makeup: 83, pengurangan: 0 },
                { id: "SMA-12", no: "12", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMAS HARAPAN BANGSA", pbbJ1: 370, pbbJ2: 372, komandanJ1: 45, komandanJ2: 45, varfor: 164, kostum: 87, makeup: 82, pengurangan: 5 },
                { id: "SMA-13", no: "13", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMKN 4 BEKASI (B)", pbbJ1: 388, pbbJ2: 390, komandanJ1: 48, komandanJ2: 48, varfor: 175, kostum: 93, makeup: 88, pengurangan: 0 },
                { id: "SMA-14", no: "14", level: "SMA", levelLabel: "SMA/SMK/MA", name: "MA AL-FURQONIAH", pbbJ1: 362, pbbJ2: 366, komandanJ1: 44, komandanJ2: 44, varfor: 160, kostum: 85, makeup: 80, pengurangan: 0 },
                { id: "SMA-15", no: "15", level: "SMA", levelLabel: "SMA/SMK/MA", name: "MA SIROJUL ATHFAL (A)", pbbJ1: 378, pbbJ2: 382, komandanJ1: 46, komandanJ2: 47, varfor: 169, kostum: 90, makeup: 85, pengurangan: 0 },
                { id: "SMA-16", no: "16", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMK YASBAM", pbbJ1: 366, pbbJ2: 368, komandanJ1: 44, komandanJ2: 45, varfor: 161, kostum: 86, makeup: 81, pengurangan: 10 },
                { id: "SMA-17", no: "17", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMK BAKTI CANDRA", pbbJ1: 394, pbbJ2: 396, komandanJ1: 48, komandanJ2: 49, varfor: 179, kostum: 95, makeup: 90, pengurangan: 0 },
                { id: "SMA-18", no: "18", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMKN 1 PUNCAK CISARUA", pbbJ1: 360, pbbJ2: 362, komandanJ1: 43, komandanJ2: 44, varfor: 158, kostum: 84, makeup: 79, pengurangan: 0 },
                { id: "SMA-19", no: "19", level: "SMA", levelLabel: "SMA/SMK/MA", name: "MA SIROJUL ATHFAL (B)", pbbJ1: 375, pbbJ2: 377, komandanJ1: 46, komandanJ2: 46, varfor: 167, kostum: 89, makeup: 84, pengurangan: 5 },
                { id: "SMA-20", no: "20", level: "SMA", levelLabel: "SMA/SMK/MA", name: "SMK CITRA PARIWISATA", pbbJ1: 385, pbbJ2: 387, komandanJ1: 47, komandanJ2: 48, varfor: 173, kostum: 92, makeup: 87, pengurangan: 0 }
            ];

            /* =========================================================
               2. MATERI PENILAIAN RESMI (PBB, KOMANDAN, VARFOR, KOSTUM, MAKEUP)
               ========================================================= */
            const JURI_MATERI = {
                SD: [
                    { sec: "GERAKAN DITEMPAT", items: [
                        { no: 1, name: "Sikap Sempurna" }, { no: 2, name: "Hormat" }, { no: 3, name: "Hitung" },
                        { no: 4, name: "Istirahat Ditempat" }, { no: 5, name: "Periksa Kerapihan" }, { no: 6, name: "Setengah Lengan Lencang Kanan" },
                        { no: 7, name: "Lencang Kanan" }, { no: 8, name: "Hadap Kanan" }, { no: 9, name: "Hadap Kiri" },
                        { no: 10, name: "Balik Kanan" }, { no: 11, name: "Jalan Ditempat" }
                    ]},
                    { sec: "GERAKAN BERPINDAH TEMPAT", items: [
                        { no: 12, name: "3 Langkah ke Kiri" }, { no: 13, name: "3 Langkah ke Kanan" },
                        { no: 14, name: "3 Langkah ke Depan" }, { no: 15, name: "3 Langkah ke Belakang" }
                    ]},
                    { sec: "GERAKAN BERHENTI KE BERJALAN", items: [
                        { no: 16, name: "Langkah Tegap" }, { no: 17, name: "Langkah Biasa" }, { no: 18, name: "Langkah Perlahan" }
                    ]},
                    { sec: "GERAKAN BERJALAN KE BERJALAN", items: [
                        { no: 19, name: "Langkah Biasa ke Langkah Tegap" }, { no: 20, name: "Hormat Kanan" }, { no: 21, name: "Langkah Tegap ke Langkah Biasa" },
                        { no: 22, name: "2x Belok Kanan" }, { no: 23, name: "Tiap-tiap Banjar 2x Belok Kanan" }, { no: 24, name: "Ganti Langkah" },
                        { no: 25, name: "Hadap Kanan Henti" }, { no: 26, name: "Hadap Kiri Henti" }
                    ]},
                    { sec: "GERAKAN BUBAR", items: [
                        { no: 27, name: "Bubar Jalan" }
                    ]}
                ],
                SMP_SMA: [
                    { sec: "GERAKAN DI TEMPAT", items: [
                        { no: 1, name: "Sikap Sempurna" }, { no: 2, name: "Hormat" }, { no: 3, name: "Hitung" },
                        { no: 4, name: "Istirahat Ditempat" }, { no: 5, name: "Periksa Kerapihan" }, { no: 6, name: "Setengah Lengan Lencang Kanan" },
                        { no: 7, name: "Lencang Kanan" }, { no: 8, name: "Hadap Kanan" }, { no: 9, name: "Hadap Kiri" },
                        { no: 10, name: "Balik Kanan" }, { no: 11, name: "Jalan Ditempat" }
                    ]},
                    { sec: "GERAKAN BERPINDAH TEMPAT", items: [
                        { no: 12, name: "3 Langkah ke Kiri" }, { no: 13, name: "3 Langkah ke Kanan" },
                        { no: 14, name: "3 Langkah ke Depan" }, { no: 15, name: "3 Langkah ke Belakang" }
                    ]},
                    { sec: "GERAKAN BERHENTI KE BERJALAN", items: [
                        { no: 16, name: "Langkah Tegap" }, { no: 17, name: "Langkah Biasa" },
                        { no: 18, name: "Langkah Perlahan" }, { no: 19, name: "Lari Maju" }
                    ]},
                    { sec: "GERAKAN BERJALAN KE BERJALAN", items: [
                        { no: 20, name: "Langkah Biasa ke Langkah Tegap" }, { no: 21, name: "Hormat Kanan" }, { no: 22, name: "Langkah Tegap ke Langkah Biasa" },
                        { no: 23, name: "2x Belok Kanan" }, { no: 24, name: "Tiap-tiap Banjar 2x Belok Kanan" }, { no: 25, name: "Ganti Langkah" },
                        { no: 26, name: "Melintang Kanan" }, { no: 27, name: "Haluan Kanan" },
                        { no: 28, name: "Hadap Kanan Henti" }, { no: 29, name: "Hadap Kiri Henti" }, { no: 30, name: "Balik Kanan Henti" }
                    ]},
                    { sec: "GERAKAN BUBAR", items: [
                        { no: 31, name: "Bubar Jalan" }
                    ]}
                ],
                KOMANDAN: [
                    { sec: "PENILAIAN KOMANDAN PASUKAN", items: [
                        { no: 1, name: "Sikap" }, { no: 2, name: "Intonasi Suara" },
                        { no: 3, name: "Penguasaan Lapangan" }, { no: 4, name: "Penguasaan Materi" }
                    ]}
                ],
                VARFOR: [
                    { sec: "A. VARIASI", items: [
                        { no: 1, name: "Pembukaan / Opening" }, { no: 2, name: "Tingkat Kesulitan" }, { no: 3, name: "Kekompakan Gerakan" },
                        { no: 4, name: "Kreativitas" }, { no: 5, name: "Dinamika Gerakan" }, { no: 6, name: "Keserasian Gerak dan Kata" },
                        { no: 7, name: "Penjiwaan" }
                    ]},
                    { sec: "B. FORMASI", items: [
                        { no: 8, name: "Kekompakan Gerakan" }, { no: 9, name: "Kreativitas Bentuk Formasi" }, { no: 10, name: "Kerapihan Saf dan Banjar" },
                        { no: 11, name: "Penguasaan Arena Lomba" }, { no: 12, name: "Keserasian Gerak" }, { no: 13, name: "Penutupan / Ending" }
                    ]}
                ],
                KOSTUM: [
                    { sec: "PENILAIAN KOSTUM PASUKAN", items: [
                        { no: 1, name: "Keserasian Kostum dengan Tema Lomba" }, { no: 2, name: "Keseragaman Kostum Antar Anggota" },
                        { no: 3, name: "Kesesuaian Ukuran Kostum" }, { no: 4, name: "Kerapihan dan Kebersihan Kostum" },
                        { no: 5, name: "Kelengkapan Atribut Kostum" }, { no: 6, name: "Kesesuaian Kostum dengan Gerakan PBB" },
                        { no: 7, name: "Penampilan Keseluruhan" }
                    ]}
                ],
                MAKEUP: [
                    { sec: "PENILAIAN MAKE UP PASUKAN", items: [
                        { no: 1, name: "Kesesuaian Make Up dengan Tema Lomba" }, { no: 2, name: "Keseragaman Make Up Antar Anggota" },
                        { no: 3, name: "Kerapihan Aplikasi Make Up" }, { no: 4, name: "Ketepatan Pemilihan Warna" },
                        { no: 5, name: "Ketahanan Make Up Selama Tampil" }, { no: 6, name: "Kesesuaian Make Up dengan Kostum" },
                        { no: 7, name: "Kebersihan dan Kesehatan Kulit Wajah" }, { no: 8, name: "Ekspresi Wajah yang Mendukung Penampilan" },
                        { no: 9, name: "Kreativitas dan Inovasi Make Up" }, { no: 10, name: "Penampilan Keseluruhan" }
                    ]}
                ],
                PENGURANGAN: [
                    { sec: "KRITERIA PENGURANGAN NILAI (PENALTI)", items: [
                        { no: 1, name: "Pasukan Tidak Lengkap (< 15 Orang)" },
                        { no: 2, name: "Melebihi Batas Waktu Tampil (8 Menit 30 Detik)" },
                        { no: 3, name: "Menginjak atau Keluar Garis Arena Lomba" },
                        { no: 4, name: "Aba-aba Terlewat atau Tidak Sesuai Urutan" },
                        { no: 5, name: "Atribut / Perlengkapan Pasukan Jatuh di Arena" },
                        { no: 6, name: "Keterlambatan Daftar Ulang / Pemanggilan DP" }
                    ]}
                ]
            };

            const PENALTI_MASTER_ITEMS = JURI_MATERI.PENGURANGAN[0].items;

            const JURI_ROLE_CONFIG = {
                juri1: { id: "juri1", short: "JURI 1", name: "PAKDE SUROTO", label: "JURI 1 - PAKDE SUROTO" },
                juri2: { id: "juri2", short: "JURI 2", name: "PAKDE AGUS", label: "JURI 2 - PAKDE AGUS" },
                varfor: { id: "varfor", short: "JURI VARFOR", name: "KANG HANIF", label: "JURI VARFOR - KANG HANIF" },
                kostum_makeup: { id: "kostum_makeup", short: "JURI KOSTUM & MAKEUP", name: "TEH MANDA", label: "JURI KOSTUM & MAKEUP - TEH MANDA" }
            };

            const STORAGE_KEYS = {
                SCHOOLS: "lkbb_legacy_schools_v4",
                MATRIX: "lkbb_legacy_matrix_v3",
                REKAP: "lkbb_legacy_rekap_v3",
                TEMP: "lkbb_legacy_temp_v3",
                LIVE_VISIBLE: "lkbb_legacy_live_visible_v3"
            };
            const PORTAL_SESSION_HINT_KEY = "lkbb_legacy_session_hint_v1";

            function markPortalSessionActive() {
                safeStore.set(PORTAL_SESSION_HINT_KEY, "1");
            }

            function clearPortalSessionHint() {
                safeStore.remove(PORTAL_SESSION_HINT_KEY);
            }
            [
                "lkbb_legacy_admin_pin_v3",
                "lkbb_legacy_juri1_pin_v3",
                "lkbb_legacy_juri2_pin_v3"
            ].forEach(function (key) { safeStore.remove(key); });
            try {
                const cachedSchools = JSON.parse(safeStore.get(STORAGE_KEYS.SCHOOLS) || "[]");
                if (Array.isArray(cachedSchools)) {
                    cachedSchools.forEach(function (school) {
                        if (school && typeof school === "object") {
                            delete school.username;
                            delete school.password;
                        }
                    });
                    safeStore.set(STORAGE_KEYS.SCHOOLS, JSON.stringify(cachedSchools));
                }
            } catch (error) {
                safeStore.remove(STORAGE_KEYS.SCHOOLS);
            }

            let schoolsData = [];
            let scoreMatrix = {};
            let adminPin = "";
            let juri1Pin = "";
            let juri2Pin = "";
            let isAdminUnlocked = false;
            let unlockedPbbJudges = { juri1: true, juri2: false };
            let pinModalPurpose = "admin";
            let isLiveScorePublic = true;
            let liveScoreReturnTarget = "gate";

            let activeReportSchoolId = null;
            let activeReportCategory = "PBB";
            let activeLiveLevel = "SD";
            let activeLiveSortMode = "UTAMA";

            let juriRecords = [];
            let juriTempStore = {};
            let activePbbJudgeId = "juri1";
            let juriActiveSchoolId = "SD-01";
            let juriActiveTab = "pbb";
            let activeJuriAudioSession = null;
            let juriAudioStartTask = null;
            let juriAudioStopRequests = {};
            let attemptedAutoAudioStarts = {};
            let reportAudioObjectUrls = [];
            let reportAudioRenderToken = 0;
            let juriViewMode = "list";
            let juriSingleItemIndex = 0;
            let juriPickerLevel = "SD";
            let adminSchoolTab = "SD";
            let adminMatrixTab = "SD";
            let adminPenaltyLevel = "SD";
            let adminPenaltySchoolId = "SD-01";
            let pendingConfirmAction = null;

            /* =========================================================
               3. INISIALISASI DATA & MATRIKS NILAI (BOBOT RESMI PER ITEM)
               ========================================================= */
            const OFFICIAL_ITEM_TIERS = {
                SD: {
                    1: [2, 3, 4, 5, 6, 7, 8, 9],
                    2: [2, 3, 4, 5, 6, 7, 8, 9],
                    3: [2, 3, 4, 5, 6, 7, 8, 9],
                    4: [2, 3, 4, 5, 6, 7, 8, 9],
                    5: [3, 4, 5, 6, 7, 8, 9, 10],
                    6: [2, 3, 4, 5, 6, 7, 8, 9],
                    7: [3, 4, 5, 6, 7, 8, 9, 10],
                    8: [2, 3, 4, 5, 6, 7, 8, 9],
                    9: [2, 3, 4, 5, 6, 7, 8, 9],
                    10: [2, 3, 4, 5, 6, 7, 8, 9],
                    11: [2, 3, 4, 5, 6, 7, 8, 9],
                    12: [2, 3, 4, 5, 6, 7, 8, 9],
                    13: [2, 3, 4, 5, 6, 7, 8, 9],
                    14: [2, 3, 4, 5, 6, 7, 8, 9],
                    15: [2, 3, 4, 5, 6, 7, 8, 9],
                    16: [4, 6, 8, 10, 12, 14, 16, 18],
                    17: [3, 5, 7, 9, 11, 13, 15, 17],
                    18: [3, 5, 7, 9, 11, 13, 15, 17],
                    19: [4, 6, 8, 10, 12, 14, 16, 18],
                    20: [3, 5, 7, 9, 11, 13, 15, 17],
                    21: [3, 5, 7, 9, 11, 13, 15, 17],
                    22: [4, 6, 8, 10, 12, 14, 16, 18],
                    23: [4, 6, 8, 10, 12, 14, 16, 18],
                    24: [3, 5, 7, 9, 11, 13, 15, 17],
                    25: [3, 4, 5, 6, 7, 8, 9, 10],
                    26: [3, 4, 5, 6, 7, 8, 9, 10],
                    27: [3, 4, 5, 6, 7, 8, 9, 10]
                },
                SMP_SMA: {
                    1: [2, 3, 4, 5, 6, 7, 8, 9],
                    2: [2, 3, 4, 5, 6, 7, 8, 9],
                    3: [2, 3, 4, 5, 6, 7, 8, 9],
                    4: [2, 3, 4, 5, 6, 7, 8, 9],
                    5: [3, 4, 5, 6, 7, 8, 9, 10],
                    6: [2, 3, 4, 5, 6, 7, 8, 9],
                    7: [3, 4, 5, 6, 7, 8, 9, 10],
                    8: [2, 3, 4, 5, 6, 7, 8, 9],
                    9: [2, 3, 4, 5, 6, 7, 8, 9],
                    10: [2, 3, 4, 5, 6, 7, 8, 9],
                    11: [2, 3, 4, 5, 6, 7, 8, 9],
                    12: [2, 3, 4, 5, 6, 7, 8, 9],
                    13: [2, 3, 4, 5, 6, 7, 8, 9],
                    14: [2, 3, 4, 5, 6, 7, 8, 9],
                    15: [2, 3, 4, 5, 6, 7, 8, 9],
                    16: [4, 6, 8, 10, 12, 14, 16, 18],
                    17: [3, 5, 7, 9, 11, 13, 15, 17],
                    18: [3, 5, 7, 9, 11, 13, 15, 17],
                    19: [3, 5, 7, 9, 11, 13, 15, 17],
                    20: [4, 6, 8, 10, 12, 14, 16, 18],
                    21: [3, 5, 7, 9, 11, 13, 15, 17],
                    22: [3, 5, 7, 9, 11, 13, 15, 17],
                    23: [4, 6, 8, 10, 12, 14, 16, 18],
                    24: [4, 6, 8, 10, 12, 14, 16, 18],
                    25: [3, 5, 7, 9, 11, 13, 15, 17],
                    26: [5, 7, 9, 11, 13, 15, 17, 19],
                    27: [5, 7, 9, 11, 13, 15, 17, 19],
                    28: [3, 4, 5, 6, 7, 8, 9, 10],
                    29: [3, 4, 5, 6, 7, 8, 9, 10],
                    30: [3, 4, 5, 6, 7, 8, 9, 10],
                    31: [3, 4, 5, 6, 7, 8, 9, 10]
                },
                KOMANDAN: {
                    1: [2, 4, 6, 8, 10, 12, 14, 15],
                    2: [2, 4, 6, 8, 10, 12, 14, 15],
                    3: [2, 3, 4, 5, 6, 7, 8, 10],
                    4: [2, 3, 4, 5, 6, 7, 8, 10]
                },
                VARFOR: {
                    1: [3, 5, 7, 9, 11, 13, 15, 17],
                    2: [4, 6, 8, 10, 12, 14, 16, 18],
                    3: [4, 6, 8, 10, 12, 14, 16, 18],
                    4: [3, 5, 7, 9, 11, 13, 15, 17],
                    5: [3, 4, 5, 6, 7, 8, 9, 10],
                    6: [3, 4, 5, 6, 7, 8, 9, 10],
                    7: [3, 4, 5, 6, 7, 8, 9, 10],
                    8: [4, 6, 8, 10, 12, 14, 16, 18],
                    9: [4, 6, 8, 10, 12, 14, 16, 18],
                    10: [4, 6, 8, 10, 12, 14, 16, 18],
                    11: [3, 5, 7, 9, 11, 13, 15, 16],
                    12: [3, 4, 5, 6, 7, 8, 9, 10],
                    13: [3, 5, 7, 9, 11, 13, 15, 20]
                },
                KOSTUM: {
                    1: [3, 5, 7, 9, 11, 13, 15, 16],
                    2: [3, 5, 7, 9, 11, 13, 15, 16],
                    3: [3, 4, 5, 6, 7, 8, 9, 10],
                    4: [3, 5, 7, 9, 11, 13, 15, 16],
                    5: [3, 4, 5, 6, 7, 8, 9, 12],
                    6: [3, 5, 7, 9, 11, 13, 15, 16],
                    7: [3, 4, 5, 6, 7, 8, 9, 14]
                },
                MAKEUP: {
                    1: [2, 3, 4, 5, 6, 7, 8, 10],
                    2: [2, 3, 4, 5, 6, 7, 8, 10],
                    3: [2, 3, 4, 5, 6, 7, 8, 10],
                    4: [2, 3, 4, 5, 6, 7, 8, 10],
                    5: [2, 3, 4, 5, 6, 7, 8, 10],
                    6: [2, 3, 4, 5, 6, 7, 8, 10],
                    7: [2, 3, 4, 5, 6, 7, 8, 10],
                    8: [2, 3, 4, 5, 6, 7, 8, 10],
                    9: [2, 3, 4, 5, 6, 7, 8, 10],
                    10: [2, 3, 4, 5, 6, 7, 8, 10]
                }
            };

            function getOfficialItemOptions(cat, itemNo) {
                const map = OFFICIAL_ITEM_TIERS[cat] || {};
                const base8 = map[itemNo] ? map[itemNo].slice() : [2, 3, 4, 5, 6, 7, 8, 9];
                return [0].concat(base8);
            }

            function buildDefaultMatrix() {
                const m = {};
                Object.keys(JURI_MATERI).forEach(function (cat) {
                    if (cat === "PENGURANGAN") return;
                    m[cat] = {};
                    JURI_MATERI[cat].forEach(function (sec) {
                        sec.items.forEach(function (it) {
                            m[cat][it.no] = getOfficialItemOptions(cat, it.no);
                        });
                    });
                });
                return m;
            }

            function normalizePenaltyDetails(rawList, fallbackTotal) {
                const byNo = {};
                if (Array.isArray(rawList)) {
                    rawList.forEach(function (r) {
                        if (r && r.no !== undefined) {
                            byNo[r.no] = Number(r.score) || 0;
                        }
                    });
                }
                const list = PENALTI_MASTER_ITEMS.map(function (it) {
                    return {
                        no: it.no,
                        name: it.name,
                        score: byNo[it.no] !== undefined ? byNo[it.no] : 0
                    };
                });
                const currentSum = list.reduce(function (acc, item) { return acc + (Number(item.score) || 0); }, 0);
                if (currentSum === 0 && Number(fallbackTotal) > 0) {
                    list[0].score = Number(fallbackTotal);
                }
                return list;
            }

            function distributeTotalToItems(cat, totalTarget, splitJ1J2) {
                const sections = JURI_MATERI[cat] || [];
                const flat = [];
                sections.forEach(function (s) {
                    s.items.forEach(function (it) { flat.push(it); });
                });
                const count = flat.length || 1;
                const safeTotal = Math.max(0, Math.round(Number(totalTarget) || 0));
                const base = Math.floor(safeTotal / count);
                let rem = safeTotal - base * count;

                return flat.map(function (it) {
                    const val = base + (rem > 0 ? 1 : 0);
                    if (rem > 0) rem--;
                    if (splitJ1J2) {
                        const j1 = Math.floor(val / 2);
                        const j2 = val - j1;
                        return { no: it.no, name: it.name, j1: j1, j2: j2, score: val };
                    }
                    return { no: it.no, name: it.name, score: val };
                });
            }

            function buildSchoolDetailsFromScores(sc) {
                const materiKey = sc.level === "SD" ? "SD" : "SMP_SMA";
                const pbbJ1 = Number(sc.pbbJ1 !== undefined ? sc.pbbJ1 : Math.floor((sc.pbb || 0) / 2));
                const pbbJ2 = Number(sc.pbbJ2 !== undefined ? sc.pbbJ2 : ((sc.pbb || 0) - pbbJ1));
                const komJ1 = Number(sc.komandanJ1 !== undefined ? sc.komandanJ1 : Math.floor((sc.komandan || 0) / 2));
                const komJ2 = Number(sc.komandanJ2 !== undefined ? sc.komandanJ2 : ((sc.komandan || 0) - komJ1));

                const pbbList = distributeTotalToItems(materiKey, pbbJ1 + pbbJ2, true);
                const komList = distributeTotalToItems("KOMANDAN", komJ1 + komJ2, true);

                const vfRaw = distributeTotalToItems("VARFOR", sc.varfor, false);
                const vfList = vfRaw.map(function (r) {
                    const prefix = r.no <= 7 ? "VARIASI: " : "FORMASI: ";
                    return { no: r.no, name: prefix + r.name, score: r.score };
                });

                const existingPen = (sc.details && Array.isArray(sc.details.PENGURANGAN)) ? sc.details.PENGURANGAN : null;
                const penList = normalizePenaltyDetails(existingPen, sc.pengurangan || 0);
                const penSum = penList.reduce(function (a, b) { return a + (Number(b.score) || 0); }, 0);

                return {
                    PBB: pbbList,
                    KOMANDAN: komList,
                    VARFOR: vfList,
                    KOSTUM: distributeTotalToItems("KOSTUM", sc.kostum, false),
                    MAKEUP: distributeTotalToItems("MAKEUP", sc.makeup, false),
                    PENGURANGAN: penList,
                    _penSum: penSum
                };
            }

            function hydrateSchoolObject(raw) {
                const sc = Object.assign({}, raw);
                sc.pbbJ1 = Number(sc.pbbJ1 !== undefined ? sc.pbbJ1 : Math.floor((sc.pbb || 0) / 2));
                sc.pbbJ2 = Number(sc.pbbJ2 !== undefined ? sc.pbbJ2 : ((sc.pbb || 0) - sc.pbbJ1));
                sc.pbb = sc.pbbJ1 + sc.pbbJ2;

                sc.komandanJ1 = Number(sc.komandanJ1 !== undefined ? sc.komandanJ1 : Math.floor((sc.komandan || 0) / 2));
                sc.komandanJ2 = Number(sc.komandanJ2 !== undefined ? sc.komandanJ2 : ((sc.komandan || 0) - sc.komandanJ1));
                sc.komandan = sc.komandanJ1 + sc.komandanJ2;

                sc.varfor = Number(sc.varfor) || 0;
                sc.kostum = Number(sc.kostum) || 0;
                sc.makeup = Number(sc.makeup) || 0;

                if (sc.perfMinutes === undefined || sc.perfMinutes === null) sc.perfMinutes = "";
                if (sc.perfSeconds === undefined || sc.perfSeconds === null) sc.perfSeconds = "";

                if (!sc.details || !sc.details.PBB || !sc.details.KOMANDAN) {
                    const built = buildSchoolDetailsFromScores(sc);
                    sc.details = {
                        PBB: built.PBB,
                        KOMANDAN: built.KOMANDAN,
                        VARFOR: built.VARFOR,
                        KOSTUM: built.KOSTUM,
                        MAKEUP: built.MAKEUP,
                        PENGURANGAN: built.PENGURANGAN
                    };
                    sc.pengurangan = built._penSum;
                } else {
                    sc.details.PENGURANGAN = normalizePenaltyDetails(sc.details.PENGURANGAN, sc.pengurangan || 0);
                    sc.pengurangan = sc.details.PENGURANGAN.reduce(function (a, b) { return a + (Number(b.score) || 0); }, 0);
                }

                sc.juaraUtama = sc.pbb + sc.komandan;
                sc.juaraUmum = Math.max(0, sc.juaraUtama + sc.varfor - sc.pengurangan);
                return sc;
            }

            function loadAllState() {
                try {
                    const rawSchools = safeStore.get(STORAGE_KEYS.SCHOOLS);
                    const parsedSchools = rawSchools ? JSON.parse(rawSchools) : null;
                    schoolsData = (Array.isArray(parsedSchools) && parsedSchools.length === 50)
                        ? parsedSchools.map(hydrateSchoolObject)
                        : DEFAULT_SCHOOLS.map(hydrateSchoolObject);
                } catch (e) {
                    schoolsData = DEFAULT_SCHOOLS.map(hydrateSchoolObject);
                }

                try {
                    const rawMtx = safeStore.get(STORAGE_KEYS.MATRIX);
                    const parsedMtx = rawMtx ? JSON.parse(rawMtx) : null;
                    if (parsedMtx && parsedMtx.SD && parsedMtx.KOMANDAN && parsedMtx.MAKEUP) {
                        Object.keys(parsedMtx).forEach(function (cat) {
                            Object.keys(parsedMtx[cat]).forEach(function (noKey) {
                                const arr = parsedMtx[cat][noKey];
                                if (Array.isArray(arr) && arr.length === 8) {
                                    parsedMtx[cat][noKey] = [0].concat(arr);
                                }
                            });
                        });
                        scoreMatrix = parsedMtx;
                    } else {
                        scoreMatrix = buildDefaultMatrix();
                    }
                } catch (e) {
                    scoreMatrix = buildDefaultMatrix();
                }

                const rawLiveVis = safeStore.get(STORAGE_KEYS.LIVE_VISIBLE);
                isLiveScorePublic = rawLiveVis === null ? true : rawLiveVis === "1";

                try {
                    const rawRekap = safeStore.get(STORAGE_KEYS.REKAP);
                    juriRecords = rawRekap ? JSON.parse(rawRekap) : [];
                    if (!Array.isArray(juriRecords)) juriRecords = [];
                } catch (e) {
                    juriRecords = [];
                }

                try {
                    const rawTemp = safeStore.get(STORAGE_KEYS.TEMP);
                    juriTempStore = rawTemp ? JSON.parse(rawTemp) : {};
                    if (!juriTempStore || typeof juriTempStore !== "object") juriTempStore = {};
                } catch (e) {
                    juriTempStore = {};
                }
            }

            function persistSchools() {
                safeStore.set(STORAGE_KEYS.SCHOOLS, JSON.stringify(schoolsData));
                queueApiStateSync();
            }
            function persistMatrix() {
                safeStore.set(STORAGE_KEYS.MATRIX, JSON.stringify(scoreMatrix));
                queueApiStateSync();
            }
            function persistRekap() {
                safeStore.set(STORAGE_KEYS.REKAP, JSON.stringify(juriRecords));
                queueApiStateSync();
            }
            function persistTemp() {
                safeStore.set(STORAGE_KEYS.TEMP, JSON.stringify(juriTempStore));
                queueApiStateSync();
            }

            function escapeHtml(str) {
                return String(str || "")
                    .replace(/&/g, "&amp;")
                    .replace(/</g, "&lt;")
                    .replace(/>/g, "&gt;")
                    .replace(/"/g, "&quot;");
            }

            function showToast(msg, type) {
                const wrap = document.getElementById("toastContainer");
                if (!wrap) return;
                const el = document.createElement("div");
                el.className = "toast-item " + (type || "");
                el.textContent = msg;
                wrap.appendChild(el);
                setTimeout(function () {
                    if (el.parentNode) el.parentNode.removeChild(el);
                }, 3000);
            }

            const JURI_AUDIO_DB_NAME = "lkbb-pasopati-juri-audio";
            const JURI_AUDIO_STORE_NAME = "recordings";
            let juriAudioDbPromise = null;

            function openJuriAudioDb() {
                if (!window.indexedDB) {
                    return Promise.reject(new Error("Penyimpanan audio browser tidak tersedia."));
                }
                if (juriAudioDbPromise) return juriAudioDbPromise;

                juriAudioDbPromise = new Promise(function (resolve, reject) {
                    const request = window.indexedDB.open(JURI_AUDIO_DB_NAME, 1);
                    request.onupgradeneeded = function () {
                        const db = request.result;
                        if (!db.objectStoreNames.contains(JURI_AUDIO_STORE_NAME)) {
                            const store = db.createObjectStore(JURI_AUDIO_STORE_NAME, { keyPath: "id" });
                            store.createIndex("schoolId", "schoolId", { unique: false });
                        }
                    };
                    request.onsuccess = function () { resolve(request.result); };
                    request.onerror = function () {
                        juriAudioDbPromise = null;
                        reject(request.error || new Error("Database rekaman suara gagal dibuka."));
                    };
                });
                return juriAudioDbPromise;
            }

            function storeJuriAudioClip(clip) {
                return openJuriAudioDb().then(function (db) {
                    return new Promise(function (resolve, reject) {
                        const transaction = db.transaction(JURI_AUDIO_STORE_NAME, "readwrite");
                        transaction.objectStore(JURI_AUDIO_STORE_NAME).put(clip);
                        transaction.oncomplete = function () { resolve(); };
                        transaction.onerror = function () {
                            reject(transaction.error || new Error("Rekaman suara gagal disimpan."));
                        };
                        transaction.onabort = function () {
                            reject(transaction.error || new Error("Penyimpanan rekaman suara dibatalkan."));
                        };
                    });
                });
            }

            function getJuriAudioClips(schoolId) {
                return openJuriAudioDb().then(function (db) {
                    return new Promise(function (resolve, reject) {
                        const transaction = db.transaction(JURI_AUDIO_STORE_NAME, "readonly");
                        const index = transaction.objectStore(JURI_AUDIO_STORE_NAME).index("schoolId");
                        const request = index.getAll(window.IDBKeyRange.only(schoolId));
                        request.onsuccess = function () {
                            resolve((request.result || []).sort(function (a, b) {
                                return String(a.createdAt).localeCompare(String(b.createdAt));
                            }));
                        };
                        request.onerror = function () {
                            reject(request.error || new Error("Rekaman suara gagal dibaca."));
                        };
                    });
                });
            }

            function deleteJuriAudioClips(schoolId, category, judgeId) {
                return getJuriAudioClips(schoolId).then(function (clips) {
                    const targets = clips.filter(function (clip) {
                        return (!category || clip.category === category) &&
                            (!judgeId || clip.judgeId === judgeId);
                    });
                    if (targets.length === 0) return 0;
                    return openJuriAudioDb().then(function (db) {
                        return new Promise(function (resolve, reject) {
                            const transaction = db.transaction(JURI_AUDIO_STORE_NAME, "readwrite");
                            const store = transaction.objectStore(JURI_AUDIO_STORE_NAME);
                            targets.forEach(function (clip) { store.delete(clip.id); });
                            transaction.oncomplete = function () { resolve(targets.length); };
                            transaction.onerror = function () {
                                reject(transaction.error || new Error("Rekaman suara gagal dihapus."));
                            };
                            transaction.onabort = function () {
                                reject(transaction.error || new Error("Penghapusan rekaman suara dibatalkan."));
                            };
                        });
                    });
                });
            }

            function clearJuriAudioClips() {
                return openJuriAudioDb().then(function (db) {
                    return new Promise(function (resolve, reject) {
                        const transaction = db.transaction(JURI_AUDIO_STORE_NAME, "readwrite");
                        transaction.objectStore(JURI_AUDIO_STORE_NAME).clear();
                        transaction.oncomplete = function () { resolve(); };
                        transaction.onerror = function () {
                            reject(transaction.error || new Error("Rekaman suara gagal dibersihkan."));
                        };
                        transaction.onabort = function () {
                            reject(transaction.error || new Error("Pembersihan rekaman suara dibatalkan."));
                        };
                    });
                });
            }

            function formatAudioDuration(seconds) {
                const safeSeconds = Math.max(0, Math.floor(Number(seconds) || 0));
                const minutes = Math.floor(safeSeconds / 60);
                return String(minutes).padStart(2, "0") + ":" + String(safeSeconds % 60).padStart(2, "0");
            }

            function getAudioCategoryInfo(tab) {
                const categories = {
                    pbb: { id: "pbb", label: "PBB & Komandan" },
                    varfor: { id: "varfor", label: "Variasi & Formasi" },
                    kostum: { id: "kostum", label: "Kostum" },
                    makeup: { id: "makeup", label: "Make Up" }
                };
                return categories[tab] || categories.pbb;
            }

            function getCurrentJuriAudioContext() {
                const school = getActiveSchoolObj();
                const judge = getActiveJudgeForTab(juriActiveTab);
                const category = getAudioCategoryInfo(juriActiveTab);
                return {
                    schoolId: school.id,
                    schoolName: school.name,
                    category: category.id,
                    categoryLabel: category.label,
                    judgeId: judge.id,
                    judgeName: judge.label
                };
            }

            function getJuriAudioContextKey(context) {
                return [context.schoolId, context.category, context.judgeId].join("::");
            }

            function isJuriAudioContextActive(context) {
                if (!context || juriActiveSchoolId !== context.schoolId || juriActiveTab !== context.category) return false;
                const judge = getActiveJudgeForTab(juriActiveTab);
                return Boolean(judge && judge.id === context.judgeId);
            }

            function refreshJuriAudioControl(isLocked) {
                const button = document.getElementById("btnJuriAudioRecording");
                const status = document.getElementById("juriAudioRecordingStatus");
                if (!button || !status) return;

                const context = getCurrentJuriAudioContext();
                const contextKey = getJuriAudioContextKey(context);
                const session = activeJuriAudioSession;
                const isRecording = Boolean(session && getJuriAudioContextKey(session.context) === contextKey);
                const isStarting = Boolean(juriAudioStartTask && juriAudioStartTask.key === contextKey);

                status.classList.toggle("is-recording", isRecording);
                if (isRecording) {
                    status.textContent = "● MEREKAM • " + formatAudioDuration((Date.now() - session.startedAt) / 1000);
                    button.textContent = "■ Hentikan & Simpan";
                    button.classList.add("is-recording");
                    button.disabled = false;
                    return;
                }

                button.classList.remove("is-recording");
                button.textContent = isStarting ? "Meminta Izin..." : "🎙 Mulai Rekam";
                button.disabled = Boolean(isLocked || isStarting);
                status.textContent = isStarting
                    ? "Menunggu izin mikrofon..."
                    : "Rekaman dimulai manual atau otomatis saat nilai pertama dipilih.";
            }

            async function stopJuriAudioRecording(isComplete, contextKey) {
                let session = activeJuriAudioSession;
                if (!session) {
                    if (juriAudioStartTask && (!contextKey || juriAudioStartTask.key === contextKey)) {
                        const task = juriAudioStartTask;
                        juriAudioStopRequests[task.key] = Boolean(isComplete);
                        await task.promise;
                        session = activeJuriAudioSession;
                    }
                }
                if (!session) return false;
                if (contextKey && getJuriAudioContextKey(session.context) !== contextKey) return false;
                if (session.stopPromise) return session.stopPromise;

                session.isComplete = Boolean(isComplete);
                session.stopPromise = new Promise(function (resolve) {
                    session.resolveStop = resolve;
                });
                if (session.recorder.state === "recording") {
                    try {
                        session.recorder.stop();
                    } catch (error) {
                        clearInterval(session.timer);
                        session.stream.getTracks().forEach(function (track) { track.stop(); });
                        if (activeJuriAudioSession === session) activeJuriAudioSession = null;
                        showToast(error.message || "Perekaman suara gagal dihentikan dengan benar.", "error");
                        session.resolveStop(false);
                    }
                } else {
                    session.resolveStop(false);
                }
                return session.stopPromise;
            }

            async function startJuriAudioRecording(context, isAutomatic) {
                const contextKey = getJuriAudioContextKey(context);
                const existing = activeJuriAudioSession;
                if (existing && getJuriAudioContextKey(existing.context) === contextKey && existing.recorder.state === "recording") {
                    return true;
                }
                if (juriAudioStartTask) {
                    if (juriAudioStartTask.key === contextKey) return juriAudioStartTask.promise;
                    await juriAudioStartTask.promise;
                    return false;
                }
                if (isAutomatic && attemptedAutoAudioStarts[contextKey]) return false;
                if (isAutomatic) attemptedAutoAudioStarts[contextKey] = true;

                const task = { key: contextKey, promise: null };
                task.promise = (async function () {
                    let acquiredStream = null;
                    try {
                        if (isSchoolLocked(context.schoolId)) {
                            throw new Error("Kategori ini sudah tersimpan dan terkunci.");
                        }
                        if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                            throw new Error("Akses mikrofon memerlukan HTTPS atau localhost pada browser ini.");
                        }
                        if (!window.MediaRecorder) {
                            throw new Error("Browser ini belum mendukung perekaman audio.");
                        }

                        if (activeJuriAudioSession) await stopJuriAudioRecording(false);
                        if (!isJuriAudioContextActive(context)) return false;

                        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                        acquiredStream = stream;
                        if (!isJuriAudioContextActive(context)) {
                            stream.getTracks().forEach(function (track) { track.stop(); });
                            delete juriAudioStopRequests[contextKey];
                            return false;
                        }

                        const preferredTypes = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"];
                        let recorder = null;
                        for (let i = 0; i < preferredTypes.length; i++) {
                            if (window.MediaRecorder.isTypeSupported && window.MediaRecorder.isTypeSupported(preferredTypes[i])) {
                                recorder = new MediaRecorder(stream, { mimeType: preferredTypes[i] });
                                break;
                            }
                        }
                        if (!recorder) recorder = new MediaRecorder(stream);

                        const session = {
                            context: context,
                            recorder: recorder,
                            stream: stream,
                            chunks: [],
                            startedAt: Date.now(),
                            isComplete: false,
                            stopPromise: null,
                            resolveStop: null,
                            timer: null
                        };

                        recorder.addEventListener("dataavailable", function (event) {
                            if (event.data && event.data.size > 0) session.chunks.push(event.data);
                        });
                        recorder.addEventListener("error", function () {
                            showToast("Terjadi masalah saat merekam audio. Periksa mikrofon dan coba lagi.", "error");
                            stopJuriAudioRecording(false, contextKey);
                        });
                        recorder.addEventListener("stop", async function () {
                            clearInterval(session.timer);
                            stream.getTracks().forEach(function (track) { track.stop(); });
                            const blob = new Blob(session.chunks, { type: recorder.mimeType || "audio/webm" });
                            try {
                                if (blob.size === 0) throw new Error("Tidak ada audio yang berhasil direkam.");
                                await storeJuriAudioClip({
                                    id: "audio-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10),
                                    schoolId: context.schoolId,
                                    schoolName: context.schoolName,
                                    category: context.category,
                                    categoryLabel: context.categoryLabel,
                                    judgeId: context.judgeId,
                                    judgeName: context.judgeName,
                                    createdAt: new Date().toISOString(),
                                    duration: (Date.now() - session.startedAt) / 1000,
                                    isComplete: session.isComplete,
                                    blob: blob
                                });
                                showToast(
                                    session.isComplete
                                        ? "Rekaman " + context.categoryLabel + " tersimpan."
                                        : "Rekaman sementara " + context.categoryLabel + " tersimpan.",
                                    "success"
                                );
                                if (activeReportSchoolId === context.schoolId) {
                                    const school = schoolsData.find(function (item) { return item.id === context.schoolId; });
                                    if (school) renderReportAudioRecordings(school);
                                }
                            } catch (error) {
                                showToast(error.message || "Rekaman suara gagal disimpan.", "error");
                            } finally {
                                if (activeJuriAudioSession === session) activeJuriAudioSession = null;
                                if (session.resolveStop) session.resolveStop(true);
                                refreshJuriAudioControl(isSchoolLocked(juriActiveSchoolId));
                            }
                        });

                        activeJuriAudioSession = session;
                        try {
                            recorder.start(1000);
                        } catch (error) {
                            activeJuriAudioSession = null;
                            stream.getTracks().forEach(function (track) { track.stop(); });
                            throw error;
                        }
                        session.timer = setInterval(function () {
                            refreshJuriAudioControl(isSchoolLocked(juriActiveSchoolId));
                        }, 1000);
                        refreshJuriAudioControl(isSchoolLocked(juriActiveSchoolId));

                        if (Object.prototype.hasOwnProperty.call(juriAudioStopRequests, contextKey)) {
                            const wasComplete = juriAudioStopRequests[contextKey];
                            delete juriAudioStopRequests[contextKey];
                            await stopJuriAudioRecording(wasComplete, contextKey);
                        }
                        return true;
                    } catch (error) {
                        delete juriAudioStopRequests[contextKey];
                        if (acquiredStream && (!activeJuriAudioSession || activeJuriAudioSession.stream !== acquiredStream)) {
                            acquiredStream.getTracks().forEach(function (track) { track.stop(); });
                        }
                        showToast(error.message || "Tidak dapat memulai rekaman suara.", "error");
                        return false;
                    }
                })();
                juriAudioStartTask = task;
                refreshJuriAudioControl(isSchoolLocked(juriActiveSchoolId));
                try {
                    return await task.promise;
                } finally {
                    if (juriAudioStartTask === task) juriAudioStartTask = null;
                    refreshJuriAudioControl(isSchoolLocked(juriActiveSchoolId));
                }
            }

            window.toggleJuriAudioRecording = function () {
                const context = getCurrentJuriAudioContext();
                const contextKey = getJuriAudioContextKey(context);
                if (activeJuriAudioSession && getJuriAudioContextKey(activeJuriAudioSession.context) === contextKey) {
                    stopJuriAudioRecording(false, contextKey);
                    return;
                }
                attemptedAutoAudioStarts[contextKey] = false;
                startJuriAudioRecording(context, false);
            };

            function renderReportAudioRecordings(school) {
                const panel = document.getElementById("reportAudioRecordings");
                if (!panel) return;
                const category = activeReportCategory === "PBB" || activeReportCategory === "KOMANDAN"
                    ? "pbb"
                    : activeReportCategory.toLowerCase();
                if (category === "pengurangan") {
                    panel.style.display = "none";
                    return;
                }

                panel.style.display = "block";
                const token = ++reportAudioRenderToken;
                reportAudioObjectUrls.forEach(function (url) { URL.revokeObjectURL(url); });
                reportAudioObjectUrls = [];
                panel.innerHTML =
                    '<div class="report-audio-title">🎙 Rekaman Juri — ' + escapeHtml(getAudioCategoryInfo(category).label) + '</div>' +
                    '<div class="report-audio-empty">Memuat rekaman...</div>';

                getJuriAudioClips(school.id).then(function (clips) {
                    if (token !== reportAudioRenderToken) return;
                    const matching = clips.filter(function (clip) { return clip.category === category; });
                    if (matching.length === 0) {
                        panel.innerHTML =
                            '<div class="report-audio-title">🎙 Rekaman Juri — ' + escapeHtml(getAudioCategoryInfo(category).label) + '</div>' +
                            '<div class="report-audio-empty">Belum ada rekaman suara untuk kategori ini.</div>';
                        return;
                    }

                    panel.innerHTML =
                        '<div class="report-audio-title">🎙 Rekaman Juri — ' + escapeHtml(getAudioCategoryInfo(category).label) + '</div>' +
                        matching.map(function (clip, index) {
                            return '<div class="report-audio-clip">' +
                                '<div class="report-audio-clip-name">' + escapeHtml(clip.judgeName) +
                                    '<span class="report-audio-clip-state">' +
                                        (clip.isComplete ? "Kategori selesai" : "Rekaman parsial") +
                                        " • " + formatAudioDuration(clip.duration) +
                                        " • " + new Date(clip.createdAt).toLocaleString("id-ID") +
                                    '</span>' +
                                '</div>' +
                                '<audio controls preload="none" data-report-audio-index="' + index + '" aria-label="Rekaman ' + escapeHtml(clip.judgeName) + '"></audio>' +
                            '</div>';
                        }).join("");

                    panel.querySelectorAll("audio[data-report-audio-index]").forEach(function (player) {
                        const clip = matching[Number(player.getAttribute("data-report-audio-index"))];
                        if (!clip || !(clip.blob instanceof Blob)) return;
                        const url = URL.createObjectURL(clip.blob);
                        reportAudioObjectUrls.push(url);
                        player.src = url;
                    });
                }).catch(function (error) {
                    if (token !== reportAudioRenderToken) return;
                    panel.innerHTML =
                        '<div class="report-audio-title">🎙 Rekaman Juri</div>' +
                        '<div class="report-audio-empty">Rekaman gagal dimuat: ' + escapeHtml(error.message) + '</div>';
                });
            }

            /* =========================================================
               4. ROUTER 5 HALAMAN TERISOLASI PENUH
               ========================================================= */
            const PAGE_IDS = ["page-portal", "page-gate", "page-rapor", "page-livescore", "page-judge"];

            function showOnlyPage(targetId) {
                if (targetId !== "page-judge") stopJuriAudioRecording(false);
                PAGE_IDS.forEach(function (id) {
                    const el = document.getElementById(id);
                    if (!el) return;
                    if (id === targetId) {
                        el.classList.add("active");
                    } else {
                        el.classList.remove("active");
                    }
                });

                if (targetId === "page-judge") {
                    document.body.classList.add("is-judge-active");
                } else {
                    document.body.classList.remove("is-judge-active");
                }
                window.scrollTo({ top: 0, behavior: "instant" });
                updateActiveScoringSectionHeader();
            }

            window.goToPortal = function () {
                showOnlyPage("page-portal");
            };

            window.goToGate = function () {
                const err = document.getElementById("schoolLoginError");
                if (err) err.style.display = "none";
                updateLiveScoreGateUI();
                if (isAdminUnlocked || safeStore.get(PORTAL_SESSION_HINT_KEY) === "1") {
                    window.lockAdminSession(true);
                    return;
                }
                showOnlyPage("page-gate");
            };

            window.goToLiveScore = async function () {
                try {
                    if (!(await refreshPublicLiveScore())) {
                        showToast("Live Score Publik sedang ditutup sementara oleh Admin Panitia.", "error");
                        return;
                    }
                } catch (error) {
                    console.error("[Portal] Gagal memuat live score terbaru.", error);
                    showToast(error.message || "Live score gagal dimuat dari server.", "error");
                    return;
                }
                if (!isLiveScorePublic) {
                    showToast("Live Score Publik sedang ditutup sementara oleh Admin Panitia.", "error");
                    updateLiveScoreGateUI();
                    return;
                }
                liveScoreReturnTarget = "gate";
                updateLiveScoreHeaderUI();
                showOnlyPage("page-livescore");
                renderLiveScoreList();
            };

            window.openAdminLiveScoreMonitor = function () {
                closeModal("adminHubModal");
                liveScoreReturnTarget = "judge";
                updateLiveScoreHeaderUI();
                showOnlyPage("page-livescore");
                renderLiveScoreList();
                showToast("Mode Pantau Live Score Khusus Panitia", "success");
            };

            window.handleBackFromLiveScore = function () {
                if (liveScoreReturnTarget === "judge") {
                    showOnlyPage("page-judge");
                } else {
                    window.goToGate();
                }
            };

            function updateLiveScoreHeaderUI() {
                const btnText = document.getElementById("btnBackFromLiveScoreText");
                const badge = document.getElementById("liveScoreHeaderBadge");
                if (liveScoreReturnTarget === "judge") {
                    if (btnText) btnText.textContent = "Kembali ke Lembar Juri";
                    if (badge) {
                        badge.textContent = isLiveScorePublic ? "PANTAU PANITIA (PUBLIK ON)" : "PANTAU PANITIA (PUBLIK OFF)";
                    }
                } else {
                    if (btnText) btnText.textContent = "Kembali ke Gerbang Rekap";
                    if (badge) badge.textContent = "LIVE SCORE PUBLIK";
                }
            }

            function updateActiveScoringSectionHeader() {
                const floatingHeader = document.getElementById("activeScoringSectionHeader");
                const judgePage = document.getElementById("page-judge");
                const rowsContainer = document.getElementById("juriScoringRowsContainer");
                const stickyHead = document.querySelector("#page-judge .scoring-sticky-head");
                const sheet = document.querySelector("#page-judge .scoring-sheet-box");
                if (!floatingHeader || !judgePage || !rowsContainer || !stickyHead || !sheet ||
                    !judgePage.classList.contains("active") || juriViewMode !== "list") {
                    if (floatingHeader) floatingHeader.style.display = "none";
                    return;
                }

                const threshold = stickyHead.getBoundingClientRect().bottom;
                const rowsRect = rowsContainer.getBoundingClientRect();
                if (rowsRect.top > threshold || rowsRect.bottom <= threshold) {
                    floatingHeader.style.display = "none";
                    return;
                }

                const headers = rowsContainer.querySelectorAll(".section-divider-bar");
                let activeHeader = null;
                headers.forEach(function (header) {
                    if (header.getBoundingClientRect().top <= threshold + 1) activeHeader = header;
                });
                if (!activeHeader) {
                    floatingHeader.style.display = "none";
                    return;
                }

                if (floatingHeader.dataset.headerHtml !== activeHeader.innerHTML) {
                    floatingHeader.innerHTML = activeHeader.innerHTML;
                    floatingHeader.dataset.headerHtml = activeHeader.innerHTML;
                }
                floatingHeader.classList.toggle("komandan", activeHeader.classList.contains("komandan"));

                const sheetRect = sheet.getBoundingClientRect();
                floatingHeader.style.left = sheetRect.left + "px";
                floatingHeader.style.width = sheetRect.width + "px";
                floatingHeader.style.top = threshold + "px";
                floatingHeader.style.display = "flex";
            }

            let activeScoringHeaderUpdatePending = false;
            function scheduleActiveScoringSectionHeaderUpdate() {
                if (activeScoringHeaderUpdatePending) return;
                activeScoringHeaderUpdatePending = true;
                window.requestAnimationFrame(function () {
                    activeScoringHeaderUpdatePending = false;
                    updateActiveScoringSectionHeader();
                });
            }

            window.addEventListener("scroll", scheduleActiveScoringSectionHeaderUpdate, { passive: true });
            window.addEventListener("resize", scheduleActiveScoringSectionHeaderUpdate);

            window.openJudgeWorkspace = function () {
                showOnlyPage("page-judge");
                renderJudgeWorkspace();
            };

            /* =========================================================
               4B. KONTROL TOGGLE VISIBILITAS LIVE SCORE (ADMIN)
               ========================================================= */
            function updateLiveScoreGateUI() {
                const btnOpen = document.getElementById("btnOpenLiveScore");
                const note = document.getElementById("liveScoreGateStatusNote");
                const pill = document.getElementById("liveScoreGateStatusPill");
                const ring = document.getElementById("liveScoreEmblemRing");

                if (btnOpen) {
                    if (isLiveScorePublic) {
                        btnOpen.disabled = false;
                        btnOpen.classList.remove("is-disabled");
                        btnOpen.textContent = "BUKA LIVE SCORE →";
                    } else {
                        btnOpen.disabled = true;
                        btnOpen.classList.add("is-disabled");
                        btnOpen.textContent = "LIVE SCORE DITUTUP";
                    }
                }
                if (pill) {
                    pill.classList.toggle("is-closed", !isLiveScorePublic);
                }
                if (ring) {
                    ring.classList.toggle("is-closed", !isLiveScorePublic);
                }
                if (note) {
                    note.textContent = isLiveScorePublic ? "Live Score Aktif" : "Live Score Ditutup";
                }
            }

            function updateLiveScoreToggleButton() {
                const btn = document.getElementById("btnToggleLiveScoreAdmin");
                const lbl = document.getElementById("btnToggleLiveScoreLabel");
                if (!btn || !lbl) return;

                if (isLiveScorePublic) {
                    btn.classList.remove("is-off");
                    btn.classList.add("is-on");
                    btn.setAttribute("aria-pressed", "true");
                    lbl.textContent = "LIVE SCORE: ON";
                } else {
                    btn.classList.remove("is-on");
                    btn.classList.add("is-off");
                    btn.setAttribute("aria-pressed", "false");
                    lbl.textContent = "LIVE SCORE: OFF";
                }
            }

            window.toggleLiveScoreVisibility = function () {
                isLiveScorePublic = !isLiveScorePublic;
                safeStore.set(STORAGE_KEYS.LIVE_VISIBLE, isLiveScorePublic ? "1" : "0");
                queueApiStateSync();
                updateLiveScoreToggleButton();
                updateLiveScoreGateUI();

                const livePage = document.getElementById("page-livescore");
                if (!isLiveScorePublic && livePage && livePage.classList.contains("active")) {
                    window.goToGate();
                }

                showToast(
                    isLiveScorePublic
                        ? "Live Score Publik DIAKTIFKAN (ON)."
                        : "Live Score Publik DINONAKTIFKAN (OFF).",
                    isLiveScorePublic ? "success" : "error"
                );
            };

            /* =========================================================
               4C. MODE LAYAR PENUH (FULLSCREEN TOGGLE)
               ========================================================= */
            function updateFullscreenButtonUI() {
                const isFs = Boolean(
                    document.fullscreenElement ||
                    document.webkitFullscreenElement ||
                    document.msFullscreenElement
                );
                const icon = document.getElementById("fullscreenBtnIcon");
                const label = document.getElementById("fullscreenBtnLabel");
                if (icon) icon.textContent = isFs ? "✕" : "⛶";
                if (label) label.textContent = isFs ? "Keluar Penuh" : "Layar Penuh";
            }

            window.toggleFullscreenMode = function () {
                const docEl = document.documentElement;
                const isFs = Boolean(
                    document.fullscreenElement ||
                    document.webkitFullscreenElement ||
                    document.msFullscreenElement
                );

                if (!isFs) {
                    const req = docEl.requestFullscreen || docEl.webkitRequestFullscreen || docEl.msRequestFullscreen;
                    if (req) {
                        Promise.resolve(req.call(docEl)).then(function () {
                            updateFullscreenButtonUI();
                            showToast("Mode Layar Penuh Aktif", "success");
                        }).catch(function () {
                            showToast("Browser membatasi mode layar penuh otomatis.", "error");
                        });
                    } else {
                        showToast("Perangkat ini tidak mendukung API Layar Penuh.", "error");
                    }
                } else {
                    const exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
                    if (exit) {
                        Promise.resolve(exit.call(document)).then(function () {
                            updateFullscreenButtonUI();
                            showToast("Keluar dari Mode Layar Penuh");
                        }).catch(function () {});
                    }
                }
            };

            document.addEventListener("fullscreenchange", updateFullscreenButtonUI);
            document.addEventListener("webkitfullscreenchange", updateFullscreenButtonUI);

            /* =========================================================
               5. PORTAL UTAMA & VOTING MODAL
               ========================================================= */
            /* Alamat aplikasi voting mengikuti NEXT_PUBLIC_BASE_URL (.env.local).
               Jika portal dibuka dari server voting yang sama, gunakan root relatif. */
            window.VOTING_HOME_URL = "/voting";

            window.openVotingModal = function () {
                document.getElementById("votingModal").classList.add("open");
            };
            window.closeVotingModal = function () {
                document.getElementById("votingModal").classList.remove("open");
            };
            window.goToVotingPasukan = function () {
                window.location.assign(window.VOTING_HOME_URL);
            };
            window.handleVotingProceed = function (e) {
                e.preventDefault();
                window.closeVotingModal();
                showToast("Mengarahkan ke halaman Voting Pasukan...", "success");
                window.setTimeout(function () {
                    window.location.assign(window.VOTING_HOME_URL);
                }, 220);
            };

            /* =========================================================
               6. LOGIN AKUN SEKOLAH & HALAMAN RAPOR 1 SEKOLAH
               ========================================================= */
            const passwordRevealTimers = new WeakMap();

            function clearRecentPasswordCharacter(input) {
                if (!input) return;
                const timer = passwordRevealTimers.get(input);
                if (timer) window.clearTimeout(timer);
                passwordRevealTimers.delete(input);
                const control = input.parentElement;
                const preview = control.querySelector(".password-character-preview");
                if (preview) {
                    const previewText = preview.querySelector(".password-character-preview-text");
                    if (previewText) previewText.textContent = "";
                    preview.classList.remove("is-visible");
                }
                const previewCaret = control.querySelector(".password-preview-caret");
                if (previewCaret) previewCaret.classList.remove("is-visible");
                control.classList.remove("is-revealing-character");
            }

            function revealRecentPasswordCharacter(input) {
                clearRecentPasswordCharacter(input);
                const control = input.parentElement;
                const preview = control.querySelector(".password-character-preview");
                const previewTextElement = preview && preview.querySelector(".password-character-preview-text");
                const caret = input.selectionStart;
                if (!preview || !previewTextElement || input.type !== "password" || !input.value || !caret) return;

                const style = window.getComputedStyle(input);
                const font = style.font || (style.fontWeight + " " + style.fontSize + " " + style.fontFamily);
                let previewText = "";
                for (let index = 0; index < input.value.length; index++) {
                    previewText += index === caret - 1 ? input.value.charAt(index) : "\u2022";
                }
                const contentWidth = input.clientWidth -
                    (parseFloat(style.paddingLeft) || 0) -
                    (parseFloat(style.paddingRight) || 0);
                const left = (parseFloat(style.borderLeftWidth) || 0) +
                    (parseFloat(style.paddingLeft) || 0);
                preview.style.left = left + "px";
                preview.style.width = contentWidth + "px";
                previewTextElement.style.left = "0px";
                previewTextElement.style.font = font;
                previewTextElement.style.letterSpacing = style.letterSpacing;
                previewTextElement.style.lineHeight = style.lineHeight;
                previewTextElement.style.color = style.color;
                previewTextElement.textContent = previewText;
                control.classList.add("is-revealing-character");
                preview.classList.add("is-visible");
                preview.style.left = left + "px";
                const textNode = previewTextElement.firstChild;
                const fullTextRange = document.createRange();
                fullTextRange.setStart(textNode, 0);
                fullTextRange.setEnd(textNode, previewText.length);
                const textWidth = fullTextRange.getBoundingClientRect().width;
                let textOffset = 0;
                if (textWidth <= contentWidth) {
                    if (style.textAlign === "center") textOffset = (contentWidth - textWidth) / 2;
                    else if (style.textAlign === "right" || style.textAlign === "end") textOffset = contentWidth - textWidth;
                } else {
                    textOffset = -Math.max(input.scrollLeft, textWidth - contentWidth);
                }
                previewTextElement.style.left = textOffset + "px";

                const previewCaret = control.querySelector(".password-preview-caret");
                if (previewCaret) {
                    const caretRange = document.createRange();
                    caretRange.setStart(textNode, 0);
                    caretRange.setEnd(textNode, caret);
                    const controlLeft = control.getBoundingClientRect().left;
                    const contentLeft = controlLeft + left;
                    const contentRight = contentLeft + contentWidth;
                    const caretLeft = Math.min(contentRight - 1, Math.max(contentLeft, caretRange.getBoundingClientRect().right));
                    previewCaret.style.left = (caretLeft - controlLeft) + "px";
                    previewCaret.style.height = style.lineHeight === "normal" ? style.fontSize : style.lineHeight;
                    previewCaret.style.backgroundColor = style.color;
                    previewCaret.classList.toggle("is-visible", document.activeElement === input);
                }
                passwordRevealTimers.set(input, window.setTimeout(function () {
                    clearRecentPasswordCharacter(input);
                }, 700));
            }

            ["schoolPasswordInput", "adminPinInput"].forEach(function (inputId) {
                const input = document.getElementById(inputId);
                if (!input) return;
                input.addEventListener("input", function (event) {
                    if (event.inputType && event.inputType.indexOf("insert") !== 0) {
                        clearRecentPasswordCharacter(input);
                        return;
                    }
                    revealRecentPasswordCharacter(input);
                });
                input.addEventListener("blur", function () {
                    clearRecentPasswordCharacter(input);
                });
            });

            window.togglePasswordVisibility = function (inputId, button) {
                const input = document.getElementById(inputId);
                if (!input || !button) return;

                const visible = input.type === "password";
                clearRecentPasswordCharacter(input);
                input.type = visible ? "text" : "password";
                button.classList.toggle("is-visible", visible);
                button.setAttribute("aria-label", visible ? "Sembunyikan kata sandi" : "Tampilkan kata sandi");
                button.setAttribute("aria-pressed", visible ? "true" : "false");
            };

            window.handleSchoolLoginSubmit = async function (e) {
                if (e && e.preventDefault) e.preventDefault();
                const uInput = document.getElementById("schoolUsernameInput");
                const pInput = document.getElementById("schoolPasswordInput");
                const errBox = document.getElementById("schoolLoginError");
                const submitButton = document.getElementById("btnSubmitSchoolLogin");
                if (submitButton && submitButton.disabled) return;
                const submitLabel = submitButton ? submitButton.textContent : "";
                if (submitButton) {
                    submitButton.disabled = true;
                    submitButton.textContent = "MEMERIKSA AKUN...";
                    submitButton.setAttribute("aria-busy", "true");
                }

                const uname = (uInput ? uInput.value : "").trim().toLowerCase();
                const pass = (pInput ? pInput.value : "").trim();

                try {
                    const login = await portalRequest("/auth/login", {
                        method: "POST",
                        body: JSON.stringify({ username: uname, password: pass })
                    });
                    if (login.account.role !== "school") throw new Error("Akun ini bukan akun sekolah.");
                    portalCsrfToken = login.csrf_token || "";
                    activeReportSignatures = login.signatures || {};
                    let schoolData = login.school;
                    if (!schoolData) {
                        const report = await portalRequest("/school/report");
                        schoolData = report.school;
                        activeReportSignatures = report.signatures || activeReportSignatures;
                    }
                    const found = hydrateSchoolObject(schoolData);
                    const foundIndex = schoolsData.findIndex(function (s) { return s.id === found.id; });
                    if (foundIndex >= 0) schoolsData[foundIndex] = Object.assign({}, schoolsData[foundIndex], found);
                    else schoolsData.push(found);
                    activeReportSchoolId = found.id;
                    activeReportCategory = "PBB";
                    if (errBox) errBox.style.display = "none";
                    markPortalSessionActive();
                    renderSingleSchoolReport();
                    showOnlyPage("page-rapor");
                    showToast("Selamat datang, " + found.name, "success");
                } catch (error) {
                    if (errBox) errBox.style.display = "block";
                    showToast("Username atau password sekolah salah!", "error");
                } finally {
                    if (submitButton) {
                        submitButton.disabled = false;
                        submitButton.textContent = submitLabel;
                        submitButton.removeAttribute("aria-busy");
                    }
                }
            };

            window.logoutSchoolReport = function () {
                portalRequest("/auth/logout", { method: "POST" }).catch(function (error) {
                    console.error("[Portal] Gagal mengakhiri sesi.", error);
                });
                clearPortalSessionHint();
                activeReportSchoolId = null;
                const uInput = document.getElementById("schoolUsernameInput");
                const pInput = document.getElementById("schoolPasswordInput");
                if (uInput) uInput.value = "";
                if (pInput) {
                    pInput.value = "";
                    clearRecentPasswordCharacter(pInput);
                }
                window.goToGate();
            };

            function renderSingleSchoolReport() {
                const sc = schoolsData.find(function (s) { return s.id === activeReportSchoolId; });
                if (!sc) return;

                document.getElementById("reportNoBadge").textContent = sc.no;
                document.getElementById("reportLevelBadge").textContent = sc.levelLabel;
                document.getElementById("reportSchoolName").textContent = sc.name;

                const timeBox = document.getElementById("reportTimeSquareBox");
                const timeValEl = document.getElementById("reportTimeBoxVal");
                const tInfo = getSchoolPerfTimeInfo(sc);
                if (timeBox && timeValEl) {
                    timeBox.classList.toggle("is-empty", !tInfo.hasTime);
                    timeValEl.textContent = tInfo.hasTime ? tInfo.shortText : "--:--";
                }

                document.getElementById("reportJuaraUtama").textContent = sc.juaraUtama;
                document.getElementById("reportJuaraUmum").textContent = sc.juaraUmum;

                document.getElementById("cardScorePbb").textContent = sc.pbb;
                const pbbSub = document.getElementById("cardScorePbbSub");
                if (pbbSub) pbbSub.textContent = "Juri 1: " + sc.pbbJ1 + " + Juri 2: " + sc.pbbJ2;

                document.getElementById("cardScoreKomandan").textContent = sc.komandan;
                const komSub = document.getElementById("cardScoreKomandanSub");
                if (komSub) komSub.textContent = "Juri 1: " + sc.komandanJ1 + " + Juri 2: " + sc.komandanJ2;

                document.getElementById("cardScoreVarfor").textContent = sc.varfor;
                document.getElementById("cardScoreKostum").textContent = sc.kostum;
                document.getElementById("cardScoreMakeup").textContent = sc.makeup;
                document.getElementById("cardScorePengurangan").textContent = sc.pengurangan > 0 ? ("-" + sc.pengurangan) : "0";

                renderOfficialRekapSheet(sc);
                renderReportDetailTable(sc);

                const sigEl = document.getElementById("reportSignatures");
                const remoteSigs = schoolSignatureMap(sc.id);
                const sigs = Object.keys(remoteSigs).length ? remoteSigs : (activeReportSignatures || {});
                if (sigEl) sigEl.innerHTML = signatureItemsHtml(sigs, "report");
            }

            window.setReportCategory = function (cat) {
                activeReportCategory = cat;
                document.querySelectorAll("#reportCategoryTabs .filter-tab-btn").forEach(function (btn) {
                    btn.classList.toggle("active", btn.getAttribute("data-rep-cat") === cat);
                });
                const sc = schoolsData.find(function (s) { return s.id === activeReportSchoolId; });
                if (sc) renderReportDetailTable(sc);
            };

            function renderReportDetailTable(sc) {
                const thead = document.getElementById("reportDetailsThead");
                const tbody = document.getElementById("reportDetailsTbody");
                if (!tbody) return;

                const isSplitCat = activeReportCategory === "PBB" || activeReportCategory === "KOMANDAN";
                const isPenaltyCat = activeReportCategory === "PENGURANGAN";
                const rows = (sc.details && sc.details[activeReportCategory]) ? sc.details[activeReportCategory] : [];
                document.getElementById("screenSingleTabTableWrap").classList.toggle("is-split-report", isSplitCat);

                if (thead) {
                    if (isSplitCat) {
                        thead.innerHTML =
                            '<tr>' +
                                '<th style="width:55px;">NO</th>' +
                                '<th>MATERI</th>' +
                                '<th style="width:95px;text-align:right;">JURI 1</th>' +
                                '<th style="width:95px;text-align:right;">JURI 2</th>' +
                                '<th style="width:95px;text-align:right;">TOTAL</th>' +
                            '</tr>';
                    } else if (isPenaltyCat) {
                        thead.innerHTML =
                            '<tr>' +
                                '<th style="width:55px;">NO</th>' +
                                '<th>KRITERIA PELANGGARAN</th>' +
                                '<th style="width:120px;text-align:right;">POIN MINUS</th>' +
                            '</tr>';
                    } else {
                        thead.innerHTML =
                            '<tr>' +
                                '<th style="width:55px;">NO</th>' +
                                '<th>KRITERIA PENILAIAN</th>' +
                                '<th style="width:110px;text-align:right;">NILAI</th>' +
                            '</tr>';
                    }
                }

                if (isSplitCat) {
                    let sumJ1 = 0, sumJ2 = 0, sumAll = 0;
                    const bodyHtml = rows.map(function (r) {
                        const j1 = Number(r.j1 !== undefined ? r.j1 : r.score) || 0;
                        const j2 = Number(r.j2 !== undefined ? r.j2 : 0) || 0;
                        const tot = Number(r.score !== undefined ? r.score : (j1 + j2)) || 0;
                        sumJ1 += j1; sumJ2 += j2; sumAll += tot;
                        return (
                            '<tr class="report-detail-row report-detail-row-split">' +
                                '<td data-label="NO" style="font-weight:800;color:var(--gold-bright);">' + r.no + '</td>' +
                                '<td data-label="MATERI" style="font-weight:600;">' + escapeHtml(r.name) + '</td>' +
                                '<td data-label="JURI 1" style="text-align:right;font-weight:700;color:var(--text-cream);">' + j1 + '</td>' +
                                '<td data-label="JURI 2" style="text-align:right;font-weight:700;color:var(--text-cream);">' + j2 + '</td>' +
                                '<td data-label="TOTAL" style="text-align:right;font-weight:900;color:var(--gold-light);">' + tot + '</td>' +
                            '</tr>'
                        );
                    }).join("");

                    tbody.innerHTML = bodyHtml +
                        '<tr class="report-subtotal-row report-subtotal-row-split" style="background:#0D0906;font-weight:900;">' +
                            '<td colspan="2" style="color:var(--gold-bright);">SUBTOTAL KATEGORI (' + escapeHtml(activeReportCategory) + ')</td>' +
                            '<td data-label="JURI 1" style="text-align:right;color:var(--gold-bright);">' + sumJ1 + '</td>' +
                            '<td data-label="JURI 2" style="text-align:right;color:var(--gold-bright);">' + sumJ2 + '</td>' +
                            '<td data-label="TOTAL" style="text-align:right;color:var(--gold-light);font-size:15px;">' + sumAll + '</td>' +
                        '</tr>';
                } else if (isPenaltyCat) {
                    let sumPen = 0;
                    const bodyHtml = rows.map(function (r) {
                        const val = Number(r.score) || 0;
                        sumPen += val;
                        return (
                            '<tr class="report-detail-row report-detail-row-single">' +
                                '<td data-label="NO" style="font-weight:800;color:#FCA5A5;">' + r.no + '</td>' +
                                '<td data-label="KRITERIA PELANGGARAN" style="font-weight:600;">' + escapeHtml(r.name) + '</td>' +
                                '<td data-label="POIN MINUS" style="text-align:right;font-weight:900;color:' + (val > 0 ? '#FCA5A5' : 'var(--text-muted)') + ';">' + (val > 0 ? ("-" + val) : "0") + '</td>' +
                            '</tr>'
                        );
                    }).join("");

                    tbody.innerHTML = bodyHtml +
                        '<tr class="report-subtotal-row report-subtotal-row-single" style="background:rgba(42,14,14,0.85);font-weight:900;">' +
                            '<td colspan="2" style="color:#FCA5A5;">TOTAL PENGURANGAN NILAI</td>' +
                            '<td data-label="TOTAL PENGURANGAN" style="text-align:right;color:#FECACA;font-size:15px;">' + (sumPen > 0 ? ("-" + sumPen) : "0") + '</td>' +
                        '</tr>';
                } else {
                    let subtotal = 0;
                    const bodyHtml = rows.map(function (r) {
                        const val = Number(r.score) || 0;
                        subtotal += val;
                        return (
                            '<tr class="report-detail-row report-detail-row-single">' +
                                '<td data-label="NO" style="font-weight:800;color:var(--gold-bright);">' + r.no + '</td>' +
                                '<td data-label="KRITERIA PENILAIAN" style="font-weight:600;">' + escapeHtml(r.name) + '</td>' +
                                '<td data-label="NILAI" style="text-align:right;font-weight:900;color:var(--gold-light);">' + val + '</td>' +
                            '</tr>'
                        );
                    }).join("");

                    tbody.innerHTML = bodyHtml +
                        '<tr class="report-subtotal-row report-subtotal-row-single" style="background:#0D0906;font-weight:900;">' +
                            '<td colspan="2" style="color:var(--gold-bright);">SUBTOTAL KATEGORI (' + escapeHtml(activeReportCategory) + ')</td>' +
                            '<td data-label="TOTAL NILAI" style="text-align:right;color:var(--gold-light);font-size:15px;">' + subtotal + '</td>' +
                        '</tr>';
                }
                renderReportAudioRecordings(sc);
            }

            window.prepareAndPrintReport = async function () {
                const sc = schoolsData.find(function (s) { return s.id === activeReportSchoolId; });
                if (!sc) return;

                renderOfficialRekapSheet(sc);
                const logoImage = document.querySelector("#officialRekapPrintSheet .pdf-banner-logo-img");
                try {
                    if (!logoImage) throw new Error("Elemen logo tidak ditemukan.");
                    if (typeof logoImage.decode === "function") {
                        await logoImage.decode();
                    } else if (!logoImage.complete) {
                        await new Promise(function (resolve, reject) {
                            logoImage.addEventListener("load", resolve, { once: true });
                            logoImage.addEventListener("error", function () {
                                reject(new Error("File logo tidak dapat dimuat."));
                            }, { once: true });
                        });
                    }
                    if (!logoImage.naturalWidth) {
                        throw new Error("File logo tidak dapat dimuat.");
                    }
                } catch (error) {
                    console.error("Gagal memuat logo Pratama untuk lembar cetak.", error);
                    showToast(error.message || "Logo gagal dimuat untuk lembar cetak.", "error");
                    return;
                }

                document.body.classList.remove("print-mode-admin");
                document.body.classList.add("print-mode-school");

                const cleanup = function () {
                    document.body.classList.remove("print-mode-school");
                    window.removeEventListener("afterprint", cleanup);
                };
                window.addEventListener("afterprint", cleanup);
                setTimeout(function () {
                    window.print();
                }, 120);
            };

            window.downloadCurrentSchoolPdf = async function () {
                const sc = schoolsData.find(function (s) { return s.id === activeReportSchoolId; });
                if (!sc) return;

                try {
                    const logoImage = await loadPratamaLogoPdfImage();
                    const blob = buildSchoolSinglePagePdfBlob(sc, logoImage);
                    const safeName = String(sc.name || "Peserta").replace(/[^a-zA-Z0-9_-]+/g, "_");
                    triggerBlobDownload(blob, "REKAP_" + sc.level + "_" + sc.no + "_" + safeName + ".pdf");
                    showToast("File PDF Rekap " + sc.name + " berhasil diunduh!", "success");
                } catch (error) {
                    console.error("Gagal membuat PDF rekap dengan logo Pratama.", error);
                    showToast(error.message || "PDF rekap gagal dibuat karena logo tidak dapat dimuat.", "error");
                }
            };

            /* =========================================================
               7. LIVE SCORE PUBLIK (50 SEKOLAH + SEMUA KATEGORI)
               ========================================================= */
            window.setLiveScoreLevel = function (lvl) {
                activeLiveLevel = lvl;
                document.querySelectorAll("#liveLevelTabs .filter-tab-btn").forEach(function (btn) {
                    btn.classList.toggle("active", btn.getAttribute("data-live-lvl") === lvl);
                });
                renderLiveScoreList();
            };

            window.setLiveSortMode = function (mode) {
                activeLiveSortMode = mode;
                document.querySelectorAll("#liveSortTabs .live-sort-btn, #liveCatSortTabs .live-cat-btn").forEach(function (btn) {
                    btn.classList.toggle("active", btn.getAttribute("data-sort-mode") === mode);
                });
                renderLiveScoreList();
            };

            function getLiveModeMeta(mode, sc) {
                switch (mode) {
                    case "UMUM":
                        return {
                            score: sc.juaraUmum,
                            shortTag: "UMUM",
                            pillLabel: "JUARA UMUM",
                            podiumLabel: "JUARA UMUM",
                            titleLabel: "Juara Umum",
                            breakdown: "Utama " + sc.juaraUtama + " • VF " + sc.varfor + " • Min -" + sc.pengurangan
                        };
                    case "KOMANDAN":
                        return {
                            score: sc.komandan,
                            shortTag: "DANTON",
                            pillLabel: "KOMANDAN",
                            podiumLabel: "KOMANDAN TERBAIK",
                            titleLabel: "Komandan Terbaik",
                            breakdown: "Juri 1: " + sc.komandanJ1 + " • Juri 2: " + sc.komandanJ2
                        };
                    case "VARFOR":
                        return {
                            score: sc.varfor,
                            shortTag: "VARFOR",
                            pillLabel: "VAR & FOR",
                            podiumLabel: "VARFOR TERBAIK",
                            titleLabel: "Variasi & Formasi Terbaik",
                            breakdown: "PBB " + sc.pbb + " • Komandan " + sc.komandan
                        };
                    case "KOSTUM":
                        return {
                            score: sc.kostum,
                            shortTag: "KOSTUM",
                            pillLabel: "KOSTUM",
                            podiumLabel: "KOSTUM TERBAIK",
                            titleLabel: "Kostum Terbaik",
                            breakdown: "Utama " + sc.juaraUtama + " • Umum " + sc.juaraUmum
                        };
                    case "MAKEUP":
                        return {
                            score: sc.makeup,
                            shortTag: "MAKE UP",
                            pillLabel: "MAKE UP",
                            podiumLabel: "MAKE UP TERBAIK",
                            titleLabel: "Make Up Terbaik",
                            breakdown: "Utama " + sc.juaraUtama + " • Umum " + sc.juaraUmum
                        };
                    case "UTAMA":
                    default:
                        return {
                            score: sc.juaraUtama,
                            shortTag: "UTAMA",
                            pillLabel: "JUARA UTAMA",
                            podiumLabel: "JUARA UTAMA",
                            titleLabel: "Juara Utama",
                            breakdown: "PBB " + sc.pbb + " + Komandan " + sc.komandan
                        };
                }
            }

            function getOfficialRankTitle(rankNumber, mode) {
                if (mode === "UMUM") {
                    if (rankNumber === 1) return "Juara Umum 1";
                    if (rankNumber === 2) return "Juara Umum 2";
                    if (rankNumber === 3) return "Juara Umum 3";
                    return "Peringkat Umum #" + rankNumber;
                }
                if (mode === "KOMANDAN") {
                    return rankNumber <= 3 ? ("Komandan Terbaik " + rankNumber) : ("Peringkat Komandan #" + rankNumber);
                }
                if (mode === "VARFOR") {
                    return rankNumber <= 3 ? ("Variasi & Formasi Terbaik " + rankNumber) : ("Peringkat VarFor #" + rankNumber);
                }
                if (mode === "KOSTUM") {
                    return rankNumber <= 3 ? ("Kostum Terbaik " + rankNumber) : ("Peringkat Kostum #" + rankNumber);
                }
                if (mode === "MAKEUP") {
                    return rankNumber <= 3 ? ("Make Up Terbaik " + rankNumber) : ("Peringkat Make Up #" + rankNumber);
                }

                const titles = [
                    "Juara Utama 1",
                    "Juara Utama 2",
                    "Juara Utama 3",
                    "Juara Harapan Utama 1",
                    "Juara Harapan Utama 2",
                    "Juara Harapan Utama 3",
                    "Juara Madya 1",
                    "Juara Madya 2",
                    "Juara Madya 3",
                    "Juara Bina 1",
                    "Juara Bina 2",
                    "Juara Bina 3",
                    "Juara Mula 1",
                    "Juara Mula 2",
                    "Juara Mula 3",
                    "Juara Purwa 1",
                    "Juara Purwa 2",
                    "Juara Purwa 3",
                    "Juara Caraka 1",
                    "Juara Caraka 2"
                ];
                return titles[rankNumber - 1] || ("Peringkat Utama #" + rankNumber);
            }

            window.renderLiveScoreList = function () {
                const q = (document.getElementById("liveSearchInput").value || "").trim().toLowerCase();
                const submittedSchoolIds = new Set(juriRecords
                    .filter(function (record) {
                        return record && record.lockedCats &&
                            Object.keys(record.lockedCats).some(function (category) {
                                return record.lockedCats[category] === true;
                            });
                    })
                    .map(function (record) { return record.schoolId; }));
                const allLevelSchools = schoolsData
                    .filter(function (school) {
                        const hasSubmittedScores = typeof school.hasSubmittedScores === "boolean"
                            ? school.hasSubmittedScores
                            : submittedSchoolIds.has(school.id);
                        return hasSubmittedScores && school.level === activeLiveLevel;
                    })
                    .sort(function (a, b) {
                        const scoreA = getLiveModeMeta(activeLiveSortMode, a).score;
                        const scoreB = getLiveModeMeta(activeLiveSortMode, b).score;
                        if (scoreB !== scoreA) return scoreB - scoreA;
                        return b.juaraUtama - a.juaraUtama;
                    });

                const rankedAll = allLevelSchools.map(function (s, idx) {
                    const rankNum = idx + 1;
                    return Object.assign({}, s, {
                        rank: rankNum,
                        officialTitle: getOfficialRankTitle(rankNum, activeLiveSortMode)
                    });
                });

                const podiumEl = document.getElementById("livePodiumGrid");
                const listEl = document.getElementById("liveRankListContainer");
                if (rankedAll.length === 0) {
                    podiumEl.innerHTML = '<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:14px;">Belum ada sekolah yang mengirimkan hasil penilaian.</div>';
                    listEl.innerHTML = "";
                    return;
                }
                const top3 = rankedAll.slice(0, 3);
                const medals = ["🥇", "🥈", "🥉"];

                podiumEl.innerHTML = top3.map(function (s, idx) {
                    const rNum = idx + 1;
                    const meta = getLiveModeMeta(activeLiveSortMode, s);
                    const tInfo = getSchoolPerfTimeInfo(s);
                    const timeTag = tInfo.hasTime ? (" • ⏱ " + tInfo.shortText) : "";
                    return (
                        '<div class="podium-card-compact rank-' + rNum + '">' +
                            '<div class="podium-card-info">' +
                                '<div class="rank-pill-badge">' + medals[idx] + ' ' + escapeHtml(s.officialTitle) + '</div>' +
                                '<div class="podium-no-urut">No. Urut ' + s.no + ' • ' + s.levelLabel + timeTag + '</div>' +
                                '<div class="podium-school-name">' + escapeHtml(s.name) + '</div>' +
                                '<div class="podium-breakdown">' + escapeHtml(meta.breakdown) + '</div>' +
                            '</div>' +
                            '<div class="score-box-highlight">' +
                                '<span class="sb-label">' + escapeHtml(meta.podiumLabel) + '</span>' +
                                '<span class="sb-val">' + meta.score + '</span>' +
                            '</div>' +
                        '</div>'
                    );
                }).join("");

                const listItems = q
                    ? rankedAll.filter(function (s) {
                        return s.name.toLowerCase().indexOf(q) !== -1 ||
                               s.no.indexOf(q) !== -1 ||
                               s.officialTitle.toLowerCase().indexOf(q) !== -1;
                    })
                    : rankedAll.slice(3);

                if (listItems.length === 0) {
                    listEl.innerHTML = '<div style="text-align:center;padding:24px;color:var(--text-muted);font-size:13px;">Tidak ada sekolah yang cocok dengan pencarian "' + escapeHtml(q) + '".</div>';
                    return;
                }

                listEl.innerHTML = listItems.map(function (s) {
                    const meta = getLiveModeMeta(activeLiveSortMode, s);
                    const tInfo = getSchoolPerfTimeInfo(s);
                    const timeTag = tInfo.hasTime ? (" • ⏱ " + tInfo.shortText) : "";
                    return (
                        '<div class="rank-row-card">' +
                            '<div class="rank-row-left">' +
                                '<div class="rank-num-circle">#' + s.rank + '</div>' +
                                '<div class="rank-row-info">' +
                                    '<div class="rank-title-badge">' + escapeHtml(s.officialTitle) + '</div>' +
                                    '<div class="rank-row-title">' + escapeHtml(s.name) + '</div>' +
                                    '<div class="rank-row-meta">No. ' + s.no + timeTag + ' • ' + escapeHtml(meta.breakdown) + '</div>' +
                                '</div>' +
                            '</div>' +
                            '<div class="rank-row-score-pill">' +
                                '<span class="rs-tag">' + escapeHtml(meta.shortTag) + '</span>' +
                                '<span class="rs-num">' + meta.score + '</span>' +
                            '</div>' +
                        '</div>'
                    );
                }).join("");
            };

            /* =========================================================
               8. LEMBAR PENILAIAN DEWAN JURI & KALKULASI REALTIME
               ========================================================= */
            function getActiveSchoolObj() {
                return schoolsData.find(function (s) { return s.id === juriActiveSchoolId; }) || schoolsData[0];
            }

            function getActiveJudgeForTab(tab) {
                if (tab === "pbb") return JURI_ROLE_CONFIG[activePbbJudgeId] || JURI_ROLE_CONFIG.juri1;
                if (tab === "varfor") return JURI_ROLE_CONFIG.varfor;
                return JURI_ROLE_CONFIG.kostum_makeup;
            }

            function canAccessScoreTab(tab) {
                if (portalAccountRole === "admin") return true;
                if (tab === "pbb") return portalAccountRole === "judge1" || portalAccountRole === "judge2";
                if (tab === "varfor") return portalAccountRole === "judge_varfor";
                return tab === "kostum" || tab === "makeup"
                    ? portalAccountRole === "judge_kostum_makeup"
                    : false;
            }

            function scoreKeysForTab(tab, pbbJudgeId) {
                if (tab === "pbb") {
                    return pbbJudgeId === "juri2"
                        ? ["pbbJ2", "komandanJ2"]
                        : ["pbbJ1", "komandanJ1"];
                }
                if (tab === "varfor") return ["varfor"];
                if (tab === "kostum") return ["kostum"];
                if (tab === "makeup") return ["makeup"];
                return [];
            }

            function getActiveJudgeName() {
                return getActiveJudgeForTab(juriActiveTab).label;
            }

            function getActiveSignatureLabel() {
                const category = juriActiveTab === "pbb" ? activePbbJudgeId : juriActiveTab;
                return SIGNATURE_LABELS[category] || getActiveJudgeName();
            }

            function getTempBucket(schoolId) {
                if (!juriTempStore[schoolId]) {
                    juriTempStore[schoolId] = {
                        pbbJ1: {},
                        pbbJ2: {},
                        komandanJ1: {},
                        komandanJ2: {},
                        varfor: {},
                        kostum: {},
                        makeup: {}
                    };
                }
                const b = juriTempStore[schoolId];
                if (!b.pbbJ1) b.pbbJ1 = {};
                if (!b.pbbJ2) b.pbbJ2 = {};
                if (!b.komandanJ1) b.komandanJ1 = {};
                if (!b.komandanJ2) b.komandanJ2 = {};
                if (!b.varfor) b.varfor = {};
                if (!b.kostum) b.kostum = {};
                if (!b.makeup) b.makeup = {};
                return b;
            }

            function getSavedRecordForSchool(schoolId) {
                return juriRecords.find(function (r) { return r.schoolId === schoolId; }) || null;
            }

            function getCategoryLockState(schoolId) {
                const rec = getSavedRecordForSchool(schoolId);
                if (!rec) {
                    return { juri1: false, juri2: false, varfor: false, kostum: false, makeup: false };
                }
                if (rec.lockedCats && typeof rec.lockedCats === "object") {
                    return {
                        juri1: Boolean(rec.lockedCats.juri1),
                        juri2: Boolean(rec.lockedCats.juri2),
                        varfor: Boolean(rec.lockedCats.varfor),
                        kostum: Boolean(rec.lockedCats.kostum),
                        makeup: Boolean(rec.lockedCats.makeup)
                    };
                }
                return { juri1: true, juri2: true, varfor: true, kostum: true, makeup: true };
            }

            function isTabLockedForSchool(schoolId, tab, pbbRole) {
                const locks = getCategoryLockState(schoolId);
                if (tab === "pbb") {
                    return Boolean(locks[pbbRole || activePbbJudgeId]);
                }
                return Boolean(locks[tab]);
            }

            function isSchoolLocked(schoolId) {
                return isTabLockedForSchool(schoolId, juriActiveTab, activePbbJudgeId);
            }

            function isAnyCategoryLocked(schoolId) {
                const locks = getCategoryLockState(schoolId);
                return Boolean(locks.juri1 || locks.juri2 || locks.varfor || locks.kostum || locks.makeup);
            }

            function isAllCategoriesLocked(schoolId) {
                const locks = getCategoryLockState(schoolId);
                return Boolean(locks.juri1 && locks.juri2 && locks.varfor && locks.kostum && locks.makeup);
            }

            function calculateJudgeStats(schoolId) {
                const sc = schoolsData.find(function (s) { return s.id === schoolId; }) || schoolsData[0];
                const b = getTempBucket(schoolId);
                const materiKey = sc.level === "SD" ? "SD" : "SMP_SMA";

                let pbbCount = 0;
                JURI_MATERI[materiKey].forEach(function (sec) {
                    pbbCount += sec.items.length;
                });
                const komCount = JURI_MATERI.KOMANDAN[0].items.length;
                const pbbTabMax = pbbCount + komCount;

                const sumObj = function (obj) {
                    return Object.values(obj || {}).reduce(function (a, v) { return a + (Number(v) || 0); }, 0);
                };

                const pbbJ1Total = sumObj(b.pbbJ1);
                const pbbJ2Total = sumObj(b.pbbJ2);
                const pbbTotal = pbbJ1Total + pbbJ2Total;

                const komJ1Total = sumObj(b.komandanJ1);
                const komJ2Total = sumObj(b.komandanJ2);
                const komTotal = komJ1Total + komJ2Total;

                const vfTotal = sumObj(b.varfor);
                const kosTotal = sumObj(b.kostum);
                const mkTotal = sumObj(b.makeup);

                const j1Filled = Object.keys(b.pbbJ1).length + Object.keys(b.komandanJ1).length;
                const j2Filled = Object.keys(b.pbbJ2).length + Object.keys(b.komandanJ2).length;
                const activePbbFilled = activePbbJudgeId === "juri1" ? j1Filled : j2Filled;

                const vfFilled = Object.keys(b.varfor).length;
                const kosFilled = Object.keys(b.kostum).length;
                const mkFilled = Object.keys(b.makeup).length;

                return {
                    materiKey: materiKey,
                    pbbJ1Total: pbbJ1Total,
                    pbbJ2Total: pbbJ2Total,
                    pbbTotal: pbbTotal,
                    komJ1Total: komJ1Total,
                    komJ2Total: komJ2Total,
                    komTotal: komTotal,
                    pbbCombined: pbbTotal + komTotal,
                    pbbCombinedJ1: pbbJ1Total + komJ1Total,
                    pbbCombinedJ2: pbbJ2Total + komJ2Total,
                    vfTotal: vfTotal,
                    kosTotal: kosTotal,
                    mkTotal: mkTotal,
                    grandTotal: pbbTotal + komTotal + vfTotal + kosTotal + mkTotal,
                    pbbTabMax: pbbTabMax,
                    j1Filled: j1Filled,
                    j2Filled: j2Filled,
                    activePbbFilled: activePbbFilled,
                    vfFilled: vfFilled,
                    kosFilled: kosFilled,
                    mkFilled: mkFilled
                };
            }

            window.selectPbbJudgeRole = function (roleId) {
                if (portalAccountRole !== "admin" &&
                    ((roleId === "juri1" && portalAccountRole !== "judge1") ||
                        (roleId === "juri2" && portalAccountRole !== "judge2"))) {
                    showToast("Akun ini tidak berwenang memakai peran tersebut.", "error");
                    return;
                }
                if (roleId === "juri1") {
                    if (activePbbJudgeId !== "juri1") stopJuriAudioRecording(false);
                    activePbbJudgeId = "juri1";
                    renderJudgeWorkspace();
                    showToast("Aktif sebagai Juri 1 — Pakde Suroto", "success");
                    return;
                }
                if (roleId === "juri2") {
                    if (unlockedPbbJudges.juri2 || isAdminUnlocked) {
                        if (activePbbJudgeId !== "juri2") stopJuriAudioRecording(false);
                        activePbbJudgeId = "juri2";
                        renderJudgeWorkspace();
                        showToast("Aktif sebagai Juri 2 — Pakde Agus", "success");
                    } else {
                        openPinModalForPurpose("juri2");
                    }
                }
            };

            function renderJudgeRolePanel() {
                const labelEl = document.getElementById("juriNameControlLabel");
                const pbbGrid = document.getElementById("juriPbbRoleSelector");
                const autoBox = document.getElementById("juriAutoAssignedBox");
                const autoSub = document.getElementById("juriAutoRoleSub");
                const autoName = document.getElementById("juriAutoRoleName");
                const headerName = document.getElementById("juriHeaderNameText");

                const activeJudge = getActiveJudgeForTab(juriActiveTab);
                if (headerName) headerName.textContent = activeJudge.label;
                ["pbb", "varfor", "kostum", "makeup"].forEach(function (tab) {
                    const button = document.getElementById("juriTab-" + tab);
                    if (button) button.hidden = !canAccessScoreTab(tab);
                });
                if (!canAccessScoreTab(juriActiveTab)) {
                    const firstAllowedTab = ["pbb", "varfor", "kostum", "makeup"].find(canAccessScoreTab);
                    if (firstAllowedTab) {
                        juriActiveTab = firstAllowedTab;
                        return renderJudgeRolePanel();
                    }
                }

                if (juriActiveTab === "pbb") {
                    if (labelEl) labelEl.textContent = "PILIH JURI PBB & KOMANDAN (BER-PIN)";
                    const adminCanChoose = portalAccountRole === "admin";
                    if (pbbGrid) pbbGrid.style.display = adminCanChoose ? "grid" : "none";
                    if (autoBox) autoBox.style.display = adminCanChoose ? "none" : "flex";
                    if (!adminCanChoose) {
                        if (autoSub) autoSub.textContent = activePbbJudgeId === "juri2" ? "JURI 2 - PBB & KOMANDAN" : "JURI 1 - PBB & KOMANDAN";
                        if (autoName) autoName.textContent = activePbbJudgeId === "juri2" ? "PAKDE AGUS" : "PAKDE SUROTO";
                    }

                    const btn1 = document.getElementById("btnSelectPbbJuri1");
                    const btn2 = document.getElementById("btnSelectPbbJuri2");
                    const icon1 = document.getElementById("juriRoleLockIcon-juri1");
                    const icon2 = document.getElementById("juriRoleLockIcon-juri2");

                    if (btn1) btn1.classList.toggle("active", activePbbJudgeId === "juri1");
                    if (btn2) btn2.classList.toggle("active", activePbbJudgeId === "juri2");
                    if (icon1) icon1.textContent = "🔓";
                    if (icon2) icon2.textContent = (unlockedPbbJudges.juri2 || isAdminUnlocked) ? "🔓" : "🔒";
                } else {
                    if (labelEl) labelEl.textContent = "PETUGAS JURI KATEGORI INI";
                    if (pbbGrid) pbbGrid.style.display = "none";
                    if (autoBox) autoBox.style.display = "flex";

                    if (juriActiveTab === "varfor") {
                        if (autoSub) autoSub.textContent = "JURI VARIASI & FORMASI";
                        if (autoName) autoName.textContent = "KANG HANIF";
                    } else if (juriActiveTab === "kostum") {
                        if (autoSub) autoSub.textContent = "JURI KOSTUM";
                        if (autoName) autoName.textContent = "TEH MANDA";
                    } else {
                        if (autoSub) autoSub.textContent = "JURI MAKE UP";
                        if (autoName) autoName.textContent = "TEH MANDA";
                    }
                }
            }

            window.switchJuriEvalTab = function (tab) {
                if (!canAccessScoreTab(tab)) {
                    showToast("Akun ini tidak berwenang membuka kategori tersebut.", "error");
                    return;
                }
                if (juriActiveTab !== tab) stopJuriAudioRecording(false);
                juriActiveTab = tab;
                juriSingleItemIndex = 0;
                ["pbb", "varfor", "kostum", "makeup"].forEach(function (t) {
                    const btn = document.getElementById("juriTab-" + t);
                    if (btn) btn.classList.toggle("active", t === tab);
                });
                renderJudgeWorkspace();
            };

            function getSingleModeFlatItems(schoolId, tab) {
                const sc = schoolsData.find(function (s) { return s.id === schoolId; }) || schoolsData[0];
                const b = getTempBucket(schoolId);
                const list = [];

                if (tab === "pbb") {
                    const materiKey = sc.level === "SD" ? "SD" : "SMP_SMA";
                    const pbbMap = activePbbJudgeId === "juri2" ? b.pbbJ2 : b.pbbJ1;
                    const komMap = activePbbJudgeId === "juri2" ? b.komandanJ2 : b.komandanJ1;

                    JURI_MATERI[materiKey].forEach(function (sec) {
                        sec.items.forEach(function (it) {
                            list.push({
                                cat: materiKey,
                                tempKey: activePbbJudgeId === "juri2" ? "pbbJ2" : "pbbJ1",
                                secTitle: sec.sec,
                                no: it.no,
                                name: it.name,
                                val: pbbMap[it.no],
                                isKomandan: false
                            });
                        });
                    });
                    JURI_MATERI.KOMANDAN[0].items.forEach(function (it) {
                        list.push({
                            cat: "KOMANDAN",
                            tempKey: activePbbJudgeId === "juri2" ? "komandanJ2" : "komandanJ1",
                            secTitle: "PENILAIAN KOMANDAN PASUKAN",
                            no: it.no,
                            name: it.name,
                            val: komMap[it.no],
                            isKomandan: true
                        });
                    });
                } else if (tab === "varfor") {
                    JURI_MATERI.VARFOR.forEach(function (sec) {
                        sec.items.forEach(function (it) {
                            list.push({
                                cat: "VARFOR",
                                tempKey: "varfor",
                                secTitle: sec.sec,
                                no: it.no,
                                name: it.name,
                                val: b.varfor[it.no],
                                isKomandan: false
                            });
                        });
                    });
                } else if (tab === "kostum") {
                    JURI_MATERI.KOSTUM[0].items.forEach(function (it) {
                        list.push({
                            cat: "KOSTUM",
                            tempKey: "kostum",
                            secTitle: "PENILAIAN KOSTUM PASUKAN",
                            no: it.no,
                            name: it.name,
                            val: b.kostum[it.no],
                            isKomandan: false
                        });
                    });
                } else if (tab === "makeup") {
                    JURI_MATERI.MAKEUP[0].items.forEach(function (it) {
                        list.push({
                            cat: "MAKEUP",
                            tempKey: "makeup",
                            secTitle: "PENILAIAN MAKE UP PASUKAN",
                            no: it.no,
                            name: it.name,
                            val: b.makeup[it.no],
                            isKomandan: false
                        });
                    });
                }
                return list;
            }

            window.setJuriViewMode = function (mode) {
                juriViewMode = mode;
                const btnList = document.getElementById("btnViewModeList");
                const btnSingle = document.getElementById("btnViewModeSingle");
                if (btnList) btnList.classList.toggle("active", mode === "list");
                if (btnSingle) btnSingle.classList.toggle("active", mode === "single");

                if (mode === "single") {
                    const flat = getSingleModeFlatItems(juriActiveSchoolId, juriActiveTab);
                    const firstUnscored = flat.findIndex(function (x) { return x.val === undefined; });
                    juriSingleItemIndex = firstUnscored !== -1 ? firstUnscored : 0;
                }
                renderJudgeWorkspace();
            };

            window.stepSingleAba = function (delta) {
                const flat = getSingleModeFlatItems(juriActiveSchoolId, juriActiveTab);
                if (flat.length === 0) return;
                const nextIdx = Math.max(0, Math.min(flat.length - 1, juriSingleItemIndex + delta));
                if (nextIdx === juriSingleItemIndex) return;

                const dir = delta > 0 ? "right" : "left";
                const centerEl = document.getElementById("singleAbaCenterCard");
                if (centerEl) {
                    centerEl.classList.remove("slide-in-right", "slide-in-left");
                    centerEl.classList.add(dir === "right" ? "slide-out-left" : "slide-out-right");
                    setTimeout(function () {
                        juriSingleItemIndex = nextIdx;
                        renderJudgeWorkspace(dir);
                    }, 155);
                } else {
                    juriSingleItemIndex = nextIdx;
                    renderJudgeWorkspace(dir);
                }
            };

            window.jumpToFirstUnscoredSingle = function () {
                const flat = getSingleModeFlatItems(juriActiveSchoolId, juriActiveTab);
                const idx = flat.findIndex(function (x) { return x.val === undefined; });
                if (idx === -1) {
                    showToast("Semua item pada tab ini sudah terisi!", "success");
                    return;
                }
                const dir = idx >= juriSingleItemIndex ? "right" : "left";
                juriSingleItemIndex = idx;
                renderJudgeWorkspace(dir);
            };

            let allScoredSignatureData = "";

            function updateAllScoredSaveButton() {
                const btn = document.getElementById("btnSaveFromCompletePopup");
                if (btn) btn.disabled = !allScoredSignatureData;
            }

            function initAllScoredSignatureCanvas() {
                const canvas = document.getElementById("allScoredSignatureCanvas");
                if (!canvas || canvas.dataset.bound === "1") return;
                canvas.dataset.bound = "1";
                const ctx = canvas.getContext("2d");
                ctx.lineWidth = 3;
                ctx.lineCap = "round";
                ctx.lineJoin = "round";
                ctx.strokeStyle = "#064E3B";
                let drawing = false;
                const point = function (event) {
                    const rect = canvas.getBoundingClientRect();
                    return {
                        x: (event.clientX - rect.left) * canvas.width / rect.width,
                        y: (event.clientY - rect.top) * canvas.height / rect.height
                    };
                };
                canvas.addEventListener("pointerdown", function (event) {
                    event.preventDefault();
                    drawing = true;
                    const p = point(event);
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                });
                canvas.addEventListener("pointermove", function (event) {
                    if (!drawing) return;
                    event.preventDefault();
                    const p = point(event);
                    ctx.lineTo(p.x, p.y);
                    ctx.stroke();
                });
                const finish = function () {
                    if (!drawing) return;
                    drawing = false;
                    allScoredSignatureData = canvas.toDataURL("image/png");
                    updateAllScoredSaveButton();
                };
                canvas.addEventListener("pointerup", finish);
                canvas.addEventListener("pointerleave", finish);
                window.clearAllScoredSignature = function () {
                    ctx.clearRect(0, 0, canvas.width, canvas.height);
                    allScoredSignatureData = "";
                    updateAllScoredSaveButton();
                };
            }

            window.openAllScoredCompleteModal = function () {
                const titleEl = document.getElementById("allScoredTitle");
                if (titleEl) titleEl.textContent = "Penilaian selesai — tanda tangan " + getActiveSignatureLabel();
                initAllScoredSignatureCanvas();
                if (typeof window.clearAllScoredSignature === "function") window.clearAllScoredSignature();
                const modal = document.getElementById("allScoredCompleteModal");
                if (modal) modal.classList.add("open");
            };

            window.saveFromCompletePopup = function () {
                if (!allScoredSignatureData) {
                    showToast("Tanda tangan wajib diisi.", "error");
                    return;
                }
                window.saveJuriToRekap(allScoredSignatureData);
            };

            function renderJudgeWorkspace(slideDirection) {
                const sc = getActiveSchoolObj();
                const stats = calculateJudgeStats(sc.id);
                const locked = isSchoolLocked(sc.id);
                const locks = getCategoryLockState(sc.id);
                const anyCatLocked = isAnyCategoryLocked(sc.id);
                const allCatLocked = isAllCategoriesLocked(sc.id);

                renderJudgeRolePanel();

                document.getElementById("juriSchoolNoBadge").textContent = sc.no;
                document.getElementById("juriSchoolLevelBadge").textContent = sc.levelLabel;
                document.getElementById("juriSchoolNameText").textContent = sc.name;

                const minInp = document.getElementById("juriPerfMinInput");
                const secInp = document.getElementById("juriPerfSecInput");
                if (minInp && document.activeElement !== minInp) {
                    minInp.value = (sc.perfMinutes !== undefined && sc.perfMinutes !== null) ? sc.perfMinutes : "";
                }
                if (secInp && document.activeElement !== secInp) {
                    secInp.value = (sc.perfSeconds !== undefined && sc.perfSeconds !== null) ? sc.perfSeconds : "";
                }

                const statusBadge = document.getElementById("juriSchoolStatusBadge");
                if (allCatLocked) {
                    statusBadge.textContent = "🔒 Lengkap Terkunci";
                    statusBadge.style.background = "rgba(6, 78, 59, 0.72)";
                    statusBadge.style.color = "#6EE7B7";
                    statusBadge.style.borderColor = "rgba(52, 211, 153, 0.55)";
                } else if (anyCatLocked) {
                    statusBadge.textContent = "🔒 Sebagian Terkunci";
                    statusBadge.style.background = "rgba(30, 58, 138, 0.65)";
                    statusBadge.style.color = "#93C5FD";
                    statusBadge.style.borderColor = "rgba(96, 165, 250, 0.5)";
                } else {
                    statusBadge.textContent = "Belum Dinilai";
                    statusBadge.style.background = "rgba(120, 53, 15, 0.5)";
                    statusBadge.style.color = "#FDE68A";
                    statusBadge.style.borderColor = "rgba(245, 158, 11, 0.3)";
                }

                const lockBanner = document.getElementById("juriLockedNoticeBanner");
                const lockBannerText = document.getElementById("juriLockedNoticeText");
                if (lockBanner) lockBanner.classList.toggle("visible", locked);
                if (locked && lockBannerText) {
                    const activeRoleLabel = getActiveJudgeForTab(juriActiveTab).label;
                    lockBannerText.innerHTML =
                        "Nilai <strong>" + escapeHtml(activeRoleLabel) + "</strong> sudah disimpan &amp; <strong>TERKUNCI OTOMATIS</strong>. " +
                        "Kategori lain yang belum diisi tetap dapat dinilai &amp; disimpan, sedangkan perubahan kategori terkunci hanya melalui <strong>Menu Admin Panitia</strong>.";
                }

                document.getElementById("juriRekapBadge").textContent = juriRecords.length;

                const pbbRoleObj = getActiveJudgeForTab("pbb");
                const pbbTabLock = document.getElementById("juriTabLock-pbb");
                const vfTabLock = document.getElementById("juriTabLock-varfor");
                const kosTabLock = document.getElementById("juriTabLock-kostum");
                const mkTabLock = document.getElementById("juriTabLock-makeup");
                if (pbbTabLock) pbbTabLock.textContent = locks[activePbbJudgeId] ? "🔒" : "";
                if (vfTabLock) vfTabLock.textContent = locks.varfor ? "🔒" : "";
                if (kosTabLock) kosTabLock.textContent = locks.kostum ? "🔒" : "";
                if (mkTabLock) mkTabLock.textContent = locks.makeup ? "🔒" : "";

                document.getElementById("juriTabSub-pbb").textContent =
                    stats.activePbbFilled + " / " + stats.pbbTabMax + " • " + pbbRoleObj.short + " (J1:" + stats.pbbCombinedJ1 + " J2:" + stats.pbbCombinedJ2 + ")";
                document.getElementById("juriTabScore-pbb").textContent = stats.pbbCombined;

                document.getElementById("juriTabSub-varfor").textContent = stats.vfFilled + " / 13 Terisi • Kang Hanif";
                document.getElementById("juriTabScore-varfor").textContent = stats.vfTotal;

                document.getElementById("juriTabSub-kostum").textContent = stats.kosFilled + " / 7 Terisi • Teh Manda";
                document.getElementById("juriTabScore-kostum").textContent = stats.kosTotal;

                document.getElementById("juriTabSub-makeup").textContent = stats.mkFilled + " / 10 Terisi • Teh Manda";
                document.getElementById("juriTabScore-makeup").textContent = stats.mkTotal;

                const btnList = document.getElementById("btnViewModeList");
                const btnSingle = document.getElementById("btnViewModeSingle");
                if (btnList) btnList.classList.toggle("active", juriViewMode === "list");
                if (btnSingle) btnSingle.classList.toggle("active", juriViewMode === "single");

                const container = document.getElementById("juriScoringRowsContainer");
                const titleEl = document.getElementById("juriTableHeaderTitle");
                const hintEl = document.getElementById("juriTableHeaderHint");
                const b = getTempBucket(sc.id);

                let activeFilled = 0, activeMax = 0, activeScore = 0;
                if (juriActiveTab === "pbb") {
                    activeFilled = stats.activePbbFilled;
                    activeMax = stats.pbbTabMax;
                    activeScore = activePbbJudgeId === "juri1" ? stats.pbbCombinedJ1 : stats.pbbCombinedJ2;
                } else if (juriActiveTab === "varfor") {
                    activeFilled = stats.vfFilled; activeMax = 13; activeScore = stats.vfTotal;
                } else if (juriActiveTab === "kostum") {
                    activeFilled = stats.kosFilled; activeMax = 7; activeScore = stats.kosTotal;
                } else {
                    activeFilled = stats.mkFilled; activeMax = 10; activeScore = stats.mkTotal;
                }

                const isTabAllCompleted = !locked && activeMax > 0 && activeFilled >= activeMax;

                if (hintEl) {
                    hintEl.classList.remove("is-locked-chip", "is-done-chip");
                    if (locked) {
                        hintEl.textContent = "🔒 Terkunci Permanen";
                        hintEl.classList.add("is-locked-chip");
                    } else if (isTabAllCompleted) {
                        hintEl.textContent = "✓ Semua Terisi (Terkunci Otomatis)";
                        hintEl.classList.add("is-done-chip");
                    } else {
                        hintEl.textContent = juriViewMode === "single"
                            ? "Ketuk nilai → Otomatis pindah aba-aba berikutnya"
                            : "Ketuk angka nilai";
                    }
                }

                const tabTitlesMap = {
                    pbb: "PBB & KOMANDAN (" + sc.levelLabel + ") — " + pbbRoleObj.label,
                    varfor: "VARIASI & FORMASI — KANG HANIF",
                    kostum: "PENILAIAN KOSTUM — TEH MANDA",
                    makeup: "PENILAIAN MAKE UP — TEH MANDA"
                };
                titleEl.textContent = tabTitlesMap[juriActiveTab] || "";

                if (juriViewMode === "single") {
                    const flat = getSingleModeFlatItems(sc.id, juriActiveTab);
                    if (juriSingleItemIndex >= flat.length) juriSingleItemIndex = Math.max(0, flat.length - 1);
                    const cur = flat[juriSingleItemIndex];

                    if (!cur) {
                        container.innerHTML = "";
                    } else {
                        const opts = (scoreMatrix[cur.cat] && scoreMatrix[cur.cat][cur.no]) || getOfficialItemOptions(cur.cat, cur.no);
                        const animClass = slideDirection === "right"
                            ? "slide-in-right"
                            : (slideDirection === "left" ? "slide-in-left" : "");
                        const lockCls = locked ? " is-locked" : (isTabAllCompleted ? " is-all-done" : "");

                        const zeroVal = opts[0] !== undefined ? opts[0] : 0;
                        const isZeroSel = cur.val !== undefined && Number(cur.val) === Number(zeroVal);

                        const singleTiers = [
                            { label: "KURANG", vals: opts.slice(1, 3) },
                            { label: "CUKUP", vals: opts.slice(3, 5) },
                            { label: "BAIK", vals: opts.slice(5, 7) },
                            { label: "SANGAT BAIK", vals: opts.slice(7, 9) }
                        ];

                        const zeroColHtml =
                            '<div class="single-tier-group is-zero-tier">' +
                                '<div class="single-tier-label">TIDAK<br>MENGERJAKAN</div>' +
                                '<div class="single-tier-single">' +
                                    '<button type="button" data-score-btn="1" data-cat="' + cur.cat + '" data-temp-key="' + cur.tempKey + '" data-no="' + cur.no + '" data-val="' + zeroVal + '" ' +
                                    ((locked || isTabAllCompleted) ? 'disabled ' : '') +
                                    'class="single-score-btn is-zero-btn' + (isZeroSel ? ' selected' : '') + lockCls + '">' + zeroVal + '</button>' +
                                '</div>' +
                            '</div>';

                        const tiersHtml = zeroColHtml + singleTiers.map(function (tg) {
                            const btnsHtml = tg.vals.map(function (v) {
                                const isSel = cur.val !== undefined && Number(cur.val) === Number(v);
                                return '<button type="button" data-score-btn="1" data-cat="' + cur.cat + '" data-temp-key="' + cur.tempKey + '" data-no="' + cur.no + '" data-val="' + v + '" ' +
                                    ((locked || isTabAllCompleted) ? 'disabled ' : '') +
                                    'class="single-score-btn' + (isSel ? ' selected' : '') + lockCls + '">' + v + '</button>';
                            }).join("");

                            return (
                                '<div class="single-tier-group">' +
                                    '<div class="single-tier-label">' + tg.label + '</div>' +
                                    '<div class="single-tier-pair">' + btnsHtml + '</div>' +
                                '</div>'
                            );
                        }).join("");

                        const centerCompleteBannerHtml = isTabAllCompleted
                            ? '<div class="all-scored-center-card" role="status">' +
                                '<div class="all-scored-center-title">✓ Semua Aba-aba Selesai Dinilai!</div>' +
                                '<div class="all-scored-center-desc">' +
                                    'Seluruh item pada tab <strong>' + escapeHtml(tabTitlesMap[juriActiveTab] || "") + '</strong> telah terisi penuh. ' +
                                    'Kolom angka otomatis dinonaktifkan. Tekan tombol di bawah untuk mengunci ke rekap.' +
                                '</div>' +
                                '<button type="button" onclick="window.saveJuriToRekap()" class="gold-action-btn" style="padding: 13px 22px; font-size: 13.5px; margin-top: 2px;">' +
                                    '✓ SIMPAN KE REKAP' +
                                '</button>' +
                              '</div>'
                            : '';

                        container.innerHTML =
                            '<div class="single-aba-stage' + (cur.isKomandan ? ' is-komandan-stage' : '') + (isTabAllCompleted ? ' is-all-completed' : '') + '">' +
                                (cur.isKomandan
                                    ? '<div class="komandan-stage-banner">★ PENILAIAN KHUSUS KOMANDAN PASUKAN (' + escapeHtml(pbbRoleObj.short) + ') ★</div>'
                                    : '') +
                                '<div class="single-aba-top-meta">' +
                                    '<span class="single-sec-pill">' + escapeHtml(cur.secTitle) + '</span>' +
                                    '<div class="single-counter-pill">' +
                                        '<span>Item <strong>' + (juriSingleItemIndex + 1) + '</strong> dari <strong>' + flat.length + '</strong></span>' +
                                        ((!locked && !isTabAllCompleted) ? '<button type="button" onclick="window.jumpToFirstUnscoredSingle()" class="btn-back-gold" style="padding: 5px 10px; font-size: 11px;">Cari Kosong</button>' : '') +
                                    '</div>' +
                                '</div>' +
                                '<div id="singleAbaCenterCard" class="single-aba-center ' + animClass + '">' +
                                    '<div class="single-no-badge">' + String(cur.no).padStart(2, "0") + '</div>' +
                                    '<div class="single-item-caption">' +
                                        (cur.isKomandan ? 'MATERI PENILAIAN KOMANDAN' : ('ABA-ABA KE-' + (juriSingleItemIndex + 1))) +
                                    '</div>' +
                                    '<div class="single-item-title">' + escapeHtml(cur.name) + '</div>' +
                                    '<div class="single-item-hint">' +
                                        (locked
                                            ? '🔒 Nilai kategori ini sudah dikunci permanen'
                                            : (isTabAllCompleted
                                                ? '🔒 Seluruh aba-aba kategori ini selesai dinilai & terkunci otomatis'
                                                : (cur.val !== undefined
                                                    ? ('Nilai terpilih saat ini: <strong style="color:#FFF7D6;">' + cur.val + ' Poin</strong> — ketuk angka lain untuk mengubah')
                                                    : 'Ketuk salah satu tombol nilai di bawah untuk otomatis lanjut ke aba-aba berikutnya'))) +
                                    '</div>' +
                                    '<div class="single-score-grid">' + tiersHtml + '</div>' +
                                    centerCompleteBannerHtml +
                                '</div>' +
                                '<div class="single-aba-nav-bar">' +
                                    '<button type="button" onclick="window.stepSingleAba(-1)" class="single-nav-btn" ' + (juriSingleItemIndex === 0 ? 'disabled' : '') + '>' +
                                        '<span>←</span><span>Sebelumnya</span>' +
                                    '</button>' +
                                    '<div style="font-size: 12px; font-weight: 800; color: var(--gold-bright);">' +
                                        (juriSingleItemIndex + 1) + ' / ' + flat.length +
                                    '</div>' +
                                    '<button type="button" onclick="window.stepSingleAba(1)" class="single-nav-btn" ' + (juriSingleItemIndex >= flat.length - 1 ? 'disabled' : '') + '>' +
                                        '<span>Berikutnya</span><span>→</span>' +
                                    '</button>' +
                                '</div>' +
                            '</div>';
                    }
                } else {
                    const renderSection = function (cat, tempKey, secTitle, items, isKomandan) {
                        const secHeaderHtml =
                            '<div class="section-divider-bar' + (isKomandan ? ' komandan' : '') + '">' +
                                '<div class="section-divider-left">' + escapeHtml(secTitle) + '</div>' +
                                '<div class="section-divider-right">' +
                                    '<div class="tier-header-grid">' +
                                        '<div class="tier-header-pill is-zero-pill">TIDAK<br>MENGERJAKAN</div>' +
                                        '<div class="tier-header-pill">KURANG</div>' +
                                        '<div class="tier-header-pill">CUKUP</div>' +
                                        '<div class="tier-header-pill">BAIK</div>' +
                                        '<div class="tier-header-pill">SANGAT BAIK</div>' +
                                    '</div>' +
                                '</div>' +
                            '</div>';

                        let h = secHeaderHtml;
                        items.forEach(function (it) {
                            const opts = (scoreMatrix[cat] && scoreMatrix[cat][it.no]) || getOfficialItemOptions(cat, it.no);
                            const valMap = b[tempKey] || {};
                            const sel = valMap[it.no];
                            const hasVal = sel !== undefined;
                            const lockCls = locked ? " is-locked" : (isTabAllCompleted ? " is-all-done" : "");

                            const zeroVal = opts[0] !== undefined ? opts[0] : 0;
                            const isZeroSel = hasVal && Number(sel) === Number(zeroVal);

                            const listTiers = [
                                { label: "KURANG", vals: opts.slice(1, 3) },
                                { label: "CUKUP", vals: opts.slice(3, 5) },
                                { label: "BAIK", vals: opts.slice(5, 7) },
                                { label: "SANGAT BAIK", vals: opts.slice(7, 9) }
                            ];

                            const zeroBoxHtml =
                                '<div class="score-tier-box is-zero-box">' +
                                    '<div class="score-tier-mobile-tag">TIDAK<br>MENGERJAKAN</div>' +
                                    '<div class="score-tier-single">' +
                                        '<button type="button" data-score-btn="1" data-cat="' + cat + '" data-temp-key="' + tempKey + '" data-no="' + it.no + '" data-val="' + zeroVal + '" ' +
                                        ((locked || isTabAllCompleted) ? 'disabled ' : '') +
                                        'class="juri-score-btn is-zero-btn' + (isZeroSel ? ' selected' : '') + lockCls + '">' + zeroVal + '</button>' +
                                    '</div>' +
                                '</div>';

                            const tiersGridHtml = zeroBoxHtml + listTiers.map(function (tg) {
                                const pairHtml = tg.vals.map(function (v) {
                                    const isSel = hasVal && Number(sel) === Number(v);
                                    return '<button type="button" data-score-btn="1" data-cat="' + cat + '" data-temp-key="' + tempKey + '" data-no="' + it.no + '" data-val="' + v + '" ' +
                                        ((locked || isTabAllCompleted) ? 'disabled ' : '') +
                                        'class="juri-score-btn' + (isSel ? ' selected' : '') + lockCls + '">' + v + '</button>';
                                }).join("");

                                return (
                                    '<div class="score-tier-box">' +
                                        '<div class="score-tier-mobile-tag">' + tg.label + '</div>' +
                                        '<div class="score-tier-pair">' + pairHtml + '</div>' +
                                    '</div>'
                                );
                            }).join("");

                            h +=
                                '<div class="eval-item-row' + (hasVal ? ' scored' : '') + '" data-item-row="' + tempKey + '-' + it.no + '">' +
                                    '<div class="scoring-row-flex">' +
                                        '<div class="scoring-left-col" style="display:flex;align-items:center;gap:10px;">' +
                                            '<span style="width:30px;height:30px;border-radius:8px;background:' + (hasVal ? 'linear-gradient(135deg,#FFF7D6,#D4AF37)' : '#261E14') + ';color:' + (hasVal ? '#140D04' : 'var(--gold-bright)') + ';font-size:12.5px;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + it.no + '</span>' +
                                            '<div style="font-size:14.5px;font-weight:800;color:var(--text-cream);">' + escapeHtml(it.name) + '</div>' +
                                        '</div>' +
                                        '<div class="scoring-right-col">' +
                                            '<div class="score-tiers-grid">' + tiersGridHtml + '</div>' +
                                        '</div>' +
                                    '</div>' +
                                '</div>';
                        });
                        return h;
                    };

                    let html = "";
                    if (juriActiveTab === "pbb") {
                        const pbbKey = activePbbJudgeId === "juri2" ? "pbbJ2" : "pbbJ1";
                        const komKey = activePbbJudgeId === "juri2" ? "komandanJ2" : "komandanJ1";
                        JURI_MATERI[stats.materiKey].forEach(function (sec) {
                            html += renderSection(stats.materiKey, pbbKey, sec.sec, sec.items, false);
                        });
                        html += renderSection("KOMANDAN", komKey, "PENILAIAN KOMANDAN PASUKAN (" + pbbRoleObj.short + ")", JURI_MATERI.KOMANDAN[0].items, true);
                    } else if (juriActiveTab === "varfor") {
                        JURI_MATERI.VARFOR.forEach(function (sec) {
                            html += renderSection("VARFOR", "varfor", sec.sec, sec.items, false);
                        });
                    } else if (juriActiveTab === "kostum") {
                        html = renderSection("KOSTUM", "kostum", "PENILAIAN KOSTUM PASUKAN", JURI_MATERI.KOSTUM[0].items, false);
                    } else {
                        html = renderSection("MAKEUP", "makeup", "PENILAIAN MAKE UP PASUKAN", JURI_MATERI.MAKEUP[0].items, false);
                    }
                    container.innerHTML = html;
                }

                updateActiveScoringSectionHeader();
                document.getElementById("juriProgressText").textContent = activeFilled + " / " + activeMax;
                document.getElementById("juriActiveTabScoreDisplay").textContent = activeScore;
                document.getElementById("juriGrandTotalDisplay").textContent = stats.grandTotal;

                const btnSave = document.getElementById("btnSaveJuriRekap");
                const btnReset = document.getElementById("btnResetJuriScores");
                if (locked) {
                    btnSave.disabled = true;
                    btnSave.textContent = "🔒 TERSIMPAN & TERKUNCI";
                    btnReset.disabled = true;
                    btnReset.style.opacity = "0.4";
                } else {
                    btnSave.disabled = false;
                    btnSave.textContent = "✓ SIMPAN KE REKAP";
                    btnReset.disabled = false;
                    btnReset.style.opacity = "1";
                }
                refreshJuriAudioControl(locked);
            }

            document.addEventListener("click", function (e) {
                const btn = e.target.closest("[data-score-btn='1']");
                if (!btn) return;
                e.preventDefault();

                if (isSchoolLocked(juriActiveSchoolId)) {
                    showToast("Nilai sudah terkunci. Buka kunci lewat Admin jika perlu edit.", "error");
                    return;
                }

                const tempKey = btn.getAttribute("data-temp-key");
                const no = Number(btn.getAttribute("data-no"));
                const val = Number(btn.getAttribute("data-val"));
                const audioContext = getCurrentJuriAudioContext();
                const audioContextKey = getJuriAudioContextKey(audioContext);
                const activeAudioMatches = activeJuriAudioSession &&
                    getJuriAudioContextKey(activeJuriAudioSession.context) === audioContextKey;
                const audioStartMatches = juriAudioStartTask && juriAudioStartTask.key === audioContextKey;
                if (!activeAudioMatches && !audioStartMatches) {
                    startJuriAudioRecording(audioContext, true);
                }

                const b = getTempBucket(juriActiveSchoolId);
                if (!b[tempKey]) b[tempKey] = {};

                const wasAlreadyFilled = b[tempKey][no] !== undefined;
                b[tempKey][no] = val;
                persistTemp();
                queueApiDraftSync(juriActiveSchoolId, tempKey, no, val);

                const statsAfter = calculateJudgeStats(juriActiveSchoolId);
                let nowFilled = 0, nowMax = 0;
                if (juriActiveTab === "pbb") {
                    nowFilled = statsAfter.activePbbFilled;
                    nowMax = statsAfter.pbbTabMax;
                } else if (juriActiveTab === "varfor") {
                    nowFilled = statsAfter.vfFilled;
                    nowMax = 13;
                } else if (juriActiveTab === "kostum") {
                    nowFilled = statsAfter.kosFilled;
                    nowMax = 7;
                } else {
                    nowFilled = statsAfter.mkFilled;
                    nowMax = 10;
                }

                const justCompletedAll = !wasAlreadyFilled && nowMax > 0 && nowFilled >= nowMax;

                if (justCompletedAll) {
                    stopJuriAudioRecording(true, audioContextKey);
                }

                if (juriViewMode === "single" && !justCompletedAll) {
                    const flat = getSingleModeFlatItems(juriActiveSchoolId, juriActiveTab);
                    if (juriSingleItemIndex < flat.length - 1) {
                        const centerEl = document.getElementById("singleAbaCenterCard");
                        if (centerEl) {
                            centerEl.classList.remove("slide-in-right", "slide-in-left");
                            centerEl.classList.add("slide-out-left");
                            setTimeout(function () {
                                juriSingleItemIndex++;
                                renderJudgeWorkspace("right");
                            }, 160);
                        } else {
                            juriSingleItemIndex++;
                            renderJudgeWorkspace("right");
                        }
                        return;
                    }
                }

                renderJudgeWorkspace();

                if (justCompletedAll) {
                    setTimeout(function () {
                        window.openAllScoredCompleteModal();
                    }, 120);
                }
            });

            window.addEventListener("pagehide", function () {
                stopJuriAudioRecording(false);
            });

            window.navigateJuriSchool = function (dir) {
                stopJuriAudioRecording(false);
                const idx = schoolsData.findIndex(function (s) { return s.id === juriActiveSchoolId; });
                const nextIdx = (idx + dir + schoolsData.length) % schoolsData.length;
                const nextSchool = schoolsData[nextIdx];
                const wrapEl = document.getElementById("juriMainContent");

                if (!wrapEl) {
                    juriActiveSchoolId = nextSchool.id;
                    juriSingleItemIndex = 0;
                    renderJudgeWorkspace();
                    return;
                }

                const outCls = dir >= 0 ? "page-slide-out-left" : "page-slide-out-right";
                const inCls = dir >= 0 ? "page-slide-in-right" : "page-slide-in-left";

                wrapEl.classList.remove("page-slide-out-left", "page-slide-out-right", "page-slide-in-right", "page-slide-in-left");
                wrapEl.classList.add(outCls);

                setTimeout(function () {
                    juriActiveSchoolId = nextSchool.id;
                    juriSingleItemIndex = 0;
                    renderJudgeWorkspace();
                    window.scrollTo({ top: 0, behavior: "smooth" });

                    wrapEl.classList.remove(outCls);
                    void wrapEl.offsetWidth;
                    wrapEl.classList.add(inCls);

                    setTimeout(function () {
                        wrapEl.classList.remove(inCls);
                    }, 380);
                }, 190);
            };

            window.handlePerfTimeInput = function () {
                const minEl = document.getElementById("juriPerfMinInput");
                const secEl = document.getElementById("juriPerfSecInput");
                if (!minEl || !secEl) return;

                if (minEl.value !== "") {
                    const mVal = Math.max(0, Math.min(59, parseInt(minEl.value, 10) || 0));
                    if (String(mVal) !== minEl.value && minEl.value.length > 2) minEl.value = mVal;
                }
                if (secEl.value !== "") {
                    const sVal = Math.max(0, Math.min(59, parseInt(secEl.value, 10) || 0));
                    if (String(sVal) !== secEl.value && secEl.value.length > 2) secEl.value = sVal;
                }
            };

            window.saveSchoolPerfTime = function () {
                const sc = getActiveSchoolObj();
                const minEl = document.getElementById("juriPerfMinInput");
                const secEl = document.getElementById("juriPerfSecInput");
                if (!sc || !minEl || !secEl) return;

                const rawMin = String(minEl.value || "").trim();
                const rawSec = String(secEl.value || "").trim();

                if (rawMin === "" && rawSec === "") {
                    sc.perfMinutes = "";
                    sc.perfSeconds = "";
                    persistSchools();
                    showToast("Catatan waktu tampil untuk " + sc.name + " dikosongkan.");
                    return;
                }

                const mNum = Math.max(0, Math.min(59, parseInt(rawMin, 10) || 0));
                const sNum = Math.max(0, Math.min(59, parseInt(rawSec, 10) || 0));
                sc.perfMinutes = String(mNum).padStart(2, "0");
                sc.perfSeconds = String(sNum).padStart(2, "0");
                minEl.value = sc.perfMinutes;
                secEl.value = sc.perfSeconds;

                const existingRec = getSavedRecordForSchool(sc.id);
                if (existingRec) {
                    existingRec.perfMinutes = sc.perfMinutes;
                    existingRec.perfSeconds = sc.perfSeconds;
                    persistRekap();
                }

                persistSchools();
                if (activeReportSchoolId === sc.id) {
                    renderSingleSchoolReport();
                }
                showToast("Waktu tampil " + sc.name + " (" + sc.perfMinutes + ":" + sc.perfSeconds + ") tersimpan!", "success");
            };

            window.openSchoolPickerModal = function () {
                const sc = getActiveSchoolObj();
                juriPickerLevel = sc.level;
                document.getElementById("juriPickerSearch").value = "";
                updateJuriPickerTabs();
                renderJuriPickerGrid();
                document.getElementById("juriSchoolPickerModal").classList.add("open");
            };

            window.closeSchoolPickerModal = function () {
                document.getElementById("juriSchoolPickerModal").classList.remove("open");
            };

            window.setJuriPickerLevel = function (lvl) {
                juriPickerLevel = lvl;
                updateJuriPickerTabs();
                renderJuriPickerGrid();
            };

            function updateJuriPickerTabs() {
                document.querySelectorAll("#juriPickerLevelTabs button").forEach(function (btn) {
                    const isAct = btn.getAttribute("data-jp-lvl") === juriPickerLevel;
                    btn.className = isAct ? "gold-action-btn active" : "btn-back-gold";
                    btn.style.padding = "10px";
                    btn.style.fontSize = "12px";
                });
            }

            window.renderJuriPickerGrid = function () {
                const q = (document.getElementById("juriPickerSearch").value || "").trim().toLowerCase();
                const list = schoolsData.filter(function (s) {
                    return s.level === juriPickerLevel && (!q || s.name.toLowerCase().indexOf(q) !== -1 || s.no.indexOf(q) !== -1);
                });

                document.getElementById("juriPickerGrid").innerHTML = list.map(function (s) {
                    const isAct = s.id === juriActiveSchoolId;
                    const allLock = isAllCategoriesLocked(s.id);
                    const partLock = isAnyCategoryLocked(s.id);
                    const lockText = allLock ? "🔒 Lengkap" : (partLock ? "🔒 Sebagian" : "Aktif");
                    return (
                        '<button type="button" class="picker-school-btn' + (isAct ? ' selected' : '') + '" onclick="window.selectJuriSchool(\'' + s.id + '\')" style="text-align:left;padding:12px;border-radius:14px;background:' + (isAct ? 'rgba(212,175,55,0.2)' : '#140F09') + ';border:1.5px solid ' + (isAct ? 'var(--gold-bright)' : 'rgba(212,175,55,0.25)') + ';color:var(--text-cream);cursor:pointer;">' +
                            '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">' +
                                '<span style="font-weight:900;color:var(--gold-bright);">NO. ' + s.no + '</span>' +
                                '<span style="font-size:11px;font-weight:800;color:' + (allLock ? '#6EE7B7' : (partLock ? '#93C5FD' : '#FDE68A')) + ';">' + lockText + '</span>' +
                            '</div>' +
                            '<div style="font-size:14px;font-weight:800;">' + escapeHtml(s.name) + '</div>' +
                        '</button>'
                    );
                }).join("");
            };

            window.selectJuriSchool = function (id) {
                if (juriActiveSchoolId !== id) stopJuriAudioRecording(false);
                juriActiveSchoolId = id;
                juriSingleItemIndex = 0;
                closeSchoolPickerModal();
                renderJudgeWorkspace();
            };

            window.scrollToFirstUnscoredJuri = function () {
                if (juriViewMode === "single") {
                    window.jumpToFirstUnscoredSingle();
                    return;
                }
                const sc = getActiveSchoolObj();
                const b = getTempBucket(sc.id);
                const materiKey = sc.level === "SD" ? "SD" : "SMP_SMA";
                let firstMissingKey = null;

                if (juriActiveTab === "pbb") {
                    const pbbKey = activePbbJudgeId === "juri2" ? "pbbJ2" : "pbbJ1";
                    const komKey = activePbbJudgeId === "juri2" ? "komandanJ2" : "komandanJ1";
                    JURI_MATERI[materiKey].forEach(function (sec) {
                        sec.items.forEach(function (it) {
                            if (!firstMissingKey && (b[pbbKey] || {})[it.no] === undefined) firstMissingKey = pbbKey + "-" + it.no;
                        });
                    });
                    JURI_MATERI.KOMANDAN[0].items.forEach(function (it) {
                        if (!firstMissingKey && (b[komKey] || {})[it.no] === undefined) firstMissingKey = komKey + "-" + it.no;
                    });
                } else if (juriActiveTab === "varfor") {
                    JURI_MATERI.VARFOR.forEach(function (sec) {
                        sec.items.forEach(function (it) {
                            if (!firstMissingKey && b.varfor[it.no] === undefined) firstMissingKey = "varfor-" + it.no;
                        });
                    });
                } else if (juriActiveTab === "kostum") {
                    JURI_MATERI.KOSTUM[0].items.forEach(function (it) {
                        if (!firstMissingKey && b.kostum[it.no] === undefined) firstMissingKey = "kostum-" + it.no;
                    });
                } else {
                    JURI_MATERI.MAKEUP[0].items.forEach(function (it) {
                        if (!firstMissingKey && b.makeup[it.no] === undefined) firstMissingKey = "makeup-" + it.no;
                    });
                }

                if (!firstMissingKey) {
                    showToast("Semua item pada tab ini sudah terisi!", "success");
                    return;
                }
                const el = document.querySelector('[data-item-row="' + firstMissingKey + '"]');
                if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
            };

            function openConfirmResetDialog(title, message, btnText, onConfirm) {
                pendingConfirmAction = onConfirm;
                const titleEl = document.getElementById("confirmResetTitle");
                const msgEl = document.getElementById("confirmResetMessage");
                const btnEl = document.getElementById("btnProceedResetModal");
                if (titleEl) titleEl.textContent = title || "Konfirmasi Reset";
                if (msgEl) msgEl.innerHTML = message || "Apakah Anda yakin ingin melanjutkan tindakan ini?";
                if (btnEl) btnEl.textContent = btnText || "Lanjutkan Reset";
                const modal = document.getElementById("confirmResetModal");
                if (modal) modal.classList.add("open");
            }

            window.executePendingConfirmAction = function () {
                const fn = pendingConfirmAction;
                pendingConfirmAction = null;
                window.closeModal("confirmResetModal");
                if (typeof fn === "function") fn();
            };

            window.confirmResetJuriScores = function () {
                if (isSchoolLocked(juriActiveSchoolId)) {
                    showToast("Kategori ini sudah terkunci. Buka kunci lewat Menu Admin jika ingin mereset.", "error");
                    return;
                }
                const sc = getActiveSchoolObj();
                const tabLabels = {
                    pbb: "PBB & Komandan (" + getActiveJudgeForTab("pbb").name + ")",
                    varfor: "Variasi & Formasi",
                    kostum: "Kostum",
                    makeup: "Make Up"
                };
                openConfirmResetDialog(
                    "Reset Nilai Kategori Ini?",
                    "Apakah Anda yakin ingin mereset isian nilai sementara kategori <strong>" + escapeHtml(tabLabels[juriActiveTab] || "") + "</strong> untuk <strong>" + escapeHtml(sc.name) + "</strong>?",
                    "Ya, Reset Kategori",
                    async function () {
                        const audioContext = getCurrentJuriAudioContext();
                        const audioContextKey = getJuriAudioContextKey(audioContext);
                        stopJuriAudioRecording(false, audioContextKey).then(function () {
                            return deleteJuriAudioClips(sc.id, audioContext.category, audioContext.judgeId);
                        }).then(function () {
                            if (!portalApiReady) {
                                throw new Error("Sesi server belum siap. Masuk kembali sebelum mereset nilai.");
                            }
                            return portalDraftSyncPromise.then(function () {
                                return portalRequest("/scores/drafts", {
                                    method: "DELETE",
                                    body: JSON.stringify({
                                        schoolId: sc.id,
                                        scoreKeys: scoreKeysForTab(juriActiveTab, activePbbJudgeId)
                                    })
                                });
                            });
                        }).then(function () {
                            const b = getTempBucket(sc.id);
                            if (juriActiveTab === "pbb") {
                                if (activePbbJudgeId === "juri2") {
                                    b.pbbJ2 = {};
                                    b.komandanJ2 = {};
                                } else {
                                    b.pbbJ1 = {};
                                    b.komandanJ1 = {};
                                }
                            } else if (juriActiveTab === "varfor") {
                                b.varfor = {};
                            } else if (juriActiveTab === "kostum") {
                                b.kostum = {};
                            } else if (juriActiveTab === "makeup") {
                                b.makeup = {};
                            }
                            juriSingleItemIndex = 0;
                            persistTemp();
                            renderJudgeWorkspace();
                            showToast("Nilai dan rekaman kategori berhasil direset.");
                        }).catch(function (error) {
                            showToast(error.message || "Nilai kategori gagal direset.", "error");
                        });
                    }
                );
            };

            window.saveJuriToRekap = async function (signatureData) {
                const sc = getActiveSchoolObj();
                if (isSchoolLocked(sc.id)) {
                    showToast("Nilai kategori ini sudah tersimpan & terkunci.", "error");
                    return;
                }

                const b = getTempBucket(sc.id);
                const stats = calculateJudgeStats(sc.id);

                if (juriActiveTab === "pbb") {
                    const pbbKey = activePbbJudgeId === "juri2" ? "pbbJ2" : "pbbJ1";
                    const komKey = activePbbJudgeId === "juri2" ? "komandanJ2" : "komandanJ1";
                    const pbbMissing = [];
                    JURI_MATERI[stats.materiKey].forEach(function (sec) {
                        sec.items.forEach(function (it) {
                            if ((b[pbbKey] || {})[it.no] === undefined) pbbMissing.push("PBB No." + it.no);
                        });
                    });
                    JURI_MATERI.KOMANDAN[0].items.forEach(function (it) {
                        if ((b[komKey] || {})[it.no] === undefined) pbbMissing.push("Komandan No." + it.no);
                    });
                    if (pbbMissing.length > 0) {
                        showToast("Masih ada " + pbbMissing.length + " item kosong di tab PBB & Komandan!", "error");
                        scrollToFirstUnscoredJuri();
                        return;
                    }
                } else if (juriActiveTab === "varfor") {
                    const vfMissing = [];
                    JURI_MATERI.VARFOR.forEach(function (sec) {
                        sec.items.forEach(function (it) {
                            if (b.varfor[it.no] === undefined) vfMissing.push(it.no);
                        });
                    });
                    if (vfMissing.length > 0) {
                        showToast("Masih ada " + vfMissing.length + " item kosong di Variasi & Formasi!", "error");
                        scrollToFirstUnscoredJuri();
                        return;
                    }
                } else if (juriActiveTab === "kostum") {
                    const kosMissing = [];
                    JURI_MATERI.KOSTUM[0].items.forEach(function (it) {
                        if (b.kostum[it.no] === undefined) kosMissing.push(it.no);
                    });
                    if (kosMissing.length > 0) {
                        showToast("Masih ada " + kosMissing.length + " item kosong di Kostum!", "error");
                        scrollToFirstUnscoredJuri();
                        return;
                    }
                } else if (juriActiveTab === "makeup") {
                    const mkMissing = [];
                    JURI_MATERI.MAKEUP[0].items.forEach(function (it) {
                        if (b.makeup[it.no] === undefined) mkMissing.push(it.no);
                    });
                    if (mkMissing.length > 0) {
                        showToast("Masih ada " + mkMissing.length + " item kosong di Make Up!", "error");
                        scrollToFirstUnscoredJuri();
                        return;
                    }
                }

                if (!portalApiReady) {
                    showToast("Sesi server belum siap. Masuk kembali sebelum menyimpan nilai.", "error");
                    return;
                }

                if (!signatureData) {
                    window.openAllScoredCompleteModal();
                    return;
                }

                const toDetailRows = function (sections, namePrefix) {
                    const rows = [];
                    sections.forEach(function (section) {
                        section.items.forEach(function (item) {
                            rows.push({
                                no: item.no,
                                name: (namePrefix || "") + item.name
                            });
                        });
                    });
                    return rows;
                };
                let category;
                let scores;
                let details;
                if (juriActiveTab === "pbb") {
                    category = activePbbJudgeId;
                    const pbbKey = activePbbJudgeId === "juri2" ? "pbbJ2" : "pbbJ1";
                    const komandanKey = activePbbJudgeId === "juri2" ? "komandanJ2" : "komandanJ1";
                    scores = { [pbbKey]: b[pbbKey], [komandanKey]: b[komandanKey] };
                    details = {
                        PBB: toDetailRows(JURI_MATERI[stats.materiKey]),
                        KOMANDAN: toDetailRows(JURI_MATERI.KOMANDAN)
                    };
                } else if (juriActiveTab === "varfor") {
                    category = "varfor";
                    scores = { varfor: b.varfor };
                    details = { VARFOR: toDetailRows(JURI_MATERI.VARFOR, "") };
                    details.VARFOR = details.VARFOR.map(function (row) {
                        return Object.assign({}, row, {
                            name: (row.no <= 7 ? "VARIASI: " : "FORMASI: ") + row.name
                        });
                    });
                } else if (juriActiveTab === "kostum") {
                    category = "kostum";
                    scores = { kostum: b.kostum };
                    details = { KOSTUM: toDetailRows(JURI_MATERI.KOSTUM) };
                } else {
                    category = "makeup";
                    scores = { makeup: b.makeup };
                    details = { MAKEUP: toDetailRows(JURI_MATERI.MAKEUP) };
                }

                try {
                    const audioContext = getCurrentJuriAudioContext();
                    await stopJuriAudioRecording(true, getJuriAudioContextKey(audioContext));
                    await portalDraftSyncPromise;
                    const result = await portalRequest("/scores/submit", {
                        method: "POST",
                        body: JSON.stringify({
                            schoolId: sc.id,
                            category: category,
                            scores: scores,
                            details: details,
                            signature: signatureData || null
                        })
                    });
                    if (!await applyAuthenticatedState(result.state)) {
                        throw new Error("Server mengembalikan state portal yang tidak lengkap.");
                    }
                    window.closeModal("allScoredCompleteModal");
                    renderJudgeWorkspace();
                    showToast("Nilai kategori berhasil tersimpan dan terkunci.", "success");
                } catch (error) {
                    showToast(error.message || "Nilai kategori gagal disimpan.", "error");
                }
            };

            /* =========================================================
               9. PANEL ADMIN & PIN KEYPAD
               ========================================================= */
            window.closeModal = function (id) {
                const el = document.getElementById(id);
                if (el) el.classList.remove("open");
            };

            window.backToAdminHub = function (currentModalId) {
                closeModal(currentModalId);
                document.getElementById("adminHubCountText").textContent = juriRecords.length;
                updateLiveScoreToggleButton();
                document.getElementById("adminHubModal").classList.add("open");
            };

            function openPinModalForPurpose(purpose) {
                pinModalPurpose = purpose;
                const titleEl = document.getElementById("pinModalTitle");
                if (titleEl) titleEl.textContent = "MASUKAN PIN";

                const pinInput = document.getElementById("adminPinInput");
                pinInput.value = "";
                pinInput.type = "password";
                clearRecentPasswordCharacter(pinInput);
                const visibilityToggle = document.getElementById("adminPasswordVisibilityToggle");
                if (visibilityToggle) {
                    visibilityToggle.classList.remove("is-visible");
                    visibilityToggle.setAttribute("aria-label", "Tampilkan kata sandi");
                    visibilityToggle.setAttribute("aria-pressed", "false");
                }
                document.getElementById("adminPinError").style.display = "none";
                document.getElementById("adminPinModal").classList.add("open");
            }

            window.openGateAdminPinModal = function () {
                openPinModalForPurpose("gate_juri");
            };

            window.requestAdminAccess = function () {
                if (isAdminUnlocked) {
                    document.getElementById("adminHubCountText").textContent = juriRecords.length;
                    updateLiveScoreToggleButton();
                    document.getElementById("adminHubModal").classList.add("open");
                    return;
                }
                openPinModalForPurpose("admin");
            };

            window.appendPinDigit = function (d) {
                const inp = document.getElementById("adminPinInput");
                if (inp.value.length < 128) {
                    inp.value += d;
                    inp.setSelectionRange(inp.value.length, inp.value.length);
                    revealRecentPasswordCharacter(inp);
                }
            };
            window.clearPinInput = function () {
                const input = document.getElementById("adminPinInput");
                input.value = "";
                clearRecentPasswordCharacter(input);
            };
            window.backspacePinDigit = function () {
                const inp = document.getElementById("adminPinInput");
                inp.value = inp.value.slice(0, -1);
                inp.setSelectionRange(inp.value.length, inp.value.length);
                clearRecentPasswordCharacter(inp);
            };

            window.verifyAdminPin = async function () {
                const submitButton = document.getElementById("btnVerifyAdminPinSubmit");
                if (submitButton && submitButton.disabled) return;
                const submitLabel = submitButton ? submitButton.textContent : "";
                if (submitButton) {
                    submitButton.disabled = true;
                    submitButton.textContent = "MEMERIKSA AKUN...";
                    submitButton.setAttribute("aria-busy", "true");
                }
                const val = document.getElementById("adminPinInput").value.trim();
                try {
                    const login = await portalRequest("/auth/login", {
                        method: "POST",
                        body: JSON.stringify({ password: val })
                    });
                    portalCsrfToken = login.csrf_token || "";
                    const role = login.account.role;
                    const purpose = pinModalPurpose || "admin";

                    if (purpose === "juri2" && role !== "judge2" && role !== "admin") {
                        await portalRequest("/auth/logout", { method: "POST" }).catch(function () {});
                        document.getElementById("adminPinError").style.display = "block";
                        document.getElementById("adminPinInput").value = "";
                        showToast("PIN ini bukan untuk Juri 2.", "error");
                        return;
                    }
                    if (purpose === "gate_juri" && ![
                        "admin",
                        "judge1",
                        "judge2",
                        "judge_varfor",
                        "judge_kostum_makeup"
                    ].includes(role)) {
                        await portalRequest("/auth/logout", { method: "POST" }).catch(function () {});
                        document.getElementById("adminPinError").style.display = "block";
                        document.getElementById("adminPinInput").value = "";
                        showToast("Akun ini bukan akun juri atau admin.", "error");
                        return;
                    }
                    if (purpose === "admin" && role !== "admin") {
                        await portalRequest("/auth/logout", { method: "POST" }).catch(function () {});
                        document.getElementById("adminPinError").style.display = "block";
                        document.getElementById("adminPinInput").value = "";
                        showToast("PIN ini bukan untuk Admin.", "error");
                        return;
                    }

                    document.getElementById("adminPinInput").value = "";
                    closeModal("adminPinModal");
                    markPortalSessionActive();
                    portalAccountRole = role;
                    const stateReady = login.state
                        ? await applyAuthenticatedState(login.state)
                        : await loadAuthenticatedPortalState();
                    if (!stateReady) {
                        await portalRequest("/auth/logout", { method: "POST" }).catch(function () {});
                        clearPortalSessionHint();
                        portalAccountRole = null;
                        return;
                    }

                    if (role === "admin") {
                        isAdminUnlocked = true;
                        unlockedPbbJudges.juri1 = true;
                        unlockedPbbJudges.juri2 = true;
                        activePbbJudgeId = "juri1";
                        window.openJudgeWorkspace();
                        document.getElementById("adminHubCountText").textContent = juriRecords.length;
                        updateLiveScoreToggleButton();
                        showToast("Login Admin berhasil.", "success");
                        return;
                    }

                    isAdminUnlocked = false;
                    if (role === "judge1") {
                        unlockedPbbJudges.juri1 = true;
                        unlockedPbbJudges.juri2 = false;
                        activePbbJudgeId = "juri1";
                    } else if (role === "judge2") {
                        unlockedPbbJudges.juri1 = true;
                        unlockedPbbJudges.juri2 = true;
                        activePbbJudgeId = "juri2";
                    } else if (role === "judge_varfor") {
                        juriActiveTab = "varfor";
                    } else if (role === "judge_kostum_makeup") {
                        juriActiveTab = "kostum";
                    }
                    window.openJudgeWorkspace();
                    const roleMessages = {
                        judge1: "Login Juri 1 berhasil.",
                        judge2: "Login Juri 2 berhasil.",
                        judge_varfor: "Login Juri Varfor berhasil.",
                        judge_kostum_makeup: "Login Juri Kostum & Makeup berhasil."
                    };
                    showToast(roleMessages[role] || "Login juri berhasil.", "success");
                } catch (error) {
                    document.getElementById("adminPinError").style.display = "block";
                    document.getElementById("adminPinInput").value = "";
                } finally {
                    if (submitButton) {
                        submitButton.disabled = false;
                        submitButton.textContent = submitLabel;
                        submitButton.removeAttribute("aria-busy");
                    }
                }
            };

            window.lockAdminSession = async function (returnToGate) {
                clearPortalSessionHint();
                isAdminUnlocked = false;
                portalApiReady = false;
                portalAccountRole = null;
                unlockedPbbJudges.juri2 = false;
                if (activePbbJudgeId === "juri2") {
                    stopJuriAudioRecording(false);
                    activePbbJudgeId = "juri1";
                }
                closeModal("adminHubModal");
                if (returnToGate) {
                    showOnlyPage("page-gate");
                } else {
                    window.openJudgeWorkspace();
                }

                try {
                    await portalRequest("/auth/logout", { method: "POST" });
                    portalCsrfToken = "";
                    showToast("Sesi Juri/Admin dikunci kembali.");
                } catch (error) {
                    console.error("[Portal] Gagal mengakhiri sesi.", error);
                    showToast("Menu Admin terkunci, tetapi sesi server gagal diakhiri. Coba lagi.", "error");
                }
            };

            /* Admin 1: Daftar 50 Sekolah & Pengurangan */
            window.openAdminManageSchools = function () {
                closeModal("adminHubModal");
                adminSchoolTab = "SD";
                renderAdminSchoolInputs();
                document.getElementById("adminSchoolsModal").classList.add("open");
            };

            window.switchAdminSchoolTab = function (lvl) {
                adminSchoolTab = lvl;
                document.querySelectorAll("#adminSchoolsModal [data-ms-lvl]").forEach(function (btn) {
                    const act = btn.getAttribute("data-ms-lvl") === lvl;
                    btn.className = act ? "gold-action-btn active" : "btn-back-gold";
                    btn.style.padding = "9px 14px";
                    btn.style.fontSize = "12px";
                });
                renderAdminSchoolInputs();
            };

            function renderAdminSchoolInputs() {
                const list = schoolsData.filter(function (s) { return s.level === adminSchoolTab; });
                document.getElementById("adminSchoolInputsGrid").innerHTML = list.map(function (s) {
                    return (
                        '<div style="background:#140F09;border:1px solid rgba(212,175,55,0.28);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px;">' +
                            '<div style="display:flex;justify-content:space-between;font-size:11.5px;font-weight:800;color:var(--gold-bright);">' +
                                '<span>NO. ' + s.no + ' (' + s.levelLabel + ')</span>' +
                                '<span>Akun dikelola di server</span>' +
                            '</div>' +
                            '<input type="text" data-edit-sc-name="' + s.id + '" class="form-input" style="padding:9px 11px;font-size:13.5px;" value="' + escapeHtml(s.name) + '">' +
                            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                                '<span style="font-size:11.5px;font-weight:700;color:#FCA5A5;">Pengurangan Nilai (-):</span>' +
                                '<input type="number" min="0" data-edit-sc-pen="' + s.id + '" class="form-input" style="width:90px;padding:6px 8px;text-align:center;color:#FCA5A5;" value="' + s.pengurangan + '">' +
                            '</div>' +
                        '</div>'
                    );
                }).join("");
            }

            window.saveAdminSchoolEdits = function () {
                document.querySelectorAll("[data-edit-sc-name]").forEach(function (inp) {
                    const id = inp.getAttribute("data-edit-sc-name");
                    const sc = schoolsData.find(function (s) { return s.id === id; });
                    if (sc && inp.value.trim()) sc.name = inp.value.trim();
                });
                document.querySelectorAll("[data-edit-sc-pen]").forEach(function (inp) {
                    const id = inp.getAttribute("data-edit-sc-pen");
                    const sc = schoolsData.find(function (s) { return s.id === id; });
                    if (sc) {
                        const newPen = Math.max(0, Number(inp.value) || 0);
                        sc.pengurangan = newPen;
                        sc.details.PENGURANGAN = normalizePenaltyDetails(null, newPen);
                        sc.juaraUtama = sc.pbb + sc.komandan;
                        sc.juaraUmum = Math.max(0, sc.juaraUtama + sc.varfor - sc.pengurangan);
                    }
                });
                persistSchools();
                renderJudgeWorkspace();
                if (activeReportSchoolId) renderSingleSchoolReport();
                showToast("Daftar sekolah & pengurangan nilai berhasil disimpan!", "success");
            };

            window.resetSchoolsToDefault = function () {
                openConfirmResetDialog(
                    "Reset Nama 50 Sekolah?",
                    "Apakah Anda yakin ingin mengembalikan seluruh <strong>nama 50 sekolah</strong> ke pengaturan awal bawaan?",
                    "Ya, Reset Nama",
                    function () {
                        schoolsData.forEach(function (sc, idx) {
                            sc.name = DEFAULT_SCHOOLS[idx].name;
                        });
                        persistSchools();
                        renderAdminSchoolInputs();
                        renderJudgeWorkspace();
                        showToast("Nama 50 sekolah dikembalikan ke default.");
                    }
                );
            };

            /* Admin 2: Matriks Nilai & Pengaturan PIN */
            window.openAdminMatrixModal = function () {
                closeModal("adminHubModal");
                adminMatrixTab = "SD";
                document.getElementById("newJuri1PinInput").value = "";
                document.getElementById("newJuri2PinInput").value = "";
                document.getElementById("newAdminPinInput").value = "";
                renderAdminMatrixTable();
                document.getElementById("adminMatrixModal").classList.add("open");
            };

            window.switchAdminMatrixTab = function (cat) {
                adminMatrixTab = cat;
                document.querySelectorAll("#adminMatrixCatTabs button").forEach(function (btn) {
                    const act = btn.getAttribute("data-mx-cat") === cat;
                    btn.className = act ? "gold-action-btn active" : "btn-back-gold";
                    btn.style.padding = "8px 12px";
                    btn.style.fontSize = "11.5px";
                });
                renderAdminMatrixTable();
            };

            function renderAdminMatrixTable() {
                let rowsHtml = "";
                JURI_MATERI[adminMatrixTab].forEach(function (sec) {
                    rowsHtml += '<tr style="background:#1F170D;"><td colspan="11" style="font-size:11.5px;font-weight:900;color:var(--gold-bright);">' + escapeHtml(sec.sec) + '</td></tr>';
                    sec.items.forEach(function (it) {
                        const rawOpts = (scoreMatrix[adminMatrixTab] && scoreMatrix[adminMatrixTab][it.no]) || getOfficialItemOptions(adminMatrixTab, it.no);
                        const opts = rawOpts.length === 9 ? rawOpts.slice(1) : rawOpts;
                        let cells = "";
                        for (let i = 0; i < 8; i++) {
                            cells += '<td style="padding:6px 4px;text-align:center;"><input type="number" data-mx-no="' + it.no + '" data-mx-idx="' + i + '" value="' + opts[i] + '" class="form-input" style="width:52px;padding:6px 3px;text-align:center;font-weight:800;"></td>';
                        }
                        rowsHtml +=
                            '<tr>' +
                                '<td style="font-weight:800;color:var(--gold-bright);">' + it.no + '</td>' +
                                '<td style="font-weight:700;">' + escapeHtml(it.name) + '</td>' +
                                '<td style="text-align:center;">' +
                                    '<div style="display:inline-flex;align-items:center;gap:4px;">' +
                                        '<input type="number" id="rowStart-' + it.no + '" value="' + opts[0] + '" class="form-input" style="width:44px;padding:5px;text-align:center;">' +
                                        '<span style="color:var(--gold-bright);font-weight:900;">+</span>' +
                                        '<input type="number" id="rowStep-' + it.no + '" value="' + (opts[1] - opts[0]) + '" class="form-input" style="width:44px;padding:5px;text-align:center;">' +
                                        '<button type="button" onclick="window.applyRowStep(' + it.no + ')" class="btn-back-gold" style="padding:5px 8px;font-size:11px;">Isi</button>' +
                                    '</div>' +
                                '</td>' +
                                cells +
                            '</tr>';
                    });
                });
                document.getElementById("adminMatrixTbody").innerHTML = rowsHtml;
            }

            window.applyRowStep = function (no) {
                const start = Number(document.getElementById("rowStart-" + no).value) || 0;
                const step = Number(document.getElementById("rowStep-" + no).value) || 0;
                const generated = [];
                for (let i = 0; i < 8; i++) {
                    const val = start + i * step;
                    generated.push(val);
                    const inp = document.querySelector('[data-mx-no="' + no + '"][data-mx-idx="' + i + '"]');
                    if (inp) inp.value = val;
                }
                scoreMatrix[adminMatrixTab][no] = [0].concat(generated);
                persistMatrix();
            };

            window.applyBulkMatrixTab = function () {
                const start = Number(document.getElementById("bulkMtxStart").value) || 0;
                const step = Number(document.getElementById("bulkMtxStep").value) || 0;
                JURI_MATERI[adminMatrixTab].forEach(function (sec) {
                    sec.items.forEach(function (it) {
                        const arr = [];
                        for (let i = 0; i < 8; i++) arr.push(start + i * step);
                        scoreMatrix[adminMatrixTab][it.no] = [0].concat(arr);
                    });
                });
                persistMatrix();
                renderAdminMatrixTable();
                showToast("Kelipatan massal diterapkan ke tab ini!", "success");
            };

            window.resetAllMatrixDefault = function () {
                openConfirmResetDialog(
                    "Reset Matriks Nilai ke Bobot Resmi?",
                    "Apakah Anda yakin ingin mengembalikan seluruh <strong>matriks bobot nilai</strong> ke standar resmi awal?",
                    "Ya, Reset Matriks",
                    function () {
                        scoreMatrix = buildDefaultMatrix();
                        persistMatrix();
                        renderAdminMatrixTable();
                        renderJudgeWorkspace();
                        showToast("Matriks nilai dikembalikan ke bobot resmi!");
                    }
                );
            };

            window.finishMatrixEditing = function () {
                document.querySelectorAll("[data-mx-no]").forEach(function (inp) {
                    const no = Number(inp.getAttribute("data-mx-no"));
                    const idx = Number(inp.getAttribute("data-mx-idx"));
                    if (!scoreMatrix[adminMatrixTab][no] || scoreMatrix[adminMatrixTab][no].length !== 9) {
                        scoreMatrix[adminMatrixTab][no] = getOfficialItemOptions(adminMatrixTab, no);
                    }
                    scoreMatrix[adminMatrixTab][no][idx + 1] = Number(inp.value) || 0;
                });
                persistMatrix();
                renderJudgeWorkspace();
                closeModal("adminMatrixModal");
                showToast("Perubahan matriks nilai berhasil diterapkan!", "success");
            };

            window.saveAllPins = function () {
                showToast("Akun dikelola secara aman melalui perintah artisan portal:account di server.", "error");
            };

            window.exportConfigJson = function () {
                const payload = {
                    app: "LKBB Pasopati Championship III",
                    exportedAt: new Date().toISOString(),
                    schoolsData: schoolsData,
                    scoreMatrix: scoreMatrix,
                    juriRecords: juriRecords
                };
                const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a");
                a.href = url;
                a.download = "Konfigurasi_LKBB_Legacy_Nusantara.json";
                a.click();
                URL.revokeObjectURL(url);
                showToast("File JSON berhasil diekspor!", "success");
            };

            window.importConfigJson = function (event) {
                const file = event.target.files && event.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = function (ev) {
                    try {
                        const data = JSON.parse(ev.target.result);
                        if (Array.isArray(data.schoolsData) && data.schoolsData.length === 50) {
                            schoolsData = data.schoolsData.map(hydrateSchoolObject);
                            persistSchools();
                        }
                        if (data.scoreMatrix) {
                            scoreMatrix = data.scoreMatrix;
                            persistMatrix();
                        }
                        if (Array.isArray(data.juriRecords)) {
                            juriRecords = data.juriRecords;
                            persistRekap();
                        }
                        renderAdminMatrixTable();
                        renderJudgeWorkspace();
                        showToast("Konfigurasi JSON berhasil diimpor!", "success");
                    } catch (err) {
                        showToast("Format file JSON tidak valid!", "error");
                    }
                };
                reader.readAsText(file);
            };

            /* Admin 3: Rekap Nilai Juri, Buka Kunci Edit & Download PDF */
            window.openAdminRekapModal = function () {
                closeModal("adminHubModal");
                renderAdminRekapTable();
                document.getElementById("adminRekapModal").classList.add("open");
            };

            function renderAdminRekapTable() {
                const emptyEl = document.getElementById("adminRekapEmpty");
                const wrapEl = document.getElementById("adminRekapTableWrap");
                const tbody = document.getElementById("adminRekapTbody");
                const countEl = document.getElementById("adminRekapCount");
                const statusEl = document.getElementById("adminRekapStatus");

                if (countEl) {
                    countEl.textContent = juriRecords.length + " Peserta";
                }
                if (statusEl) {
                    statusEl.textContent = juriRecords.length > 0 ? "Siap Ditinjau" : "Belum Ada Data";
                }

                if (juriRecords.length === 0) {
                    emptyEl.style.display = "block";
                    wrapEl.style.display = "none";
                    return;
                }
                emptyEl.style.display = "none";
                wrapEl.style.display = "block";

                tbody.innerHTML = juriRecords.map(function (rec) {
                    const sc = schoolsData.find(function (s) { return s.id === rec.schoolId; }) || { pengurangan: 0, perfMinutes: "", perfSeconds: "" };
                    const tInfo = getSchoolPerfTimeInfo(sc);
                    const pen = sc.pengurangan || 0;
                    const pbbJ1 = rec.pbbJ1Total !== undefined ? rec.pbbJ1Total : Math.floor((rec.pbbTotal || 0) / 2);
                    const pbbJ2 = rec.pbbJ2Total !== undefined ? rec.pbbJ2Total : ((rec.pbbTotal || 0) - pbbJ1);
                    const komJ1 = rec.komJ1Total !== undefined ? rec.komJ1Total : Math.floor((rec.komandanTotal || 0) / 2);
                    const komJ2 = rec.komJ2Total !== undefined ? rec.komJ2Total : ((rec.komandanTotal || 0) - komJ1);
                    const netTotal = Math.max(0, rec.grandTotal - pen);
                    return (
                        '<tr>' +
                            '<td style="font-weight:900;color:var(--gold-bright);">' + rec.schoolNo + '</td>' +
                            '<td><div style="font-weight:800;">' + escapeHtml(rec.schoolName) + '</div><div style="font-size:11px;color:var(--text-muted);">' + rec.levelLabel + '</div></td>' +
                            '<td style="font-weight:800;color:#6EE7B7;white-space:nowrap;">' + (tInfo.hasTime ? ('⏱ ' + tInfo.shortText) : '-') + '</td>' +
                            '<td style="font-size:11.5px;max-width:190px;">' + escapeHtml(rec.judgeName) + '</td>' +
                            '<td style="text-align:center;">' + signatureItemsHtml(rec.signatures || {}, "admin") + '</td>' +
                            '<td style="text-align:right;font-weight:700;">' + rec.pbbTotal + '<div style="font-size:10px;color:var(--text-muted);">J1:' + pbbJ1 + ' J2:' + pbbJ2 + '</div></td>' +
                            '<td style="text-align:right;font-weight:700;">' + rec.komandanTotal + '<div style="font-size:10px;color:var(--text-muted);">J1:' + komJ1 + ' J2:' + komJ2 + '</div></td>' +
                            '<td style="text-align:right;font-weight:700;">' + rec.varforTotal + '</td>' +
                            '<td style="text-align:right;font-weight:700;">' + rec.kostumTotal + '</td>' +
                            '<td style="text-align:right;font-weight:700;">' + rec.makeupTotal + '</td>' +
                            '<td style="text-align:center;"><input type="number" min="0" value="' + pen + '" onchange="window.updateRekapRowPenalty(\'' + rec.schoolId + '\', this.value)" class="form-input" style="width:68px;padding:5px;text-align:center;color:#FCA5A5;"></td>' +
                            '<td style="text-align:right;font-weight:900;color:var(--gold-light);font-size:15px;">' + netTotal + '</td>' +
                            '<td style="text-align:center;">' +
                                '<div style="display:flex;gap:5px;justify-content:center;">' +
                                    '<button type="button" onclick="window.unlockAndEditRekapRow(\'' + rec.schoolId + '\')" class="btn-back-gold" style="padding:6px 9px;font-size:11px;">🔓 Edit</button>' +
                                    '<button type="button" onclick="window.deleteRekapRow(\'' + rec.schoolId + '\')" class="btn-back-gold" style="padding:6px 9px;font-size:11px;color:#FCA5A5;">Hapus</button>' +
                                '</div>' +
                            '</td>' +
                        '</tr>'
                    );
                }).join("");
            }

            window.updateRekapRowPenalty = function (schoolId, val) {
                const sc = schoolsData.find(function (s) { return s.id === schoolId; });
                if (!sc) return;
                const newPen = Math.max(0, Number(val) || 0);
                sc.pengurangan = newPen;
                sc.details.PENGURANGAN = normalizePenaltyDetails(null, newPen);
                sc.juaraUtama = sc.pbb + sc.komandan;
                sc.juaraUmum = Math.max(0, sc.juaraUtama + sc.varfor - sc.pengurangan);
                persistSchools();
                renderAdminRekapTable();
                if (activeReportSchoolId === schoolId) renderSingleSchoolReport();
                showToast("Pengurangan nilai diperbarui!", "success");
            };

            /* Admin 4: Modal Input Pengurangan Nilai 6 Kriteria */
            window.openAdminPenaltyModal = function (targetSchoolId) {
                closeModal("adminHubModal");
                if (targetSchoolId) {
                    const foundSc = schoolsData.find(function (s) { return s.id === targetSchoolId; });
                    if (foundSc) {
                        adminPenaltyLevel = foundSc.level;
                        adminPenaltySchoolId = foundSc.id;
                    }
                } else {
                    const activeSc = getActiveSchoolObj();
                    if (activeSc) {
                        adminPenaltyLevel = activeSc.level;
                        adminPenaltySchoolId = activeSc.id;
                    }
                }
                renderAdminPenaltyModal();
                document.getElementById("adminPenaltyModal").classList.add("open");
            };

            window.setAdminPenaltyLevel = function (lvl) {
                adminPenaltyLevel = lvl;
                const firstOfLevel = schoolsData.find(function (s) { return s.level === lvl; });
                if (firstOfLevel) adminPenaltySchoolId = firstOfLevel.id;
                renderAdminPenaltyModal();
            };

            window.selectAdminPenaltySchool = function (schoolId) {
                adminPenaltySchoolId = schoolId;
                renderAdminPenaltyModal();
            };

            function renderAdminPenaltyModal() {
                document.querySelectorAll("#penaltyLevelTabs button").forEach(function (btn) {
                    const isAct = btn.getAttribute("data-pen-lvl") === adminPenaltyLevel;
                    btn.className = isAct ? "gold-action-btn active" : "btn-back-gold";
                    btn.style.padding = "8px 10px";
                    btn.style.fontSize = "11.5px";
                });

                const levelSchools = schoolsData.filter(function (s) { return s.level === adminPenaltyLevel; });
                if (!levelSchools.some(function (s) { return s.id === adminPenaltySchoolId; }) && levelSchools[0]) {
                    adminPenaltySchoolId = levelSchools[0].id;
                }

                const selEl = document.getElementById("adminPenaltySchoolSelect");
                if (selEl) {
                    selEl.innerHTML = levelSchools.map(function (s) {
                        const penBadge = s.pengurangan > 0 ? (" — [Min -" + s.pengurangan + "]") : "";
                        return '<option value="' + s.id + '"' + (s.id === adminPenaltySchoolId ? ' selected' : '') + '>No. ' + s.no + ' — ' + escapeHtml(s.name) + penBadge + '</option>';
                    }).join("");
                }

                const sc = schoolsData.find(function (s) { return s.id === adminPenaltySchoolId; }) || levelSchools[0];
                const itemsWrap = document.getElementById("adminPenaltyItemsContainer");
                if (!sc || !itemsWrap) return;

                const penRows = normalizePenaltyDetails(sc.details && sc.details.PENGURANGAN, sc.pengurangan || 0);
                itemsWrap.innerHTML = penRows.map(function (row) {
                    const val = Number(row.score) || 0;
                    return (
                        '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 14px;border-radius:12px;background:#16110B;border:1px solid rgba(212,175,55,0.28);">' +
                            '<div style="display:flex;align-items:center;gap:10px;min-width:0;flex:1;">' +
                                '<span style="width:28px;height:28px;border-radius:8px;background:rgba(248,113,113,0.18);border:1px solid rgba(248,113,113,0.45);color:#FCA5A5;font-size:12px;font-weight:900;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' + row.no + '</span>' +
                                '<span style="font-size:13.5px;font-weight:700;color:var(--text-cream);">' + escapeHtml(row.name) + '</span>' +
                            '</div>' +
                            '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">' +
                                '<span style="font-size:13px;font-weight:900;color:#FCA5A5;">-</span>' +
                                '<input type="number" min="0" step="1" data-pen-item-no="' + row.no + '" oninput="window.recalcAdminPenaltyPreview()" placeholder="0" value="' + (val > 0 ? val : "") + '" class="form-input" style="width:88px;padding:8px 10px;text-align:center;font-size:15px;font-weight:900;color:#FECACA;border-color:rgba(248,113,113,0.45);">' +
                            '</div>' +
                        '</div>'
                    );
                }).join("");

                window.recalcAdminPenaltyPreview();
            }

            window.recalcAdminPenaltyPreview = function () {
                let sum = 0;
                document.querySelectorAll("[data-pen-item-no]").forEach(function (inp) {
                    sum += Math.max(0, Number(inp.value) || 0);
                });
                const disp = document.getElementById("adminPenaltyTotalDisplay");
                if (disp) disp.textContent = sum > 0 ? ("-" + sum) : "0";
            };

            window.resetCurrentPenaltyInputs = function () {
                document.querySelectorAll("[data-pen-item-no]").forEach(function (inp) {
                    inp.value = "";
                });
                window.recalcAdminPenaltyPreview();
            };

            window.saveAdminPenaltyModal = function () {
                const sc = schoolsData.find(function (s) { return s.id === adminPenaltySchoolId; });
                if (!sc) return;

                const updatedRows = [];
                let totalPen = 0;
                PENALTI_MASTER_ITEMS.forEach(function (it) {
                    const inp = document.querySelector('[data-pen-item-no="' + it.no + '"]');
                    const val = inp ? Math.max(0, Number(inp.value) || 0) : 0;
                    totalPen += val;
                    updatedRows.push({ no: it.no, name: it.name, score: val });
                });

                sc.details.PENGURANGAN = updatedRows;
                sc.pengurangan = totalPen;
                sc.juaraUtama = sc.pbb + sc.komandan;
                sc.juaraUmum = Math.max(0, sc.juaraUtama + sc.varfor - sc.pengurangan);

                persistSchools();
                renderAdminPenaltyModal();
                if (activeReportSchoolId === sc.id) renderSingleSchoolReport();
                showToast("Pengurangan nilai " + sc.name + " (-" + totalPen + ") berhasil disimpan!", "success");
            };

            window.unlockAndEditRekapRow = async function (schoolId) {
                if (!portalApiReady || portalAccountRole !== "admin") {
                    showToast("Sesi Admin tidak aktif. Masuk kembali untuk membuka kunci.", "error");
                    return;
                }
                try {
                    await portalRequest("/scores/unlock", {
                        method: "POST",
                        body: JSON.stringify({ schoolId: schoolId })
                    });
                    await loadAuthenticatedPortalState();
                    juriActiveSchoolId = schoolId;
                    closeModal("adminRekapModal");
                    renderJudgeWorkspace();
                    showToast("Kunci sekolah dibuka. Silakan edit nilai lalu simpan ulang.", "success");
                } catch (error) {
                    showToast(error.message || "Kunci sekolah gagal dibuka.", "error");
                }
            };

            window.deleteRekapRow = function (schoolId) {
                openConfirmResetDialog(
                    "Hapus Rekap Peserta Ini?",
                    "Apakah Anda yakin ingin menghapus data rekap tersimpan untuk sekolah ini?",
                    "Ya, Hapus Rekap",
                    function () {
                        const activeSession = activeJuriAudioSession;
                        const stopPromise = activeSession && activeSession.context.schoolId === schoolId
                            ? stopJuriAudioRecording(false, getJuriAudioContextKey(activeSession.context))
                            : Promise.resolve(false);
                        stopPromise.then(function () {
                            return deleteJuriAudioClips(schoolId);
                        }).then(async function () {
                            if (!portalApiReady || portalAccountRole !== "admin") {
                                throw new Error("Sesi Admin tidak aktif. Masuk kembali untuk menghapus rekap.");
                            }
                            await portalRequest("/scores/unlock", {
                                method: "POST",
                                body: JSON.stringify({ schoolId: schoolId })
                            });
                            await loadAuthenticatedPortalState();
                            juriRecords = juriRecords.filter(function (r) { return r.schoolId !== schoolId; });
                            persistRekap();
                            renderAdminRekapTable();
                            renderJudgeWorkspace();
                            showToast("Baris rekap dan rekaman suara peserta dihapus.");
                            if (activeReportSchoolId === schoolId) renderReportAudioRecordings({ id: schoolId });
                        }).catch(function (error) {
                            showToast(error.message || "Data rekap atau rekaman suara gagal dihapus.", "error");
                        });
                    }
                );
            };

            window.clearAllJuriRekap = function () {
                openConfirmResetDialog(
                    "Hapus Seluruh Rekap Tersimpan?",
                    "Apakah Anda yakin ingin menghapus <strong>seluruh rekap nilai juri yang tersimpan</strong>?",
                    "Ya, Hapus Semua",
                    function () {
                        stopJuriAudioRecording(false).then(function () {
                            return clearJuriAudioClips();
                        }).then(async function () {
                            if (!portalApiReady || portalAccountRole !== "admin") {
                                throw new Error("Sesi Admin tidak aktif. Masuk kembali untuk menghapus seluruh rekap.");
                            }
                            await portalRequest("/scores/unlock", {
                                method: "POST",
                                body: JSON.stringify({})
                            });
                            await loadAuthenticatedPortalState();
                            juriRecords = [];
                            persistRekap();
                            renderAdminRekapTable();
                            renderJudgeWorkspace();
                            showToast("Seluruh rekap dan rekaman suara juri telah dibersihkan.");
                            if (activeReportSchoolId) {
                                const school = schoolsData.find(function (item) { return item.id === activeReportSchoolId; });
                                if (school) renderReportAudioRecordings(school);
                            }
                        }).catch(function (error) {
                            showToast(error.message || "Seluruh rekaman suara gagal dihapus.", "error");
                        });
                    }
                );
            };

            window.exportJuriRekapPdf = function () {
                if (juriRecords.length === 0) {
                    showToast("Belum ada data rekap untuk diunduh!", "error");
                    return;
                }
                const blob = buildAdminSummaryPdfBlob(juriRecords);
                triggerBlobDownload(blob, "REKAP_NILAI_DEWAN_JURI_LKBB_PASOPATI_CHAMPIONSHIP_III.pdf");
                showToast("File PDF Rekap Dewan Juri berhasil diunduh!", "success");
            };

            /* =========================================================
               10. ANIMASI PARTIKEL EMAS HALUS DI LATAR BELAKANG
               ========================================================= */
            function initGoldParticles() {
                const canvas = document.getElementById("goldParticleCanvas");
                if (!canvas) return;
                const ctx = canvas.getContext("2d");
                let w = 0, h = 0;
                const particles = [];

                function resize() {
                    w = canvas.width = window.innerWidth;
                    h = canvas.height = window.innerHeight;
                }
                resize();
                window.addEventListener("resize", resize);

                for (let i = 0; i < 42; i++) {
                    particles.push({
                        x: Math.random() * w,
                        y: Math.random() * h,
                        r: 0.7 + Math.random() * 1.6,
                        vx: (Math.random() - 0.5) * 0.18,
                        vy: -0.14 - Math.random() * 0.25,
                        a: 0.2 + Math.random() * 0.55
                    });
                }

                function tick() {
                    ctx.clearRect(0, 0, w, h);
                    for (let i = 0; i < particles.length; i++) {
                        const p = particles[i];
                        p.x += p.vx;
                        p.y += p.vy;
                        if (p.y < -8) { p.y = h + 8; p.x = Math.random() * w; }
                        if (p.x < -8) p.x = w + 8;
                        if (p.x > w + 8) p.x = -8;
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                        ctx.fillStyle = "rgba(252, 227, 138, " + p.a + ")";
                        ctx.fill();
                    }
                    requestAnimationFrame(tick);
                }
                tick();
            }


            /* =========================================================
               11A. JEMBATAN LARAVEL API (ditambahkan saat konversi)
               Laravel menyimpan state utama; draft dan submit nilai memakai
               endpoint terpisah yang divalidasi server.
               ========================================================= */
            const PORTAL_API_BASE = window.__PORTAL_API_BASE__ || "/api";
            let portalApiReady = false;
            let portalApiSyncTimer = null;
            let portalDraftSyncPromise = Promise.resolve();
            let portalCsrfToken = "";
            let portalCsrfPromise = null;
            let portalAccountRole = null;

            async function fetchPortalCsrfToken() {
                if (portalCsrfToken) return portalCsrfToken;
                if (!portalCsrfPromise) {
                    portalCsrfPromise = (async function () {
                        const csrfResponse = await fetch(PORTAL_API_BASE + "/auth/csrf", {
                            credentials: "same-origin",
                            headers: { Accept: "application/json" }
                        });
                        if (!csrfResponse.ok) throw new Error("Gagal menyiapkan sesi aman.");
                        portalCsrfToken = (await csrfResponse.json()).token;
                        return portalCsrfToken;
                    })().finally(function () {
                        portalCsrfPromise = null;
                    });
                }
                return portalCsrfPromise;
            }

            async function portalRequest(path, options) {
                const requestOptions = Object.assign({ credentials: "same-origin" }, options || {});
                const method = (requestOptions.method || "GET").toUpperCase();
                const headers = Object.assign({ Accept: "application/json" }, requestOptions.headers || {});
                const needsCsrf = method !== "GET" && method !== "HEAD";
                if (needsCsrf) {
                    if (!portalCsrfToken) await fetchPortalCsrfToken();
                    headers["X-CSRF-TOKEN"] = portalCsrfToken;
                }
                if (typeof requestOptions.body === "string" && !headers["Content-Type"]) {
                    headers["Content-Type"] = "application/json";
                }
                requestOptions.method = method;
                requestOptions.headers = headers;
                let response = await fetch(PORTAL_API_BASE + path, requestOptions);
                if (needsCsrf && response.status === 419) {
                    portalCsrfToken = "";
                    await fetchPortalCsrfToken();
                    headers["X-CSRF-TOKEN"] = portalCsrfToken;
                    response = await fetch(PORTAL_API_BASE + path, requestOptions);
                }
                if (!response.ok) {
                    const payload = await response.json().catch(function () { return {}; });
                    throw new Error(payload.message || "Permintaan ditolak (HTTP " + response.status + ").");
                }
                return response.status === 204 ? {} : response.json();
            }

            async function refreshPublicLiveScore() {
                const response = await fetch(PORTAL_API_BASE + "/public/live-score", {
                    credentials: "same-origin",
                    headers: { Accept: "application/json" }
                });
                if (response.status === 403) {
                    isLiveScorePublic = false;
                    safeStore.set(STORAGE_KEYS.LIVE_VISIBLE, "0");
                    updateLiveScoreGateUI();
                    updateLiveScoreToggleButton();
                    return false;
                }
                if (!response.ok) {
                    throw new Error("Live score gagal dimuat dari server (HTTP " + response.status + ").");
                }

                const state = await response.json();
                if (state.live_visible !== true || !Array.isArray(state.schools) || state.schools.length !== 50) {
                    throw new Error("Data live score dari server tidak lengkap.");
                }
                const scoresById = new Map(state.schools.map(function (school) {
                    return [school.id, school];
                }));
                const refreshedSchools = schoolsData.map(function (school) {
                    const latest = scoresById.get(school.id);
                    return latest ? Object.assign({}, school, latest) : school;
                });
                if (refreshedSchools.length !== state.schools.length ||
                    refreshedSchools.some(function (school) { return !scoresById.has(school.id); })) {
                    throw new Error("Data live score dari server tidak cocok dengan daftar sekolah.");
                }

                schoolsData = refreshedSchools;
                isLiveScorePublic = true;
                safeStore.set(STORAGE_KEYS.LIVE_VISIBLE, "1");
                updateLiveScoreGateUI();
                updateLiveScoreToggleButton();
                return true;
            }

            function portalStateSnapshot() {
                return {
                    schools: schoolsData,
                    matrix: scoreMatrix,
                    rekap: juriRecords,
                    temp: juriTempStore,
                    live_visible: isLiveScorePublic
                };
            }

            function queueApiStateSync() {
                if (!portalApiReady || portalAccountRole !== "admin") return;
                window.clearTimeout(portalApiSyncTimer);
                portalApiSyncTimer = window.setTimeout(syncStateToApi, 180);
            }

            function queueApiDraftSync(schoolId, scoreKey, itemNo, score) {
                if (!portalApiReady) return portalDraftSyncPromise;
                portalDraftSyncPromise = portalDraftSyncPromise.then(function () {
                    return portalRequest("/scores/draft", {
                        method: "POST",
                        body: JSON.stringify({
                            schoolId: schoolId,
                            scoreKey: scoreKey,
                            itemNo: itemNo,
                            score: score
                        })
                    });
                }).catch(function (error) {
                    console.error("[Portal] Gagal menyimpan draft nilai.", error);
                    showToast(error.message || "Draft nilai gagal tersimpan ke server.", "error");
                });
                return portalDraftSyncPromise;
            }

            async function syncStateToApi() {
                if (portalAccountRole !== "admin") return;
                try {
                    await portalRequest("/state", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ state: portalStateSnapshot() })
                    });
                } catch (error) {
                    console.error("[Portal] Gagal menyinkronkan state ke Laravel API.", error);
                    showToast(error.message || "Perubahan tidak tersimpan ke server.", "error");
                }
            }

            function applyApiStateToStorage(state) {
                if (!state || typeof state !== "object") return;
                if (Array.isArray(state.schools) && state.schools.length) {
                    safeStore.set(STORAGE_KEYS.SCHOOLS, JSON.stringify(state.schools));
                }
                if (state.matrix && typeof state.matrix === "object") {
                    safeStore.set(STORAGE_KEYS.MATRIX, JSON.stringify(state.matrix));
                }
                if (Array.isArray(state.rekap)) {
                    safeStore.set(STORAGE_KEYS.REKAP, JSON.stringify(state.rekap));
                }
                if (state.temp && typeof state.temp === "object") {
                    safeStore.set(STORAGE_KEYS.TEMP, JSON.stringify(state.temp));
                }
                if (typeof state.live_visible === "boolean") {
                    safeStore.set(STORAGE_KEYS.LIVE_VISIBLE, state.live_visible ? "1" : "0");
                }
            }

            function refreshVisibleViewsAfterStateLoad() {
                const active = document.querySelector(".page-view.active");
                if (!active) return;
                if (active.id === "page-livescore") window.renderLiveScoreList();
                if (active.id === "page-judge") renderJudgeWorkspace();
                if (active.id === "page-rapor" && activeReportSchoolId) renderSingleSchoolReport();
            }

            async function applyAuthenticatedState(remoteState) {
                if ((!remoteState || !Array.isArray(remoteState.schools) || remoteState.schools.length === 0) &&
                    portalAccountRole === "admin") {
                    const initialized = await portalRequest("/state", {
                        method: "POST",
                        body: JSON.stringify({
                            state: {
                                schools: DEFAULT_SCHOOLS.map(hydrateSchoolObject),
                                matrix: buildDefaultMatrix(),
                                rekap: [],
                                temp: {},
                                live_visible: true
                            }
                        })
                    });
                    remoteState = initialized.state;
                }
                if (remoteState && Array.isArray(remoteState.schools) && remoteState.schools.length) {
                    applyApiStateToStorage(remoteState);
                    loadAllState();
                    updateLiveScoreGateUI();
                    updateLiveScoreToggleButton();
                    portalApiReady = true;
                    refreshVisibleViewsAfterStateLoad();
                    return true;
                }
                portalApiReady = false;
                showToast("Data portal belum diinisialisasi. Hubungi administrator.", "error");
                return false;
            }

            async function loadAuthenticatedPortalState() {
                const payload = await portalRequest("/state");
                return await applyAuthenticatedState(payload && payload.state);
            }

            async function bootstrapFromApi() {
                try {
                    const current = await portalRequest("/auth/me");
                    portalAccountRole = current.account.role;
                    if (current.account.role === "school") {
                        const report = await portalRequest("/school/report");
                        activeReportSignatures = report.signatures || {};
                        const schoolReport = hydrateSchoolObject(report.school);
                        const schoolReportIndex = schoolsData.findIndex(function (s) { return s.id === schoolReport.id; });
                        if (schoolReportIndex >= 0) schoolsData[schoolReportIndex] = Object.assign({}, schoolsData[schoolReportIndex], schoolReport);
                        else schoolsData.push(schoolReport);
                        activeReportSchoolId = report.school.id;
                        showOnlyPage("page-rapor");
                        renderSingleSchoolReport();
                        portalApiReady = false;
                        return;
                    }
                    const stateLoaded = await loadAuthenticatedPortalState();
                    if (!stateLoaded) return;

                    if (current.account.role === "admin") {
                        isAdminUnlocked = true;
                        unlockedPbbJudges.juri1 = true;
                        unlockedPbbJudges.juri2 = true;
                        activePbbJudgeId = "juri1";
                    } else if (current.account.role === "judge_varfor") {
                        isAdminUnlocked = false;
                        juriActiveTab = "varfor";
                    } else if (current.account.role === "judge_kostum_makeup") {
                        isAdminUnlocked = false;
                        juriActiveTab = "kostum";
                    } else if (current.account.role === "judge1") {
                        isAdminUnlocked = false;
                        unlockedPbbJudges.juri1 = true;
                        unlockedPbbJudges.juri2 = false;
                        activePbbJudgeId = "juri1";
                    } else if (current.account.role === "judge2") {
                        isAdminUnlocked = false;
                        unlockedPbbJudges.juri1 = true;
                        unlockedPbbJudges.juri2 = true;
                        activePbbJudgeId = "juri2";
                    }
                    window.openJudgeWorkspace();
                } catch (error) {
                    portalApiReady = false;
                    if (error.message === "Autentikasi diperlukan.") {
                        clearPortalSessionHint();
                    } else {
                        console.error("[Portal] Gagal memuat data terautentikasi.", error);
                    }
                }
                refreshVisibleViewsAfterStateLoad();
            }

            /* =========================================================
               11. BOOTSTRAP AWAL APLIKASI
               ========================================================= */
            loadAllState();
            updateLiveScoreGateUI();
            updateLiveScoreToggleButton();
            showOnlyPage("page-portal");
            initGoldParticles();
            fetchPortalCsrfToken().catch(function () {});
            if (safeStore.get(PORTAL_SESSION_HINT_KEY) === "1") {
                bootstrapFromApi();
            } else {
                portalApiReady = false;
            }
        })();
