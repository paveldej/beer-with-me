import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            first_name: {type: String, required: true},
            last_name: {type: String, required: true},
        },
        phone_number: {type: String, required: true, unique:true},
        email: {type: String, required: true, unique:true},
        password: {type: String, required: true, unique:false}, //to be hashed / encrypted, now its just plaintext
        is_admin: Boolean
    }
) 

const reviewSchema = new mongoose.Schema(
    {
        bar_id: {type: String, required:true},
        creator_id: {type: String, required:true},

        //we only accept integer values between 1-5 
        rating: {
            type: Number, 
            min: 1, 
            max: 5, 
            validate: {validator: Number.isInteger},
            required: false},
        description: {type: String, required:true},
        
    }
)


//schema for bars and restaurants
const barSchema = new mongoose.Schema(
    {
        name: {type: String, required: true, unique: true},
        longitude: {
            type:Number, 
            min: -180,
            max: 180,
            required: true},
        latitude: {
            type:Number, 
            min: -90,
            max: 90,
            required: true},
        address:{
            street: {type: String, required: true},
            city: {type: String, required: true},
            house_number:{type: String, required: true},
            zip_code: {type: String, required: true},
        }
    }
)

//make the compbination of all address fields unique
barSchema.index(
    {
        'address.city':1,
        'address.street':1,
        'address.house_number':1,
        'address.zip_code':1
    },
    {
        unique: true
    }
)

//this is the schema for a beer with me post
const beerWithMeSchema = new mongoose.Schema(
    {
        bar_id: {type:String, required: true},
        creator_id: {type:String, required: true},
        description: {type:String, required: true},
        //this is an array of subscriber id-s
        subscribers: {type:[String], required: true}
    }
)


//test for creating schemas and ensuring rules
async function testCreateCollections(){
    //waits for mongodb to respond, creates the BeerWithMe database
    await mongoose.connect("mongodb://127.0.0.1:27017/BeerWithMeDB")

    const userInstance = mongoose.model('User', userSchema);
    const postInstance = mongoose.model('Post', beerWithMeSchema);
    const reviewInstance = mongoose.model('Review', reviewSchema);
    const barInstance = mongoose.model('Bar', barSchema);

    //filling it up with dummy data
    const testUser = await userInstance.create({
        name: {first_name: "Máté", last_name: "Stier"},
        phone_number: "+46XXXXXXXXX",
        email: "matt1234@gmail.com",
        password: "1234"
    })

    const testPost = await postInstance.create(
        {
            bar_id: "1234",
            creator_id: "1234",
            description: "Lorem ipsum",
            subscribers: ["1122", "1123", "1120"]
        }
    )

    const testReview = await reviewInstance.create(
        {
            bar_id: "1234",
            creator_id: "1012",
            //rating is from 1-5, inclusive, but we still allow  
            rating: 4,
            description: "Lorem ipsum"
        }
    )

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

    console.log("Results successfully saved");

    console.log(testUser)
    console.log(testReview)
    console.log(testPost)
    console.log(testBar)

}

//run test
//testCreateCollections()

//delete this if you want to run the test
export default { beerWithMeSchema, reviewSchema, userSchema, barSchema }
