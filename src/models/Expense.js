const mongoose=require('mongoose');
const {CATEGORIES}=require('../utils/constants');
const ExpenseSchema=new mongoose.Schema({
  date:{type:String,required:true,match:/^\d{4}-\d{2}-\d{2}$/},
  description:{type:String,required:true,trim:true,minlength:1,maxlength:120},
  category:{type:String,required:true,enum:CATEGORIES},
  amount:{type:Number,required:true,min:1,max:9999999900,validate:Number.isSafeInteger}
},{timestamps:true,versionKey:false});
ExpenseSchema.index({date:-1,_id:-1});
module.exports=mongoose.model('Expense',ExpenseSchema);
