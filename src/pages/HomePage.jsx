import {useAuth} from '../auth/useAuth';
import {supabase} from '../lib/supabaseClient';
import {useEffect, useState} from 'react';

export default function HomePage() {
    const {user, loading, logout} = useAuth();
    const [data, setData] = useState(null);

    useEffect(() =>{
        const fetchData = async () =>{
            const {data, error} = await supabase.from('follow_up_statuses').select('*');
            if (error) {
                console.error('Error fetching data:', error.message);
            } else {
                setData(data);
            }
        }
        if (user) fetchData();
    },[user]);
    return (
        <div>
            <p>Hi, Welcome</p>
            <button onClick={logout}>Logout</button>
            {loading && <p>Loading...</p>}
            {data && <p>Data: {JSON.stringify(data)}</p>}
        </div>
    )
}