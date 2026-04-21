const express = require('express');
const { 
  getReports, 
  getReportById, 
  createReport, 
  addActivator 
} = require('../controllers/reportController');

const router = express.Router();

router.route('/')
  .get(getReports)
  .post(createReport);

router.route('/:id')
  .get(getReportById);

router.route('/:id/activate')
  .post(addActivator);

module.exports = router;
