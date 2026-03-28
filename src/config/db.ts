import mongoose from "mongoose";

export const dbConnection = async ()=>{

    try{
      //aqui obtenemos el valor de la variable de entorno: MONGO_URI, y la recuperamos como un String
      const { connection } = await mongoose.connect(process.env.MONGO_URI as string);
        const url = `${connection.host}:${connection.port}`;
        
        console.log(`MongoDB conectado en: ${url}`);

    }catch(error: any){

        console.log("Error conectando a DB:", error.message);
        process.exit(1);

    }
}