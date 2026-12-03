import { useState, useEffect } from 'react'
import { useAuth } from '../auth/useAuth'
import { Input } from '../components/ui/input'
import { FieldGroup, Field, FieldLabel } from '../components/ui/field'
import { Navigate } from 'react-router-dom';
import { supabase } from '../lib/supabaseClient';

export default function LoginPage() {
    const {login} = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [tryingAuth, setTryingAuth] = useState(false);
    const [error, setError] = useState('');
    const [user, setUser] = useState(null);
    
    useEffect(() => {
        supabase.auth.onAuthStateChange((event, session) => {
            if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
                setUser(session.user);
            }
            if (event === 'SIGNED_OUT') {
                setUser(null);
            }
            if (error) {
                alert('Unexpected error occurred. Please try again later.');
            }
        })
    }, [])
    if (user) return <Navigate to="/" replace />

    // const [userState, setUserState] = useState(null);
    // useEffect(() => {
    //     const checkUser = async () => {
    //         const {data, error} = await supabase.auth.onAuthStateChange((event, session) => {
    //             console.log('Auth state changed:', event, session);
    //         })
    //     }
    //     checkUser();
    // }, [])


    const handleSubmit = async (e) => {
        e.preventDefault();
        setTryingAuth(true);

        setError('');
        try{
            const {error} = await login(email, password);
            if (error) {
                setError(
                    error.code === 'invalid_credentials'
                        ? 'Invalid email or password'
                        : 'Could not sign in. Please try again.'
                );
                setPassword('');
                alert(error.message)
            }
        }catch{
            setError('Network error. Check your connection and try again.');
            alert(error.message)
        }finally{
            setTryingAuth(false);
        }
    }
    return (
        <div className="bg-emerald-200 h-screen w-screen flex flex-col items-center justify-center">
            <h1 className="text-2xl font-bold text-emerald-800">INSURANCE TRACKER</h1>
            <form 
                className="mt-4 min-w-[300px] max-w-[400px] w-full bg-emerald-100 p-6 rounded-lg shadow-md"
                onSubmit={handleSubmit}
                >
                <FieldGroup>
                <Field>
                    <FieldLabel className="mb-1.5 font-medium text-xl" htmlFor="email">
                    Email
                    </FieldLabel>
                    <Input
                    className="w-full border border-emerald-500 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-state-900 focus:border-emerald-500"
                    id="email"
                    name="email"
                    type="email"
                    placeholder="user@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    />
                </Field>
                <Field>
                    <FieldLabel className="mb-1.5 font-medium text-xl" htmlFor="password">
                    Password
                    </FieldLabel>
                    <Input
                    className="w-full border border-emerald-500 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-state-900 focus:border-emerald-500"
                    id="password"
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    />
                </Field>
                </FieldGroup>
                <button
                type="submit"
                className="mt-4 w-full bg-emerald-500 text-white py-2 px-4 rounded-md hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-state-900 focus:ring-offset-2"
                disabled={tryingAuth}
                >
                Sign In
                </button>
            </form>
        </div>
    )
}