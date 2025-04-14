import '@/styles/globals.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Layout from '@/components/Layout';
import { SWRConfig } from 'swr';
import RouteGuard from '@/components/RouteGuard';

export default function App({ Component, pageProps }) {
  return (
    <SWRConfig value={{
      fetcher: async url => {
        const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}${url}`, {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        });

        if (!res.ok) {
          const error = new Error('An error occurred while fetching the data.');
          try {
            error.info = await res.json();
          } catch (e) {
            error.info = { message: 'Unable to parse error response' };
          }
          error.status = res.status;
          throw error;
        }

        return res.json();
      }
    }}>
      <RouteGuard> {}
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </RouteGuard>
    </SWRConfig>
  );
}
