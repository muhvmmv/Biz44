import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import authRoutes from './modules/auth/auth.routes';
import dashboardRoutes from './modules/dashboard/dashboard.routes';
import customerRoutes from './modules/customers/customers.routes';
import supplierRoutes from './modules/suppliers/suppliers.routes';
import employeeRoutes from './modules/employees/employee.routes';
import productRoutes from './modules/products/products.routes';
import stockRoutes from './modules/stock/stock.routes';
import invoiceRoutes from './modules/invoices/invoices.routes';
import paymentRoutes from './modules/payments/payments.routes';
import accountingRoutes from './modules/accounting/accounting.routes';
import payrollRoutes from './modules/payroll/payroll.routes';
import attendanceRoutes from './modules/attendance/attendance.routes';
import leaveRoutes from './modules/leave/leave.routes';
import reportRoutes from './modules/reports/reports.routes';
import reportNotesRoutes from './modules/reports/notes.routes';
import settingsRoutes from './modules/settings/settings.routes';
import locationRoutes from './modules/locations/locations.routes';
import purchaseRoutes from './modules/purchases/purchases.routes';
import { errorHandler } from './middleware/errorHandler';

const app = express();

// 1. CORS MUST BE CONFIGURED BEFORE ANY ROUTES
const allowedOrigins = [
  'http://localhost:3000',
  'https://biz44.vercel.app', // Your live Vercel frontend
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (mobile apps, curl, etc.)
      if (!origin) return callback(null, true);
      
      // Check if the origin is in the allowed list OR is a Vercel preview URL
      const isAllowed = allowedOrigins.includes(origin) || origin.endsWith('.vercel.app');
      
      if (isAllowed) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

// 2. Other middleware
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// 3. Routes
app.use('/api/auth', authRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/suppliers', supplierRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/products', productRoutes);
app.use('/api/stock', stockRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/accounting', accountingRoutes);
app.use('/api/payroll', payrollRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/leave', leaveRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/report-notes', reportNotesRoutes);
app.use('/api/settings', settingsRoutes);
app.use('/api/locations', locationRoutes);
app.use('/api/purchases', purchaseRoutes);

// 4. Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 5. Error handler
app.use(errorHandler);

export default app;