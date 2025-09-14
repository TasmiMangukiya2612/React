import { Link, NavLink } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-white border-y">
            <div className="mx-auto w-full max-w-screen-xl p-4 py-6 lg:py-8">
                <div className="md:flex md:justify-between">
                    <div className="mb-6 md:mb-0">
                        <Link to="/" className="flex items-center">
                            <img
                                src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
                                className="mr-3 h-16"
                                alt="Logo"/>
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
                        
                        {/* Resources */}
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">Resources</h2>
                            <ul className="font-medium">
                                <li className="mb-4">
                                    <NavLink 
                                        to="/" 
                                        className={({ isActive }) =>
                                            `hover:text-orange-700 ${isActive ? "text-orange-700" : "text-gray-500"}`
                                        }>
                                        Home
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to="/about" 
                                        className={({ isActive }) =>
                                            `hover:text-orange-700 ${isActive ? "text-orange-700" : "text-gray-500"}`
                                        }>
                                        About
                                    </NavLink>
                                </li>
                            </ul>
                        </div>

                        {/* Follow Us */}
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">Follow us</h2>
                            <ul className="font-medium">
                                <li className="mb-4">
                                    <a
                                        href="https://github.com/tasmimangukiya"
                                        className="text-gray-500 hover:text-orange-700"
                                        target="_blank"
                                        rel="noreferrer">
                                        Github
                                    </a>
                                </li>
                                <li>
                                    <NavLink 
                                        to="/discord" 
                                        className={({ isActive }) =>
                                            `hover:text-orange-700 ${isActive ? "text-orange-700" : "text-gray-500"}`
                                        }>
                                        Discord
                                    </NavLink>
                                </li>
                            </ul>
                        </div>

                        {/* Legal */}
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">Legal</h2>
                            <ul className="font-medium">
                                <li className="mb-4">
                                    <NavLink 
                                        to="/privacy" 
                                        className={({ isActive }) =>
                                            `hover:text-orange-700 ${isActive ? "text-orange-700" : "text-gray-500"}`
                                        }>
                                        Privacy Policy
                                    </NavLink>
                                </li>
                                <li>
                                    <NavLink 
                                        to="/terms" 
                                        className={({ isActive }) =>
                                            `hover:text-orange-700 ${isActive ? "text-orange-700" : "text-gray-500"}`
                                        }>
                                        Terms & Conditions
                                    </NavLink>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
                
                <hr className="my-6 border-gray-200 sm:mx-auto lg:my-8" />
                
                <div className="sm:flex sm:items-center sm:justify-between">
                    <span className="text-sm text-gray-500 sm:text-center">
                        © 2023 <a href="https://hiteshchoudhary.com/" className="hover:text-orange-700">tasmimangukiya</a>. All Rights Reserved.
                    </span>
                </div>
            </div>
        </footer>
    );
}
