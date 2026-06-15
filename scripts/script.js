let appData = {};
let currentLang = 'en';

const container = document.getElementById("app-container");
const langContainer = document.getElementById("lang-container");
const navContainer = document.getElementById("nav-container");

const labels = {
    en: { back: "Back", home: "Home" },
    ar: { back: "رجوع", home: "الرئيسية" }
};

// --- Utilities ---
function clearElement(element) {
    while (element && element.firstChild) {
        element.removeChild(element.firstChild);
    }
}

function appendIcon(parent, iconName) {
    const icon = document.createElement("i");
    icon.setAttribute("data-lucide", iconName);
    parent.appendChild(icon);
}

// --- Logic ---
fetch('data/data.json')
    .then(res => res.json())
    .then(data => {
        appData = data;
        renderApp();
    })
    .catch(err => console.error("Error loading data:", err));

function renderHeader() {
    clearElement(langContainer);
    const toggleBtn = document.createElement("button");
    toggleBtn.className = "lang-toggle-btn";
    toggleBtn.textContent = (currentLang === 'en') ? "العربية" : "English";
    toggleBtn.onclick = () => {
        currentLang = (currentLang === 'en') ? 'ar' : 'en';
        document.body.dir = (currentLang === 'ar') ? 'rtl' : 'ltr';
        renderApp();
    };
    langContainer.appendChild(toggleBtn);
}

function renderNavButtons(leftBtn, rightBtn) {
    clearElement(navContainer);
    if (leftBtn) {
        const btn = document.createElement("button");
        btn.className = "nav-btn-left";
        btn.textContent = leftBtn.text;
        btn.onclick = leftBtn.callback;
        navContainer.appendChild(btn);
    }
    if (rightBtn) {
        const btn = document.createElement("button");
        btn.className = "nav-btn-right";
        btn.textContent = rightBtn.text;
        btn.onclick = rightBtn.callback;
        navContainer.appendChild(btn);
    }
}

function renderApp() {
    clearElement(container);
    clearElement(navContainer);
    renderCategories();
}

function renderCategories() {
    renderHeader(); // Language only on Home
    appData.categories.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = "button";
        appendIcon(btn, cat.iconName);
        const span = document.createElement("span");
        span.textContent = cat.name[currentLang];
        btn.appendChild(span);
        btn.onclick = () => renderProblems(cat);
        container.appendChild(btn);
    });
    lucide.createIcons();
}

function renderProblems(category) {
    clearElement(container);
    clearElement(langContainer); // Hide Lang on details
    renderNavButtons({ text: labels[currentLang].back, callback: renderApp }, null);
    
    category.problems.forEach(p => {
        const btn = document.createElement("button");
        btn.className = "button";
        appendIcon(btn, p.iconName);
        const span = document.createElement("span");
        span.textContent = p.issue[currentLang];
        btn.appendChild(span);
        btn.onclick = () => renderSolution(p, category);
        container.appendChild(btn);
    });
    lucide.createIcons();
}

function renderSolution(problem, category) {
    clearElement(container);
    clearElement(langContainer);
    renderNavButtons(
        { text: labels[currentLang].back, callback: () => renderProblems(category) },
        { text: labels[currentLang].home, callback: renderApp }
    );

    const div = document.createElement("div");
    div.className = "solution-card";
    const title = document.createElement("h3");
    title.textContent = problem.issue[currentLang];
    const desc = document.createElement("p");
    desc.textContent = problem.solution[currentLang];
    div.appendChild(title);
    div.appendChild(desc);

    if (problem.img) {
        const img = document.createElement("img");
        img.src = problem.img;
        img.style.maxWidth = "100%";
        div.appendChild(img);
    }
    container.appendChild(div);
}
