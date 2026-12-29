import logger from "../config/logger.js";


const errorHandler = (err, req, res, next) => {

    logger.error({
        err,
        method: req.method,
        url: req.originalUrl
    }, 'Request failed');

    if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(413).json({
            success: false,
            message: "Avatar must be 1 MiB or less.",
        });
    }

    const statusCode = err.statusCode || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || 'Internal Server Error'
    });
};

export default errorHandler;