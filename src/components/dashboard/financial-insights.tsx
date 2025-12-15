"use client"

import { useState } from 'react';
import { Lightbulb, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { type Transaction } from '@/lib/data';

interface FinancialInsightsProps {
  transactions: Transaction[];
}

export function FinancialInsights({ transactions }: FinancialInsightsProps) {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState('');
  const [error, setError] = useState('');

  const handleGetInsights = async () => {
    setLoading(true);
    setError('');
    setRecommendations('');

    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const expenseCategories = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);

    const topCategories = Object.entries(expenseCategories)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3);

    if (income === 0 && expenses === 0) {
        setError('Please add some income and expenses to get insights.');
        setLoading(false);
        return;
    }

    let recommendations = '';

    if (expenses > income) {
      recommendations += '⚠️ Your expenses exceed your income. Consider reducing spending or increasing income.\n\n';
    } else {
      const savings = income - expenses;
      recommendations += `✅ You're saving $${savings.toFixed(2)} this period. Great job!\n\n`;
    }

    if (topCategories.length > 0) {
      recommendations += '📊 Your top spending categories:\n';
      topCategories.forEach(([category, amount], index) => {
        recommendations += `${index + 1}. ${category}: $${amount.toFixed(2)}\n`;
      });
      recommendations += '\n💡 Tip: Review your spending in these categories to find potential savings.\n';
    }

    if (income > 0) {
      const expenseRatio = (expenses / income) * 100;
      if (expenseRatio > 80) {
        recommendations += '\n⚠️ Your expenses are over 80% of your income. Try to keep expenses under 70% for better financial health.';
      } else if (expenseRatio < 50) {
        recommendations += '\n🎉 Your expenses are under 50% of your income. Consider investing the surplus!';
      }
    }

    setRecommendations(recommendations);

    // Simulate loading time
    setTimeout(() => setLoading(false), 1000);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-start gap-4">
        <div className="p-2 bg-accent/20 rounded-lg">
            <Lightbulb className="h-6 w-6 text-accent" />
        </div>
        <div>
            <CardTitle>Financial Insights</CardTitle>
            <CardDescription>Personalized recommendations based on your transactions</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {recommendations && (
          <Alert className="bg-primary/10">
            <AlertTitle className="font-bold">Recommendations</AlertTitle>
            <AlertDescription className="whitespace-pre-wrap">{recommendations}</AlertDescription>
          </Alert>
        )}
        {error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        )}
        <Button onClick={handleGetInsights} disabled={loading} className="w-full" variant="outline">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : 'Get Recommendations'}
        </Button>
      </CardContent>
    </Card>
  );
}
