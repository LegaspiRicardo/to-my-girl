import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navigation: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)
    const location = useLocation()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinkClass = (path: string) =>
        `px-6 py-3 rounded-xl transition-all duration-300 font-semibold text-lg ${location.pathname === path
            ? 'bg-white text-purple-600 shadow-lg transform scale-105'
            : 'text-white hover:bg-white/20 hover:scale-105'
        }`

    const mobileNavLinkClass = (path: string) =>
        `block px-6 py-4 text-lg font-semibold transition-all duration-300 border-b border-white/10 ${location.pathname === path
            ? 'bg-white/20 text-white'
            : 'text-white hover:bg-white/10'
        }`

    return (
        <>
            <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-effect py-2' : 'bg-transparent py-4'
                }`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center">
                        {/* Logo */}
                        <Link
                            to="/"
                            className="text-2xl font-bold text-white hover:text-pink-200 transition-colors flex items-center space-x-2"
                        >
                            <span>Pa' Mi Nena</span>
                                                        <span className="text-3xl">💖</span>
                        </Link>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex space-x-2">
                            <Link to="/" className={navLinkClass('/')}>
                                Inicio
                            </Link>
                            <Link to="/about-her" className={navLinkClass('/about-her')}>
                                Sobre Ella
                            </Link>
                            <Link to="/my-feelings" className={navLinkClass('/my-feelings')}>
                                Mis Sentimientos
                            </Link>
                            <Link to="/memories" className={navLinkClass('/memories')}>
                                Recuerdos
                            </Link>
                            <Link to="/secret-message" className={navLinkClass('/secret-message')}>
                                Mensaje Secreto
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden text-white p-2 rounded-lg hover:bg-white/20 transition-colors"
                        >
                            <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                                <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-1' : ''
                                    }`}></span>
                                <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'
                                    }`}></span>
                                <span className={`block h-0.5 w-6 bg-white transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-1' : ''
                                    }`}></span>
                            </div>
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <div className={`md:hidden transition-all duration-500 overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                    }`}>
                    <div className="glass-effect mt-4 rounded-2xl mx-4 border border-white/20">
                        <div className="py-2">
                            <Link to="/" className={mobileNavLinkClass('/')} onClick={() => setIsMenuOpen(false)}>
                                Inicio
                            </Link>
                            <Link to="/about-her" className={mobileNavLinkClass('/about-her')} onClick={() => setIsMenuOpen(false)}>
                                Sobre Ella
                            </Link>
                            <Link to="/my-feelings" className={mobileNavLinkClass('/my-feelings')} onClick={() => setIsMenuOpen(false)}>
                                Mis Sentimientos
                            </Link>
                            <Link to="/memories" className={mobileNavLinkClass('/memories')} onClick={() => setIsMenuOpen(false)}>
                                Recuerdos
                            </Link>
                            <Link to="/secret-message" className={mobileNavLinkClass('/secret-message')} onClick={() => setIsMenuOpen(false)}>
                                Mensaje Secreto
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Overlay for mobile menu */}
            {isMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 md:hidden"
                    onClick={() => setIsMenuOpen(false)}
                ></div>
            )}
        </>
    )
}

export default Navigation