// In-memory database for demo mode (when MongoDB is not available)

let users = [
  {
    _id: '1',
    username: 'admin',
    email: 'admin@demo.com',
    password: 'admin123',
    role: 'admin',
    createdAt: new Date()
  },
  {
    _id: '2',
    username: 'user',
    email: 'user@demo.com',
    password: 'user123',
    role: 'user',
    createdAt: new Date()
  }
];

let circulars = [
  {
    _id: '1',
    title: 'Welcome to Circular Distribution System',
    description: 'This is a sample circular to demonstrate the system functionality.',
    content: 'Welcome to our Digital Circular Distribution System! This platform allows admins to create and manage circulars while users can view and read them. Features include categorization, priority settings, search, and filtering capabilities.',
    category: 'announcement',
    priority: 'high',
    status: 'published',
    publishedBy: { _id: '1', username: 'admin', email: 'admin@demo.com' },
    publishedDate: new Date(),
    views: 15,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '2',
    title: 'System Maintenance Notice',
    description: 'Scheduled maintenance on February 20, 2026.',
    content: 'Please be informed that system maintenance is scheduled for February 20, 2026, from 2:00 AM to 4:00 AM. During this time, the system may be temporarily unavailable. We apologize for any inconvenience.',
    category: 'notice',
    priority: 'medium',
    status: 'published',
    publishedBy: { _id: '1', username: 'admin', email: 'admin@demo.com' },
    publishedDate: new Date(),
    views: 8,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    _id: '3',
    title: 'New Policy Update',
    description: 'Important policy changes effective immediately.',
    content: 'We have updated our organization policies. Please review the new guidelines in the employee handbook section. All staff members are required to acknowledge these changes by the end of the month.',
    category: 'policy',
    priority: 'urgent',
    status: 'published',
    publishedBy: { _id: '1', username: 'admin', email: 'admin@demo.com' },
    publishedDate: new Date(),
    expiryDate: new Date('2026-03-01'),
    views: 32,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

let userIdCounter = users.length + 1;
let circularIdCounter = circulars.length + 1;

module.exports = {
  users,
  circulars,
  getUserIdCounter: () => userIdCounter++,
  getCircularIdCounter: () => circularIdCounter++
};
