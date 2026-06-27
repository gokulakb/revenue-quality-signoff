async function fetchJson(url) {

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    return response.json();

}

let qualityChart = null;

function renderMetrics(metrics) {

    const before = metrics.before;
    const after = metrics.after;

    document.getElementById("before-precision").textContent = before.precision + "%";
    document.getElementById("before-recall").textContent = before.recall + "%";
    document.getElementById("before-accuracy").textContent = before.accuracy + "%";
    document.getElementById("before-fpr").textContent = before.false_positive_rate + "%";

    document.getElementById("after-precision").textContent = after.precision + "%";
    document.getElementById("after-recall").textContent = after.recall + "%";
    document.getElementById("after-accuracy").textContent = after.accuracy + "%";
    document.getElementById("after-fpr").textContent = after.false_positive_rate + "%";

    if (qualityChart) {
        qualityChart.destroy();
    }

    qualityChart = new Chart(
        document.getElementById("qualityChart"),
        {

            type: "bar",

            data: {

                labels: [

                    "Precision",

                    "Recall",

                    "Accuracy",

                    "False Positive Rate"

                ],

                datasets: [

                    {

                        label: "Before Monetization",

                        data: [

                            before.precision,

                            before.recall,

                            before.accuracy,

                            before.false_positive_rate

                        ]

                    },

                    {

                        label: "After Monetization",

                        data: [

                            after.precision,

                            after.recall,

                            after.accuracy,

                            after.false_positive_rate

                        ]

                    }

                ]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false,

                plugins: {

                    legend: {

                        position: "top"

                    }

                }

            }

        }

    );

}

function renderSignoff(signoff) {

    const badge = document.getElementById("signoffBadge");

    badge.className = "card badge-card";

    badge.classList.add(
        signoff.status === "PASSED"
            ? "pass"
            : "fail"
    );

    badge.innerHTML = `

        <p class="card-label">Quality Badge</p>

        <h2>${signoff.status}</h2>

        <p>${signoff.summary}</p>

        <hr>

        <p><strong>Overall Score:</strong> ${signoff.overallScore}/100</p>

        <p><strong>Quality:</strong> ${signoff.quality}</p>

        <p><strong>Precision Drop:</strong> ${signoff.comparison.precisionDrop}%</p>

        <p><strong>Recall Drop:</strong> ${signoff.comparison.recallDrop}%</p>

        <p><strong>Accuracy Drop:</strong> ${signoff.comparison.accuracyDrop}%</p>

        <p><strong>False Positive Increase:</strong> ${signoff.comparison.falsePositiveIncrease}%</p>

        <p><strong>Checked At:</strong> ${signoff.checkedAt}</p>

    `;

}

function renderExplanation(explanation) {

    document.getElementById("explanationContent").innerHTML = `

        <p><strong>Student:</strong> ${explanation.student}</p>

        <p><strong>Matched Job:</strong> ${explanation.job}</p>

        <p><strong>Match Score:</strong> ${explanation.score}%</p>

        <p><strong>Matched Skills:</strong> ${explanation.matchedSkills.join(", ")}</p>

        <p><strong>Reason:</strong> ${explanation.reason}</p>

    `;

}

async function initDashboard() {

    try {

        const metrics = await fetchJson("/api/metrics");

        renderMetrics(metrics);

        const signoff = await fetchJson("/api/signoff");

        renderSignoff(signoff);

        const explanation = await fetchJson("/api/explanation");

        renderExplanation(explanation);

    }

    catch (err) {

        console.error(err);

        document.getElementById("signoffBadge").innerHTML = `

            <h2>Unable to load dashboard</h2>

            <p>${err.message}</p>

        `;

    }

}

initDashboard();