import logger from "../config/logger.js";


const errorHandler = (err, req, res, next) => {

    logger.error({
        err,
        method: req.method,
        url: req.originalUrl
    }, 'Request failed');

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
};

export default errorHandler;