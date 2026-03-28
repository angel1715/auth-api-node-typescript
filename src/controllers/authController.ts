import { Request, Response } from "express";
import * as authService from "../services/authService";

//endpoint de registro de usuario
export const registerUser = async (req: Request, res: Response)=>{

    try{

        const result = await authService.register(req.body);
        
        console.log("Datos recibidos", req.body);
        res.json(result);

    }catch(error: any){
        res.status(500).json({
            message: error.message
        });

    }

}

//endpoint de login
export const loginUser = async (req: Request, res: Response) => {

   try {

      const result = await authService.login(req.body);

      res.json(result);

   } catch (error: any) {

      res.status(400).json({
         message: error.message
      });

   }

};