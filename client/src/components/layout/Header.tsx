function Header() {
    return (
        <header className="h-20 bg-white border-b border-gray-200 flex items-center justify-between px-8">
            <div>
                <h2 className="text-xl font-semibold text-gray-800">
                    Dashboard
                </h2>
                <p className="text-sm text-gray-500">
                    Manage and track your support tickets
                </p>
            </div>

            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold">
                    A
                </div>

                <div>
                    <p className="text-sm font-medium text-gray-800">
                        Admin
                    </p>
                    <p className="text-xs text-gray-500">
                        Administrator
                    </p>
                </div>
            </div>
        </header>
    );
}

export default Header;