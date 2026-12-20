import { useCallback, useEffect, useState } from 'react'
import getErrorMessage from '../utils/getErrorMessage'

// Runs an API call whenever `deps` change and tracks loading / error state.
//   const { data, loading, error, reload } = useFetch(() => getLeads(params), [params])
const useFetch = (fetcher, deps = []) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let ignore = false // stops an old, slow response from overwriting a newer one

    setLoading(true)
    setError('')

    fetcher()
      .then((result) => {
        if (!ignore) setData(result)
      })
      .catch((err) => {
        if (!ignore) setError(getErrorMessage(err))
      })
      .finally(() => {
        if (!ignore) setLoading(false)
      })

    return () => {
      ignore = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadKey])

  const reload = useCallback(() => setReloadKey((key) => key + 1), [])

  return { data, loading, error, reload }
}

export default useFetch
