const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => {
        console.error(err);
        process.exit(1);
    });

const seedAdmin = async () => {
    try {
        // Check if admin exists
        const user = await User.findOne({ username: 'admin' });
        if (user) {
            console.log('Admin user already exists');
            process.exit();
        }

        // Create admin
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('password123', salt); // Default password

        const newAdmin = new User({
            username: 'admin',
            password: hashedPassword,
            isAdmin: true
        });

        await newAdmin.save();
        console.log('Admin user created');
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

seedAdmin();
