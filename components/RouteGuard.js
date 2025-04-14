// components/RouteGuard.js
import { useRouter } from 'next/router';
import { useEffect } from 'react';
import { useAtom } from 'jotai';
import { favouritesAtom, searchHistoryAtom } from '@/store';
import { getFavourites, getHistory } from '@/lib/userData';

const PUBLIC_PATHS = ['/login', '/register']; 

export default function RouteGuard({ children }) {
  const [favouritesList, setFavouritesList] = useAtom(favouritesAtom);
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const isPublicPath = PUBLIC_PATHS.includes(router.pathname);

    if (!token && !isPublicPath) {
      router.push('/login'); 
    } else {
      if (token) {
        updateAtoms(); 
      }
    }
  }, [router.pathname]);


  async function updateAtoms() {
    try {
      const favourites = await getFavourites();
      const history = await getHistory();
      setFavouritesList(favourites);
      setSearchHistory(history);
    } catch (error) {
      console.error("Failed to update atoms", error);
    }
  }

  return children; 
}
