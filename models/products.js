const mongoose = require("mongoose");
const productSchema = new mongoose.Schema({
    
mobile_device:{type:String,required:true},
mobile_mod:{type:String,required:true},
mobile_release:{type:Number,required:true}

})

module.exports = mongoose.model("Products",productSchema);