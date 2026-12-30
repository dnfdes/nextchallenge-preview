// Next Challenge - 공용 스크립트
// 모든 페이지가 이 파일 하나를 불러옵니다. 각 기능은 해당 요소가 있는 페이지에서만 동작합니다.

document.addEventListener("DOMContentLoaded", () => {
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    initHeader();
    initHome(reduceMotion);
    initPortfolio();
    initContact();
    initPartners(reduceMotion);
    initHeroVideo(reduceMotion);
    initMotion(reduceMotion);
});


// 1. 상단바: 스크롤하면 .scrolled (About에서는 투명 → 흰 배경으로 바뀜)
function initHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const check = () => header.classList.toggle("scrolled", window.scrollY > 40);
    window.addEventListener("scroll", check, { passive: true });
    check();
}


// 2. Home: 인트로 로고 화면 + 왼쪽 영상 영역 색 교차
function initHome(reduceMotion) {
    const intro = document.getElementById("intro");
    if (intro) {
        // 주소 끝에 ?intro=b 를 붙이면 B안(선으로 그리기)으로 볼 수 있음
        if (new URLSearchParams(location.search).get("intro") === "b") {
            intro.classList.replace("intro-a", "intro-b");
        }
        // 애니메이션이 끝나면 화면에서 제거 (로고 모션이 끝난 뒤 2.2초에 화면이 위로 걷힘)
        intro.addEventListener("animationend", (e) => {
            if (e.animationName === "introOut") intro.remove();
        });
        if (reduceMotion) intro.remove();
    }

    const slide = document.getElementById("home-slide");
    if (!slide || reduceMotion) return;

    // 실제 영상이 들어오면 이 부분을 영상 재생으로 바꾸면 됩니다
    let i = 0;
    setInterval(() => {
        i += 1;
        slide.classList.toggle("alt", i % 2 === 1);
        slide.classList.remove("swap");
        void slide.offsetWidth; // 애니메이션 다시 시작
        slide.classList.add("swap");
    }, 2500);
}


// 3. Portfolio: 프로젝트 목록 (연도 구분 없이 한 번에 표시)
// 프로젝트를 추가/수정하려면 아래 목록만 고치면 됩니다. [이름, 키비주얼 파일]
// 키비주얼은 정사각형 이미지. 비워 두면("") 회색 IMAGE 칸으로 보임
const KV_DIR = "";
// 이미지 아래쪽 색: 제목 뒤 배경으로 쓰고, true 면 흰 글자
const KV_TONE = {
    "pf_01.webp": ["233 236 241", false],
    "pf_02.webp": ["7 7 7", true],
    "pf_03.webp": ["28 30 27", true],
    "pf_04.webp": ["78 83 94", true, ".85"],
    "pf_05.webp": ["51 42 95", true],
    "pf_06.webp": ["1 1 0", true],
    "pf_07.webp": ["62 51 42", true],
    "pf_08.webp": ["48 21 18", true],
    "pf_09.webp": ["22 37 36", true],
    "pf_10.webp": ["64 46 114", true],
    "pf_11.webp": ["250 207 92", false],
    "pf_12.webp": ["28 11 3", true],
    "pf_13.webp": ["84 84 80", true],
    "pf_14.webp": ["136 204 195", false],
    "pf_15.webp": ["111 55 90", true, ".7"],
    "pf_16.webp": ["53 43 40", true],
    "pf_17.webp": ["233 236 241", false],
    "pf_18.webp": ["3 63 120", true],
    "pf_19.webp": ["0 0 0", true],
    "pf_20.webp": ["9 14 15", true],
    "pf_21.webp": ["233 236 241", false],
    "pf_22.webp": ["81 42 89", true],
    "pf_23.webp": ["134 212 243", false],
    "pf_24.webp": ["2 2 2", true],
    "pf_25.webp": ["233 236 241", false],
    "pf_26.webp": ["113 61 35", true],
    "pf_27.webp": ["34 41 63", true],
    "pf_28.webp": ["27 39 103", true],
    "pf_29.webp": ["29 21 16", true],
    "pf_30.webp": ["36 38 41", true],
    "pf_31.webp": ["40 10 72", true],
    "pf_32.webp": ["64 46 27", true],
    "pf_33.webp": ["32 85 133", true],
    "pf_34.webp": ["15 40 59", true],
    "pf_35.webp": ["79 80 96", true],
    "pf_36.webp": ["32 36 30", true],
    "pf_hangzhou2.webp": ["246 232 203", false],
    "pf_seoul.webp": ["20 24 39", true],
    "pf_suddenattack.webp": ["41 33 25", true],
};
const PORTFOLIO = {
    "2025~2026": [
        ["VCT Pacific", "pf_01.webp"],
        ["PUBG Global Series", "pf_02.webp"],
        ["TEAMFIGHT TACTICS:\nPRO CIRCUIT", "pf_03.webp"],
        ["포켓몬스터 코리안리그", "pf_04.webp"],
        ["PUBG WEEKLY SERIES", "pf_05.webp"],
        ["PUBG PLAYERS MASTERS\nINVITATIONAL", "pf_06.webp"],
        ["VALORANT Kick-off\n부산 팝업", "pf_07.webp"],
        ["VCT Pacific", "pf_08.webp"],
        ["LoL 멸망전", "pf_09.webp"],
        ["YOUTH e-Sports Festival", "pf_10.webp"],
        ["TFT ASIAN CUP", "pf_11.webp"],
        ["SOOP VALORANT\nLEAGUES", "pf_12.webp"],
        ["LCK FAN FESTA", "pf_13.webp"],
        ["서든어택 챔피언십", "pf_suddenattack.webp"],
        ["CORSAIR × GUMAYUSI\nFAN MEETING IN SEOUL", "pf_seoul.webp"],
        ["CORSAIR × GUMAYUSI\nFAN MEETING IN HANGZHOU", "pf_hangzhou2.webp"]
    ],
    "2023~2024": [
        ["PUBG LVUP SERIES: CUP", "pf_14.webp"],
        ["배틀그라운드 모바일 FAN FESTA\nTHE ORIGINAL", "pf_15.webp"],
        ["PUBG Mobile Pro Series", "pf_16.webp"],
        ["아프리카tv 카트라이더:\n드리프트 슈퍼매치", "pf_17.webp"],
        ["AfreecaTV VALORANT LEAGUE", "pf_18.webp"],
        ["WCG 2023 BUSAN", "pf_19.webp"],
        ["스타크래프트 멸망전\n대학대전", "pf_20.webp"],
        ["PUBG NATIONS CUP", "pf_21.webp"],
        ["AFREECATV TFT SERIES", "pf_22.webp"],
        ["COOKIERUN BRAVERSE\nTRADING CARD GAME", "pf_23.webp"]
    ],
    "2021~2022": [
        ["VALORANT Masters\nReykjavik", "pf_24.webp"],
        ["하나원큐 집롤대회", "pf_25.webp"],
        ["대통령배 아마추어\ne-스포츠 대회 (KeG)", "pf_26.webp"],
        ["PUBG Mobile Pro Series", "pf_27.webp"],
        ["TFT LEGENDS CUP", "pf_28.webp"],
        ["VALORANT Champions\nISTANBUL", "pf_29.webp"],
        ["VALORANT Challengers\nKorea", "pf_30.webp"],
        ["히어로즈 국가대표 선발전", "pf_31.webp"],
        ["BATTLEGROUNDS\nSMASH CUP", "pf_32.webp"],
        ["TFT BJ 멸망전", "pf_33.webp"],
        ["HOT6 스타크래프트\n우리들의 스타리그 WSL", "pf_34.webp"],
        ["INCHeon E SPORTS\nCHALLENGE", "pf_35.webp"],
        ["MINKYO's INVITATIONAL", "pf_36.webp"]
    ]
};

// 기간이 묶음과 다른 프로젝트는 여기서 따로 지정
const YEAR_OVERRIDE = {
    "LCK FAN FESTA": "2024~2026",
    "서든어택 챔피언십": "2024~2026",
    "CORSAIR × GUMAYUSI\nFAN MEETING IN SEOUL": "2026",
    "CORSAIR × GUMAYUSI\nFAN MEETING IN HANGZHOU": "2026"
};

function initPortfolio() {
    const grid = document.getElementById("pf-grid");
    if (!grid) return;

    const all = [];
    Object.keys(PORTFOLIO).forEach((year) => {
        PORTFOLIO[year].forEach(([name, file]) => all.push({ name, file, year: YEAR_OVERRIDE[name] || year }));
    });

    const cols = [0, 1, 2, 3].map(() => {
        const col = document.createElement("div");
        col.className = "pf-col";
        return col;
    });
    all.forEach((p, i) => {
        const card = document.createElement("a");
        card.className = "card pf-card";
        card.href = "#";
        card.innerHTML = '<span class="ph">IMAGE</span><h2><b></b><br><span></span></h2>';
        card.querySelector("b").textContent = p.name;
        card.querySelector("h2 span").textContent = p.year;
        if (p.file) {
            const img = document.createElement("img");
            img.src = KV_DIR + p.file;
            img.alt = "";
            img.width = 880;
            img.height = 968;
            img.loading = i < 8 ? "eager" : "lazy";
            img.decoding = "async";
            card.querySelector(".ph").replaceWith(img);
            const [rgb, dark, strength] = KV_TONE[p.file] || ["17 17 17", true];
            card.style.setProperty("--tone", rgb);
            if (strength) card.style.setProperty("--a", strength);
            card.classList.toggle("on-dark", dark);
        }
        cols[i % 4].appendChild(card);
    });
    grid.replaceChildren(...cols);
    document.getElementById("pf-count").textContent = "(" + all.length + ")";
}


// 4. Contact: 문의 유형 선택 + 보내기
// 지금은 화면에서 '접수 완료'만 보여줍니다. 실제 메일 발송은 폼 서비스 연결이 필요합니다.
function initContact() {
    const form = document.getElementById("ct-form");
    if (!form) return;

    const chips = form.querySelectorAll(".chip");
    const typeInput = document.getElementById("ct-type");
    const sent = document.getElementById("ct-sent");

    chips.forEach((chip) => {
        chip.addEventListener("click", () => {
            chips.forEach((c) => {
                c.classList.toggle("on", c === chip);
                c.setAttribute("aria-pressed", c === chip ? "true" : "false");
            });
            typeInput.value = chip.textContent;
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        document.getElementById("ct-sent-type").textContent = typeInput.value;
        form.hidden = true;
        sent.hidden = false;
    });

    document.getElementById("ct-reset").addEventListener("click", () => {
        form.reset();
        typeInput.value = chips[0].textContent;
        chips.forEach((c, i) => {
            c.classList.toggle("on", i === 0);
            c.setAttribute("aria-pressed", i === 0 ? "true" : "false");
        });
        sent.hidden = true;
        form.hidden = false;
    });
}


// 5. About: 파트너스 로고 (4줄이 옆으로 끊김 없이 흐름)
// 로고를 추가/교체하려면 아래 목록만 고치면 됩니다. [파일, 이름, 가로, 세로]
const PARTNER_DIR = "";
const PARTNERS = [
    [
        ["partner_corsair.webp", "CORSAIR", 186, 39],
        ["partner_bigpicture.webp", "BIGPICTURE", 186, 28],
        ["partner_nexon.webp", "NEXON", 173, 53],
        ["partner_wdg.webp", "WDG", 166, 55],
    ],
    [
        ["partner_devsisters.webp", "DEVSISTERS", 186, 24],
        ["partner_parable.webp", "PARABLE Ent.", 122, 74],
        ["partner_smilegate.webp", "Smilegate", 186, 37],
        ["partner_soop.webp", "SOOP", 178, 52],
    ],
    [
        ["partner_riotgames.webp", "RIOT GAMES", 179, 51],
        ["partner_nicegametv.webp", "NICE GAME TV", 186, 30],
        ["partner_tara.webp", "Tara", 166, 55],
        ["partner_innocean.webp", "INNOCEAN", 186, 27],
    ],
    [
        ["partner_happeningon.webp", "HAPPENING ON", 186, 27],
        ["partner_onfriends.webp", "온프렌즈", 157, 59],
        ["partner_gamecoach.webp", "GAME COACH", 157, 58],
        ["partner_krafton.webp", "KRAFTON", 186, 31],
    ],
];

function initPartners(reduceMotion) {
    const box = document.getElementById("partners-rows");
    if (!box) return;

    const makeSet = (row, hidden) => {
        const set = document.createElement("ul");
        set.className = "pt-set";
        if (hidden) set.setAttribute("aria-hidden", "true");
        row.forEach(([file, name, w, h]) => {
            const li = document.createElement("li");
            const img = document.createElement("img");
            img.src = PARTNER_DIR + file;
            img.alt = hidden ? "" : name;
            img.width = w;
            img.height = h;
            li.appendChild(img);
            set.appendChild(li);
        });
        return set;
    };

    PARTNERS.forEach((row) => {
        const line = document.createElement("div");
        line.className = "pt-row";
        const track = document.createElement("div");
        track.className = "pt-track";
        // 한 묶음 너비(로고 칸 300px)만큼 움직이고 처음으로 돌아가므로, 화면보다 넓게 반복해서 채움
        const setWidth = row.length * 300;
        const copies = reduceMotion ? 1 : Math.ceil(Math.max(window.screen.width, window.innerWidth, 1920) / setWidth) + 1;
        for (let i = 0; i < copies; i++) track.appendChild(makeSet(row, i > 0));
        track.style.setProperty("--w", setWidth + "px");
        track.style.setProperty("--t", setWidth / 40 + "s"); // 1초에 40px
        line.appendChild(track);
        box.appendChild(line);
    });
}


// 5-1. About 상단 로고 영상: 한 번 재생하고 마지막 장면에서 멈춤
const HERO_TEXT_AT = 3.5; // 초. 영상 배경이 밝아지는 시점에 메뉴와 글자를 보여줌
let heroReady = true;
const heroQueue = [];

function onHeroReady(fn) {
    if (heroReady) fn();
    else heroQueue.push(fn);
}

function initHeroVideo(reduceMotion) {
    const video = document.getElementById("hero-video");
    if (!video) return;
    const hero = video.closest(".about-hero");
    if (reduceMotion) {
        video.pause();
        hero.classList.add("still");
        return;
    }

    heroReady = false;
    document.documentElement.classList.add("hero-playing");
    const show = () => {
        if (heroReady) return;
        heroReady = true;
        document.documentElement.classList.remove("hero-playing");
        heroQueue.splice(0).forEach((fn) => fn());
    };
    const fail = () => { hero.classList.add("still"); show(); };

    const watch = () => {
        if (heroReady) return;
        if (video.currentTime >= HERO_TEXT_AT || video.ended) show();
        else requestAnimationFrame(watch);
    };
    watch();

    video.addEventListener("error", fail);
    const playing = video.play();
    if (playing) playing.catch(fail);
    // 느린 인터넷에서 영상이 3초 넘게 시작하지 못하면 마지막 장면으로 대신함
    setTimeout(() => { if (video.currentTime === 0) { video.pause(); fail(); } }, 3000);
    setTimeout(show, 8000); // 재생이 중간에 멈춰도 메뉴는 반드시 나타나게 함
    // 먼저 스크롤하거나 키보드로 메뉴에 들어오면 바로 보여줌
    window.addEventListener("scroll", () => { if (window.scrollY > 40) show(); }, { passive: true });
    document.addEventListener("focusin", show, { once: true });
}


// 6. 기본 모션: 첫 화면 등장, 스크롤 등장, 숫자 카운트업
function initMotion(reduceMotion) {
    if (reduceMotion) return;

    // 첫 화면 텍스트 (Home은 인트로 로고가 사라진 뒤 시작)
    const firstDelay = document.getElementById("intro") ? 2.5 : 0.1;
    const loadTargets = document.querySelectorAll(
        ".home-intro > *, .ct-hero h1, .ct-hero p, .pf-head"
    );
    loadTargets.forEach((el, i) => {
        el.style.setProperty("--d", (firstDelay + i * 0.12).toFixed(2) + "s");
        el.classList.add("load-in");
    });

    // 스크롤 등장
    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (!e.isIntersecting) return;
            e.target.classList.add("is-in");
            io.unobserve(e.target);
            if (e.target.dataset.count) countUp(e.target);
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    window.observeReveal = (el, i = 0) => {
        el.classList.add("reveal");
        el.style.setProperty("--d", Math.min(i * 0.08, 0.4).toFixed(2) + "s");
        io.observe(el);
    };

    document.querySelectorAll(".sh").forEach((el) => io.observe(el));
    document.querySelectorAll(".pt-rows, .ct-form")
        .forEach((el) => window.observeReveal(el));
    document.querySelectorAll(".grid5, .pf-col").forEach((grid) => {
        [...grid.children].forEach((el, i) => window.observeReveal(el, i));
    });

    // About 상단 수치: 0부터 올라가기
    document.querySelectorAll(".hero-stats strong").forEach((el) => {
        const m = el.textContent.match(/^(\d+)(.*)$/);
        if (!m) return;
        el.dataset.count = m[1];
        el.dataset.suffix = m[2];
        el.textContent = "0" + m[2];
        onHeroReady(() => countUp(el));
    });
}

function countUp(el) {
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const dur = 1400;
    const step = (now) => {
        const t = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(end * eased) + suffix;
        if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
}
