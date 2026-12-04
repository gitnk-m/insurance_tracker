import {useEffect, useState} from 'react';
import {supabase} from '../lib/supabaseClient';
import {AuthContext} from './authContext';

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const {data: {subscription}} = supabase.auth.onAuthStateChange((event, session) => {
            setUser(session?.user ?? null);
            setLoading(false);
        });
        return () => subscription.unsubscribe();
    },[]);

    const login = async (email, password) => {
        const {data, error} = await supabase.auth.signInWithPassword({email, password});
        if (error) return {error};
        setUser(data.user);
        return {error: null};
    }

    const logout = async () =>{
        try {
            const {error} = await supabase.auth.signOut()
            if (error) throw error;
            setUser(null);
        }catch (error) {
            console.error('Error logging out:', error.message);
        }
    }

    return (
        <AuthContext.Provider value={{user, loading, login, logout}}>
            {children}
        </AuthContext.Provider>
    );
}