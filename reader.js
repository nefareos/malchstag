
const comicChapters = [
    {
        id: "test-01",
        volume: 1,
        number: 1,
        title: "Тестовая глава",
        description: "Демонстрация работы читалки.",
        pages: [
            { text: "Тестовая страница 1" },
            { text: "Тестовая страница 2" },
            { text: "Тестовая страница 3" }
        ]
    }
];

function getReadingProgress(id) {
    try {
        return Number(
            localStorage.getItem("malhstag-" + id)
        ) || 0;
    } catch {
        return 0;
    }
}

function saveReadingProgress(id, page) {
    try {
        localStorage.setItem(
            "malhstag-" + id,
            String(page)
        );
    } catch {}
}

function readerButton(text, action) {
    const button = document.createElement("button");
    button.className = "back";
    button.textContent = text;
    button.style.margin = "5px";
    button.onclick = action;
    return button;
}

function renderComicLibrary() {
    const panel = document.getElementById(
        "sectionContent"
    );

    document.getElementById(
        "sectionTitle"
    ).textContent = "Библиотека комикса";

    panel.replaceChildren();

    comicChapters.forEach(chapter => {
        const card = document.createElement("div");

        card.className = "panel";
        card.style.marginBottom = "15px";

        const label = document.createElement("div");
        label.className = "small";
        label.textContent =
            "ТОМ " + chapter.volume +
            " · ГЛАВА " + chapter.number;

        const title = document.createElement("h2");
        title.textContent = chapter.title;

        const description =
            document.createElement("p");

        description.textContent =
            chapter.description;

        const count = document.createElement("p");

        count.className = "small";
        count.textContent =
            chapter.pages.length + " страниц";

        const progress =
            getReadingProgress(chapter.id);

        const read = readerButton(
            progress > 0
                ? "Продолжить чтение"
                : "Начать чтение",
            () => renderComicPage(
                chapter,
                Math.min(
                    Math.max(progress, 0),
                    chapter.pages.length - 1
                )
            )
        );

        card.append(
            label,
            title,
            description,
            count,
            read
        );

        panel.appendChild(card);
    });
}

function renderComicPage(chapter, index) {
    const panel = document.getElementById(
        "sectionContent"
    );

    document.getElementById(
        "sectionTitle"
    ).textContent = chapter.title;

    panel.replaceChildren();

    saveReadingProgress(chapter.id, index);

    const library = readerButton(
        "← Библиотека",
        renderComicLibrary
    );

    const page = chapter.pages[index];

    const pageBox = document.createElement("div");

    pageBox.style.cssText = `
        margin: 20px 0;
        background: #0A100D;
        border: 1px solid #657B70;
        border-radius: 6px;
        min-height: 350px;
        display: grid;
        place-items: center;
        text-align: center;
        overflow: hidden;
    `;

    if (page.image) {
        const image = document.createElement("img");

        image.src = page.image;
        image.alt = "Страница " + (index + 1);
        image.style.width = "100%";
        image.style.display = "block";

        pageBox.appendChild(image);
    } else {
        const placeholder =
            document.createElement("p");

        placeholder.textContent = page.text;
        pageBox.appendChild(placeholder);
    }

    const navigation =
        document.createElement("div");

    navigation.style.cssText = `
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 5px;
    `;

    const prev = readerButton("←", () => {
        renderComicPage(chapter, index - 1);
    });

    prev.disabled = index === 0;
    prev.style.opacity = prev.disabled ? "0.3" : "1";

    const counter = document.createElement("span");

    counter.textContent =
        (index + 1) + " / " + chapter.pages.length;

    const next = readerButton("→", () => {
        renderComicPage(chapter, index + 1);
    });

    next.disabled =
        index === chapter.pages.length - 1;

    next.style.opacity = next.disabled ? "0.3" : "1";

    navigation.append(prev, counter, next);

    const progressBar =
        document.createElement("progress");

    progressBar.max = chapter.pages.length;
    progressBar.value = index + 1;

    progressBar.style.cssText = `
        width: 100%;
        accent-color: #B7C2BC;
        margin: 15px 0;
    `;

    panel.append(
        library,
        pageBox,
        progressBar,
        navigation
    );

    window.scrollTo(0, 0);
}

const originalOpenSection = window.openSection;

window.openSection = function(key) {
    originalOpenSection(key);

    if (key === "comic") {
        renderComicLibrary();
    }
};
