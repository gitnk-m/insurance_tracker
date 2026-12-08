import {Navigate, Outlet} from 'react-router-dom';
import {useAuth} from './useAuth.js';
import Spinner from '@/components/Loading.jsx';

export default function ProtectedRoute() {
    const {user, loading} = useAuth();
    // if (loading) return <p>Loading...</p>;
    if (loading) return <div className='w-screen h-screen'><Spinner/></div>;
    if (!user) return <Navigate to="/login" replace />;
    return <Outlet />;
}