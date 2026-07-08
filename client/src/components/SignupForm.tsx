import { toFormikValidationSchema } from 'zod-formik-adapter';
import { useFormik } from 'formik';
import { signUpSchema } from '@/validations/auth.validation';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { useNavigate } from 'react-router';
import { registerUser } from '@/redux/slices/authSlice';
import { Link } from 'react-router';

import { Button } from '@/components/shadcn/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/shadcn/card';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from '@/components/shadcn/field';
import { Input } from '@/components/shadcn/input';

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading } = useAppSelector((state) => state.auth);

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '' },
    validationSchema: toFormikValidationSchema(signUpSchema),
    onSubmit: async (values) => {
      const resultAction = await dispatch(
        registerUser({
          name: values.name,
          email: values.email,
          password: values.password,
        }),
      );
      if (registerUser.fulfilled.match(resultAction)) {
        navigate('/login');
      }
    },
  });

  const renderError = (field: keyof typeof formik.values) => 
    formik.touched[field] && formik.errors[field] ? (
      <span className="text-sm font-medium text-destructive">{formik.errors[field]}</span>
    ) : null;

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>Enter your information below to create your account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={formik.handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Username</FieldLabel>
              <Input id="name" {...formik.getFieldProps('name')} placeholder="John Doe" />
              {renderError('name')}
            </Field>
            
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input id="email" type="email" {...formik.getFieldProps('email')} placeholder="m@example.com" />
              {renderError('email')}
            </Field>

            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input id="password" type="password" {...formik.getFieldProps('password')} />
              {renderError('password')}
            </Field>

            <FieldGroup>
              <Field>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Creating Account...' : 'Create Account'}
                </Button>
                <FieldDescription className="px-6 text-center">
                  Already have an account? <Link to="/login" className="underline">Sign in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
