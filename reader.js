
(() => {
    const tg = window.Telegram?.WebApp;
    const VERSION = "0.6";
    const WIDTH = 1670;
    const HEIGHT = 941;

    // ========================================
    // ТОМ I — ПРОЛОГ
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
    // ОФОРМЛЕНИЕ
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
            margin-bottom: 20px;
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

        .mh-list-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
            margin: 25px 0 15px;
        }

        .mh-volume-title {
            font-family: Georgia, serif;
            color: #B7C2BC;
            letter-spacing: 3px;
            font-size: 23px;
            border-bottom: 1px solid #657B70;
            padding-bottom: 12px;
            margin: 28px 0 8px;
        }

        .mh-chapter-card {
            width: 100%;
            display: flex;
            align-items: center;
            gap: 13px;
            padding: 15px 0;
            text-align: left;
            background: transparent;
            color: #D8E0DB;
            border: none;
            border-bottom: 1px solid #3E5548;
            cursor: pointer;
        }

        .mh-chapter-card:disabled {
            cursor: default;
        }

        .mh-chapter-cover {
            width: 105px;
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

        .mh-action {
            background: #163126;
            color: #D8E0DB;
            border: 1px solid #657B70;
            border-radius: 8px;
            padding: 12px 16px;
            cursor: pointer;
            font-size: 14px;
        }

        .mh-action:disabled {
            opacity: 0.45;
            cursor: default;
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
            background: #000;
            scrollbar-width: none;
            -webkit-overflow-scrolling: touch;
        }

        .mh-stream::-webkit-scrollbar {
            display: none;
        }

        .mh-frame {
            display: block;
            width: 100%;
            max-width: none;
            height: auto;
            aspect-ratio: 1670 / 941;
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
            aspect-ratio: 1670 / 941;
            display: grid;
            place-content: center;
            justify-items: center;
            gap: 10px;
            background: #102019;
            text-align: center;
            color: #B7C2BC;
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
    // СОХРАНЕНИЕ ПРОГРЕССА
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

    function volumeName(number) {
        return "Том " +
            (["", "I", "II", "III", "IV", "V"][number]
                || number);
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

    let activeReader = null;
    let activeGuide = null;

    // ========================================
    // ОФИЦИАЛЬНАЯ БИБЛИОТЕКА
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

        const published = chapters
            .filter(isPublished)
            .sort(
                (a, b) =>
                    a.volume - b.volume ||
                    a.number - b.number
            );

        const lastId = readStorage("mh-last-chapter");

        const lastChapter =
            published.find(item => item.id === lastId);

        const continueChapter =
            lastChapter || published[0];

        const continueButton = makeButton(
            lastChapter
                ? "Продолжить чтение"
                : "Начать чтение",
            () => {
                if (continueChapter) {
                    startChapter(continueChapter);
                }
            },
            true
        );

        continueButton.disabled = !continueChapter;

        panel.appendChild(continueButton);

        const header = document.createElement("div");

        header.className = "mh-list-header";

        const heading = makeText(
            "strong",
            "Оглавление"
        );

        const ascending =
            readStorage("mh-sort", "asc") === "asc";

        const sorting = makeButton(
            ascending
                ? "↑ Сначала старые"
                : "↓ Сначала новые",
            () => {
                writeStorage(
                    "mh-sort",
                    ascending ? "desc" : "asc"
                );

                renderLibrary();
            }
        );

        header.append(heading, sorting);

        panel.appendChild(header);

        panel.appendChild(
            makeText(
                "p",
                "Опубликовано: " + published.length,
                "mh-muted"
            )
        );

        const volumes = [
            ...new Set(chapters.map(c => c.volume))
        ].sort((a, b) =>
            ascending ? a - b : b - a
        );

        volumes.forEach(volume => {
            panel.appendChild(
                makeText(
                    "h2",
                    volumeName(volume).toUpperCase(),
                    "mh-volume-title"
                )
            );

            const ordered = chapters
                .filter(c => c.volume === volume)
                .sort((a, b) =>
                    ascending
                        ? a.number - b.number
                        : b.number - a.number
                );

            ordered.forEach(chapter => {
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

                if (chapter.cover && available) {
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

                const info =
                    document.createElement("div");

                info.className = "mh-chapter-info";

                const title = makeText(
                    "div",
                    chapter.title,
                    "mh-chapter-name"
                );

                let statusText = "Не опубликована";

                if (available) {
                    statusText =
                        chapter.pages.length + " кадров";

                    statusText += getPosition(chapter) > 0
                        ? " · Продолжить"
                        : " · Читать";
                }

                const status = makeText(
                    "div",
                    statusText,
                    "mh-chapter-status"
                );

                info.append(title, status);

                card.append(
                    thumbnail,
                    info,
                    makeText(
                        "span",
                        available ? "›" : "🔒"
                    )
                );

                if (available) {
                    card.onclick =
                        () => startChapter(chapter);
                }

                panel.appendChild(card);
            });
        });

        const help = makeButton(
            "Как читать комикс",
            () => showGuide(null)
        );

        help.style.marginTop = "25px";

        panel.appendChild(help);
    }

    // ========================================
    // НАЧАЛО ЧТЕНИЯ
    // ========================================

    function startChapter(chapter) {
        if (!isPublished(chapter)) return;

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
                    Комикс создан в кинематографическом
                    формате 16:9.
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
                        Через меню можно выйти из читалки.
                    </small>
                </div>

                <div class="mh-guide-item">
                    <strong>Автосохранение</strong>
                    <small>
                        Место чтения сохраняется
                        отдельно для каждой главы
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
                "← В оглавление",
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
            if (!nativeFullscreen) {
                hideControls();
                return;
            }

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
        // ЗАГРУЗКА НАСТОЯЩИХ КАДРОВ
        // ====================================

        function createFrame(
            page,
            index,
            source = page.image
        ) {
            const image = document.createElement("img");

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
                        () => {
                            const replacement =
                                createFrame(
                                    page,
                                    index,
                                    page.image +
                                    "?retry=" + Date.now()
                                );

                            error.replaceWith(replacement);
                        }
                    )
                );

                image.replaceWith(error);
            };

            image.src = source;

            return image;
        }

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

        // Касание изображения возвращает меню

        stream.addEventListener("click", event => {
            if (event.target.closest("button")) return;

            if (
                event.target.closest(".mh-frame") ||
                event.target.closest(".mh-image-error")
            ) {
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
        originalOpenSection(key);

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
            } else {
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
