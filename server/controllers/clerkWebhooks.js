import { response } from "express";
import User from "../models/User.js";
import { Webhook } from "svix";

const clerkWebhooks= async(req,res)=>{
    try{
        // create a svix instance with clerk webhook secret
        const whook=new Webhook(process.env.CLERK_WEBHOOK_SECRET)
        // Getting Headers
        const headers={
            "svix-id": req.headers["svik-id"],
            "svix-timestamp": req.headers["svik-timestamp"],
             "svix-signature": req.headers["svik-signature"]


        };
        //Verifying Headers
        await whook.verify(JSON.stringify(req.body), headers)

        //Getting Data from request body
        const {data,type}=req.body
        const userData={
            _id:data.id,
            email:data.email_addresses[0].email_address,
            username:data.first_name + " " + data.last_name,
            image:data.image.url,



        }
        //Switch Cases for Different Events 
        switch (type) {
            case "user.created":{
                await User.create(userData);
                break;
            }
            case "user.updated":{
                await User.findByIdUpdate( data.id,userData);
                break;
            }
            case "user.deleated":{
                await User.findByIdUpdate( data.id);
                break;
            }
                
                
                
        
            default:
                break;
        }
        res.json({success:true, message:"Webhook Recieved"})


    }catch(error){
        console.log(error.message);
        res.json({success:false,message:error.message});


    }
    
}
export default clerkWebhooks