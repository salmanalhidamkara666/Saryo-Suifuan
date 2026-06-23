/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = 'ja' | 'en' | 'id';

export interface TranslationSet {
  nav: {
    philosophy: string;
    offering: string;
    rooms: string;
    access: string;
    faq: string;
    book: string;
    reservationsList: string;
  };
  hero: {
    tagline: string;
    desc: string;
    ctaPrimary: string;
    ctaSecondary: string;
    experienceBadge: string;
  };
  philosophy: {
    title: string;
    subtitle: string;
    intro: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
  };
  menu: {
    title: string;
    subtitle: string;
    seasonalTab: string;
    experienceTab: string;
    souvenirTab: string;
    allergyNotice: string;
  };
  rooms: {
    title: string;
    subtitle: string;
    amenitiesBadge: string;
    capacity: string;
    size: string;
    priceLabel: string;
    bookThisRoom: string;
  };
  form: {
    title: string;
    subtitle: string;
    name: string;
    namePlaceholder: string;
    email: string;
    emailPlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    date: string;
    guests: string;
    visitType: string;
    visitTypeStay: string;
    visitTypeTea: string;
    visitTypeCafe: string;
    specialRequest: string;
    specialRequestPlaceholder: string;
    termsAgreement: string;
    submit: string;
    successTitle: string;
    successDesc: string;
    close: string;
    validationName: string;
    validationEmail: string;
    validationGuests: string;
    validationDate: string;
  };
  myReservations: {
    title: string;
    empty: string;
    cancelBtn: string;
    cancelConfirm: string;
    statusLabel: string;
    statusConfirmed: string;
    stayType: string;
    teaType: string;
    cafeType: string;
    details: string;
  };
  access: {
    title: string;
    subtitle: string;
    addressLabel: string;
    telLabel: string;
    hoursLabel: string;
    transitLabel: string;
    transitInfo: string;
    googleMapsButton: string;
  };
  faq: {
    title: string;
    subtitle: string;
  };
  footer: {
    businessName: string;
    address: string;
    rights: string;
    disclaimer: string;
  };
}

export const translations: Record<Language, TranslationSet> = {
  ja: {
    nav: {
      philosophy: "当店のこだわり",
      offering: "お品書き",
      rooms: "極上の客室",
      access: "交通・アクセス",
      faq: "よくあるご質問",
      book: "ご予約はこちら",
      reservationsList: "予約確認"
    },
    hero: {
      tagline: "静寂を聴き、和を愉しむ。",
      desc: "京都・嵐山の美しい竹林に佇む別邸「茶寮 翠風庵」へようこそ。鳥のさえずりと風にそよぐ葉音に包まれながら、選び抜かれた極上の日本茶と旬の京和菓子、そして四季を愛でるおもてなしの宿で、至極のひとときをお過ごしください。",
      ctaPrimary: "今すぐ空室確認・ご予約",
      ctaSecondary: "翠風庵のこだわりを見る",
      experienceBadge: "京都嵐山・完全予約制の隠れ家"
    },
    philosophy: {
      title: "当店のこだわり",
      subtitle: "伝統と研ぎ澄まされた現代感覚の融和",
      intro: "翠風庵では、日本の伝統美を重んじながらも、現代を生きるお客様にとって最上の心地よさを追求しております。一期一会の精神を大切に、五感すべてで愉しむ四季をご用意してお待ちしております。",
      card1Title: "一葉入魂、極上の日本茶",
      card1Desc: "京都宇治をはじめ、全国各地の厳選された茶葉を、日本茶インストラクターが最適な温度と器で一杯ずつ丁寧にお淹れいたします。香りと旨みに満ちた極上の余韻を。 ",
      card2Title: "静寂を愉しむ、数寄屋の和空間",
      card2Desc: "伝統的な木造建築の美しさをそのままに、無駄を削ぎ落としたスタイリッシュな空間。窓に広がる嵐山の竹林と美しい京庭園が、非日常の静寂を演出いたします。",
      card3Title: "心を結ぶ、丁寧なおもてなし",
      card3Desc: "お客様の時間を尊び、過不足のない細やかな気配り。ご宿泊のひととき、またはお茶を愛でるお時間。お客様一人ひとりに合わせた極上の「心地よさ」をご提供します。"
    },
    menu: {
      title: "至高のお品書き",
      subtitle: "吟味された茶葉と、職人が手掛ける旬の味わい",
      seasonalTab: "日本茶と和菓子",
      experienceTab: "茶会・体験",
      souvenirTab: "お土産・御進物",
      allergyNotice: "※ 食物アレルギーや食事制限がございましたら、ご予約の際にお気兼ねなくお申し付けください。"
    },
    rooms: {
      title: "極上の客室",
      subtitle: "嵐山の竹林と一体になる、静寂に満ちたモダン和室",
      amenitiesBadge: "客室設備とアメニティ",
      capacity: "定員",
      size: "広さ",
      priceLabel: "お一人様一泊（朝夕食付）",
      bookThisRoom: "このお部屋を予約する"
    },
    form: {
      title: "ご予約とお問い合わせ",
      subtitle: "特別な時間のご予約をスタッフ一同、心よりお待ち申し上げております。",
      name: "お名前（フルネーム）",
      namePlaceholder: "山田 太郎",
      email: "メールアドレス",
      emailPlaceholder: "sample@example.jp",
      phone: "お電話番号",
      phonePlaceholder: "090-XXXX-XXXX",
      date: "ご希望の日程",
      guests: "大人ご人数",
      visitType: "ご希望のお時間帯・目的",
      visitTypeStay: "ご宿泊（一泊二食付）",
      visitTypeTea: "本格茶道体験（お薄と季節の生菓子付・約1時間）",
      visitTypeCafe: "茶寮のご利用（お茶と甘味・お席のみのご予約）",
      specialRequest: "ご要望・アレルギー情報など",
      specialRequestPlaceholder: "食物アレルギーや記念日でのご利用がございましたらご記入ください。",
      termsAgreement: "個人情報の取り扱いおよびキャンセルポリシーに同意する",
      submit: "この内容で予約を確定する",
      successTitle: "ご予約を承りました",
      successDesc: "翠風庵をご予約いただき、誠にありがとうございます。入力いただいたメールアドレスに確認メールをお送りいたしました。当日お会いできますことを、スタッフ一同楽しみにしております。",
      close: "閉じる",
      validationName: "お名前をご入力ください。",
      validationEmail: "有効なメールアドレスをご入力ください。",
      validationGuests: "ご人数は1名以上で指定してください。",
      validationDate: "ご希望の日程をご選択ください。"
    },
    myReservations: {
      title: "現在のご予約状況",
      empty: "現在、ご予約履歴はございません。",
      cancelBtn: "予約をキャンセルする",
      cancelConfirm: "ご予約をキャンセルしてもよろしいですか？",
      statusLabel: "状況",
      statusConfirmed: "確認済み (お席確保)",
      stayType: "ご宿泊",
      teaType: "本格茶道体験",
      cafeType: "茶寮ご利用",
      details: "ご要望"
    },
    access: {
      title: "交通・アクセス",
      subtitle: "嵐山の自然の奥深くに佇む、極上の静けさへの道。ご不明な点がございましたらお気軽にお電話ください。",
      addressLabel: "所在地",
      telLabel: "お電話番号",
      hoursLabel: "営業時間",
      transitLabel: "アクセス方法",
      transitInfo: "● 京福電鉄（嵐電）「嵐山」駅 下車 徒歩約8分\n● JR嵯峨野線「嵯峨嵐山」駅 下車 徒歩約12分\n● 阪急嵐山線「嵐山」駅 下車 徒歩約15分\n※ お車でお越しの際は、事前にお申し付けください。専用駐車場が2台分ございます。",
      googleMapsButton: "Googleマップで経路を表示"
    },
    faq: {
      title: "よくあるご質問",
      subtitle: "お客様から寄せられるご質問をまとめました。その他ご不明点がございましたら、お気軽にお声がけください。"
    },
    footer: {
      businessName: "茶寮 翠風庵 (Saryo Suifuan)",
      address: "〒616-8384 京都府京都市右京区嵯峨天龍寺芒ノ馬場町 嵐山竹林奥",
      rights: "© 2026 茶寮 翠風庵. All Rights Reserved. 京都嵐山・静寂の別邸",
      disclaimer: "本サイトは情緒豊かな日本のおもてなしを体験するためのデモンストレーションページです。"
    }
  },
  en: {
    nav: {
      philosophy: "Our Concept",
      offering: "Our Offerings",
      rooms: "Guest Rooms",
      access: "Access & Location",
      faq: "FAQ",
      book: "Reserve Now",
      reservationsList: "My Bookings"
    },
    hero: {
      tagline: "Hear the Silence. Savor the Harmony.",
      desc: "Welcome to Saryo Suifuan, a modern retreat nestled in the exquisite bamboo grove of Arashiyama, Kyoto. Surrounded by rustling bamboo leaves and gentle birdsong, experience a once-in-a-lifetime peaceful escape filled with hand-selected Japanese tea, seasonal confectioneries, and high-end Ryokan hospitality.",
      ctaPrimary: "Reserve Your Stay & Tea Experience",
      ctaSecondary: "Discover Our Concept",
      experienceBadge: "Kyoto Arashiyama • Elite Private Reserve"
    },
    philosophy: {
      title: "Our Concept",
      subtitle: "Harmonizing tradition with refined contemporary sensibilities",
      intro: "At Saryo Suifuan, we honor traditional aesthetic values while crafting comfort of the highest level for modern guests. Guided by the spirit of 'Ichigo Ichie' (treasuring every unique moment), we welcome you to touch, feel, and taste the true transitions of Kyoto's seasons.",
      card1Title: "Masterfully Crafted Japanese Tea",
      card1Desc: "Our certified tea instructors gently brew exceptional leaves from Kyoto Uji and other prime regions using perfect water temperatures and individual handmade ceramics. Taste a serene, lasting depth.",
      card2Title: "Sukiya Haven of Serenity",
      card2Desc: "Preserving the structural honesty of classic timber architecture, we've simplified excess to render sleek, minimalist spaces. The bamboo groves and stone gardens framed in our windows invoke complete outer quiet.",
      card3Title: "Heart-Mind Connection: Omotenashi",
      card3Desc: "A warm, unobtrusive attention respects your independence and time. Whether staying overnight or sharing an afternoon bowl of matcha, we align every detail with your absolute comfort."
    },
    menu: {
      title: "Exquisite Offerings",
      subtitle: "Strictly selected local tea foliage and artisan seasonal sweets",
      seasonalTab: "Tea & Confections",
      experienceTab: "Chado Ceremony",
      souvenirTab: "Gifts & Souvenirs",
      allergyNotice: "* Please let us know of any dietary restrictions or food allergies when submitting your booking."
    },
    rooms: {
      title: "Exquisite Guest Rooms",
      subtitle: "Elegant minimalist guest suites seamlessly merging with Kyoto's pristine groves",
      amenitiesBadge: "Room Facilities & Amenities",
      capacity: "Guests",
      size: "Size",
      priceLabel: "Per Person Per Night (Half-Board)",
      bookThisRoom: "Select This Room"
    },
    form: {
      title: "Reservation & Inquiries",
      subtitle: "Our staff is looking forward to hosting you for an extraordinary, serene experience.",
      name: "Full Name",
      namePlaceholder: "Jane Doe",
      email: "Email Address",
      emailPlaceholder: "sample@example.com",
      phone: "Phone Number",
      phonePlaceholder: "+1 (555) 000-0000",
      date: "Preferred Date",
      guests: "Number of Guests (Adults)",
      visitType: "Type of Experience",
      visitTypeStay: "Luxurious Overnight Stay (Half-Board Accommodation)",
      visitTypeTea: "Traditional Tea Ceremony Experience (~1 Hour with Matcha & Fresh Wagashi)",
      visitTypeCafe: "Saryo Tea Room Lounge Seat Booking",
      specialRequest: "Special Requests / Allergies",
      specialRequestPlaceholder: "Please let us know if you have food allergies or are celebrating a special occasion.",
      termsAgreement: "I agree to the privacy terms and booking cancellation policies.",
      submit: "Confirm Reservation Settings",
      successTitle: "Reservation Request Received",
      successDesc: "Thank you for choosing Saryo Suifuan. We have sent a confirmation details mail to your email address. Our hospitality team is eager to welcome you.",
      close: "Close Dialog",
      validationName: "Please enter your full name.",
      validationEmail: "Please enter a valid email address.",
      validationGuests: "Please specify at least 1 guest.",
      validationDate: "Please select your preferred date."
    },
    myReservations: {
      title: "Your Reservation Status",
      empty: "No booking history found in this session.",
      cancelBtn: "Cancel Reservation",
      cancelConfirm: "Are you sure you want to cancel this booking?",
      statusLabel: "Status",
      statusConfirmed: "Confirmed (Secured Line)",
      stayType: "Luxury Stayover",
      teaType: "Tea Ceremony Experience",
      cafeType: "Teahouse Lounge Reservation",
      details: "Requests"
    },
    access: {
      title: "Access & Location",
      subtitle: "Hidden in the serene depths of Arashiyama, a short walk to quietude. Please ring our concierge if you request guidance.",
      addressLabel: "Address",
      telLabel: "Contact Phone",
      hoursLabel: "Opening Hours",
      transitLabel: "Access Guide",
      transitInfo: "● 8 mins walk from Arashiyama Station (Keifuku Randen Line)\n● 12 mins walk from Saga-Arashiyama Station (JR San-in Main Line)\n● 15 mins walk from Arashiyama Station (Hankyu Line)\n* Note: Private secure space with 2 premium parking lots. Please request parking in advance.",
      googleMapsButton: "View route on Google Maps"
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "An overview of general questions from our guests. Please reach out to our team if you have any other concerns."
    },
    footer: {
      businessName: "Saryo Suifuan Kyoto",
      address: "Saga Arashiyama Bamboo Grove, Ukyo-ku, Kyoto City, Japan 616-8384",
      rights: "© 2026 Saryo Suifuan. All Rights Reserved. Arashiyama Tranquil Retreat.",
      disclaimer: "This website serves as a premium demonstration of traditional Japanese hospitality and elegant aesthetic design."
    }
  },
  id: {
    nav: {
      philosophy: "Filosofi Kami",
      offering: "Daftar Menu",
      rooms: "Kamar Tamu",
      access: "Lokasi & Akses",
      faq: "Tanya Jawab",
      book: "Reservasi Sekarang",
      reservationsList: "Pemesanan Saya"
    },
    hero: {
      tagline: "Dengarkan Sunyi, Nikmati Harmoni.",
      desc: "Selamat datang di Saryo Suifuan, vila modern yang tersembunyi di tengah hutan bambu Arashiyama yang damai di Kyoto. Diiringi gemerisik daun bambu dan nyanyian burung, nikmati momen ketenangan luar biasa dengan teh Jepang pilihan, camilan wagashi musiman buatan tangan, dan keramahan khas Ryokan standar tertinggi.",
      ctaPrimary: "Pesan Reservasi Kamar & Teh",
      ctaSecondary: "Pelajari Filosofi Kami",
      experienceBadge: "Arashiyama Kyoto • Vila Privat Berlisensi"
    },
    philosophy: {
      title: "Filosofi Kami",
      subtitle: "Harmonisasi tradisi dengan kenyamanan modern masa kini",
      intro: "Di Saryo Suifuan, kami menghormati nilai-nilai estetika tradisional Jepang sembari menghadirkan kenyamanan bersantai tingkat tertinggi bagi para tamu modern. Berpegang pada prinsip 'Ichigo Ichie' (menghargai setiap pertemuan unik), kami mengundang Anda merasakan transisi keindahan musim di Kyoto dengan seluruh panca indra.",
      card1Title: "Seduhan Teh Jepang Terbaik",
      card1Desc: "Instruktur teh Jepang bersertifikat kami menyeduh daun teh pilihan dari Kyoto Uji dan wilayah terbaik lainnya dengan suhu air presisi serta wadah keramik buatan tangan. Rasakan kelezatan teh yang membekas indah di ingatan.",
      card2Title: "Keheningan di Ruang Sukiya",
      card2Desc: "Mempertahankan arsitektur kayu tradisional Jepang yang kokoh dan jujur, kami menyederhanakan dekorasi untuk menciptakan ruang minimalis yang menenangkan. Pemandangan hutan bambu dan taman batu Kyoto di balik jendela menghadirkan ketenangan jiwa.",
      card3Title: "Pelayanan Sepenuh Hati: Omotenashi",
      card3Desc: "Perhatian yang tulus, hangat, dan tidak berlebihan demi menjaga kenyamanan pribadi Anda. Baik menginap semalam atau menikmati secangkir teh matcha hangat, kami menyelaraskan setiap detail untuk kenyamanan mutlak Anda."
    },
    menu: {
      title: "Pilihan Hidangan Istimewa",
      subtitle: "Teh Jepang pilihan dan kudapan manis musiman buatan tangan pengrajin Kyoto",
      seasonalTab: "Teh & Manisan",
      experienceTab: "Upacara Teh Chado",
      souvenirTab: "Oleh-oleh & Hadiah",
      allergyNotice: "* Harap informasikan alergi makanan atau pantangan makan Anda saat melakukan pemesanan."
    },
    rooms: {
      title: "Kamar Tamu Istimewa",
      subtitle: "Kamar bergaya Jepang modern minimalis yang menyatu harmonis dengan keasrian hutan Arashiyama",
      amenitiesBadge: "Fasilitas & Perlengkapan Kamar",
      capacity: "Kapasitas",
      size: "Luas",
      priceLabel: "Per Orang Per Malam (Termasuk Makan Pagi & Malam)",
      bookThisRoom: "Pilih Kamar Ini"
    },
    form: {
      title: "Formulir Pemesanan & Kontak",
      subtitle: "Seluruh staf kami siap menyambut kedatangan Anda untuk menikmati ketenangan yang tiada tara.",
      name: "Nama Lengkap",
      namePlaceholder: "Budi Santoso",
      email: "Alamat Email",
      emailPlaceholder: "sampel@domain.id",
      phone: "Nomor Telepon",
      phonePlaceholder: "+62 812-XXXX-XXXX",
      date: "Tanggal Kedatangan",
      guests: "Jumlah Tamu Dewasa",
      visitType: "Jenis Pengalaman",
      visitTypeStay: "Menginap Mewah Satu Malam (Termasuk Makan Malam & Sarapan)",
      visitTypeTea: "Upacara Teh Tradisional Chado (~1 Jam dengan Matcha & Wagashi)",
      visitTypeCafe: "Reservasi Tempat Duduk Saryo Tea Lounge",
      specialRequest: "Permintaan Khusus / Alergi Makanan",
      specialRequestPlaceholder: "Tuliskan jika ada alergi makanan tertentu atau jika menginap untuk merayakan hari spesial.",
      termsAgreement: "Saya menyetujui ketentuan privasi dan kebijakan pembatalan pemesanan.",
      submit: "Konfirmasi & Simpan Pemesanan",
      successTitle: "Pemesanan Berhasil Terkirim",
      successDesc: "Terima kasih telah memilih Saryo Suifuan. Rincian pemesanan telah dikirimkan ke alamat email Anda. Staf kami sangat menantikan momen menyambut kedatangan Anda.",
      close: "Tutup Dialog",
      validationName: "Silakan masukkan nama lengkap Anda.",
      validationEmail: "Silakan masukkan alamat email yang valid.",
      validationGuests: "Jumlah tamu minimal adalah 1 orang.",
      validationDate: "Silakan pilih tanggal kedatangan."
    },
    myReservations: {
      title: "Status Pemesanan Anda",
      empty: "Belum ada riwayat pemesanan untuk sesi ini.",
      cancelBtn: "Batalkan Pemesanan",
      cancelConfirm: "Apakah Anda yakin ingin membatalkan pemesanan ini?",
      statusLabel: "Status",
      statusConfirmed: "Telah Dikonfirmasi (Kursi Aman)",
      stayType: "Menginap Mewah",
      teaType: "Upacara Teh Tradisional",
      cafeType: "Reservasi Tea Lounge",
      details: "Permintaan"
    },
    access: {
      title: "Akses & Lokasi",
      subtitle: "Tersembunyi di kedalaman alam yang tenang di Arashiyama, jalan pintas menuju keheningan jiwa. Hubungi resepsionis jika Anda butuh panduan.",
      addressLabel: "Alamat",
      telLabel: "No. Telepon",
      hoursLabel: "Jam Operasional",
      transitLabel: "Petunjuk Arah",
      transitInfo: "● 8 menit berjalan kaki dari Stasiun Arashiyama (Jalur Keifuku Randen)\n● 12 menit berjalan kaki dari Stasiun Saga-Arashiyama (Jalur Utama JR San-in)\n● 15 menit berjalan kaki dari Stasiun Arashiyama (Jalur Hankyu)\n* Catatan: Area privat dengan 2 tempat parkir premium gratis. Harap memesan tempat parkir terlebih dahulu.",
      googleMapsButton: "Buka rute perjalanan di Google Maps"
    },
    faq: {
      title: "Pertanyaan yang Sering Diajukan",
      subtitle: "Rangkuman jawaban atas pertanyaan umum dari para tamu kami. Silakan hubungi kami untuk informasi lebih lanjut."
    },
    footer: {
      businessName: "Saryo Suifuan Kyoto",
      address: "Hutan Bambu Saga Arashiyama, Ukyo-ku, Kyoto, Jepang 616-8384",
      rights: "© 2026 Saryo Suifuan. Hak cipta dilindungi undang-undang. Resor Tenang Kyoto.",
      disclaimer: "Situs web ini merupakan demonstrasi premium untuk menyajikan kehangatan pelayanan Jepang serta keindahan estetika tradisional."
    }
  }
};

export interface NewsItem {
  id: string;
  date: string;
  tag: { ja: string; en: string; id: string };
  title: { ja: string; en: string; id: string };
  content: { ja: string; en: string; id: string };
}

export const newsData: NewsItem[] = [
  {
    id: "news-1",
    date: "2026-06-15",
    tag: { ja: "季節限定", en: "Seasonal Only", id: "Musiman" },
    title: {
      ja: "涼風そよぐ「夏の抹茶パフェ」と特選新茶の会を開催いたします",
      en: "Summer breeze 'Matcha Sundae Special' & Premium Shincha gathering",
      id: "Acara Spesial 'Summer Matcha Parfait' & Teh Segar Baru Diluncurkan"
    },
    content: {
      ja: "京都・宇治より仕入れた最上級の手摘み新茶と、涼しげなガラス器に盛り付けた夏季限定の和パフェをご提供。竹林を抜ける心地よい風とともにお楽しみいただけます。",
      en: "We serve premium hand-picked Shincha from Uji, Kyoto, paired with our beautiful summer-edition glass matcha parfait. Best enjoyed with the cooling breeze of the bamboo forest.",
      id: "Menyajikan teh hijau segar terbaik dari Uji, Kyoto, berpasangan dengan matcha parfait gelas edisi musim panas yang cantik, ditiup angin sepoi hutan bambu Arashiyama."
    }
  },
  {
    id: "news-2",
    date: "2026-06-01",
    tag: { ja: "お知らせ", en: "Notice", id: "Pemberitahuan" },
    title: {
      ja: "お盆期間（8月12日〜16日）のご宿泊・茶寮ご予約受付けについて",
      en: "Accepting bookings for the Obon Golden Week (August 12-16)",
      id: "Penerimaan Reservasi selama Libur Obon (12-16 Agustus)"
    },
    content: {
      ja: "お盆期間のお席および客室予約のお申し込みを開始いたしました。混雑が予想されますので、ご希望のお客様はお早めのご予約をお勧めいたします。",
      en: "Online reservation request is now open for the Obon period. Highly recommended to book early to secure your private suite or salon seat.",
      id: "Pemesanan daring kini telah dibuka untuk masa libur Obon Agustus. Sangat disarankan memesan lebih cepat untuk menjamin kamar santai atau tempat duduk Anda."
    }
  }
];

export interface MenuItem {
  id: string;
  category: 'tea' | 'experience' | 'souvenir';
  name: { ja: string; en: string; id: string };
  desc: { ja: string; en: string; id: string };
  price: number;
}

export const menuItems: MenuItem[] = [
  // Tea Category
  {
    id: "item-tea-1",
    category: "tea",
    name: {
      ja: "薄茶 本抹茶「薫風」と特製生菓子セット",
      en: "Matcha 'Kunpu' with Handcrafted Fresh Wagashi",
      id: "Matcha Tradisional Premium 'Kunpu' & Wagashi Buatan Tangan"
    },
    desc: {
      ja: "宇治の有機極上茶葉を使用した、爽やか仕立てのお薄。目の前で丁寧にお点てします。職人手製の生和菓子と一体になる絶妙な旨みをお愉しみください。",
      en: "Light premium matcha using organic hand-selected Uji tea, whiskers before your eyes. Savor the delicate harmony of flavors when dissolved with artisanal Kyoto wagashi.",
      id: "Matcha premium segar dari daun organik pilihan Uji, diseduh langsung di depan Anda. Nikmati harmoni rasa manis-pahit yang menyatu indah dengan wagashi khas pengrajin Kyoto."
    },
    price: 2400
  },
  {
    id: "item-tea-2",
    category: "tea",
    name: {
      ja: "芳醇 玉露「極（きわみ）」一煎茶三種合わせ",
      en: "Highly Fragrant Gyokuro 'Kiwami' Three-staged Brew",
      id: "Teh Gyokuro Wangi Premium 'Kiwami' Tiga Tahap Seduh"
    },
    desc: {
      ja: "50度以下の超低温で旨味を引き出し、一煎、二煎、三煎とお味の変化を味わい尽くす珠玉の玉露。最後は茶葉をご希望により特大ポン酢でお浸しとしてお召し上がりいただけます。",
      en: "Extremely low temperature brew under 50°C to extract natural umami. Discover the flavor evolution throughout three distinct cups. Afterward, we serve the spent leaves as a delicate salad.",
      id: "Penyeduhan suhu rendah di bawah 50°C untuk memeras sari umami murni. Nikmati perubahan rasa dari gelas pertama, kedua, hingga ketiga. Sisa daun teh dapat dinikmati sebagai salad ringan."
    },
    price: 3200
  },
  {
    id: "item-tea-3",
    category: "tea",
    name: {
      ja: "焙じ茶「常盤」とほうじ茶バスクチーズケーキ",
      en: "Roasted Tea 'Tokiwa' paired with Hojicha Basque Cheesecake",
      id: "Teh Panggang Hojicha 'Tokiwa' & Basque Cheesecake Panggang"
    },
    desc: {
      ja: "自家焙煎したての香ばしい最高級ほうじ茶と、お茶の薫りをじっくり練り込んだとろけるような和モダン濃厚ケーキのお得な調和セットです。",
      en: "Freshly pan-fired fragrant premium roasted stems tea, served together with an exquisite, mouth-melting dense roasted tea Basque cheesecake created in our pantry.",
      id: "Teh hojicha organik yang baru dipanggang dengan wangi semerbak, dipasangkan secara mewah dengan Basque cheesecake teh panggang yang lembut meleleh di mulut."
    },
    price: 2100
  },
  
  // Experience Category
  {
    id: "item-exp-1",
    category: "experience",
    name: {
      ja: "数寄屋別邸「翠風席」プライベート本茶会体験",
      en: "Teahouse 'Suifu-seki' Authentic Private Chado Experience",
      id: "Upacara Teh Chado Privat di Kamar Sukiya 'Suifu-seki'"
    },
    desc: {
      ja: "数寄屋建築の特別個室で、茶道裏千家有資格者の丁寧な解説とともに愉しむ本格茶事会。心安らぐ静寂の中でお点前を拝見し、ご自身でもお茶を点てる体験付きです。",
      en: "A deeply refined private tea ceremony lead by a certified master. Observe sacred chado procedures in our reserved villa room, followed by guided hands-on training to whisker your own bowl.",
      id: "Upacara teh tradisional di ruang khusus sukiya privat, dipandu oleh master bersertifikat. Saksikan etika upacara teh tradisional, dilanjutkan dengan panduan menyeduh mangkuk teh Anda sendiri."
    },
    price: 8500
  },
  {
    id: "item-exp-2",
    category: "experience",
    name: {
      ja: "京和菓子職人と歩む「生菓子手作り創作」のひととき",
      en: "Live Wagashi Confectionery Making Workshop with Artisan",
      id: "Sesi Belajar Membuat Manisan Tradisional Wagashi dengan Pengrajin"
    },
    desc: {
      ja: "創業百年の老舗和菓子店の職人が、色鮮やかな季節の花々の生菓子を作る伝統技法を実演。2品の手作り体験を行い、自作のお菓子を最高級抹茶とともにお召し上がりいただけます。",
      en: "Learn traditional shaping methods under the wing of a generational local artisan. You will craft two seasonal sweets by hand, to be enjoyed with bowl of fresh matcha afterward.",
      id: "Pelajari metode seni hias manisan dari pengrajin lokal berpengalaman. Anda akan membuat dua buah kudapan manis musiman, disajikan lengkap dengan secangkir teh matcha segar setelahnya."
    },
    price: 6000
  },

  // Souvenir Category
  {
    id: "item-souv-1",
    category: "souvenir",
    name: {
      ja: "特撰桐箱入り 宇治手摘み抹茶「極」金一封",
      en: "Luxurious Paulownia Gold-Boxed Handpecked Green Tea Powder",
      id: "Bubuk Matcha Eksklusif Uji 'Kiwami' dalam Kotak Kayu Kiribako"
    },
    desc: {
      ja: "一番摘みの最上級茶葉のみを石臼で丁寧に挽き上げました。格別の香りとうまみを閉じ込めた伝統工芸の桐箱入りは、ご贈答や特別なお持ち帰りに重栄されます。",
      en: "Finest first-flush organic tea leaves milled by natural stone mortar. Sealed beautifully inside a polished handcrafted paulownia timber vault, marking an elite gift option.",
      id: "Hasil gilingan batu daun teh organik petikan pertama terbaik. Dikemas elegan dalam kotak kayu kiribako tradisional yang mewah, menjadikannya pilihan hadiah premium terbaik."
    },
    price: 4500
  },
  {
    id: "item-souv-2",
    category: "souvenir",
    name: {
      ja: "翠風庵自家製 ほうじ茶テリーヌショコラ（五個詰め）",
      en: "Handmade Premium Hojicha Chocolate Terrine (Box of 5)",
      id: "Cokelat Terin Hojicha Saryo Suifuan (Kotak Isi 5)"
    },
    desc: {
      ja: "極限まで焙じた茶の芳酵なアロマとクーベルチュールチョコレートの甘美な融合。しっとり、ねっとりした上品なくちどけは、お茶受けに好まれます。",
      en: "Stunning rich pairing of heavy fire-roasted tea leaves and gourmet import chocolate. Perfect elegant moisture finish to enchant your high-brow morning tea breaks.",
      id: "Perpaduan rasa eksotis teh hojicha panggang harum dengan cokelat impor premium. Sangat padat, lembut lembap, dan menyatu di mulut, teman santai teh pagi hari."
    },
    price: 3800
  }
];

export interface RoomItem {
  id: string;
  name: { ja: string; en: string; id: string };
  desc: { ja: string; en: string; id: string };
  sizeLabel: string;
  capacityLabel: string;
  amenities: { ja: string[]; en: string[]; id: string[] };
  price: number;
  imageUrl: string;
}

export const roomsData: RoomItem[] = [
  {
    id: "room-shisui",
    name: {
      ja: "離れ特別室「紫翠の間」— 嵐山竹林直望の貴賓席",
      en: "Detached Suite 'Shisui' — Living in the Majestic Bamboo",
      id: "Kamar Khusus 'Shisui' — Menyatu dengan Keagungan Hutan Arashiyama"
    },
    desc: {
      ja: "周囲から完全に独立した一客一邸の平屋風離れ。二面全面ガラス張りの広々とした縁側からは、視界いっぱいに遮るものなく嵐山の竹林が広がります。信楽焼の専用展望客室温泉からは、夜間のライトアップされた神聖な竹林をお愉しみいただけます。",
      en: "A fully detached, single-floor private residential suite offering unparalleled isolation. Giant glass screens flow seamlessly toward the dense Arashiyama groves. Watch pristine lighted bamboo shoots sway overhead from your freestanding custom-fired Shigaraki bath tub.",
      id: "Kamar vila mandiri yang terpisah menawarkan privasi mutlak. Jendela kaca raksasa menghadap langsung tanpa batas ke rimbunnya hutan Arashiyama. Manjakan diri di bak mandi air panas Shigaraki sembari menatap keindahan rumpun bambu menyala temaram di malam hari."
    },
    sizeLabel: "105㎡ / 和室12畳＋洋寝室＋十畳広縁",
    capacityLabel: "2〜5 名様",
    amenities: {
      ja: ["源泉かけ流し信楽焼露天風呂", "専用茶室カウンター", "京都綿糸プレミアム敷寝具", "オリジナルお茶香炉", "室内冷暖房完備", "無料高速Wi-Fi", "厳選日本茶セット一式"],
      en: ["Primal Source Shigaraki Hot Spring Bath", "Private Teahouse Counter Setup", "Kyoto Extra-staple Eco Bedding", "Aromatic Japanese Tea Incense Burner", "Full Induvial Air Con", "Giga Highspeed WiFi", "Organic Tea Brewing Kit Selection"],
      id: ["Bak Mandi Air Panas Shigaraki Alami", "Konter Penyeduh Teh Privat", "Kasur Katun Kyoto Organik Super", "Pewangi Alami Ruang Pembakar Daun Teh", "AC Individu Lengkap", "Koneksi WiFi Berkecepatan Tinggi", "Perangkat Penyeduh Teh Lengkap"]
    },
    price: 58000,
    imageUrl: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: "room-seika",
    name: {
      ja: "展望庭園室「静華の間」— 石庭を愛でる極上の平穏",
      en: "Garden View Suite 'Seika' — Watching the Stone Garden Silence",
      id: "Kamar Menghadap Taman 'Seika' — Menatap Damai Taman Batu Klasik"
    },
    desc: {
      ja: "白砂と美しい苔が見渡す限りに配置された、比類なき京風禅枯山水庭園を独占できる本館１階の特等客室。庭園に向けて設けられた月見縁台（テラス）にて、夕刻のそよ風の中でお抹茶をいただく、日本の極上な心の贅沢がここにあります。",
      en: "Commanding standard-bearer suite located on the first floor, boasting exclusive views over our Kyoto-style sand and moss dry landscape rock garden. A beautiful pine terrace invites you to share deep stargazing sessions with hot organic brewed genmaicha.",
      id: "Kamar utama di lantai satu dengan pemandangan eksklusif taman kering batu dan lumut khas Kyoto yang legendaris. Balkon kayu terbuka siap menemani teh sore Anda di antara desau angin sore, mewujudkan kemewahan sesungguhnya bagi batin Anda."
    },
    sizeLabel: "76㎡ / 和室10畳＋リビングスペース＋月見テラス",
    capacityLabel: "1〜4 名様",
    amenities: {
      ja: ["檜造り展望半露天風呂", "枯山水鑑賞ウッドデッキテラス", "オーガニック綿今治製リネン類", "室温自動調整冷暖房", "無料高速Wi-Fi", "お部屋専用日本茶葉セレクション"],
      en: ["Aromatic Cypress Wooden Indoor Bath", "Zen Stone Garden Gazing Pine Deck", "Primal Organic Certified Imabari Linens", "Full Induvial Air Con", "Giga Highspeed WiFi", "Artisanal Loose-Leaf Tea Tea Chest"],
      id: ["Bak Mandi Setengah Terbuka Kayu Hinoki", "Teras Kayu Menatap Taman Batu Zen", "Handuk & Seprai Organik Imabari Premium", "AC Penyesuai Suhu Pintar", "Koneksi WiFi Berkecepatan Tinggi", "Perangkat Teh Klasik dalam Kamar"]
    },
    price: 45000,
    imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80"
  }
];

export interface FaqItem {
  id: string;
  q: { ja: string; en: string; id: string };
  a: { ja: string; en: string; id: string };
}

export const faqData: FaqItem[] = [
  {
    id: "faq-1",
    q: {
      ja: "予約は事前に何日前から必要ですか？お席のみの訪問も可能ですか？",
      en: "How many days in advance should I book? Can I drop in without reservations?",
      id: "Berapa hari sebelumnya saya harus memesan? Bisakah saya datang langsung tanpa reservasi?"
    },
    a: {
      ja: "翠風庵では、食材の新鮮な仕入れとお茶室の完璧な調和を保つため、完全事前予約システムを導入しております。茶寮のお席のみのご利用も、原則として前日までにご予約いただくようになっておりますが、当日に空き席がある場合に限りお電話にて直前予約も承っております。お気軽にお問い合わせください。",
      en: "To preserve fresh local sourcing and ensure a serene private atmosphere, we run a strictly reserve-ahead venue. While dining and rooms must be reserved at least 24 hours prior to your desired slots, we do accept short-notice phone consultations on the day if chairs happen to remain available. Please ring our registry desk.",
      id: "Untuk menjaga kesegaran bahan makanan serta keheningan suasana, kami menerapkan sistem reservasi penuh. Layanan teh di lounge pun wajib dipesan setidaknya satu hari sebelumnya. Namun, kami menerima reservasi telepon darurat di hari H apabila masih tersedia kursi kosong terisi. Hubungi pihak kami dengan senang hati."
    }
  },
  {
    id: "faq-2",
    q: {
      ja: "食物アレルギーやグルテンフリー、宗教上の食事制限への対応は可能ですか？",
      en: "Do you accommodate food allergies, gluten-free, or Halal diet requests?",
      id: "Apakah ada opsi untuk alergi makanan, gluten-free, atau diet Halal bebas babi?"
    },
    a: {
      ja: "はい、誠心誠意対応させていただきます。当館ではアレルギー対応はもちろんのこと、ベジタリアン（菜食主義）やハラール（豚肉・アルコール不使用）、グルテンフリーの和菓子を事前に職人自ら丁寧に対応・手作りいたします。ご期待に沿うため、ご予約フォームへ具体的な制限事項を漏れなくご記入いただくか、ご予約日の3日前までにコンシェルジュまでお知らせください。",
      en: "Yes, we take extreme pride in accommodating all culinary restrictions safely. Our chefs prepare bespoke vegetarian, halal-friendly, dairy-free, or gluten-free Japanese confections and half-board meals using isolated workspaces upon early request. Please specify your absolute requirements down in the booking text box at least 3 days in advance.",
      id: "Tentu, kami berkomitmen menyajikan kebahagiaan kuliner bagi semua tamu. Tim kami siap menyiapkan menu penyesuaian untuk vegetarian, ramah halal (tanpa babi/alkohol), atau bebas gluten khas Jepang secara higienis. Silakan tuliskan informasi pantangan makan Anda secara lengkap pada formulir pemesanan paling lambat 3 hari sebelum kedatangan."
    }
  },
  {
    id: "faq-3",
    q: {
      ja: "子供連れでも宿泊または茶道体験を利用できますか？年齢制限はありますか？",
      en: "Can I bring young children to sleep or join the teahouse ceremonies? Are there age rules?",
      id: "Apakah boleh membawa anak-anak untuk menginap atau ikut upcara teh? Apakah ada batasan usia?"
    },
    a: {
      ja: "すべてのお客様が心安らぐ静和を愉しめる宿であり続けるため、茶道体験および静寂を優先するお時間帯（17:00以降の茶寮エリア）のご案内は、原則として【中学生（12歳以上）】のお客様より承っております。ご宿泊に関しましては、離れ特別室「紫翠の間」に限り他のお客様の静寂を損なわずにゆっくりお過ごしいただけるため、小さなお子様連れのご家族も温かく歓迎をさせていただいております。ご不明な点がございましたらご遠慮なくご相談ください。",
      en: "To preserve complete quiet state for all guests, our afternoon tea ceremony classes and evening tea lounge spaces (post 17:00) are reserved for children aged 12 years and above. For lodging, families bringing young toddlers are warmly welcomed exclusively in our detached 'Shisui' suite, where children can play freely without structural noise issues affecting adjoining suites.",
      id: "Demi menjaga ketenangan paripurna bagi seluruh tamu, upacara teh chado serta lounge teh sore hari (di atas pukul 17:00) hanya diperuntukkan bagi tamu berusia 12 tahun ke atas. Untuk menginap, keluarga yang membawa anak-anak kecil akan kami sambut dengan hangat khusus di vila eksklusif 'Shisui' yang terpisah, sehingga tidak terganggu kebisingan dinding kamar tetangga."
    }
  },
  {
    id: "faq-4",
    q: {
      ja: "チェックイン・チェックアウトの時間と、荷物の事前預かり／発送について教えてください。",
      en: "Can I store my luggage before check-in or ship items ahead to the tea house?",
      id: "Jam berapa check-in & check-out? Bolehkah menitipkan bagasi sebelum mendaftar?"
    },
    a: {
      ja: "ご宿泊のお客様のチェックイン時刻は 15:00、チェックアウト時刻は 11:00 でございます。チェックイン前およびチェックアウト後でも、フロントの広々した荷物別保管室に貴重品を含むお荷物を当日中いつでも無料でお預かり可能です。また、お荷物を事前に日本郵便やヤマト運輸でお送りいただく場合は、お届け予定日を「ご宿泊当日または前日」に設定し、送り状に「ご予約名（アルファベット/カタカナ）」を必ずご記入の上、翠風庵の宛先までご発送ください。フロントにて大切にお預かりいたします。",
      en: "Check-in time starts at 15:00, and checkout completes by 11:00. Guests are welcome to utilize our secure luggage room for free baggage storage on their reservation dates. If you wish to send your suitcases ahead via courier services (Yamato, DHL, Japan Post), kindly set the delivery date 1 day before arrival and ensure the booking reference name is clearly visible on the package labels.",
      id: "Waktu check-in dimulai pukul 15:00, dan check-out maksimal pukul 11:00. Anda dipersilakan menitipkan koper di ruang penitipan barang gratis kami di hari kedatangan maupun hari kepulangan. Jika Anda ingin mengirim koper terlebih dahulu lewat ekspedisi Jepang (Yamato/Japan Post), silakan atur tanggal pengiriman satu hari sebelum kedatangan dengan mencantumkan nama registrasi pemesanan pada label koper."
    }
  }
];
