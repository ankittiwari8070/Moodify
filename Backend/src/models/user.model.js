const mongoose = require('mongoose');


const userSchema = new mongoose.Schema({
    username: {
        type: String,   
        required: true [true, 'Username is required'],
        unique: true [true, 'Username must be unique']
    },
    email: {
        type: String,
        required: true [true, 'Email is required'],
        unique: true [true, 'Email must be unique']
    }, 
    password: {
        type: String,   
        required: true [true, 'Password is required']
    }
})  

// userSchema.pre('save', async function(next) {
   
//     } )  

const UserModel = mongoose.model('Users', userSchema);

module.exports = UserModel;