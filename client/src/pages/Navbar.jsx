import React from 'react'
import logo from '../assets/logo.png'
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { logout } from '../slices/auth/authSlice';

const Navbar = () => {

    const navigate = useNavigate();
    const handleLogin = () => {
        const isLoggedIn = false;
        if (isLoggedIn) {

        } else {
            navigate("/login");
        }
    }
    const [menuOpen, setMenuOpen] = React.useState(false);
    const dispatch = useDispatch();
    const { isAuthenticated, isPremium, user } = useSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logout());
    }

    return (
        <div>
            <nav className="flex items-center justify-between w-full px-8 md:px-16 py-2">

                {/* LEFT - Logo */}
                <div className="flex items-center">
                    <Link to="/">
                        <img src={logo} alt="SkillSift" className="h-12 p-1 w-auto object-contain" />
                    </Link>
                </div>

                {/* CENTER - Main Menu */}
                <div className="hidden md:flex items-center gap-10 absolute left-1/2 transform -translate-x-1/2 text-sm font-medium text-neutral-800">
                    <Link to="/" className="hover:text-green-500 transition">
                        Home
                    </Link>

                    <button
                        onClick={() =>
                            document.getElementById("about-us")?.scrollIntoView({ behavior: "smooth" })
                        }
                        className="hover:text-green-500 transition"
                    >
                        Services
                    </button>

                    <Link to="/pricing" className="hover:text-green-500 transition">
                        Pricing
                    </Link>

                    {isAuthenticated && (
                        <Link to="/dashboard" className="hover:text-green-500 transition">
                            Dashboard
                        </Link>
                    )}
                </div>

                {/* RIGHT - User Section */}
                <div className="hidden md:flex items-center gap-4">

                    {!isAuthenticated ? (
                        <>
                            <Link to="/login" className="hover:text-green-500 text-sm cursor-pointer">
                                Login
                            </Link>

                            <Link
                                to="/signup"
                                className="bg-green-500 text-white px-4 py-1.5 rounded-full text-sm cursor-pointer"
                            >
                                Signup
                            </Link>
                        </>
                    ) : (
                        <>
                            <span className="text-sm text-neutral-600">
                                Hi, {user?.name || "User"}
                            </span>

                            {isPremium && (
                                <span className="bg-yellow-400 text-black text-xs px-2 py-1 rounded-full">
                                    Premium
                                </span>
                            )}

                            <button
                                onClick={handleLogout}
                                className="bg-green-500 text-white px-4 py-1.5 rounded-full text-sm cursor-pointer"
                            >
                                Logout
                            </button>
                        </>
                    )}
                </div>

            </nav>

        </div>
    )
}

export default Navbar
