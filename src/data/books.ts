export type Lang = 'en' | 'bm';

export type SortOption = 'featured' | 'title' | 'author';

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  categoryBm: string;
  cover: string;
  shortDesc: Record<Lang, string>;
  fullDesc: Record<Lang, string>;
  takeaways: Record<Lang, string[]>;
}

export const CATEGORIES = [
  'All',
  'Productivity',
  'Finance',
  'Focus',
  'Design',
  'Strategy',
  'Minimalism',
] as const;

export const BOOKS: Book[] = [
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Productivity',
    categoryBm: 'Produktiviti',
    cover: '/images/atomic-habits.jpg',
    shortDesc: {
      en: 'A practical framework for building good habits and breaking bad ones through tiny, 1% daily improvements.',
      bm: 'Panduan praktikal membina tabiat positif dan menghentikan tabiat buruk melalui penambahbaikan kecil 1% setiap hari.',
    },
    fullDesc: {
      en: 'James Clear explains why lasting change comes from designing systems and environments rather than relying on fleeting motivation. By making good habits obvious, attractive, easy, and satisfying, small actions compound into remarkable results over time.',
      bm: 'James Clear menerangkan mengapa perubahan berkekalan datang daripada membina sistem dan persekitaran yang betul berbanding bergantung pada motivasi sementara. Tindakan kecil yang diulang secara konsisten akan berganda menjadi hasil luar biasa.',
    },
    takeaways: {
      en: [
        'Focus on daily systems instead of obsessing over distant goals.',
        'Use the 2-Minute Rule to make starting any new habit effortless.',
        'Redesign your physical environment to cue positive behaviors.',
      ],
      bm: [
        'Fokus pada sistem harian berbanding hanya mengejar matlamat akhir.',
        'Gunakan Peraturan 2 Minit untuk memulakan tabiat baharu tanpa tekanan.',
        'Susun semula persekitaran anda agar tabiat baik lebih mudah dilakukan.',
      ],
    },
  },
  {
    id: 'psychology-of-money',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'Finance',
    categoryBm: 'Kewangan',
    cover: '/images/psychology-of-money.jpg',
    shortDesc: {
      en: 'Timeless lessons on wealth, greed, and happiness—showing why financial success is driven by behavior, not spreadsheets.',
      bm: 'Pengajaran abadi tentang kekayaan dan kebahagiaan—membuktikan kejayaan kewangan dipacu oleh tingkah laku, bukan sekadar angka.',
    },
    fullDesc: {
      en: 'Through 19 short, story-driven chapters, Morgan Housel explores the strange ways people think about money. He demonstrates how patience, humility, and emotional discipline matter far more than technical formulas or market forecasts.',
      bm: 'Melalui 19 bab ringkas berasaskan kisah benar, Morgan Housel mengupas cara manusia berfikir tentang wang. Kesabaran, sikap sederhana, dan disiplin emosi jauh lebih penting daripada formula teknikal semata-mata.',
    },
    takeaways: {
      en: [
        'Doing well with money depends more on behavior than intelligence.',
        'True wealth is what you do not spend—giving you control over your time.',
        'Leave room for error in every long-term financial plan.',
      ],
      bm: [
        'Mengurus wang dengan baik lebih bergantung pada tingkah laku berbanding kepintaran.',
        'Kekayaan sebenar memberi anda kawalan penuh terhadap masa anda.',
        'Sentiasa sediakan ruang keselamatan dalam setiap perancangan kewangan.',
      ],
    },
  },
  {
    id: 'deep-work',
    title: 'Deep Work',
    author: 'Cal Newport',
    category: 'Focus',
    categoryBm: 'Fokus',
    cover: '/images/deep-work.jpg',
    shortDesc: {
      en: 'Rules for focused success in a distracted world—how to protect your attention and produce high-value work.',
      bm: 'Strategi mengekalkan fokus mendalam dalam dunia penuh gangguan untuk menghasilkan kerja berkualiti tinggi.',
    },
    fullDesc: {
      en: 'Cal Newport argues that the ability to concentrate without distraction is becoming increasingly rare and valuable. He shares concrete scheduling rituals—like time-blocking and digital minimalism—to replace shallow busywork with meaningful output.',
      bm: 'Cal Newport menghuraikan bahawa keupayaan untuk fokus tanpa gangguan semakin jarang dan sangat bernilai. Beliau berkongsi rutin jadual kerja dan pengurusan masa untuk menggantikan kerja remeh dengan hasil bermakna.',
    },
    takeaways: {
      en: [
        'Schedule dedicated 60–90 minute distraction-free work blocks.',
        'Separate shallow admin tasks from high-leverage deep work.',
        'Adopt a clear end-of-day shutdown ritual to recharge.',
      ],
      bm: [
        'Jadualkan blok masa 60–90 minit khusus tanpa sebarang gangguan notifikasi.',
        'Asingkan tugasan pentadbiran ringan daripada kerja fokus berimpak tinggi.',
        'Amalkan rutin penutup harian agar minda dapat berehat sepenuhnya.',
      ],
    },
  },
  {
    id: 'design-everyday-things',
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    category: 'Design',
    categoryBm: 'Reka Bentuk',
    cover: '/images/design-everyday-things.jpg',
    shortDesc: {
      en: 'The foundational primer on human-centered design—explaining why intuitive products delight users while poor design frustrates.',
      bm: 'Buku asas reka bentuk berpusatkan manusia—menerangkan mengapa produk intuitif menggembirakan pengguna.',
    },
    fullDesc: {
      en: 'Cognitive scientist Don Norman reveals the psychology behind everyday objects, from doors to digital interfaces. Understanding affordances, signifiers, and feedback loops transforms how creators, founders, and designers build user experiences.',
      bm: 'Saintis kognitif Don Norman mendedahkan psikologi di sebalik objek harian dan antaramuka digital. Memahami isyarat visual dan maklum balas membantu pereka mencipta pengalaman pengguna yang lancar.',
    },
    takeaways: {
      en: [
        'Good design communicates how an object works without instructions.',
        'User errors are usually design flaws, not human carelessness.',
        'Clear visual signifiers and immediate feedback build user trust.',
      ],
      bm: [
        'Reka bentuk yang baik menerangkan fungsinya tanpa memerlukan manual panjang.',
        'Kesilapan pengguna sering berpunca daripada reka bentuk yang mengelirukan.',
        'Isyarat visual yang jelas dan maklum balas pantas membina keyakinan pengguna.',
      ],
    },
  },
  {
    id: 'zero-to-one',
    title: 'Zero to One',
    author: 'Peter Thiel',
    category: 'Strategy',
    categoryBm: 'Strategi',
    cover: '/images/zero-to-one.jpg',
    shortDesc: {
      en: 'Contrarian notes on startups and building the future—creating genuinely new value instead of copying existing markets.',
      bm: 'Catatan strategi membina perniagaan baharu—mencipta nilai unik berbanding bersaing dalam pasaran sedia ada.',
    },
    fullDesc: {
      en: 'Drawing on lessons from PayPal, Palantir, and early-stage investing, Peter Thiel challenges conventional business wisdom. He explains why bold innovation—moving from 0 to 1—beats incremental competition from 1 to n.',
      bm: 'Berdasarkan pengalaman membangunkan syarikat teknologi utama, Peter Thiel mencabar pemikiran perniagaan konvensional. Beliau menerangkan mengapa inovasi baharu dari 0 ke 1 jauh lebih bernilai daripada meniru pesaing.',
    },
    takeaways: {
      en: [
        'Build something 10x better rather than competing in crowded markets.',
        'Start by dominating a small, specific niche before expanding.',
        'Strong distribution and clarity of purpose matter as much as product.',
      ],
      bm: [
        'Cipta penyelesaian yang jauh lebih baik daripada bersaing dalam pasaran sesak.',
        'Mulakan dengan menguasai satu segmen kecil yang khusus sebelum berkembang.',
        'Strategi pengedaran dan visi yang jelas sama penting dengan kualiti produk.',
      ],
    },
  },
  {
    id: 'essentialism',
    title: 'Essentialism',
    author: 'Greg McKeown',
    category: 'Minimalism',
    categoryBm: 'Minimalisme',
    cover: '/images/essentialism.jpg',
    shortDesc: {
      en: 'The disciplined pursuit of less—learning to filter out noise and invest your energy only in what truly matters.',
      bm: 'Seni memilih perkara paling penting—menapis kesibukan tidak perlu untuk memberi tumpuan kepada keutamaan sebenar.',
    },
    fullDesc: {
      en: 'Greg McKeown offers a systematic approach to reclaiming control over your choices. Instead of trying to do everything, Essentialism teaches you how to discern the vital few priorities from the trivial many.',
      bm: 'Greg McKeown menawarkan pendekatan sistematik untuk mengawal semula pilihan hidup dan kerjaya. Daripada cuba melakukan semua perkara, anda belajar mengenal pasti keutamaan yang membawa impak terbesar.',
    },
    takeaways: {
      en: [
        'If it is not a clear yes, then it is a clear no.',
        'Eliminate non-essential commitments to protect your best work.',
        'Trade short-term busyness for deliberate, meaningful progress.',
      ],
      bm: [
        'Jika sesuatu peluang bukan jawapan "ya" yang pasti, jadikan ia "tidak".',
        'Singkirkan komitmen tidak penting demi melindungi kualiti kerja utama.',
        'Gantikan kesibukan sementara dengan kemajuan yang terancang.',
      ],
    },
  },
];

export const I18N = {
  en: {
    navCatalog: 'Collection',
    navAbout: 'About',
    btnSaved: 'Reading List',
    heroBadge: 'Executive & Minimalist Reading Library',
    heroTitle: 'Essential books for clarity, craft, and long-term thinking.',
    heroSubtitle:
      'A curated digital bookstore featuring timeless non-fiction across strategy, finance, design, and deep focus—crafted for thoughtful readers.',
    heroCtaPrimary: 'Explore Collection',
    heroImageCaption: 'Editorial Non-Fiction Selection',
    heroImageSubcaption: '6 Curated Titles',
    sortFeatured: 'Featured',
    sortTitle: 'Title (A–Z)',
    sortAuthor: 'Author (A–Z)',
    emptyTitle: 'No matching books found',
    emptyDesc: 'Try clearing your search keyword or switching to another category.',
    btnReset: 'Reset Filters',
    affiliateDisclosure: 'As an Amazon Associate, I earn from qualifying purchases.',
    footerAbout: 'About',
    footerPrivacy: 'Privacy Policy',
    modalTakeaways: 'Key Takeaways',
    btnBuyAmazon: 'Check Price on Amazon',
    btnSaveBook: 'Save to Reading List',
    btnSavedBook: 'Saved in Reading List',
    drawerTitle: 'Your Reading List',
    btnCopySaved: 'Copy Reading List',
    btnClear: 'Clear',
    searchPlaceholder: 'Search books, authors, or topics...',
    allCategory: 'All',
    viewDetails: 'Details',
    buyAmazonShort: 'Amazon',
    savedEmpty:
      'Your reading list is empty. Bookmark books you want to explore later.',
    booksLabel: 'books',
    bookLabel: 'book',
    aboutModalTitle: 'About Folio Curated Press',
    aboutModalParagraphs: [
      'Folio Curated Press is an independent digital bookstore and reading guide dedicated to timeless non-fiction across productivity, personal finance, deep focus, human-centered design, strategy, and essentialism.',
      'Rather than overwhelming readers with endless catalogs, we handpick foundational titles and summarize their core ideas and practical takeaways so you can choose your next read with clarity.',
      'Affiliate Disclosure: Folio participates in the Amazon Services LLC Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com. As an Amazon Associate, we earn from qualifying purchases at no additional cost to you.',
    ],
    privacyModalTitle: 'Privacy Policy',
    privacyModalParagraphs: [
      'Your privacy is important to us. Folio Curated Press operates as a lightweight reading library and does not require account registration, collect personal profiles, or sell visitor data to third parties.',
      'Local Browser Storage: Preferences such as your selected display language and saved Reading List bookmarks are stored locally in your browser (localStorage) solely to preserve your reading experience across visits.',
      'External Affiliate Links & Cookies: When you click a link to check prices or purchase a book on Amazon, you will be redirected to Amazon.com. Amazon and its advertising partners may use cookies or tracking technologies in accordance with Amazon’s Privacy Notice to record qualifying referrals.',
      'Policy Updates: We may update this Privacy Policy periodically to reflect improvements to the site or applicable legal requirements.',
    ],
    closeLabel: 'Close',
  },
  bm: {
    navCatalog: 'Koleksi Buku',
    navAbout: 'Tentang Kami',
    btnSaved: 'Senarai Bacaan',
    heroBadge: 'Perpustakaan Digital Korporat & Minimalis',
    heroTitle:
      'Buku pilihan untuk kejelasan minda, strategi, dan pemikiran jangka panjang.',
    heroSubtitle:
      'Kedai buku digital kurasi khas menghimpunkan naskhah bukan fiksyen terbaik dalam strategi, kewangan, reka bentuk, dan fokus untuk pembaca yang teliti.',
    heroCtaPrimary: 'Terokai Koleksi',
    heroImageCaption: 'Pilihan Naskhah Bukan Fiksyen',
    heroImageSubcaption: '6 Tajuk Pilihan',
    sortFeatured: 'Pilihan Utama',
    sortTitle: 'Tajuk (A–Z)',
    sortAuthor: 'Penulis (A–Z)',
    emptyTitle: 'Tiada buku yang sepadan ditemui',
    emptyDesc:
      'Cuba padam kata kunci carian atau tukar kategori pilihan anda.',
    btnReset: 'Set Semula Penapis',
    affiliateDisclosure:
      'Sebagai Amazon Associate, saya memperoleh pendapatan daripada pembelian yang layak.',
    footerAbout: 'Tentang Kami',
    footerPrivacy: 'Dasar Privasi',
    modalTakeaways: 'Intipati Utama',
    btnBuyAmazon: 'Semak Harga di Amazon',
    btnSaveBook: 'Simpan ke Senarai Bacaan',
    btnSavedBook: 'Disimpan dalam Senarai',
    drawerTitle: 'Senarai Bacaan Anda',
    btnCopySaved: 'Salin Senarai Bacaan',
    btnClear: 'Kosongkan',
    searchPlaceholder: 'Cari buku, penulis, atau topik...',
    allCategory: 'Semua',
    viewDetails: 'Butiran',
    buyAmazonShort: 'Amazon',
    savedEmpty:
      'Senarai bacaan anda masih kosong. Tandakan buku yang ingin diterokai kemudian.',
    booksLabel: 'buku',
    bookLabel: 'buku',
    aboutModalTitle: 'Tentang Folio Curated Press',
    aboutModalParagraphs: [
      'Folio Curated Press ialah kedai buku digital dan panduan bacaan bebas yang menghimpunkan naskhah bukan fiksyen terbaik dalam bidang produktiviti, kewangan peribadi, fokus mendalam, reka bentuk berpusatkan manusia, strategi, dan minimalisme.',
      'Daripada menyenaraikan ribuan tajuk secara rawak, kami memilih buku asas yang terbukti bernilai dan meringkaskan intipati utamanya supaya anda boleh memilih bahan bacaan seterusnya dengan yakin.',
      'Penafian Afiliasi: Folio menyertai Program Amazon Services LLC Associates, iaitu program pengiklanan afiliasi yang membolehkan laman web memperoleh komisen melalui pautan ke Amazon.com. Sebagai Amazon Associate, kami memperoleh pendapatan daripada pembelian yang layak tanpa sebarang kos tambahan kepada anda.',
    ],
    privacyModalTitle: 'Dasar Privasi',
    privacyModalParagraphs: [
      'Privasi anda amat kami hargai. Folio Curated Press berfungsi sebagai perpustakaan bacaan ringkas yang tidak memerlukan pendaftaran akaun, tidak mengumpul profil peribadi, dan tidak menjual data pelawat kepada pihak ketiga.',
      'Storan Pelayar Tempatan: Tetapan seperti bahasa paparan dan buku yang disimpan dalam Senarai Bacaan anda hanya disimpan secara tempatan dalam pelayar anda (localStorage) bagi memudahkan lawatan anda seterusnya.',
      'Pautan Luar & Kuki Afiliasi: Apabila anda mengklik pautan untuk menyemak harga atau membeli buku di Amazon, anda akan dibawa ke Amazon.com. Amazon dan rakan pengiklanannya mungkin menggunakan kuki mengikut Notis Privasi Amazon untuk merekodkan rujukan pembelian yang layak.',
      'Kemas Kini Dasar: Kami mungkin mengemas kini Dasar Privasi ini dari semasa ke semasa selaras dengan penambahbaikan laman web atau keperluan undang-undang.',
    ],
    closeLabel: 'Tutup',
  },
} as const;
