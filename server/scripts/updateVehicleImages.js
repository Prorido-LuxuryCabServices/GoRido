import "dotenv/config";
import connectDB from "../configs/db.js";
import Car from "../models/Car.js";

async function run() {
  await connectDB();
  const resF = await Car.updateOne(
    { name: /Fortuner/i },
    { $set: { image: 'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/views/ToyotaFortuner_F3QV.png' } }
  );
  console.log('Fortuner DB update:', resF);

  const resB = await Car.updateOne(
    { name: /BYD/i },
    { $set: { image: 'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/views/BYD_EV_SUV_F3QV.png' } }
  );
  console.log('BYD DB update:', resB);

  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
