const mongoose=require("mongoose");
const Schema=mongoose.Schema;

const listingSchema=new Schema({
    title:{
        type:String,
        require:true,
    },
    description:String,
    image:{
        type:String,
        default:"https://t4.ftcdn.net/jpg/03/70/64/43/240_F_370644357_MDF4UXLAXTyyi2OyuK66tWW9cA2f8svL.jpg",
        set:(v)=>
            v===""
                ? "https://t4.ftcdn.net/jpg/03/70/64/43/240_F_370644357_MDF4UXLAXTyyi2OyuK66tWW9cA2f8svL.jpg":v,
    },
    price:Number,
    location:String,
    country:String,
});

const Listing=mongoose.model("Listing",listingSchema);
module.exports=Listing;