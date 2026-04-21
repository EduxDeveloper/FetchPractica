import { Link } from 'react-router';

function Nav(){
    return(
        <nav className="flex items-center justify-between border-b border-slate-200 px-4 py-3 bg-gradient-to-r from-bue-500 to-blue-900 text-white">
            <h2 className="m-0 text-lg font-semibold text-white">React Fetching</h2>
            <div className="flex items-center gap-4 text-m">
                <Link to="/" className="hover:underline">
                    Home
                </Link>
                <Link to="/dragon" className="hover:underline">
                DragonBall
                </Link>
                <Link to="/rick" className="hover:underline">
                Rick and Morty
                </Link>
            </div>
        </nav>
    );
}

export default Nav;