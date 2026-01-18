import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import {
  RouterProvider,
} from "react-router-dom";
import { router } from './Routes/Routes';
import { UserProvider } from './Providers/UserProvider'; // <--- UNCOMMENT AND USE UserProvider
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <UserProvider> {/* <--- UNCOMMENT THIS */}
        <RouterProvider router={router} />
      </UserProvider> {/* <--- UNCOMMENT THIS */}
    </QueryClientProvider>
  </React.StrictMode>,
)