import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon: React.ReactNode;
  iconBgColor?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  change,
  isPositive = true,
  icon,
  iconBgColor = 'bg-blue-50 text-blue-600',
}) => {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="glass-card rounded-3xl p-6 bg-white border border-slate-200/80 shadow-md flex items-center justify-between"
    >
      <div className="space-y-1">
        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {title}
        </span>
        <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {value}
        </div>
        {change && (
          <div className="flex items-center gap-1 text-xs font-bold pt-1">
            <span className={isPositive ? 'text-emerald-600' : 'text-rose-600'}>
              {change}
            </span>
            <span className="text-slate-400 font-normal">vs last month</span>
          </div>
        )}
      </div>

      <div className={`p-4 rounded-2xl ${iconBgColor} shadow-inner`}>
        {icon}
      </div>
    </motion.div>
  );
};
