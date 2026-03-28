import User from "../models/User";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt";

// 🧠 Tipos (TypeScript real)
type RegisterInput = {
   email: string;
   password: string;
};

type LoginInput = {
   email: string;
   password: string;
};

// 🧱 REGISTER
export const register = async (data: RegisterInput) => {

   const { email, password } = data;

   // ✅ validación
   if (!email || !password) {
      throw new Error("Todos los campos son obligatorios");
   }
   
   // ✅ verificar si ya existe usuario
   const userExists = await User.findOne({ email });
   
   if (userExists) {
      throw new Error("El usuario ya está registrado");
   }
   
   // 🔐 hash password
   const salt = await bcrypt.genSalt(10);
   const hashedPassword = await bcrypt.hash(password, salt);
   
   // crear usuario
   const user = new User({
      email,
      password: hashedPassword
   });

   await user.save();

   // ❌ eliminar password de la respuesta
   const userObject = user.toObject();
   const { password: _, ...userWithoutPassword } = userObject;
   
   /*
     const { password: _, ...rest } = obj;

👉   estás diciendo:

     toma password → guárdalo en _ (lo ignoras)
     el resto → guárdalo en userWithoutPassword
   */

   return {
      success: true,
      message: "Usuario registrado correctamente",
      data: userWithoutPassword
   };
};


// 🧱 LOGIN
export const login = async (data: LoginInput) => {

   const { email, password } = data;

   // ✅ validación
   if (!email || !password) {
      throw new Error("Todos los campos son obligatorios");
   }

   // 🔍 buscar usuario
   const user = await User.findOne({ email });

   if (!user) {
      throw new Error("Credenciales inválidas");
   }

   // 🔐 comparar password
   const isMatch = await bcrypt.compare(password, user.password);

   if (!isMatch) {
      throw new Error("Credenciales inválidas");
   }

   // 🎟️ generar token
   const token = generateToken(user._id.toString());

   return {
      success: true,
      message: "Login exitoso",
      data: {
         token
      }
   };
};