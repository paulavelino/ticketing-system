function Sidebar() {
    return (
        <aside className="w-64 min-h-screen bg-gray-900 text-white p-6">
            <h1 className="text-2xl font-bold mb-10">
                Ticketing System
            </h1>

            <nav className="space-y-2">
                <a
                    href="#"
                    className="block px-4 py-3 rounded-lg bg-blue-600 text-white"
                >
                    Dashboard
                </a>

                <a
                    href="#"
                    className="block px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800"
                >
                    Tickets
                </a>
            </nav>
        </aside>
    );
}

export default Sidebar;