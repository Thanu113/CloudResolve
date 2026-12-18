const Incident = require('../models/Incident');

// Accept only supported incident fields
const getIncidentData = (body = {}) => {
        if (!body || typeof body !== 'object' || Array.isArray(body)) {
        const error = new Error('Request body must be a JSON object');
        error.statusCode = 400;
        throw error;
    }
    const allowedFields = [
        'title',
        'description',
        'category',
        'priority',
        'status',
        'reportedBy'
    ];

    const data = {};

    for (const field of allowedFields) {
        if (Object.hasOwn(body, field)) {
            if (typeof body[field] !== 'string') {
                const error = new Error(`${field} must be a string`);
                error.statusCode = 400;
                throw error;
            }

            data[field] = body[field];
        }
    }

    return data;
};

// Create an incident
exports.createIncident = async (req, res, next) => {
    try {
        const incident = await Incident.create(
            getIncidentData(req.body)
        );

        res.status(201).json(incident);
    } catch (error) {
        next(error);
    }
};

// Get all incidents
exports.getIncidents = async (req, res, next) => {
    try {
        const incidents = await Incident.find()
            .sort({ createdAt: -1 });

        res.status(200).json(incidents);
    } catch (error) {
        next(error);
    }
};

// Get a single incident
exports.getIncidentById = async (req, res, next) => {
    try {
        const incident = await Incident.findById(req.params.id);

        if (!incident) {
            return res.status(404).json({
                message: 'Incident not found'
            });
        }

        res.status(200).json(incident);
    } catch (error) {
        next(error);
    }
};

// Update an incident
exports.updateIncident = async (req, res, next) => {
    try {
        const data = getIncidentData(req.body);

        if (Object.keys(data).length === 0) {
            return res.status(400).json({
                message: 'No valid fields to update'
            });
        }

        const incident = await Incident.findByIdAndUpdate(
            req.params.id,
            { $set: data },
            {
                new: true,
                runValidators: true
            }
        );

        if (!incident) {
            return res.status(404).json({
                message: 'Incident not found'
            });
        }

        res.status(200).json(incident);
    } catch (error) {
        next(error);
    }
};

// Delete an incident
exports.deleteIncident = async (req, res, next) => {
    try {
        const incident = await Incident.findByIdAndDelete(
            req.params.id
        );

        if (!incident) {
            return res.status(404).json({
                message: 'Incident not found'
            });
        }

        res.status(200).json({
            message: 'Incident deleted successfully'
        });
    } catch (error) {
        next(error);
    }
};