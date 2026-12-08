// Central copy for the site. Every string is written for its own language,
// not translated word-for-word, so both versions read naturally.

export const content = {
  id: {
    nav: {
      home: "Beranda",
      features: "Fitur",
      guide: "Panduan",
      about: "Tentang",
      download: "Unduh Aplikasi",
      menu: "Buka menu",
      close: "Tutup menu",
    },
    common: {
      download: "Unduh Aplikasi",
      downloadShort: "Unduh",
      viewFeatures: "Lihat Fitur",
      readGuide: "Baca Panduan",
      seeAllFeatures: "Lihat semua fitur",
      openGuide: "Buka semua panduan",
      learnMore: "Pelajari lebih lanjut",
      backHome: "Kembali ke beranda",
      appNote: "Android · Gratis · Real-time",
      minutes: "menit baca",
    },
    home: {
      meta: {
        title: "TimKerja — Kerja bareng, hasil maksimal",
        description:
          "TimKerja menggantikan grup chat yang berantakan. Atur board, bagi tugas, pantau progres, dan validasi hasil kerja dalam satu aplikasi.",
      },
      hero: {
        badge: "Aplikasi manajemen tugas & kolaborasi tim",
        titleA: "Kerja bareng,",
        titleB: "hasil maksimal.",
        subtitle:
          "Semua dalam satu tempat. TimKerja menyusun board, tugas, diskusi, dan validasi hasil kerja supaya tidak ada lagi pekerjaan yang tenggelam di grup chat.",
        note: "Unduh langsung sebagai APK. Tanpa akun Play Store.",
        floatTasks: {
          title: "Tugas hari ini",
          badge: "3 aktif",
          items: [
            { title: "Rancang halaman onboarding", meta: "Hari ini · 16.00", tone: "high" },
            { title: "Review desain board", meta: "Besok · 10.00", tone: "medium" },
            { title: "Kirim laporan mingguan", meta: "Selesai", tone: "done" },
          ],
        },
        floatStat: {
          value: "4,8",
          label: "Penilaian pengguna beta",
          reviews: "dari 24 ulasan",
          members: "+12 anggota aktif",
        },
      },
      trust: {
        eyebrow: "Cocok untuk tim yang bergerak cepat",
        items: ["Startup", "Agensi kreatif", "Tim produk", "Komunitas", "Kampus", "Organisasi"],
      },
      about: {
        eyebrow: "Kenapa TimKerja",
        title: "Tinggalkan grup chat. Mulai kerja yang terstruktur.",
        body1:
          "Di grup chat, tugas tenggelam oleh obrolan dan file hilang di antara pesan. TimKerja menyusun pekerjaan dalam empat tingkat yang jelas — board, list, task, dan sub-task — supaya setiap orang tahu apa yang harus dikerjakan dan kapan.",
        body2:
          "Semua perubahan tersinkron real-time. Tidak perlu bertanya \"sudah sampai mana?\" karena progresnya terlihat oleh seluruh tim.",
        cards: [
          {
            title: "Terkontrol",
            desc: "Tenggat yang terlewat otomatis terkunci. Hasil kerja harus disetujui manager sebelum dianggap selesai.",
          },
          {
            title: "Transparan",
            desc: "Progres sub-task, aktivitas terbaru, dan status tugas terlihat real-time oleh seluruh tim.",
          },
        ],
        chip: "Board · List · Task · Sub-task",
      },
      structure: {
        eyebrow: "Struktur yang jelas",
        title: "Dari proyek besar sampai checklist kecil",
        desc: "Satu alur dari proyek sampai langkah paling kecil, tanpa kehilangan konteks.",
        levels: ["Board", "List", "Task", "Sub-task"],
        cards: [
          {
            title: "Empat tingkat kerja",
            desc: "Board menampung list, list menampung task, dan task dipecah menjadi sub-task yang bisa dicentang.",
          },
          {
            title: "Tiga tingkat privasi",
            desc: "Private, Workspace, atau Public. Kamu yang menentukan siapa boleh masuk.",
          },
          {
            title: "Validasi hasil kerja",
            desc: "Anggota mengajukan penyelesaian, manager menyetujui atau meminta revisi.",
          },
          {
            title: "Kunci otomatis",
            desc: "Tenggat lewat? Task terkunci untuk anggota sampai manager memperpanjangnya.",
          },
        ],
      },
      features: {
        eyebrow: "Fitur utama",
        title: "Semua yang dibutuhkan tim, tanpa pindah aplikasi",
        desc: "Dari menyusun pekerjaan sampai mengambil keputusan, semuanya ada di ruang kerja yang sama.",
        items: [
          {
            title: "Board & List",
            desc: "Buat ruang kerja, atur kolom, dan kunci list yang sudah final.",
            link: "struktur",
          },
          {
            title: "Task & Sub-task",
            desc: "Prioritas, penanggung jawab, tenggat, dan checklist dengan progres otomatis.",
            link: "struktur",
          },
          {
            title: "Kontrol kualitas",
            desc: "Overdue Lock dan alur setujui/revisi menjaga hasil kerja tetap rapi.",
            link: "kontrol",
          },
          {
            title: "Chat & Polling",
            desc: "Diskusi, mention, dan voting keputusan tanpa berpindah aplikasi.",
            link: "chat",
          },
        ],
      },
      steps: {
        eyebrow: "Cara kerja",
        title: "Tiga langkah, kerja langsung jalan",
        desc: "Tidak perlu pelatihan panjang. Buat board, bagi tugas, lalu validasi hasilnya.",
        items: [
          {
            title: "Buat board",
            desc: "Tentukan tujuan, warna, dan siapa yang boleh bergabung.",
          },
          {
            title: "Bagi pekerjaan",
            desc: "Susun list, tambah task, tugaskan anggota, pasang tenggat.",
          },
          {
            title: "Validasi hasil",
            desc: "Anggota mengirim bukti kerja. Manager menyetujui atau meminta revisi.",
          },
        ],
      },
      stats: {
        items: [
          { value: "4", label: "tingkat struktur", sub: "Board · List · Task · Sub-task" },
          { value: "3", label: "tingkat privasi", sub: "Private · Workspace · Public" },
          { value: "4", label: "cara melampirkan", sub: "Kamera, file, clipboard, tautan" },
          { value: "1", label: "klik untuk laporan", sub: "Rekap proyek dalam PDF" },
        ],
      },
      testimonials: {
        eyebrow: "Kata mereka",
        title: "Tim yang bekerja lebih tenang",
        note: "Cuplikan dari pengguna beta TimKerja.",
        items: [
          {
            quote:
              "Sejak pindah ke TimKerja, 12 anggota tim kami tahu persis tugasnya masing-masing. Nggak ada lagi \"ini siapa yang pegang?\"",
            name: "Raka",
            role: "Project lead, agensi kreatif",
            initials: "RA",
          },
          {
            quote:
              "Fitur revisi bikin saya tahu apa yang harus diperbaiki. Nggak ada lagi pekerjaan yang menggantung tanpa kejelasan.",
            name: "Nadia",
            role: "Content writer",
            initials: "NA",
          },
          {
            quote:
              "Polling di board bikin keputusan cepat. 8 orang vote, selesai dalam satu malam.",
            name: "Bagas",
            role: "Ketua organisasi kampus",
            initials: "BA",
          },
        ],
      },
      guide: {
        eyebrow: "Panduan",
        title: "Baru mulai? Ini yang perlu kamu tahu",
        desc: "Panduan singkat untuk manager maupun anggota tim.",
        items: [
          {
            tag: "Pemula",
            title: "Membuat board pertamamu",
            desc: "Dari nama board sampai kode undangan yang siap dibagikan.",
            time: "3 menit",
          },
          {
            tag: "Kolaborasi",
            title: "Mengundang anggota dengan kode",
            desc: "Bedanya Private, Workspace, dan Public.",
            time: "4 menit",
          },
          {
            tag: "Kualitas",
            title: "Alur setujui dan revisi",
            desc: "Cara manager memvalidasi hasil kerja anggota.",
            time: "3 menit",
          },
        ],
      },
      faq: {
        eyebrow: "FAQ",
        title: "Pertanyaan yang sering muncul",
        desc: "Belum ketemu jawabannya? Kirim pesan ke tim kami.",
        contactLabel: "Masih ada pertanyaan?",
        contactCta: "Hubungi kami",
        items: [
          {
            q: "Apakah TimKerja gratis?",
            a: "Ya. Kamu bisa mengunduh aplikasi dan membuat board tanpa biaya.",
          },
          {
            q: "Bagaimana cara mengunduh aplikasinya?",
            a: "Tekan tombol Unduh Aplikasi. Kamu akan diarahkan ke berkas APK di Google Drive, lalu pasang seperti biasa di perangkat Android.",
          },
          {
            q: "Apa perbedaan Private, Workspace, dan Public?",
            a: "Private menunggu persetujuan manager sebelum anggota bisa masuk. Workspace langsung masuk lewat kode undangan. Public tampil di daftar eksplorasi sehingga siapa pun bisa bergabung.",
          },
          {
            q: "Apa yang terjadi kalau tugas melewati tenggat?",
            a: "Anggota tidak bisa lagi menyunting task tersebut. Manager tetap bisa masuk dan memperpanjang tenggat untuk membuka kuncinya.",
          },
          {
            q: "Apakah data diperbarui secara real-time?",
            a: "Ya. Board, task, chat, dan notifikasi tersinkron lewat Supabase tanpa perlu memuat ulang halaman.",
          },
          {
            q: "Bisakah manager bergabung ke board orang lain?",
            a: "Bisa. Manager tetap punya peran sebagai anggota di board yang bukan miliknya.",
          },
        ],
      },
      cta: {
        title: "Siap membuat kerja tim lebih rapi?",
        desc: "Unduh TimKerja dan mulai board pertamamu hari ini. Semua dalam satu tempat.",
        note: "File APK diunduh langsung dari Google Drive.",
      },
    },
    featuresPage: {
      meta: {
        title: "Fitur TimKerja — Board, task, validasi, dan kolaborasi",
        description:
          "Jelajahi fitur TimKerja: struktur empat tingkat, Overdue Lock, alur validasi, chat board, polling, notifikasi pintar, dan laporan PDF.",
      },
      hero: {
        badge: "Fitur",
        title: "Satu aplikasi untuk seluruh alur kerja tim",
        desc: "Mulai dari menyusun board sampai menandatangani hasil kerja. Setiap fitur dirancang supaya pekerjaan tetap jelas, terkontrol, dan mudah dicari.",
        anchors: [
          { label: "Struktur", id: "struktur" },
          { label: "Kontrol", id: "kontrol" },
          { label: "Kolaborasi", id: "kolaborasi" },
          { label: "Chat", id: "chat" },
          { label: "Laporan", id: "laporan" },
        ],
      },
      sections: [
        {
          id: "struktur",
          eyebrow: "01 — Struktur",
          title: "Empat tingkat yang membuat pekerjaan tidak tumpang tindih",
          desc: "Board untuk proyek, list untuk tahapan, task untuk unit kerja, dan sub-task untuk langkah kecil. Semuanya terhubung dalam satu alur.",
          bullets: [
            "Board punya judul, deskripsi, warna aksen, dan kode undangan unik.",
            "List bisa diubah urutannya dan dikunci agar tetap rapi.",
            "Sub-task otomatis menghitung persentase progres task.",
          ],
        },
        {
          id: "kontrol",
          eyebrow: "02 — Kontrol",
          title: "Aturan yang menjaga hasil kerja tetap rapi",
          desc: "Tenggat bukan sekadar pengingat. Lewat dari waktunya, task terkunci untuk anggota sampai manager memperpanjangnya.",
          bullets: [
            "Overdue Lock mencegah perubahan setelah tenggat terlewat.",
            "Anggota mengajukan penyelesaian, bukan menutup task sendiri.",
            "Manager bisa menyetujui atau meminta revisi dengan catatan.",
          ],
        },
        {
          id: "kolaborasi",
          eyebrow: "03 — Kolaborasi",
          title: "Diskusi dan bukti kerja menempel di task-nya",
          desc: "Tidak perlu scroll chat untuk mencari file. Semua konteks pekerjaan ada di halaman task yang sama.",
          bullets: [
            "Lampirkan dari kamera, file, clipboard, atau tautan web.",
            "Komentar mendukung @mention agar rekan langsung tahu.",
            "Riwayat revisi dan lampiran tetap tersimpan.",
          ],
        },
        {
          id: "chat",
          eyebrow: "04 — Komunikasi",
          title: "Chat dan polling yang tidak tenggelam",
          desc: "Ruang obrolan khusus per board, lengkap dengan lencana peran dan polling untuk keputusan cepat.",
          bullets: [
            "Chat board real-time dengan penanda Owner, Manager, dan Member.",
            "Polling punya opsi jawaban dan batas waktu voting.",
            "Mention rekan tanpa berpindah aplikasi.",
          ],
        },
        {
          id: "notifikasi",
          eyebrow: "05 — Notifikasi",
          title: "Hanya pemberitahuan yang penting untukmu",
          desc: "Notifikasi dikelompokkan sesuai konteks, jadi kamu bisa fokus ke hal yang benar-benar butuh perhatian.",
          bullets: [
            "Kategori All, Mentions, Assignments, Due Dates, dan Polls.",
            "Saring berdasarkan urgensi High, Medium, atau Low.",
            "Tandai sudah dibaca satu per satu atau sekaligus.",
          ],
        },
        {
          id: "beranda",
          eyebrow: "06 — Beranda",
          title: "Semua tugas, dari semua board, dalam satu pandangan",
          desc: "Beranda menyatukan board, tugas hari ini, dan aktivitas terbaru. Pencarian global menemukan sisanya.",
          bullets: [
            "My Boards, Today's Tasks, dan Recent Activity.",
            "Pencarian global untuk board maupun task.",
            "Tab Task menyaring pekerjaan lintas board berdasarkan status.",
          ],
        },
        {
          id: "laporan",
          eyebrow: "07 — Laporan",
          title: "Rekap proyek dalam satu klik",
          desc: "Manager bisa mengunduh laporan PDF berisi profil proyek, anggota, status task, dan persentase penyelesaian.",
          bullets: [
            "Profil proyek dan daftar anggota.",
            "Status seluruh task beserta progresnya.",
            "Persentase penyelesaian yang siap dibagikan.",
          ],
        },
        {
          id: "tampilan",
          eyebrow: "08 — Profil",
          title: "Nyaman dipakai, mudah dipersonalisasi",
          desc: "Atur tampilan sesuai kebiasaanmu, dari tema sampai ukuran huruf.",
          bullets: [
            "Light Mode dan Dark Mode.",
            "Skala huruf Kecil, Normal, dan Besar.",
            "Statistik pribadi, foto profil, dan ganti kata sandi.",
          ],
        },
      ],
      comparison: {
        eyebrow: "Peran",
        title: "Manager dan anggota, satu alur yang sama",
        desc: "Setiap peran punya kewenangan yang jelas. Tidak ada dua orang yang mengira dirinya penanggung jawab.",
        capability: "Kemampuan",
        manager: "Manager",
        member: "Anggota",
        yes: "Bisa",
        no: "Tidak",
        rows: [
          { label: "Membuat board baru", manager: true, member: false },
          { label: "Mengatur privasi & menyetujui anggota", manager: true, member: false },
          { label: "Menambah, mengubah, dan mengunci list", manager: true, member: false },
          { label: "Membuat task & mengatur prioritas", manager: true, member: false },
          { label: "Menambah dan mencentang sub-task", manager: true, member: true },
          { label: "Memindahkan task antar-list", manager: true, member: true },
          { label: "Memperpanjang tenggat", manager: true, member: false },
          { label: "Menyetujui atau meminta revisi", manager: true, member: false },
          { label: "Chat & polling di board", manager: true, member: true },
          { label: "Mengunduh laporan PDF", manager: true, member: false },
        ],
      },
      cta: {
        title: "Lihat sendiri alurnya",
        desc: "Unduh TimKerja dan buat board pertamamu. Semua fitur di halaman ini langsung bisa dipakai.",
        note: "Android · Gratis · Data tersinkron real-time",
      },
    },
    guidePage: {
      meta: {
        title: "Panduan TimKerja — Mulai, atur, dan validasi pekerjaan",
        description:
          "Panduan langkah demi langkah TimKerja untuk manager dan anggota: membuat board, mengundang tim, menyusun task, dan alur validasi.",
      },
      hero: {
        badge: "Panduan",
        title: "Dari akun baru sampai tugas pertama yang disetujui",
        desc: "Panduan singkat untuk manager dan anggota. Ikuti lima langkah awal, lalu buka panduan sesuai peranmu.",
        cta: "Mulai dari langkah pertama",
        note: "Butuh sekitar 10 menit untuk menyiapkan board pertama.",
      },
      quickStart: {
        eyebrow: "Mulai cepat",
        title: "Lima langkah untuk mulai",
        desc: "Tidak ada pengaturan rumit. Semua bisa diselesaikan dari ponsel.",
        steps: [
          {
            title: "Buat akun",
            desc: "Daftar dengan email atau Google, lalu pilih peran: manager atau anggota.",
          },
          {
            title: "Buat atau gabung board",
            desc: "Manager membuat board baru. Anggota masuk dengan kode undangan atau memilih board publik.",
          },
          {
            title: "Susun list",
            desc: "Tentukan alur kerja, misalnya To Do, In Progress, Review, dan Done.",
          },
          {
            title: "Tambah task",
            desc: "Isi detail, prioritas, penanggung jawab, tanggal mulai, dan tenggat waktu.",
          },
          {
            title: "Kerjakan & validasi",
            desc: "Anggota mengirim bukti kerja, manager menyetujui atau meminta revisi.",
          },
        ],
      },
      roles: {
        eyebrow: "Sesuai peran",
        title: "Panduan untuk manager dan anggota",
        desc: "Pilih peranmu untuk melihat langkah yang paling relevan.",
        managerTab: "Untuk Manager",
        memberTab: "Untuk Anggota",
        manager: [
          {
            title: "Buat board dan atur akses",
            desc: "Tentukan judul, deskripsi, warna aksen, dan tingkat privasi board.",
          },
          {
            title: "Setujui permintaan bergabung",
            desc: "Untuk board Private, periksa dan setujui anggota yang memasukkan kode.",
          },
          {
            title: "Susun dan kunci list",
            desc: "Buat kolom tahapan kerja, ubah urutan, dan kunci list yang sudah final.",
          },
          {
            title: "Tugaskan anggota dan pasang tenggat",
            desc: "Tetapkan penanggung jawab, prioritas, tanggal mulai, dan batas waktu.",
          },
          {
            title: "Periksa bukti kerja",
            desc: "Buka lampiran dan komentar pada task yang berstatus menunggu validasi.",
          },
          {
            title: "Setujui, revisi, atau ekspor",
            desc: "Beri keputusan akhir, tulis catatan revisi bila perlu, atau unduh laporan PDF.",
          },
        ],
        member: [
          {
            title: "Gabung dengan kode undangan",
            desc: "Masukkan kode BRD-XXXXXX atau pilih board publik dari daftar eksplorasi.",
          },
          {
            title: "Pilih task dari list",
            desc: "Buka task yang ditugaskan, baca deskripsi, dan cek tenggatnya.",
          },
          {
            title: "Kerjakan sub-task",
            desc: "Centang langkah satu per satu dan pantau progres otomatisnya.",
          },
          {
            title: "Lampirkan bukti kerja",
            desc: "Unggah dari kamera, file, clipboard, atau tempel tautan.",
          },
          {
            title: "Ajukan penyelesaian",
            desc: "Kirim task untuk divalidasi manager, bukan menutupnya sendiri.",
          },
          {
            title: "Tanggapi catatan revisi",
            desc: "Perbaiki sesuai catatan, lalu ajukan ulang sampai disetujui.",
          },
        ],
      },
      privacy: {
        eyebrow: "Privasi board",
        title: "Tiga cara mengatur siapa yang boleh masuk",
        desc: "Pilih sesuai tingkat keterbukaan proyekmu. Bisa diubah kapan saja oleh manager.",
        items: [
          {
            name: "Private",
            desc: "Anggota yang memasukkan kode harus menunggu persetujuan manager.",
            tone: "blue",
          },
          {
            name: "Workspace",
            desc: "Anggota yang punya kode bisa langsung masuk tanpa persetujuan manual.",
            tone: "teal",
          },
          {
            name: "Public",
            desc: "Board tampil di daftar eksplorasi publik dan bisa diikuti siapa saja.",
            tone: "mint",
          },
        ],
        note: "Kode undangan selalu berbentuk BRD-XXXXXX dan bisa dibagikan kapan saja dari pengaturan board.",
      },
      validation: {
        eyebrow: "Kualitas",
        title: "Alur validasi hasil kerja",
        desc: "Tidak ada task yang dianggap selesai tanpa persetujuan manager.",
        steps: [
          { title: "Dikerjakan", desc: "Anggota menyelesaikan sub-task dan mengunggah bukti kerja." },
          { title: "Ajukan selesai", desc: "Anggota mengirim task untuk diperiksa." },
          { title: "Menunggu validasi", desc: "Task masuk ke antrean review manager." },
          { title: "Setujui / revisi", desc: "Manager menyetujui, atau memberi catatan agar diperbaiki." },
        ],
        note: "Jika diminta revisi, task kembali ke status pengerjaan bersama catatan dari manager.",
      },
      faq: {
        eyebrow: "FAQ",
        title: "Pertanyaan seputar penggunaan",
        desc: "Hal-hal yang paling sering ditanyakan pengguna baru.",
        items: [
          {
            q: "Apakah saya bisa berpindah peran?",
            a: "Peran dipilih saat mendaftar. Manager tetap bisa bergabung sebagai anggota di board milik orang lain, dan anggota bisa membuat board sendiri dengan mendaftar sebagai manager.",
          },
          {
            q: "Dari mana saya mendapatkan kode undangan?",
            a: "Manager dapat menyalin kode BRD-XXXXXX dari pengaturan board, lalu membagikannya lewat chat atau undangan langsung.",
          },
          {
            q: "Apakah anggota bisa membuat task sendiri?",
            a: "Anggota fokus mengerjakan task yang sudah dibagi. Sub-task tetap bisa ditambahkan sesuai kebutuhan pekerjaan.",
          },
          {
            q: "Bagaimana kalau hasil kerja saya diminta revisi?",
            a: "Task kembali ke status pengerjaan. Baca catatan manager, perbaiki, lalu ajukan penyelesaian lagi.",
          },
          {
            q: "Di mana saya bisa melihat laporan proyek?",
            a: "Manager dapat mengunduh laporan PDF langsung dari pengaturan board. Laporan memuat profil proyek, anggota, status task, dan persentase penyelesaian.",
          },
        ],
      },
      cta: {
        title: "Siap mencoba langkah pertamanya?",
        desc: "Unduh TimKerja, buat board, dan lihat sendiri bagaimana alurnya bekerja.",
        note: "Panduan ini juga bisa dibuka lagi kapan saja dari menu Bantuan di aplikasi.",
      },
    },
    aboutPage: {
      meta: {
        title: "Tentang TimKerja — Dibuat untuk kerja tim yang lebih rapi",
        description:
          "Kenali TimKerja: alasan kami membangunnya, nilai yang kami pegang, teknologi di baliknya, dan arah pengembangan selanjutnya.",
      },
      hero: {
        badge: "Tentang TimKerja",
        title: "Kerja tim seharusnya tidak serumit grup chat",
        desc: "TimKerja adalah aplikasi manajemen tugas dan kolaborasi tim yang membantu pekerjaan tetap jelas, terkontrol, dan mudah ditemukan.",
        est: "Dibangun dengan Flutter & Supabase",
      },
      story: {
        eyebrow: "Cerita kami",
        title: "Berawal dari satu masalah sederhana",
        body1:
          "Terlalu banyak tim kehilangan waktu karena tugas tenggelam di antara pesan. File tertimbun, tenggat terlewat, dan tidak ada yang benar-benar tahu siapa mengerjakan apa.",
        body2:
          "TimKerja dibuat untuk itu: ruang kerja yang rapi, aturan yang jelas, dan satu tempat untuk semua percakapan penting. Bukan aplikasi to-do biasa, tetapi alur kerja yang menghubungkan rencana dengan hasil.",
        quote: "Kerja bareng, hasil maksimal. Semua dalam satu tempat.",
      },
      compare: {
        eyebrow: "Masalah & solusi",
        title: "Dari berantakan jadi teratur",
        problemTitle: "Tanpa TimKerja",
        solutionTitle: "Dengan TimKerja",
        problems: [
          "Tugas tumpang tindih di grup chat",
          "File hilang di antara pesan baru",
          "Tenggat terlewat tanpa ada yang sadar",
          "Hasil kerja tanpa validasi",
        ],
        solutions: [
          "Satu penanggung jawab per task",
          "Bukti kerja menempel di task",
          "Pengingat dan kunci otomatis",
          "Alur setujui / revisi yang jelas",
        ],
      },
      values: {
        eyebrow: "Nilai kami",
        title: "Tiga hal yang selalu kami jaga",
        items: [
          {
            title: "Sederhana",
            desc: "Kalau butuh banyak klik, berarti belum selesai. Setiap alur dibuat sependek mungkin.",
          },
          {
            title: "Terstruktur",
            desc: "Setiap pekerjaan punya tempat, pemilik, dan tenggat. Tidak ada yang menggantung.",
          },
          {
            title: "Transparan",
            desc: "Semua orang melihat progres yang sama, tanpa perlu bertanya berkali-kali.",
          },
        ],
      },
      tech: {
        eyebrow: "Teknologi",
        title: "Dibangun dengan fondasi yang solid",
        desc: "Pilihan teknologi yang membuat aplikasi tetap cepat, sinkron, dan mudah dikembangkan.",
        items: [
          {
            name: "Flutter",
            desc: "Satu basis kode untuk aplikasi Android yang halus dan konsisten.",
          },
          {
            name: "Supabase",
            desc: "Autentikasi dan sinkronisasi data real-time antar anggota tim.",
          },
          {
            name: "Google Sign-In",
            desc: "Masuk dalam hitungan detik tanpa perlu mengingat kata sandi.",
          },
          {
            name: "Laporan PDF",
            desc: "Rekap proyek siap dibagikan tanpa disusun manual.",
          },
        ],
      },
      roadmap: {
        eyebrow: "Roadmap",
        title: "Arah ke depan",
        desc: "Kami membangun TimKerja selangkah demi selangkah, berdasarkan masukan pengguna.",
        phases: [
          {
            name: "Sekarang",
            status: "Rilis",
            items: [
              "Board, list, task, dan sub-task",
              "Overdue Lock & alur validasi",
              "Chat board dan polling",
              "Ekspor laporan PDF",
            ],
          },
          {
            name: "Berikutnya",
            status: "Dikerjakan",
            items: [
              "Preferensi notifikasi per jenis",
              "Pencarian lintas board lebih cepat",
              "Peningkatan aksesibilitas",
            ],
          },
          {
            name: "Nanti",
            status: "Direncanakan",
            items: [
              "Versi web untuk desktop",
              "Integrasi kalender",
              "Format laporan tambahan",
            ],
          },
        ],
      },
      contact: {
        eyebrow: "Kontak",
        title: "Ada pertanyaan atau masukan?",
        desc: "Ceritakan kendala atau ide fitur yang kamu butuhkan. Masukan dari pengguna menjadi prioritas kami.",
        cta: "Kirim email",
        response: "Biasanya kami balas dalam 1–2 hari kerja.",
      },
      cta: {
        title: "Mari bekerja lebih rapi",
        desc: "Unduh TimKerja dan bawa timmu ke satu ruang kerja yang sama.",
        note: "Android · Gratis · APK langsung",
      },
    },
    footer: {
      tagline:
        "Aplikasi manajemen tugas dan kolaborasi tim untuk tim yang ingin bekerja lebih rapi.",
      productTitle: "Produk",
      product: [
        { label: "Fitur", to: "/fitur" },
        { label: "Panduan", to: "/panduan" },
        { label: "Tentang", to: "/tentang" },
        { label: "Unduh APK", download: true },
      ],
      featuresTitle: "Fitur",
      features: [
        { label: "Board & List", to: "/fitur#struktur" },
        { label: "Task & Sub-task", to: "/fitur#struktur" },
        { label: "Validasi hasil", to: "/fitur#kontrol" },
        { label: "Chat & Polling", to: "/fitur#chat" },
      ],
      helpTitle: "Bantuan",
      help: [
        { label: "FAQ", to: "/panduan#faq" },
        { label: "Panduan manager", to: "/panduan#peran" },
        { label: "Alur validasi", to: "/panduan#validasi" },
        { label: "Hubungi kami", mail: true },
      ],
      note: "Versi beta · Android",
      copyright: "© 2026 TimKerja. Dibuat untuk tim yang bekerja bareng.",
    },
    notFound: {
      title: "Halaman tidak ditemukan",
      desc: "Tautan yang kamu buka mungkin sudah dipindahkan atau tidak pernah ada.",
      cta: "Kembali ke beranda",
    },
  },

  en: {
    nav: {
      home: "Home",
      features: "Features",
      guide: "Guide",
      about: "About",
      download: "Download App",
      menu: "Open menu",
      close: "Close menu",
    },
    common: {
      download: "Download App",
      downloadShort: "Download",
      viewFeatures: "View Features",
      readGuide: "Read the Guide",
      seeAllFeatures: "See all features",
      openGuide: "Open the full guide",
      learnMore: "Learn more",
      backHome: "Back to home",
      appNote: "Android · Free · Real-time",
      minutes: "min read",
    },
    home: {
      meta: {
        title: "TimKerja — Work together, get more done",
        description:
          "TimKerja replaces the messy group chat. Organize boards, assign tasks, track progress, and approve work — all in one app.",
      },
      hero: {
        badge: "Task management & team collaboration app",
        titleA: "Work together,",
        titleB: "get more done.",
        subtitle:
          "All in one place. TimKerja brings boards, tasks, discussions, and approvals together so no piece of work gets buried in a group chat again.",
        note: "Download the APK directly. No Play Store account required.",
        floatTasks: {
          title: "Today's tasks",
          badge: "3 active",
          items: [
            { title: "Design the onboarding flow", meta: "Today · 4:00 PM", tone: "high" },
            { title: "Review the board design", meta: "Tomorrow · 10:00 AM", tone: "medium" },
            { title: "Send the weekly report", meta: "Done", tone: "done" },
          ],
        },
        floatStat: {
          value: "4.8",
          label: "Beta user rating",
          reviews: "from 24 reviews",
          members: "+12 active members",
        },
      },
      trust: {
        eyebrow: "Built for teams that move fast",
        items: ["Startups", "Creative agencies", "Product teams", "Communities", "Campuses", "Organizations"],
      },
      about: {
        eyebrow: "Why TimKerja",
        title: "Leave the group chat. Start work that has structure.",
        body1:
          "In a group chat, tasks get buried under conversation and files disappear between messages. TimKerja organizes work into four clear levels — board, list, task, and sub-task — so everyone knows what to do and when.",
        body2:
          "Every change syncs in real time. No more \"where are we on this?\" — the whole team can see progress as it happens.",
        cards: [
          {
            title: "In control",
            desc: "Overdue work locks automatically. Nothing counts as done until a manager approves it.",
          },
          {
            title: "In the open",
            desc: "Sub-task progress, recent activity, and task status are visible to the whole team in real time.",
          },
        ],
        chip: "Board · List · Task · Sub-task",
      },
      structure: {
        eyebrow: "Clear structure",
        title: "From big projects to tiny checklists",
        desc: "One flow from the project down to the smallest step, without losing context.",
        levels: ["Board", "List", "Task", "Sub-task"],
        cards: [
          {
            title: "Four levels of work",
            desc: "Boards hold lists, lists hold tasks, and tasks break down into checkable sub-tasks.",
          },
          {
            title: "Three privacy levels",
            desc: "Private, Workspace, or Public. You decide who gets in.",
          },
          {
            title: "Work approval",
            desc: "Members submit their work; managers approve it or ask for changes.",
          },
          {
            title: "Automatic lock",
            desc: "Past the deadline? The task locks for members until a manager extends it.",
          },
        ],
      },
      features: {
        eyebrow: "Core features",
        title: "Everything your team needs, without switching apps",
        desc: "From planning the work to making decisions, it all lives in the same workspace.",
        items: [
          {
            title: "Boards & Lists",
            desc: "Create a workspace, shape the columns, and lock lists that are final.",
            link: "struktur",
          },
          {
            title: "Tasks & Sub-tasks",
            desc: "Priority, assignees, deadlines, and checklists with automatic progress.",
            link: "struktur",
          },
          {
            title: "Quality control",
            desc: "Overdue Lock and approve/revise flows keep the work in good shape.",
            link: "kontrol",
          },
          {
            title: "Chat & Polls",
            desc: "Discuss, mention, and vote on decisions without leaving the app.",
            link: "chat",
          },
        ],
      },
      steps: {
        eyebrow: "How it works",
        title: "Three steps and the work is moving",
        desc: "No long onboarding. Create a board, assign the work, then approve the result.",
        items: [
          {
            title: "Create a board",
            desc: "Set the goal, the accent color, and who is allowed to join.",
          },
          {
            title: "Assign the work",
            desc: "Build your lists, add tasks, assign members, and set deadlines.",
          },
          {
            title: "Approve the result",
            desc: "Members submit proof of work. Managers approve or ask for revisions.",
          },
        ],
      },
      stats: {
        items: [
          { value: "4", label: "levels of structure", sub: "Board · List · Task · Sub-task" },
          { value: "3", label: "privacy levels", sub: "Private · Workspace · Public" },
          { value: "4", label: "ways to attach", sub: "Camera, file, clipboard, link" },
          { value: "1", label: "click for a report", sub: "Full project recap as PDF" },
        ],
      },
      testimonials: {
        eyebrow: "What teams say",
        title: "Teams that work with less noise",
        note: "Stories from early TimKerja beta users.",
        items: [
          {
            quote:
              "Since moving to TimKerja, all 12 people on my team know exactly what they own. No more \"who's handling this?\"",
            name: "Raka",
            role: "Project lead, creative agency",
            initials: "RA",
          },
          {
            quote:
              "The revision flow tells me exactly what to fix. Nothing sits in limbo waiting for an answer anymore.",
            name: "Nadia",
            role: "Content writer",
            initials: "NA",
          },
          {
            quote:
              "Board polls make decisions fast. Eight people voted and we wrapped it up in one evening.",
            name: "Bagas",
            role: "Campus organization lead",
            initials: "BA",
          },
        ],
      },
      guide: {
        eyebrow: "Guide",
        title: "New here? Start with these",
        desc: "Short guides for both managers and team members.",
        items: [
          {
            tag: "Getting started",
            title: "Create your first board",
            desc: "From naming the board to sharing its invite code.",
            time: "3 min",
          },
          {
            tag: "Collaboration",
            title: "Invite your team with a code",
            desc: "The difference between Private, Workspace, and Public.",
            time: "4 min",
          },
          {
            tag: "Quality",
            title: "The approve and revise flow",
            desc: "How managers validate the work members submit.",
            time: "3 min",
          },
        ],
      },
      faq: {
        eyebrow: "FAQ",
        title: "Questions we hear often",
        desc: "Can't find your answer? Send us a message.",
        contactLabel: "Still have a question?",
        contactCta: "Contact us",
        items: [
          {
            q: "Is TimKerja free?",
            a: "Yes. You can download the app and create boards at no cost.",
          },
          {
            q: "How do I download the app?",
            a: "Tap Download App. You will be taken to the APK file on Google Drive, then install it on your Android device as usual.",
          },
          {
            q: "What is the difference between Private, Workspace, and Public?",
            a: "Private boards wait for a manager's approval before members can join. Workspace boards let anyone with the invite code in immediately. Public boards appear in the explore list and are open to everyone.",
          },
          {
            q: "What happens when a task passes its deadline?",
            a: "Members can no longer edit that task. Managers can still open it and extend the deadline to unlock it.",
          },
          {
            q: "Is the data really updated in real time?",
            a: "Yes. Boards, tasks, chat, and notifications sync through Supabase without reloading the page.",
          },
          {
            q: "Can a manager join someone else's board?",
            a: "Yes. A manager simply joins as a member on boards they don't own.",
          },
        ],
      },
      cta: {
        title: "Ready to make teamwork feel lighter?",
        desc: "Download TimKerja and start your first board today. All in one place.",
        note: "The APK file downloads straight from Google Drive.",
      },
    },
    featuresPage: {
      meta: {
        title: "TimKerja Features — Boards, tasks, approvals, and collaboration",
        description:
          "Explore TimKerja: four levels of structure, Overdue Lock, approval flow, board chat, polls, smart notifications, and PDF reports.",
      },
      hero: {
        badge: "Features",
        title: "One app for the entire team workflow",
        desc: "From planning the board to signing off on the result. Every feature is designed to keep work clear, controlled, and easy to find.",
        anchors: [
          { label: "Structure", id: "struktur" },
          { label: "Control", id: "kontrol" },
          { label: "Collaboration", id: "kolaborasi" },
          { label: "Chat", id: "chat" },
          { label: "Reports", id: "laporan" },
        ],
      },
      sections: [
        {
          id: "struktur",
          eyebrow: "01 — Structure",
          title: "Four levels that keep work from overlapping",
          desc: "Boards for projects, lists for stages, tasks for units of work, and sub-tasks for the small steps. Everything connects in one flow.",
          bullets: [
            "Each board has a title, description, accent color, and unique invite code.",
            "Lists can be reordered and locked to keep the flow intact.",
            "Sub-tasks automatically calculate the task's progress.",
          ],
        },
        {
          id: "kontrol",
          eyebrow: "02 — Control",
          title: "Rules that keep the work in good shape",
          desc: "A due date is more than a reminder. Once it passes, the task locks for members until a manager extends it.",
          bullets: [
            "Overdue Lock prevents edits after the deadline passes.",
            "Members submit work for approval instead of closing tasks themselves.",
            "Managers approve or request revisions with a note.",
          ],
        },
        {
          id: "kolaborasi",
          eyebrow: "03 — Collaboration",
          title: "Discussion and proof of work live on the task",
          desc: "No more scrolling through chat to find a file. All the context for a piece of work sits on the same task page.",
          bullets: [
            "Attach from camera, file, clipboard, or a web link.",
            "Comments support @mentions so teammates get notified.",
            "Revision history and attachments stay in place.",
          ],
        },
        {
          id: "chat",
          eyebrow: "04 — Communication",
          title: "Chat and polls that don't get buried",
          desc: "A dedicated room per board, complete with role badges and polls for quick decisions.",
          bullets: [
            "Real-time board chat with Owner, Manager, and Member badges.",
            "Polls support multiple options and a voting deadline.",
            "Mention teammates without leaving the app.",
          ],
        },
        {
          id: "notifikasi",
          eyebrow: "05 — Notifications",
          title: "Only the notifications that matter to you",
          desc: "Notifications are grouped by context, so you can focus on what actually needs your attention.",
          bullets: [
            "Categories for All, Mentions, Assignments, Due Dates, and Polls.",
            "Filter by High, Medium, or Low urgency.",
            "Mark as read one at a time or all at once.",
          ],
        },
        {
          id: "beranda",
          eyebrow: "06 — Home",
          title: "Every task, from every board, in one view",
          desc: "Home brings together your boards, today's tasks, and recent activity. Global search finds the rest.",
          bullets: [
            "My Boards, Today's Tasks, and Recent Activity.",
            "Global search across boards and tasks.",
            "A Task tab filters work across boards by status.",
          ],
        },
        {
          id: "laporan",
          eyebrow: "07 — Reports",
          title: "A project recap in one click",
          desc: "Managers can download a PDF report with the project profile, members, task statuses, and completion rate.",
          bullets: [
            "Project profile and member list.",
            "Every task's status and progress.",
            "A share-ready completion percentage.",
          ],
        },
        {
          id: "tampilan",
          eyebrow: "08 — Profile",
          title: "Comfortable to use, easy to make yours",
          desc: "Adjust the app to how you work, from theme to text size.",
          bullets: [
            "Light Mode and Dark Mode.",
            "Small, Normal, and Large text scaling.",
            "Personal stats, profile photo, and password changes.",
          ],
        },
      ],
      comparison: {
        eyebrow: "Roles",
        title: "Managers and members, one shared flow",
        desc: "Each role has clear authority. No two people assume they own the same piece of work.",
        capability: "Capability",
        manager: "Manager",
        member: "Member",
        yes: "Yes",
        no: "No",
        rows: [
          { label: "Create a new board", manager: true, member: false },
          { label: "Set privacy & approve members", manager: true, member: false },
          { label: "Add, edit, and lock lists", manager: true, member: false },
          { label: "Create tasks & set priority", manager: true, member: false },
          { label: "Add and check off sub-tasks", manager: true, member: true },
          { label: "Move tasks between lists", manager: true, member: true },
          { label: "Extend a deadline", manager: true, member: false },
          { label: "Approve or request revisions", manager: true, member: false },
          { label: "Board chat & polls", manager: true, member: true },
          { label: "Download the PDF report", manager: true, member: false },
        ],
      },
      cta: {
        title: "See the flow for yourself",
        desc: "Download TimKerja and create your first board. Every feature on this page is ready to use.",
        note: "Android · Free · Real-time sync",
      },
    },
    guidePage: {
      meta: {
        title: "TimKerja Guide — Start, organize, and approve work",
        description:
          "Step-by-step TimKerja guides for managers and members: create boards, invite your team, structure tasks, and run the approval flow.",
      },
      hero: {
        badge: "Guide",
        title: "From a new account to your first approved task",
        desc: "Short guides for managers and members. Follow the five starting steps, then open the guide for your role.",
        cta: "Start with step one",
        note: "About 10 minutes to set up your first board.",
      },
      quickStart: {
        eyebrow: "Quick start",
        title: "Five steps to get going",
        desc: "No complicated setup. You can do all of it from your phone.",
        steps: [
          {
            title: "Create an account",
            desc: "Sign up with email or Google, then choose your role: manager or member.",
          },
          {
            title: "Create or join a board",
            desc: "Managers create a board. Members join with an invite code or pick a public board.",
          },
          {
            title: "Build your lists",
            desc: "Define the workflow, for example To Do, In Progress, Review, and Done.",
          },
          {
            title: "Add tasks",
            desc: "Fill in the details, priority, assignee, start date, and deadline.",
          },
          {
            title: "Work & approve",
            desc: "Members submit proof of work; managers approve it or ask for changes.",
          },
        ],
      },
      roles: {
        eyebrow: "By role",
        title: "Guides for managers and members",
        desc: "Pick your role to see the steps that matter most.",
        managerTab: "For Managers",
        memberTab: "For Members",
        manager: [
          {
            title: "Create a board and set access",
            desc: "Choose the title, description, accent color, and privacy level.",
          },
          {
            title: "Approve join requests",
            desc: "On Private boards, review and approve members who enter the code.",
          },
          {
            title: "Build and lock lists",
            desc: "Create stage columns, reorder them, and lock the ones that are final.",
          },
          {
            title: "Assign members and set deadlines",
            desc: "Set the owner, priority, start date, and due date.",
          },
          {
            title: "Review the proof of work",
            desc: "Open attachments and comments on tasks waiting for approval.",
          },
          {
            title: "Approve, revise, or export",
            desc: "Make the final call, leave revision notes if needed, or download the PDF report.",
          },
        ],
        member: [
          {
            title: "Join with an invite code",
            desc: "Enter the BRD-XXXXXX code or choose a public board from the explore list.",
          },
          {
            title: "Pick a task from the list",
            desc: "Open your assigned task, read the description, and check the deadline.",
          },
          {
            title: "Work through sub-tasks",
            desc: "Check off each step and follow the progress as it updates.",
          },
          {
            title: "Attach proof of work",
            desc: "Upload from camera, file, clipboard, or paste a link.",
          },
          {
            title: "Submit for approval",
            desc: "Send the task for a manager to review instead of closing it yourself.",
          },
          {
            title: "Respond to revision notes",
            desc: "Fix what was noted, then resubmit until it is approved.",
          },
        ],
      },
      privacy: {
        eyebrow: "Board privacy",
        title: "Three ways to decide who gets in",
        desc: "Choose what fits how open your project is. Managers can change it at any time.",
        items: [
          {
            name: "Private",
            desc: "Members who enter the code must wait for a manager's approval.",
            tone: "blue",
          },
          {
            name: "Workspace",
            desc: "Anyone with the code can join immediately, no manual approval.",
            tone: "teal",
          },
          {
            name: "Public",
            desc: "The board appears in public explore and anyone can join.",
            tone: "mint",
          },
        ],
        note: "Invite codes always look like BRD-XXXXXX and can be shared anytime from board settings.",
      },
      validation: {
        eyebrow: "Quality",
        title: "The work approval flow",
        desc: "No task counts as finished without a manager's sign-off.",
        steps: [
          { title: "In progress", desc: "Members complete the sub-tasks and upload proof of work." },
          { title: "Submitted", desc: "The member sends the task in for review." },
          { title: "Awaiting approval", desc: "The task enters the manager's review queue." },
          { title: "Approved / revised", desc: "The manager approves, or leaves notes for changes." },
        ],
        note: "If revisions are requested, the task returns to in-progress with the manager's notes attached.",
      },
      faq: {
        eyebrow: "FAQ",
        title: "Questions about using the app",
        desc: "The things new users ask most often.",
        items: [
          {
            q: "Can I switch roles?",
            a: "You choose a role when you sign up. A manager can still join other people's boards as a member, and a member can create their own boards by signing up as a manager.",
          },
          {
            q: "Where do I get the invite code?",
            a: "Managers can copy the BRD-XXXXXX code from board settings and share it through chat or a direct invite.",
          },
          {
            q: "Can members create their own tasks?",
            a: "Members focus on the tasks assigned to them. They can still add sub-tasks as the work requires.",
          },
          {
            q: "What if my work is sent back for revision?",
            a: "The task returns to in-progress. Read the manager's notes, make the changes, and submit it again.",
          },
          {
            q: "Where can I find the project report?",
            a: "Managers can download the PDF report from board settings. It includes the project profile, members, task statuses, and completion rate.",
          },
        ],
      },
      cta: {
        title: "Ready to try the first step?",
        desc: "Download TimKerja, create a board, and see how the flow works for yourself.",
        note: "You can reopen this guide anytime from Help in the app.",
      },
    },
    aboutPage: {
      meta: {
        title: "About TimKerja — Built for calmer teamwork",
        description:
          "Get to know TimKerja: why we built it, the values we hold, the technology behind it, and what comes next.",
      },
      hero: {
        badge: "About TimKerja",
        title: "Teamwork shouldn't be as messy as a group chat",
        desc: "TimKerja is a task management and collaboration app that keeps work clear, controlled, and easy to find.",
        est: "Built with Flutter & Supabase",
      },
      story: {
        eyebrow: "Our story",
        title: "It started with one simple problem",
        body1:
          "Too many teams lose time because tasks get buried under messages. Files pile up, deadlines slip, and nobody really knows who is doing what.",
        body2:
          "TimKerja exists for that: a tidy workspace, clear rules, and one place for every important conversation. Not just another to-do app, but a workflow that connects the plan to the result.",
        quote: "Work together, get more done. All in one place.",
      },
      compare: {
        eyebrow: "Problem & solution",
        title: "From messy to organized",
        problemTitle: "Without TimKerja",
        solutionTitle: "With TimKerja",
        problems: [
          "Overlapping tasks in the group chat",
          "Files lost between new messages",
          "Deadlines that quietly slip by",
          "Work that ships without review",
        ],
        solutions: [
          "One clear owner per task",
          "Proof of work attached to the task",
          "Reminders and automatic locks",
          "A clear approve / revise flow",
        ],
      },
      values: {
        eyebrow: "Our values",
        title: "Three things we protect",
        items: [
          {
            title: "Simple",
            desc: "If it takes too many taps, it isn't finished. Every flow is as short as it can be.",
          },
          {
            title: "Structured",
            desc: "Every piece of work has a place, an owner, and a deadline. Nothing hangs in the air.",
          },
          {
            title: "Transparent",
            desc: "Everyone sees the same progress, without having to ask over and over.",
          },
        ],
      },
      tech: {
        eyebrow: "Technology",
        title: "Built on a solid foundation",
        desc: "Technology choices that keep the app fast, in sync, and easy to grow.",
        items: [
          {
            name: "Flutter",
            desc: "One codebase for a smooth, consistent Android experience.",
          },
          {
            name: "Supabase",
            desc: "Authentication and real-time data sync across the team.",
          },
          {
            name: "Google Sign-In",
            desc: "Get in within seconds, without remembering a password.",
          },
          {
            name: "PDF reports",
            desc: "Project recaps ready to share, without manual formatting.",
          },
        ],
      },
      roadmap: {
        eyebrow: "Roadmap",
        title: "Where we're headed",
        desc: "We build TimKerja one step at a time, guided by user feedback.",
        phases: [
          {
            name: "Now",
            status: "Released",
            items: [
              "Boards, lists, tasks, and sub-tasks",
              "Overdue Lock & approval flow",
              "Board chat and polls",
              "PDF report export",
            ],
          },
          {
            name: "Next",
            status: "In progress",
            items: [
              "Per-type notification preferences",
              "Faster cross-board search",
              "Accessibility improvements",
            ],
          },
          {
            name: "Later",
            status: "Planned",
            items: [
              "A web version for desktop",
              "Calendar integration",
              "More report formats",
            ],
          },
        ],
      },
      contact: {
        eyebrow: "Contact",
        title: "Questions or feedback?",
        desc: "Tell us what's getting in your way or what feature you need. User feedback shapes our priorities.",
        cta: "Send an email",
        response: "We usually reply within 1–2 business days.",
      },
      cta: {
        title: "Let's work a little tidier",
        desc: "Download TimKerja and bring your team into one shared workspace.",
        note: "Android · Free · Direct APK",
      },
    },
    footer: {
      tagline:
        "A task management and team collaboration app for teams that want to work with less noise.",
      productTitle: "Product",
      product: [
        { label: "Features", to: "/fitur" },
        { label: "Guide", to: "/panduan" },
        { label: "About", to: "/tentang" },
        { label: "Download APK", download: true },
      ],
      featuresTitle: "Features",
      features: [
        { label: "Boards & Lists", to: "/fitur#struktur" },
        { label: "Tasks & Sub-tasks", to: "/fitur#struktur" },
        { label: "Work approval", to: "/fitur#kontrol" },
        { label: "Chat & Polls", to: "/fitur#chat" },
      ],
      helpTitle: "Help",
      help: [
        { label: "FAQ", to: "/panduan#faq" },
        { label: "Manager guide", to: "/panduan#peran" },
        { label: "Approval flow", to: "/panduan#validasi" },
        { label: "Contact us", mail: true },
      ],
      note: "Beta · Android",
      copyright: "© 2026 TimKerja. Built for teams that work together.",
    },
    notFound: {
      title: "Page not found",
      desc: "The link you opened may have moved, or it never existed.",
      cta: "Back to home",
    },
  },
};

export const languages = [
  { code: "id", label: "ID", name: "Bahasa Indonesia" },
  { code: "en", label: "EN", name: "English" },
];
