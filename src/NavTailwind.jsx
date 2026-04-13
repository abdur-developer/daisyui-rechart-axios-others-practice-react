import { useState } from "react";

function NavTailwind() {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <nav className="bg-cyan-900 flex justify-between p-2 items-center">
            <div className="logo font-extrabold">Daisy and Recharts</div>
            <button className="block md:hidden w-10 h-10" onClick={() => setIsOpen(!isOpen)}>
                <img src="menu.png" />
            </button>
            {/* absolute -top-10 */}
            <ul className={`flex gap-3 items-center 
                ${isOpen ? "top-14" : "-top-44"} 
                absolute md:static bg-cyan-900 rounded-b-2xl z-10 px-12 pb-5 right-12 flex-col md:flex-row duration-1000`}>
                <li><a href="#">Home</a></li>
                <li><a href="#">Contact</a></li>
                <li><a href="#">About us</a></li>
                <li className="btn btn-success"><a href="#">Login</a></li>
            </ul>

        </nav>
    );
}

export default NavTailwind;