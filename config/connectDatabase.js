const mongoose = require("mongoose");

const connectDatabase = () => {
  mongoose.connect(process.env.DB_URL)
    .then(() => {
      console.log("MongoDB Connected ✅");
    })
    .catch((err) => {
      console.log(err);
    });
};

module.exports = connectDatabase;