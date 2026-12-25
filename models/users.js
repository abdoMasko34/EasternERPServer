// User model
const mongoose = require("mongoose");
const UserSchema = mongoose.model(
  "User",
  new mongoose.Schema({
    name: String,
    age: Number,
    email: String,
  })
);

const Users = mongoose.model("Users", UserSchema);
module.exports = Users;
