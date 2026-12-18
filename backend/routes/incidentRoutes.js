const express = require('express');
const controller = require('../controllers/incidentController');

const router = express.Router();

router.post('/', controller.createIncident);

router.get('/', controller.getIncidents);

router.get('/:id', controller.getIncidentById);

router.put('/:id', controller.updateIncident);

router.delete('/:id', controller.deleteIncident);

module.exports = router;