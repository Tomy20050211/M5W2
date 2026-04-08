import { User } from '../interfaces/User';

export const users: User[] = [
  {
    id: 1,
    name: 'Ana',
    email: 'ana@email.com',
    password: '1234',
    role: 'admin',
    createdAt: Date.now() - 50000,
  },
  {
    id: 2,
    name: 'Luis',
    email: 'luis@email.com',
    password: 'abcd',
    role: 'user',
    createdAt: Date.now() - 40000,
  },
  {
    id: 3,
    name: 'Marta',
    email: 'marta@email.com',
    password: 'pass123',
    role: 'user',
    createdAt: Date.now() - 30000,
  },
];
