const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: String,
    price:Number,
    category:String,
    
    company:String
},
{
    collection: "products"  // force mongoose to use "users" collection
  }
);

module.exports = mongoose.model("products", productSchema);
