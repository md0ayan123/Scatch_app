const mongoose=require('mongoose')


const ownerSchema=mongoose.Schema({

fullname:String,
email:String,
password:String,
products:{
    type:Array,
    default:[]
},
picture:String,
contact:Number,
gstin:Number,
})

module.exports=mongoose.model('owner', ownerSchema)