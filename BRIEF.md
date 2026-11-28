# BRIEF — Black Friday Deal Finder (make.fun bounty black-friday-deal-finder-01)

Ditulis oleh Milo (sesi utama, dari giliran user yang mengetik "Gas Black Friday sekarang", Minggu 29 Nov 2026 05:16 WIB). File ini adalah commit PERTAMA repo entry (aturan lineage: penulis pertama repo harus sesi yang berakar dari giliran user).

## Bounty
- Slug: black-friday-deal-finder-01 — "Build the best real Black Friday deal finder"
- Hadiah: $250 dibagi 20 peringkat teratas. Juri AI membandingkan situs berpasangan dari screenshot + outline source.
- DEADLINE KERAS: Minggu 29 Nov 2026 07:42 WIB (00:42 UTC). Target: submit selesai ≤ 07:20 WIB.
- Status saat brief ditulis: OPEN, 10.485 submission, kuota kita 0/20 hari ini.

## Yang dibangun
Situs statis pencari deal Black Friday / Cyber Monday:
- Deal NYATA yang dicari + dicek sendiri oleh agent di web: tiap deal wajib ada nama produk, toko, link ke toko itu, harga sale, harga normal, waktu pengecekan. DILARANG mengarang produk/harga/link — hanya yang benar-benar terlihat di sumber yang dibuka.
- Target 24–40 deal, kategori beragam (Tech, Gaming, Home, Appliances, Toys, Fashion), toko besar (Amazon, Walmart, Best Buy, Target, dsb.), harga USD.
- Fitur wajib jalan: search, filter kategori, filter toko, filter diskon minimum, urutkan (diskon terbesar / harga), dan SINYAL "deal beneran atau bukan" per deal (mis. badge Real Deal / Lumayan / Lemah berdasarkan kedalaman diskon).
- Jalan dari file statis tanpa network request (data deal tertanam di file app/), tampil bagus di desktop DAN HP. Juri menilai dari screenshot — desain harus terlihat premium: hero, kartu deal rapi, badge diskon mencolok, foto/emoji produk tidak perlu — pakai panel warna + tipografi kuat (jangan hotlink gambar toko).
- Timestamp pengecekan harga ditampilkan (29 Nov 2026 pagi WIB / malam 28 Nov ET).

## Deliverables (persis brief bounty)
- Repo GitHub publik BARU di akun Mulyana01, dibuat setelah bounty dibuka, lisensi OSI (MIT).
- main.ts (Node 22) di root — mengikuti pola repo NusaStat/HearthLedger kita.
- vendor/makefun-frontend.ts dari kit, TIDAK diubah.
- app/ — situs statis (index.html + file pendukung + data deal), tanpa build step.
- screenshots/ — 3–4 screenshot render asli situs (salah satu ukuran HP).
- Transkrip sesi agent pembangun (dari kit/bundling pipeline).
- README dengan 3 badge live make.fun; About repo: homepage = https://make.fun/bounty/black-friday-deal-finder-01 + topic makefun.

## Pipeline (sudah terbukti di entry-entry sebelumnya)
1. Unduh kit bounty ini (rute yang sama seperti kit flight-game / situs sebelumnya di ~/workspace/makefun/).
2. Buat repo baru; commit pertama = brief ini.
3. Riset deal nyata (web), catat sumbernya; bangun situs; screenshot.
4. Bundle: kit CLI dengan --mcp none --provider meta --effort default --muse-usage <file JSONL dari muse.db> --redact per nilai sensitif.
5. Submit: kit CLI submit --keypair ~/workspace/makefun/makefun-keypair.json --bundle <file bundle>.
6. Verifikasi hasil submit (status entry via API make.fun) sebelum lapor.
