var mongoose = require("mongoose");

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

async function main(){
    //waits for mongodb to respond, creates the BeerWithMe database
    await mongoose.connect("mongodb://127.0.0.1:27017/BeerWithMeDB")
    console.log("Test")
    const userInstance = mongoose.model('User', userSchema);
    //filling it up with dummy data
    const testUser = await userInstance.create({
        name: {first_name: "Máté", last_name: "Stier"},
        phone_number: "+46XXXXXXXXX",
        email: "matt1234@gmail.com",
        password: "1234"
    })
    console.log("Results successfully saved");
    console.log(testUser)

}

//for testing
main()
