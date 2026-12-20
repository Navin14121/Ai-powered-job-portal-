
import 'dotenv/config';
import mongoose from 'mongoose';
import Job from './models/Job.js';
import User from './models/User.js';

const sampleJobs = [
    {
        title: 'Java Developer Intern',
        company: 'Demo Technologies',
        location: 'Bengaluru',
        type: 'Internship',
        description: 'Work on Java applications and backend development. Demonstration listing, not a verified vacancy.',
        skills: ['Java', 'Spring Boot', 'MySQL', 'OOP'],
        salary: '₹10,000 - ₹15,000/month'
    },
    {
        title: 'Python Developer Intern',
        company: 'Demo Software',
        location: 'Remote',
        type: 'Internship',
        description: 'Work on Python programming and API development. Demonstration listing, not a verified vacancy.',
        skills: ['Python', 'SQL', 'Django'],
        salary: '₹8,000 - ₹12,000/month'
    },
    {
        title: 'Frontend Developer Intern',
        company: 'Demo Web Labs',
        location: 'Hyderabad',
        type: 'Internship',
        description: 'Build responsive websites. Demonstration listing, not a verified vacancy.',
        skills: ['HTML', 'CSS', 'JavaScript', 'React'],
        salary: '₹10,000/month'
    },
    {
        title: 'MERN Stack Developer',
        company: 'Demo Digital Solutions',
        location: 'Remote',
        type: 'Full-time',
        description: 'Develop full-stack applications. Demonstration listing, not a verified vacancy.',
        skills: ['MongoDB', 'Express.js', 'React', 'Node.js'],
        salary: '₹3 - 5 LPA'
    },
    {
        title: 'Backend Developer',
        company: 'Demo Cloud Systems',
        location: 'Bengaluru',
        type: 'Full-time',
        description: 'Develop backend services and REST APIs. Demonstration listing, not a verified vacancy.',
        skills: ['Node.js', 'Express.js', 'MongoDB'],
        salary: '₹3 - 6 LPA'
    },
    {
        title: 'Software Engineer Trainee',
        company: 'Demo Innovations',
        location: 'Chennai',
        type: 'Full-time',
        description: 'Work on software development and testing. Demonstration listing, not a verified vacancy.',
        skills: ['Java', 'Python', 'DSA', 'SQL'],
        salary: '₹3 - 4 LPA'
    }
];

async function seedJobs() {
    try {
        const mongoUri = process.env.MONGO_URI || process.env.MONGODB_URI;

        if (!mongoUri) {
            throw new Error('MongoDB connection string is missing in backend/.env');
        }

        await mongoose.connect(mongoUri);
        console.log('MongoDB connected.');

        const recruiter = await User.findOne({ role: 'recruiter' });

        if (!recruiter) {
            throw new Error('No recruiter account found. Register a recruiter account first.');
        }

        let inserted = 0;

        for (const job of sampleJobs) {
            const result = await Job.updateOne(
                { title: job.title, company: job.company },
                { $setOnInsert: { ...job, recruiter: recruiter._id } },
                { upsert: true }
            );

            if (result.upsertedCount > 0) inserted++;
        }

        console.log(`${inserted} new sample jobs added.`);
    } catch (error) {
        console.error('Seeding failed:', error.message);
    } finally {
        await mongoose.disconnect();
    }
}

seedJobs();
