require('dotenv').config();
const mongoose=require('mongoose');
const Resource=require('./models/Resource');
async function run(){
 await mongoose.connect(process.env.MONGO_URI);
 const old=await Resource.findOne({name:'The COMET',city:'Columbia'});
 const newer=await Resource.findOne({name:'The COMET (Central Midlands Regional Transit Authority)',city:'Columbia'});
 if(!newer){console.log('Newer COMET not found — nothing deleted');}
 else if(!old){console.log('Old COMET already gone');}
 else{await Resource.deleteOne({_id:old._id});console.log('Deleted old duplicate: The COMET');}
 console.log(`Done. Total resources now: ${await Resource.countDocuments()}`);
 await mongoose.disconnect();
}
run().catch(async e=>{console.error(e.message);try{await mongoose.disconnect();}catch(_){}process.exit(1);});
