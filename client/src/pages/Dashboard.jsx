import { Link } from 'react-router-dom';

export default function Dashboard() {
    return (
        <div className="w-full">
            {/* Breadcrumb */}
            <ul className="breadcrumb bg-[#e5e5e5] px-4 py-2 text-sm text-[#434a54] mb-0 flex gap-2">
                <li><Link to="/">Home</Link></li>
                <li className="active text-gray-500">Dashboard</li>
            </ul>

            {/* Page Content Wrap */}
            <div className="p-[25px]">
                {/* Widgets Row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-5">
                    {/* Total Visitors */}
                    <div className="bg-white p-4 rounded shadow relative overflow-hidden h-[100px] flex flex-col justify-center">
                        <div className="text-lg font-semibold text-gray-700">Total Visitors</div>
                        <div className="text-xs text-gray-400">27/08/2014 15:23</div>
                        <div className="text-3xl font-bold text-blue-500">3,548</div>
                    </div>
                    {/* New Messages */}
                    <div className="bg-blue-500 hover:bg-blue-400 transition cursor-pointer text-white p-4 rounded shadow h-[100px] flex items-center gap-4">
                        <div className="text-4xl opacity-50"><span className="fa fa-envelope"></span></div>
                        <div>
                            <div className="text-3xl font-bold">48</div>
                            <div className="text-sm">New messages</div>
                            <div className="text-xs opacity-75">In your mailbox</div>
                        </div>
                    </div>
                    {/* Registered Users */}
                    <div className="bg-green-500 hover:bg-green-400 transition cursor-pointer text-white p-4 rounded shadow h-[100px] flex items-center gap-4">
                        <div className="text-4xl opacity-50"><span className="fa fa-user"></span></div>
                        <div>
                            <div className="text-3xl font-bold">375</div>
                            <div className="text-sm">Registred users</div>
                            <div className="text-xs opacity-75">On your website</div>
                        </div>
                    </div>
                    {/* Clock */}
                    <div className="bg-red-500 text-white p-4 rounded shadow h-[100px] flex flex-col justify-center relative">
                        <div className="text-4xl font-bold">00:00</div>
                        <div className="text-sm">Loading...</div>
                    </div>
                </div>

                {/* Sales Block & Map (Placeholder) */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    <div className="md:col-span-8">
                        <div className="bg-white rounded shadow">
                            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                                <div>
                                    <h3 className="text-lg font-semibold m-0">Sales</h3>
                                    <span className="text-xs text-gray-400">Sales activity by period you selected</span>
                                </div>
                            </div>
                            <div className="p-4 h-[300px]">
                                {/* Chart placeholder */}
                                <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-400">
                                    Chart Area
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="md:col-span-4">
                        <div className="bg-white rounded shadow">
                            <div className="p-4 border-b border-gray-100">
                                <h3 className="text-lg font-semibold m-0">Projects</h3>
                                <span className="text-xs text-gray-400">Projects activity</span>
                            </div>
                            <div className="p-0 overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="border-b">
                                            <th className="p-3 text-sm">Project</th>
                                            <th className="p-3 text-sm">Status</th>
                                            <th className="p-3 text-sm">Activity</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr className="border-b">
                                            <td className="p-3"><strong>Atlant</strong></td>
                                            <td className="p-3"><span className="bg-red-500 text-white text-xs px-2 py-1 rounded">Developing</span></td>
                                            <td className="p-3">85%</td>
                                        </tr>
                                        <tr className="border-b">
                                            <td className="p-3"><strong>Gemini</strong></td>
                                            <td className="p-3"><span className="bg-yellow-500 text-white text-xs px-2 py-1 rounded">Updating</span></td>
                                            <td className="p-3">40%</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
