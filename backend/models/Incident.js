const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Incident title is required'],
            trim: true,
            maxlength: 100
        },
        description: {
            type: String,
            required: [true, 'Description is required'],
            trim: true,
            maxlength: 1000
        },
        category: {
            type: String,
            required: true,
            enum: [
                'Server',
                'Network',
                'Database',
                'Security',
                'Application',
                'Other'
            ],
            default: 'Other'
        },
        priority: {
            type: String,
            required: true,
            enum: ['Low', 'Medium', 'High', 'Critical'],
            default: 'Medium'
        },
        status: {
            type: String,
            required: true,
            enum: ['Open', 'In Progress', 'Resolved'],
            default: 'Open'
        },
        reportedBy: {
            type: String,
            required: [true, 'Reporter name is required'],
            trim: true,
            maxlength: 100
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model('Incident', incidentSchema);