import {useEffect, useState} from 'react';
import {supabase} from '../lib/supabaseClient';
import {AuthContext} from './authContext';

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        const checkUser = async() => {
            const {data: {user}, error} = await supabase.auth.getUser();
            if (error) {
                console.error('Error fetching user:', error.message);
                setLoading(false);
            } else {
                console.log(user)
                setUser(user);
                setLoading(false);
            }
        }
        checkUser();
    },[])

    const login = async (email, password) => {
        try{
            const {data, error} = await supabase.auth.signInWithPassword({email, password});
            if (error) throw error;
            setUser(data.user);
        }catch (error) {
            console.error('Error logging in:', error.message);
        }finally {
            setUser(null);
            setLoading(false);
        }
    }

    const logout = async () =>{
        try {
            const {error} = await supabase.auth.signOut()
            if (error) throw error;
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