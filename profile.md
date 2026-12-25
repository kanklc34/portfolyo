# Kan Kılıç

> Software Engineering student working on AI/ML, LLM systems and backend. B.Sc. Software Engineering, Istanbul Beykent University, 2023 – 2027 (expected). Istanbul, Türkiye.

Final-year Software Engineering student at Istanbul Beykent University (graduating 2027). I build machine learning, LLM and retrieval systems and the backend and apps around them: model compression, Turkish NLP, AI agents, computer vision. I evaluate models on independent data and report their limitations. Looking for internships and entry-level roles in AI/ML, backend and full-stack.

Turkish summary: İstanbul Beykent Üniversitesi Yazılım Mühendisliği son sınıf öğrencisiyim (2027 mezuniyet). Makine öğrenmesi, LLM ve bilgi erişimi sistemleri ile bunların etrafındaki backend ve uygulamaları geliştiriyorum: model sıkıştırma, Türkçe NLP, yapay zekâ ajanları, bilgisayarlı görü. Modelleri bağımsız veriyle değerlendirip sınırlılıklarını raporluyorum. AI/ML, backend ve full-stack alanlarında staj ve giriş seviyesi pozisyonlar arıyorum.

## Contact and profiles
- Email: kankilicdev@gmail.com
- Website: https://kanklc34.github.io/portfolyo/
- GitHub: https://github.com/kanklc34
- Hugging Face: https://huggingface.co/kanklc
- LinkedIn: https://www.linkedin.com/in/kankilic/
- Kaggle: https://www.kaggle.com/kankilic
- Medium: https://medium.com/@kanklc
- YouTube: https://www.youtube.com/@kankilic0

## Selected work

### Bilge-9B quantization (mixed-precision GPTQ)
Dec 2026 · solo · open model | Python, GPTQ 4/8-bit, vLLM, Hugging Face
Key result: 18.1 GB → 7.22 GB
- Compressed TÜBİTAK BİLGEM's Turkish Bilge-9B-base with mixed 4/8-bit GPTQ so it fits a single 16 GB T4 at 2048 context; only sensitive layers stay at 8-bit.
- Success criteria fixed before measuring. Mean difference on four Turkish benchmarks: −0.39 points (95% CI [−0.99, +0.24]).
- 8 concurrent requests: 219.3 tok/s on one T4, against 179.1 for the original on two T4s; about 2.2–2.5x on two T4s.
- Found a silent bug with vLLM 0.18.1 + transformers 4.57.6 (rope_theta read as 10,000 instead of 1,000,000) and re-ran every measurement.
- Limitation: Speed measured in one session with 8 short prompts; benchmarks are multiple-choice and math; no human evaluation of writing quality; tested only with vLLM 0.18.1. Built with Bilge; not endorsed by BİLGEM.
- Model: https://huggingface.co/kanklc/KanKilic-9B-GPTQ-w4w8-hizli
- Article (TR): https://medium.com/@kanklc/yerli-dil-modeli-bilge-9byi-%C3%BCcretsiz-tek-t4e-s%C4%B1%C4%9Fd%C4%B1rd%C4%B1m-ayn%C4%B1-donan%C4%B1mda-2-5-kat-h%C4%B1z-ac5a84a86e2b

### Alışkan: AI waste recognition and sorting guidance
2026 · team captain (3 people, faculty advisor) | PyTorch, ONNX Runtime, FastAPI, React, TypeScript, SQLAlchemy, GitHub Actions
Key result: 86.2% test · 59.18% field
- Led model work: curated data from 200K+ images, 9 classes, EfficientNetB3 with domain-adversarial training; 0.86 macro F1.
- Predictions below 60% confidence are sent to the user to confirm: the AI suggests, the person decides.
- Waste recognition, walking navigation to collection points, behaviour nudges (JITAI), Turkish assistant, institutional portal.
- Built most of the frontend; 27 integration tests (75% coverage), CI/CD, 100/100 Lighthouse accessibility. Started for TEKNOFEST Zero Waste competition.
- Limitation: Accuracy was 59.18% on 98 team-collected field photos; on an independent third-party set (n = 12,259), recall for one small class was 0.07. Source code is private.

### Kütük: offline Turkish hybrid search for Android
2026 · solo · open source | Kotlin, SQLite FTS5, TFLite, gte-multilingual-base
Key result: 2.4M chunks · nDCG@10 0.555
- Searches Turkish Wikipedia in airplane mode: BM25 and dense vectors fused with Reciprocal Rank Fusion, 2.27 GB index.
- Runs the embedding model on-device; custom Kotlin Unigram tokenizer and Zemberek stemming; APK released.
- Limitation: A search takes a few seconds in the current version.
- GitHub: https://github.com/kanklc34/kutuk
- APK: https://github.com/kanklc34/kutuk/releases

### Trendyol TEKNOFEST: e-commerce search relevance
2026 · team of 3 · Kaggle datathon | Python, LightGBM, SBERT, cross-encoders, FAISS
Key result: 91st of 377 teams
- Ranking pipeline over 250K+ labeled query–product pairs: cross-encoder reranking, FAISS hard negatives, GroupKFold, isotonic calibration.
- Used adversarial validation to trace the validation–leaderboard gap to a train/test mismatch. Private leaderboard rank (101st on public).

### TraceAI: incident diagnosis agent
2026 · solo · Gemma 4 Good Hackathon | Python, FastAPI, Gemma 4, React, TypeScript, SQLite (WAL)
Key result: 5 diagnostic tools
- For teams without an SRE: a Gemma 4 agent calls five tools in sequence, writes a root-cause analysis and streams each step to the UI (SSE).
- GitHub: https://github.com/kanklc34/traceai
- Demo video: https://youtu.be/NoZA7Yotsok

### ClearCart AI: multi-agent trust auditing
2026 · solo · BTK Akademi Hackathon | FastAPI, Gemini API, asyncio, React 19, Playwright
Key result: 3 agents · 0–100 score
- Advocate, Challenger and Judge agents audit a product page for dark patterns and misleading prices.
- Running the first two agents in parallel cut analysis time by about 50%.
- GitHub: https://github.com/kanklc34/ClearCart-AI
- Demo video: https://youtu.be/XQyMVfQDInM

## More projects

### Opitula: clinical conversation support (ongoing research)
2026–2027 · founder · capstone research | Turkish NLP
- Investigating whether omitted anamnesis items in Turkish doctor–patient conversations can be flagged during the visit. It does not diagnose. TÜBİTAK 2209-A proposal submitted, result pending; no validated results yet.

### PII-Maske-TR: Turkish PII masking
2026 · NLP course project · MIT · built with AI assistance | Python, regex, JavaScript browser extension, pytest
- Masks phone, Turkish ID number and e-mail before text reaches AI chatbots. F1 0.956–0.988 on the BTX24 test split (synthetic data); names and addresses are out of scope; 72 unit tests.
- GitHub: https://github.com/kanklc34/pii-maskeleme-tr
- Live demo: https://kanklc34.github.io/pii-maskeleme-tr/web/

### TrustLine: SIM-swap fraud trust scoring
2026 · solo · GSMA × Nokia MENA Ignite | FastAPI, LangGraph, Gemini, Next.js, Nokia CAMARA sandbox
- Deterministic risk scoring on telecom network signals; Gemini only explains the result. Reached the prototype phase (top 80 of 1,800+ registrations).
- GitHub: https://github.com/kanklc34/trustline

### MethaneLock: tamper-evident methane analysis record
2026 · solo · IEEE ClimateChain Hackathon | Python, Google Earth Engine, Solidity, Sepolia
- Z-score analysis of Sentinel-5P methane data; SHA-256 of the result recorded on a Sepolia contract; offline and contract tests. The real-data run flagged no anomaly.
- GitHub: https://github.com/kanklc34/methaneLock

### Mimo Kurye: courier re-planning
2026 · solo · OpenAI Codex Hackathon Istanbul | Gemini, OR-Tools, Python
- Turns a dispatcher's Turkish instruction into reviewable constraints, re-plans routes and checks them with an independent validator. Synthetic-data prototype.
- GitHub: https://github.com/kanklc34/mimo

### Turkmorf: Turkish morphological analyzer
2026 · private repository | Python, NLP
- 93.9% strict lemma accuracy on the Universal Dependencies development split.

### Atlas (Pusula AI): Turkish personal assistant
solo · private repository | Spring Boot, React, PostgreSQL, Ollama, Qwen2.5-3B (SFT/LoRA)
- Rule-based detection of 12 intents combined with a locally fine-tuned model; tasks, reminders, voice mode.

### Melis: Turkish text-to-speech voice
2026 · solo | TTS, LoRA
- LoRA fine-tuned a TTS model to create a Turkish voice character from scratch.
- Hugging Face Space: https://huggingface.co/spaces/kanklc/melis-tts-demo

### Fly-brain connectome experiment
2026 · solo experiment | MaleCNS connectome, reinforcement learning
- Model built on the open MaleCNS connectome (166,700 neurons, 124M synapses), trained on Turkish exam questions; 72% on topic classification. Control experiments do not support claiming it learned the exam.

### The Mentalist: multimodal deception-cue experiment
2026 · research experiment | PyTorch, MediaPipe, BiLSTM
- Visual and voice cues with late fusion; about 66.7% out-of-fold accuracy on 121 clips. Built to document limits, not to judge people.

### EDTS: multi-warehouse inventory and distribution
2026 · private repository | ASP.NET Core 8 MVC, MS SQL Server 2022, ADO.NET
- 41-table schema with views, stored procedures and triggers; lot, expiry and serial tracking; dual approval, RBAC, TOTP 2FA, audit log.

### Disaster communication ecosystem
2026 · TEKNOFEST 2242 | Flutter, Riverpod, Nearby Connections, SQLite, Ed25519
- Messaging over Bluetooth and Wi-Fi Direct without GSM or internet: multi-hop gossip routing, signed messages, offline map of 34,779 assembly points.

### TUMAP: open-data map platform
2026 · private repository | Django, DRF, MapLibre, pandas
- Earthquake, transport, weather, airport, traffic-camera and news data on one map, with role-based access.

### SağlıkYön: in-browser health triage
2026 · solo · open source · built for Turkcell's Future Technology Leaders competition | JavaScript, rule-based Turkish text matching
- Suggests department and urgency without sending health data to a server: 142 symptoms, 508-case regression set, about 45–50% faster matching with an inverted index. Not a diagnosis tool.
- GitHub: https://github.com/kanklc34/saglikyon
- Live: https://kanklc34.github.io/saglikyon/

## Apps and sites
- KariyerCraft: Scenario-based career guidance game (Next.js), team project for TEKNOFEST (https://kariyercraft.vercel.app/)
- Elimde Ne Var?: Recipe suggestions from ingredients at hand (React, Firebase) (https://elimdenevar.pages.dev)
- Kasap Pro: Offline point-of-sale with barcode scanning (.NET MAUI, SQLite), team of 4 (https://github.com/kanklc34/seller_system)
- EDTS Desktop: Client–server stock application (C#, .NET 8, SQL Server), team repository (https://github.com/kanklc34/edts)
- BorçDefteri: Offline-first debt ledger PWA (React) (https://borc-defteri.pages.dev)
- Personel Puantaj: Attendance and payroll tracking with Excel export (JavaScript) (https://kanklc34.github.io/personel-puantaj-sistemi/)
- Tilkitopya: First-grade learning games PWA (https://github.com/kanklc34/tilkitopya)
- Has Simit Evi: Bakery website with QR table menu (React) (https://github.com/kanklc34/hassimitevi)

## Publication
Conference abstract published in the book of abstracts; full paper not yet published.
Kılıç, K., Zeybek, E. H., Akgür, M., & İnan Barutçu, E. (2026). Design and Generalizability Analysis of a Human-Centered, AI-Supported Mobile/Web Platform for Sustainable Waste Sorting: ALIŞKAN. 5th Eurasian Conference on Human-Computer Interaction (HCI-E 2026), Istanbul, 21–22 November 2026. Book of Abstracts, p. 51 (published abstract).

## Writing
- BLUEVISION: HAVELSAN's maritime situational awareness system. KÜRE Encyclopedia, 2026: https://kureansiklopedi.com/tr/detay/bluevision-2f93a
- Fitting Bilge-9B on a single free T4 (Medium, Turkish): https://medium.com/@kanklc/yerli-dil-modeli-bilge-9byi-%C3%BCcretsiz-tek-t4e-s%C4%B1%C4%9Fd%C4%B1rd%C4%B1m-ayn%C4%B1-donan%C4%B1mda-2-5-kat-h%C4%B1z-ac5a84a86e2b
- The "significant increase" label in antibiotic-resistance surveillance is partly a sample-size effect (Medium): https://medium.com/@kanklc/the-significant-increase-label-in-antibiotic-resistance-surveillance-is-partly-a-sample-size-8e1c9a0109e6
- Database and Python articles (Medium): https://medium.com/@kanklc

## Public models
- https://huggingface.co/kanklc/KanKilic-9B-GPTQ-w4w8-hizli
- https://huggingface.co/kanklc/qwen2.5-7b-turkish
- https://huggingface.co/kanklc/saglikyon-v3-checkpoint
- https://huggingface.co/kanklc/saglikyon-e5-small-tr-onnx
- https://huggingface.co/kanklc/saglikyon-e5-small-tr-onnx-int8

## Competitions
- HackerRank Orchestrate (Dec 2026): 672nd of 4,459 (top ~15%); also took part in the Oct 2026 edition
- MENA Ignite Hackathon (GSMA × Nokia): prototype phase, top 80 of 1,800+ registrations
- Trendyol TEKNOFEST E-Commerce Competition: 91st of 377 teams
- Kaggle, Google Gemma 4 Developer Agent Competition: 1,294th of 7,139 teams
- Kaggle, Neural Debris Removal in Streak Detection Models: 317th of 567
- Turkcell Future Technology Leaders (2025): developed SağlıkYön for the competition
- OpenAI Codex Hackathon Istanbul: solo project presented to the jury
- Participant: IEEE ClimateChain Global Hackathon, Gemma 4 Good Hackathon, BTK Akademi Hackathon and Datathon (2026)

## Education and experience
- B.Sc. Software Engineering, Istanbul Beykent University, 2023 – 2027 (expected)
- Student Volunteer, UBMK 2026 (11th Int. Conference on Computer Sciences and Engineering, with IEEE). Sep 2026 · conference logistics, speaker support, participant relations
- Volunteer, CASREM: AI-based cognitive platform for renewable energy management (with EOS Sustainable Energy Solutions GmbH). 2024, 1 month · early task on modernizing a legacy codebase; attended the first project meeting

## Skills
- Machine learning: Python, PyTorch, scikit-learn, LightGBM, Hugging Face, NumPy, computer vision (EfficientNet, domain-adversarial training), evaluation (GroupKFold, adversarial validation, bootstrap CI, calibration)
- LLMs and agents: Gemini API, Gemma 4, Qwen2.5 SFT/LoRA, GPTQ quantization, vLLM, Ollama, tool calling, multi-agent orchestration, TTS fine-tuning
- NLP and retrieval: Turkish tokenization and stemming, SBERT, FAISS, BM25, hybrid retrieval (RRF), cross-encoder reranking
- Backend and data: FastAPI, ASP.NET Core 8, Spring Boot, Django, REST, SSE, JWT, RBAC, TOTP, PostgreSQL, MS SQL Server, SQLite FTS5
- Web and mobile: React, Next.js, TypeScript, JavaScript, Tailwind CSS, Kotlin (Android), Flutter, .NET MAUI
- Testing and delivery: pytest, integration testing, Playwright, Git, GitHub Actions, Docker (basic), ONNX Runtime, TFLite, Vercel, Render
- Languages: Python, TypeScript, JavaScript, Java, C#, Kotlin, SQL
- Spoken languages: Turkish (native), English (intermediate, B1)

## Certificates and events
- HackerRank Orchestrate (December 2026), HackerRank, 2026-12
- HackerRank Orchestrate – Participation, HackerRank, 2026-10
- HCI-E 2026 – Presenter and Participant, Istanbul Beykent University, 2026-11
- IEEE ClimateChain Global Hackathon – Participation, IEEE, 2026-11
- UBMK 2026 – Student Volunteer, IEEE / ABV, 2026-09
- DATATHON 2026, BTK Akademi, 2026-07
- HACKATHON 2026, BTK Akademi, 2026-07
- Teknoloji Zirvesi, Coderspace, 2026-06
- IBM AI4Future – Advanced, Kodluyoruz, 2026-05
- 27. Yönetim Bilimleri Kongresi, İTÜ İşletme Mühendisliği Kulübü, 2026-05
- Make Agentic AI Work for You, IBM, 2026-04
- CyberStart 2.0 – Basic, Kodluyoruz / IBM, 2026-04
- Kariyer ve Gelişim Haftası, Ford Otosan, 2026-04
- AI4Future – Beginner, IBM / Kodluyoruz, 2026-03
- Enterprise Design Thinking Practitioner, IBM, 2026-03
- Cybersecurity Fundamentals, IBM, 2026-03
- Getting Started with Cybersecurity, IBM, 2026-03
- Getting Started with Generative AI, IBM, 2026-03
- AI Fluency for Students, Anthropic, 2026-03
- Kariyer ve Yetkinlik Buluşmaları, Savunma Sanayii Akademi, 2026-03
- AI Fundamentals, IBM, 2026-02
- Lifelong Professional Skills, IBM, 2026-02
- 24. Akademik Bilişim Konferansı, Istanbul Beykent University, 2026-02
- Cloud, Coderspace, 2026-02
- FIN-E SUMMIT, Öğrenci Kariyeri, 2026-02
- Drive the Future: Teknoloji Trendleri ve Girişim, Turkcell, 2025-12
- Decode the Team, Turkcell, 2025-12
- ChatGPT ve Prompt Mühendisliği (Garanti BBVA Genç), Coderspace, 2025-12
- Think Tech, Coderspace, 2025-12
- Gelecek Hayalim Zirvesi II, Coderspace, 2025-12
- Play Smarter: Yapay Zeka ile Oyun Geliştirme, Istanbul Beykent University, 2025-11
- Yapay Zeka ve Sağlık Hizmetlerinde Trendler, Istanbul Beykent University, 2025-10
- Yapay Zekaya Giriş, BTK Akademi, 2025-05
- Kariyer ve Gelişim Haftası, Ford Otosan, 2025-04
- Unity ile Dijital Oyun Geliştirmeye Giriş, BTK Akademi, 2025-03
- Microsoft Azure Fundamentals training (course, not the exam), Miuul, 2025-03
- Vodafone'da Bir Gün: Network, Vodafone, 2025-03
- Cloud & DevOps Day, Coderspace, 2025-02
- Kariyer ve Yetkinlik Buluşmaları-1, Savunma Sanayii Akademi, 2024-12
Also attended: AWS Cloud and AI Day Türkiye (2026).
