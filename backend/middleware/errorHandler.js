const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    if (err.name === 'ValidationError') {
        return res.status(400).json({
            message: Object.values(err.errors)
                .map(error => error.message)
                .join(', ')
        });
    }

    if (err.name === 'CastError') {
        return res.status(400).json({
            message: 'Invalid incident ID'
        });
    }

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            message: 'Invalid JSON request'
        });
    }

    if (err.statusCode === 400) {
        return res.status(400).json({
            message: err.message
        });
    }

   console.error('Error name:', err.name);
   console.error('Error message:', err.message);
   console.error('Error code:', err.code);

    res.status(500).json({
        message: 'Internal server error'
    });
};

module.exports = errorHandler;