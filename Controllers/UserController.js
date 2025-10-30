const User = require('../model/usermodel')
// add user
exports.UserRegisterController = async (req, res) => {
    try {
        const { username, userEmail, password } = req.body;

        if (!username || !userEmail || !password) {
            return res.status(401).json({ message: "All fields are required" })

        }
        const newUser = new User({ username, userEmail, password })
        const savedUser = await newUser.save();
        res.status(200).json({ message: "NEW USER ADDED SUCESSFULLY", user: savedUser })

    } catch (err) {
        res.status(500).json({ mesage: err.message })
    }
}

// get User by id
exports.getUserController = async (req, res) => {
    try {
        const { id } = req.params;


        // check if the user present or not

        const user = await User.findById(id)
        if (!user) {
            return res.status(404).json({ message: "User not Found" })
        }
        res.json(user)

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}





exports.UserLoginEmailController=async(req,res)=>{
  try{
    const {userEmail,password}=req.body

    if(!userEmail || !password){
      return res.status(400).json({message:"All fields are not inputed"})
    }
    const user=await User.findOne({userEmail})
    if(!user){
      return res.status(401).json({message:"User not found"})
    }
    if (user.password !== password) {
    return res.status(401).json({ message: "Incorrect password" });
  }
    res.status(200).json(user)

  }catch(err){
    res.status(500).json({message:"INternal server error"})
  }
}
// get user  by usermail
exports.getUseremailController = async (req, res) => {
  try {
    const { userEmail } = req.query; // ✅ use query param instead of params

    if (!userEmail || typeof userEmail !== "string") {
      return res.status(400).json({ message: "Invalid or missing email" });
    }

    const user = await User.findOne({
      userEmail: { $regex: new RegExp(userEmail, "i") },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
