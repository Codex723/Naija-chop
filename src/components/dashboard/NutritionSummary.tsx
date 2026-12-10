import { motion } from 'framer-motion';
import { DayPlan, UserPreferences } from '@/types/meal';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useLanguage } from '@/contexts/LanguageContext';

interface NutritionSummaryProps {
  day: DayPlan;
  preferences: UserPreferences;
}

export const NutritionSummary = ({ day, preferences }: NutritionSummaryProps) => {
  const { t } = useLanguage();
  const caloriePercentage = Math.min((day.totalCalories / preferences.calorieGoal) * 100, 100);
  
  const macroData = [
    { name: t.protein, value: day.totalMacros.protein, color: 'hsl(150, 35%, 50%)' },
    { name: t.carbs, value: day.totalMacros.carbs, color: 'hsl(35, 70%, 60%)' },
    { name: t.fat, value: day.totalMacros.fat, color: 'hsl(15, 65%, 60%)' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="surface-card p-6"
    >
      <h3 className="text-lg font-display text-foreground mb-6">{t.dailyGoal}</h3>

      {/* Calorie Progress */}
      <div className="mb-8">
        <div className="flex justify-between items-end mb-3">
          <div>
            <div className="text-3xl font-display text-foreground">{day.totalCalories}</div>
            <div className="text-sm text-muted-foreground">{preferences.calorieGoal} {t.cal}</div>
          </div>
          <div className="text-2xl font-medium text-primary">{Math.round(caloriePercentage)}%</div>
        </div>
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${caloriePercentage}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-full bg-primary rounded-full"
          />
        </div>
      </div>

      {/* Macro Chart */}
      <h4 className="text-sm font-medium text-foreground mb-4">{t.macroBreakdown}</h4>
      <div className="flex items-center gap-6">
        <div className="w-28 h-28">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={macroData}
                cx="50%"
                cy="50%"
                innerRadius={30}
                outerRadius={45}
                paddingAngle={3}
                dataKey="value"
                animationBegin={0}
                animationDuration={800}
              >
                {macroData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-3">
          {macroData.map((macro) => (
            <div key={macro.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: macro.color }}
                />
                <span className="text-sm text-muted-foreground">{macro.name}</span>
              </div>
              <span className="font-medium text-foreground">{macro.value}g</span>
            </div>
          ))}
          <div className="flex items-center justify-between pt-2 border-t border-border">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-chart-fiber" />
              <span className="text-sm text-muted-foreground">{t.fiber}</span>
            </div>
            <span className="font-medium text-foreground">{day.totalMacros.fiber}g</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
