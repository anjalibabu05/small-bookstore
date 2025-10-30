const mongoose=require('mongoose')

// define Schema
const bookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    author:{
        type:String,
        requied:true
    },
    price:{
        type:String,
        requied:true
    },
    noOfPages:{
        type:String,
        requied:true
    },
    imageUrl:{
        type:String
    },
});

// create model
const Book=mongoose.model("Book",bookSchema);

module.exports=Book;