(function () {
    "use strict";

    // ============ 搜索配置 ============
    const searchEngines = {
        baidu: {
            name: "百度",
            url: "https://www.baidu.com/s?wd=",
            placeholder: "百度一下，你就知道",
        },
        google: {
            name: "Google",
            url: "https://www.google.com/search?q=",
            placeholder: "Search Google...",
        },
        bing: {
            name: "必应",
            url: "https://cn.bing.com/search?q=",
            placeholder: "搜索网页、图片、视频...",
        },
        douyin: {
            name: "抖音",
            url: "https://www.douyin.com/search/",
            placeholder: "搜索抖音内容...",
        },
        bilibili: {
            name: "B站",
            url: "https://search.bilibili.com/all?keyword=",
            placeholder: "搜索视频、番剧、UP主...",
        },
    };

    let currentEngine = "baidu";

    // ============ DOM 元素 ============
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const searchTabs = document.querySelectorAll(".search-tab");
    const themeToggle = document.getElementById("themeToggle");
    const clockEl = document.getElementById("clock");
    const weatherEl = document.getElementById("weather");

    // ============ 搜索引擎切换 ============
    function setEngine(engine) {
        currentEngine = engine;
        const cfg = searchEngines[engine];

        searchInput.placeholder = cfg.placeholder;

        searchTabs.forEach((tab) => {
            tab.classList.toggle(
                "active",
                tab.dataset.engine === engine
            );
        });

        // 保存偏好
        try {
            localStorage.setItem("nav-engine", engine);
        } catch (e) {
            /* ignore */
        }
    }

    searchTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            setEngine(tab.dataset.engine);
        });
    });

    // ============ 搜索功能 ============
    function doSearch() {
        const query = searchInput.value.trim();
        if (!query) {
            searchInput.focus();
            return;
        }

        const cfg = searchEngines[currentEngine];
        const url = cfg.url + encodeURIComponent(query);
        window.open(url, "_blank");
    }

    searchBtn.addEventListener("click", doSearch);

    searchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            doSearch();
        }
    });

    // ============ 主题切换 ============
    function applyTheme(theme) {
        document.documentElement.setAttribute("data-theme", theme);
        themeToggle.textContent = theme === "dark" ? "☀️" : "🌓";
        try {
            localStorage.setItem("nav-theme", theme);
        } catch (e) {
            /* ignore */
        }
    }

    themeToggle.addEventListener("click", () => {
        const current =
            document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        applyTheme(next);
    });

    // ============ 实时时钟 ============
    function updateClock() {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        const ss = String(now.getSeconds()).padStart(2, "0");
        clockEl.textContent = `${hh}:${mm}:${ss}`;
    }

    updateClock();
    setInterval(updateClock, 1000);

    // ============ 天气显示（模拟） ============
    function getWeatherEmoji() {
        const hour = new Date().getHours();
        const isDark =
            document.documentElement.getAttribute("data-theme") === "dark";

        if (isDark) return "🌙";
        if (hour >= 6 && hour < 9) return "🌅";
        if (hour >= 9 && hour < 17) return "☀️";
        if (hour >= 17 && hour < 19) return "🌇";
        return "🌙";
    }

    function updateWeather() {
        const emoji = getWeatherEmoji();
        const temps = ["22°C", "24°C", "26°C", "28°C", "30°C", "32°C"];
        const temp = temps[Math.floor(Math.random() * temps.length)];
        const conditions = ["晴", "多云", "晴转多云", "晴朗"];
        const cond =
            conditions[Math.floor(Math.random() * conditions.length)];
        weatherEl.textContent = `${emoji} ${cond} ${temp}`;
    }

    // 每小时更新一次天气
    updateWeather();
    setInterval(updateWeather, 3600000);

    // ============ 键盘快捷键 ============
    document.addEventListener("keydown", (e) => {
        // Ctrl+K 或 / 聚焦搜索框
        if ((e.ctrlKey && e.key === "k") || (e.key === "/" && !e.ctrlKey && !e.metaKey && document.activeElement === document.body)) {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        }

        // Ctrl+Shift+D 切换主题
        if (e.ctrlKey && e.shiftKey && e.key === "D") {
            e.preventDefault();
            themeToggle.click();
        }

        // 数字键 1-5 切换搜索引擎
        if (e.ctrlKey && e.key >= "1" && e.key <= "5") {
            e.preventDefault();
            const engines = Object.keys(searchEngines);
            const index = parseInt(e.key) - 1;
            if (index < engines.length) {
                setEngine(engines[index]);
            }
        }
    });

    // ============ Toast 消息 ============
    function showToast(msg) {
        const toast = document.createElement("div");
        toast.className = "toast";
        toast.textContent = msg;
        document.body.appendChild(toast);

        toast.addEventListener("animationend", (e) => {
            if (e.animationName === "toastOut") {
                toast.remove();
            }
        });
    }

    // ============ 链接卡片点击效果 ============
    document.querySelectorAll(".link-card").forEach((card) => {
        card.addEventListener("click", function (e) {
            // 短暂涟漪效果
            const ripple = document.createElement("span");
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(74, 108, 247, 0.2);
                width: 60px;
                height: 60px;
                left: 50%;
                top: 50%;
                transform: translate(-50%, -50%) scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            this.appendChild(ripple);
            ripple.addEventListener("animationend", () => ripple.remove());
        });
    });

    // 动态注入涟漪动画
    const rippleStyle = document.createElement("style");
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: translate(-50%, -50%) scale(3);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);

    // ============ 初始化 ============
    function init() {
        // 恢复搜索引擎偏好
        try {
            const savedEngine = localStorage.getItem("nav-engine");
            if (savedEngine && searchEngines[savedEngine]) {
                setEngine(savedEngine);
            } else {
                setEngine("baidu");
            }
        } catch (e) {
            setEngine("baidu");
        }

        // 恢复主题偏好
        try {
            const savedTheme = localStorage.getItem("nav-theme");
            if (savedTheme === "dark") {
                applyTheme("dark");
            } else {
                applyTheme("light");
            }
        } catch (e) {
            applyTheme("light");
        }

        // 根据系统主题自动切换
        const prefersDark = window.matchMedia(
            "(prefers-color-scheme: dark)"
        );
        prefersDark.addEventListener("change", (e) => {
            // 只在用户没有手动设置过主题时跟随系统
            const userSet = localStorage.getItem("nav-theme");
            if (!userSet) {
                applyTheme(e.matches ? "dark" : "light");
            }
        });

        // 如果没有保存的主题，跟随系统
        if (!localStorage.getItem("nav-theme")) {
            applyTheme(prefersDark.matches ? "dark" : "light");
        }
    }

    init();

    console.log(
        "%c🧭 极简导航已就绪 %c| %c按 / 或 Ctrl+K 聚焦搜索 | Ctrl+1~5 切换引擎 | Ctrl+Shift+D 切换主题",
        "font-weight:bold;color:#4a6cf7;",
        "",
        "color:#636e72;"
    );
})();
