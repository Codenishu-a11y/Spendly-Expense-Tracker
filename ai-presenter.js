/* =========================================
   ANIME AI GIRL PRESENTER (ARIA)
   Expressive Anime Character with Lip-Sync
   & Smooth Flowing Voice Narration
========================================= */

(function () {
    "use strict";

    const mode = document.body.dataset.aiMode || "portfolio";

    const PORTFOLIO_TOPICS = {
        home: {
            label: "Intro & CV",
            sectionId: "home",
            text: "Hi there! I am Aria, Nishu's anime guide. Nishu Patil is a BCA Data Science graduate. You can download her CV right here or explore her projects below."
        },
        about: {
            label: "About Nishu",
            sectionId: "about",
            text: "Nishu loves turning raw data into clear insights. She combines Python analytics with clean, thoughtful web design to build practical real-world apps."
        },
        skills: {
            label: "Skills & Tools",
            sectionId: "skills",
            text: "Her core toolkit covers Python, HTML, CSS, Power BI, Excel, and Data Analytics, bridging visual storytelling with technical problem solving."
        },
        projects: {
            label: "Project Overviews",
            sectionId: "projects",
            text: "Here are Nishu's featured projects with problem and solution overviews. You can launch Spendly or the Ethical Price Model directly from these cards."
        },
        spendly: {
            label: "Spendly Overview",
            sectionId: "projects",
            text: "Spendly is a personal finance and expense tracker built with JavaScript and Chart.js. You can add income, track daily expenses by category, and view live charts."
        },
        "ethical-ml": {
            label: "Ethical ML Model",
            sectionId: "projects",
            text: "The Ethical Price Prediction Model uses Python machine learning ideas to estimate fair product pricing based on fair wages, eco materials, and carbon efficiency."
        },
        contact: {
            label: "Contact Nishu",
            sectionId: "contact",
            text: "Want to connect with Nishu for a role or project? You can email patilnishu236@gmail.com or call and WhatsApp her at +91 9067263350."
        }
    };

    const SPENDLY_STAGES = {
        intro: {
            label: "Spendly Intro",
            text: "Welcome to Spendly! I am Aria, your anime finance guide. Click Explore Spendly for the overview, or Skip Intro to open the live dashboard."
        },
        overview: {
            label: "Project Overview",
            text: "Spendly brings income tracking, daily expense categories, and financial charts into one simple dashboard so managing money feels effortless."
        },
        "works-1": {
            label: "Step 01 · Income",
            text: "Step one is Income Management. Add your salary or other earnings so Spendly always keeps your total available budget accurate."
        },
        "works-2": {
            label: "Step 02 · Expenses",
            text: "Step two is Expense Tracking. Record daily spending under Food, Shopping, Travel, Bills, or Other to stay completely organised."
        },
        "works-3": {
            label: "Step 03 · Analytics",
            text: "Step three is Visual Analytics. Spendly automatically calculates your category breakdown and draws a live doughnut chart."
        },
        "works-4": {
            label: "Step 04 · Balance",
            text: "Step four is Balance Monitoring. Track your total income, total expenses, and remaining balance together in real time."
        },
        dashboard: {
            label: "Live Dashboard",
            text: "Welcome to your Spendly Dashboard! Add any income or expense below and watch your balance and spending chart update right away."
        }
    };

    const ETHICAL_STAGES = {
        "ethical-intro": {
            label: "Ethical ML Intro",
            text: "Welcome to Nishu's Ethical Price Prediction Model! Discover how machine learning estimates fair product pricing using sustainability and fair-wage metrics."
        },
        "ethical-overview": {
            label: "Model Overview",
            text: "Traditional pricing ignores human and environmental costs. This model blends base production cost with fair-wage compliance and eco-material scores."
        },
        "ethical-predictor": {
            label: "Live ML Predictor",
            text: "Pick a sample product or adjust the Fair-Wage and Eco-Material sliders, then click Run Ethical Price Prediction to see the fair price and ethics grade."
        }
    };

    const TOPIC_MAP =
        mode === "spendly"
            ? SPENDLY_STAGES
            : mode === "ethical-ml"
                ? ETHICAL_STAGES
                : PORTFOLIO_TOPICS;

    function createWidgetMarkup() {
        const title =
            mode === "spendly"
                ? "Aria · Spendly Guide"
                : mode === "ethical-ml"
                    ? "Aria · Ethical ML Guide"
                    : "Aria · Anime Guide";

        return `
            <div class="ai-guide-bubble" id="aiGuideBubble">
                <div class="ai-guide-header">
                    <span class="ai-guide-identity">
                        <span class="ai-live-dot"></span>
                        <span id="aiGuideRole">${title}</span>
                    </span>
                    <div class="ai-guide-header-actions">
                        <button type="button" class="ai-icon-btn" id="aiVoiceToggle" title="Toggle smooth voice narration">
                            🔇 Voice
                        </button>
                        <button type="button" class="ai-icon-btn" id="aiMinimizeBtn" title="Minimize">
                            −
                        </button>
                    </div>
                </div>
                <p class="ai-guide-text" id="aiGuideText"></p>
                <div class="ai-guide-footer">
                    <span class="ai-guide-step-pill" id="aiGuideTopic">Intro</span>
                    <div class="ai-footer-btns">
                        <button type="button" class="ai-tour-btn" id="aiTourBtn" title="Play continuous walkthrough">
                            ▶ Full Tour
                        </button>
                        <button type="button" class="ai-next-btn" id="aiNextTipBtn">
                            Next →
                        </button>
                    </div>
                </div>
            </div>

            <button type="button" class="ai-avatar-shell" id="aiAvatarToggle" aria-label="Toggle Anime AI Presenter">
                <svg class="ai-avatar-svg" viewBox="0 0 180 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Naruto-style Anime Girl Guide Aria">
                    <defs>
                        <radialGradient id="animeHaloGrad" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stop-color="#e5a496" stop-opacity="0.28"/>
                            <stop offset="100%" stop-color="#e5a496" stop-opacity="0"/>
                        </radialGradient>
                        <linearGradient id="narutoHairBase" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#191626"/>
                            <stop offset="60%" stop-color="#28223a"/>
                            <stop offset="100%" stop-color="#3c2a42"/>
                        </linearGradient>
                        <linearGradient id="animeSkinCel" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stop-color="#ffe7dc"/>
                            <stop offset="100%" stop-color="#f7cab7"/>
                        </linearGradient>
                        <linearGradient id="narutoIris" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stop-color="#261422"/>
                            <stop offset="45%" stop-color="#9e4d5e"/>
                            <stop offset="100%" stop-color="#f0b6a8"/>
                        </linearGradient>
                        <linearGradient id="shinobiJacket" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#231d27"/>
                            <stop offset="100%" stop-color="#120f15"/>
                        </linearGradient>
                        <linearGradient id="metalPlate" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stop-color="#f6cec4"/>
                            <stop offset="50%" stop-color="#d4897a"/>
                            <stop offset="100%" stop-color="#9c5b4f"/>
                        </linearGradient>
                    </defs>

                    <!-- Ambient Aura -->
                    <circle cx="90" cy="110" r="72" fill="url(#animeHaloGrad)"/>

                    <g class="anime-body">
                        <!-- Spiky Layered Shonen/Naruto Back Hair -->
                        <path class="anime-hair-back" d="M52 54 L34 74 L44 82 L26 106 L41 114 L29 144 L48 150 L43 176 L64 160 L116 160 L137 176 L132 150 L151 144 L139 114 L154 106 L136 82 L146 74 L128 54 C118 22 62 22 52 54 Z" fill="url(#narutoHairBase)" stroke="#0d0a12" stroke-width="1.5" stroke-linejoin="round"/>
                        <!-- Cel-Shaded Inner Hair Shadow -->
                        <path d="M52 130 L48 156 L64 152 L116 152 L132 156 L128 130 Z" fill="#100d18"/>

                        <!-- High-Collar Anime Jacket & Mesh Undershirt -->
                        <path d="M46 186 L54 134 L69 121 L111 121 L126 134 L134 186 Z" fill="url(#shinobiJacket)" stroke="#0d0a12" stroke-width="1.6" stroke-linejoin="round"/>
                        <!-- Jacket Inner Collar & High Neck -->
                        <path d="M68 118 L73 144 L90 156 L107 144 L112 118 L104 112 L76 112 Z" fill="#191520" stroke="#e5a496" stroke-width="1.3" stroke-linejoin="round"/>
                        <!-- Inner Shirt & Zipper Line -->
                        <path d="M77 122 L90 150 L103 122 Z" fill="#3a2c38"/>
                        <path d="M90 150 L90 184" stroke="#e5a496" stroke-width="1.8" stroke-linecap="round"/>
                        <!-- Crisp Jacket Lapel Folds & Trim -->
                        <path d="M68 121 L60 144 L73 156 L87 156" fill="none" stroke="#e5a496" stroke-width="1.4" stroke-linejoin="round"/>
                        <path d="M112 121 L120 144 L107 156 L93 156" fill="none" stroke="#e5a496" stroke-width="1.4" stroke-linejoin="round"/>
                        <path d="M66 164 L78 172 M114 164 L102 172" stroke="#0b090e" stroke-width="2" stroke-linecap="round"/>

                        <!-- Neck + Sharp Anime Cel Shadow -->
                        <path d="M81 100 L81 125 L99 125 L99 100 Z" fill="url(#animeSkinCel)" stroke="#3a1f1c" stroke-width="1.1"/>
                        <path d="M81 102 L90 112 L99 102 L99 113 L90 118 L81 113 Z" fill="#d99b88"/>

                        <!-- Right Explaining Arm & Expressive Shonen Hand -->
                        <g class="anime-arm-right">
                            <path d="M56 138 L35 132 L26 111" fill="none" stroke="url(#shinobiJacket)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M35 132 L26 111" fill="none" stroke="#e5a496" stroke-width="1.4" stroke-linecap="round" opacity="0.6"/>
                            <!-- Wrist Band -->
                            <rect x="21" y="108" width="11" height="5.5" rx="2" transform="rotate(-22 26 110)" fill="#2c2433" stroke="#e5a496" stroke-width="1"/>
                            <!-- Detailed Anime Hand -->
                            <path d="M21 107 L16 97 L20 96 L24 103 L24 92 L28 92 L28 103 L32 95 L35 97 L30 109 Z" fill="url(#animeSkinCel)" stroke="#3a1f1c" stroke-width="1.1" stroke-linejoin="round"/>
                        </g>

                        <!-- Left Arm -->
                        <path d="M124 138 L136 160 L131 184" fill="none" stroke="url(#shinobiJacket)" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>

                        <!-- Sharp Naruto-Style Head -->
                        <g class="anime-head">
                            <!-- Ears with Inner Linework -->
                            <path d="M59 72 C53 72 53 86 60 88" fill="#f7cab7" stroke="#3a1f1c" stroke-width="1.2"/>
                            <path d="M121 72 C127 72 127 86 120 88" fill="#f7cab7" stroke="#3a1f1c" stroke-width="1.2"/>

                            <!-- Sharp Angular Anime Jaw & Pointed Chin -->
                            <path d="M61 54 L60 76 L71 97 L90 108 L109 97 L120 76 L119 54 C117 34 63 34 61 54 Z" fill="url(#animeSkinCel)" stroke="#3a1f1c" stroke-width="1.4" stroke-linejoin="round"/>

                            <!-- Subtle Anime Cheek Shading -->
                            <path d="M67 85 L71 83 M71 86 L75 84 M105 84 L109 86 M109 83 L113 85" stroke="#e48096" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>

                            <!-- Sharp Expressive Naruto Eyebrows -->
                            <g class="anime-brows">
                                <path d="M64 62 L77 60 L84 63" fill="none" stroke="#181224" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M116 62 L103 60 L96 63" fill="none" stroke="#181224" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                            </g>

                            <!-- Naruto-Style Sharp Angled Anime Eyes -->
                            <g class="anime-eyes">
                                <!-- Left Eye -->
                                <path d="M64 71 Q74 64 84 71 L82 78 Q73 80 65 76 Z" fill="#ffffff"/>
                                <ellipse cx="74" cy="72.8" rx="5.4" ry="5.8" fill="url(#narutoIris)"/>
                                <path d="M68.5 70.5 Q74 67 79.5 70.5 L79.5 68 Q74 65 68.5 68 Z" fill="#1e101c" opacity="0.45"/>
                                <circle cx="74" cy="73.2" r="2.5" fill="#140b14"/>
                                <circle cx="76.5" cy="70.2" r="1.8" fill="#ffffff"/>
                                <circle cx="71.6" cy="75.5" r="0.9" fill="#ffe8e0"/>
                                <!-- Sharp Upper & Lower Eyelash Linework -->
                                <path d="M62 69.5 L65 70.5 Q74 63.5 84.5 70.8" fill="none" stroke="#140c18" stroke-width="2.8" stroke-linecap="round"/>
                                <path d="M67 78 Q74 79.5 81 77.5" fill="none" stroke="#3a1f1c" stroke-width="1.2" stroke-linecap="round"/>

                                <!-- Right Eye -->
                                <path d="M96 71 Q106 64 116 71 L115 76 Q107 80 98 78 Z" fill="#ffffff"/>
                                <ellipse cx="106" cy="72.8" rx="5.4" ry="5.8" fill="url(#narutoIris)"/>
                                <path d="M100.5 70.5 Q106 67 111.5 70.5 L111.5 68 Q106 65 100.5 68 Z" fill="#1e101c" opacity="0.45"/>
                                <circle cx="106" cy="73.2" r="2.5" fill="#140b14"/>
                                <circle cx="108.5" cy="70.2" r="1.8" fill="#ffffff"/>
                                <circle cx="103.6" cy="75.5" r="0.9" fill="#ffe8e0"/>
                                <!-- Sharp Upper & Lower Eyelash Linework -->
                                <path d="M95.5 70.8 Q106 63.5 115 70.5 L118 69.5" fill="none" stroke="#140c18" stroke-width="2.8" stroke-linecap="round"/>
                                <path d="M99 77.5 Q106 79.5 113 78" fill="none" stroke="#3a1f1c" stroke-width="1.2" stroke-linecap="round"/>
                            </g>

                            <!-- Crisp Anime Nose Shadow -->
                            <path d="M90 80 L88.5 86 L91 86.8" fill="none" stroke="#c88573" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>

                            <!-- Lip-Sync Mouth (3 Sharp Anime Expressions) -->
                            <!-- 1. Closed Confident Anime Smile -->
                            <g class="anime-mouth anime-mouth-closed">
                                <path d="M83 94.5 Q90 97.8 97 94.2" fill="none" stroke="#3a1f1c" stroke-width="1.7" stroke-linecap="round"/>
                                <path d="M87 98.5 Q90 99.5 93 98.5" fill="none" stroke="#d99b88" stroke-width="1.1" stroke-linecap="round"/>
                            </g>
                            <!-- 2. Soft Speaking -->
                            <g class="anime-mouth anime-mouth-soft">
                                <path d="M83 93.5 L97 93.5 Q95 99 90 99 Q85 99 83 93.5 Z" fill="#8f2b40" stroke="#3a1f1c" stroke-width="1.3" stroke-linejoin="round"/>
                                <path d="M85 94.5 L95 94.5" stroke="#ffffff" stroke-width="1.3" stroke-linecap="round"/>
                                <path d="M86.5 97.5 Q90 96 93.5 97.5" fill="none" stroke="#f598ac" stroke-width="1.5" stroke-linecap="round"/>
                            </g>
                            <!-- 3. Wide Speaking Vowel -->
                            <g class="anime-mouth anime-mouth-open">
                                <path d="M82.5 92.5 Q90 91.5 97.5 92.5 Q96.5 101 90 101 Q83.5 101 82.5 92.5 Z" fill="#7c1f35" stroke="#3a1f1c" stroke-width="1.4" stroke-linejoin="round"/>
                                <path d="M84.5 93.5 L95.5 93.5" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>
                                <ellipse cx="90" cy="99" rx="3.8" ry="1.6" fill="#f598ac"/>
                            </g>

                            <!-- Spiky Naruto-Style Front Bangs & Cheek Locks -->
                            <path d="M54 64 L48 52 L58 44 C64 26 116 26 122 44 L132 52 L126 64 L118 51 L113 67 L105 50 L97 65 L90 48 L82 66 L74 50 L66 67 L61 52 Z" fill="url(#narutoHairBase)" stroke="#0d0a12" stroke-width="1.5" stroke-linejoin="round"/>
                            <!-- Sharp Side Cheek Locks -->
                            <path d="M55 56 L47 92 L55 124 L61 98 L61 62 Z" fill="url(#narutoHairBase)" stroke="#0d0a12" stroke-width="1.4" stroke-linejoin="round"/>
                            <path d="M125 56 L133 92 L125 124 L119 98 L119 62 Z" fill="url(#narutoHairBase)" stroke="#0d0a12" stroke-width="1.4" stroke-linejoin="round"/>

                            <!-- Shinobi Forehead Band & Metal Plate Accent -->
                            <path d="M58 47 Q90 41 122 47 L124 54 Q90 48 56 54 Z" fill="#231c29" stroke="#0d0a12" stroke-width="1.2"/>
                            <rect x="75" y="42.5" width="30" height="10" rx="2.5" fill="url(#metalPlate)" stroke="#2b1715" stroke-width="1.1"/>
                            <path d="M90 45 L91.4 47.2 L94 47.6 L91.4 48.2 L90 50.5 L88.6 48.2 L86 47.6 L88.6 47.2 Z" fill="#2b1715"/>
                            <!-- Hair Zig-Zag Anime Highlight -->
                            <path d="M64 38 L74 35 L78 38 L88 34 L94 37 L104 34 L114 38" fill="none" stroke="rgba(246,206,196,0.45)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </g>
                    </g>
                </svg>
            </button>
        `;
    }

    const widget = document.createElement("aside");
    widget.className = "ai-guide-widget";
    widget.id = "aiGuideWidget";
    widget.dataset.mouth = "closed";
    widget.setAttribute("aria-label", "Anime AI Guide");
    widget.innerHTML = createWidgetMarkup();

    if (mode === "portfolio") {
        const introScreen = document.getElementById("introScreen");
        if (introScreen && !introScreen.classList.contains("hide")) {
            widget.classList.add("is-hidden-intro");
        }
    }

    document.body.appendChild(widget);

    const textEl = document.getElementById("aiGuideText");
    const topicEl = document.getElementById("aiGuideTopic");
    const voiceToggle = document.getElementById("aiVoiceToggle");
    const minimizeBtn = document.getElementById("aiMinimizeBtn");
    const avatarToggle = document.getElementById("aiAvatarToggle");
    const nextTipBtn = document.getElementById("aiNextTipBtn");
    const tourBtn = document.getElementById("aiTourBtn");

    let voiceEnabled = false;
    let tourActive = false;
    let lipTimer = null;
    let silentSpeakTimer = null;
    let speechDelayTimer = null;
    let speechRunId = 0;
    let currentKey = mode === "spendly" ? "intro" : mode === "ethical-ml" ? "ethical-intro" : "home";
    let isMinimized = false;
    let cachedVoice = null;

    function pickBestFemaleVoice() {
        if (!("speechSynthesis" in window)) return null;
        const voices = window.speechSynthesis.getVoices();
        if (!voices || voices.length === 0) return null;

        const scoreVoice = (v) => {
            const name = (v.name || "").toLowerCase();
            const lang = (v.lang || "").toLowerCase();
            let score = 0;
            if (lang.startsWith("en-in") || lang.startsWith("en-gb") || lang.startsWith("en-us")) score += 20;
            else if (lang.startsWith("en")) score += 10;
            if (name.includes("natural") || name.includes("online")) score += 40;
            if (name.includes("google")) score += 30;
            if (/(aria|neerja|jenny|samantha|victoria|zira|female|natasha|libby|sonia|ava|emma)/i.test(name)) score += 25;
            if (/(david|mark|ravi|george|male)/i.test(name)) score -= 30;
            return score;
        };

        const sorted = [...voices].sort((a, b) => scoreVoice(b) - scoreVoice(a));
        cachedVoice = sorted[0] || null;
        return cachedVoice;
    }

    if ("speechSynthesis" in window) {
        pickBestFemaleVoice();
        if (typeof window.speechSynthesis.addEventListener === "function") {
            window.speechSynthesis.addEventListener("voiceschanged", pickBestFemaleVoice);
        } else {
            window.speechSynthesis.onvoiceschanged = pickBestFemaleVoice;
        }
    }

    function startLipSync() {
        clearInterval(lipTimer);
        widget.classList.add("is-speaking");
        const pattern = ["soft", "open", "soft", "closed", "open", "soft"];
        let step = 0;
        widget.dataset.mouth = "soft";
        lipTimer = setInterval(() => {
            step = (step + 1) % pattern.length;
            widget.dataset.mouth = pattern[step];
        }, 125);
    }

    function stopLipSync() {
        clearInterval(lipTimer);
        clearTimeout(silentSpeakTimer);
        widget.classList.remove("is-speaking");
        widget.dataset.mouth = "closed";
    }

    function cancelSpeechCleanly() {
        speechRunId += 1;
        clearTimeout(speechDelayTimer);
        clearTimeout(silentSpeakTimer);
        if ("speechSynthesis" in window) {
            try {
                window.speechSynthesis.cancel();
            } catch (e) {
                // Ignore browser speech cancel edge errors
            }
        }
        stopLipSync();
    }

    // Split text into smooth sentence chunks so Chrome/Windows TTS never cracks or cuts out
    function splitIntoSmoothPhrases(text) {
        const clean = String(text || "").replace(/\s+/g, " ").trim();
        if (!clean) return [];
        const parts = clean.match(/[^.!?]+[.!?]*/g) || [clean];
        return parts.map((p) => p.trim()).filter(Boolean);
    }

    function speakText(message, label, onFinished) {
        if (textEl) textEl.textContent = message;
        if (topicEl && label) topicEl.textContent = label;

        cancelSpeechCleanly();
        const runId = speechRunId;

        if (voiceEnabled && "speechSynthesis" in window) {
            const phrases = splitIntoSmoothPhrases(message);
            const voice = cachedVoice || pickBestFemaleVoice();

            const speakPhraseAt = (idx) => {
                if (runId !== speechRunId) return;
                if (idx >= phrases.length) {
                    stopLipSync();
                    if (typeof onFinished === "function") onFinished();
                    return;
                }

                const utterance = new SpeechSynthesisUtterance(phrases[idx]);
                if (voice) utterance.voice = voice;
                utterance.lang = (voice && voice.lang) || "en-US";
                utterance.rate = 0.96;
                utterance.pitch = 1.03;
                utterance.volume = 0.95;

                utterance.onstart = () => {
                    if (runId !== speechRunId) return;
                    startLipSync();
                };

                utterance.onboundary = () => {
                    if (runId !== speechRunId) return;
                    widget.dataset.mouth = widget.dataset.mouth === "open" ? "soft" : "open";
                };

                utterance.onend = () => {
                    if (runId !== speechRunId) return;
                    speakPhraseAt(idx + 1);
                };

                utterance.onerror = () => {
                    if (runId !== speechRunId) return;
                    stopLipSync();
                };

                window.speechSynthesis.speak(utterance);
            };

            // Short buffer settle after cancel() prevents audio crackling in Chrome/Windows
            speechDelayTimer = setTimeout(() => {
                if (runId !== speechRunId) return;
                startLipSync();
                speakPhraseAt(0);
            }, 85);
        } else {
            startLipSync();
            const duration = Math.min(5400, Math.max(2400, message.length * 40));
            silentSpeakTimer = setTimeout(() => {
                if (runId !== speechRunId) return;
                stopLipSync();
                if (typeof onFinished === "function") onFinished();
            }, duration);
        }
    }

    function scrollToSectionIfPortfolio(entry) {
        if (mode === "portfolio" && entry && entry.sectionId) {
            const target = document.getElementById(entry.sectionId);
            if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        }
    }

    function showTopic(key, customText, shouldScroll, onFinished) {
        const entry = TOPIC_MAP[key] || Object.values(TOPIC_MAP)[0];
        currentKey = key;
        if (isMinimized) {
            isMinimized = false;
            widget.classList.remove("is-minimized");
            if (minimizeBtn) minimizeBtn.textContent = "−";
        }
        if (shouldScroll) {
            scrollToSectionIfPortfolio(entry);
        }
        speakText(customText || entry.text, entry.label, onFinished);
    }

    function stopTour() {
        tourActive = false;
        if (tourBtn) {
            tourBtn.classList.remove("is-active");
            tourBtn.textContent = "▶ Full Tour";
        }
    }

    function startFullTour() {
        if (tourActive) {
            stopTour();
            cancelSpeechCleanly();
            return;
        }

        // Enable voice if available so "explain krte hue flow me baat kre" works right away
        if (!voiceEnabled && "speechSynthesis" in window) {
            voiceEnabled = true;
            if (voiceToggle) {
                voiceToggle.classList.add("is-active");
                voiceToggle.textContent = "🔊 Voice";
            }
        }

        tourActive = true;
        if (tourBtn) {
            tourBtn.classList.add("is-active");
            tourBtn.textContent = "⏹ Stop Tour";
        }

        const keys = Object.keys(TOPIC_MAP);
        let idx = Math.max(0, keys.indexOf(currentKey));

        const stepTour = () => {
            if (!tourActive) return;
            if (idx >= keys.length) {
                stopTour();
                return;
            }
            const key = keys[idx];
            idx += 1;
            showTopic(key, null, true, () => {
                if (!tourActive) return;
                setTimeout(stepTour, 450);
            });
        };

        stepTour();
    }

    if (voiceToggle) {
        voiceToggle.addEventListener("click", () => {
            voiceEnabled = !voiceEnabled;
            voiceToggle.classList.toggle("is-active", voiceEnabled);
            voiceToggle.textContent = voiceEnabled ? "🔊 Voice" : "🔇 Voice";

            if (!voiceEnabled) {
                stopTour();
                cancelSpeechCleanly();
            } else if (textEl) {
                speakText(textEl.textContent, topicEl ? topicEl.textContent : "");
            }
        });
    }

    if (tourBtn) {
        tourBtn.addEventListener("click", startFullTour);
    }

    function toggleMinimize() {
        isMinimized = !isMinimized;
        widget.classList.toggle("is-minimized", isMinimized);
        if (minimizeBtn) {
            minimizeBtn.textContent = isMinimized ? "+" : "−";
        }
        if (isMinimized) {
            stopTour();
            cancelSpeechCleanly();
        }
    }

    if (minimizeBtn) minimizeBtn.addEventListener("click", toggleMinimize);

    if (avatarToggle) {
        avatarToggle.addEventListener("click", () => {
            if (isMinimized) {
                toggleMinimize();
                showTopic(currentKey);
            } else {
                const entry = TOPIC_MAP[currentKey];
                speakText(textEl.textContent || (entry ? entry.text : ""), topicEl ? topicEl.textContent : "");
            }
        });
    }

    if (nextTipBtn) {
        nextTipBtn.addEventListener("click", () => {
            stopTour();
            const keys = Object.keys(TOPIC_MAP);
            const idx = keys.indexOf(currentKey);
            const nextKey = keys[(idx + 1) % keys.length];
            showTopic(nextKey, null, true);
        });
    }

    // Listen to Portfolio / Spendly / Ethical ML events
    window.addEventListener("ai-presenter-ready", () => {
        widget.classList.remove("is-hidden-intro");
        showTopic("home");
    });

    window.addEventListener("ai-presenter-explain", (event) => {
        const topic = event.detail && event.detail.topic;
        if (topic) {
            stopTour();
            showTopic(topic);
        }
    });

    window.addEventListener("ai-presenter-stage", (event) => {
        const stage = event.detail && event.detail.stage;
        const customText = event.detail && event.detail.text;
        stopTour();
        if (stage === "expense-added" || stage === "income-added" || stage === "ethical-predicted") {
            const badge =
                stage === "income-added"
                    ? "Income Added"
                    : stage === "ethical-predicted"
                        ? "Prediction Result"
                        : "Expense Added";
            speakText(customText, badge);
        } else if (stage) {
            showTopic(stage, customText || undefined);
        }
    });

    // Portfolio scroll awareness + initial greeting
    if (mode === "portfolio") {
        setTimeout(() => {
            if (widget.classList.contains("is-hidden-intro")) {
                widget.classList.remove("is-hidden-intro");
                showTopic("home");
            }
        }, 2800);

        const sections = document.querySelectorAll("main section[id]");
        if (sections.length > 0 && "IntersectionObserver" in window) {
            let lastObserved = "home";
            const sectionObserver = new IntersectionObserver((entries) => {
                if (tourActive) return;
                entries.forEach((entry) => {
                    if (entry.isIntersecting && entry.target.id !== lastObserved) {
                        lastObserved = entry.target.id;
                        if (!widget.classList.contains("is-hidden-intro") && !isMinimized && PORTFOLIO_TOPICS[lastObserved]) {
                            const item = PORTFOLIO_TOPICS[lastObserved];
                            currentKey = lastObserved;
                            if (textEl) textEl.textContent = item.text;
                            if (topicEl) topicEl.textContent = item.label;
                            if (voiceEnabled) {
                                speakText(item.text, item.label);
                            } else {
                                startLipSync();
                                clearTimeout(silentSpeakTimer);
                                silentSpeakTimer = setTimeout(stopLipSync, 2600);
                            }
                        }
                    }
                });
            }, { threshold: 0.45 });

            sections.forEach((sec) => sectionObserver.observe(sec));
        }
    } else if (mode === "ethical-ml") {
        const params = new URLSearchParams(window.location.search);
        const view = params.get("view");
        const startStage = view === "predictor" ? "ethical-predictor" : "ethical-intro";
        setTimeout(() => showTopic(startStage), 450);
    } else {
        const params = new URLSearchParams(window.location.search);
        const view = params.get("view");
        const startStage = view === "dashboard" ? "dashboard" : view === "overview" ? "overview" : "intro";
        setTimeout(() => showTopic(startStage), 450);
    }

})();
