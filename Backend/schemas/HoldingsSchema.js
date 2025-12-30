const{Schema}=require('mongoose');
const HoldingsSchema=new Schema({
    name:String,
    avg:Number,
    price:Number,
    net:Number,
    net:String,
    day:String,
})

module.exports={HoldingsSchema};
