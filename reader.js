
(() => {
    const tg = window.Telegram?.WebApp;

    const WIDTH = 1670;
    const HEIGHT = 941;

    // Настройки комикса
    const chapters = [
        {
            id: "reader-test",
            title: "Тестовая глава",
            description: "Проверка формата 16:9",
            cover: null,
            pages: Array.from(
                { length: 8 },
                (_, i) => ({ test: i + 1 })
            )
        }
    ];

    const style = document.createElement("style");

    style.textContent = `
        #mhReader, #mhGuide {
            position: fixed;
            inset: 0;
            z-index: 9999;
            background: #000;
            color: #D8E0DB;
            font-family: Arial, sans-serif;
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
            color: #B7C2BC;
            text-align: center;
            font-family: Georgia, serif;
            letter-spacing: 5px;
            padding: 15px 0;
        }

        .mh-guide-title {
            font-family: Georgia, serif;
            text-align: center;
            font-size: 24px;
            color: #D8E0DB;
        }

        .mh-guide-text {
            color: #96AA9E;
            text-align: center;
        }

        .mh-guide-item {
            padding: 14px 0;
            border-bottom: 1px solid #3E5548;
        }

        .mh-guide-item strong {
            display: block;
            margin-bottom: 5px;
        }

        .mh-guide-item small {
            color: #96AA9E;
        }

        .mh-action {
            background: #163126;
            color: #D8E0DB;
            border: 1px solid #657B70;
            border-radius: 8px;
            padding: 13px 18px;
            cursor: pointer;
            font-size: 14px;
        }

        .mh-primary {
            display: block;
            width: 100%;
            background: #1E5B3A;
            border: 1px solid #B7C2BC;
            padding: 18px;
            margin-top: 20px;
        }

        .mh-stream {
            position: absolute;
            inset: 0;
            left: var(--tg-safe-area-inset-left, 0px);
            right: var(--tg-safe-area-inset-right, 0px);
            overflow-y: auto;
            overflow-x: hidden;
            overscroll-behavior: contain;
            background: #000;
        }

        .mh-frame {
            display: block;
            width: 100%;
            height: auto;
            margin: 0;
            padding: 0;
            border: 0;
        }

        .mh-controls {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            z-index: 2;
            padding-top: calc(
                var(--tg-safe-area-inset-top, 0px) +
                var(--tg-content-safe-area-inset-top, 0px)
            );
            padding-left: max(
                12px,
                var(--tg-safe-area-inset-left, 0px)
            );
            padding-right: max(
                12px,
                var(--tg-safe-area-inset-right, 0px)
            );
            background: rgba(10, 16, 13, 0.92);
        }

        .mh-toolbar {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 8px;
            padding: 10px 0;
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
            padding: 60px 20px;
            text-align: center;
            background: #0A100D;
        }

        #mhReader [hidden],
        #mhGuide [hidden] {
            display: none !important;
        }
    `;

    document.head.appendChild(style);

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

    function makeButton(text, action, primary = false) {
        const button = document.createElement("button");

        button.className = "mh-action";

        if (primary) {
            button.classList.add("mh-primary");
        }

        button.textContent = text;
        button.onclick = action;

        return button;
    }

    // Тестовые изображения 1670 × 941
    function testImage(number) {
        const svg = `
            <svg xmlns="http://www.w3.org/2000/svg"
                 width="1670" height="941"
                 viewBox="0 0 1670 941">

                <rect width="1670" height="941"
                      fill="#10271D"/>

                <rect x="35" y="35"
                      width="1600" height="871"
                      fill="none"
                      stroke="#B7C2BC"
                      stroke-width="2"/>

                <text x="835" y="260"
                      text-anchor="middle"
                      font-size="55"
                      fill="#B7C2BC"
                      font-family="Georgia">
                    M A L H S T A G
                </text>

                <text x="835" y="490"
                      text-anchor="middle"
                      font-size="100"
                      fill="#D8E0DB"
                      font-family="Georgia">
                    КАДР ${number}
                </text>

                <text x="835" y="610"
                      text-anchor="middle"
                      font-size="36"
                      fill="#96AA9E">
                    1670 × 941 px
                </text>

                <text x="835" y="770"
                      text-anchor="middle"
                      font-size="30"
                      fill="#96AA9E">
                    ПРОКРУТИТЕ ВНИЗ
                </text>

            </svg>
        `;

        return "data:image/svg+xml;charset=utf-8,"
            + encodeURIComponent(svg);
    }

    let activeReader = null;
    let activeGuide = null;

    // Библиотека комикса
    function renderLibrary() {
        const panel =
            document.getElementById("sectionContent");

        document.getElementById("sectionTitle")
            .textContent = "Библиотека комикса";

        panel.replaceChildren();

        const notice = document.createElement("p");

        notice.textContent =
            "Пролог находится в разработке.";

        notice.style.color = "#96AA9E";

        panel.appendChild(notice);

        chapters.forEach(chapter => {
            const card = document.createElement("div");

            card.className = "panel";
            card.style.marginBottom = "15px";

            if (chapter.cover) {
                const cover = document.createElement("img");

                cover.src = chapter.cover;
                cover.alt = "Обложка";
                cover.style.width = "100%";

                card.appendChild(cover);
            }

            const title = document.createElement("h2");
            title.textContent = chapter.title;

            const description =
                document.createElement("p");

            description.textContent =
                chapter.description;

            const count = document.createElement("p");

            count.textContent =
                chapter.pages.length + " кадров";

            count.style.color = "#96AA9E";

            const saved = Number(
                readStorage(
                    "mh-position-" + chapter.id, "0"
                )
            );

            const read = makeButton(
                saved > 0
                    ? "Продолжить чтение"
                    : "Начать чтение",
                () => startChapter(chapter),
                true
            );

            card.append(
                title,
                description,
                count,
                read
            );

            panel.appendChild(card);
        });

        panel.appendChild(
            makeButton(
                "Как читать комикс",
                () => showGuide(null)
            )
        );
    }

    function startChapter(chapter) {
        if (readStorage("mh-hide-guide") === "1") {
            openReader(chapter);
        } else {
            showGuide(chapter);
        }
    }

    // Инструкция перед чтением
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
                    Комикс MALHSTAG создан
                    в кинематографическом формате 16:9.
                    Горизонтальное положение экрана
                    позволит лучше рассмотреть
                    детали каждого кадра.
                </p>

                <div class="mh-guide-item">
                    <strong>
                        ↑ Проведите пальцем вверх
                    </strong>
                    <small>
                        Кадры расположены друг под другом.
                        Прокручивайте комикс непрерывно.
                    </small>
                </div>

                <div class="mh-guide-item">
                    <strong>⛶ Полноэкранный режим</strong>
                    <small>
                        Используйте всю доступную
                        площадь экрана.
                    </small>
                </div>

                <div class="mh-guide-item">
                    <strong>Коснитесь изображения</strong>
                    <small>
                        Чтобы скрыть или вернуть меню.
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

        const buttons =
            guide.querySelector("#mhGuideButtons");

        if (chapter) {
            buttons.appendChild(
                makeButton(
                    "НАЧАТЬ ЧТЕНИЕ",
                    () => {
                        if (
                            guide.querySelector(
                                "#mhRemember"
                            ).checked
                        ) {
                            writeStorage(
                                "mh-hide-guide", "1"
                            );
                        }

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

        guide.querySelector("#mhRemember").checked =
            readStorage("mh-hide-guide") === "1";

        guide.querySelector("#mhRemember")
            .addEventListener("change", event => {
                writeStorage(
                    "mh-hide-guide",
                    event.target.checked ? "1" : "0"
                );
            });
    }

    // Полноэкранная читалка
    function openReader(chapter) {
        if (activeReader) return;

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

        const oldOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const key = "mh-position-" + chapter.id;

        let position = Math.max(
            0,
            Number(readStorage(key, "0")) || 0
        );

        let previousWidth = 0;
        let resizeFrame = 0;

        const nativeFullscreen = Boolean(
            tg &&
            tg.platform !== "unknown" &&
            tg.isVersionAtLeast?.("8.0") &&
            typeof tg.requestFullscreen === "function"
        );

        const wasFullscreen = Boolean(tg?.isFullscreen);
        const swipesWereEnabled =
            tg?.isVerticalSwipesEnabled !== false;

        function fullscreen() {
            if (!nativeFullscreen) return;

            try {
                if (tg.isFullscreen) {
                    tg.exitFullscreen();
                } else {
                    tg.requestFullscreen();
                }
            } catch (error) {
                console.warn(error);
            }
        }

        function updateProgress() {
            const width = stream.clientWidth;

            if (!width || width !== previousWidth) {
                return;
            }

            position = stream.scrollTop / width;

            writeStorage(key, position);

            const total =
                stream.scrollHeight - stream.clientHeight;

            const percent = total > 0
                ? stream.scrollTop / total * 100
                : 0;

            progressFill.style.width =
                Math.min(100, Math.max(0, percent)) + "%";
        }

        function restorePosition() {
            previousWidth = stream.clientWidth;

            stream.scrollTop =
                position * previousWidth;

            updateProgress();
        }

        function handleResize() {
            cancelAnimationFrame(resizeFrame);

            resizeFrame = requestAnimationFrame(() => {
                restorePosition();
            });
        }

        let observer = null;

        function closeReader() {
            updateProgress();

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

            tg?.offEvent?.(
                "fullscreenFailed", fullscreenFailed
            );

            try {
                if (!wasFullscreen && tg?.isFullscreen) {
                    tg.exitFullscreen();
                }

                if (swipesWereEnabled) {
                    tg?.enableVerticalSwipes?.();
                }
            } catch {}

            reader.remove();

            activeReader = null;

            document.body.style.overflow =
                oldOverflow;

            renderLibrary();
        }

        function handleKey(event) {
            if (event.key === "Escape") {
                closeReader();
            }
        }

        function fullscreenFailed() {
            controls.hidden = false;
        }

        activeReader = { close: closeReader };

        toolbar.appendChild(
            makeButton("← Назад", closeReader)
        );

        const title = document.createElement("span");
        title.textContent = chapter.title;

        toolbar.appendChild(title);

        if (nativeFullscreen) {
            toolbar.appendChild(
                makeButton("⛶", fullscreen)
            );
        }

        controls.append(toolbar, progress);

        // Непрерывная лента горизонтальных кадров
        chapter.pages.forEach((page, index) => {
            const image = document.createElement("img");

            image.className = "mh-frame";
            image.src = page.image || testImage(page.test);

            image.alt = "Кадр " + (index + 1);

            image.width = WIDTH;
            image.height = HEIGHT;

            image.loading = index < 3
                ? "eager"
                : "lazy";

            image.decoding = "async";
            image.draggable = false;

            stream.appendChild(image);
        });

        const end = document.createElement("div");

        end.className = "mh-end";

        const endTitle = document.createElement("h2");

        endTitle.textContent = "Конец главы";

        end.append(
            endTitle,
            makeButton(
                "Вернуться в библиотеку",
                closeReader
            )
        );

        stream.appendChild(end);

        stream.addEventListener("click", event => {
            if (event.target.closest(".mh-frame")) {
                controls.hidden = !controls.hidden;
            }
        });

        reader.append(stream, controls);
        document.body.appendChild(reader);

        restorePosition();

        stream.addEventListener(
            "scroll",
            updateProgress,
            { passive: true }
        );

        window.addEventListener("resize", handleResize);

        window.addEventListener(
            "pagehide", updateProgress
        );

        window.addEventListener("keydown", handleKey);

        if (typeof ResizeObserver !== "undefined") {
            observer = new ResizeObserver(handleResize);
            observer.observe(stream);
        }

        tg?.onEvent?.(
            "fullscreenFailed", fullscreenFailed
        );

        try {
            tg?.expand?.();

            if (tg?.isVersionAtLeast?.("7.7")) {
                tg.disableVerticalSwipes();
            }

            if (nativeFullscreen && !tg.isFullscreen) {
                tg.requestFullscreen();
            }
        } catch (error) {
            console.warn(error);
        }
    }

    // Подключение к главному приложению
    const originalOpenSection = window.openSection;

    window.openSection = function(key) {
        originalOpenSection(key);

        if (key === "comic") {
            renderLibrary();
        }
    };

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

    const footer = document.querySelector("#home footer");

    if (footer) {
        footer.innerHTML =
            "MALHSTAG © 2026<br><br>VERSION 0.4";
    }
})();
