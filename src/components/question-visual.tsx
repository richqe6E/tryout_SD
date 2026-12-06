import type { ReactNode } from "react";

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-2xl border-2 border-play-line bg-play-polar/60 p-4">
      <div className="flex justify-center">{children}</div>
      <figcaption className="mt-2 text-center text-xs font-extrabold tracking-wide text-play-ink-muted uppercase">
        {title}
      </figcaption>
    </figure>
  );
}

/**
 * Ilustrasi SVG jernih dan ringan untuk seluruh soal bergambar pada 6 modul SD Kelas 5 Semester 1.
 */
export function QuestionVisual({ visualKey }: { visualKey: string | null | undefined }) {
  if (!visualKey) return null;

  switch (visualKey) {
    case "en-price-tag":
      return (
        <Frame title="Label Harga Tas Sekolah">
          <svg viewBox="0 0 320 130" className="h-32 w-full max-w-xs" role="img" aria-label="Tas sekolah dengan label harga Rp45.000">
            <rect x="20" y="25" width="90" height="85" rx="18" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="3" />
            <path d="M45 25 C45 6, 85 6, 85 25" fill="none" stroke="#1E3A8A" strokeWidth="5" />
            <rect x="38" y="58" width="54" height="32" rx="8" fill="#93C5FD" stroke="#1E3A8A" strokeWidth="2.5" />
            <line x1="110" y1="60" x2="145" y2="60" stroke="#92400E" strokeWidth="3" strokeDasharray="4 3" />
            <polygon points="145,42 165,28 302,28 302,94 165,94 145,80" fill="#FEF08A" stroke="#CA8A04" strokeWidth="3" />
            <circle cx="164" cy="61" r="6" fill="#FFFFFF" stroke="#CA8A04" strokeWidth="2.5" />
            <text x="234" y="54" textAnchor="middle" fontSize="13" fontWeight="800" fill="#854D0E">PRICE TAG</text>
            <text x="234" y="79" textAnchor="middle" fontSize="22" fontWeight="900" fill="#1F2937">Rp45.000</text>
          </svg>
        </Frame>
      );

    case "en-illness-toothache":
      return (
        <Frame title="Ilustrasi Keluhan Sakit (Sakit Gigi)">
          <svg viewBox="0 0 260 140" className="h-36 w-full max-w-xs" role="img" aria-label="Anak laki-laki memegang pipi karena sakit gigi">
            <circle cx="130" cy="70" r="46" fill="#FDE68A" stroke="#92400E" strokeWidth="3" />
            <path d="M88 55 Q130 16 172 55" fill="#1F2937" />
            <circle cx="114" cy="64" r="4" fill="#1F2937" />
            <circle cx="146" cy="64" r="4" fill="#1F2937" />
            <path d="M116 92 Q130 82 144 92" fill="none" stroke="#991B1B" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="162" cy="84" r="16" fill="#FCA5A5" opacity="0.85" />
            <path d="M180 68 L194 60 M184 82 L202 82 M180 96 L194 104" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="166" cy="100" rx="14" ry="18" fill="#FCD34D" stroke="#92400E" strokeWidth="2.5" />
            <text x="206" y="86" fontSize="13" fontWeight="900" fill="#DC2626">OUCH!</text>
          </svg>
        </Frame>
      );

    case "en-illness-headache":
      return (
        <Frame title="Ilustrasi Keluhan Sakit (Sakit Kepala)">
          <svg viewBox="0 0 260 140" className="h-36 w-full max-w-xs" role="img" aria-label="Anak laki-laki memegangi dahinya yang pusing">
            <circle cx="130" cy="76" r="44" fill="#FDE68A" stroke="#92400E" strokeWidth="3" />
            <path d="M90 60 Q130 22 170 60" fill="#1F2937" />
            <path d="M108 66 L120 70 M152 66 L140 70" stroke="#1F2937" strokeWidth="3" strokeLinecap="round" />
            <circle cx="114" cy="76" r="3.5" fill="#1F2937" />
            <circle cx="146" cy="76" r="3.5" fill="#1F2937" />
            <path d="M118 98 Q130 90 142 98" fill="none" stroke="#991B1B" strokeWidth="3" strokeLinecap="round" />
            <path d="M72 44 L86 52 M188 44 L174 52 M130 10 L130 24 M102 18 L110 30 M158 18 L150 30" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
            <rect x="96" y="48" width="68" height="12" rx="6" fill="#EF4444" opacity="0.28" />
          </svg>
        </Frame>
      );

    case "en-clothes-uniform":
      return (
        <Frame title="Edo Mengenakan Seragam SD (Kemeja Putih, Dasi Merah, Celana Pendek Merah)">
          <svg viewBox="0 0 240 170" className="h-44 w-full max-w-xs" role="img" aria-label="Anak memakai kemeja putih, dasi merah, dan celana pendek merah">
            <circle cx="120" cy="30" r="18" fill="#FDE68A" stroke="#78350F" strokeWidth="2.5" />
            <path d="M104 24 Q120 6 136 24" fill="#1F2937" />
            <path d="M84 52 L156 52 L168 88 L148 94 L144 74 L144 106 L96 106 L96 74 L92 94 L72 88 Z" fill="#FFFFFF" stroke="#334155" strokeWidth="2.5" />
            <polygon points="116,54 124,54 126,90 120,98 114,90" fill="#DC2626" />
            <path d="M96 106 L144 106 L148 144 L124 144 L120 126 L116 144 L92 144 Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />
            <text x="192" y="76" fontSize="11" fontWeight="800" fill="#334155">White shirt</text>
            <text x="192" y="96" fontSize="11" fontWeight="800" fill="#DC2626">Red tie</text>
            <text x="192" y="132" fontSize="11" fontWeight="800" fill="#B91C1C">Red shorts</text>
          </svg>
        </Frame>
      );

    case "en-clothes-rainy":
      return (
        <Frame title="Anak Memakai Jas Hujan Biru dan Sepatu Bot Kuning">
          <svg viewBox="0 0 260 170" className="h-44 w-full max-w-xs" role="img" aria-label="Anak perempuan memakai jas hujan biru dan sepatu bot kuning">
            <path d="M40 24 L34 38 M76 18 L70 32 M200 22 L194 36 M226 36 L220 50" stroke="#60A5FA" strokeWidth="3" strokeLinecap="round" />
            <circle cx="130" cy="36" r="17" fill="#FDE68A" stroke="#78350F" strokeWidth="2.5" />
            <path d="M108 38 C108 10, 152 10, 152 38" fill="none" stroke="#2563EB" strokeWidth="6" />
            <path d="M102 54 L158 54 L172 124 L88 124 Z" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.5" />
            <rect x="104" y="124" width="18" height="28" rx="4" fill="#FACC15" stroke="#A16207" strokeWidth="2.5" />
            <rect x="138" y="124" width="18" height="28" rx="4" fill="#FACC15" stroke="#A16207" strokeWidth="2.5" />
            <text x="206" y="88" fontSize="11" fontWeight="800" fill="#1D4ED8">Blue raincoat</text>
            <text x="206" y="142" fontSize="11" fontWeight="800" fill="#A16207">Yellow boots</text>
          </svg>
        </Frame>
      );

    case "id-tabel-teman":
      return (
        <Frame title="Tabel Data Teman — Rafa">
          <table className="w-full max-w-md border-collapse overflow-hidden rounded-xl border-2 border-play-line bg-white text-left text-sm font-bold">
            <thead className="bg-play-blue-soft text-play-blue-ink">
              <tr>
                <th className="border-b-2 border-play-line px-4 py-2">Aspek</th>
                <th className="border-b-2 border-play-line px-4 py-2">Keterangan</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border-b border-play-line px-4 py-2">Nama</td><td className="border-b border-play-line px-4 py-2">Rafa</td></tr>
              <tr><td className="border-b border-play-line px-4 py-2">Ciri Fisik</td><td className="border-b border-play-line px-4 py-2">Bertubuh tinggi, rambut lurus</td></tr>
              <tr><td className="border-b border-play-line px-4 py-2">Kata Sifat / Watak</td><td className="border-b border-play-line px-4 py-2">Ramah, cerdas</td></tr>
              <tr><td className="px-4 py-2">Hobi</td><td className="px-4 py-2">Bermain sepak bola</td></tr>
            </tbody>
          </table>
        </Frame>
      );

    case "id-prosedur-cuci-tangan":
      return (
        <Frame title="Urutan 4 Gambar Cara Mencuci Tangan">
          <svg viewBox="0 0 480 120" className="h-32 w-full max-w-lg" role="img" aria-label="Empat urutan gambar mencuci tangan: basahi, beri sabun dan gosok, bilas, keringkan">
            {[
              { x: 10, n: "1", label: "Basahi tangan\ndengan air", bg: "#DBEAFE", fg: "#1D4ED8" },
              { x: 130, n: "2", label: "Beri sabun &\ngosok jari", bg: "#FEF3C7", fg: "#B45309" },
              { x: 250, n: "3", label: "Bilas sampai\nbersih", bg: "#DCFCE7", fg: "#15803D" },
              { x: 370, n: "4", label: "Keringkan\ndengan handuk", bg: "#FCE7F3", fg: "#BE185D" },
            ].map((step) => (
              <g key={step.n}>
                <rect x={step.x} y="14" width="102" height="92" rx="14" fill={step.bg} stroke={step.fg} strokeWidth="2.5" />
                <circle cx={step.x + 22} cy="34" r="12" fill={step.fg} />
                <text x={step.x + 22} y="39" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFF">{step.n}</text>
                {step.label.split("\n").map((line, i) => (
                  <text key={line} x={step.x + 51} y={68 + i * 17} textAnchor="middle" fontSize="12" fontWeight="800" fill="#1F2937">
                    {line}
                  </text>
                ))}
              </g>
            ))}
          </svg>
        </Frame>
      );

    case "id-grafik-penjualan":
      return (
        <Frame title="Grafik Penjualan Keranjang Bambu Pak Jaya (Unit)">
          <svg viewBox="0 0 360 175" className="h-44 w-full max-w-sm" role="img" aria-label="Grafik batang penjualan Januari 20, Februari 35, Maret 50, April 45">
            <line x1="48" y1="20" x2="48" y2="140" stroke="#475569" strokeWidth="2.5" />
            <line x1="48" y1="140" x2="340" y2="140" stroke="#475569" strokeWidth="2.5" />
            {[
              { label: "Jan", val: 20, x: 75, color: "#60A5FA" },
              { label: "Feb", val: 35, x: 145, color: "#34D399" },
              { label: "Mar", val: 50, x: 215, color: "#F59E0B" },
              { label: "Apr", val: 45, x: 285, color: "#A78BFA" },
            ].map((bar) => {
              const h = bar.val * 2;
              const y = 140 - h;
              return (
                <g key={bar.label}>
                  <rect x={bar.x} y={y} width="40" height={h} rx="6" fill={bar.color} />
                  <text x={bar.x + 20} y={y - 6} textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E293B">{bar.val}</text>
                  <text x={bar.x + 20} y="160" textAnchor="middle" fontSize="13" fontWeight="800" fill="#334155">{bar.label}</text>
                </g>
              );
            })}
          </svg>
        </Frame>
      );

    case "ipas-jaring-makanan":
      return (
        <Frame title="Gambar 1: Jaring-Jaring Makanan di Sawah">
          <svg viewBox="0 0 420 180" className="h-44 w-full max-w-md" role="img" aria-label="Jaring-jaring makanan: Padi dimakan Belalang dan Tikus; Belalang dimakan Katak; Tikus dan Katak dimakan Ular; Ular dan Tikus dimakan Elang">
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#475569" />
              </marker>
            </defs>
            <line x1="86" y1="80" x2="148" y2="48" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />
            <line x1="86" y1="100" x2="148" y2="132" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />
            <line x1="226" y1="45" x2="274" y2="45" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />
            <line x1="226" y1="135" x2="274" y2="135" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />
            <line x1="305" y1="68" x2="305" y2="112" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />
            <line x1="340" y1="125" x2="365" y2="98" stroke="#475569" strokeWidth="2.5" markerEnd="url(#arrow)" />
            <line x1="226" y1="125" x2="358" y2="90" stroke="#475569" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#arrow)" />
            {[
              { x: 14, y: 72, w: 72, label: "Padi", bg: "#DCFCE7", stroke: "#15803D" },
              { x: 150, y: 26, w: 76, label: "Belalang", bg: "#FEF9C3", stroke: "#A16207" },
              { x: 150, y: 116, w: 76, label: "Tikus", bg: "#FEF9C3", stroke: "#A16207" },
              { x: 276, y: 26, w: 66, label: "Katak", bg: "#DBEAFE", stroke: "#1D4ED8" },
              { x: 276, y: 116, w: 66, label: "Ular", bg: "#FFEDD5", stroke: "#C2410C" },
              { x: 356, y: 70, w: 58, label: "Elang", bg: "#FEE2E2", stroke: "#B91C1C" },
            ].map((node) => (
              <g key={node.label}>
                <rect x={node.x} y={node.y} width={node.w} height="38" rx="10" fill={node.bg} stroke={node.stroke} strokeWidth="2.5" />
                <text x={node.x + node.w / 2} y={node.y + 24} textAnchor="middle" fontSize="13" fontWeight="900" fill="#1F2937">{node.label}</text>
              </g>
            ))}
          </svg>
        </Frame>
      );

    case "ipas-magnet":
      return (
        <Frame title="Gambar 2: Susunan Kutub Magnet Batang (U = Utara, S = Selatan)">
          <svg viewBox="0 0 420 150" className="h-40 w-full max-w-md" role="img" aria-label="Empat pasangan magnet A, B, C, D">
            {[
              { label: "A", x: 15, y: 20, p1: ["U", "S"], p2: ["U", "S"] },
              { label: "B", x: 220, y: 20, p1: ["U", "S"], p2: ["S", "U"] },
              { label: "C", x: 15, y: 86, p1: ["S", "U"], p2: ["S", "U"] },
              { label: "D", x: 220, y: 86, p1: ["S", "U"], p2: ["U", "S"] },
            ].map((item) => (
              <g key={item.label}>
                <text x={item.x} y={item.y + 26} fontSize="16" fontWeight="900" fill="#1E293B">{item.label}.</text>
                {[
                  { ox: 26, pair: item.p1 },
                  { ox: 110, pair: item.p2 },
                ].map((bar, idx) => (
                  <g key={idx}>
                    <rect x={item.x + bar.ox} y={item.y + 6} width="36" height="30" fill={bar.pair[0] === "U" ? "#EF4444" : "#3B82F6"} stroke="#1E293B" strokeWidth="2" />
                    <text x={item.x + bar.ox + 18} y={item.y + 26} textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFF">{bar.pair[0]}</text>
                    <rect x={item.x + bar.ox + 36} y={item.y + 6} width="36" height="30" fill={bar.pair[1] === "U" ? "#EF4444" : "#3B82F6"} stroke="#1E293B" strokeWidth="2" />
                    <text x={item.x + bar.ox + 54} y={item.y + 26} textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFF">{bar.pair[1]}</text>
                  </g>
                ))}
              </g>
            ))}
          </svg>
        </Frame>
      );

    case "ipas-siklus-air":
      return (
        <Frame title="Gambar 3: Tahapan Siklus Air (1, 2, 3, 4)">
          <svg viewBox="0 0 420 180" className="h-44 w-full max-w-md" role="img" aria-label="Diagram siklus air dengan nomor 1 penguapan, 2 pembentukan awan, 3 hujan, 4 penyerapan tanah">
            <rect x="0" y="0" width="420" height="180" rx="14" fill="#EFF6FF" />
            <circle cx="56" cy="40" r="22" fill="#FACC15" />
            <path d="M160 54 C150 34, 182 22, 200 34 C216 20, 250 32, 244 54 Z" fill="#CBD5E1" stroke="#64748B" strokeWidth="2" />
            <path d="M0 140 L260 140 L260 180 L0 180 Z" fill="#3B82F6" />
            <path d="M235 140 L315 86 L420 120 L420 180 L235 180 Z" fill="#86EFAC" stroke="#15803D" strokeWidth="2" />
            <path d="M110 132 L110 74" stroke="#0284C7" strokeWidth="3" strokeDasharray="5 4" />
            <path d="M280 64 L274 92 M302 64 L296 92 M324 64 L318 92" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
            {[
              { n: "1", x: 110, y: 108, label: "Uap naik" },
              { n: "2", x: 204, y: 44, label: "Awan" },
              { n: "3", x: 300, y: 78, label: "Hujan" },
              { n: "4", x: 356, y: 146, label: "Meresap" },
            ].map((p) => (
              <g key={p.n}>
                <circle cx={p.x} cy={p.y} r="13" fill="#DC2626" />
                <text x={p.x} y={p.y + 5} textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFF">{p.n}</text>
              </g>
            ))}
          </svg>
        </Frame>
      );

    case "mtk-pecahan-model":
      return (
        <Frame title="Model Gambar Penjumlahan Pecahan (1/3 + 1/6)">
          <svg viewBox="0 0 400 100" className="h-28 w-full max-w-md" role="img" aria-label="Model batang pecahan 1/3 ditambah 1/6">
            <rect x="20" y="24" width="150" height="44" fill="#FFF" stroke="#1E293B" strokeWidth="2.5" />
            <rect x="20" y="24" width="50" height="44" fill="#3B82F6" />
            <line x1="70" y1="24" x2="70" y2="68" stroke="#1E293B" strokeWidth="2" />
            <line x1="120" y1="24" x2="120" y2="68" stroke="#1E293B" strokeWidth="2" />
            <text x="95" y="88" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1D4ED8">1/3</text>
            <text x="195" y="54" textAnchor="middle" fontSize="26" fontWeight="900" fill="#1E293B">+</text>
            <rect x="220" y="24" width="150" height="44" fill="#FFF" stroke="#1E293B" strokeWidth="2.5" />
            <rect x="220" y="24" width="25" height="44" fill="#10B981" />
            {[1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1={220 + i * 25} y1="24" x2={220 + i * 25} y2="68" stroke="#1E293B" strokeWidth="2" />
            ))}
            <text x="295" y="88" textAnchor="middle" fontSize="14" fontWeight="900" fill="#047857">1/6</text>
          </svg>
        </Frame>
      );

    case "mtk-segitiga":
      return (
        <Frame title="Segitiga (Alas = 14 cm, Tinggi = 10 cm)">
          <svg viewBox="0 0 280 150" className="h-36 w-full max-w-xs" role="img" aria-label="Segitiga dengan alas 14 cm dan tinggi 10 cm">
            <polygon points="40,122 240,122 140,24" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="3" />
            <line x1="140" y1="24" x2="140" y2="122" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="5 4" />
            <rect x="140" y="110" width="12" height="12" fill="none" stroke="#DC2626" strokeWidth="2" />
            <text x="140" y="142" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1E293B">alas = 14 cm</text>
            <text x="184" y="80" textAnchor="middle" fontSize="14" fontWeight="900" fill="#DC2626">t = 10 cm</text>
          </svg>
        </Frame>
      );

    case "mtk-trapesium":
      return (
        <Frame title="Trapesium (a = 10 cm, b = 16 cm, t = 8 cm)">
          <svg viewBox="0 0 300 155" className="h-36 w-full max-w-xs" role="img" aria-label="Trapesium sisi atas 10 cm, sisi bawah 16 cm, tinggi 8 cm">
            <polygon points="85,32 215,32 255,122 45,122" fill="#FEF3C7" stroke="#B45309" strokeWidth="3" />
            <line x1="85" y1="32" x2="85" y2="122" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="5 4" />
            <text x="150" y="24" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1E293B">10 cm</text>
            <text x="150" y="144" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1E293B">16 cm</text>
            <text x="116" y="84" textAnchor="middle" fontSize="14" fontWeight="900" fill="#DC2626">t = 8 cm</text>
          </svg>
        </Frame>
      );

    case "mtk-jajargenjang":
      return (
        <Frame title="Jajargenjang (Alas = 15 cm, Sisi Miring = 9 cm)">
          <svg viewBox="0 0 300 140" className="h-36 w-full max-w-xs" role="img" aria-label="Jajargenjang dengan alas 15 cm dan sisi miring 9 cm">
            <polygon points="75,28 245,28 210,108 40,108" fill="#DCFCE7" stroke="#15803D" strokeWidth="3" />
            <text x="130" y="128" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1E293B">15 cm</text>
            <text x="250" y="76" textAnchor="middle" fontSize="14" fontWeight="900" fill="#15803D">9 cm</text>
          </svg>
        </Frame>
      );

    case "mtk-keliling-gabungan":
      return (
        <Frame title="Denah Kebun Bangun Gabungan Bentuk L">
          <svg viewBox="0 0 320 175" className="h-44 w-full max-w-xs" role="img" aria-label="Bangun L dengan sisi bawah 12 m, kiri 8 m, atas kiri 5 m, kanan bawah 3 m">
            <polygon points="55,24 140,24 140,100 260,100 260,148 55,148" fill="#E0E7FF" stroke="#4338CA" strokeWidth="3" />
            <text x="158" y="168" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E293B">12 m</text>
            <text x="32" y="90" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E293B">8 m</text>
            <text x="98" y="18" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E293B">5 m</text>
            <text x="282" y="128" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E293B">3 m</text>
            <text x="154" y="66" fontSize="13" fontWeight="900" fill="#DC2626">? m</text>
            <text x="196" y="92" fontSize="13" fontWeight="900" fill="#DC2626">? m</text>
          </svg>
        </Frame>
      );

    case "mtk-luas-gabungan":
      return (
        <Frame title="Taman Gabungan Persegi Panjang (10m × 6m) & Segitiga (t = 4m)">
          <svg viewBox="0 0 300 175" className="h-44 w-full max-w-xs" role="img" aria-label="Persegi panjang 10 m kali 6 m dengan segitiga tinggi 4 m di atasnya">
            <polygon points="60,72 240,72 150,20" fill="#BBF7D0" stroke="#15803D" strokeWidth="3" />
            <rect x="60" y="72" width="180" height="80" fill="#DCFCE7" stroke="#15803D" strokeWidth="3" />
            <line x1="150" y1="20" x2="150" y2="72" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="4 3" />
            <text x="180" y="52" fontSize="13" fontWeight="900" fill="#DC2626">t = 4 m</text>
            <text x="150" y="170" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E293B">10 m</text>
            <text x="262" y="116" textAnchor="middle" fontSize="13" fontWeight="900" fill="#1E293B">6 m</text>
          </svg>
        </Frame>
      );

    case "sr-warna-sekunder":
      return (
        <Frame title="Pencampuran Dua Warna Primer">
          <svg viewBox="0 0 340 100" className="h-28 w-full max-w-sm" role="img" aria-label="Lingkaran biru ditambah kuning sama dengan tanda tanya">
            <circle cx="58" cy="50" r="30" fill="#2563EB" />
            <text x="58" y="55" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFF">BIRU</text>
            <text x="115" y="58" textAnchor="middle" fontSize="26" fontWeight="900" fill="#1E293B">+</text>
            <circle cx="172" cy="50" r="30" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
            <text x="172" y="55" textAnchor="middle" fontSize="12" fontWeight="900" fill="#713F12">KUNING</text>
            <text x="229" y="58" textAnchor="middle" fontSize="26" fontWeight="900" fill="#1E293B">=</text>
            <circle cx="284" cy="50" r="30" fill="#E2E8F0" stroke="#475569" strokeWidth="2.5" strokeDasharray="4 4" />
            <text x="284" y="58" textAnchor="middle" fontSize="24" fontWeight="900" fill="#334155">?</text>
          </svg>
        </Frame>
      );

    case "sr-pagar":
      return (
        <Frame title="Gambar Objek di Sekitar: Pagar Kayu">
          <svg viewBox="0 0 360 120" className="h-32 w-full max-w-sm" role="img" aria-label="Pagar kayu berjajar rapi membentuk garis vertikal dan horizontal">
            <rect x="20" y="38" width="320" height="12" fill="#B45309" />
            <rect x="20" y="84" width="320" height="12" fill="#B45309" />
            {[35, 78, 121, 164, 207, 250, 293].map((x) => (
              <polygon key={x} points={`${x},26 ${x + 14},14 ${x + 28},26 ${x + 28},108 ${x},108`} fill="#D97706" stroke="#78350F" strokeWidth="2" />
            ))}
          </svg>
        </Frame>
      );

    case "sr-ritme-pengulangan":
      return (
        <Frame title="Pola Ritme Bentuk Berulang Seragam">
          <svg viewBox="0 0 360 90" className="h-24 w-full max-w-sm" role="img" aria-label="Lima lingkaran biru berukuran sama berjajar rapi">
            {[45, 112, 179, 246, 313].map((cx) => (
              <circle key={cx} cx={cx} cy="45" r="22" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="2.5" />
            ))}
          </svg>
        </Frame>
      );

    case "sr-ritme-transisi":
      return (
        <Frame title="Pola Ritme Ukuran Berubah Bertahap">
          <svg viewBox="0 0 380 100" className="h-28 w-full max-w-sm" role="img" aria-label="Lima lingkaran berubah ukuran bertahap dari kecil ke besar">
            {[
              { cx: 36, r: 10 },
              { cx: 88, r: 16 },
              { cx: 152, r: 22 },
              { cx: 230, r: 28 },
              { cx: 322, r: 36 },
            ].map((c) => (
              <circle key={c.cx} cx={c.cx} cy="52" r={c.r} fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
            ))}
          </svg>
        </Frame>
      );

    case "sr-bangunan":
      return (
        <Frame title="Fasad Bangunan dengan Deretan Jendela dan Pilar">
          <svg viewBox="0 0 380 140" className="h-36 w-full max-w-sm" role="img" aria-label="Bangunan sekolah dengan pilar vertikal dan jendela persegi panjang berulang">
            <polygon points="20,42 190,10 360,42" fill="#DC2626" stroke="#991B1B" strokeWidth="2.5" />
            <rect x="34" y="42" width="312" height="86" fill="#FEF9C3" stroke="#92400E" strokeWidth="2.5" />
            {[48, 118, 188, 258, 324].map((x) => (
              <rect key={x} x={x} y="42" width="12" height="86" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
            ))}
            {[68, 138, 208, 278].map((x) => (
              <rect key={x} x={x} y="58" width="42" height="44" rx="4" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="2" />
            ))}
          </svg>
        </Frame>
      );

    case "sr-pemandangan":
      return (
        <Frame title="Gambar Pemandangan Alam">
          <svg viewBox="0 0 380 160" className="h-40 w-full max-w-sm" role="img" aria-label="Pemandangan gunung segitiga, matahari kuning, awan lengkung, rumput hijau, dan jalan">
            <rect x="0" y="0" width="380" height="106" fill="#BAE6FD" />
            <circle cx="315" cy="36" r="20" fill="#FACC15" />
            <path d="M52 38 C46 24, 70 16, 82 26 C94 18, 114 26, 110 38 Z" fill="#FFFFFF" />
            <polygon points="30,106 130,30 230,106" fill="#22C55E" stroke="#15803D" strokeWidth="2" />
            <polygon points="150,106 250,42 350,106" fill="#16A34A" stroke="#14532D" strokeWidth="2" />
            <rect x="0" y="106" width="380" height="54" fill="#86EFAC" />
            <polygon points="168,106 212,106 250,160 130,160" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
          </svg>
        </Frame>
      );

    default:
      return null;
  }
}
