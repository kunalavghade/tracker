import CalendarHeatmap from 'react-calendar-heatmap';
import { GlassCard } from './ui/GlassCard';
import 'react-calendar-heatmap/dist/styles.css';

// Custom CSS for the heatmap to match Dark Glassmorphism 
const customStyles = `
  .react-calendar-heatmap text {
    fill: #94a3b8;
    font-size: 10px;
  }
  .react-calendar-heatmap .color-empty { fill: rgba(255, 255, 255, 0.05); }
  .react-calendar-heatmap .color-scale-1 { fill: #818cf8; } /* light indigo */
  .react-calendar-heatmap .color-scale-2 { fill: #6366f1; } 
  .react-calendar-heatmap .color-scale-3 { fill: #4f46e5; }
  .react-calendar-heatmap .color-scale-4 { fill: #3730a3; } /* dark indigo */
`;

const getMockValues = () => {
    const result = [];
    const today = new Date();
    for (let i = 0; i < 90; i++) {
        const d = new Date();
        d.setDate(today.getDate() - i);
        result.push({
            date: d,
            count: Math.floor(Math.random() * 5)
        });
    }
    return result;
};

export function CalendarHeatmapCard() {
    const endDate = new Date();
    const startDate = new Date();
    startDate.setDate(endDate.getDate() - 90); // last 90 days

    return (
        <>
            <style>{customStyles}</style>
            <GlassCard interactive={false} className="p-6">
                <h3 className="text-lg font-semibold mb-6">Activity Heatmap</h3>
                <div className="w-full overflow-x-auto pb-4">
                    <div className="min-w-[600px]">
                        <CalendarHeatmap
                            startDate={startDate}
                            endDate={endDate}
                            values={getMockValues()}
                            classForValue={(value: any) => {
                                if (!value || value.count === 0) {
                                    return 'color-empty';
                                }
                                return `color-scale-${value.count}`;
                            }}
                            showWeekdayLabels
                            titleForValue={(value: any) => {
                                if (!value) return 'No activity';
                                return `${value.count} tasks completed on ${value.date.toDateString()}`;
                            }}
                        />
                    </div>
                </div>
            </GlassCard>
        </>
    );
}
