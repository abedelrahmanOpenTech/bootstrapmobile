async function initLocalization() {

    let lang = await getStorage('lang');
    if (lang == "ar") {
        $("html").attr({
            dir: "rtl",
            lang: "ar"
        });
        $(`[data-bootstrap]`).attr('href', './css/bootstrap_rtl.css');
    } else {
        $("html").attr({
            dir: "ltr",
            lang: "en"
        });
        $(`[data-bootstrap]`).attr('href', './css/bootstrap_ltr.css');
    }
}

async function changeDirection() {
    let newLang = lang() == "en" ? 'ar' : 'en';
    await setStorage('lang', newLang);
    initLocalization();
}

function lang() {
    return $('html').attr('lang');
}

function dirc() {
    return $('html').attr('dir');
}

function df(key) {

    if (lang() == "en") {
        return EN[key] ?? key;
    }
    return AR[key] ?? key;
}

function api(endpoint) {
    return `${API}/${endpoint}?lang=${lang()}`;
}

function esc(str) {
    return String(str ?? '')
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function ajaxHeader() {
    return {
        "Authorization": "Bearer " + accessToken,
        "Accept": "application/json"
    };
}



async function setStorage(key, value) {
    localStorage.setItem(key, value);
    // await window.setPreferences(key, value);
}

async function getStorage(key) {
    return localStorage.getItem(key);
    // return await window.getPreferences(key);
}

async function deleteStorage(key) {
    return localStorage.removeItem(key);
    // return await window.deletePreferences(key);
}


function toast(options = {
    message: "",
    class: "",
    style: "",
    id: "",
    appendTo: "",
    duration: "",
    type: "",
    position: ""
}) {
    var colors = {
        success: "#89e219",
        success2: "#58cc02",
        error: "#ff4444",
        error2: "#CC0000",
        warning: "#ffbb33",
        warning2: "#ff8800",
        info: "#33b5e5",
        info2: "#0099cc",
    };

    if (options["status"]) {
        options["type"] = options["status"];
    }

    var selected_color = colors[options.type] || colors.success;
    var selected_background_color = colors[options.type + "2"] || colors.success2;
    const id_prefix = "js_m_toast_";

    if (window["toastId"] === undefined) {
        window["toastId"] = 0;
    }

    if (options.id === undefined) {
        document.querySelectorAll(`[id^=${id_prefix}]`).forEach(el => el.remove());
        window["toastId"]++;
        options.id = `${id_prefix}${window["toastId"]}`;
    } else {
        const existingToast = document.getElementById(options.id);
        if (existingToast) {
            existingToast.remove();
        }
    }

    if (options.appendTo === undefined) {
        options.appendTo = document.body;
    }

    if (options.duration === undefined) {
        options.duration = 3000;
    }

    if (options.type === undefined) {
        options.type = "success";
    }

    if (options.position === undefined) {
        options.position = "mid_top";
    }

    const icons = {
        success: `<svg class='pulse-icon' xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 48 48"><defs><mask id="ipSSuccess0"><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"><path fill="#fff" stroke="#fff" d="m24 4l5.253 3.832l6.503-.012l1.997 6.188l5.268 3.812L41 24l2.021 6.18l-5.268 3.812l-1.997 6.188l-6.503-.012L24 44l-5.253-3.832l-6.503.012l-1.997-6.188l-5.268-3.812L7 24l-2.021-6.18l5.268-3.812l1.997-6.188l6.503.012z"/><path stroke="#000" d="m17 24l5 5l10-10"/></g></mask></defs><path fill="${colors.success}" d="M0 0h48v48H0z" mask="url(#ipSSuccess0)"/></svg>`,
        error: `<svg class='pulse-icon' xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24"><path fill="${colors.error}" d="M2.2 16.06L3.88 12L2.2 7.94l4.06-1.68L7.94 2.2L12 3.88l4.06-1.68l1.68 4.06l4.06 1.68L20.12 12l1.68 4.06l-4.06 1.68l-1.68 4.06L12 20.12L7.94 21.8l-1.68-4.06zM13 17v-2h-2v2zm0-4V7h-2v6z"/></svg>`,
        warning: `<svg class='pulse-icon' xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 256 256"><path fill="${colors.warning}" d="M225.86 102.82c-3.77-3.94-7.67-8-9.14-11.57c-1.36-3.27-1.44-8.69-1.52-13.94c-.15-9.76-.31-20.82-8-28.51s-18.75-7.85-28.51-8c-5.25-.08-10.67-.16-13.94-1.52c-3.56-1.47-7.63-5.37-11.57-9.14C146.28 23.51 138.44 16 128 16s-18.27 7.51-25.18 14.14c-3.94 3.77-8 7.67-11.57 9.14c-3.25 1.36-8.69 1.44-13.94 1.52c-9.76.15-20.82.31-28.51 8s-7.8 18.75-8 28.51c-.08 5.25-.16 10.67-1.52 13.94c-1.47 3.56-5.37 7.63-9.14 11.57C23.51 109.72 16 117.56 16 128s7.51 18.27 14.14 25.18c3.77 3.94 7.67 8 9.14 11.57c1.36 3.27 1.44 8.69 1.52 13.94c.15 9.76.31 20.82 8 28.51s18.75 7.85 28.51 8c5.25.08 10.67.16 13.94 1.52c3.56 1.47 7.63 5.37 11.57 9.14c6.9 6.63 14.74 14.14 25.18 14.14s18.27-7.51 25.18-14.14c3.94-3.77 8-7.67 11.57-9.14c3.27-1.36 8.69-1.44 13.94-1.52c9.76-.15 20.82-.31 28.51-8s7.85-18.75 8-28.51c.08-5.25.16-10.67 1.52-13.94c1.47-3.56 5.37-7.63 9.14-11.57c6.63-6.9 14.14-14.74 14.14-25.18s-7.51-18.27-14.14-25.18M120 80a8 8 0 0 1 16 0v56a8 8 0 0 1-16 0Zm8 104a12 12 0 1 1 12-12a12 12 0 0 1-12 12"/></svg>`,
        info: `<svg class='pulse-icon' xmlns="http://www.w3.org/2000/svg" width="35" height="35" viewBox="0 0 24 24"><path fill="${colors.info}" d="M12 1.999c5.524 0 10.002 4.478 10.002 10.002c0 5.523-4.478 10.001-10.002 10.001S2 17.524 2 12.001C1.999 6.477 6.476 1.999 12 1.999" class="duoicon-secondary-layer" opacity="0.3"/><path fill="#33b5e5" d="M12.001 6.5a1.252 1.252 0 1 0 .002 2.503A1.252 1.252 0 0 0 12 6.5zm-.005 3.749a1 1 0 0 0-.992.885l-.007.116l.004 5.502l.006.117a1 1 0 0 0 1.987-.002L13 16.75l-.004-5.501l-.007-.117a1 1 0 0 0-.994-.882z" class="duoicon-primary-layer"/></svg>`
    };

    const dataIcon = icons[options.type] || icons.info;

    var optionalTitle = "";
    if (options.title !== undefined && options.title !== "") {
        optionalTitle = `<span class="fw-bold fs-5">${options.title}</span><br/>`;
    }

    var positions = {
        start_top: "start-0",
        start_mid: "start-0 top-50 translate-middle-y",
        start_bottom: "start-0 bottom-0",
        mid_top: "start-50 translate-middle-x",
        mid_mid: "start-50 top-50 translate-middle-y translate-middle-x",
        mid_bottom: "start-50 bottom-0 translate-middle-x",
        end_top: "end-0",
        end_mid: "end-0 top-50 translate-middle-y",
        end_bottom: "end-0 bottom-0",
    };

    var selected_position = positions[options.position];
    const toast = document.createElement("div");
    toast.id = options.id;
    toast.className = `pointer ${selected_position} position-fixed m-2 shadow rounded p-3 d-flex align-items-center ${options.class}`;
    toast.style.color = "white";
    toast.style.backgroundColor = selected_background_color;
    toast.style.minWidth = "320px";
    toast.style.maxWidth = "700px";
    toast.style.borderRadius = "8px";
    toast.style.boxShadow = "0 4px 6px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.08)";
    toast.style.transform = "translateY(50px)";
    toast.style.opacity = "0";
    toast.style.transition = "all 0.3s ease-in-out";
    toast.style.zIndex = "99999";
    toast.style.cssText += options.style;

    toast.innerHTML = `
        <div style="margin-right: 16px; display: flex; align-items: center;">
            ${dataIcon}
        </div>
        <div style="flex-grow: 1;">
            ${optionalTitle}
            <span>${options.message}</span>
            <div id="${options.id}_progress" style="
                height: 4px;
                background-color: ${selected_color};
                width: 100%;
                margin-top: 8px;
                border-radius: 4px;">
            </div>
        </div>`;

    (options.appendTo instanceof HTMLElement ? options.appendTo : document.body).appendChild(toast);

    // Animate progress bar
    const progressBar = document.getElementById(`${options.id}_progress`);
    progressBar.style.transition = `width ${options.duration}ms linear`;
    setTimeout(() => {
        progressBar.style.width = "0";
    }, 100);

    // Animate toast in
    setTimeout(function () {
        toast.style.transform = "translateY(0)";
        toast.style.opacity = "1";

        // Animate toast out after duration
        setTimeout(function () {
            toast.style.transform = "translateY(50px)";
            toast.style.opacity = "0";
            setTimeout(() => toast.remove(), 300);
        }, options.duration);

    }, 100);
}


async function http(url, options = {}) {
    const defaultOptions = {
        method: 'GET',
        headers: {
            "Authorization": "Bearer " + accessToken,
            'Content-Type': 'application/json',
        },
    };

    // Merge user options
    const finalOptions = {
        ...defaultOptions,
        ...options,
        headers: { ...defaultOptions.headers, ...options.headers },
    };

    try {
        const response = await fetch(url, finalOptions);

        // Handle non-OK responses
        if (!response.ok) {
            const text = await response.text();
            throw new Error(`HTTP ${response.status}: ${text}`);
        }

        // Try to parse JSON response
        const data = await response.json().catch(() => null);
        return data;
    } catch (error) {
        console.error('Fetch Error:', error);
        return { status: 'error', message: error.message };
    }
}

function initPhoneInputs() {
    const phoneInputs = document.querySelectorAll("[data-phone]");

    phoneInputs.forEach(input => {
        const iti = window.intlTelInput(input, {
            separateDialCode: true,
            // utilsScript: "./js/utils.js", // optional local utils file
        });

        // 🧩 Create hidden input to hold full number
        const hidden = document.createElement("input");
        hidden.type = "hidden";
        hidden.name = input.name + "_number";
        input.closest("form")?.appendChild(hidden);

        // 🧩 Helper function to update hidden value
        const updateHidden = () => {
            const countryCode = iti.getSelectedCountryData().dialCode || "";
            const localNumber = input.value.trim();
            hidden.value = (countryCode ? "+" + countryCode : "") + localNumber;
        };

        // Update when:
        input.addEventListener("input", updateHidden);        // user types
        input.addEventListener("countrychange", updateHidden); // user changes country

        // Initialize once at start
        updateHidden();
    });
}


function initSelectSearch() {
    document.querySelectorAll("[data-select-search]").forEach(el => {
        new TomSelect(el, {
            create: false,
            searchField: ["text"],
            sortField: { field: "text", direction: "asc" },
        });
    });
}
