const{model}=require('mongoose');

const{HoldingsSchema}=require('../Schemas/HoldingsSchema');
const HoldingsModel=model('Holdings',HoldingsSchema);
module.exports={HoldingsModel};