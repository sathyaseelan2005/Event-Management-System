import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Venue from '../models/Venue.js';

// Load environment variables
dotenv.config();

const seedVenues = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing venues
    await Venue.deleteMany({});
    console.log('Cleared existing venues');

    // Define venues
    const venues = [
      // Conference Centers (CC1-CC16)
      ...Array.from({ length: 16 }, (_, i) => ({
        id: `CC${i + 1}`,
        name: `Conference Center ${i + 1}`,
        type: 'Conference Center',
        capacity: 100 + (i * 10), // Varying capacities
        location: `Main Campus - Building A`,
        amenities: ['Projector', 'Sound System', 'Air Conditioning', 'WiFi', 'Whiteboard'],
        isActive: true
      })),
      
      // Department Seminar Halls
      {
        id: 'CS_SEMINAR',
        name: 'Computer Science Seminar Hall',
        type: 'Seminar Hall',
        capacity: 80,
        location: 'Computer Science Department',
        amenities: ['Projector', 'Sound System', 'Air Conditioning', 'WiFi'],
        isActive: true
      },
      {
        id: 'IT_SEMINAR',
        name: 'Information Technology Seminar Hall',
        type: 'Seminar Hall',
        capacity: 75,
        location: 'Information Technology Department',
        amenities: ['Projector', 'Sound System', 'Air Conditioning', 'WiFi'],
        isActive: true
      },
      {
        id: 'ECE_SEMINAR',
        name: 'Electronics & Communication Seminar Hall',
        type: 'Seminar Hall',
        capacity: 90,
        location: 'Electronics & Communication Department',
        amenities: ['Projector', 'Sound System', 'Air Conditioning', 'WiFi', 'Lab Equipment'],
        isActive: true
      },
      {
        id: 'MECH_SEMINAR',
        name: 'Mechanical Engineering Seminar Hall',
        type: 'Seminar Hall',
        capacity: 85,
        location: 'Mechanical Engineering Department',
        amenities: ['Projector', 'Sound System', 'Air Conditioning', 'WiFi'],
        isActive: true
      },
      {
        id: 'CIVIL_SEMINAR',
        name: 'Civil Engineering Seminar Hall',
        type: 'Seminar Hall',
        capacity: 70,
        location: 'Civil Engineering Department',
        amenities: ['Projector', 'Sound System', 'Air Conditioning', 'WiFi'],
        isActive: true
      },
      {
        id: 'EEE_SEMINAR',
        name: 'Electrical & Electronics Seminar Hall',
        type: 'Seminar Hall',
        capacity: 80,
        location: 'Electrical & Electronics Department',
        amenities: ['Projector', 'Sound System', 'Air Conditioning', 'WiFi', 'Lab Equipment'],
        isActive: true
      },
      {
        id: 'CHEM_SEMINAR',
        name: 'Chemical Engineering Seminar Hall',
        type: 'Seminar Hall',
        capacity: 65,
        location: 'Chemical Engineering Department',
        amenities: ['Projector', 'Sound System', 'Air Conditioning', 'WiFi'],
        isActive: true
      },
      {
        id: 'AUTO_SEMINAR',
        name: 'Automobile Engineering Seminar Hall',
        type: 'Seminar Hall',
        capacity: 60,
        location: 'Automobile Engineering Department',
        amenities: ['Projector', 'Sound System', 'Air Conditioning', 'WiFi'],
        isActive: true
      }
    ];

    // Insert venues
    await Venue.insertMany(venues);
    console.log(`Successfully seeded ${venues.length} venues`);

    // Display summary
    const ccCount = venues.filter(v => v.type === 'Conference Center').length;
    const seminarCount = venues.filter(v => v.type === 'Seminar Hall').length;
    
    console.log('\n📊 Venue Summary:');
    console.log(`- Conference Centers: ${ccCount}`);
    console.log(`- Seminar Halls: ${seminarCount}`);
    console.log(`- Total Venues: ${venues.length}`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding venues:', error);
    process.exit(1);
  }
};

seedVenues();
