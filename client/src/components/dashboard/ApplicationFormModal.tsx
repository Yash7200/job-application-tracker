import { useEffect } from 'react';
import { useFormik } from 'formik';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { applicationSchema } from '@/validations/application.validation';
import { useAppDispatch } from '@/redux/store';
import { 
  createApplication, 
  updateApplication, 
  getApplications, 
  getApplicationStats,
  type IApplication 
} from '@/redux/slices/applicationSlice';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn/dialog';
import { Button } from '@/components/shadcn/button';
import { Field, FieldLabel } from '@/components/shadcn/field';
import { Input } from '@/components/shadcn/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn/select';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialData?: IApplication | null; 
}

const formatDateForInput = (dateString?: string) => {
  if (!dateString) return '';
  return new Date(dateString).toISOString().split('T')[0];
};

export function ApplicationFormModal({ isOpen, onClose, initialData }: Props) {
  const dispatch = useAppDispatch();
  const isEditing = !!initialData;

  const formik = useFormik({
    initialValues: {
      company: '',
      role: '',
      location: 'remote',
      status: 'Applied',
      appliedDate: formatDateForInput(new Date().toISOString()),
      nextFollowUpDate: '',
    },
    validationSchema: toFormikValidationSchema(applicationSchema),
    onSubmit: async (values) => {
      try {
        const payload = {
          ...values,
          nextFollowUpDate: values.nextFollowUpDate === '' ? undefined : values.nextFollowUpDate,
        };

        if (isEditing && initialData) {
          await dispatch(updateApplication({ id: initialData._id, data: payload })).unwrap();
        } else {
          await dispatch(createApplication(payload)).unwrap();
        }
        
        dispatch(getApplications());
        dispatch(getApplicationStats());
        
        handleClose();
      } catch (error) {
        console.error('Failed to save application', error);
      }
    },
  });

  useEffect(() => {
    if (isOpen && initialData) {
      formik.setValues({
        company: initialData.company,
        role: initialData.role,
        location: initialData.location,
        status: initialData.status,
        appliedDate: formatDateForInput(initialData.appliedDate),
        nextFollowUpDate: formatDateForInput(initialData.nextFollowUpDate),
      });
    } else if (isOpen && !initialData) {
      formik.resetForm();
    }
  }, [isOpen, initialData]);

  const handleClose = () => {
    formik.resetForm();
    onClose();
  };

  const renderError = (field: keyof typeof formik.values) => 
    formik.touched[field] && formik.errors[field] ? (
      <span className="text-sm font-medium text-destructive">{formik.errors[field]}</span>
    ) : null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-125">
        <DialogHeader>
          <DialogTitle>{isEditing ? 'Edit Application' : 'Add New Application'}</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={formik.handleSubmit} className="space-y-4 mt-4">
          <div className="grid grid-cols-2 gap-4">
            <Field className="col-span-2">
              <FieldLabel htmlFor="company">Company Name</FieldLabel>
              <Input id="company" {...formik.getFieldProps('company')} placeholder="Acme Corp" />
              {renderError('company')}
            </Field>

            <Field className="col-span-2">
              <FieldLabel htmlFor="role">Role / Job Title</FieldLabel>
              <Input id="role" {...formik.getFieldProps('role')} placeholder="Frontend Developer" />
              {renderError('role')}
            </Field>

            <Field>
              <FieldLabel>Location</FieldLabel>
              <Select 
                value={formik.values.location} 
                onValueChange={(value) => formik.setFieldValue('location', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                  <SelectItem value="onsite">On-site</SelectItem>
                </SelectContent>
              </Select>
              {renderError('location')}
            </Field>

            <Field>
              <FieldLabel>Status</FieldLabel>
              <Select 
                value={formik.values.status} 
                onValueChange={(value) => formik.setFieldValue('status', value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Applied">Applied</SelectItem>
                  <SelectItem value="Screening">Screening</SelectItem>
                  <SelectItem value="Interview">Interview</SelectItem>
                  <SelectItem value="Offer">Offer</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              {renderError('status')}
            </Field>

            <Field>
              <FieldLabel htmlFor="appliedDate">Applied Date</FieldLabel>
              <Input 
                id="appliedDate" 
                type="date" 
                {...formik.getFieldProps('appliedDate')} 
              />
              {renderError('appliedDate')}
            </Field>

            <Field>
              <FieldLabel htmlFor="nextFollowUpDate">Follow-up Date</FieldLabel>
              <Input 
                id="nextFollowUpDate" 
                type="date" 
                {...formik.getFieldProps('nextFollowUpDate')} 
              />
            </Field>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <Button type="button" variant="outline" onClick={handleClose}>Cancel</Button>
            <Button type="submit" disabled={formik.isSubmitting}>
              {formik.isSubmitting ? 'Saving...' : 'Save Application'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}