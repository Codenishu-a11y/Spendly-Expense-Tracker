document.addEventListener("DOMContentLoaded", function () {

    // =========================================
    // SPENDLY PRESENTATION NAVIGATION
    // =========================================

    const intro = document.getElementById("cinematic-intro");
    const overview = document.getElementById("project-overview");
    const howItWorks = document.getElementById("how-it-works");
    const dashboard = document.querySelector(".dashboard");

    const enterButton = document.getElementById("enter-spendly");
    const skipButton = document.getElementById("skip-intro");
    const continueButton = document.getElementById("continue-overview");
    const overviewToDashboardBtn = document.getElementById("overview-to-dashboard");
    const navOverviewLink = document.getElementById("nav-overview-link");

    const worksCard = document.getElementById("works-card");
    const worksNumber = document.getElementById("works-number");
    const worksIcon = document.getElementById("works-icon");
    const worksStep = document.getElementById("works-step");
    const worksTitle = document.getElementById("works-title");
    const worksText = document.getElementById("works-text");
    const worksNext = document.getElementById("works-next");
    const worksPrev = document.getElementById("works-prev");
    const progressFill = document.getElementById("progress-fill");
    const progressDots = document.querySelectorAll(".progress-dot");
    const continueFeatures = document.getElementById("continue-to-features");

    let currentStep = 0;

    const worksSteps = [
        {
            number: "01",
            icon: "💰",
            step: "STEP 01 — INCOME MANAGEMENT",
            title: "Track Your Income",
            text: "Add your income sources and keep track of the money coming in. Stay informed about your earnings in one organised place."
        },
        {
            number: "02",
            icon: "💳",
            step: "STEP 02 — EXPENSE TRACKING",
            title: "Record Your Expenses",
            text: "Add daily expenses and organise them into categories like Food, Shopping, Travel and Bills."
        },
        {
            number: "03",
            icon: "📊",
            step: "STEP 03 — FINANCIAL ANALYTICS",
            title: "Analyse Your Spending",
            text: "Visualise your spending habits through interactive charts and category-wise expense breakdowns."
        },
        {
            number: "04",
            icon: "💎",
            step: "STEP 04 — BALANCE MONITORING",
            title: "Monitor Your Balance",
            text: "View your total income, expenses and available balance together in one convenient dashboard."
        }
    ];

    function notifyAiStage(stage, extraText) {
        window.dispatchEvent(new CustomEvent("ai-presenter-stage", {
            detail: { stage, text: extraText || "" }
        }));
    }

    function renderWorksStep(index) {
        currentStep = Math.max(0, Math.min(worksSteps.length - 1, index));
        const item = worksSteps[currentStep];

        if (worksCard) {
            worksCard.classList.remove("step-changing");
            void worksCard.offsetWidth;
            worksCard.classList.add("step-changing");
        }

        if (worksNumber) worksNumber.textContent = item.number;
        if (worksIcon) worksIcon.textContent = item.icon;
        if (worksStep) worksStep.textContent = item.step;
        if (worksTitle) worksTitle.textContent = item.title;
        if (worksText) worksText.textContent = item.text;

        if (progressFill) {
            progressFill.style.width = `${((currentStep + 1) / worksSteps.length) * 100}%`;
        }

        progressDots.forEach((dot, idx) => {
            dot.classList.toggle("active", idx <= currentStep);
        });

        if (worksPrev) {
            worksPrev.disabled = currentStep === 0;
        }

        if (worksNext) {
            worksNext.textContent =
                currentStep === worksSteps.length - 1
                    ? "GO TO DASHBOARD →"
                    : "NEXT STEP →";
        }

        notifyAiStage(`works-${currentStep + 1}`, `${item.title}: ${item.text}`);
    }

    function hideIntro() {
        if (intro && !intro.classList.contains("is-hidden")) {
            intro.classList.add("is-hidden");
            setTimeout(() => {
                if (intro) intro.style.display = "none";
            }, 850);
        } else if (intro) {
            intro.style.display = "none";
        }
    }

    function openProjectOverview() {
        hideIntro();
        if (howItWorks) howItWorks.style.display = "none";
        if (dashboard) dashboard.style.display = "none";
        if (overview) overview.style.display = "flex";
        window.scrollTo({ top: 0, behavior: "smooth" });
        notifyAiStage("overview");
    }

    function openHowItWorks() {
        hideIntro();
        if (overview) overview.style.display = "none";
        if (dashboard) dashboard.style.display = "none";
        if (howItWorks) howItWorks.style.display = "flex";
        renderWorksStep(0);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function openDashboard() {
        hideIntro();
        if (overview) overview.style.display = "none";
        if (howItWorks) howItWorks.style.display = "none";
        if (dashboard) dashboard.style.display = "";
        window.scrollTo({ top: 0, behavior: "smooth" });
        notifyAiStage("dashboard");
    }

    // Check URL query parameter (?view=dashboard or ?view=overview)
    const params = new URLSearchParams(window.location.search);
    const initialView = params.get("view");

    if (initialView === "dashboard") {
        if (intro) intro.style.display = "none";
        if (overview) overview.style.display = "none";
        if (howItWorks) howItWorks.style.display = "none";
        if (dashboard) dashboard.style.display = "";
        setTimeout(() => notifyAiStage("dashboard"), 300);
    } else if (initialView === "overview") {
        if (intro) intro.style.display = "none";
        if (dashboard) dashboard.style.display = "none";
        if (howItWorks) howItWorks.style.display = "none";
        if (overview) overview.style.display = "flex";
        setTimeout(() => notifyAiStage("overview"), 300);
    } else {
        if (dashboard) dashboard.style.display = "none";
        if (overview) overview.style.display = "none";
        if (howItWorks) howItWorks.style.display = "none";
    }

    if (enterButton) enterButton.addEventListener("click", openProjectOverview);
    if (skipButton) skipButton.addEventListener("click", openDashboard);
    if (continueButton) continueButton.addEventListener("click", openHowItWorks);
    if (overviewToDashboardBtn) overviewToDashboardBtn.addEventListener("click", openDashboard);
    if (continueFeatures) continueFeatures.addEventListener("click", openDashboard);

    if (navOverviewLink) {
        navOverviewLink.addEventListener("click", (e) => {
            e.preventDefault();
            openProjectOverview();
        });
    }

    if (worksPrev) {
        worksPrev.addEventListener("click", () => {
            if (currentStep > 0) renderWorksStep(currentStep - 1);
        });
    }

    if (worksNext) {
        worksNext.addEventListener("click", () => {
            if (currentStep < worksSteps.length - 1) {
                renderWorksStep(currentStep + 1);
            } else {
                openDashboard();
            }
        });
    }

    progressDots.forEach((dot) => {
        dot.addEventListener("click", () => {
            const stepIndex = Number(dot.dataset.step);
            if (Number.isInteger(stepIndex)) {
                renderWorksStep(stepIndex);
            }
        });
    });

    // Sidebar section links
    const sidebarLinks = document.querySelectorAll('.sidebar nav a[href^="#"]');
    sidebarLinks.forEach((link) => {
        if (link.id === "nav-overview-link") return;
        link.addEventListener("click", () => {
            sidebarLinks.forEach((l) => l.classList.remove("active"));
            link.classList.add("active");
        });
    });

    // =========================================
    // DASHBOARD FUNCTIONALITY
    // =========================================

    const baseIncome = 40000;

    function loadStoredList(key) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return [];
            return parsed
                .map((item) => ({
                    name: String(item && item.name ? item.name : "").trim(),
                    amount: Number(item && item.amount),
                    category: String(item && item.category ? item.category : "Other")
                }))
                .filter((item) => item.name && Number.isFinite(item.amount) && item.amount > 0);
        } catch (err) {
            return [];
        }
    }

    let transactions = loadStoredList("transactions");
    let incomes = loadStoredList("incomes");

    const form = document.getElementById("expense-form");
    const nameInput = document.getElementById("expense-name");
    const amountInput = document.getElementById("expense-amount");
    const categoryInput = document.getElementById("expense-category");
    const expenseFeedback = document.getElementById("expense-feedback");
    const transactionList = document.getElementById("transaction-list");

    const incomeForm = document.getElementById("income-form");
    const incomeName = document.getElementById("income-name");
    const incomeAmount = document.getElementById("income-amount");
    const incomeFeedback = document.getElementById("income-feedback");

    function showFeedback(el, message, isError) {
        if (!el) return;
        el.textContent = message;
        el.classList.toggle("is-error", Boolean(isError));
        if (!isError && message) {
            setTimeout(() => {
                if (el.textContent === message) el.textContent = "";
            }, 3500);
        }
    }

    function clearFieldErrors(fields) {
        fields.forEach((field) => {
            if (field) field.classList.remove("input-error");
        });
    }

    function updateDashboard() {

        const totalExpenses = transactions.reduce(
            (total, item) => total + item.amount, 0
        );

        const totalIncome = baseIncome + incomes.reduce(
            (total, item) => total + item.amount, 0
        );

        document.getElementById("income").textContent =
            "₹" + totalIncome.toLocaleString("en-IN");

        document.getElementById("expenses").textContent =
            "₹" + totalExpenses.toLocaleString("en-IN");

        document.getElementById("balance").textContent =
            "₹" + (totalIncome - totalExpenses).toLocaleString("en-IN");

        // RECENT TRANSACTIONS
        transactionList.innerHTML = "";

        const allTransactions = [
            ...incomes.map((item, index) => ({
                ...item,
                type: "income",
                index: index
            })),
            ...transactions.map((item, index) => ({
                ...item,
                type: "expense",
                index: index
            }))
        ];

        if (allTransactions.length === 0) {
            transactionList.innerHTML =
                "<p id=\"empty-message\">No transactions added yet.</p>";
        } else {
            allTransactions.forEach(item => {
                const row = document.createElement("div");
                row.className = "transaction-item";

                const details = document.createElement("div");

                const title = document.createElement("strong");
                title.textContent = item.name;

                const category = document.createElement("p");
                category.textContent = item.category;

                details.append(title, category);

                const amount = document.createElement("strong");

                if (item.type === "income") {
                    amount.textContent =
                        "+ ₹" + item.amount.toLocaleString("en-IN");
                    amount.style.color = "#34d399";
                } else {
                    amount.textContent =
                        "- ₹" + item.amount.toLocaleString("en-IN");
                }

                const deleteButton = document.createElement("button");
                deleteButton.textContent = "Delete";
                deleteButton.type = "button";

                deleteButton.addEventListener("click", function () {
                    if (item.type === "income") {
                        incomes.splice(item.index, 1);
                    } else {
                        transactions.splice(item.index, 1);
                    }
                    saveAndUpdate();
                });

                row.append(details, amount, deleteButton);
                transactionList.appendChild(row);
            });
        }

        // EXPENSE ANALYTICS
        const breakdown = document.getElementById("category-breakdown");
        const categories = {};

        transactions.forEach(item => {
            categories[item.category] =
                (categories[item.category] || 0) + item.amount;
        });

        breakdown.innerHTML = "";

        if (transactions.length === 0) {
            breakdown.innerHTML =
                "<p>No expense data available yet.</p>";
        } else {
            Object.entries(categories).forEach(([category, amount]) => {
                const categoryRow = document.createElement("div");
                categoryRow.className = "category-row";

                const categoryName = document.createElement("span");
                categoryName.textContent = category;

                const categoryAmount = document.createElement("strong");
                categoryAmount.textContent =
                    "₹" + amount.toLocaleString("en-IN");

                categoryRow.append(categoryName, categoryAmount);
                breakdown.appendChild(categoryRow);
            });
        }

        // DOUGHNUT CHART
        try {
            const chartCanvas = document.getElementById("expense-chart");

            if (window.expenseChart && typeof window.expenseChart.destroy === "function") {
                window.expenseChart.destroy();
            }

            if (
                chartCanvas &&
                typeof Chart !== "undefined" &&
                Object.keys(categories).length > 0
            ) {
                window.expenseChart = new Chart(chartCanvas, {
                    type: "doughnut",
                    data: {
                        labels: Object.keys(categories),
                        datasets: [{
                            data: Object.values(categories),
                            backgroundColor: [
                                "#e5a496",
                                "#60a5fa",
                                "#34d399",
                                "#fbbf24",
                                "#f87171"
                            ],
                            borderWidth: 0,
                            hoverOffset: 12
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                position: "bottom",
                                labels: {
                                    color: "#ffffff",
                                    padding: 20
                                }
                            }
                        },
                        animation: {
                            animateRotate: true,
                            duration: 1200
                        }
                    }
                });
            }
        } catch (chartErr) {
            console.warn("Expense chart could not render:", chartErr);
        }
    }

    function saveAndUpdate() {
        try {
            localStorage.setItem("transactions", JSON.stringify(transactions));
            localStorage.setItem("incomes", JSON.stringify(incomes));
        } catch (err) {
            console.warn("LocalStorage save skipped:", err);
        }
        updateDashboard();
    }

    if (form) {
        [nameInput, amountInput, categoryInput].forEach((el) => {
            if (el) {
                el.addEventListener("input", () => el.classList.remove("input-error"));
                el.addEventListener("change", () => el.classList.remove("input-error"));
            }
        });

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            clearFieldErrors([nameInput, amountInput, categoryInput]);

            const name = nameInput.value.trim();
            const rawAmount = String(amountInput.value || "").replace(/,/g, "").trim();
            const amount = Number(rawAmount);
            const category = categoryInput.value;

            if (!name) {
                nameInput.classList.add("input-error");
                nameInput.focus();
                showFeedback(expenseFeedback, "Please enter an expense name.", true);
                return;
            }

            if (!rawAmount || !Number.isFinite(amount) || amount <= 0) {
                amountInput.classList.add("input-error");
                amountInput.focus();
                showFeedback(expenseFeedback, "Please enter a valid expense amount greater than 0.", true);
                return;
            }

            if (!category) {
                categoryInput.classList.add("input-error");
                categoryInput.focus();
                showFeedback(expenseFeedback, "Please select an expense category.", true);
                return;
            }

            transactions.push({ name, amount, category });
            saveAndUpdate();
            form.reset();
            showFeedback(expenseFeedback, `Added ₹${amount.toLocaleString("en-IN")} (${name}) to ${category}.`, false);
            notifyAiStage("expense-added", `Added ₹${amount.toLocaleString("en-IN")} for ${name} under ${category}. Your chart and balance updated!`);
        });
    }

    if (incomeForm) {
        [incomeName, incomeAmount].forEach((el) => {
            if (el) {
                el.addEventListener("input", () => el.classList.remove("input-error"));
            }
        });

        incomeForm.addEventListener("submit", function (event) {
            event.preventDefault();
            clearFieldErrors([incomeName, incomeAmount]);

            const name = incomeName.value.trim();
            const rawAmount = String(incomeAmount.value || "").replace(/,/g, "").trim();
            const amount = Number(rawAmount);

            if (!name) {
                incomeName.classList.add("input-error");
                incomeName.focus();
                showFeedback(incomeFeedback, "Please enter an income source.", true);
                return;
            }

            if (!rawAmount || !Number.isFinite(amount) || amount <= 0) {
                incomeAmount.classList.add("input-error");
                incomeAmount.focus();
                showFeedback(incomeFeedback, "Please enter a valid income amount greater than 0.", true);
                return;
            }

            incomes.push({ name, amount, category: "Income" });
            saveAndUpdate();
            incomeForm.reset();
            showFeedback(incomeFeedback, `Added ₹${amount.toLocaleString("en-IN")} from ${name}.`, false);
            notifyAiStage("income-added", `Great! Added ₹${amount.toLocaleString("en-IN")} from ${name} to your total income.`);
        });
    }

    updateDashboard();

});
