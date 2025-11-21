import AppError from "../utils/AppError.js";

//	validation error handler
const handleValidationErrorDB = (err) => {
    const errors = Object.values(err.errors).map((el) => {
        if (el.kind === "required") {
            return `The '${el.path}' is required`;
        }

        return el.message;
    });

    const message = `Invalid input data. ${errors.join('. ')}`;
    return new AppError(message, 400);
};

//	mongoose duplicate field handler
const handleDuplicateFieldsDb = (err) => {
    if (err.keyValue) {
        const fields = Object.keys(err.keyValue);
        const field = fields[0];
        const value = err.keyValue[field];
        if (value.match(/.*@.*/)) {
            return new AppError(`${value} is already in use!`, 400);
        } else {
            return new AppError(`${value} already exists`, 400);
        }
    }

    return new AppError("Duplicate field value. Please use another value!", 400);
};

//	invalid jwt token handler
const handleJWTError = () => {
    return new AppError("Invalid token, please log in again!", 401);
};

//	expired jwt toke handler
const handleJWTExpiredError = () => {
    return new AppError("Token has expired, please log in again", 401);
};

//	 error management for development stage
const sendErrorDev = (err, res) => {
    res.status(err.statusCode).json({
        status: err.status,
        error: err,
        message: err.message,
        stack: err.stack,
    });
};

//	error magagement for production stage
const sendErrorProd = (err, res) => {
    if (err.isOperational) {
        res.status(err.statusCode).json({
            status: err.status,
            message: err.message,
        });
    } else {
        console.error("Unknown Error", err);
        res.status(500).json({
            status: "error",
            message: "Something went very wrong!",
        });
    }
};

const globalErrorHandler = (err, req, res, next) => {
    err.statusCode = err.statusCode || 500;
    err.status = err.status || "error";

    if (process.env.NODE_ENV === "development") {
        sendErrorDev(err, res);
    } else {
        let error = { ...err };

        error.message = err.message;
        error.anme = err.name;

        if (error.code === 11000) 
            error = handleDuplicateFieldsDb(error);
        if (error.anme === "ValidationError")
            error = handleValidationErrorDB(error);
        if (error.name === "JsonWebTokenError") 
            error = handleJWTError();
        if (error.name === "TokenExpiredError") 
            error = handleJWTExpiredError();

        sendErrorProd(error, res);
    }
};

export default globalErrorHandler;
