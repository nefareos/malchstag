
(() => {
    const tg = window.Telegram?.WebApp;
    const VERSION = "0.6.1";
    const WIDTH = 1670;
    const HEIGHT = 941;
    const FRAME_GAP = 6;

    // ========================================
    // ТОМ I — ПРОЛОГ И ГЛАВЫ
    // ========================================

    const chapters = [
        {
            id: "prologue",
            volume: 1,
            number: 0,
            title: "Пролог",
            published: true,
            cover: "comics/prologue/001.png",
            pages: Array.from(
                { length: 20 },
                (_, i) => ({
                    image: "comics/prologue/" +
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
                #234A34,
                #10271D,
                #0A100D
            );
            border: 1px solid #657B70;
            border-radius: 12px;
            padding: 35px 15px;
            margin-bottom: 25px;
        }

        .mh-library-cover h2 {
            font-family: Georgia, serif;
            color: #B7C2BC;
            letter-spacing: 5px;
        }

        .mh-library-emblem {
            font-family: Georgia, serif;
            font-size: 55px;
            color: #B7C2BC;
            border: 1px solid #B7C2BC;
            border-radius: 8px 8px 35px 35px;
            width: 85px;
            height: 100px;
            display: grid;
            place-items: center;
            margin: auto;
        }

        .mh-muted {
            color: #96AA9E;
            font-size: 12px;
        }

        .mh-volume {
            background: #102019;
            border: 1px solid #657B70;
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
            background: #10271D;
        }

        .mh-volume summary::-webkit-details-marker {
            display: none;
        }

        .mh-volume-icon {
            font-family: Georgia, serif;
            font-size: 30px;
            color: #B7C2BC;
            border: 1px solid #657B70;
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
            color: #D8E0DB;
            font-size: 22px;
            letter-spacing: 3px;
            margin-bottom: 8px;
        }

        .mh-volume-arrow {
            color: #B7C2BC;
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
            color: #D8E0DB;
            border: none;
            border-bottom: 1px solid #3E5548;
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
            background: #163126;
            border: 1px solid #4D5A54;
            border-radius: 5px;
            display: grid;
            place-items: center;
            color: #B7C2BC;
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
            color: #D8E0DB;
            font-size: 16px;
            font-weight: bold;
            margin-bottom: 6px;
        }

        .mh-chapter-status {
            color: #96AA9E;
            font-size: 12px;
        }

        .mh-available {
            color: #82B99A;
        }

        .mh-action {
            background: #163126;
            color: #D8E0DB;
            border: 1px solid #657B70;
            border-radius: 8px;
            padding: 12px 16px;
            cursor: pointer;
            font-size: 14px;
        }

        .mh-primary {
            display: block;
            width: 100%;
            box-sizing: border-box;
            background: #1E5B3A;
            border: 1px solid #B7C2BC;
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
            color: #D8E0DB;
            font-family: Arial, sans-serif;
        }

        #mhReader {
            padding: 0;
            overflow: hidden;
        }

        #mhGuide {
            background: #0A100D;
            overflow-y: auto;
            padding: 24px;
        }

        .mh-guide-card {
            max-width: 500px;
            margin: auto;
            line-height: 1.6;
        }

        .mh-brand {
            text-align: center;
            color: #B7C2BC;
            font-family: Georgia, serif;
            letter-spacing: 5px;
            padding: 15px 0;
        }

        .mh-guide-title {
            text-align: center;
            font-family: Georgia, serif;
            font-size: 24px;
            color: #D8E0DB;
        }

        .mh-guide-text {
            text-align: center;
            color: #96AA9E;
        }

        .mh-guide-item {
            padding: 15px 0;
            border-bottom: 1px solid #3E5548;
        }

        .mh-guide-item strong {
            display: block;
            margin-bottom: 5px;
        }

        .mh-guide-item small {
            color: #96AA9E;
        }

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
            background: #102019;
            text-align: center;
            color: #B7C2BC;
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
            background: #263C30;
        }

        .mh-progress div {
            height: 100%;
            width: 0%;
            background: #B7C2BC;
        }

        .mh-end {
            padding: 70px 20px;
            text-align: center;
            background: #0A100D;
        }

        .mh-end-buttons {
            max-width: 440px;
            margin: 20px auto;
        }

        .mh-status {
            padding: 8px 0;
            color: #B7C2BC;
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
            <div class="mh-library-emblem">M</div>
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

        if (readStorage("mh-hide-guide") === "1") {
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

        guide.innerHTML = `
            <div class="mh-guide-card">

                <div class="mh-brand">
                    MALHSTAG
                </div>

                <h2 class="mh-guide-title">
                    Перед началом чтения
                </h2>

                <svg viewBox="0 0 320 150"
                     style="width:100%;display:block">

                    <rect x="20" y="8"
                          width="70" height="130"
                          rx="10"
                          fill="#163126"
                          stroke="#B7C2BC"
                          stroke-width="2"/>

                    <rect x="28" y="25"
                          width="54" height="30"
                          fill="#365C45"/>

                    <rect x="28" y="58"
                          width="54" height="30"
                          fill="#365C45"/>

                    <rect x="28" y="91"
                          width="54" height="30"
                          fill="#365C45"/>

                    <path d="M110 40 Q150 8 190 40
                             M177 38 L190 40 L187 27"
                          fill="none"
                          stroke="#B7C2BC"
                          stroke-width="3"/>

                    <rect x="160" y="62"
                          width="150" height="85"
                          rx="10"
                          fill="#163126"
                          stroke="#B7C2BC"
                          stroke-width="2"/>

                    <rect x="168" y="68"
                          width="134" height="73"
                          fill="#365C45"/>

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
                        Кадры расположены друг под другом.
                        Прокручивайте историю непрерывно.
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

                <label style="display:block;margin-top:24px">
                    <input type="checkbox" id="mhRemember">
                    Больше не показывать инструкцию
                </label>

                <div id="mhGuideButtons"></div>

            </div>
        `;

        function closeGuide() {
            guide.remove();

            activeGuide = null;

            document.body.style.overflow =
                oldOverflow;
        }

        activeGuide = { close: closeGuide };

        const remember =
            guide.querySelector("#mhRemember");

        remember.checked =
            readStorage("mh-hide-guide") === "1";

        remember.addEventListener("change", () => {
            writeStorage(
                "mh-hide-guide",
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
