import { useState, useEffect } from 'react';

export default function useUsers() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch users logic
        setLoading(false);
    }, []);

    return { users, loading };
}
