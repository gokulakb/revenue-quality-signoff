const fs = require("fs");
const path = require("path");

function readJson(fileName) {
    return JSON.parse(
        fs.readFileSync(
            path.join(__dirname, "..", "data", fileName),
            "utf8"
        )
    );
}

exports.loadMetrics = async () => {

    const before = readJson("baseline.json");
    const after = readJson("monetized.json");

    return {
        before,
        after
    };

};

exports.generateSignoff = async () => {

    const before = readJson("baseline.json");
    const after = readJson("monetized.json");

    const comparison = {

        precisionDrop:
            before.precision - after.precision,

        recallDrop:
            before.recall - after.recall,

        accuracyDrop:
            before.accuracy - after.accuracy,

        falsePositiveIncrease:
            after.false_positive_rate -
            before.false_positive_rate

    };

    const passed =

        comparison.precisionDrop <= 2 &&
        comparison.recallDrop <= 2 &&
        comparison.accuracyDrop <= 2 &&
        comparison.falsePositiveIncrease <= 1;

    return {

        status: passed ? "PASSED" : "FAILED",

        overallScore: passed ? 98 : 70,

        quality: passed ? "Excellent" : "Needs Improvement",

        summary: passed
            ? "Revenue integration did not significantly affect matching quality."
            : "Matching quality degraded after monetization.",

        comparison,

        checkedAt: new Date().toLocaleString()

    };

};