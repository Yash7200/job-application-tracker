import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { getApplicationStats } from '@/redux/slices/applicationSlice';
import { 
  Briefcase, 
  PhoneCall, 
  Users, 
  Award, 
  XCircle, 
  Activity 
} from 'lucide-react';

import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle 
} from '@/components/shadcn/card';

function StatsPanel() {
  const dispatch = useAppDispatch();
  const { stats, loading } = useAppSelector((state) => state.applications);

  useEffect(() => {
    dispatch(getApplicationStats());
  }, [dispatch]);

  // Fallback while loading or if stats is null
  if (loading && !stats) {
    return <div className="animate-pulse h-24 bg-muted rounded-xl" />;
  }

  if (!stats) return null;

  const metricCards = [
    {
      title: 'Applied',
      value: stats.statusCounts.Applied,
      icon: <Briefcase className="h-4 w-4 text-blue-500" />,
    },
    {
      title: 'Screening',
      value: stats.statusCounts.Screening,
      icon: <PhoneCall className="h-4 w-4 text-orange-500" />,
    },
    {
      title: 'Interview',
      value: stats.statusCounts.Interview,
      icon: <Users className="h-4 w-4 text-purple-500" />,
    },
    {
      title: 'Offer',
      value: stats.statusCounts.Offer,
      icon: <Award className="h-4 w-4 text-green-500" />,
    },
    {
      title: 'Closed / Rejected',
      value: stats.statusCounts.Closed,
      icon: <XCircle className="h-4 w-4 text-red-500" />,
    },
    {
      title: 'Response Rate',
      value: `${stats.responseRate}%`,
      icon: <Activity className="h-4 w-4 text-teal-500" />,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 mb-8">
      {metricCards.map((metric) => (
        <Card key={metric.title} className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {metric.title}
            </CardTitle>
            {metric.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metric.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default StatsPanel;
