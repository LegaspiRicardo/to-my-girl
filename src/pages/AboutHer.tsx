import React from 'react'

const AboutHer: React.FC = () => {
    const qualities = [
        { emoji: "😊", text: "Su sonrisa que ilumina mi día" },
        { emoji: "🌟", text: "Su forma de ver la vida" },
        { emoji: "😂", text: "Su increible sentido del humor " },
        { emoji: "💪", text: "Su fuerza interior. ADMIRABLE" },
        { emoji: "👂", text: "Su manera de escucharme" },
        { emoji: "⚡", text: "Su energía contagiosa" },
        { emoji: "💎", text: "Su autenticidad y transparencia" },
        { emoji: "🦋", text: "La forma en que inspirar a otros" },
        { emoji: "👀", text: "Sus OJOOOOOS. Ojazooos *-*" }
    ]

    return (
        <div className="min-h-screen text-white px-4 py-8 pt-12 pb-32">
            <div className="text-center mb-16 animate-fade-in-down">
                <h1 className="text-5xl md:text-7xl font-bold mb-6  bg-gradient-to-r from-white to-pink-200 bg-clip-text text-transparent">
                    Lo que me encanta de Fernanda:
                </h1>
                <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
                    Solo unas cuantas de las millones de razones por las que se ha convertido en mi persona favorita
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-16">
                {qualities.map((quality, index) => (
                    <div
                        key={index}
                        className="glass-card rounded-2xl p-6 hover:scale-105 transition-all duration-300 group animate-fade-in-down"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                            {quality.emoji}
                        </div>
                        <p className="text-lg font-semibold leading-relaxed">{quality.text}</p>
                    </div>
                ))}
            </div>

            <div className="text-center max-w-4xl mx-auto glass-card rounded-3xl p-8 animate-slide-in-right">

                <p className="text-xl md:text-2xl leading-relaxed">
                    Cada día que pasa, descubro algo nuevo que me hace admirarte más. <br /> <br />
                    Agradezco mucho a la vida por tener la suerte
                    de poder coincidir con usted.
                </p>
            </div>
        </div>
    )
}

export default AboutHer