import { FaFacebook, FaInstagram, FaYoutube, FaTwitter } from "react-icons/fa";
function Landing() {
    return (
        <main id="page-header" className="h-screen ">
            <header className="h-1/10 flex justify-between px-5 text-white" style={{ backgroundColor: `rgb(0,0,0,0.8)` }}>
                <div className="flex gap-4 items-center">
                    <h1 className="text-3xl text-rose-600">Gamify</h1>
                    <h2>Home</h2>
                    <h2>Media</h2>
                    <h2>About</h2>
                </div>
                <div className="flex gap-4 items-center">
                    <h3>Follow Us</h3>
                    <FaFacebook size={22} color="blue" />
                    <FaInstagram size={22} color="pink" />
                    <FaYoutube size={22} color="red" />
                    <FaTwitter size={22} color="cyan" />
                </div>
            </header>
        </main>
    )
}

export default Landing