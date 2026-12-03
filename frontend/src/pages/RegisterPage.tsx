import { FormEvent, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useAppSelector } from '../app/hooks';
import { AuthLayout } from '../components/layout/AuthLayout';
import { FormField } from '../components/ui/FormField';
import { useToast } from '../components/ui/ToastProvider';
import { LICENSE_TYPE_OPTIONS } from '../constants/licenseTypes';
import { ROLE_HOME } from '../constants/workflow';
import { useRegisterMutation } from '../services/authApi';

export function RegisterPage() {
  const navigate = useNavigate();
  const { notify } = useToast();
  const { token, user } = useAppSelector((state) => state.auth);
  const [register, { isLoading }] = useRegisterMutation();
  const [form, setForm] = useState({
    tinNumber: 'TIN-987654',
    fullName: 'Zekarias Tesfaye',
    email: 'zekarias@example.com',
    region: 'Addis Ababa',
    businessAddress: 'Addis Ababa, Bole Sub City, Woreda 03',
    password: 'password',
    legalCondition: 'PLC',
    bankAccountNumber: '1000200030004000'
  });

  if (token && user) {
    return <Navigate to={ROLE_HOME[user.role]} replace />;
  }

  function update(field: keyof typeof form) {
    return (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setForm({ ...form, [field]: event.target.value });
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    try {
      const response = await register(form).unwrap();
      notify('Account created. Welcome aboard!', 'success');
      navigate(ROLE_HOME[response.user.role], { replace: true });
    } catch {
      notify('Registration failed. Check for a duplicate email, TIN, or bank account number.', 'error');
    }
  }

  return (
    <AuthLayout wide title="Create your account" subtitle="Register a business to start applying for trade licenses. The form is pre-filled with sample data.">
      <form className="form-grid two" onSubmit={handleSubmit}>
        <FormField label="Full name" htmlFor="register-name">
          <input id="register-name" autoComplete="name" value={form.fullName} onChange={update('fullName')} />
        </FormField>
        <FormField label="Email" htmlFor="register-email">
          <input id="register-email" type="email" autoComplete="email" value={form.email} onChange={update('email')} />
        </FormField>
        <FormField label="TIN number" htmlFor="register-tin">
          <input id="register-tin" value={form.tinNumber} onChange={update('tinNumber')} />
        </FormField>
        <FormField label="Legal form" htmlFor="register-legal-condition">
          <select id="register-legal-condition" value={form.legalCondition} onChange={update('legalCondition')}>
            {LICENSE_TYPE_OPTIONS.map((licenseType) => (
              <option key={licenseType.code} value={licenseType.code}>{licenseType.name}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Region" htmlFor="register-region">
          <input id="register-region" value={form.region} onChange={update('region')} />
        </FormField>
        <FormField label="Bank account number" htmlFor="register-bank">
          <input id="register-bank" inputMode="numeric" value={form.bankAccountNumber} onChange={update('bankAccountNumber')} />
        </FormField>
        <div className="span-2">
          <FormField label="Business address" htmlFor="register-business-address">
            <input id="register-business-address" autoComplete="street-address" value={form.businessAddress} onChange={update('businessAddress')} />
          </FormField>
        </div>
        <div className="span-2">
          <FormField label="Password" htmlFor="register-password">
            <input id="register-password" type="password" autoComplete="new-password" value={form.password} onChange={update('password')} />
          </FormField>
        </div>
        <button className="button primary lg block span-2" type="submit" disabled={isLoading}>
          {isLoading ? 'Creating account…' : <>Create account <ArrowRight size={18} /></>}
        </button>
      </form>
      <p className="auth-switch">
        Already registered? <Link className="inline-link" to="/login">Sign in instead</Link>
      </p>
    </AuthLayout>
  );
}
