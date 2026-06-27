const express = require("express");

const router = express.Router();

const qualityController = require("../controllers/qualityController");

router.get("/metrics", qualityController.getMetrics);

router.get("/signoff", qualityController.getSignoff);

router.get("/explanation", qualityController.getExplanation);

module.exports = router;