import { useEffect, useState } from 'react';
import { AlertTriangle, Edit2, Trash2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import {
  getApplications,
  getApplicationStats,
  updateApplicationStatus,
  deleteApplication,
  type IApplication,
} from '@/redux/slices/applicationSlice';
import { cn } from '@/lib/utils';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/shadcn/table';
import { Badge } from '@/components/shadcn/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn/select';
import { FilterBar } from './FilterBar';
import { Button } from '../shadcn/button';
import { ApplicationFormModal } from './ApplicationFormModal';

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/shadcn/alert-dialog';

// determine badge colors
const getStatusColor = (status: IApplication['status']) => {
  const colors = {
    Applied: 'bg-blue-100 text-blue-800 hover:bg-blue-200',
    Screening: 'bg-orange-100 text-orange-800 hover:bg-orange-200',
    Interview: 'bg-purple-100 text-purple-800 hover:bg-purple-200',
    Offer: 'bg-green-100 text-green-800 hover:bg-green-200',
    Closed: 'bg-red-100 text-red-800 hover:bg-red-200',
  };
  return colors[status] || 'bg-gray-100 text-gray-800';
};

// check if follow up is today or in the past
const isFollowUpDue = (dateString?: string) => {
  if (!dateString) return false;
  const followUpDate = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return followUpDate <= today;
};

function ApplicationList() {
  const dispatch = useAppDispatch();
  const { applications, loading } = useAppSelector(
    (state) => state.applications,
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState<IApplication | null>(null);

  const handleAddNewClick = () => {
    setSelectedApp(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (app: IApplication) => {
    setSelectedApp(app);
    setIsModalOpen(true);
  };

  useEffect(() => {
    dispatch(getApplications());
  }, [dispatch]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await dispatch(
        updateApplicationStatus({ id, status: newStatus }),
      ).unwrap();

      dispatch(getApplications());
      dispatch(getApplicationStats());
    } catch (error) {
      console.error('Failed to update status', error);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await dispatch(deleteApplication(id)).unwrap();

      dispatch(getApplications());
      dispatch(getApplicationStats());
    } catch (error) {
      console.error('Failed to delete application', error);
    }
  };

  if (loading && applications.length === 0) {
    return (
      <div className='p-8 text-center text-muted-foreground'>
        Loading applications...
      </div>
    );
  }

  return (
    <div className='space-y-4'>
      <div className='flex justify-between items-center'>
        <h2 className='text-xl font-semibold'>Recent Applications</h2>
        <Button onClick={handleAddNewClick}>Add Application</Button>
      </div>

      <FilterBar />

      <div className='rounded-md border bg-card'>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead>Role & Location</TableHead>
              <TableHead>Applied Date</TableHead>
              <TableHead>Follow Up</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className='w-12.5'></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {applications.map((app) => {
              const due = isFollowUpDue(app.nextFollowUpDate);
              return (
                <TableRow
                  key={app._id}
                  className={cn(
                    'transition-colors',
                    // highlight if follow up is due
                    due
                      ? 'bg-amber-500/5 border-l-4 border-l-amber-500'
                      : 'border-l-4 border-l-transparent',
                  )}
                >
                  <TableCell className='font-medium'>{app.company}</TableCell>
                  <TableCell>
                    <div className='flex items-center gap-2'>
                      <span className='font-semibold'>{app.role}</span>
                      <Badge variant='outline' className='capitalize text-xs'>
                        {app.location}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    {new Date(app.appliedDate).toLocaleDateString()}
                  </TableCell>
                  <TableCell>
                    {app.nextFollowUpDate ? (
                      <div className='flex items-center gap-2'>
                        <span
                          className={due ? 'text-amber-600 font-medium' : ''}
                        >
                          {new Date(app.nextFollowUpDate).toLocaleDateString()}
                        </span>
                        {due && (
                          <AlertTriangle className='h-4 w-4 text-amber-500' />
                        )}
                      </div>
                    ) : (
                      <span className='text-muted-foreground text-sm'>
                        Not set
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    {/* Inline Status Dropdown */}
                    <Select
                      defaultValue={app.status}
                      onValueChange={(value: any) =>
                        handleStatusChange(app._id, value)
                      }
                    >
                      <SelectTrigger
                        className={cn(
                          'w-35 h-8 text-xs font-semibold border-none ring-0 focus:ring-0',
                          getStatusColor(app.status),
                        )}
                      >
                        <SelectValue placeholder='Status' />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value='Applied'>Applied</SelectItem>
                        <SelectItem value='Screening'>Screening</SelectItem>
                        <SelectItem value='Interview'>Interview</SelectItem>
                        <SelectItem value='Offer'>Offer</SelectItem>
                        <SelectItem value='Closed'>Closed</SelectItem>
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Button
                        variant='ghost'
                        size='icon'
                        onClick={() => handleEditClick(app)}
                      >
                        <Edit2 className='h-4 w-4 text-muted-foreground' />
                      </Button>

                      <AlertDialog>
                        <AlertDialogTrigger>
                          <span className='flex h-9 w-9 items-center justify-center rounded-md transition-colors hover:bg-accent hover:text-destructive cursor-pointer'>
                            <Trash2 className='h-4 w-4' />
                          </span>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Are you absolutely sure?
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              This action cannot be undone. This will permanently
                              delete your job application for {app.role} at{' '}
                              {app.company}.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDelete(app._id)}
                              className='bg-destructive text-destructive-foreground text-white font-semibold hover:bg-destructive/90'
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
            {applications.length === 0 && !loading && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className='h-24 text-center text-muted-foreground'
                >
                  No applications found. Time to start applying!
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <ApplicationFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={selectedApp}
      />
    </div>
  );
}

export { ApplicationList };
