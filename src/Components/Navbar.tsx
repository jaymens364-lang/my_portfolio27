import { navLinks, profile } from "../data";

export default function Navbar(){
    return(
        <header>
            <div className="wrap">
                <a className="logo" href="#top"><span>{profile.name}</span></a>
                <nav> {navLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
                ))}

               </nav>

            </div>
        </header>
    );
}
