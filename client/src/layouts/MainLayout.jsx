import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';

export default function MainLayout() {
    return (
        <div className="w-full flex">
            <Sidebar />
            <div className="flex-1 ml-[220px] bg-page-bg min-h-screen">
                <Header />
                <div className="mt-[50px] p-0 w-full relative">
                    <Outlet />
                </div>
            </div>
        </div>
    );
}
