import { useEffect, useState } from "react";

function useFetch(api: string) {
    const [data, setData] = useState<any>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<any | null>(null);

    useEffect(() => {

        async function getData() {
            setLoading(true);
            setError(null)
            try {
                const a = await fetch(api);
                const b = await a.json();
                setData(b.data);
            }
            catch (error: any) {
                setError(error)
            }
            finally {
                setLoading(false);
            }
        }
        getData();
    }, [api]);

    return { data, loading, error };
}

export default useFetch;