/**
 * Kural tabanlı, buton güdümlü portfolyo asistanı.
 * Serbest metin girişi YOK — tüm gezinme önceden tanımlı seçeneklerle yapılır.
 * Veri kaynağı: js/data/projects-data.js (PROJECTS_DATA, PROJECT_CATEGORIES)
 */
document.addEventListener('DOMContentLoaded', () => {
    const fab = document.getElementById('chatbot-fab');
    const panel = document.getElementById('chatbot-panel');
    const closeBtn = document.getElementById('chatbot-close');
    const messagesEl = document.getElementById('chatbot-messages');
    const optionsEl = document.getElementById('chatbot-options');

    if (!fab || !panel) return; // widget markup yoksa sessizce çık

    let opened = false;

    // ---- Panel aç/kapa ----
    const openPanel = () => {
        panel.hidden = false;
        fab.setAttribute('aria-expanded', 'true');
        if (!opened) {
            opened = true;
            showRoot(); // ilk açılışta karşılama mesajı
        }
        messagesEl.scrollTop = messagesEl.scrollHeight;
    };

    const closePanel = () => {
        panel.hidden = true;
        fab.setAttribute('aria-expanded', 'false');
    };

    fab.addEventListener('click', () => (panel.hidden ? openPanel() : closePanel()));
    closeBtn?.addEventListener('click', closePanel);

    // ---- Mesaj/rozet render yardımcıları ----
    function addBotMessage(text) {
        const bubble = document.createElement('div');
        bubble.className = 'chatbot-msg chatbot-msg-bot';
        bubble.textContent = text;
        messagesEl.appendChild(bubble);
    }

    function addUserMessage(text) {
        const bubble = document.createElement('div');
        bubble.className = 'chatbot-msg chatbot-msg-user';
        bubble.textContent = text;
        messagesEl.appendChild(bubble);
    }

    function addTechChips(techList) {
        const wrap = document.createElement('div');
        wrap.className = 'chatbot-msg chatbot-msg-bot chatbot-chips';
        techList.slice(0, 6).forEach((t) => {
            const chip = document.createElement('span');
            chip.className = 'chatbot-chip';
            chip.textContent = t;
            wrap.appendChild(chip);
        });
        messagesEl.appendChild(wrap);
    }

    function showTyping(callback) {
        const typing = document.createElement('div');
        typing.className = 'chatbot-msg chatbot-msg-bot chatbot-typing';
        typing.innerHTML = '<span></span><span></span><span></span>';
        messagesEl.appendChild(typing);
        messagesEl.scrollTop = messagesEl.scrollHeight;
        setTimeout(() => {
            typing.remove();
            callback();
            messagesEl.scrollTop = messagesEl.scrollHeight;
        }, 380);
    }

    function setOptions(options) {
        optionsEl.innerHTML = '';
        options.forEach((opt) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'chatbot-option-btn';
            btn.textContent = opt.label;
            btn.addEventListener('click', () => {
                addUserMessage(opt.label);
                optionsEl.innerHTML = '';
                showTyping(opt.onSelect);
            });
            optionsEl.appendChild(btn);
        });
    }

    function addProjectImage(project) {
        if (!project.media.image) return;

        const wrap = document.createElement('div');
        wrap.className = 'chatbot-msg chatbot-image';

        const img = document.createElement('img');
        img.src = project.media.image;
        img.alt = `${project.name} ekran görüntüsü`;
        img.loading = 'lazy';

        // Görsel henüz eklenmemişse kırık ikon yerine sessizce bilgi mesajına düş.
        img.addEventListener('error', () => {
            wrap.remove();
            addBotMessage('🖼️ Ekran görüntüsü yakında eklenecek.');
        }, { once: true });

        wrap.appendChild(img);
        messagesEl.appendChild(wrap);
    }

    function linkButtonsRow(links) {
        if (!links.length) return;
        const wrap = document.createElement('div');
        wrap.className = 'chatbot-msg chatbot-links';
        links.forEach(({ label, url }) => {
            const a = document.createElement('a');
            a.href = url;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.className = 'chatbot-link-btn';
            a.textContent = label;
            wrap.appendChild(a);
        });
        messagesEl.appendChild(wrap);
    }

    // ---- Görünümler ----
    function showRoot() {
        addBotMessage('Merhaba! 👋 Ben Kan\'ın portfolyo asistanıyım.');
        addBotMessage('Sana nasıl yardımcı olabilirim?');
        setOptions([
            { label: '🗂️ Projelerimi Göster', onSelect: showCategories },
            { label: '📩 İletişime Geç', onSelect: showContact },
            { label: '📄 CV İndir', onSelect: doCvDownload }
        ]);
    }

    function backToRootOption() {
        return { label: '🏠 Ana Menü', onSelect: showRoot };
    }

    function showCategories() {
        addBotMessage('Hangi alandaki projelere bakmak istersin?');
        const opts = PROJECT_CATEGORIES.map((cat) => ({
            label: cat.label,
            onSelect: () => showProjectList(cat)
        }));
        opts.push(backToRootOption());
        setOptions(opts);
    }

    function showProjectList(category) {
        const projects = PROJECTS_DATA.filter((p) => category.match.includes(p.category));
        addBotMessage(`${category.label} kategorisinde ${projects.length} proje var. Hangisine bakalım?`);
        const opts = projects.map((p) => ({
            label: p.badge ? `${p.name} · ${p.badge}` : p.name,
            onSelect: () => showProjectDetail(p, category)
        }));
        opts.push({ label: '⬅️ Diğer Kategoriler', onSelect: showCategories });
        opts.push(backToRootOption());
        setOptions(opts);
    }

    function showProjectDetail(project, category) {
        addBotMessage(`${project.name}${project.badge ? ' — ' + project.badge : ''}`);
        addBotMessage(`🎯 Sorun: ${project.problem}`);
        addBotMessage(`💡 ${project.tagline}`);
        addTechChips(project.tech);
        addProjectImage(project);

        const links = [];
        if (project.links.github) links.push({ label: 'Kod ↗', url: project.links.github });
        if (project.links.live) links.push({ label: 'Canlı Site ↗', url: project.links.live });
        if (project.media.video) links.push({ label: 'Video ↗', url: project.media.video });
        linkButtonsRow(links);

        if (!links.length && !project.media.image) {
            addBotMessage('Bu proje şu an herkese açık bir bağlantı içermiyor — merak ettiğin bir şey varsa iletişim bölümünden bana ulaşabilirsin.');
        }

        setOptions([
            { label: '⬅️ Diğer Projeler', onSelect: () => showProjectList(category) },
            backToRootOption()
        ]);
    }

    function showContact() {
        addBotMessage('Beni şu kanallardan bulabilirsin:');
        const links = [
            { label: '📧 E-posta Gönder', url: 'mailto:kankilicdev@gmail.com' },
            { label: '💻 GitHub', url: 'https://github.com/kanklc34' },
            { label: '💼 LinkedIn', url: 'https://www.linkedin.com/in/kankilic' },
            { label: '🤗 Hugging Face', url: 'https://huggingface.co/kanklc' }
        ];
        linkButtonsRow(links);
        setOptions([backToRootOption()]);
    }

    function doCvDownload() {
        const a = document.createElement('a');
        a.href = 'cv/kan-kilic-cv.pdf';
        a.download = '';
        document.body.appendChild(a);
        a.click();
        a.remove();

        if (typeof gtag !== 'undefined') {
            gtag('event', 'download', { event_category: 'CV', event_label: 'Chatbot CV Download', value: 1 });
        }

        addBotMessage('CV indirildi! 📄 Başka bir konuda yardımcı olabilir miyim?');
        setOptions([backToRootOption()]);
    }
});