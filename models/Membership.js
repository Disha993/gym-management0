const mongoose = require("mongoose");

const membershipSchema =
new mongoose.Schema({

planName:String,

price:Number,

duration:Number,

status:{
type:String,
enum:["Active","Expired"]
},

expiryDate:Date

});

module.exports=
mongoose.model(
"Membership",
membershipSchema
);