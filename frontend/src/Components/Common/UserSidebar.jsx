import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaChartBar, FaDesktop, FaUserLock } from "react-icons/fa";
import { BsMortarboardFill } from "react-icons/bs";
import { MdLogout } from "react-icons/md";
import { AuthContext } from '../Context/Auth';

const UserSidebar = () => {

    const { logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="card border-0 shadow-lg">
            <div className="card-body p-4">
                <ul className="list-unstyled mb-0">

                    <li className="mb-3">
                        <Link
                            to="/account/dashboard"
                            className="text-decoration-none text-dark d-flex align-items-center"
                        >
                            <FaChartBar size={16} className="me-2" />
                            Dashboard
                        </Link>
                    </li>

                    <li className="mb-3">
                        <Link
                            to="/account/my-learning"
                            className="text-decoration-none text-dark d-flex align-items-center"
                        >
                            <BsMortarboardFill size={16} className="me-2" />
                            My Learning
                        </Link>
                    </li>

                    <li className="mb-3">
                        <Link
                            to="/account/my-courses"
                            className="text-decoration-none text-dark d-flex align-items-center"
                        >
                            <FaDesktop size={16} className="me-2" />
                            My Courses
                        </Link>
                    </li>

                    <li className="mb-3">
                        <Link
                            to="/account/change-password"
                            className="text-decoration-none text-dark d-flex align-items-center"
                        >
                            <FaUserLock size={16} className="me-2" />
                            Change Password
                        </Link>
                    </li>

                    <li>
                        <Link
                            to="#"
                            onClick={handleLogout}
                            className="text-danger text-decoration-none d-flex align-items-center"
                        >
                            <MdLogout size={16} className="me-2" />
                            Logout
                        </Link>
                    </li>

                </ul>
            </div>
        </div>
    );
};

export default UserSidebar;