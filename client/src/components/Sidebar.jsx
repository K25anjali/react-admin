import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';


// Mock data for navigation
const navigation = [
    { title: 'Dashboard', icon: 'desktop', path: '/' },
    {
        title: 'Pages', icon: 'files-o', path: '#',
        children: [
            { title: 'Gallery', path: '/pages-gallery' },
            { title: 'Profile', path: '/pages-profile' },
        ]
    },
    { title: 'Layouts', icon: 'file-text-o', path: '#' },
];

export default function Sidebar() {
    const [openMenus, setOpenMenus] = useState({});
    const location = useLocation();

    const toggleMenu = (title) => {
        setOpenMenus(prev => ({
            ...prev,
            [title]: !prev[title]
        }));
    };

    return (
        <div className="w-[220px] bg-sidebar-bg min-h-screen fixed left-0 top-0 z-50 text-white flex flex-col transition-all duration-200">
            <ul className="w-full p-0 m-0 list-none">
                {/* Logo */}
                <li className="block w-full">
                    <Link to="/" className="block text-xl font-bold p-[15px] border-b border-[#2f3c48] bg-sidebar-bg hover:bg-sidebar-hover text-white no-underline">
                        ATLANT
                    </Link>
                </li>

                {/* Profile */}
                <li className="block w-full p-[10px] bg-[#1d252d] border-b border-[#2f3c48]">
                    <Link to="#" className="block mb-2">
                        <img src="/assets/images/users/avatar.jpg" alt="John Doe" className="rounded-full border-[3px] border-[rgba(255,255,255,0.1)] inline-block w-[50px] mr-2" />
                    </Link>
                    <div className="block text-white">
                        <div className="font-semibold text-sm">John Doe</div>
                        <div className="text-xs text-gray-400">Web Developer/Designer</div>
                    </div>
                </li>

                <li className="px-[10px] py-[10px] text-xs font-light text-gray-500 border-b border-[#2f3c48]">Navigation</li>

                {/* Menu Items */}
                {navigation.map((item) => (
                    <li key={item.title} className={clsx("block w-full relative", {
                        "active": location.pathname === item.path
                    })}>
                        <Link
                            to={item.path}
                            onClick={(e) => {
                                if (item.children) {
                                    e.preventDefault();
                                    toggleMenu(item.title);
                                }
                            }}
                            className={clsx(
                                "block w-full py-[15px] px-[15px] text-[13px] border-b border-[#2f3c48] no-underline transition-colors duration-200 flex items-center",
                                location.pathname === item.path ? "bg-sidebar-hover text-[#ffd559]" : "text-white hover:bg-sidebar-hover hover:text-[#ffd559]"
                            )}
                        >
                            {/* Icon placeholder (simple mapping or font-awesome class if included) */}
                            <span className={`fa fa-${item.icon} w-[20px] text-center mr-[10px] text-lg`}></span>
                            <span className="flex-1">{item.title}</span>
                        </Link>

                        {/* Submenu */}
                        {item.children && (
                            <ul className={clsx(
                                "bg-[#273541] overflow-hidden transition-all duration-200",
                                openMenus[item.title] ? "max-h-[1000px]" : "max-h-0"
                            )}>
                                {item.children.map(child => (
                                    <li key={child.title}>
                                        <Link to={child.path} className="block py-[12px] px-[10px] pl-[25px] text-gray-400 text-xs border-b-transparent hover:bg-[#23303b] hover:text-white">
                                            <span className="fa fa-caret-right mr-2"></span> {child.title}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
