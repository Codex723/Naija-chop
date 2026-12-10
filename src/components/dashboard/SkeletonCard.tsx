import { motion } from 'framer-motion';

export const SkeletonCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="surface-card p-5"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-24 h-6 rounded-full skeleton-shimmer" />
        <div className="w-16 h-5 rounded skeleton-shimmer" />
      </div>
      <div className="w-3/4 h-6 rounded skeleton-shimmer mb-4" />
      <div className="w-20 h-5 rounded skeleton-shimmer mb-4" />
      <div className="grid grid-cols-4 gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-16 rounded-xl skeleton-shimmer" />
        ))}
      </div>
    </motion.div>
  );
};

export const SkeletonSummary = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="surface-card p-6"
    >
      <div className="w-32 h-6 rounded skeleton-shimmer mb-6" />
      <div className="space-y-4">
        <div className="flex justify-between">
          <div className="w-24 h-8 rounded skeleton-shimmer" />
          <div className="w-16 h-8 rounded skeleton-shimmer" />
        </div>
        <div className="h-3 rounded-full skeleton-shimmer" />
      </div>
      <div className="mt-8 flex items-center gap-6">
        <div className="w-28 h-28 rounded-full skeleton-shimmer" />
        <div className="flex-1 space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex justify-between">
              <div className="w-20 h-4 rounded skeleton-shimmer" />
              <div className="w-12 h-4 rounded skeleton-shimmer" />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
