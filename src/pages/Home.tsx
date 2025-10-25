import React from 'react'
import { Link } from 'react-router-dom'

const Home: React.FC = () => {
    return (
        <div className="min-h-screen flex items-center justify-center text-white px-4 relative overflow-hidden pt-20">
            <div className="text-center max-w-6xl w-full z-10 pb-32">

                {/* Welcome Message */}
                <div className="glass-card rounded-3xl p-8 mb-12 max-w-4xl mx-auto animate-slide-in-right">
                    <p className="text-xl md:text-xl lg:text-2xl leading-relaxed font-medium">
                        Si está viendo esto, es porque ha tocado mi corazón de una manera tan<span className='font-bold text-xl'> especial</span>.
                        ❤️
                    </p>
                </div>
                {/* Main Hero Section */}
                <div className="animate-fade-in-down mb-12 glass-card rounded-3xl p-8">

                    <p className="text-xl md:text-2xl lg:text-3xl mb-4 opacity-90 font-medium">
                        Por lo que hicé una página para mostrarle todo mi amor por usted <br /> <br /> Es momento de que sea suyo ❤️
                    </p>
                </div>



                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16 animate-fade-in-down">
                    <Link
                        to="/about-her"
                        className="group bg-white text-purple-600 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-pink-50 transform hover:-translate-y-2 transition-all duration-300 shadow-2xl hover:shadow-3xl flex items-center justify-center space-x-3"
                    >
                        <span>Descubrir Más</span>
                        <span className="group-hover:translate-x-1 transition-transform">✨</span>
                    </Link>

                </div>

                {/* Quick Navigation */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto animate-slide-in-right">
                    {[
                        { to: '/about-her', emoji: '👑', label: 'Mi Princesa' },
                        { to: '/my-feelings', emoji: '💖', label: 'Lo que siento' },
                        { to: '/memories', emoji: '📸', label: 'Recuerdos' },
                        { to: '/secret-message', emoji: '🔒', label: 'Secreto' }
                    ].map((item, index) => (
                        <Link
                            key={index}
                            to={item.to}
                            className="glass-effect rounded-xl p-4 text-center hover:scale-105 hover:bg-white/20 transition-all duration-300 group"
                        >
                            <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">
                                {item.emoji}
                            </div>
                            <div className="text-sm font-semibold">{item.label}</div>
                        </Link>
                    ))}
                </div>

                {/*       <Link
                    to="/secret-message"
                    className="group border-2 border-white text-white px-10 mt-32 py-5 rounded-2xl font-bold text-xl hover:bg-white hover:text-purple-600 transform hover:-translate-y-2 transition-all duration-300 shadow-2xl hover:shadow-3xl flex items-center justify-center space-x-3"
                >
                    <span>Mensaje Especial</span>
                    <span className="group-hover:scale-110 transition-transform">💌</span>
                </Link>*/}
            </div>

            {/* Floating hearts animation */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                {Array.from({ length: 20 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute animate-float text-2xl opacity-70"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${i * 0.3}s`,
                            animationDuration: `${8 + Math.random() * 4}s`,
                            fontSize: `${1 + Math.random() * 1.5}rem`
                        }}
                    >
                        {['❤️', '💖', '💕', '💗', '💓'][Math.floor(Math.random() * 5)]}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Home