import { useEffect, useState } from 'react'

export function useApi(fetcher) {
    const [data, setData] = useState(null)
    const [error, setError] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        let cancelled = false
        fetcher()
            .then((d) => !cancelled && setData(d))
            .catch((e) => !cancelled && setError(e.message))
            .finally(() => !cancelled && setLoading(false))
        return () => { cancelled = true }
    }, []) // eslint-disable-line

    return { data, error, loading }
}