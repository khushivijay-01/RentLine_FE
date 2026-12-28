import { FC, useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../redux/hooks';
import { storeUserProfile } from '../../redux/reducers/userSlice';
import { getProfile } from '../../api/userApi';
import { handleUnauthorizedUser, passwordSetupPath, signOutUser } from '../../services/auth.service';
import { ROUTE_PATHS } from '../../constants/routePaths';

type AuthWrapperProps = {
  children: React.ReactNode;
};

const AuthWrapper: FC<AuthWrapperProps> = ({ children }) => {
  const token = useAppSelector(state => state.auth.token);
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(true);
  const setupPath = passwordSetupPath();

  useEffect(() => {
    const load = async () => {
      try {
        await handleUnauthorizedUser();
        if (token) {
          try {
            const { data } = await getProfile();
            dispatch(storeUserProfile(data));
          } catch {
            await signOutUser();
          }
        }
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [token, dispatch]);

  if (loading) {
    return <p className="page-status">Loading...</p>;
  }

  if (!token) {
    return <Navigate to={ROUTE_PATHS.SIGN_IN} replace />;
  }

  if (setupPath) {
    return <Navigate to={setupPath} replace />;
  }

  return <>{children}</>;
};

export default AuthWrapper;
