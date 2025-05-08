import { useState } from "react";
import ApplicationLogo from "@/Components/ApplicationLogo";
import Dropdown from "@/Components/Dropdown";
import NavLink from "@/Components/NavLink";
import SideBar from "@/Components/SideBar";
import ResponsiveNavLink from "@/Components/ResponsiveNavLink";
import { Link, usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import { useEffect } from "react";
import { Atom, BlinkBlur, Commet, LifeLine, Slab, TrophySpin } from "react-loading-indicators";
import Footer from "@/Components/Footer";

export default function Authenticated({ user, header, children, products  }) {
    const { categories } = usePage().props;

    
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const alreadyLoaded = sessionStorage.getItem("alreadyLoaded");
      
        if (alreadyLoaded) {
          setLoading(false);
        } else {
          setLoading(true);
          const timer = setTimeout(() => {
            setLoading(false);
            sessionStorage.setItem("alreadyLoaded", "true");
          }, 1000);
      
          return () => clearTimeout(timer);
        }
      }, []);
      

    return (
        <div>
             {/* <Navbar user={user} /> */}
            {/* {header && (
                <header className="bg-white shadow">
                    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                        {header}
                    </div>
                </header>
            )} */}

{loading ? (
        // Loading Spinner
        <div className="d-flex justify-content-center align-items-center vh-100">

{/* <div className="spinner-grow" style={{width: "5rem", height: "5rem"}} role="status">
  <span className="visually-hidden">Loading...</span>
</div> */}
        {/* <BlinkBlur color="#0f0f0f" size="medium" text="" textColor="" /> */}
        {/* <LifeLine color="blue" size="medium" text="" textColor="" /> */}
        <Atom color="#0f0f0f" size="medium" text="Loading ..." textColor="#000000" />
        {/* <Commet color="#000000" size="medium" text="Loading ..." textColor="" /> */}
        {/* <TrophySpin color="#000000" size="medium" text="Loading ..." textColor="" /> */}
        {/* <Slab color="blue" size="medium" text="" textColor="" /> */}
        </div>
      ) : (

            <main>
                <div className="flex">
                    {/* <div className="bg-gray-200 w-64 h-screen">
                        <SideBar />
                    </div> */}

            <div className="navbar-fixed w-full fixed top-0 left-0 z-50">
                <Navbar user={user} />
            </div>

                    <div className="flex-1">
                        {/* {header && (
                            <header className="bg-white shadow">
                                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
                                    {header}
                                </div>
                            </header>
                        )} */}

                        <main>{children}</main>
                    </div>
                </div>
            </main>
      )}
    <Footer />
    
        </div>
    );
}

