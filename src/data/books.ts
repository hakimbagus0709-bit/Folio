export type Lang = 'en' | 'bm';

export type SortOption = 'featured' | 'title' | 'author';

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  categoryBm: string;
  cover: string;
  buyUrl: string;
  shortDesc: Record<Lang, string>;
  fullDesc: Record<Lang, string>;
  takeaways: Record<Lang, [string, string, string]>;
  whoShouldRead: Record<Lang, string>;
}

/**
 * Affiliate / Outbound Storefront Link Configuration
 * Replace each book's Barnes & Noble URL with your Impact.com tracking link once approved.
 */
export const BOOK_BUY_URLS: Record<string, string> = {
  'atomic-habits': 'https://www.barnesandnoble.com/s/Atomic+Habits+James+Clear',
  'getting-things-done':
    'https://www.barnesandnoble.com/s/Getting+Things+Done+David+Allen',
  'psychology-of-money':
    'https://www.barnesandnoble.com/s/The+Psychology+of+Money+Morgan+Housel',
  'simple-path-to-wealth':
    'https://www.barnesandnoble.com/s/The+Simple+Path+to+Wealth+JL+Collins',
  'deep-work': 'https://www.barnesandnoble.com/s/Deep+Work+Cal+Newport',
  'stolen-focus': 'https://www.barnesandnoble.com/s/Stolen+Focus+Johann+Hari',
  'design-everyday-things':
    'https://www.barnesandnoble.com/s/The+Design+of+Everyday+Things+Don+Norman',
  'dont-make-me-think':
    'https://www.barnesandnoble.com/s/Dont+Make+Me+Think+Steve+Krug',
  'zero-to-one': 'https://www.barnesandnoble.com/s/Zero+to+One+Peter+Thiel',
  'good-strategy-bad-strategy':
    'https://www.barnesandnoble.com/s/Good+Strategy+Bad+Strategy+Richard+Rumelt',
  essentialism: 'https://www.barnesandnoble.com/s/Essentialism+Greg+McKeown',
  'goodbye-things':
    'https://www.barnesandnoble.com/s/Goodbye+Things+Fumio+Sasaki',
};

export const CATEGORIES = [
  'All',
  'Productivity',
  'Finance',
  'Focus',
  'Design',
  'Strategy',
  'Minimalism',
] as const;

export const CATEGORY_LABELS_BM: Record<string, string> = {
  All: 'Semua',
  Productivity: 'Produktiviti',
  Finance: 'Kewangan',
  Focus: 'Fokus',
  Design: 'Reka Bentuk',
  Strategy: 'Strategi',
  Minimalism: 'Minimalisme',
};

export const BOOKS: Book[] = [
  {
    id: 'atomic-habits',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Productivity',
    categoryBm: 'Produktiviti',
    cover: '/images/atomic-habits.jpg',
    buyUrl: BOOK_BUY_URLS['atomic-habits'],
    shortDesc: {
      en: 'A practical framework for building durable habits through small, 1% daily systems rather than fleeting willpower.',
      bm: 'Rangka kerja praktikal membina tabiat berkekalan melalui sistem harian kecil berbanding bergantung pada motivasi sementara.',
    },
    fullDesc: {
      en: 'Most self-improvement literature treats personal change as a test of willpower, urging readers to set bolder ambitions and try harder when routines collapse. James Clear takes a far more architectural view. Drawing on behavioral psychology, neuroscience, and decades of organizational habit research, he demonstrates that lasting transformation rarely arrives through dramatic overnight overhauls. Instead, long-term outcomes are the lagging measure of daily habits quietly compounding in the background, whether toward mastery or gradual drift. Clear organizes behavioral change around four practical laws—making positive cues obvious, rewards attractive, friction minimal, and progress immediately visible—while reversing those levers to dismantle counterproductive routines. Rather than relying on abstract motivation, which fluctuates with fatigue and stress, he teaches readers how to reshape physical workspaces, digital defaults, and social norms so the right action becomes the path of least resistance. By shifting attention from distant goals to repeatable identity-based systems, the book turns personal discipline into a calm, maintainable engineering problem for everyday adult life.',
      bm: 'Kebanyakan buku peningkatan diri menganggap perubahan sebagai ujian keazaman semata-mata. James Clear menawarkan pendekatan yang lebih berstruktur dengan menggabungkan psikologi tingkah laku dan penyelidikan tabiat jangka panjang. Beliau menunjukkan bahawa transformasi sebenar jarang berlaku secara mendadak, sebaliknya terhasil daripada rutin harian yang konsisten. Clear menyusun perubahan tingkah laku melalui empat hukum praktikal iaitu menjadikan petunjuk tabiat jelas, menarik, mudah dimulakan, dan memuaskan. Pembaca diajar menyusun semula ruang kerja, persekitaran fizikal, dan identiti diri agar tindakan yang betul menjadi pilihan paling semula jadi setiap hari.',
    },
    takeaways: {
      en: [
        'Build repeatable daily systems rather than obsessing over distant outcome goals that leave you directionless afterward.',
        'Lower activation energy using the two-minute rule so starting complex habits feels effortless even on low-energy days.',
        'Redesign your physical and digital environment to make constructive cues visible and distractions inconvenient to reach.',
      ],
      bm: [
        'Bina sistem harian yang boleh diulang secara konsisten berbanding hanya menumpukan perhatian kepada matlamat akhir yang jauh.',
        'Kurangkan halangan permulaan menggunakan peraturan dua minit supaya tabiat baharu mudah dimulakan walaupun ketika penat.',
        'Susun semula persekitaran fizikal dan digital agar pencetus tabiat baik sentiasa kelihatan dan gangguan sukar dicapai.',
      ],
    },
    whoShouldRead: {
      en: 'Ideal for professionals, founders, and lifelong learners seeking a grounded, repeatable operating system for personal consistency without burnout, rigid perfectionism, or performative hustle.',
      bm: 'Sesuai untuk golongan profesional, pengasas syarikat, dan pembaca dewasa yang menginginkan sistem konsistensi diri yang praktikal tanpa tekanan melampau.',
    },
  },
  {
    id: 'getting-things-done',
    title: 'Getting Things Done',
    author: 'David Allen',
    category: 'Productivity',
    categoryBm: 'Produktiviti',
    cover: '/src/assets/images/book_getting_things_done_1796387937896.jpg',
    buyUrl: BOOK_BUY_URLS['getting-things-done'],
    shortDesc: {
      en: 'The definitive methodology for clearing mental clutter by capturing, clarifying, and organizing every open commitment.',
      bm: 'Metodologi teras untuk membersihkan beban fikiran dengan menangkap, memperjelas, dan menyusun setiap komitmen kerja.',
    },
    fullDesc: {
      en: 'Cognitive overload rarely stems from having too much work; it comes from holding unclarified commitments in working memory. David Allen’s enduring classic offers a remarkably humane remedy for modern knowledge workers drowning in fragmented messages, meetings, and half-formed obligations. At the heart of the book is a disarmingly simple premise: your mind is designed for having ideas, not for holding them. Allen walks through a five-stage workflow—capture, clarify, organize, reflect, and engage—that moves every open loop out of anxious mental storage and into a trusted external system. What elevates the methodology beyond basic to-do lists is its insistence on defining the exact next physical action required to advance any project, eliminating the vague friction that causes chronic procrastination. Supported by a disciplined weekly review ritual and clear horizon mapping across daily tasks and long-term responsibilities, the framework restores calm executive clarity so you can focus completely on the task directly in front of you without nagging background guilt.',
      bm: 'Beban mental sering berpunca daripada komitmen yang tidak jelas dalam ingatan, bukannya jumlah kerja semata-mata. David Allen memperkenalkan aliran kerja lima langkah untuk memindahkan setiap tugasan dan idea daripada fikiran ke dalam sistem luaran yang boleh dipercayai. Kekuatan utama pendekatan ini terletak pada penentuan tindakan fizikal seterusnya bagi setiap projek serta semakan mingguan yang teratur agar anda dapat bekerja dengan minda yang tenang dan tersusun.',
    },
    takeaways: {
      en: [
        'Externalize every task, obligation, and idea into a single trusted inbox so working memory stays clear for creative thinking.',
        'Translate vague projects into concrete next physical actions to remove ambiguity and prevent stalled work.',
        'Protect a recurring weekly review to recalibrate priorities, clear stale commitments, and maintain confidence in your schedule.',
      ],
      bm: [
        'Pindahkan setiap tugasan dan idea ke dalam satu sistem luaran yang dipercayai supaya minda kekal lapang untuk berfikir.',
        'Tukarkan projek yang kabur kepada tindakan fizikal seterusnya yang jelas bagi mengelakkan kerja tertangguh.',
        'Tetapkan rutin semakan mingguan untuk menyelaraskan keutamaan dan membersihkan komitmen yang tidak lagi relevan.',
      ],
    },
    whoShouldRead: {
      en: 'Essential for managers, executives, consultants, and busy practitioners juggling competing projects who want calm, reliable control over complex professional and personal responsibilities.',
      bm: 'Sangat sesuai untuk pengurus, eksekutif, perunding, dan pekerja berpengetahuan yang mengurus pelbagai projek serentak.',
    },
  },
  {
    id: 'psychology-of-money',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'Finance',
    categoryBm: 'Kewangan',
    cover: '/images/psychology-of-money.jpg',
    buyUrl: BOOK_BUY_URLS['psychology-of-money'],
    shortDesc: {
      en: 'Nineteen lucid essays revealing why long-term financial security depends far more on temperament than technical formulas.',
      bm: 'Sembilan belas esei bernas yang membuktikan kestabilan kewangan jangka panjang lebih bergantung pada sikap berbanding formula rumit.',
    },
    fullDesc: {
      en: 'Finance is usually taught as a math-heavy discipline governed by spreadsheets, valuation models, and precise risk formulas. Morgan Housel dismantles that illusion through nineteen concise, deeply readable stories showing how real-world money decisions happen around kitchen tables, inside boardrooms, and during emotional market swings. Every person carries an idiosyncratic history shaped by the economic era they happened to experience, which explains why rational calculations rarely settle financial debates. Housel explores the quiet power of compounding, the stark difference between appearing wealthy and preserving true autonomy, and why avoiding catastrophic mistakes matters infinitely more than chasing peak returns. Rather than prescribing a rigid portfolio formula, he examines the psychological traits that sustain wealth over decades: humility during booms, patience through downturns, respect for unseen luck and risk, and knowing when you already have enough. Reading it feels less like attending a finance lecture and more like gaining seasoned perspective on time, risk, and peace of mind.',
      bm: 'Bidang kewangan sering diajar seperti subjek matematik penuh jadual dan model penilaian. Morgan Housel memecahkan tanggapan itu melalui sembilan belas kisah ringkas yang menunjukkan bagaimana keputusan wang sebenar dipengaruhi oleh sejarah peribadi, ego, dan ketahanan emosi. Beliau menekankan kuasa faedah berganda, perbezaan antara kelihatan kaya dengan memiliki kebebasan masa, serta kepentingan merancang ruang keselamatan dalam setiap pelan kewangan.',
    },
    takeaways: {
      en: [
        'Financial outcomes depend more on emotional discipline, patience, and behavior under stress than on technical brilliance.',
        'True wealth is the unspent capital that buys independence and control over how you spend your own time.',
        'Always build a generous margin of safety into plans so inevitable surprises never force you out of long-term compounding.',
      ],
      bm: [
        'Kejayaan kewangan lebih bergantung pada disiplin emosi dan kesabaran berbanding kepintaran teknikal semata-mata.',
        'Kekayaan sebenar ialah aset yang disimpan untuk memberi anda kebebasan mengawal masa sendiri.',
        'Sentiasa bina ruang keselamatan dalam perancangan agar kejutan ekonomi tidak memusnahkan pelaburan jangka panjang.',
      ],
    },
    whoShouldRead: {
      en: 'Recommended for adult earners, long-term savers, and investors seeking healthier financial judgment, realistic expectations, and calmer perspective during inevitable periods of market volatility.',
      bm: 'Disyorkan untuk pembaca dewasa, penyimpan jangka panjang, dan pelabur yang ingin membina pertimbangan kewangan yang matang dan tenang.',
    },
  },
  {
    id: 'simple-path-to-wealth',
    title: 'The Simple Path to Wealth',
    author: 'JL Collins',
    category: 'Finance',
    categoryBm: 'Kewangan',
    cover: '/src/assets/images/book_simple_path_wealth_1796387937927.jpg',
    buyUrl: BOOK_BUY_URLS['simple-path-to-wealth'],
    shortDesc: {
      en: 'A plainspoken guide to low-cost index investing, debt avoidance, and building durable financial independence.',
      bm: 'Panduan jelas tentang pelaburan indeks berkos rendah, pengelakan hutang, dan pembinaan kebebasan kewangan.',
    },
    fullDesc: {
      en: 'Wall Street thrives on convincing ordinary savers that investing must be intricate, opaque, and constantly adjusted. JL Collins cuts straight through industry jargon with refreshing clarity, making a rigorous case for why simplicity consistently outperforms complexity over multi-decade horizons. Originally written as a series of candid letters on personal finance, the book lays out a clear three-part philosophy: live below your means, avoid consumer debt ruthlessly, and direct surplus savings steadily into broad, low-fee index funds. Collins demystifies stock market downturns by reframing volatility not as permanent loss, but as the natural toll paid for long-term wealth creation. He explains asset allocation, wealth preservation stages, tax-advantaged accounts, and sustainable withdrawal principles without relying on speculative stock picking, complex derivatives, or predictive market timing. Even seasoned readers already familiar with personal finance will appreciate the book’s calm conviction, historical grounding, and practical blueprint for separating genuine financial independence from costly lifestyle inflation and unnecessary financial stress.',
      bm: 'Industri kewangan sering membuatkan pelaburan kelihatan rumit agar orang ramai bergantung pada produk mahal. JL Collins membentangkan pendekatan yang terus terang iaitu berbelanja di bawah kemampuan, menjauhi hutang pengguna, dan melabur secara konsisten dalam dana indeks berkos rendah. Beliau turut menerangkan cara menghadapi turun naik pasaran dengan tenang tanpa terpengaruh oleh spekulasi jangka pendek.',
    },
    takeaways: {
      en: [
        'High investment fees quietly erode compounding; broad, low-cost index funds capture market growth without unnecessary complexity.',
        'Eliminating high-interest debt and keeping fixed living costs modest accelerates financial resilience faster than chasing risky returns.',
        'Market downturns are normal features of long-term investing—staying invested through volatility is essential for capturing recovery.',
      ],
      bm: [
        'Yuran pelaburan yang tinggi menghakis pulangan jangka panjang; dana indeks berkos rendah menawarkan pertumbuhan yang lebih cekap.',
        'Menghapuskan hutang berfaedah tinggi dan mengawal gaya hidup mempercepatkan daya tahan kewangan berbanding mengejar pulangan berisiko.',
        'Kejatuhan pasaran adalah kitaran biasa; kekal melabur dengan tenang adalah kunci menuai pemulihan jangka panjang.',
      ],
    },
    whoShouldRead: {
      en: 'Built for working adults, mid-career professionals, and households who want a transparent, low-maintenance strategy for long-term wealth building and lasting peace of mind.',
      bm: 'Direka untuk pekerja dewasa, golongan profesional, dan isi rumah yang mahukan pelan kewangan jangka panjang yang telus dan mudah diurus.',
    },
  },
  {
    id: 'deep-work',
    title: 'Deep Work',
    author: 'Cal Newport',
    category: 'Focus',
    categoryBm: 'Fokus',
    cover: '/images/deep-work.jpg',
    buyUrl: BOOK_BUY_URLS['deep-work'],
    shortDesc: {
      en: 'A persuasive blueprint for protecting uninterrupted concentration and producing rare, high-value intellectual work.',
      bm: 'Pelan terperinci untuk melindungi tumpuan tanpa gangguan dan menghasilkan kerja intelektual yang bernilai tinggi.',
    },
    fullDesc: {
      en: 'Modern knowledge work often confuses visible responsiveness with meaningful contribution. Cal Newport argues that constant inbox checking, chat notifications, and fragmented calendars quietly erode our cognitive capacity to master difficult skills or produce original work. In a workplace economy increasingly polarized between automation and high-skill synthesis, the ability to concentrate deeply without distraction has become both rare and exceptionally valuable. Dividing the book into persuasive economic theory and concrete daily practice, Newport demonstrates how attention residue degrades output every time we glance at a screen mid-task. Rather than offering vague tips to try harder, he prescribes deliberate operational structures: rhythmic time-blocking, choosing a clear scheduling philosophy suited to your career obligations, embracing productive boredom away from glowing screens, quitting low-value social feeds, and enforcing strict end-of-day shutdown rituals. The result is not merely higher output, but a deeper sense of craft, intellectual momentum, and calm satisfaction in daily work.',
      bm: 'Budaya kerja moden sering keliru antara kelihatan sentiasa aktif dengan menghasilkan impak sebenar. Cal Newport menegaskan bahawa semakan e-mel berterusan dan jadual yang terpecah menghakis keupayaan otak untuk berfikir secara mendalam. Beliau berkongsi kaedah penjadualan blok masa, latihan menjauhi gangguan digital, dan rutin penutup kerja harian supaya pembaca mampu menghasilkan kerja berkualiti tinggi sambil menikmati kepuasan berkarya.',
    },
    takeaways: {
      en: [
        'Every quick task switch leaves attention residue that lowers cognitive performance long after you return to demanding work.',
        'Protect dedicated 60-to-90-minute focus blocks on your calendar and group shallow administrative tasks into bounded batches.',
        'Maintain a strict evening shutdown ritual so your mind recovers completely rather than staying tethered to ambient work stress.',
      ],
      bm: [
        'Setiap pertukaran tugasan yang kerap meninggalkan sisa gangguan perhatian yang merendahkan kualiti pemikiran mendalam.',
        'Lindungi blok fokus khusus selama 60 hingga 90 minit dalam jadual dan kumpulkan tugasan pentadbiran dalam satu sesi berasingan.',
        'Amalkan rutin penutup kerja pada waktu petang agar minda dapat berehat sepenuhnya daripada tekanan kerja berterusan.',
      ],
    },
    whoShouldRead: {
      en: 'Valuable for writers, engineers, researchers, analysts, and executives whose best work requires sustained problem-solving, deliberate skill acquisition, and original thought.',
      bm: 'Sangat bermanfaat untuk penulis, jurutera, penyelidik, penganalisis, dan eksekutif yang bergantung pada pemikiran mendalam.',
    },
  },
  {
    id: 'stolen-focus',
    title: 'Stolen Focus',
    author: 'Johann Hari',
    category: 'Focus',
    categoryBm: 'Fokus',
    cover: '/src/assets/images/book_stolen_focus_1796387938594.jpg',
    buyUrl: BOOK_BUY_URLS['stolen-focus'],
    shortDesc: {
      en: 'An investigative examination of why collective attention is fracturing—and how environment, sleep, and tech shape focus.',
      bm: 'Kajian mendalam tentang punca kemerosotan fokus moden serta peranan tidur, persekitaran, dan teknologi terhadap tumpuan kita.',
    },
    fullDesc: {
      en: 'When people struggle to read a single chapter without reaching for a phone, they usually blame personal weakness. Johann Hari spent three years interviewing cognitive scientists, sleep researchers, psychologists, and former technology insiders to challenge that comforting narrative. Stolen Focus investigates twelve intertwined forces eroding human attention—from algorithmic engagement loops engineered to capture eyeballs, to chronic sleep deprivation, rapid context switching, relentless information velocity, and rising workplace stress. What makes the book compelling is its refusal to reduce a systemic crisis to individual digital detox hacks. While Hari documents practical personal habits—like locking distracting devices away, reclaiming slow immersive reading, and protecting restorative sleep—he equally highlights why thoughtful boundaries around work pace, physical rest, environmental noise, and information overload matter so deeply. Written with journalistic clarity, narrative pace, and genuine empathy, the book reframes sustained attention not as a minor productivity quirk, but as the essential foundation of deep comprehension, independent reasoning, and meaningful adult life.',
      bm: 'Apabila kita sukar membaca buku tanpa memeriksa telefon, kita sering menyalahkan kelemahan diri sendiri. Johann Hari menemu bual saintis kognitif dan pakar tidur selama tiga tahun untuk membongkar dua belas punca sebenar krisis tumpuan manusia, termasuk algoritma platform digital, kekurangan tidur, dan tekanan hidup moden. Buku ini mengajak pembaca melihat perhatian sebagai aset berharga yang perlu dilindungi secara sedar.',
    },
    takeaways: {
      en: [
        'Chronic distraction is driven as much by sleep debt, stress, and engineered digital environments as by personal habits.',
        'Rebuilding sustained reading stamina requires deliberate periods away from rapid-scroll feeds and constant notifications.',
        'Protecting deep sleep and slower unscheduled thinking time restores creativity, emotional regulation, and long-term memory.',
      ],
      bm: [
        'Gangguan fokus bukan sekadar kelemahan peribadi, tetapi turut dipacu oleh kurang tidur, tekanan, dan reka bentuk persekitaran digital.',
        'Memulihkan daya tumpuan membaca memerlukan masa khusus yang bebas daripada suapan maklumat pantas dan notifikasi.',
        'Tidur yang mencukupi serta ruang berfikir yang tenang mengembalikan daya kreativiti dan kestabilan emosi.',
      ],
    },
    whoShouldRead: {
      en: 'Thought-provoking for leaders, educators, creatives, and everyday readers seeking to understand and reclaim sustained attention and slower reflection in an always-connected world.',
      bm: 'Sangat relevan untuk pemimpin, pendidik, penggiat kreatif, dan pembaca dewasa yang ingin memulihkan tumpuan dalam dunia serba terhubung.',
    },
  },
  {
    id: 'design-everyday-things',
    title: 'The Design of Everyday Things',
    author: 'Don Norman',
    category: 'Design',
    categoryBm: 'Reka Bentuk',
    cover: '/images/design-everyday-things.jpg',
    buyUrl: BOOK_BUY_URLS['design-everyday-things'],
    shortDesc: {
      en: 'The foundational primer on human-centered design—explaining why intuitive objects empower people while bad design frustrates.',
      bm: 'Buku asas reka bentuk berpusatkan manusia yang menerangkan mengapa produk intuitif memudahkan pengguna manakala reka bentuk lemah mengelirukan.',
    },
    fullDesc: {
      en: 'Have you ever pushed a door clearly meant to be pulled and briefly felt foolish? Cognitive scientist Don Norman argues the fault almost never lies with you—it lies with poor design. Through everyday objects like light switches, stovetops, thermostats, medical controls, and digital interfaces, Norman introduces the timeless vocabulary of human-centered design: affordances, signifiers, constraints, natural mappings, conceptual models, and immediate feedback loops. When an artifact aligns with human psychology and intuitive expectations, no instruction manual is needed; when it violates them, even attentive experts make predictable mistakes under pressure. Updated for modern software, connected devices, and physical systems alike, the book emphasizes iterative observation, rapid prototyping, and field testing over aesthetic ego. Rather than designing purely to impress peers in a portfolio showcase, Norman urges builders to study how real people behave under ordinary fatigue, haste, and distraction. Decades after its debut, it remains the single clearest lens for evaluating why everyday products feel effortless or deeply infuriating.',
      bm: 'Saintis kognitif Don Norman menunjukkan bahawa kesilapan pengguna ketika mengendalikan pintu, suis, atau antaramuka digital hampir selalu berpunca daripada kelemahan reka bentuk. Beliau memperkenalkan konsep asas seperti isyarat visual, pemetaan semula jadi, kekangan, dan maklum balas pantas. Buku ini mengajar pereka dan pembina produk agar mengutamakan model mental pengguna sebenar berbanding sekadar mengejar rupa luaran.',
    },
    takeaways: {
      en: [
        'Intuitive products communicate possible actions clearly through visible signifiers and natural physical or spatial mappings.',
        'Treat recurring user mistakes as diagnostic design flaws rather than blaming human carelessness.',
        'Immediate, unambiguous feedback builds user confidence and prevents small misunderstandings from escalating into errors.',
      ],
      bm: [
        'Produk yang intuitif menyampaikan cara penggunaannya secara jelas melalui isyarat visual dan pemetaan yang semula jadi.',
        'Anggap kesilapan pengguna yang berulang sebagai petunjuk kelemahan reka bentuk, bukannya kecuaian manusia.',
        'Maklum balas yang pantas dan jelas membina keyakinan pengguna serta mengelakkan kesilapan berulang.',
      ],
    },
    whoShouldRead: {
      en: 'Indispensable for product designers, software engineers, industrial architects, and startup founders who want to build tools and experiences people understand instinctively.',
      bm: 'Bacaan wajib untuk pereka produk, jurutera perisian, arkitek, dan pengasas yang mahu membina produk yang mudah difahami secara semula jadi.',
    },
  },
  {
    id: 'dont-make-me-think',
    title: "Don't Make Me Think",
    author: 'Steve Krug',
    category: 'Design',
    categoryBm: 'Reka Bentuk',
    cover: '/src/assets/images/book_dont_make_me_think_1796387938620.jpg',
    buyUrl: BOOK_BUY_URLS['dont-make-me-think'],
    shortDesc: {
      en: 'A crisp, practical handbook on web usability—showing how clarity, hierarchy, and restraint make interfaces effortless.',
      bm: 'Buku panduan praktikal kebolehgunaan web yang menekankan kejelasan, hierarki visual, dan kesederhanaan antaramuka.',
    },
    fullDesc: {
      en: 'Most teams design digital interfaces as though visitors will pause, read every paragraph, and admire the navigation architecture carefully. Steve Krug dismantles that assumption with sharp wit and hard-won usability evidence: real people scan pages quickly, choose the first plausible option, and leave immediately when confused. His overarching law—don’t make the user think—means eliminating needless question marks, clever but vague labels, and visual clutter that compete for attention. Across brief, illustrated chapters, Krug explains how conventions speed comprehension, why concise copy outperforms dense prose online, how mobile layouts demand ruthless prioritization, and how teams can uncover major friction points through lightweight, low-cost usability testing with just a handful of participants. Unlike encyclopedic design textbooks that gather dust on office shelves, this slim, actionable volume delivers immediate editorial clarity you can apply to any website, publication, or digital storefront within an afternoon. It champions genuine respect for the reader’s limited time above ornamental cleverness.',
      bm: 'Kebanyakan pasukan membina laman web dengan andaian pelawat akan membaca setiap perkataan dengan teliti. Steve Krug membuktikan bahawa pengguna sebenarnya mengimbas skrin dengan pantas dan terus meninggalkan laman yang mengelirukan. Beliau menerangkan kepentingan konvensyen visual yang jelas, teks ringkas, dan ujian kebolehgunaan berskala kecil yang boleh dilakukan oleh mana-mana pasukan produk dalam masa singkat.',
    },
    takeaways: {
      en: [
        'Users scan interfaces rather than reading word for word—strong visual hierarchy and clear headings guide action instantly.',
        'Rely on familiar navigation conventions and plain-language labels instead of forcing visitors to decode clever jargon.',
        'Small, frequent usability tests with a few real observers reveal critical friction far faster than internal team debates.',
      ],
      bm: [
        'Pengguna mengimbas laman secara pantas; hierarki visual yang kukuh dan tajuk yang jelas membantu mereka bertindak serta-merta.',
        'Gunakan konvensyen navigasi yang lazim serta label bahasa mudah berbanding istilah kreatif yang mengelirukan.',
        'Ujian kebolehgunaan ringkas bersama beberapa pemerhati sebenar jauh lebih berkesan daripada perdebatan dalaman yang panjang.',
      ],
    },
    whoShouldRead: {
      en: 'Essential for UX practitioners, web editors, product managers, and entrepreneurs building digital products, publications, or online storefronts focused on clarity and ease.',
      bm: 'Amat berguna untuk penggiat UX, editor web, pengurus produk, dan usahawan yang membangunkan laman web atau platform digital.',
    },
  },
  {
    id: 'zero-to-one',
    title: 'Zero to One',
    author: 'Peter Thiel',
    category: 'Strategy',
    categoryBm: 'Strategi',
    cover: '/images/zero-to-one.jpg',
    buyUrl: BOOK_BUY_URLS['zero-to-one'],
    shortDesc: {
      en: 'Contrarian essays on creating genuine technological and commercial value rather than imitating crowded markets.',
      bm: 'Esei strategi tentang penciptaan nilai baharu yang tulen berbanding bersaing dalam pasaran sedia ada yang sesak.',
    },
    fullDesc: {
      en: 'Progress comes in two distinct forms: horizontal expansion—copying what already works from one to many—and vertical innovation, creating something genuinely new from zero to one. Drawing on hard operational lessons from building PayPal, Palantir, and backing early technology ventures, Peter Thiel challenges conventional business orthodoxies that celebrate fierce head-to-head competition. In Thiel’s framework, cutthroat rivalry erodes profit margins, encourages short-term imitation, and narrows strategic vision, whereas enduring companies succeed by solving an overlooked problem dramatically better than existing alternatives. Rather than encouraging reckless disruption, the book stresses seven disciplined foundational questions about engineering breakthroughs, market timing, durable competitive moats, founding team culture, and distribution channels. Even technically superior products routinely fail when builders ignore how tangible value actually reaches customers. Concise, demanding, and deliberately provocative, Zero to One invites strategists, founders, and thoughtful operators to look beyond incremental industry trends, examine neglected structural truths, question fragile assumptions, and commit to long-term craftsmanship rather than chasing crowded, short-lived market consensus.',
      bm: 'Kemajuan perniagaan terbahagi kepada dua bentuk iaitu meniru model sedia ada atau mencipta sesuatu yang benar-benar baharu dari sifar ke satu. Berdasarkan pengalaman membina syarikat teknologi utama, Peter Thiel mencabar pandangan lazim yang mengagungkan persaingan sengit. Beliau menerangkan tujuh soalan asas tentang kelebihan teknologi, masa pasaran, kekuatan pasukan, dan strategi pengedaran sebelum membina sesuatu produk.',
    },
    takeaways: {
      en: [
        'Aim to build an order-of-magnitude improvement rather than fighting in saturated markets with razor-thin differentiation.',
        'Dominate a small, well-defined niche first before expanding sequentially into adjacent markets.',
        'Distribution and clear narrative matter just as much as engineering quality—great products rarely sell themselves.',
      ],
      bm: [
        'Sasarkan penciptaan nilai yang jauh lebih baik berbanding bersaing dalam pasaran tepu dengan perbezaan yang kecil.',
        'Kuasai satu segmen pasaran kecil yang khusus terlebih dahulu sebelum berkembang ke pasaran bersebelahan.',
        'Keupayaan pengedaran dan penyampaian nilai sama penting dengan kualiti teknikal sesuatu produk.',
      ],
    },
    whoShouldRead: {
      en: 'Written for founders, strategists, product leaders, and investors evaluating new ventures, durable differentiation, and long-term competitive positioning in evolving industries.',
      bm: 'Ditulis untuk pengasas perniagaan, ahli strategi, ketua produk, dan pelabur yang menilai daya saing jangka panjang.',
    },
  },
  {
    id: 'good-strategy-bad-strategy',
    title: 'Good Strategy Bad Strategy',
    author: 'Richard Rumelt',
    category: 'Strategy',
    categoryBm: 'Strategi',
    cover: '/src/assets/images/book_good_strategy_1796387939782.jpg',
    buyUrl: BOOK_BUY_URLS['good-strategy-bad-strategy'],
    shortDesc: {
      en: 'A razor-sharp distinction between hollow corporate slogans and coherent strategy built on diagnosis and focused action.',
      bm: 'Pembezaan tajam antara slogan korporat yang kosong dengan strategi mantap berasaskan diagnosis dan tindakan berfokus.',
    },
    fullDesc: {
      en: 'Open most annual corporate plans and you will find sweeping ambition statements, lists of contradictory goals, and upbeat slogans—almost anything except an actual strategy. Veteran strategist Richard Rumelt exposes why so many organizations mistake wishful thinking and vague buzzwords for coherent strategic direction. In this clear-eyed book, Rumelt defines the kernel of any genuine strategy as three interlocking parts: an honest diagnosis that simplifies complex reality by naming the central obstacle, a guiding policy that establishes an overall approach to overcoming it, and a set of coherent actions that reinforce one another through concentrated effort. Good strategy is rarely comfortable because it demands saying no to competing internal initiatives and channeling scarce resources toward a decisive leverage point. Illustrated with vivid case studies from technology, retail, public policy, and heavy industry, the book equips thoughtful decision-makers with practical intellectual rigor to spot strategic fluff immediately and craft durable plans that genuinely move real-world outcomes.',
      bm: 'Banyak organisasi keliru antara slogan bercita-cita tinggi dengan strategi sebenar. Pakar strategi Richard Rumelt menerangkan bahawa teras strategi yang kukuh terdiri daripada tiga unsur saling berkaitan: diagnosis jujur terhadap halangan utama, dasar panduan yang jelas, serta rangkaian tindakan bersepadu yang saling menguatkan. Buku ini melatih pembuat keputusan mengenal pasti pelan kosong dan menumpukan sumber pada titik impak tertinggi.',
    },
    takeaways: {
      en: [
        'Every sound strategy rests on a three-part kernel: an honest diagnosis, a clear guiding policy, and coordinated coherent actions.',
        'Ambition statements, revenue targets, and buzzword-heavy mission slides are goals, not strategies.',
        'Real leverage comes from concentrating limited energy on one pivotal bottleneck instead of spreading resources across dozens of priorities.',
      ],
      bm: [
        'Setiap strategi yang kukuh memerlukan tiga teras: diagnosis jujur, dasar panduan jelas, dan tindakan bersepadu.',
        'Sasaran hasil dan slogan motivasi hanyalah matlamat, bukannya strategi yang boleh dilaksanakan.',
        'Impak sebenar terhasil apabila sumber terhad ditumpukan pada satu halangan utama dan bukannya diagihkan terlalu nipis.',
      ],
    },
    whoShouldRead: {
      en: 'Critical reading for senior leaders, business owners, directors, and operations managers responsible for turning messy organizational challenges into clear, focused execution.',
      bm: 'Bacaan penting untuk pemimpin kanan, pemilik perniagaan, pengarah, dan pengurus operasi yang merancang pelaksanaan strategi organisasi.',
    },
  },
  {
    id: 'essentialism',
    title: 'Essentialism',
    author: 'Greg McKeown',
    category: 'Minimalism',
    categoryBm: 'Minimalisme',
    cover: '/images/essentialism.jpg',
    buyUrl: BOOK_BUY_URLS['essentialism'],
    shortDesc: {
      en: 'The disciplined pursuit of less—learning to filter noise and commit your finite energy strictly to what matters most.',
      bm: 'Seni memilih perkara paling penting—menapis kesibukan tidak perlu dan menumpukan tenaga pada keutamaan sebenar.',
    },
    fullDesc: {
      en: 'Capable professionals often hit a paradoxical ceiling: early success brings more invitations, broader responsibilities, and endless inbound requests, until their best energy is diluted across dozens of mediocre commitments. Greg McKeown frames Essentialism not as a superficial time-management trick for squeezing one more task into an overloaded day, but as a disciplined philosophy of selective contribution. Built around three verbs—explore, eliminate, execute—the book teaches readers to pause, create space for discernment, and separate the vital few initiatives that generate lasting impact from the trivial many that merely create exhausting motion. McKeown confronts the subtle social pressures that make saying no uncomfortable and offers graceful, firm ways to protect space for high-value creative work, restorative sleep, and uninterrupted reflection. By accepting that trade-offs are unavoidable in both career and personal life, you stop letting other people’s urgency dictate your calendar. What emerges is a calmer, more intentional standard of leadership where doing less—done thoughtfully—produces enduring results.',
      bm: 'Individu yang berkebolehan sering terperangkap dengan terlalu banyak komitmen sehingga tenaga terbaik mereka tercair. Greg McKeown menghuraikan Essentialism sebagai disiplin memilih sumbangan yang paling bernilai melalui tiga langkah iaitu meneroka pilihan terbaik, menyingkirkan perkara remeh, dan melaksanakan keutamaan dengan lancar. Buku ini membantu pembaca berkata tidak dengan berhemah demi melindungi kualiti kerja dan kehidupan.',
    },
    takeaways: {
      en: [
        'Treat choices with high discernment: if an opportunity is not an unmistakable yes, default cleanly to a firm no.',
        'Trade-offs are an unavoidable reality—choosing deliberately prevents other people’s urgencies from shaping your priorities.',
        'Build buffers into schedules and simplify daily routines so execution on essential commitments stays calm and sustainable.',
      ],
      bm: [
        'Buat pertimbangan yang tegas: jika sesuatu peluang bukan jawapan ya yang pasti, jadikan ia tidak.',
        'Pertukaran keutamaan tidak dapat dielakkan; memilih secara sedar menghalang agenda orang lain daripada mengawal jadual anda.',
        'Sediakan ruang penampan dalam jadual dan permudahkan rutin harian supaya pelaksanaan kerja penting kekal mampan.',
      ],
    },
    whoShouldRead: {
      en: 'Suited for overcommitted professionals, team leads, and thoughtful adult readers ready to replace chronic busyness with deliberate, selective, and high-impact focus.',
      bm: 'Sesuai untuk profesional yang terlalu sibuk, ketua pasukan, dan pembaca yang mahu menggantikan kesibukan dengan fokus bermakna.',
    },
  },
  {
    id: 'goodbye-things',
    title: 'Goodbye, Things',
    author: 'Fumio Sasaki',
    category: 'Minimalism',
    categoryBm: 'Minimalisme',
    cover: '/src/assets/images/book_goodbye_things_1796387939580.jpg',
    buyUrl: BOOK_BUY_URLS['goodbye-things'],
    shortDesc: {
      en: 'A thoughtful reflection on clearing material excess to reclaim quiet mental space, gratitude, and unhurried presence.',
      bm: 'Renungan mendalam tentang melepaskan barang berlebihan untuk mendapatkan semula ketenangan minda dan kesyukuran.',
    },
    fullDesc: {
      en: 'Fumio Sasaki approaches minimalism not from an interior design catalog, but from lived exhaustion. Once overwhelmed by stacked possessions, status comparisons, and constant upkeep in a cramped apartment, Sasaki discovered that objects quietly demand attention, maintenance, and emotional bandwidth long after the brief thrill of buying fades. Goodbye, Things traces his gradual shift toward owning only what genuinely serves daily life, pairing candid personal stories with practical guidelines for letting go without lingering regret. Rather than preaching rigid asceticism or sterile empty rooms for show, Sasaki asks what remains once visual noise and comparison habits fall away: more unhurried time, lower baseline anxiety, effortless cleaning, and deeper appreciation for ordinary moments. His perspective connects physical order directly to psychological clarity, reminding readers that every possession carries an invisible carrying cost. Gentle, unsentimental, and grounded in everyday adult routine, it offers a refreshing, practical antidote to modern consumer restlessness and chronic distraction.',
      bm: 'Fumio Sasaki membincangkan minimalisme bukan sebagai gaya hiasan dalaman, tetapi sebagai jalan keluar daripada keletihan mental akibat memiliki terlalu banyak barangan. Melalui kisah peribadi dan panduan praktikal melepaskan barang tidak perlu, beliau menunjukkan bagaimana ruang fizikal yang lapang mengurangkan kebimbangan harian, menjimatkan masa penjagaan, dan membuka ruang kepada ketenangan serta rasa syukur.',
    },
    takeaways: {
      en: [
        'Every possession carries a hidden maintenance cost in attention, cleaning, and mental bandwidth long after purchase.',
        'Letting go of aspirational or unused items frees you from past expectations and restores clarity to present living.',
        'Minimalism is not about chasing an arbitrary item count, but removing excess so meaningful experiences have room to breathe.',
      ],
      bm: [
        'Setiap barangan membawa kos penjagaan tersembunyi dari segi masa, perhatian, dan ruang fikiran.',
        'Melepaskan barang yang tidak lagi digunakan membebaskan anda daripada beban masa lalu dan memberi kejelasan kepada kehidupan kini.',
        'Minimalisme bukanlah perlumbaan mengira bilangan barang, sebaliknya menyingkirkan lebihan agar perkara bermakna lebih dihargai.',
      ],
    },
    whoShouldRead: {
      en: 'Ideal for busy adults, urban dwellers, and intentional readers looking to simplify their living spaces, daily habits, and relationship with material possessions.',
      bm: 'Ideal untuk pembaca dewasa dan penghuni bandar yang ingin meringkaskan ruang kediaman serta membina gaya hidup yang lebih tenang.',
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
    heroImageCaption: 'Curated Editorial Edition',
    heroImageTitlesSingular: 'Curated Title',
    heroImageTitlesPlural: 'Curated Titles',
    sortFeatured: 'Featured',
    sortTitle: 'Title (A–Z)',
    sortAuthor: 'Author (A–Z)',
    emptyTitle: 'No matching books found',
    emptyDesc: 'Try clearing your search keyword or switching to another category.',
    emptyCatalogTitle: 'Book catalog is currently empty',
    emptyCatalogDesc:
      'New curated titles are being prepared and will appear here soon.',
    btnReset: 'Reset Filters',
    affiliateDisclosure:
      'Affiliate Disclosure: Folio Curated Press participates in various affiliate marketing programs, including Impact.com and partner bookstores. We may earn a commission on qualifying purchases made through our editorial links at no additional cost to you.',
    footerAbout: 'About',
    footerPrivacy: 'Privacy Policy',
    modalSummaryHeading: 'Editorial Review',
    modalTakeaways: '3 Key Takeaways',
    modalWhoShouldRead: 'Who Should Read This',
    modalAffiliateDisclosure:
      'Disclosure: We may earn a commission if you purchase through this link, at no extra cost to you.',
    btnBuyRetailer: 'Find on Barnes & Noble',
    btnSaveBook: 'Save to Reading List',
    btnSavedBook: 'Saved in Reading List',
    drawerTitle: 'Your Reading List',
    btnCopySaved: 'Copy Reading List',
    btnClear: 'Clear',
    searchPlaceholder: 'Search books, authors, or topics...',
    allCategory: 'All',
    viewDetails: 'Details',
    buyRetailerShort: 'Find on Barnes & Noble',
    savedEmpty:
      'Your reading list is empty. Bookmark books you want to explore later.',
    booksLabel: 'books',
    bookLabel: 'book',
    aboutModalTitle: 'About Folio Curated Press',
    aboutModalParagraphs: [
      'Folio Curated Press is an independent editorial reading library built for adult readers, working professionals, executives, and lifelong learners seeking lasting perspective in a noisy publishing landscape.',
      'Our editorial team curates foundational works across productivity, personal finance, deep focus, human-centered design, strategy, and intentional living. Rather than listing thousands of unvetted titles, each selection is accompanied by an original editorial review, core takeaways, and reader guidance so professionals can invest their reading hours wisely.',
      'Editorial Independence & Partner Links: Every recommendation on Folio Curated Press is chosen strictly on editorial merit. When readers choose to acquire a title through our partner bookstore links—including Barnes & Noble and affiliate networks such as Impact.com—we may earn a commission on qualifying purchases at no additional cost to you.',
    ],
    privacyModalTitle: 'Privacy Policy',
    privacyModalParagraphs: [
      'Folio Curated Press respects your privacy and is committed to transparent, lightweight web practices. This site is intended for general and adult audiences and is not directed at children under the age of 13; we do not knowingly collect personal information from anyone under 13.',
      'Cookies & Local Storage: We do not require user accounts or store personal profiles on external servers. Your selected display language and Reading List bookmarks are saved locally in your browser via localStorage solely to preserve your preferences between visits.',
      'Standard Analytics & Server Logs: Like most editorial websites, basic technical request logs (such as browser type, referring page, and aggregate page visits) may be processed in aggregate to maintain site reliability and understand reader interest without identifying individual visitors.',
      'Third-Party Affiliate Tracking Links: When you click an outbound bookstore link—such as Barnes & Noble or partner links managed via Impact.com—you leave Folio Curated Press and enter a third-party retailer website. Those partners and affiliate networks may place cookies or use referral tracking technologies in accordance with their respective privacy policies to attribute qualifying purchases.',
      'Policy Updates: We may revise this Privacy Policy periodically as editorial features or regulatory requirements evolve. Continued use of the site indicates acceptance of the updated terms.',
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
    heroImageCaption: 'Edisi Kurasi Editorial',
    heroImageTitlesSingular: 'Tajuk Pilihan',
    heroImageTitlesPlural: 'Tajuk Pilihan',
    sortFeatured: 'Pilihan Utama',
    sortTitle: 'Tajuk (A–Z)',
    sortAuthor: 'Penulis (A–Z)',
    emptyTitle: 'Tiada buku yang sepadan ditemui',
    emptyDesc:
      'Cuba padam kata kunci carian atau tukar kategori pilihan anda.',
    emptyCatalogTitle: 'Stok buku sedang dikosongkan buat sementara',
    emptyCatalogDesc:
      'Koleksi tajuk pilihan baharu sedang disediakan dan akan dipaparkan di sini tidak lama lagi.',
    btnReset: 'Set Semula Penapis',
    affiliateDisclosure:
      'Penafian Afiliasi: Folio Curated Press menyertai pelbagai program pemasaran afiliasi, termasuk Impact.com dan kedai buku rakan kongsi. Kami mungkin menerima komisen daripada pembelian yang layak melalui pautan editorial kami tanpa kos tambahan kepada anda.',
    footerAbout: 'Tentang Kami',
    footerPrivacy: 'Dasar Privasi',
    modalSummaryHeading: 'Ulasan Editorial',
    modalTakeaways: '3 Intipati Utama',
    modalWhoShouldRead: 'Siapa Patut Membaca Buku Ini',
    modalAffiliateDisclosure:
      'Penafian: Kami mungkin menerima komisen sekiranya anda membuat pembelian melalui pautan ini, tanpa kos tambahan kepada anda.',
    btnBuyRetailer: 'Cari di Barnes & Noble',
    btnSaveBook: 'Simpan ke Senarai Bacaan',
    btnSavedBook: 'Disimpan dalam Senarai',
    drawerTitle: 'Senarai Bacaan Anda',
    btnCopySaved: 'Salin Senarai Bacaan',
    btnClear: 'Kosongkan',
    searchPlaceholder: 'Cari buku, penulis, atau topik...',
    allCategory: 'Semua',
    viewDetails: 'Butiran',
    buyRetailerShort: 'Cari di Barnes & Noble',
    savedEmpty:
      'Senarai bacaan anda masih kosong. Tandakan buku yang ingin diterokai kemudian.',
    booksLabel: 'buku',
    bookLabel: 'buku',
    aboutModalTitle: 'Tentang Folio Curated Press',
    aboutModalParagraphs: [
      'Folio Curated Press ialah perpustakaan bacaan editorial bebas yang dibina untuk pembaca dewasa, golongan profesional, eksekutif, dan pengamal pembelajaran sepanjang hayat yang mencari perspektif mendalam serta berkekalan.',
      'Pasukan editorial kami menapis dan menghimpunkan karya penting dalam bidang produktiviti, kewangan peribadi, fokus mendalam, reka bentuk berpusatkan manusia, strategi, dan gaya hidup terancang. Setiap buku disertakan ulasan editorial asli, intipati utama, dan panduan kesesuaian pembaca supaya anda dapat memilih bacaan dengan yakin.',
      'Kebebasan Editorial & Pautan Rakan Kongsi: Setiap cadangan di Folio Curated Press dipilih sepenuhnya berdasarkan mutu kandungan. Apabila pembaca membeli buku melalui pautan kedai buku rakan kongsi kami—termasuk Barnes & Noble dan rangkaian afiliasi seperti Impact.com—kami mungkin menerima komisen daripada pembelian yang layak tanpa kos tambahan kepada anda.',
    ],
    privacyModalTitle: 'Dasar Privasi',
    privacyModalParagraphs: [
      'Folio Curated Press menghormati privasi anda dan mengamalkan pengendalian laman web yang telus serta ringan. Laman ini ditujukan untuk khalayak umum dan pembaca dewasa serta tidak disasarkan kepada kanak-kanak di bawah umur 13 tahun; kami tidak mengumpul maklumat peribadi daripada individu berumur di bawah 13 tahun secara sengaja.',
      'Kuki & Storan Tempatan: Kami tidak memerlukan pendaftaran akaun atau menyimpan profil peribadi pada pelayan luaran. Pilihan bahasa paparan dan penanda buku Senarai Bacaan hanya disimpan secara tempatan dalam pelayar anda melalui localStorage untuk kemudahan lawatan seterusnya.',
      'Analitik Standard & Log Pelayan: Seperti kebanyakan laman editorial, data teknikal asas secara agregat (seperti jenis pelayar dan lawatan halaman keseluruhan) boleh diproses bagi memastikan kestabilan laman dan memahami minat pembaca tanpa mengenal pasti identiti pelawat individu.',
      'Pautan Penjejakan Afiliasi Pihak Ketiga: Apabila anda mengklik pautan ke kedai buku luar seperti Barnes & Noble atau pautan rakan kongsi yang diuruskan melalui Impact.com, anda akan dibawa ke laman pihak ketiga. Rakan kongsi serta rangkaian afiliasi tersebut mungkin menggunakan kuki atau teknologi penjejakan rujukan mengikut dasar privasi masing-masing bagi merekodkan pembelian yang layak.',
      'Kemas Kini Dasar: Kami mungkin mengemas kini Dasar Privasi ini dari semasa ke semasa selaras dengan penambahbaikan laman atau keperluan undang-undang semasa.',
    ],
    closeLabel: 'Tutup',
  },
} as const;
