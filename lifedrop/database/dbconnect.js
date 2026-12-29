const mongoose = require('mongoose');
require('dotenv').config();

const main = async () => {
    await mongoose.connect(process.env.MONGO_URI);
}

main().then(
    () => console.log("Mongodb atlas connected success...!")
).catch(
    (err) => console.log(err)
)

module.exports = mongoose;