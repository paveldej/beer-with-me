import "dotenv/config";
import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import path from 'path';
import cors from 'cors';
import history from 'connect-history-api-fallback';
import cookieParser from "cookie-parser";
import { fileURLToPath } from 'url';
import methodOverride from 'method-override';

import UserRouter from "./controllers/UserController.js";
import BarController from './controllers/BarController.js';
import  beerWithMe  from './controllers/BeerWithMePostController.js';
import  ReviewController  from './controllers/ReviewController.js';
import AuthRouter from "./controllers/AuthController.js";
import { createServer } from 'http';
import { initChat } from './chat.js';
import globalErrorHandler from "./middleware/ErrorHandler.js"
import AppError from "./utils/AppError.js";

// Variables
var mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/BeerWithMeDB';
var port = process.env.PORT || 3000;
var vers = "v2";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


// Connect to MongoDB
mongoose.connect(mongoURI).catch(function(err) {
    console.error(`Failed to connect to MongoDB with URI: ${mongoURI}`);
    console.error(err.stack);
    process.exit(1);
}).then(function() {
    console.log(`Connected to MongoDB with URI: ${mongoURI}`); // mistake when forward porting
});

// Create Express app
var app = express();
const httpServer = createServer(app)
initChat(httpServer);

// HTTP method ocerriding via method override middleware
app.use(methodOverride('_method'));

// Parse requests of content-type 'application/json'
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());
// HTTP request logger
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
} else if (process.env.NODE_ENV === 'production') {
    app.use(morgan('combined'));
}
// Enable cross-origin resource sharing for frontend must be registered before api
// app.options('*', cors());
const corsOptions = {
    origin:
        process.env.NODE_ENV === 'production'
            ? 'http://localhost:4173'
            : 'http://localhost:5173',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));

// Import routes
app.get('/api', function(req, res) {
    res.json({'message': 'Welcome to your DIT342 backend ExpressJS project!'});
});


app.use('/api/'+vers+'/users', UserRouter);
app.use('/api/'+vers+'/bars', BarController);
app.use('/api/'+vers+'/beerwithme',beerWithMe);
app.use('/api/'+vers+'/reviews', ReviewController);
app.use('/api/'+vers+'/auth', AuthRouter); 

app.all('*', (req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});
//custom error handler
app.use(globalErrorHandler);

// Catch all non-error handler for api (i.e., 404 Not Found)
// app.use('/api/*', function (req, res) {
//     res.status(404).json({ 'message': 'Not Found' });
// });
//
// app.use('/api/'+vers+'/*', function (req, res) {
//     res.status(404).json({ 'message': 'Not Found' });
// });


// Configuration for serving frontend in production mode
// Support Vuejs HTML 5 history mode
app.use(history());
// Serve static assets
var root = path.normalize(__dirname + '/..');
var client = path.join(root, 'client', 'dist');
app.use(express.static(client));

// Error handler (i.e., when exception is thrown) must be registered last
var env = app.get('env');
// eslint-disable-next-line no-unused-vars
app.use(function(err, req, res, next) {
    console.error(err.stack);
    var err_res = {
        'message': err.message,
        'error': {}
    };
    if (env === 'development') {
        // Return sensitive stack trace only in dev mode
        err_res['error'] = err.stack;
    }
    res.status(err.status || 500);
    res.json(err_res);
});

httpServer.listen(port, function(err) {
    if (err) throw err;
    console.log(`Express server listening on port ${port}, in ${env} mode`);
    console.log(`Backend: http://localhost:${port}/api/`+vers);
});

export default app;
