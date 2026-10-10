import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import 'dotenv/config';

async function setupAdmin() {
  try {
    let uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error('MONGODB_URI not set in environment or server/.env');
    }
    let connStr = uri.trim();
    if (connStr.includes('.mongodb.net') && !connStr.includes('.mongodb.net/')) {
      connStr = `${connStr}/car-rental`;
    } else if (connStr.endsWith('.mongodb.net/')) {
      connStr = `${connStr}car-rental`;
    }
    await mongoose.connect(connStr);
    console.log('Connected to MongoDB database:', mongoose.connection.name);
    const db = mongoose.connection.db;

    const defaultPassword = 'Admin@123';
    const hashedPassword = await bcrypt.hash(defaultPassword, 10);

    // 1. Ensure admin@gorido.in exists as Owner/Admin
    const goridoAdmin = await db.collection('users').findOne({ email: 'admin@gorido.in' });
    if (!goridoAdmin) {
      await db.collection('users').insertOne({
        name: 'GoRido Administrator',
        email: 'admin@gorido.in',
        password: hashedPassword,
        phone: '9873041678',
        role: 'owner',
        isWhitelisted: true,
        loyaltyPoints: 5000,
        loyaltyTier: 'Platinum',
        createdAt: new Date(),
        updatedAt: new Date()
      });
      console.log('Created admin@gorido.in with role: owner');
    } else {
      await db.collection('users').updateOne(
        { email: 'admin@gorido.in' },
        { $set: { password: hashedPassword, role: 'owner' } }
      );
      console.log('Updated admin@gorido.in with password and role: owner');
    }

    // 2. Also update admin@meetmind.ai with the same password so it also works
    const meetmindAdmin = await db.collection('users').findOne({ email: 'admin@meetmind.ai' });
    if (meetmindAdmin) {
      await db.collection('users').updateOne(
        { email: 'admin@meetmind.ai' },
        { $set: { password: hashedPassword, role: 'admin' } }
      );
      console.log('Updated admin@meetmind.ai with password and role: admin');
    }

    // 3. Also update hussainasghar017@gmail.com with role: owner
    const hussain = await db.collection('users').findOne({ email: 'hussainasghar017@gmail.com' });
    if (hussain) {
      await db.collection('users').updateOne(
        { email: 'hussainasghar017@gmail.com' },
        { $set: { password: hashedPassword, role: 'owner' } }
      );
      console.log('Updated hussainasghar017@gmail.com with password and role: owner');
    }

    console.log('\n--- SUCCESS ---');
    console.log('Admin Account Ready:');
    console.log('Email: admin@gorido.in');
    console.log('Password:', defaultPassword);
    console.log('Alternative Email: admin@meetmind.ai');
    console.log('Alternative Password:', defaultPassword);

    await mongoose.disconnect();
  } catch (err) {
    console.error('Error in setupAdmin:', err);
  }
}

setupAdmin();
