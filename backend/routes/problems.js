const express = require('express');
const {
  getProblems,
  getProblem,
  createProblem,
  activateProblem,
  updateMilestone
} = require('../controllers/problemController');
const { validateProblem } = require('../middleware/validator');

const router = express.Router();

router.route('/')
  .get(getProblems)
  .post(validateProblem, createProblem);

router.route('/:id')
  .get(getProblem);

router.post('/:id/activate', activateProblem);

router.put('/:id/milestones/:mid', updateMilestone);

module.exports = router;
