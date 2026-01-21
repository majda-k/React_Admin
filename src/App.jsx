import * as React from 'react';
import {createTheme, styled, ThemeProvider } from '@mui/material/styles';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import TopBar from './Components/TopBar';
import SideBar from './Components/SideBar';
import {theme} from "../src/Theme/theme"
import { Route, Routes } from 'react-router-dom';
import Dashboard from './Page/Dashboard/Dashboard';
import Bar from './Page/Bar/Bar';
import Calendar from './Page/Calendar/Calendar';
import Contact from './Page/Contact/Contact';
import Faq from './Page/Faq/Faq';
import Invoice from './Page/Invoice/Invoice';
import Line from './Page/Line/Line';
import Pie from './Page/Pie/Pie';
import Profile from './Page/Profile/Profile';
import Team from './Page/Team/Team';
import Geography from './Page/Geography/Geography';


const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'flex-end',
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));




export default function MiniDrawer() {
const [mode , setMode] = React.useState("light")
  const [open, setOpen] = React.useState(false);

  const handleDrawerOpen = () => {
    setOpen(true);
  };

  const handleDrawerClose = () => {
    setOpen(false);
  };


 const theme = React.useMemo(()=> 
  createTheme({
    palette:{
      // @ts-ignore
      mode : mode,
      ochre :{
        main: '#E3D026',
        // light: '#E9DB5D',
        dark: '#A29415',
        contrastText: '#242105',
      }
    }
   }),
   [mode]
 ) 
  return (
    <ThemeProvider theme={theme} >
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      <TopBar open={open} handleDrawerOpen={handleDrawerOpen} setMode={setMode} />

      <SideBar open={open} handleDrawerOpen={handleDrawerOpen} setMode={setMode} />

     
        <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
          <DrawerHeader />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/team" element={<Team />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/invoice" element={<Invoice />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/calendar" element={<Calendar />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/bar" element={<Bar />} />
            <Route path="/pie" element={<Pie />} />
            <Route path="/line" element={<Line />} />
            <Route path="/geography" element={<Geography />} />
          </Routes>
        </Box>
      
    </Box>
    </ThemeProvider>
  );
}
