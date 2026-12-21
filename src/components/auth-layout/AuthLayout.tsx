import { FC, ReactNode } from 'react';
import illustration from '../../assets/auth-illustration.png';
import logo from '../../assets/logo.png';

type AuthLayoutProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

const AuthLayout: FC<AuthLayoutProps> = ({ title, subtitle, children }) => {
  return (
    <div className="auth">
      <aside className="auth-brand">
        <img src={illustration} alt="Owners and tenants, in one place" />
      </aside>
      <div className="auth-panel">
        <img className="auth-logo" src={logo} alt="RentLine" />
        <h1>{title}</h1>
        {subtitle && <p className="subheader">{subtitle}</p>}
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
