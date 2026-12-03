import {useEffect, useState} from 'react';
import {supabase} from '../lib/supabaseClient';
import {AuthContext} from './authContext';
import { useNavigate } from 'react-router-dom';

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate()

    useEffect(()=>{
        const checkUser = async() => {
            const {data: {user}, error} = await supabase.auth.getUser();
            if (error) {
                console.error('Error fetching user:', error.message);
                setLoading(false);
            } else {
                setUser(user);
                setLoading(false);
                navigate(user ? '/' : '/login', {replace: true})
            }
        }
        checkUser();
    },[])

    const login = async (email, password) => {
        const {data, error} = await supabase.auth.signInWithPassword({email, password});
        if (error) return {error};
        setUser(data.user);
        return {error: null};
        // try{
        //     const {data, error} = await supabase.auth.signInWithPassword({email, password});
        //     if (error) return {error};
        //     setUser(data.user);
        //     // navigate('/')
        //     return {error: null};
        // }catch (error) {
        //     console.error('Error logging in:', error.message);
        //     setUser(null);
        // }finally {
        //     setLoading(false);
        // }
    }

    const logout = async () =>{
        try {
            const {error} = await supabase.auth.signOut()
            if (error) throw error;
            setUser(null);
            navigate("/login")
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