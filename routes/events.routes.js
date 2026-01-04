const express = require('express');
const router = express.Router();
const multer = require('multer');
const controller = require('../controllers/events.controller');

const upload = multer({ dest: 'uploads/' });

router.get('/events', controller.getEvents);
router.post('/events', upload.single('image'), controller.createEvent);
router.put('/events/:id', upload.single('image'), controller.updateEvent);
router.delete('/events/:id', controller.deleteEvent);

module.exports = router;
