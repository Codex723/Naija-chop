import { motion } from 'framer-motion';
import { WeeklyPlan, UserPreferences } from '@/types/meal';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Target, Flame } from 'lucide-react';

interface WeeklySummaryProps {
  plan: WeeklyPlan;
  preferences: UserPreferences;
}

export const WeeklySummary = ({ plan, preferences }: WeeklySummaryProps) => {
  const chartData = plan.days.map((day) => ({
    name: day.dayName.slice(0, 3),
    calories: day.totalCalories,
    goal: preferences.calorieGoal,
  }));

  const avgCalories = Math.round(
    plan.days.reduce((sum, day) => sum + day.totalCalories, 0) / plan.days.length
  );

  const avgProtein = Math.round(
    plan.days.reduce((sum, day) => sum + day.totalMacros.protein, 0) / plan.days.length
  );

  const daysOnTarget = plan.days.filter(
    (day) => Math.abs(day.totalCalories - preferences.calorieGoal) <= 200
  ).length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="surface-card p-6"
    >
      <h3 className="text-lg font-display text-foreground mb-6">Weekly Overview</h3>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="p-4 rounded-xl bg-primary-soft text-center"
        >
          <Flame className="w-5 h-5 text-primary mx-auto mb-2" />
          <div className="text-xl font-display text-foreground">{avgCalories}</div>
          <div className="text-xs text-muted-foreground">Avg Calories</div>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="p-4 rounded-xl bg-accent-soft text-center"
        >
          <TrendingUp className="w-5 h-5 text-accent mx-auto mb-2" />
          <div className="text-xl font-display text-foreground">{avgProtein}g</div>
          <div className="text-xs text-muted-foreground">Avg Protein</div>
        </motion.div>
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="p-4 rounded-xl bg-secondary text-center"
        >
          <Target className="w-5 h-5 text-chart-fiber mx-auto mb-2" />
          <div className="text-xl font-display text-foreground">{daysOnTarget}/7</div>
          <div className="text-xs text-muted-foreground">Days On Target</div>
        </motion.div>
      </div>

      {/* Chart */}
      <div className="h-40">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} barGap={8}>
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false}
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
            />
            <YAxis hide domain={[0, 'dataMax + 200']} />
            <Bar 
              dataKey="calories" 
              radius={[6, 6, 0, 0]}
              animationDuration={800}
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={
                    Math.abs(entry.calories - entry.goal) <= 200
                      ? 'hsl(var(--primary))'
                      : 'hsl(var(--muted))'
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-center gap-4 mt-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-primary" />
          <span className="text-muted-foreground">On target</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-muted" />
          <span className="text-muted-foreground">Off target</span>
        </div>
      </div>
    </motion.div>
  );
};
