const metricsService = require("../services/metricsService");
const explainMatch = require("../utils/explainMatch");

async function getMetrics(req, res, next) {
    try {
        const metrics = await metricsService.loadMetrics();
        res.json(metrics);
    } catch (err) {
        next(err);
    }
}

async function getSignoff(req, res, next) {
    try {
        const signoff = await metricsService.generateSignoff();
        res.json(signoff);
    } catch (err) {
        next(err);
    }
}

function getExplanation(req, res) {
    res.json(explainMatch());
}

module.exports = {
    getMetrics,
    getSignoff,
    getExplanation
};