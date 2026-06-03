'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, Loader2, Circle } from 'lucide-react';
import { BuildProgress } from '@/types';

interface AgentLoadingDrawerProps {
  isOpen: boolean;
  accountName: string;
  onComplete: () => void;
  onClose: () => void;
}

const buildSteps: BuildProgress[] = [
  { source: 'CRM', label: 'Pulling CRM contacts', status: 'pending', detail: 'Salesforce API' },
  { source: 'Email', label: 'Analyzing email threads', status: 'pending', detail: '127 conversations scanned' },
  { source: 'Calendar', label: 'Processing meeting data', status: 'pending', detail: '34 meetings indexed' },
  { source: 'LinkedIn', label: 'Enriching from LinkedIn', status: 'pending', detail: 'Title & org changes detected' },
  { source: 'Web', label: 'Scanning news & web', status: 'pending', detail: '8 relevant articles found' },
  { source: 'AI', label: 'Building hierarchy model', status: 'pending', detail: 'LLM graph construction' },
  { source: 'AI', label: 'Inferring relationships', status: 'pending', detail: 'Confidence scoring active' },
  { source: 'AI', label: 'Generating sentiment analysis', status: 'pending', detail: 'NLP emotion pipeline' },
];

export function AgentLoadingDrawer({ isOpen, accountName, onComplete, onClose }: AgentLoadingDrawerProps) {
  const [steps, setSteps] = useState<BuildProgress[]>(buildSteps.map(s => ({ ...s })));
  const [currentStep, setCurrentStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setSteps(buildSteps.map(s => ({ ...s })));
      setCurrentStep(0);
      setDone(false);
      return;
    }

    const timers: ReturnType<typeof setTimeout>[] = [];

    buildSteps.forEach((_, idx) => {
      // Start this step
      timers.push(setTimeout(() => {
        setCurrentStep(idx);
        setSteps(prev => prev.map((s, i) =>
          i === idx ? { ...s, status: 'running' } : s
        ));
      }, idx * 650));

      // Complete this step
      timers.push(setTimeout(() => {
        setSteps(prev => prev.map((s, i) =>
          i === idx ? { ...s, status: 'done' } : s
        ));
        if (idx === buildSteps.length - 1) {
          setTimeout(() => {
            setDone(true);
            setTimeout(onComplete, 800);
          }, 300);
        }
      }, idx * 650 + 580));
    });

    return () => timers.forEach(clearTimeout);
  }, [isOpen, onComplete]);

  const completedCount = steps.filter(s => s.status === 'done').length;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 28, stiffness: 280 }}
          className="absolute top-0 right-0 bottom-0 w-80 bg-white border-l shadow-xl z-30 flex flex-col"
          style={{ borderColor: 'var(--color-border)' }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between px-4 py-3 border-b flex-shrink-0"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <div>
              <p className="text-sm font-semibold text-gray-900">Building Org Chart</p>
              <p className="text-xs text-gray-400">{accountName}</p>
            </div>
            <button onClick={onClose} className="p-1 rounded hover:bg-gray-100">
              <X className="w-4 h-4 text-gray-400" />
            </button>
          </div>

          {/* Progress header */}
          <div className="px-4 py-3 border-b" style={{ borderColor: 'var(--color-border)' }}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-gray-500">Progress</span>
              <span className="text-xs font-medium text-gray-700">
                {completedCount}/{steps.length} steps
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: done ? '#16A34A' : '#1F3864' }}
                animate={{ width: `${(completedCount / steps.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Steps */}
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-start gap-3 p-2.5 rounded-md"
                style={{
                  background: step.status === 'running' ? '#EBF0F8' :
                              step.status === 'done' ? '#F0FDF4' : '#FAFAFA',
                }}
              >
                <div className="flex-shrink-0 mt-0.5">
                  {step.status === 'done' ? (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  ) : step.status === 'running' ? (
                    <Loader2 className="w-4 h-4 text-[#1F3864] animate-spin" />
                  ) : (
                    <Circle className="w-4 h-4 text-gray-300" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-xs font-medium ${step.status === 'done' ? 'text-gray-700' : step.status === 'running' ? 'text-[#1F3864]' : 'text-gray-400'}`}>
                    {step.label}
                  </p>
                  {step.detail && step.status !== 'pending' && (
                    <p className="text-[10px] text-gray-400 mt-0.5">{step.detail}</p>
                  )}
                </div>
                <span
                  className="text-[9px] font-mono px-1 py-0.5 rounded flex-shrink-0"
                  style={{ background: '#E2E8F0', color: '#64748B' }}
                >
                  {step.source}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Done state */}
          {done && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="px-4 py-4 border-t flex flex-col items-center gap-2"
              style={{ borderColor: 'var(--color-border)' }}
            >
              <CheckCircle className="w-8 h-8 text-green-500" />
              <p className="text-sm font-semibold text-gray-900">Org Chart Ready</p>
              <p className="text-xs text-gray-500 text-center">All contacts mapped and verified</p>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
