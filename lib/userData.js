
export async function getFavourites() {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  
    const res = await fetch('/api/user/favourites', {
      headers: {
        'Authorization': `Bearer ${token}`, 
      },
    });
  
    if (!res.ok) {
      throw new Error('Failed to fetch favourites');
    }
  
    const data = await res.json();
    return data;  
  }
  
  export async function getHistory() {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  
    const res = await fetch('/api/user/history', {
      headers: {
        'Authorization': `Bearer ${token}`,  
      },
    });
  
    if (!res.ok) {
      throw new Error('Failed to fetch history');
    }
  
    const data = await res.json();
    return data;
  }
  