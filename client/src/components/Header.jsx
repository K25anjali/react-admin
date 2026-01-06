import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="h-[50px] bg-sidebar-bg w-full fixed top-0 left-[220px] z-40 pr-[220px]">
            <ul className="list-none m-0 p-0 w-full h-full flex items-center">
                <li className="float-left">
                    <button className="w-[50px] h-[50px] text-white hover:bg-sidebar-hover flex items-center justify-center">
                        <span className="fa fa-dedent"></span>
                    </button>
                </li>
                <li className="float-left p-[10px]">
                    <div className="relative">
                        <span className="fa fa-search absolute left-[5px] top-[8px] text-white"></span>
                        <input type="text" placeholder="Search..." className="bg-transparent border-none text-white pl-[25px] w-[150px] focus:w-[200px] transition-all outline-none" />
                    </div>
                </li>
                {user && (
                    <li className="ml-auto px-4 text-white text-sm">
                        <span className="mr-2">{user.name}</span>
                        <span className="text-gray-400">({user.email})</span>
                    </li>
                )}
                <li className="h-full">
                    <button 
                        onClick={handleLogout}
                        className="w-[50px] h-[50px] text-white hover:bg-sidebar-hover flex items-center justify-center"
                        title="Logout"
                    >
                        <span className="fa fa-sign-out"></span>
                    </button>
                </li>
            </ul>
        </div>
    );
}
