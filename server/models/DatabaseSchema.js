import mongoose, { now } from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            first_name: { type: String, required: true },
            last_name: { type: String, required: true },
        },
        email: { type: String, required: true, unique: true },
        phone_number: { type: String, required: true, unique: true },
        password: { type: String, required: true, unique: false }, //to be hashed / encrypted, now its just plaintext
        is_admin: { type: Boolean, required: true }
    }
);

const reviewSchema = new mongoose.Schema(
    {
        //bar_id is a 'foreign key', rsudo chown -R $(whoami):$(whoami) .eferencing the Bar schemas objectID
        bar_id: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Bar' },
        creator_id: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },

        //we only accept integer values between 1-5 
        rating: {
            type: Number,
            min: 1,
            max: 5,
            validate: { validator: Number.isInteger },
            required: false
        },
        description: { type: String, required: false },
    }
)

// add a uniquness constraint
reviewSchema.index({ bar_id: 1, creator_id: 1 }, { unique: true });

//schema for bars and restaurants
const barSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, unique: true },
            location: {
                type: {
                    type: String,
                    enum: ['Point'],
                    required: true
                },
                coordinates: {
                    type: [Number],
                    required: true
                }
            },
        address: {
            street: { type: String, required: true },
            city: { type: String, required: true },
            house_number: { type: String, required: true },
            zip_code: { type: String, required: true },
        },
        image_url: { type: String, required: false, unique: false }
    }
)

//make the compbination of all address fields unique
barSchema.index(
    {
        'address.city': 1,
        'address.street': 1,
        'address.house_number': 1,
        'address.zip_code': 1
    },
    {
        unique: true
    }
)
barSchema.index({ location: '2dsphere' });

//this is the schema for a beer with me post
const beerWithMeSchema = new mongoose.Schema(
    {
        bar_id: { type: String, required: true, ref: 'Bar' },
        creator_id: { type: String, required: true, ref: "User" },
        description: { type: String, required: true },
        //this is an array of subscriber User Object Id's
        subscribers: { type: [mongoose.Schema.Types.ObjectId], required: true, ref: 'User' }
    }
)
beerWithMeSchema.index({ bar_id: 1, creator_id: 1 }, { unique: true });

const chatroomSchema = new mongoose.Schema(
    {
        post_id: { type: mongoose.Schema.Types.ObjectId, required: true, unique: true, ref: 'Post' },

        //note: use $addToSet: {message_id: ObjectId("xyz")} 
        //to prevent duplicate values when adding a message to the chatroom
        messages: {
            type: [mongoose.Schema.Types.ObjectId],
            required: true,
            ref: 'Message',
        }
    }
)

const messageSchema = new mongoose.Schema(
    {
        timestamp: { type: Date, default: Date.now },
        sender_id: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
        text: { type: String, required: true, max: 1000 },

    }

)


//test for creating schemas and ensuring rules
async function testCreateCollections() {
    //waits for mongodb to respond, creates the BeerWithMe database
    await mongoose.connect("mongodb://127.0.0.1:27017/BeerWithMeDB")

    const userInstance = mongoose.model('User', userSchema);
    const postInstance = mongoose.model('Post', beerWithMeSchema);
    const reviewInstance = mongoose.model('Review', reviewSchema);
    const barInstance = mongoose.model('Bar', barSchema);

    const chatroomInstance = mongoose.model('Chatroom', chatroomSchema);
    const messageInstance = mongoose.model('Message', messageSchema);

    //filling it up with dummy data
    const testUser = await userInstance.create({
        name: { first_name: "Máté", last_name: "Stier" },
        phone_number: "+46XXXXXXXXX",
        email: "matt1234@gmail.com",
        password: "1234",
        is_admin: true
    })

    //filling it up with dummy data
    const testSubscriber = await userInstance.create({
        name: { first_name: "John", last_name: "Doe" },
        phone_number: "+36XXXXXXXXX",
        email: "johndoe@beerwithme.com",
        password: "2025",
        is_admin: false
    })

    const testBar = await barInstance.create(
        {
            longitude: 11.2,
            latitude: 56.7,
            name: "Best Bar",
            address: {
                street: "Andra Langgatan",
                city: "Gothenburg",
                house_number: "12",
                zip_code: "2030"
            }
        }
    )

    const testPost = await postInstance.create(
        {
            //referencing the dummy user and bar from above
            bar_id: testBar._id,
            creator_id: testUser._id,
            description: "Lorem ipsum",
            subscribers: [testSubscriber._id]
        }
    )
    const testMessage = await messageInstance.create(
        {
            timestamp: Date.now(),
            sender_id: testUser._id,
            text: "Hello World!"
        }
    )
    const testChatroom = await chatroomInstance.create(
        {
            post_id: testPost._id,
            messages: [testMessage._id, testMessage._id]
        }
    )

    const testReview = await reviewInstance.create(
        {
            bar_id: testBar._id,
            creator_id: testSubscriber._id,
            //rating is from 1-5, inclusive, but we still allow  
            rating: 4,
            description: "Lorem ipsum"
        }
    )


    console.log("Results successfully saved");

    console.log(testUser)
    console.log(testReview)
    console.log(testPost)
    console.log(testBar)
    console.log(testChatroom)
    console.log(testMessage)

}

//run test
//testCreateCollections()

export { beerWithMeSchema, reviewSchema, userSchema, barSchema, chatroomSchema, messageSchema }; 
