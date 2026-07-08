import { toFormikValidationSchema } from 'zod-formik-adapter';
import { useFormik } from 'formik';
import { loginSchema } from '@/validations/auth.validation';
import { Link } from 'react-router';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { loginUser } from '@/redux/slices/authSlice';

import { cn } from '@/lib/utils';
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

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  const dispatch = useAppDispatch();
  const { loading } = useAppSelector((state) => state.auth);

  const formik = useFormik({
    initialValues: {
      email: '',
      password: '',
    },
    validationSchema: toFormikValidationSchema(loginSchema),
    onSubmit: (values) => {
      console.log(values)
      dispatch(loginUser(values));
    }
  })

  const renderError = (field: keyof typeof formik.values) => 
    formik.touched[field] && formik.errors[field] ? (
      <span className="text-sm font-medium text-destructive">{formik.errors[field]}</span>
    ) : null;

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>Enter your email below to login</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={formik.handleSubmit}>
            <FieldGroup>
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

              <Field>
                <Button type="submit" disabled={loading}>
                  {loading ? 'Logging in...' : 'Login'}
                </Button>
                <FieldDescription className="text-center mt-4 block">
                  Don't have an account? <Link to="/register" className="underline">Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
