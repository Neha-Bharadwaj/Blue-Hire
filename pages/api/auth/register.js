import ConnectDB from "@/DB/connectDB";
import User from "@/models/User";
import Joi from "joi";
import { hash } from "bcryptjs";

const schema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
});

export default async function handler(req, res) {
  // ✅ Allow only POST
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method Not Allowed" });
  }

  try {
    // ✅ Connect DB
    await ConnectDB();

    const { name, email, password } = req.body;

    // ✅ Validate input
    const { error } = schema.validate({ name, email, password });
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message.replace(/['"]+/g, ""),
      });
    }

    // ✅ Check existing user
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    // ✅ Hash password
    const hashedPassword = await hash(password, 12);

    // ✅ Create user
    await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
    });
  } catch (err) {
    console.error("Register API error:", err);
    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
    });
  }
}
