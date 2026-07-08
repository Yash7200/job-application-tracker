import { useState } from 'react';
import { LogOut, User } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { logout, fetchCurrentUser } from '@/redux/slices/authSlice';
import { Button } from '@/components/shadcn/button';
import StatsPanel from './StatsPanel';
import { ApplicationList } from './ApplicationList';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn/dialog';

const Dashboard = () => {
  const dispatch = useAppDispatch();
  
  const { user, loading } = useAppSelector((state) => state.auth);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleViewProfile = async () => {
    try {
      await dispatch(fetchCurrentUser()).unwrap();
      setIsProfileOpen(true);
    } catch (error) {
      console.error("Failed to fetch user profile", error);
    }
  };

  return (
    <div className='p-8 max-w-7xl mx-auto'>
      {/* Header Section */}
      <div className="flex justify-between items-center mb-6">
        <h1 className='text-3xl font-bold tracking-tight'>Dashboard</h1>
        
        <div className="flex gap-3">
          {/* Profile Button */}
          <Button variant="secondary" onClick={handleViewProfile} disabled={loading}>
            <User className="h-4 w-4 mr-2" />
            {loading ? 'Loading...' : 'Profile'}
          </Button>

          {/* Logout Button */}
          <Button variant="outline" onClick={handleLogout} className="text-muted-foreground hover:text-foreground">
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
      
      {/* The Stats Grid */}
      <StatsPanel />
      
      {/* The Application List */}
      <div className="mt-8">
        <ApplicationList />
      </div>

      <Dialog open={isProfileOpen} onOpenChange={setIsProfileOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>User Profile</DialogTitle>
            <DialogDescription>
              Your current account details.
            </DialogDescription>
          </DialogHeader>
          
          {/* Render user info if it exists in the Redux state */}
          {user ? (
            <div className="space-y-4 mt-4">
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-muted-foreground">Name</span>
                <span className="text-lg font-semibold">{user.name}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-sm font-medium text-muted-foreground">Email</span>
                <span className="text-lg font-semibold">{user.email}</span>
              </div>
            </div>
          ) : (
            <div className="py-6 text-center text-muted-foreground">
              Could not load user data.
            </div>
          )}
          
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Dashboard;
