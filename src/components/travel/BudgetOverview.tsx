import React, { useState } from 'react';
import { motion } from 'motion/react';
import { DollarSign, Plus, CheckCircle, Clock, Trash2, PieChart, TrendingUp, AlertTriangle } from 'lucide-react';
import { Trip, BudgetItem } from '../../types';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';

export interface BudgetOverviewProps {
  trip: Trip;
  onAddExpense?: (item: Omit<BudgetItem, 'id'>) => void;
  onDeleteExpense?: (itemId: string) => void;
  id?: string;
}

const CATEGORY_COLORS: Record<BudgetItem['category'], { bg: string; text: string; bar: string }> = {
  stay: { bg: 'bg-purple-500/15', text: 'text-purple-400', bar: 'bg-purple-500' },
  transport: { bg: 'bg-blue-500/15', text: 'text-blue-400', bar: 'bg-blue-500' },
  food: { bg: 'bg-[#E07A5F]/15', text: 'text-[#F4A261]', bar: 'bg-[#E07A5F]' },
  activities: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', bar: 'bg-emerald-500' },
  shopping: { bg: 'bg-amber-500/15', text: 'text-amber-400', bar: 'bg-amber-500' },
  other: { bg: 'bg-neutral-500/15', text: 'text-neutral-300', bar: 'bg-neutral-400' }
};

export const BudgetOverview: React.FC<BudgetOverviewProps> = ({
  trip,
  onAddExpense,
  onDeleteExpense,
  id
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState<BudgetItem['category']>('food');
  const [newStatus, setNewStatus] = useState<BudgetItem['status']>('paid');

  const totalBudget = trip.budgetTotalUSD || 1;
  const items = trip.budgetItems || [];

  const totalSpentPaid = items.reduce((acc, curr) => acc + (curr.status === 'paid' ? curr.amountUSD : 0), 0);
  const totalProjected = items.reduce((acc, curr) => acc + curr.amountUSD, 0);

  // Group by category
  const categories: BudgetItem['category'][] = ['stay', 'transport', 'food', 'activities', 'shopping', 'other'];
  const categoryTotals = categories.map((cat) => {
    const catItems = items.filter((i) => i.category === cat);
    const amount = catItems.reduce((sum, i) => sum + i.amountUSD, 0);
    const percent = Math.round((amount / (totalProjected || 1)) * 100);
    return {
      category: cat,
      amount,
      percent,
      count: catItems.length
    };
  }).filter((c) => c.amount > 0);

  const handleCreateExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newAmount || isNaN(Number(newAmount))) return;

    onAddExpense?.({
      title: newTitle.trim(),
      amountUSD: Number(newAmount),
      category: newCategory,
      status: newStatus,
      date: new Date().toISOString().split('T')[0]
    });

    setNewTitle('');
    setNewAmount('');
    setIsModalOpen(false);
  };

  const percentUsed = Math.min(100, Math.round((totalSpentPaid / totalBudget) * 100));

  return (
    <div id={id} className="flex flex-col gap-6">
      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-[#141924] border border-white/[0.08] flex flex-col justify-between">
          <span className="text-xs text-neutral-400 font-medium">Total Trip Budget</span>
          <div className="text-2xl font-bold text-white mt-2">${totalBudget.toLocaleString()}</div>
          <span className="text-[11px] text-neutral-500 mt-1 font-mono">Target budget</span>
        </div>

        <div className="p-5 rounded-2xl bg-[#141924] border border-white/[0.08] flex flex-col justify-between">
          <span className="text-xs text-neutral-400 font-medium">Confirmed / Paid Out</span>
          <div className="text-2xl font-bold text-emerald-400 mt-2">${totalSpentPaid.toLocaleString()}</div>
          <div className="flex items-center gap-1 text-[11px] text-neutral-400 mt-1">
            <span>{percentUsed}% of target</span>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-[#141924] border border-white/[0.08] flex flex-col justify-between">
          <span className="text-xs text-neutral-400 font-medium">Projected Total</span>
          <div className="text-2xl font-bold text-[#F4A261] mt-2">${totalProjected.toLocaleString()}</div>
          <span className="text-[11px] text-neutral-500 mt-1 font-mono">
            {totalProjected > totalBudget ? '⚠️ Projected above target' : 'Within budget ceiling'}
          </span>
        </div>
      </div>

      {/* Progress Bar & Category Proportions */}
      <div className="p-6 rounded-2xl bg-[#141924] border border-white/[0.08] space-y-4">
        <div className="flex justify-between items-center">
          <h4 className="text-sm font-semibold text-white">Expense Distribution</h4>
          <span className="text-xs text-neutral-400 font-mono">{items.length} items logged</span>
        </div>

        {/* Stacked Multi-Color Progress Bar */}
        <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden flex">
          {categoryTotals.map((c) => (
            <div
              key={c.category}
              className={`h-full ${CATEGORY_COLORS[c.category].bar}`}
              style={{ width: `${c.percent}%` }}
              title={`${c.category}: $${c.amount} (${c.percent}%)`}
            />
          ))}
        </div>

        {/* Category Legend Chips */}
        <div className="flex flex-wrap gap-3 pt-2">
          {categoryTotals.map((c) => (
            <div key={c.category} className="flex items-center gap-1.5 text-xs text-neutral-300">
              <span className={`w-2.5 h-2.5 rounded-full ${CATEGORY_COLORS[c.category].bar}`} />
              <span className="capitalize">{c.category}:</span>
              <span className="font-semibold text-white">${c.amount.toLocaleString()}</span>
              <span className="text-neutral-500 font-mono text-[10px]">({c.percent}%)</span>
            </div>
          ))}
        </div>
      </div>

      {/* Itemized Expenses List Header & Table */}
      <div className="p-6 rounded-2xl bg-[#141924] border border-white/[0.08]">
        <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-4">
          <div>
            <h4 className="text-base font-semibold text-white">Itemized Expenses</h4>
            <p className="text-xs text-neutral-400 mt-0.5">Track stays, dining, transit, and experiences.</p>
          </div>

          <Button
            size="sm"
            variant="primary"
            leftIcon={<Plus className="w-4 h-4" />}
            onClick={() => setIsModalOpen(true)}
          >
            Add Expense
          </Button>
        </div>

        <div className="flex flex-col divide-y divide-white/[0.06]">
          {items.length > 0 ? (
            items.map((item) => (
              <div key={item.id} className="py-3.5 flex items-center justify-between gap-4 group">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${CATEGORY_COLORS[item.category].bg} ${CATEGORY_COLORS[item.category].text}`}>
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{item.title}</div>
                    <div className="flex items-center gap-2 mt-0.5 text-xs text-neutral-400">
                      <span className="capitalize text-neutral-300 font-medium">{item.category}</span>
                      {item.date && <span>• {item.date}</span>}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-sm font-bold text-white">${item.amountUSD.toLocaleString()}</div>
                    <div className="mt-0.5">
                      {item.status === 'paid' && <Badge variant="emerald" size="xs">Paid</Badge>}
                      {item.status === 'pending' && <Badge variant="amber" size="xs">Pending</Badge>}
                      {item.status === 'projected' && <Badge variant="default" size="xs">Projected</Badge>}
                    </div>
                  </div>

                  {onDeleteExpense && (
                    <button
                      onClick={() => onDeleteExpense(item.id)}
                      className="p-1.5 text-neutral-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="py-8 text-center text-xs text-neutral-400">
              No expenses recorded yet. Click "Add Expense" to log costs.
            </div>
          )}
        </div>
      </div>

      {/* Add Expense Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Log New Trip Expense"
        description="Add a flight, hotel booking, dining reservation, or planned activity cost."
      >
        <form onSubmit={handleCreateExpense} className="flex flex-col gap-4">
          <Input
            label="Expense Title"
            placeholder="e.g. 5-Night Ryokan Deposit"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
          />

          <Input
            label="Amount (USD)"
            type="number"
            placeholder="e.g. 450"
            value={newAmount}
            onChange={(e) => setNewAmount(e.target.value)}
            required
            min="0"
          />

          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wide">Category</label>
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as BudgetItem['category'])}
              className="w-full bg-[#161A22] text-[#F3F4F6] rounded-xl border border-white/10 text-sm px-3.5 py-2.5 focus:border-[#E07A5F] focus:outline-none"
            >
              <option value="stay">Accommodations & Stays</option>
              <option value="transport">Flights, Trains & Transit</option>
              <option value="food">Culinary & Dining</option>
              <option value="activities">Tours & Activities</option>
              <option value="shopping">Shopping & Artisans</option>
              <option value="other">Miscellaneous</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-xs font-semibold text-neutral-300 uppercase tracking-wide">Payment Status</label>
            <select
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as BudgetItem['status'])}
              className="w-full bg-[#161A22] text-[#F3F4F6] rounded-xl border border-white/10 text-sm px-3.5 py-2.5 focus:border-[#E07A5F] focus:outline-none"
            >
              <option value="paid">Paid & Confirmed</option>
              <option value="pending">Pending Payment</option>
              <option value="projected">Estimated / Projected</option>
            </select>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-white/10 mt-2">
            <Button variant="ghost" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Save Expense
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
