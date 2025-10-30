const Book=require('../model/bookModel')

// get all books
exports. getAllBook=async(req,res)=>{
    try{
                const books=await Book.find()
                res.json(books)
    }catch(err){
        
            res.staus(200).json({message:err.message})
     

    }
}

// add books

exports.AddBooksController=async(req,res)=>{
try{
    const{title,author,price}=req.body;

    if(!title || !author || !price){
      return  res.status(401).json({message:"All Fields are Required"})
    }

    const newBook=new Book({title,author,price});
    const savedBook=await newBook.save();
     res.status(200).json({message:"Book Added sucessfully",book:savedBook})

}catch(err){
res.status(500).json({message:err.message})
}
}

// update Book
exports.UpdateBookController=async(req,res)=>{
try{
    const { id}=req.params;
    const{title,author,price}=req.body;
   
    
    // check if book present in db or not
    const book=await Book.findById(id)
    if(!book){
        return res.status(404).json({message:'Book not found'})
    }
        // update fields
    book.title=title || book.title;
    book.author=author || book.author;
    book.price=price || book.price;


    const updatedBook=await book.save();
    res.status(200).json({message:"book updated sucessfully",book:updatedBook})
    }
    catch(err){
        res.status(500).json({message:err.message})
    }

}

