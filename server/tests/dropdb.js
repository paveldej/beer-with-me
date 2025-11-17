import { connect, connection } from 'mongoose';

// Variables
var mongoURI = process.env.MONGODB_URI;
const _mongoURI = mongoURI;
export { _mongoURI as mongoURI };

// Drop database
connect(mongoURI).catch(function (err) {
    if (err) {
        console.error(`Failed to connect to MongoDB with URI: ${mongoURI}`);
        console.error(err.stack);
        process.exit(1);
    }
});
connection.dropDatabase().then(function () {
    console.log(`Dropped database: ${mongoURI}`);
    process.exit(0);
});
