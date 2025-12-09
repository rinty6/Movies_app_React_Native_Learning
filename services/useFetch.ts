//fetch Movies
import { useState, useEffect } from "react";


// T stands for the type of data being fetched
// if you fetch a list of movies, T would be Movie[]
// if you fetch a single movie, T would be Movie
// It makes this hook reusable for different data types
const useFetch = <T>(fetchFuntion: () => Promise<T>, autoFetch = true) => {
    const[data, setData] = useState<T | null>(null);
    const[loading, setLoading] = useState(false);
    const[error, setError] = useState<Error | null>(null);

    const fetchData = async () => {
        try {
            setLoading(true); // 1. Set loading to true before starting the fetch
            setError(null); // 2. Clear previous errors

            const result = await fetchFuntion(); // wait for the fetch function to complete

            setData(result); // 3. Success? yes, store the data
        } catch (error) {
            // ts ignore
            setError(error instanceof Error ? error : new Error('An unknown error occurred'));
        } finally {
            setLoading(false); // 4. Turn off spinner (whether we succeeded OR failed)
        }
    }

    const reset = () => {
     setData(null);
     setError(null);
     setLoading(false);
    };

    useEffect(() => {
        if (autoFetch) {
            fetchData();
        }
    }, []) // empty deps array means this runs once when component mounts

    return {data, loading, error, refetch: fetchData, reset};
}

export default useFetch;

