import Tickets from './pages/Tickets';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';

function App() {
    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar />

            <div className="flex-1">
                <Header />

                <main className="p-8">
                    <Tickets />
                </main>
            </div>
        </div>
    );
}

export default App;