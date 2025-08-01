const mongoose = require('mongoose');
const taskSchema = new mongoose.Schema({
    title : {type:String,required:true},
    description:string,
    completed:{type:Boolean,default:false},
});
module.exports = mongoose.model('task',taskSchema);