// Next Challenge - 공용 스크립트
// 모든 페이지가 이 파일 하나를 불러옵니다. 각 기능은 해당 요소가 있는 페이지에서만 동작합니다.

document.addEventListener("DOMContentLoaded", () => {
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    initHeader();
    initHome(reduceMotion);
    initPortfolio();
    initContact();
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
        // 애니메이션이 끝나면 화면에서 제거 (로고 모션이 끝난 뒤 2.4초에 화면이 위로 걷힘)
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
// 프로젝트를 추가/수정하려면 아래 목록만 고치면 됩니다
const PORTFOLIO = {
    "2025~2026": [
        "VCT Pacific", "PUBG Global Series 1~", "TEAMFIGHT TACTICS:\nPRO CIRCUIT", "포켓몬스터 코리안리그",
        "PUBG WEEKLY SERIES", "PUBG PLAYERS MASTERS\nINVITATIONAL", "VALORANT Kick-off\n부산 팝업", "VCT Pacific",
        "LoL 멸망전", "YOUTH e-Sports Festival", "TFT ASIAN CUP", "SOOP VALORANT\nLEAGUES", "LCK FAN FESTA",
        "서든어택 챔피언십", "CORSAIR × GUMAYUSI\nFAN MEETING IN SEOUL", "CORSAIR × GUMAYUSI\nFAN MEETING IN HANGZHOU"
    ],
    "2023~2024": [
        "PUBG LVUP SERIES: CUP", "배틀그라운드 모바일 FAN FESTA\nTHE ORIGINAL", "PUBG Mobile Pro Series",
        "아프리카tv 카트라이더:\n드리프트 슈퍼매치", "AfreecaTV VALORANT LEAGUE", "WCG 2023 BUSAN",
        "스타크래프트 멸망전\n대학대전", "PUBG NATIONS CUP", "AFREECATV TFT SERIES", "COOKIERUN BRAVERSE\nTRADING CARD GAME"
    ],
    "2021~2022": [
        "VALORANT Masters\nReykjavik", "하나원큐 집롤대회", "대통령배 아마추어\ne-스포츠 대회 (KeG)", "PUBG Mobile Pro Series",
        "TFT LEGENDS CUP", "VALORANT Champions\nISTANBUL", "VALORANT Challengers\nKorea", "히어로즈 국가대표 선발전",
        "BATTLEGROUNDS\nSMASH CUP", "TFT BJ 멸망전", "HOT6 스타크래프트\n우리들의 스타리그 WSL",
        "INCHeon E SPORTS\nCHALLENGE", "MINKYO's INVITATIONAL"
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
        PORTFOLIO[year].forEach((name) => all.push({ name, year: YEAR_OVERRIDE[name] || year }));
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


// 5. 기본 모션: 첫 화면 등장, 스크롤 등장, 숫자 카운트업
function initMotion(reduceMotion) {
    if (reduceMotion) return;

    // 첫 화면 텍스트 (Home은 인트로 로고가 사라진 뒤 시작)
    const firstDelay = document.getElementById("intro") ? 2.7 : 0.1;
    const loadTargets = document.querySelectorAll(
        ".home-intro > *, .about-hero .tag, .about-hero h1, .about-hero .body, .ct-hero h1, .ct-hero p, .pf-head"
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
    document.querySelectorAll(".side-note, .partners .card, .ct-form, .gr-lead")
        .forEach((el) => window.observeReveal(el));
    document.querySelectorAll(".grid5, .gr-nums, .pf-col").forEach((grid) => {
        [...grid.children].forEach((el, i) => window.observeReveal(el, i));
    });

    // Growth 숫자: 0부터 올라가기
    document.querySelectorAll(".gr-item strong").forEach((el) => {
        const m = el.textContent.match(/^(\d+)(.*)$/);
        if (!m) return;
        el.dataset.count = m[1];
        el.dataset.suffix = m[2];
        el.textContent = "0" + m[2];
        io.observe(el);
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
