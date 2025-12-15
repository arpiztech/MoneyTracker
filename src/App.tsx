import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/hooks/use-auth';
import { ThemeProvider } from '@/components/theme-provider';
import { TransactionsProvider } from '@/contexts/transactions-context';
import Dashboard from './app/page';
import Login from './app/login/page';
import Signup from './app/signup/page';
import PasswordReset from './app/password-reset/page';
import Transactions from './app/transactions/page';
import Categories from './app/categories/page';
import Budget from './app/budget/page';
import Reports from './app/reports/page';
import Savings from './app/savings/page';
import Export from './app/export/page';
import Help from './app/help/page';
import Settings from './app/settings/page';
import Analytics from './app/analytics/page';
import Recurring from './app/recurring/page';

function App() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <AuthProvider>
        <TransactionsProvider>
          <Router>
            <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/password-reset" element={<PasswordReset />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/budget" element={<Budget />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/savings" element={<Savings />} />
            <Route path="/export" element={<Export />} />
            <Route path="/help" element={<Help />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/recurring" element={<Recurring />} />
          </Routes>
        </Router>
        <Toaster />
      </TransactionsProvider>
    </AuthProvider>
    </ThemeProvider>
  );
}

export default App;