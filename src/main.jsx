import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, createBrowserRouter } from 'react-router-dom';
import Dashboard from './Page/Dashboard/Dashboard';
import Team from './Page/Team/Team';
import Contact from './Page/Contact/Contact';
import Invoice from './Page/Invoice/Invoice';
import Profile from './Page/Profile/Profile';
import Calendar from './Page/Calendar/Calendar';
import Faq from './Page/Faq/Faq';
import Bar from './Page/Bar/Bar';
import Pie from './Page/Pie/Pie';
import Line from './Page/Line/Line';
import Geography from './Page/Geography/Geography';


const router = createBrowserRouter([
  { path: "/", element: <Dashboard/> },
  { path: "team", element: <Team/> },
  { path: "contact", element: <Contact/> },
  { path: "invoice", element: <Invoice/> },
  { path: "profile", element: <Profile/> },
  { path: "calendar", element: <Calendar/> },
  { path: "faq", element: <Faq/> },
  { path: "bar", element: <Bar/> },
  { path: "pie", element: <Pie/> },
  { path: "line", element: <Line/> },
  { path: "geography", element: <Geography/> },
]);

createRoot(document.getElementById('root')).render(
 < BrowserRouter router={router}>
      <App />
  </BrowserRouter>,
)
