import { Navigate, Route, Routes } from 'react-router-dom';
import { useAppSelector } from './redux/hooks';
import ForgotPassword from './pages/auth/ForgotPassword';
import ForgotPasswordCode from './pages/auth/ForgotPasswordCode';
import ResetPassword from './pages/auth/ResetPassword';
import SignIn from './pages/auth/SignIn';
import SignUp from './pages/auth/SignUp';
import VerificationToken from './pages/auth/VerificationToken';
import InvitationToken from './pages/auth/InvitationToken';
import CreatePassword from './pages/auth/CreatePassword';
import AuthWrapper from './routes/auth-wrapper/AuthWrapper';
import RoleRoute from './routes/role-route/RoleRoute';
import AppShell from './components/app-shell/AppShell';
import { protectedRoutes } from './routes/protectedRoutes';
import { ROUTE_PATHS } from './constants/routePaths';
import { passwordSetupPath } from './services/auth.service';

function App(): JSX.Element {
  const token = useAppSelector(state => state.auth.token);
  const isSignedIn = Boolean(token);
  const setupPath = passwordSetupPath();
  const homePath = setupPath ?? (isSignedIn ? ROUTE_PATHS.APP_DASHBOARD : ROUTE_PATHS.SIGN_IN);
  const signInScreen = setupPath
    ? <Navigate to={setupPath} replace />
    : isSignedIn ? <Navigate to={ROUTE_PATHS.APP_DASHBOARD} replace /> : <SignIn />;

  return (
    <Routes>
      <Route path={ROUTE_PATHS.VERIFICATION_TOKEN} element={<VerificationToken />} />
      <Route path={ROUTE_PATHS.INVITATION_TOKEN} element={<InvitationToken />} />
      <Route path={ROUTE_PATHS.CREATE_PASSWORD} element={<CreatePassword />} />
      <Route path="/" element={<Navigate to={homePath} replace />} />
      <Route path={ROUTE_PATHS.SIGN_IN} element={signInScreen} />
      <Route path={ROUTE_PATHS.SIGN_UP} element={<SignUp />} />
      <Route path={ROUTE_PATHS.FORGOT_PASSWORD} element={<ForgotPassword />} />
      <Route path={ROUTE_PATHS.FORGOT_PASSWORD_CODE} element={<ForgotPasswordCode />} />
      <Route path={ROUTE_PATHS.RESET_PASSWORD} element={<ResetPassword />} />
      <Route
        path="/app"
        element={
          <AuthWrapper>
            <AppShell />
          </AuthWrapper>
        }
      >
        {protectedRoutes.map(route => (
          <Route
            key={route.path}
            path={route.path}
            element={route.roles ? <RoleRoute allow={route.roles}>{route.element}</RoleRoute> : route.element}
          />
        ))}
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
