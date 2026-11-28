/** Optional seed for demonstration. Requires MONGODB_URI and explicit --confirm; never auto-runs. */
require('dotenv').config();
const mongoose=require('mongoose');
const Expense=require('../src/models/Expense');
const {connectDB}=require('../src/config/database');
const sample=[
 ['2026-11-21','Lunch at Cafeteria','food',12000],['2026-11-21','Jeepney Fare','transport',2500],
 ['2026-11-20','Notebook','education',8500],['2026-11-19','Mobile Data Load','bills',19900],
 ['2026-11-18','Shoes','shopping',120000],['2026-11-17','Clinic Consultation','health',50000],
 ['2026-11-16','Movie with Friends','entertainment',25000],['2026-11-14','Groceries','food',28000],
 ['2026-11-12','Coffee','food',9500],['2026-11-10','School Printing','education',4000],
 ['2026-11-08','Jeepney Fare','transport',2500],['2026-11-06','Lunch','food',15000],
 ['2026-10-30','Groceries','food',28000],['2026-10-20','Printing','education',4500],
 ['2026-10-10','Mobile Data','bills',19900],['2026-10-03','Lunch','food',65500]
];
async function main(){
 if(!process.argv.includes('--confirm'))throw Error('Seed requires: npm run seed -- --confirm');
 await connectDB();
 const count=await Expense.countDocuments();
 if(count>0){console.log('Database is not empty; seeding skipped to protect existing data.');return}
 await Expense.insertMany(sample.map(([date,description,category,amount])=>({date,description,category,amount})));
 console.log('Seeded '+sample.length+' non-sensitive demo expenses.');
}
main().catch(e=>{console.error(e.message);process.exitCode=1}).finally(()=>mongoose.disconnect());
