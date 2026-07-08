import { useState, useEffect } from 'react';
import { useAppDispatch } from '@/redux/store';
import { getApplications } from '@/redux/slices/applicationSlice';
import { Input } from '@/components/shadcn/input';
import { Button } from '@/components/shadcn/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn/select';
import { Search, X } from 'lucide-react';

export function FilterBar() {
  const dispatch = useAppDispatch();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<string>('all');

  useEffect(() => {
    const timer = setTimeout(() => {
      const params: Record<string, string> = {};
      if (search) params.search = search;
      if (status !== 'all') params.status = status;
      
      dispatch(getApplications(params));
    }, 300);

    return () => clearTimeout(timer);
  }, [search, status, dispatch]);

  const clearFilters = () => {
    setSearch('');
    setStatus('all');
  };

  return (
    <div className="flex flex-col sm:flex-row gap-4 mb-6 p-4 bg-muted/30 rounded-lg border border-dashed">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search by company or role..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9"
        />
      </div>
      
      <div className="w-full sm:w-50">
        <Select value={status} onValueChange={(val) => setStatus(val || 'all')}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="Applied">Applied</SelectItem>
            <SelectItem value="Screening">Screening</SelectItem>
            <SelectItem value="Interview">Interview</SelectItem>
            <SelectItem value="Offer">Offer</SelectItem>
            <SelectItem value="Closed">Closed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {(search || status !== 'all') && (
        <Button variant="ghost" onClick={clearFilters} className="px-3 text-muted-foreground">
          <X className="h-4 w-4 mr-2" /> Clear
        </Button>
      )}
    </div>
  );
}