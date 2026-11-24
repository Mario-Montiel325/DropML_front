import { useEffect, useState } from 'react';
import { CLAVE_TOKEN } from './api';

export function useHaySesion() {
  const [haySesion, setHaySesion] = useState(false);

  useEffect(() => {
    
      setHaySesion(Boolean(sessionStorage.getItem(CLAVE_TOKEN)));
    
  }, []);

  return haySesion;
}