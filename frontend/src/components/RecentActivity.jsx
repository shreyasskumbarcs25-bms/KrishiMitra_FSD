import { Clock, ArrowUpRight } from 'lucide-react';

const activities = [
  { time: 'Today, 9:42 AM', text: 'Analyzed tomato leaf — possible blight', link: '#', type: 'disease' },
  { time: 'Yesterday, 4:15 PM', text: 'Recommended soybeans for Field B', link: '#', type: 'crop' },
  { time: 'Oct 17, 10:05 AM', text: 'Asked AI assistant about irrigation', link: '#', type: 'chat' },
  { time: 'Oct 15, 7:30 PM', text: 'Updated farm profile — added new plot', link: '#', type: 'farm' },
];

export default function RecentActivity() {
  return (
    <aside className="recent-activity" aria-label="Recent activity">
      <h3><Clock size={18} /> Recent Activity</h3>
      <ul>
        {activities.map((a, i) => (
          <li key={i}>
            <div className="dot" aria-hidden="true" />
            <div className="activity-body">
              <a href={a.link}>{a.text}</a>
              <span className="time">{a.time}</span>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}
