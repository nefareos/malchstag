(() => {
    const tg = window.Telegram?.WebApp;
    const VERSION = "0.6.3";
    const GUIDE_KEY = "mh-hide-guide-v2";
    const WIDTH = 1670;
    const HEIGHT = 941;
    const FRAME_GAP = 6;

    // ========================================
    // ТОМ I — ПРОЛОГ И ГЛАВЫ
    // ========================================

    const chapters = [
        {
            id: "prologue-v3",
            volume: 1,
            number: 0,
            title: "Пролог",
            published: true,
            cover: "comics/prologue/v3-001.png",
            pages: Array.from(
                { length: 8 },
                (_, i) => ({
                    image: "comics/prologue/v3-" +
                        String(i + 1).padStart(3, "0") +
                        ".png"
                })
            )
        },

        ...Array.from(
            { length: 5 },
            (_, i) => ({
                id: "chapter-" +
                    String(i + 1).padStart(2, "0"),
                volume: 1,
                number: i + 1,
                title: "Глава " + (i + 1),
                published: false,
                cover: null,
                pages: []
            })
        )
    ];

    // ========================================
    // ДИЗАЙН MALHSTAG
    // ========================================

    const style = document.createElement("style");

    style.textContent = `
        .mh-library-cover {
            text-align: center;
            background: radial-gradient(
                ellipse at center,
                #47252B,
                #301D23,
                #18181B
            );
            border: 1px solid #78434C;
            border-radius: 12px;
            padding: 35px 15px;
            margin-bottom: 25px;
        }

        .mh-library-cover h2 {
            font-family: Georgia, serif;
            color: #F2F2F2;
            letter-spacing: 5px;
        }

        .mh-library-emblem {
            display: block;
            width: min(140px, 48%);
            aspect-ratio: 1;
            height: auto;
            object-fit: contain;
            border: 1px solid #69232B;
            border-radius: 50%;
            background: #101013;
            margin: auto;
        }

        .mh-muted {
            color: #B0B0B5;
            font-size: 12px;
        }

        .mh-volume {
            background: #242427;
            border: 1px solid #78434C;
            border-radius: 10px;
            margin: 15px 0;
            overflow: hidden;
        }

        .mh-volume summary {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 22px 16px;
            cursor: pointer;
            list-style: none;
            background: #301D23;
        }

        .mh-volume summary::-webkit-details-marker {
            display: none;
        }

        .mh-volume-icon {
            font-family: Georgia, serif;
            font-size: 30px;
            color: #F2F2F2;
            border: 1px solid #78434C;
            border-radius: 5px;
            width: 48px;
            height: 60px;
            display: grid;
            place-items: center;
            flex-shrink: 0;
        }

        .mh-volume-info {
            flex: 1;
            min-width: 0;
        }

        .mh-volume-name {
            font-family: Georgia, serif;
            color: #F2F2F2;
            font-size: 22px;
            letter-spacing: 3px;
            margin-bottom: 8px;
        }

        .mh-volume-arrow {
            color: #F2F2F2;
            font-size: 24px;
            transition: transform 0.2s;
        }

        .mh-volume[open] .mh-volume-arrow {
            transform: rotate(180deg);
        }

        .mh-volume-content {
            padding: 0 15px 12px;
        }

        .mh-chapter-card {
            box-sizing: border-box;
            width: 100%;
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 16px 0;
            text-align: left;
            background: transparent;
            color: #F2F2F2;
            border: none;
            border-bottom: 1px solid #56343C;
            border-radius: 0;
            cursor: pointer;
        }

        .mh-chapter-card:disabled {
            cursor: default;
            opacity: 0.7;
        }

        .mh-chapter-cover {
            width: 100px;
            flex-shrink: 0;
            aspect-ratio: 1670 / 941;
            background: #301D23;
            border: 1px solid #56343C;
            border-radius: 5px;
            display: grid;
            place-items: center;
            color: #F2F2F2;
            font-size: 25px;
            font-family: Georgia, serif;
            overflow: hidden;
        }

        .mh-chapter-cover img {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: contain;
        }

        .mh-chapter-info {
            flex: 1;
            min-width: 0;
        }

        .mh-chapter-name {
            color: #F2F2F2;
            font-size: 16px;
            font-weight: bold;
            margin-bottom: 6px;
        }

        .mh-chapter-status {
            color: #B0B0B5;
            font-size: 12px;
        }

        .mh-available {
            color: #FF9292;
        }

        .mh-action {
            background: #301D23;
            color: #F2F2F2;
            border: 1px solid #78434C;
            border-radius: 8px;
            padding: 12px 16px;
            cursor: pointer;
            font-size: 14px;
        }

        .mh-primary {
            display: block;
            width: 100%;
            box-sizing: border-box;
            background: #A82532;
            border: 1px solid #D65B65;
            margin-top: 15px;
            padding: 16px;
        }

        #mhReader, #mhGuide {
            position: fixed;
            inset: 0;
            width: 100%;
            height: 100%;
            box-sizing: border-box;
            z-index: 99999;
            margin: 0;
            border: 0;
            background: #000;
            color: #F2F2F2;
            font-family: Arial, sans-serif;
        }

        #mhReader {
            padding: 0;
            overflow: hidden;
        }

        #mhGuide {
            background: #18181B;
            overflow-y: auto;
            overscroll-behavior: contain;
            -webkit-overflow-scrolling: touch;
            padding: 24px;
            padding-top: calc(20px + var(--tg-safe-area-inset-top, 0px) + var(--tg-content-safe-area-inset-top, 0px));
            padding-bottom: calc(24px + var(--tg-safe-area-inset-bottom, 0px) + var(--tg-content-safe-area-inset-bottom, 0px));
            padding-left: calc(18px + var(--tg-safe-area-inset-left, 0px));
            padding-right: calc(18px + var(--tg-safe-area-inset-right, 0px));
        }

        .mh-guide-card {
            max-width: 680px;
            margin: auto;
            line-height: 1.6;
        }

        .mh-brand {
            text-align: center;
            color: #F2F2F2;
            font-family: Georgia, serif;
            letter-spacing: 5px;
            padding: 15px 0;
        }

        .mh-guide-title {
            text-align: center;
            font-family: Georgia, serif;
            font-size: 24px;
            color: #F2F2F2;
        }

        .mh-guide-text {
            text-align: center;
            color: #B0B0B5;
        }

        .mh-guide-item {
            padding: 15px 0;
            border-bottom: 1px solid #56343C;
        }

        .mh-guide-item strong {
            display: block;
            margin-bottom: 5px;
        }

        .mh-guide-item small {
            color: #B0B0B5;
        }

        .mh-guide-logo {
            display: block;
            width: 76px;
            height: 76px;
            object-fit: contain;
            border-radius: 50%;
            border: 1px solid #69232B;
            margin: 0 auto;
        }
        .mh-guide-tabs {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 8px;
            margin: 20px 0;
        }
        .mh-guide-tabs button {
            min-height: 48px;
            padding: 10px 6px;
            border: 1px solid #78434C;
            border-radius: 8px;
            background: #242427;
            color: #F2F2F2;
            font: inherit;
            font-size: 13px;
            cursor: pointer;
        }
        .mh-guide-tabs button[aria-pressed="true"] {
            background: #A82532;
            border-color: #E77C82;
            font-weight: bold;
        }
        .mh-guide-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(min(100%, 245px), 1fr));
            gap: 12px;
            margin: 18px 0;
        }
        .mh-guide-example {
            min-width: 0;
            background: #242427;
            border: 1px solid #56343C;
            border-radius: 10px;
            padding: 14px;
        }
        .mh-guide-example svg {
            display: block;
            width: 100%;
            max-width: 245px;
            height: auto;
            margin: 0 auto 10px;
        }
        .mh-guide-example strong {
            display: block;
            color: #F2F2F2;
            font-size: 15px;
            margin-bottom: 5px;
        }
        .mh-guide-example small {
            display: block;
            color: #B0B0B5;
            font-size: 13px;
            line-height: 1.5;
        }
        .mh-guide-remember {
            display: flex;
            align-items: center;
            gap: 10px;
            margin: 22px 0 12px;
            padding: 12px;
            background: #242427;
            border: 1px solid #56343C;
            border-radius: 8px;
            cursor: pointer;
        }
        .mh-guide-remember input {
            width: 22px;
            height: 22px;
            flex-shrink: 0;
            accent-color: #C91F2D;
        }
        .mh-guide-note {
            font-size: 12px;
            color: #B0B0B5;
            margin: 8px 0 16px;
        }
        #mhGuide button:focus-visible, #mhGuide input:focus-visible {
            outline: 2px solid #FF9292;
            outline-offset: 3px;
        }
        #mhGuide .mh-guide-title { margin: 18px 0 10px; }
        #mhGuide .mh-rotate-image { max-width: 360px; margin: auto; }

        .mh-stream {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            margin: 0;
            padding: 0;
            overflow-y: auto;
            overflow-x: hidden;
            overscroll-behavior: contain;
            overflow-anchor: none;
            background: #000;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
        }

        .mh-stream::-webkit-scrollbar {
            display: none;
        }

        .mh-frame-slot {
            position: relative;
            display: block;
            width: 100%;
            aspect-ratio: 1670 / 941;
            background: #000;
            margin: 0 0 ${FRAME_GAP}px;
            padding: 0;
        }

        .mh-frame {
            display: block;
            width: 100%;
            max-width: none;
            height: 100%;
            margin: 0;
            padding: 0;
            border: 0;
            border-radius: 0;
            object-fit: contain;
            user-select: none;
            -webkit-user-select: none;
            -webkit-user-drag: none;
        }

        .mh-image-error {
            width: 100%;
            height: 100%;
            display: grid;
            place-content: center;
            justify-items: center;
            gap: 12px;
            background: #242427;
            text-align: center;
            color: #F2F2F2;
            font-size: 13px;
        }

        .mh-controls {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            z-index: 5;

            padding-top: calc(
                var(--tg-safe-area-inset-top, 0px) +
                var(--tg-content-safe-area-inset-top, 0px)
            );

            padding-left: calc(
                12px + var(--tg-safe-area-inset-left, 0px) +
                var(--tg-content-safe-area-inset-left, 0px)
            );

            padding-right: calc(
                12px + var(--tg-safe-area-inset-right, 0px) +
                var(--tg-content-safe-area-inset-right, 0px)
            );

            background: rgba(0, 0, 0, 0.88);
        }

        .mh-toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            padding: 10px 0;
            gap: 8px;
        }

        .mh-toolbar button {
            flex-shrink: 0;
        }

        .mh-progress {
            height: 3px;
            background: #56343C;
        }

        .mh-progress div {
            height: 100%;
            width: 0%;
            background: #E53935;
        }

        .mh-end {
            padding: 70px 20px;
            text-align: center;
            background: #18181B;
        }

        .mh-end-buttons {
            max-width: 440px;
            margin: 20px auto;
        }

        .mh-status {
            padding: 8px 0;
            color: #F2F2F2;
            font-size: 12px;
        }

        #mhReader [hidden],
        #mhGuide [hidden] {
            display: none !important;
        }
    `;

    document.head.appendChild(style);

    // ========================================
    // НАСТРОЙКИ И ПРОГРЕСС
    // ========================================

    function readStorage(key, fallback = null) {
        try {
            return localStorage.getItem(key) ?? fallback;
        } catch {
            return fallback;
        }
    }

    function writeStorage(key, value) {
        try {
            localStorage.setItem(key, String(value));
        } catch {}
    }

    function safeCall(action) {
        try {
            action();
        } catch (error) {
            console.warn(error);
        }
    }

    function makeButton(text, action, primary = false) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "mh-action";
        button.textContent = text;
        button.onclick = action;

        if (primary) {
            button.classList.add("mh-primary");
        }

        return button;
    }

    function makeText(tag, text, className = "") {
        const element = document.createElement(tag);

        element.textContent = text;
        element.className = className;

        return element;
    }

    function isPublished(chapter) {
        return chapter.published === true &&
            chapter.pages.length > 0;
    }

    function getPosition(chapter) {
        const value = Number(
            readStorage(
                "mh-position-" + chapter.id, "0"
            )
        );

        return Number.isFinite(value)
            ? Math.max(0, value)
            : 0;
    }

    function roman(number) {
        return ["", "I", "II", "III", "IV",
            "V", "VI", "VII", "VIII", "IX", "X"
        ][number] || String(number);
    }

    function volumeName(number) {
        return "Том " + roman(number);
    }

    function getNextChapter(chapter) {
        const ordered = [...chapters].sort(
            (a, b) =>
                a.volume - b.volume ||
                a.number - b.number
        );

        const index = ordered.findIndex(
            item => item.id === chapter.id
        );

        const next = ordered[index + 1];

        return next && isPublished(next)
            ? next
            : null;
    }

    const expandedVolumes = new Set();

    let activeReader = null;
    let activeGuide = null;

    // ========================================
    // БИБЛИОТЕКА — ВЫБОР ТОМА
    // ========================================

    function renderLibrary() {
        const panel =
            document.getElementById("sectionContent");

        const sectionTitle =
            document.getElementById("sectionTitle");

        if (!panel || !sectionTitle) return;

        sectionTitle.textContent = "Комикс";

        panel.replaceChildren();

        const cover = document.createElement("div");

        cover.className = "mh-library-cover";

        cover.innerHTML = `
            <img class="mh-library-emblem" src="logo.webp" alt="Эмблема MALHSTAG">
            <h2>МАЛХСТАГ</h2>

            <p class="mh-muted">
                Мрачное психологическое фэнтези
            </p>

            <p class="mh-muted">
                Официальный комикс
            </p>
        `;

        panel.appendChild(cover);

        panel.appendChild(
            makeText("h2", "Библиотека")
        );

        const volumes = [
            ...new Set(chapters.map(c => c.volume))
        ].sort((a, b) => a - b);

        volumes.forEach(volume => {
            const volumeChapters = chapters
                .filter(c => c.volume === volume)
                .sort((a, b) => a.number - b.number);

            const publishedCount = volumeChapters
                .filter(isPublished).length;

            const details =
                document.createElement("details");

            details.className = "mh-volume";

            details.open =
                expandedVolumes.has(volume);

            const summary =
                document.createElement("summary");

            const icon = makeText(
                "div",
                roman(volume),
                "mh-volume-icon"
            );

            const info =
                document.createElement("div");

            info.className = "mh-volume-info";

            info.append(
                makeText(
                    "div",
                    volumeName(volume).toUpperCase(),
                    "mh-volume-name"
                ),
                makeText(
                    "div",
                    "Опубликовано: " + publishedCount,
                    "mh-muted"
                )
            );

            const arrow = makeText(
                "span",
                "⌄",
                "mh-volume-arrow"
            );

            summary.append(icon, info, arrow);

            details.appendChild(summary);

            details.addEventListener("toggle", () => {
                if (details.open) {
                    expandedVolumes.add(volume);
                } else {
                    expandedVolumes.delete(volume);
                }
            });

            const content =
                document.createElement("div");

            content.className = "mh-volume-content";

            volumeChapters.forEach(chapter => {
                const available = isPublished(chapter);

                const card =
                    document.createElement("button");

                card.type = "button";
                card.className = "mh-chapter-card";
                card.disabled = !available;

                const thumbnail =
                    document.createElement("div");

                thumbnail.className = "mh-chapter-cover";

                const numberText =
                    String(chapter.number).padStart(2, "0");

                if (available && chapter.cover) {
                    const image =
                        document.createElement("img");

                    image.alt = chapter.title;
                    image.loading = "lazy";

                    image.onerror = () => {
                        thumbnail.textContent = numberText;
                    };

                    image.src = chapter.cover;

                    thumbnail.appendChild(image);
                } else {
                    thumbnail.textContent = numberText;
                }

                const chapterInfo =
                    document.createElement("div");

                chapterInfo.className = "mh-chapter-info";

                chapterInfo.appendChild(
                    makeText(
                        "div",
                        chapter.title,
                        "mh-chapter-name"
                    )
                );

                if (available) {
                    chapterInfo.append(
                        makeText(
                            "div",
                            chapter.pages.length + " кадров",
                            "mh-chapter-status"
                        ),
                        makeText(
                            "div",
                            getPosition(chapter) > 0
                                ? "Продолжить чтение"
                                : "Доступен для чтения",
                            "mh-chapter-status mh-available"
                        )
                    );

                    card.onclick =
                        () => startChapter(chapter);
                } else {
                    chapterInfo.appendChild(
                        makeText(
                            "div",
                            "Не опубликована",
                            "mh-chapter-status"
                        )
                    );
                }

                card.append(
                    thumbnail,
                    chapterInfo,
                    makeText(
                        "span",
                        available ? "›" : "🔒"
                    )
                );

                content.appendChild(card);
            });

            details.appendChild(content);

            panel.appendChild(details);
        });

        const help = makeButton(
            "Как читать комикс",
            () => showGuide(null),
            true
        );

        panel.appendChild(help);

        const version = makeText(
            "p",
            "MALHSTAG · VERSION " + VERSION,
            "mh-muted"
        );

        version.style.textAlign = "center";
        version.style.marginTop = "30px";

        panel.appendChild(version);
    }

    // ========================================
    // НАЧАЛО ЧТЕНИЯ
    // ========================================

    function startChapter(chapter) {
        if (!isPublished(chapter)) return;

        expandedVolumes.add(chapter.volume);

        if (readStorage(GUIDE_KEY) === "1") {
            openReader(chapter);
        } else {
            showGuide(chapter);
        }
    }

    // ========================================
    // ИНСТРУКЦИЯ ПЕРЕД ЧТЕНИЕМ
    // ========================================

    function showGuide(chapter) {
        if (activeGuide || activeReader) return;

        const oldOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const guide = document.createElement("div");

        guide.id = "mhGuide";
        guide.setAttribute("role", "dialog");
        guide.setAttribute("aria-modal", "true");
        guide.setAttribute("aria-labelledby", "mhGuideTitle");

        guide.innerHTML = `
            <div class="mh-guide-card">

                <img class="mh-guide-logo" src="logo.webp" alt="" />
                <div class="mh-brand">MALHSTAG</div>
                <h2 class="mh-guide-title" id="mhGuideTitle">Путеводитель читателя</h2>
                <p class="mh-guide-text">Управление читалкой и условные обозначения комикса.</p>
                <div class="mh-guide-tabs" role="group" aria-label="Разделы инструкции">
                    <button type="button" id="mhTabReading" aria-pressed="true" aria-controls="mhGuideReading">Как читать</button>
                    <button type="button" id="mhTabSymbols" aria-pressed="false" aria-controls="mhGuideSymbols">Обозначения</button>
                </div>
                <section id="mhGuideReading" aria-label="Как читать">
                <svg viewBox="0 0 320 150" class="mh-rotate-image" aria-hidden="true"
                     style="width:100%;display:block">

                    <rect x="20" y="8"
                          width="70" height="130"
                          rx="10"
                          fill="#301D23"
                          stroke="#F2F2F2"
                          stroke-width="2"/>

                    <rect x="28" y="25"
                          width="54" height="30"
                          fill="#69232B"/>

                    <rect x="28" y="58"
                          width="54" height="30"
                          fill="#69232B"/>

                    <rect x="28" y="91"
                          width="54" height="30"
                          fill="#69232B"/>

                    <path d="M110 40 Q150 8 190 40
                             M177 38 L190 40 L187 27"
                          fill="none"
                          stroke="#F2F2F2"
                          stroke-width="3"/>

                    <rect x="160" y="62"
                          width="150" height="85"
                          rx="10"
                          fill="#301D23"
                          stroke="#F2F2F2"
                          stroke-width="2"/>

                    <rect x="168" y="68"
                          width="134" height="73"
                          fill="#69232B"/>

                </svg>

                <h2 class="mh-guide-title">
                    Поверните телефон горизонтально
                </h2>

                <p class="mh-guide-text">
                    Для комфортного чтения рекомендуем
                    горизонтальное положение телефона.
                    При необходимости включите
                    автоповорот экрана.
                </p>

                <div class="mh-guide-item">
                    <strong>
                        ↑ Проведите пальцем вверх
                    </strong>
                    <small>
                        Страницы расположены друг под другом.
                        Прокручивайте историю непрерывно.
                        Если на странице несколько панелей, читайте их слева направо, сверху вниз.
                    </small>
                </div>

                <div class="mh-guide-item">
                    <strong>
                        Полноэкранный режим
                    </strong>
                    <small>
                        Читалка использует максимально
                        доступную площадь экрана.
                    </small>
                </div>

                <div class="mh-guide-item">
                    <strong>
                        Коснитесь изображения
                    </strong>
                    <small>
                        Чтобы показать или скрыть меню.
                        Через меню можно выйти
                        в оглавление тома.
                    </small>
                </div>

                <div class="mh-guide-item">
                    <strong>Автосохранение</strong>
                    <small>
                        Место чтения сохраняется
                        на вашем устройстве.
                    </small>
                </div>

                </section>
                <section id="mhGuideSymbols" hidden aria-label="Обозначения">
                    <h2 class="mh-guide-title">Визуальный язык комикса</h2>
                    <p class="mh-guide-text">Примеры помогают отличать речь, мысли, повествование и звуки. Оформление может немного отличаться в отдельных сценах.</p>
                    <div class="mh-guide-grid">
                    <article class="mh-guide-example">
                        <svg viewBox="0 0 240 130" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" text-anchor="middle"><rect x="12" y="23" width="216" height="84" rx="3" fill="#18181B" stroke="#B69A76" stroke-width="2"/><text x="120" y="58" fill="#F5EBDD" font-family="Georgia, serif" font-size="17">Ночь опустилась</text><text x="120" y="80" fill="#F5EBDD" font-family="Georgia, serif" font-size="17">на город.</text></svg>
                        <strong>Авторское повествование</strong>
                        <small>Описание событий, места или времени от автора.</small>
                    </article>
                    <article class="mh-guide-example">
                        <svg viewBox="0 0 240 130" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" text-anchor="middle"><path d="M53 18 H184 Q226 18 226 56 Q226 94 184 94 H77 L44 115 L52 94 Q14 94 14 56 Q14 18 53 18Z" fill="#F8F6EF" stroke="#A2A2A2" stroke-width="2"/><text x="120" y="63" fill="#18181B" font-size="17">Куда ты идёшь?</text></svg>
                        <strong>Речь персонажа</strong>
                        <small>Обычный диалог. Хвост облачка указывает на говорящего.</small>
                    </article>
                    <article class="mh-guide-example">
                        <svg viewBox="0 0 240 130" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" text-anchor="middle"><path d="M33 40 Q18 18 50 19 Q68 0 93 17 Q123 0 144 17 Q183 5 192 29 Q230 31 220 56 Q231 84 190 91 Q163 109 137 93 Q106 111 82 94 Q41 108 33 83 Q6 72 33 40Z" fill="#F8F6EF" stroke="#A2A2A2" stroke-width="2"/><circle cx="49" cy="109" r="7" fill="#F8F6EF" stroke="#A2A2A2"/><circle cx="33" cy="122" r="4" fill="#F8F6EF" stroke="#A2A2A2"/><text x="120" y="50" fill="#18181B" font-size="16" font-style="italic">Что здесь</text><text x="120" y="72" fill="#18181B" font-size="16" font-style="italic">происходит?</text></svg>
                        <strong>Мысли персонажа</strong>
                        <small>Внутренний голос, которого не слышат другие герои.</small>
                    </article>
                    <article class="mh-guide-example">
                        <svg viewBox="0 0 240 130" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" text-anchor="middle"><path d="M12 48 L39 33 L23 14 L68 25 L87 5 L113 23 L142 6 L158 25 L213 14 L200 38 L232 52 L207 70 L228 95 L181 89 L167 116 L140 100 L112 125 L93 100 L48 115 L55 90 L13 91 L32 68Z" fill="#FFF6E6" stroke="#D65B65" stroke-width="2.5"/><text x="120" y="75" fill="#18181B" font-size="27" font-weight="bold">СТОЙ!</text></svg>
                        <strong>Крик</strong>
                        <small>Громкая речь, предупреждение или возглас. Зубчатый контур.</small>
                    </article>
                    <article class="mh-guide-example">
                        <svg viewBox="0 0 240 130" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" text-anchor="middle"><path d="M53 20 H184 Q226 20 226 57 Q226 94 184 94 H77 L44 115 L52 94 Q14 94 14 57 Q14 20 53 20Z" fill="#E7E4E2" stroke="#818181" stroke-width="2" stroke-dasharray="5 5"/><text x="120" y="64" fill="#333333" font-size="19" font-style="italic">Тише…</text></svg>
                        <strong>Шёпот</strong>
                        <small>Тихая речь. Отличается пунктирным контуром.</small>
                    </article>
                    <article class="mh-guide-example">
                        <svg viewBox="0 0 240 130" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" text-anchor="middle"><rect x="12" y="22" width="216" height="86" rx="9" fill="#331F25" stroke="#DB7781" stroke-width="2"/><path d="M25 43 H35 L39 34 L44 54 L48 43 H58" fill="none" stroke="#FF9292" stroke-width="2"/><text x="143" y="47" fill="#FF9292" font-size="11" font-weight="bold">ГОЛОСОВОЙ ЧАТ</text><text x="120" y="79" fill="#F5F1F1" font-size="17">Ты меня слышишь?</text></svg>
                        <strong>Голос через устройство</strong>
                        <small>Речь через телефон, наушники или голосовой чат.</small>
                    </article>
                    <article class="mh-guide-example">
                        <svg viewBox="0 0 240 130" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" text-anchor="middle"><rect x="10" y="14" width="220" height="104" rx="2" fill="#2B2125" stroke="#AB9670"/><path d="M27 44 H213 M27 91 H213" stroke="#AB9670"/><path d="M120 39 L125 44 L120 49 L115 44Z" fill="#AB9670"/><text x="120" y="34" fill="#DCC7A4" font-size="13" letter-spacing="1">НОРДХЕЙМ</text><text x="120" y="77" fill="#F4E6CB" font-family="Georgia, serif" font-size="27">КРАСТАЛ</text><text x="120" y="106" fill="#DCC7A4" font-size="11">Столица</text></svg>
                        <strong>Место действия</strong>
                        <small>Название города, государства, области или иной локации.</small>
                    </article>
                    <article class="mh-guide-example">
                        <svg viewBox="0 0 240 130" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif" text-anchor="middle"><text x="120" y="78" fill="#F6E5CB" stroke="#70434A" stroke-width="1" paint-order="stroke" font-size="43" font-style="italic" font-weight="900" transform="rotate(-8 120 65)">БАХ!</text></svg>
                        <strong>Звуковые эффекты</strong>
                        <small>Шаги, удары, дождь и другие звуки. Пишутся без речевого облачка.</small>
                    </article>
                    </div>
                </section>
                <label class="mh-guide-remember">
                    <input type="checkbox" id="mhRemember">
                    <span>Больше не показывать инструкцию</span>
                </label>
                <p class="mh-guide-note">Путеводитель всегда доступен в библиотеке по кнопке «Как читать комикс».</p>
                <div id="mhGuideButtons"></div>

            </div>
        `;

        const readingTab = guide.querySelector("#mhTabReading");
        const symbolsTab = guide.querySelector("#mhTabSymbols");
        const readingPanel = guide.querySelector("#mhGuideReading");
        const symbolsPanel = guide.querySelector("#mhGuideSymbols");
        function selectGuideTab(symbols) {
            readingTab.setAttribute("aria-pressed", String(!symbols));
            symbolsTab.setAttribute("aria-pressed", String(symbols));
            readingPanel.hidden = symbols;
            symbolsPanel.hidden = !symbols;
        }
        readingTab.onclick = () => selectGuideTab(false);
        symbolsTab.onclick = () => selectGuideTab(true);
        const previousFocus = document.activeElement;
        function guideKey(event) {
            if (event.key === "Escape") closeGuide();
            if (event.key !== "Tab") return;
            const items = [...guide.querySelectorAll("button, input")].filter(el => !el.disabled && el.getClientRects().length);
            if (!items.length) return;
            const first = items[0], last = items[items.length - 1];
            if (event.shiftKey && (document.activeElement === first || !guide.contains(document.activeElement))) {
                event.preventDefault(); last.focus();
            } else if (!event.shiftKey && (document.activeElement === last || !guide.contains(document.activeElement))) {
                event.preventDefault(); first.focus();
            }
        }
        function closeGuide() {
            window.removeEventListener("keydown", guideKey);
            guide.remove();

            activeGuide = null;

            document.body.style.overflow =
                oldOverflow;
            previousFocus?.focus?.({preventScroll: true});
        }

        activeGuide = { close: closeGuide };

        const remember =
            guide.querySelector("#mhRemember");

        remember.checked =
            readStorage(GUIDE_KEY) === "1";

        remember.addEventListener("change", () => {
            writeStorage(
                GUIDE_KEY,
                remember.checked ? "1" : "0"
            );
        });

        const buttons =
            guide.querySelector("#mhGuideButtons");

        if (chapter) {
            buttons.appendChild(
                makeButton(
                    "НАЧАТЬ ЧТЕНИЕ",
                    () => {
                        closeGuide();
                        openReader(chapter);
                    },
                    true
                )
            );
        }

        buttons.appendChild(
            makeButton(
                "← В библиотеку",
                closeGuide,
                true
            )
        );

        document.body.appendChild(guide);
        window.addEventListener("keydown", guideKey);
        readingTab.focus({preventScroll: true});
    }

    // ========================================
    // ПОЛНОЭКРАННАЯ ЧИТАЛКА
    // ========================================

    function openReader(initialChapter) {
        if (activeReader ||
            !isPublished(initialChapter)) return;

        let chapter = initialChapter;

        const reader = document.createElement("div");
        reader.id = "mhReader";

        const stream = document.createElement("div");
        stream.className = "mh-stream";

        const controls = document.createElement("div");
        controls.className = "mh-controls";

        const toolbar = document.createElement("div");
        toolbar.className = "mh-toolbar";

        const progress = document.createElement("div");
        progress.className = "mh-progress";

        const progressFill =
            document.createElement("div");

        progress.appendChild(progressFill);

        const status = document.createElement("div");

        status.className = "mh-status";
        status.hidden = true;

        const oldOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        let position = getPosition(chapter);
        let previousWidth = 0;
        let resizeFrame = 0;
        let observer = null;
        let closed = false;

        const nativeFullscreen = Boolean(
            tg &&
            tg.platform !== "unknown" &&
            tg.isVersionAtLeast?.("8.0") &&
            typeof tg.requestFullscreen === "function"
        );

        const wasFullscreen = Boolean(tg?.isFullscreen);

        const swipesWereEnabled =
            tg?.isVerticalSwipesEnabled !== false;

        function updateProgress() {
            if (closed) return;

            const width = stream.clientWidth;

            if (!width || width !== previousWidth) {
                return;
            }

            position = stream.scrollTop / width;

            writeStorage(
                "mh-position-" + chapter.id,
                position
            );

            const total =
                stream.scrollHeight - stream.clientHeight;

            const percent = total > 0
                ? stream.scrollTop / total * 100
                : 0;

            progressFill.style.width =
                Math.min(100, Math.max(0, percent)) + "%";
        }

        function restorePosition() {
            if (closed || !stream.clientWidth) return;

            previousWidth = stream.clientWidth;

            stream.scrollTop =
                position * previousWidth;

            updateProgress();
        }

        function handleResize() {
            cancelAnimationFrame(resizeFrame);

            resizeFrame = requestAnimationFrame(
                restorePosition
            );
        }

        function hideControls() {
            controls.hidden = true;
        }

        function showControls() {
            controls.hidden = false;
        }

        const fullscreenButton = makeButton(
            "⛶ На весь экран",
            toggleFullscreen
        );

        function syncFullscreenButton() {
            fullscreenButton.textContent =
                tg?.isFullscreen
                    ? "Выйти из полноэкранного"
                    : "⛶ На весь экран";
        }

        function enterFullscreen() {
            if (!nativeFullscreen) {
                hideControls();
                return;
            }

            if (tg.isFullscreen) {
                hideControls();
                syncFullscreenButton();
                return;
            }

            try {
                status.hidden = true;

                tg.requestFullscreen();

                hideControls();
            } catch {
                fullscreenFailed();
            }
        }

        function toggleFullscreen() {
            if (!nativeFullscreen) return;

            if (tg.isFullscreen) {
                safeCall(() => tg.exitFullscreen());
            } else {
                enterFullscreen();
            }
        }

        function fullscreenChanged() {
            if (closed) return;

            syncFullscreenButton();

            if (tg?.isFullscreen) {
                status.hidden = true;

                hideControls();

                safeCall(() => tg.BackButton.hide());
            } else {
                showControls();
            }

            handleResize();
        }

        function fullscreenFailed(event) {
            if (closed) return;

            if (event?.error === "ALREADY_FULLSCREEN") {
                fullscreenChanged();
                return;
            }

            status.textContent =
                "Используется максимальная доступная " +
                "область приложения.";

            status.hidden = false;

            showControls();
        }

        function closeReader() {
            if (closed) return;

            updateProgress();

            closed = true;

            observer?.disconnect();

            cancelAnimationFrame(resizeFrame);

            window.removeEventListener(
                "resize", handleResize
            );

            window.removeEventListener(
                "pagehide", updateProgress
            );

            window.removeEventListener(
                "keydown", handleKey
            );

            safeCall(() => {
                tg?.offEvent?.(
                    "fullscreenChanged",
                    fullscreenChanged
                );

                tg?.offEvent?.(
                    "fullscreenFailed",
                    fullscreenFailed
                );
            });

            safeCall(() => {
                if (!wasFullscreen && tg?.isFullscreen) {
                    tg.exitFullscreen();
                }
            });

            safeCall(() => {
                if (
                    swipesWereEnabled &&
                    tg?.isVersionAtLeast?.("7.7")
                ) {
                    tg.enableVerticalSwipes();
                }
            });

            reader.remove();

            activeReader = null;

            document.body.style.overflow =
                oldOverflow;

            safeCall(() => tg?.BackButton?.show());

            expandedVolumes.add(chapter.volume);

            renderLibrary();
        }

        function handleKey(event) {
            if (event.key === "Escape") {
                closeReader();
            }
        }

        activeReader = { close: closeReader };

        toolbar.appendChild(
            makeButton("← Оглавление", closeReader)
        );

        const title = document.createElement("span");

        toolbar.appendChild(title);

        if (nativeFullscreen) {
            toolbar.appendChild(fullscreenButton);
        }

        controls.append(toolbar, status, progress);

        // ====================================
        // НАСТОЯЩИЕ КАДРЫ
        // ====================================

        function createFrame(page, index) {
            const slot = document.createElement("div");

            slot.className = "mh-frame-slot";

            function loadImage(source) {
                const image =
                    document.createElement("img");

                image.className = "mh-frame";

                image.alt = "Кадр " + (index + 1);

                image.width = WIDTH;
                image.height = HEIGHT;

                image.loading = index < 3
                    ? "eager"
                    : "lazy";

                image.decoding = "async";
                image.draggable = false;

                image.onerror = () => {
                    const error =
                        document.createElement("div");

                    error.className = "mh-image-error";

                    error.append(
                        makeText(
                            "strong",
                            "Не удалось загрузить кадр " +
                            (index + 1)
                        ),

                        makeButton(
                            "Повторить загрузку",
                            () => loadImage(
                                page.image +
                                "?retry=" + Date.now()
                            )
                        )
                    );

                    slot.replaceChildren(error);
                };

                slot.replaceChildren(image);

                image.src = source;
            }

            loadImage(page.image);

            return slot;
        }

        // ====================================
        // ЗАГРУЗКА ГЛАВЫ
        // ====================================

        function loadChapter(nextChapter) {
            chapter = nextChapter;

            title.textContent =
                volumeName(chapter.volume) +
                " · " + chapter.title;

            stream.replaceChildren();

            position = getPosition(chapter);

            writeStorage(
                "mh-last-chapter",
                chapter.id
            );

            chapter.pages.forEach((page, index) => {
                stream.appendChild(
                    createFrame(page, index)
                );
            });

            const end = document.createElement("div");

            end.className = "mh-end";

            end.appendChild(
                makeText(
                    "h2",
                    chapter.number === 0
                        ? "Конец пролога"
                        : "Конец главы"
                )
            );

            end.appendChild(
                makeText(
                    "p",
                    "Продолжение следует...",
                    "mh-muted"
                )
            );

            end.appendChild(
                makeText(
                    "p",
                    "Спасибо, что читаете MALHSTAG.",
                    "mh-muted"
                )
            );

            const endButtons =
                document.createElement("div");

            endButtons.className = "mh-end-buttons";

            const next = getNextChapter(chapter);

            if (next) {
                endButtons.appendChild(
                    makeButton(
                        "Следующая глава → " + next.title,
                        () => {
                            updateProgress();

                            loadChapter(next);

                            hideControls();
                        },
                        true
                    )
                );
            } else {
                endButtons.appendChild(
                    makeText(
                        "p",
                        "Следующая глава пока не опубликована.",
                        "mh-muted"
                    )
                );
            }

            endButtons.appendChild(
                makeButton(
                    "Вернуться к оглавлению",
                    closeReader,
                    true
                )
            );

            endButtons.appendChild(
                makeButton(
                    "Перечитать с начала",
                    () => {
                        position = 0;

                        stream.scrollTop = 0;

                        updateProgress();
                    },
                    true
                )
            );

            end.appendChild(endButtons);

            end.appendChild(
                makeText(
                    "p",
                    "MALHSTAG © 2026",
                    "mh-muted"
                )
            );

            stream.appendChild(end);

            restorePosition();
        }

        // Касание кадра скрывает или возвращает меню

        stream.addEventListener("click", event => {
            if (event.target.closest("button")) return;

            if (event.target.closest(".mh-frame-slot")) {
                controls.hidden = !controls.hidden;
            }
        });

        reader.append(stream, controls);

        document.body.appendChild(reader);

        safeCall(() => tg?.BackButton?.hide());

        hideControls();

        loadChapter(initialChapter);

        stream.addEventListener(
            "scroll",
            updateProgress,
            { passive: true }
        );

        window.addEventListener(
            "resize", handleResize
        );

        window.addEventListener(
            "pagehide", updateProgress
        );

        window.addEventListener(
            "keydown", handleKey
        );

        if (typeof ResizeObserver !== "undefined") {
            observer = new ResizeObserver(handleResize);

            observer.observe(stream);
        }

        if (nativeFullscreen) {
            safeCall(() => {
                tg.onEvent(
                    "fullscreenChanged",
                    fullscreenChanged
                );

                tg.onEvent(
                    "fullscreenFailed",
                    fullscreenFailed
                );
            });
        }

        safeCall(() => tg?.expand?.());

        safeCall(() => {
            if (tg?.isVersionAtLeast?.("7.7")) {
                tg.disableVerticalSwipes();
            }
        });

        syncFullscreenButton();

        enterFullscreen();
    }

    // ========================================
    // ПОДКЛЮЧЕНИЕ К MINI APP
    // ========================================

    const originalOpenSection = window.openSection;

    window.openSection = function(key) {
        if (typeof originalOpenSection === "function") {
            originalOpenSection(key);
        }

        if (key === "comic") {
            renderLibrary();
        }
    };

    safeCall(() => {
        tg?.BackButton?.offClick(window.goHome);

        tg?.BackButton?.onClick(() => {
            if (activeGuide) {
                activeGuide.close();
            } else if (activeReader) {
                activeReader.close();
            } else if (
                typeof window.goHome === "function"
            ) {
                window.goHome();
            }
        });
    });

    const footer =
        document.querySelector("#home footer");

    if (footer) {
        footer.innerHTML =
            "MALHSTAG © 2026<br><br>VERSION " + VERSION;
    }

})();
