
const User = require("../models/user");
const  bcrypt =require("bcrypt");
const jwt =require("jsonwebtoken")

const registerUser = async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        if (!name || !email || !password || !age) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const existuser = await User.findOne({ email });

        if (existuser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }
        const hashedpassword =await bcrypt.hash(password,10)
        const data = new User({
            name,
            email,
            password:hashedpassword,
            age
        });

        await data.save();

        return res.status(201).json({
            success: true,
            message: "Data stored successfully",
            data: data
        });

    } catch (error) {
        if(error.message ==="validationError"){
        return res.status(400).json({
            success:false,
            message:error.message
        })
        }
        if(error.code===11000){
            return res.status(409).json({
                success:false,
                message:"email already exists"
            })
        }
        return res.status(500).json({
            success: false,
            message: "Registration failed",
            data: error.message
        });
    }
};


const loginuser = async (req, res) => {
    try {
        console.log("LOGIN BODY:", req.body);
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "No user found"
            });
        }
        const validpassword =await bcrypt.compare(password, user.password)
        {/*if (user.password !== password)*/}
        if(!validpassword) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            });
        }
        const token =jwt.sign({
            id:user._id,
            role:"user"
        },
        process.env.JWT_SECRET,{
            expiresIn : process.env.JWT_EXPIRES
        }

        )
        return res.status(200).json({
            success: true,
            message: "Login successful",
            tokenvar :token,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                age: user.age
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Login failed",
            data: error.message
        });
    }
};
  const getUsers=async(req,res) =>{
    try{
        const users=await User.find() .select("-password")
        res.status (200).json({
            success:true,
            message:"data fetched",
            data:users
        })

        }
        catch(error) {
            res.status(500).json({
                success:false,
                message :error.message
            })
    }
  }


module.exports = { registerUser, loginuser ,getUsers};
