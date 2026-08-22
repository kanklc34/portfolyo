/**
 * Proje verisi — kural tabanlı chatbot'un tek veri kaynağı.
 * Yeni bir proje eklemek için bu diziye bir obje eklemek yeterli;
 * HTML/JS başka hiçbir yerde değiştirilmesine gerek yok.
 *
 * category: 'ai' | 'web' | 'desktop' | 'mobile'
 * links/media alanlarında olmayan (null) bağlantılar chatbot'ta otomatik gizlenir.
 */
const PROJECTS_DATA = [
    {
        id: "clearcart-ai",
        name: "ClearCart AI",
        category: "ai",
        badge: "BTK Hackathon 2026",
        problem: "E-ticaret sitelerindeki yapay indirim ve dark pattern'ları kullanıcı tek başına fark edemiyor.",
        tagline: "E-ticaret dark pattern'larını 3 bağımsız AI ajanıyla denetleyen çok ajanlı güven motoru.",
        tech: ["FastAPI", "Gemini API", "Playwright", "React 19", "TypeScript"],
        links: { github: "https://github.com/kanklc34/ClearCart-AI", live: null },
        media: { video: "https://youtu.be/XQyMVfQDInM" }
    },
    {
        id: "traceai",
        name: "TraceAI",
        category: "ai",
        badge: "Gemma 4 Hackathon",
        problem: "Küçük ekiplerin 7/24 SRE nöbeti tutacak bütçesi yok, arızalar gece fark edilmeden kalabiliyor.",
        tagline: "Düşük kaynaklı organizasyonlar için sistem arızalarını otonom teşhis eden Gemma 4 SRE ajanı.",
        tech: ["Gemma 4", "FastAPI", "React", "SQLite WAL", "Ollama"],
        links: { github: "https://github.com/kanklc34/traceai", live: null },
        media: { video: "https://youtu.be/NoZA7Yotsok" }
    },
    {
        id: "saglikyon",
        name: "SağlıkYön",
        category: "ai",
        badge: null,
        problem: "Kullanıcılar şikayetleriyle hangi branşa, ne aciliyetle başvuracağını bilmiyor.",
        tagline: "API maliyeti olmayan, tamamen istemci tarafında çalışan kural tabanlı sağlık ön-değerlendirme sistemi.",
        tech: ["Vanilla JavaScript (ES6 Modules)", "NLP", "PWA"],
        links: { github: "https://github.com/kanklc34/saglikyon", live: "https://kanklc34.github.io/saglikyon/" },
        media: { video: null }
    },
    {
        id: "pusula-ai",
        name: "Pusula AI",
        category: "ai",
        badge: null,
        problem: "Görev, hatırlatıcı ve günlük bilgi ihtiyaçları birbirinden kopuk uygulamalarda dağınık kalıyor.",
        tagline: "Kural tabanlı niyet tespiti ve yerel LLM entegrasyonuyla çalışan Türkçe kişisel yapay zeka asistanı.",
        tech: ["Spring Boot 3.5", "Java", "React 19", "PostgreSQL", "Ollama (SFT)"],
        links: { github: null, live: null },
        media: { video: null }
    },
    {
        id: "elimde-ne-var",
        name: "Elimde Ne Var?",
        category: "ai",
        badge: null,
        problem: "\"Elimdeki malzemelerle ne pişirsem?\" sorusuna hızlı ve kişiselleştirilmiş bir cevap yok.",
        tagline: "Eldeki malzemelere, öğüne ve diyet tercihine göre tarif öneren, sağlık profili hesaplayan akıllı mutfak asistanı.",
        tech: ["React", "Firebase Firestore", "Firebase Auth"],
        links: { github: null, live: "https://elimdenevar.pages.dev" },
        media: { video: null }
    },
    {
        id: "kariyercraft",
        name: "KariyerCraft",
        category: "ai",
        badge: "Teknofest Projesi · Takım Projesi",
        problem: "Kariyer seçimi genelde sınav puanına ya da yüzeysel testlere dayanıyor.",
        tagline: "Klasik testler yerine senaryo tabanlı davranış analiziyle kariyer önerisi sunan platform.",
        tech: ["Next.js", "TypeScript", "React", "Tailwind CSS"],
        links: { github: null, live: "https://kariyercraft.vercel.app/" },
        media: { video: null }
    },
    {
        id: "tumap",
        name: "TUMAP",
        category: "web",
        badge: "Geo Intelligence Platform",
        problem: "Türkiye'ye özel açık veriler (deprem, ulaşım, kamera vb.) dağınık ve yetkisiz erişime açık.",
        tagline: "Türkiye'ye özel açık veri ve canlı kaynakları rol tabanlı erişimle harita üzerinde birleştiren istihbarat platformu.",
        tech: ["Django 6", "Django REST Framework", "MapLibre", "pandas"],
        links: { github: null, live: null },
        media: { video: null }
    },
    {
        id: "edts-mvc",
        name: "EDTS",
        category: "web",
        badge: null,
        problem: "Çok depolu işletmelerde stok/lot takibi ve satış onay süreçleri güvenli şekilde yönetilemiyor.",
        tagline: "41 tablolu normalize şema, RBAC + TOTP korumalı çok depolu kurumsal stok yönetim SaaS'ı.",
        tech: ["ASP.NET Core 8 MVC", "MS SQL Server 2022", "Bootstrap 5"],
        links: { github: null, live: null }, // repo şu an private
        media: { video: null, image: "images/projects/edts-mvc.webp" } // bu dosyayı eklediğinde otomatik görünür
    },
    {
        id: "borc-defteri",
        name: "BorçDefteri",
        category: "web",
        badge: null,
        problem: "Kişisel borç/alacak takibi dağınık notlarla ya da ağır muhasebe araçlarıyla yapılıyor.",
        tagline: "Kişisel borç/alacak takibini kolaylaştıran, tamamen çevrimdışı çalışabilen PWA.",
        tech: ["React", "PWA", "LocalStorage"],
        links: { github: "https://github.com/kanklc34/borc-defteri", live: "https://borc-defteri.pages.dev" },
        media: { video: null }
    },
    {
        id: "personel-puantaj",
        name: "Personel Puantaj Sistemi",
        category: "web",
        badge: null,
        problem: "Küçük işletmelerde personel devam takibi elle, hataya açık şekilde yapılıyor.",
        tagline: "İnternet bağlantısı gerektirmeyen, Excel raporlamalı personel maaş/puantaj takip uygulaması.",
        tech: ["JavaScript", "SheetJS", "PWA", "LocalStorage"],
        links: { github: "https://github.com/kanklc34/personel-puantaj-sistemi", live: "https://kanklc34.github.io/personel-puantaj-sistemi/" },
        media: { video: null }
    },
    {
        id: "kasap-pro",
        name: "Kasap Pro",
        category: "desktop",
        badge: "Takım Projesi",
        problem: "Kasap işletmeleri barkod, tartı ve veresiye takibi için birbirinden kopuk sistemler kullanıyor.",
        tagline: "Kasap ve şarküteri işletmeleri için çevrimdışı öncelikli mPOS ve finansal yönetim sistemi.",
        tech: [".NET 9 MAUI", "C#", "SQLite", "MVVM"],
        links: { github: "https://github.com/kanklc34/seller_system", live: null },
        media: { video: null }
    },
    {
        id: "afet-iletisim-ekosistemi",
        name: "Afet İletişim Ekosistemi",
        category: "mobile",
        badge: "Teknofest 2242",
        problem: "Büyük depremlerde GSM şebekeleri çöküyor, insanlar yardım çağıramıyor.",
        tagline: "GSM/internet olmadan Bluetooth ve WiFi Direct üzerinden çalışan, kriptografik olarak imzalanmış mesh afet iletişim sistemi.",
        tech: ["Flutter", "Riverpod", "Google Nearby Connections", "Ed25519"],
        links: { github: null, live: null }, // repo şu an private
        media: { video: null, image: "images/projects/afet-iletisim-ekosistemi.webp" } // bu dosyayı eklediğinde otomatik görünür
    }
];

// Kategori butonlarının etiket/emoji/eşleştirme tanımı — chatbot.js bunu okur.
const PROJECT_CATEGORIES = [
    { key: "ai", label: "🤖 AI & Akıllı Sistemler", match: ["ai"] },
    { key: "web", label: "🌐 Web & PWA", match: ["web"] },
    { key: "mobile-desktop", label: "💻 Mobil & Masaüstü", match: ["desktop", "mobile"] }
];