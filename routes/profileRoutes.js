const express = require('express');
const controller = require('../controllers/profileController');
const { validateId, validateProfile } = require('../middleware/validateProfile');

const router = express.Router();

router.get('/', controller.getAllProfiles);
router.get('/:id', validateId, controller.getProfileById);
router.post('/', validateProfile, controller.createProfile);
router.put('/:id', validateId, validateProfile, controller.updateProfile);
router.delete('/:id', validateId, controller.deleteProfile);

module.exports = router;
