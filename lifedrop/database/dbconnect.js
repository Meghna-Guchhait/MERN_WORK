const mongoose= require('mongoose');

const main= async ()=>{
    // await mongoose.connect('mongodb://127.0.0.1:27017/mern');
    await mongoose.connect('mongodb+srv://guchhaitmeghna_db_user:meghna1234@cluster0.jqbhzh7.mongodb.net/meghnadb');
}


main().then(
    ()=>{ console.log("mongodb atlas connected success...!") }
).catch(
    (err)=>{ console.log(err); }
)

module.exports=mongoose;
