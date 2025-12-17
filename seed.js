const mongoose = require('mongoose');
const User = require('./User');
const Style = require('./Style');
const Instructor = require('./Instructor');
require('dotenv').config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Style.deleteMany({});
    await Instructor.deleteMany({});

    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'kkarthika2007@gmail.com',
      password: 'Admin@123',
      isAdmin: true
    });
    await adminUser.save();

    // Create sample styles
    const styles = [
      {
        name: 'Ballet',
        description: 'Classical dance form emphasizing grace, technique, and artistic expression through precise movements.',
        image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        difficulty: 'Beginner',
        duration: '1 hour'
      },
      {
        name: 'Hip-Hop',
        description: 'Urban dance style featuring energetic movements, street culture, and contemporary music.',
        image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        difficulty: 'Intermediate',
        duration: '1 hour'
      },
      {
        name: 'Contemporary',
        description: 'Modern dance combining elements of ballet, jazz, and lyrical dance with emotional expression.',
        image: 'https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        difficulty: 'Intermediate',
        duration: '1 hour'
      },
      {
        name: 'Jazz',
        description: 'Energetic dance style with sharp movements, leaps, and turns set to upbeat music.',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        difficulty: 'Beginner',
        duration: '1 hour'
      },
      {
        name: 'Salsa',
        description: 'Latin dance featuring passionate movements, partner work, and rhythmic footwork.',
        image: 'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        difficulty: 'Intermediate',
        duration: '1 hour'
      },
      {
        name: 'Bollywood',
        description: 'Vibrant Indian dance style combining classical and folk elements with modern choreography.',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        difficulty: 'Beginner',
        duration: '1 hour'
      }
    ];

    await Style.insertMany(styles);

    // Create sample instructors
    const instructors = [
      {
        name: 'Sarah Martinez',
        speciality: 'Ballet & Contemporary',
        experience: '12 years',
        image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        bio: 'Former principal dancer with the National Ballet Company. Sarah brings grace and precision to every class.'
      },
      {
        name: 'Marcus Johnson',
        speciality: 'Hip-Hop & Street Dance',
        experience: '8 years',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        bio: 'Award-winning choreographer and battle champion. Marcus creates an energetic learning environment.'
      },
      {
        name: 'Elena Rodriguez',
        speciality: 'Salsa & Latin Dance',
        experience: '15 years',
        image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        bio: 'International Latin dance champion with a passion for teaching cultural dance forms.'
      },
      {
        name: 'David Chen',
        speciality: 'Jazz & Musical Theatre',
        experience: '10 years',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80',
        bio: 'Broadway performer and choreographer combining technical excellence with theatrical flair.'
      }
    ];

    await Instructor.insertMany(instructors);

    console.log('Database seeded successfully!');
    console.log('Admin user created: kkarthika2007@gmail.com / Admin@123');
    console.log('Sample styles and instructors added');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();