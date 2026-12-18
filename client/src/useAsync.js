import { useEffect, useState } from 'react';
export function useAsync(asyncFn) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  useEffect(() => {
    let active = true;
    Promise.resolve().then(asyncFn).then(
      data => { if (active) setState({ data, loading: false, error: null }); },
      error => { if (active) setState({ data: null, loading: false, error }); }
    );
    return () => { active = false; };
  }, [asyncFn]);
  return state;
}
