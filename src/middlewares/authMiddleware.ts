import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {

   try {

      const authHeader = req.headers.authorization;

      if (!authHeader) {
         return res.status(401).json({ message: "No autorizado" });
      }

      const token = authHeader.split(" ")[1];

      //Debes validar que el token existe antes de usarlo.
      if(!token){
        return res.status(401).json({message: "Token no valido"})
        
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET as string);


      (req as any).user = decoded;

      next();

   } catch (error) {

      return res.status(401).json({ message: "Token inválido" });

   }

};