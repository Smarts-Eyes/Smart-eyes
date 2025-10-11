import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { Video } from './Pages/Videos.tsx';
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { Students } from './Pages/Students.tsx';


const router = createBrowserRouter([
  { path: "/", element: <App />, errorElement: <div>Error</div> },
  { path: "/videos", element: <Video /> },
  { path:"/students", element:<Students/>}
])
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <RouterProvider router={router} />
)
