import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../Components/Header/Header';
import Heading from '../Components/Notices/Heading';
import ScrollToTop from '../Components/ScrollToTop/ScrollToTop';
import Footer from '../Components/Footer/Footer';

const Main = () => {
  return (
    
    <div className="flex flex-col min-h-screen">
      {/* Top Notice Scrolling Bar */}
      {/* This bar is fixed at the very top (top-0) */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-cyan-400 backdrop-blur-sm text-cyan-500 py-1 ">
        
        <Heading />
      </div>
      
<ScrollToTop />
      {/* Header Below Notice Bar */}
      {/* This header is fixed 8px (top-2, which is 8px) below the top,
          meaning it starts right after the Notices bar.
          A common height for the Notices bar with py-1 is around h-8 (32px).
          So, the Header's actual top position is likely around 32px.
          Let's assume the Notices bar is roughly h-8 (32px) tall.
          And the Header itself is, say, h-16 (64px) tall.
          Total fixed height = ~32px (Notices) + ~64px (Header) = ~96px.
          We need to add padding to the main content to push it down.
          A 'pt-24' (96px) or 'pt-28' (112px) would be appropriate.
          Let's try pt-28 to give a little extra buffer.
      */}
      <div className="fixed top-8 left-0 right-0 z-50"> {/* top-8 is 32px */}
        <Header />
      </div>

      {/* Main Content */}
    <ScrollToTop />
      <div className="flex-grow pt-28"> {/* <--- ADD THIS PADDING-TOP CLASS */}
        <Outlet />
      </div>

      <Footer></Footer>
    </div>
  );
};

export default Main;
