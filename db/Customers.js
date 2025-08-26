const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
},
{
    collection: "users"  // force mongoose to use "users" collection
  }
);

module.exports = mongoose.model("customer", customerSchema);
