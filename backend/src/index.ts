import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import * as dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg'; // <-- 1. Import native Postgres pool
import { PrismaPg } from '@prisma/adapter-pg'; // <-- 2. Import Prisma adapter
import { Prisma } from '@prisma/client';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';



dotenv.config();

// console.log("Checking Database URL:", process.env.DATABASE_URL ? "FOUND ✅" : "NOT FOUND ❌");


const pool = new Pool({ connectionString: process.env.DATABASE_URL });


const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({ adapter });

const app = express();

const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

app.use(cors());
app.use(express.json());

// ... rest of your route code below


// --- Middleware ---
const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
     res.status(401).json({ error: 'Access denied' });
     return;
  }

  jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
    if (err) {
        res.status(403).json({ error: 'Invalid token' });
        return;
    }
    (req as any).user = user;
    next();
  });
};

// --- Auth Routes ---
//auth register route
// app.post('/api/auth/register', async (req: Request, res: Response): Promise<void> => {
//   try {
//     const { email, password, name } = req.body;
//     const existingUser = await prisma.user.findUnique({ where: { email } });
//     if (existingUser) {
//         res.status(400).json({ error: 'User already exists' });
//         return;
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);
//     const user = await prisma.user.create({
//       data: { email, password: hashedPassword, name },
//     });
//     res.status(201).json({ User: user, message: 'User created successfully' });
//   } catch (error) {
//     res.status(500).json({ error: 'Registration failed' });
//   }
// });


app.post('/api/auth/register', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, name } = req.body;
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
        res.status(400).json({ error: 'User already exists' });
        return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, name },
    });

    res.status(201).json({ User: user, message: 'User created successfully' });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ error: 'Registration failed' });
  }
});



// auth login route
app.post('/api/auth/login', async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// --- Transaction Routes (Phase 1 Logic) ---
app.post('/api/transactions', authenticateToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const { amount, type, category } = req.body;
    const userId = Number((req as any).user.userId);

    const transaction = await prisma.transaction.create({
      data: {
        amount: parseFloat(amount),
        type, // 'INCOME' or 'EXPENSE'
        category,
        userId,
      },
    });
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add transaction' });
  }
});

app.get('/api/transactions/summary', authenticateToken, async (req: Request, res: Response): Promise<void> => {
  try {
    const userId = (req as any).user.userId;
    const transactions = await prisma.transaction.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    // let totalIncome = 0;
    // let totalExpense = 0;

    // transactions.forEach(tx => {
    //   if (tx.type === 'INCOME') totalIncome += tx.amount;
    //   if (tx.type === 'EXPENSE') totalExpense += tx.amount;
    // });

 // Update your income/expense lines like this:

let totalIncome = new Prisma.Decimal(0);
let totalExpense = new Prisma.Decimal(0);

transactions.forEach(tx => {
  if (tx.type === 'INCOME') {
    totalIncome = totalIncome.add(tx.amount);
  } else if (tx.type === 'EXPENSE') {
    totalExpense = totalExpense.add(tx.amount);
  }
});

// Final step: Convert back to a number to send to your Frontend
// const result = {
//   income: totalIncome.toNumber(),
//   expense: totalExpense.toNumber(),
//   balance: totalIncome.sub(totalExpense).toNumber()
// };
  const totalSavings = totalIncome.sub(totalExpense).toNumber();

    res.json({ totalIncome: totalIncome.toNumber(), totalExpense: totalExpense.toNumber(), totalSavings, transactions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch summary' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});