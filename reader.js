
(() => {
    const tg = window.Telegram?.WebApp;
    const VERSION = "0.5";
    const WIDTH = 1670;
    const HEIGHT = 941;

    // ========================================
    // КАТАЛОГ КОМИКСА MALHSTAG
    // ========================================

    const chapters = [
        {
            id: "prologue",
            number: 0,
            title: "Пролог",
            description: "Готовится к публикации",
            cover: null,
            published: false,
            pages: []
        },
        {
            id: "chapter-01",
            number: 1,
            title: "Глава 1",
            cover: null,
            published: false,
            pages: []
        },
        {
            id: "chapter-02",
            number: 2,
            title: "Глава 2",
            cover: null,
            published: false,
            pages: []
        },
        {
            id: "chapter-03",
            number: 3,
            title: "Глава 3",
            cover: null,
            published: false,
            pages: []
        },
        {
            id: "chapter-04",
            number: 4,
            title: "Глава 4",
            cover: null,
            published: false,
            pages: []
        },
        {
            id: "chapter-05",
            number: 5,
            title: "Глава 5",
            cover: null,
            published: false,
            pages: []
        }
    ];

    const testChapter = {
        id: "reader-test",
        number: -1,
        title: "Тестовая глава",
        description: "Проверка работы читалки",
        cover: null,
        published: true,
        demo: true,
        pages: Array.from(
            { length: 8 },
            (_, i) => ({ test: i + 1 })
        )
    };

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

        .mh-chapter-card {
            width: 100%;
            display: flex;
            align-items: center;
            gap: 13px;
            padding: 14px 0;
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
            width: 92px;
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

        .mh-lock {
            font-size: 15px;
            color: #82958A;
        }

        .mh-test-card {
            background: #102019;
            border: 1px dashed #657B70;
            border-radius: 8px;
            margin-top: 30px;
            padding: 18px;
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
            margin: 0;
            padding: 0;
            border: 0;
            border-radius: 0;
            object-fit: contain;
            user-select: none;
            -webkit-user-select: none;
            -webkit-user-drag: none;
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
    // СОХРАНЕНИЕ ДАННЫХ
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
        return Math.max(
            0,
            Number(
                readStorage(
                    "mh-position-" + chapter.id, "0"
                )
            ) || 0
        );
    }

    function getNextChapter(chapter) {
        if (chapter.demo) return null;

        return chapters
            .filter(item =>
                item.number > chapter.number &&
                isPublished(item)
            )
            .sort((a, b) => a.number - b.number)[0]
            || null;
    }

    // ========================================
    // ТЕСТОВЫЕ ИЗОБРАЖЕНИЯ
    // ========================================

    function testImage(number) {
        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg"
                 width="1670" height="941"
                 viewBox="0 0 1670 941">

                <rect width="1670" height="941"
                      fill="#10271D"/>

                <rect x="20" y="20"
                      width="1630" height="901"
                      fill="none"
                      stroke="#B7C2BC"
                      stroke-width="2"/>

                <text x="835" y="250"
                      text-anchor="middle"
                      font-size="55"
                      fill="#B7C2BC"
                      font-family="Georgia">
                    M A L H S T A G
                </text>

                <text x="835" y="490"
                      text-anchor="middle"
                      font-size="110"
                      fill="#D8E0DB"
                      font-family="Georgia">
                    КАДР ${number}
                </text>

                <text x="835" y="620"
                      text-anchor="middle"
                      font-size="40"
                      fill="#B7C2BC">
                    1670 × 941
                </text>

                <text x="835" y="770"
                      text-anchor="middle"
                      font-size="30"
                      fill="#96AA9E">
                    ПРОВЕДИТЕ ПАЛЬЦЕМ ВВЕРХ
                </text>
            </svg>
        `;

        return "data:image/svg+xml;charset=utf-8,"
            + encodeURIComponent(svg);
    }

    let activeReader = null;
    let activeGuide = null;

    // ========================================
    // БИБЛИОТЕКА КОМИКСА
    // ========================================

    function renderLibrary() {
        const panel =
            document.getElementById("sectionContent");

        document.getElementById("sectionTitle")
            .textContent = "Библиотека комикса";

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
            .sort((a, b) => a.number - b.number);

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

        if (!published.length) {
            panel.appendChild(
                makeText(
                    "p",
                    "Пролог пока не опубликован.",
                    "mh-muted"
                )
            );
        }

        const header = document.createElement("div");

        header.className = "mh-list-header";

        const heading = makeText("strong", "Оглавление");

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

        const count = makeText(
            "p",
            "Опубликовано: " + published.length,
            "mh-muted"
        );

        panel.appendChild(count);

        const ordered = [...chapters].sort(
            (a, b) => ascending
                ? a.number - b.number
                : b.number - a.number
        );

        ordered.forEach(chapter => {
            const available = isPublished(chapter);

            const card = document.createElement("button");

            card.className = "mh-chapter-card";
            card.disabled = !available;

            const thumbnail =
                document.createElement("div");

            thumbnail.className = "mh-chapter-cover";

            if (chapter.cover && available) {
                const image =
                    document.createElement("img");

                image.src = chapter.cover;
                image.alt = chapter.title;
                image.loading = "lazy";

                thumbnail.appendChild(image);
            } else {
                thumbnail.textContent =
                    String(chapter.number).padStart(2, "0");
            }

            const info = document.createElement("div");

            info.className = "mh-chapter-info";

            const title = makeText(
                "div",
                chapter.title,
                "mh-chapter-name"
            );

            let statusText = "Не опубликована";

            if (chapter.number === 0 && !available) {
                statusText = "Готовится к публикации";
            }

            if (available) {
                statusText =
                    chapter.pages.length + " кадров";

                if (getPosition(chapter) > 0) {
                    statusText += " · Продолжить";
                }
            }

            const status = makeText(
                "div",
                statusText,
                "mh-chapter-status"
            );

            info.append(title, status);

            const indicator = makeText(
                "span",
                available ? "›" : "🔒",
                "mh-lock"
            );

            card.append(
                thumbnail,
                info,
                indicator
            );

            if (available) {
                card.onclick = () => startChapter(chapter);
            }

            panel.appendChild(card);
        });

        // Тестовая глава отдельно от основного комикса

        const testCard = document.createElement("div");

        testCard.className = "mh-test-card";

        testCard.append(
            makeText("strong", "Тестовая глава"),
            makeText(
                "p",
                "Демонстрационные кадры. Не являются частью сюжета.",
                "mh-muted"
            ),
            makeButton(
                "Открыть тестовую читалку",
                () => startChapter(testChapter),
                true
            )
        );

        panel.appendChild(testCard);

        const help = makeButton(
            "Как читать комикс",
            () => showGuide(null)
        );

        help.style.marginTop = "20px";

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
        if (activeGuide) return;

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
                    Все кадры выполнены
                    в кинематографическом формате 16:9.
                </p>

                <div class="mh-guide-item">
                    <strong>
                        ↑ Проведите пальцем вверх
                    </strong>
                    <small>
                        Кадры расположены друг под другом.
                        Просто прокручивайте комикс.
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
                    <strong>
                        Автосохранение
                    </strong>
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

        const buttons =
            guide.querySelector("#mhGuideButtons");

        if (chapter) {
            buttons.appendChild(
                makeButton(
                    "НАЧАТЬ ЧТЕНИЕ",
                    () => {
                        writeStorage(
                            "mh-hide-guide",
                            guide.querySelector(
                                "#mhRemember"
                            ).checked ? "1" : "0"
                        );

                        closeGuide();
                        openReader(chapter);
                    },
                    true
                )
            );
        }

        const back = makeButton(
            "← В библиотеку",
            closeGuide
        );

        back.style.marginTop = "15px";

        buttons.appendChild(back);

        document.body.appendChild(guide);

        const remember =
            guide.querySelector("#mhRemember");

        remember.checked =
            readStorage("mh-hide-guide") === "1";

        remember.addEventListener("change", event => {
            writeStorage(
                "mh-hide-guide",
                event.target.checked ? "1" : "0"
            );
        });
    }

    // ========================================
    // ПОЛНОЭКРАННАЯ ЧИТАЛКА
    // ========================================

    function openReader(initialChapter) {
        if (activeReader) return;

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
        // ЗАГРУЗКА ГЛАВЫ
        // ====================================

        function loadChapter(nextChapter) {
            chapter = nextChapter;

            title.textContent = chapter.title;

            stream.replaceChildren();

            position = getPosition(chapter);

            if (!chapter.demo) {
                writeStorage(
                    "mh-last-chapter",
                    chapter.id
                );
            }

            chapter.pages.forEach((page, index) => {
                const image =
                    document.createElement("img");

                image.className = "mh-frame";

                image.src = page.image ||
                    testImage(page.test);

                image.alt = "Кадр " + (index + 1);

                image.width = page.width || WIDTH;
                image.height = page.height || HEIGHT;

                image.loading = index < 3
                    ? "eager"
                    : "lazy";

                image.decoding = "async";
                image.draggable = false;

                stream.appendChild(image);
            });

            // Конец главы

            const end = document.createElement("div");

            end.className = "mh-end";

            end.appendChild(
                makeText(
                    "h2",
                    chapter.demo
                        ? "Тестирование завершено"
                        : "Конец главы"
                )
            );

            if (!chapter.demo) {
                end.appendChild(
                    makeText(
                        "p",
                        "Спасибо, что читаете MALHSTAG.",
                        "mh-muted"
                    )
                );
            }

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
            } else if (!chapter.demo) {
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

            stream.appendChild(end);

            restorePosition();
        }

        // Одно касание показывает или скрывает меню

        stream.addEventListener("click", event => {
            if (event.target.closest(".mh-frame")) {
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
    // ПОДКЛЮЧЕНИЕ К ГЛАВНОМУ ПРИЛОЖЕНИЮ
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
