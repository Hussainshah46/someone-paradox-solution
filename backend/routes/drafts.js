const express = require('express');
const { 
  getDraft, 
  saveDraft, 
  deleteDraft 
} = require('../controllers/draftController');

const router = express.Router();

router.route('/')
  .post(saveDraft);

router.route('/:userId')
  .get(getDraft)
  .delete(deleteDraft);

module.exports = router;
