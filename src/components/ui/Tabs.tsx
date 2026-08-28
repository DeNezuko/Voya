import React from 'react';
import { motion } from 'motion/react';

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  variant?: 'pills' | 'underline' | 'segmented';
  className?: string;
  id?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  variant = 'segmented',
  className = '',
  id
}) => {
  if (variant === 'segmented') {
    return (
      <div
        id={id}
        className={`inline-flex p-1 bg-[#121620] border border-white/[0.08] rounded-xl relative ${className}`}
      >
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              onClick={() => onChange(tab.id)}
              className={`
                relative px-4 py-2 text-xs md:text-sm font-medium rounded-lg transition-colors duration-150 flex items-center gap-2 z-10 select-none
                ${isActive ? 'text-white' : 'text-neutral-400 hover:text-neutral-200'}
              `}
            >
              {isActive && (
                <motion.div
                  layoutId="activeSegment"
                  className="absolute inset-0 bg-[#222938] border border-white/10 rounded-lg shadow-sm -z-10"
                  transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
                />
              )}
              {tab.icon && <span className="shrink-0">{tab.icon}</span>}
              <span>{tab.label}</span>
              {tab.badge !== undefined && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${isActive ? 'bg-[#E07A5F] text-[#0F1115]' : 'bg-white/10 text-neutral-400'}`}>
                  {tab.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      id={id}
      className={`flex border-b border-white/10 gap-6 ${className}`}
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`
              relative pb-3 text-sm font-medium transition-colors flex items-center gap-2
              ${isActive ? 'text-[#E07A5F]' : 'text-neutral-400 hover:text-neutral-200'}
            `}
          >
            {tab.icon && <span className="shrink-0">{tab.icon}</span>}
            <span>{tab.label}</span>
            {tab.badge !== undefined && (
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isActive ? 'bg-[#E07A5F]/20 text-[#E07A5F]' : 'bg-white/10 text-neutral-400'}`}>
                {tab.badge}
              </span>
            )}
            {isActive && (
              <motion.div
                layoutId="activeUnderline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#E07A5F]"
                transition={{ type: 'spring', bounce: 0.15, duration: 0.35 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
};
