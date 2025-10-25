import React from 'react'

const MyFeelings: React.FC = () => {
    const feelings = [
        {
            title: "Felicidad",
            description: "Contigo, la vida se siente como la mejor versión de sí misma",
            emoji: "😊"
        },
        {
            title: "Admiración",
            description: "Te admiro por la persona tan increíble que eres y el amor que das a los demas. Eres muy FUERTE",
            emoji: "🌟"
        },
        {
            title: "Paz",
            description: "Contigo me lleno de calma, como si todo encajara perfectamente.",
            emoji: "🕊️"
        },
        {
            title: "Emoción",
            description: "Cada mensaje tuyo, cada llamada, me llena de energía.",
            emoji: "🎉"
        },
        {
            title: "Conexión",
            description: "Lo más valioso... Una conexión impresionante.",
            emoji: "💫"
        }
    ]

    return (
        <div className="min-h-screen text-white px-4 py-8 pb-32">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                    Lo que Siento por Ti 💖
                </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
                {feelings.map((feeling, index) => (
                    <div
                        key={index}
                        className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 transform hover:-translate-y-2 text-center"
                    >
                        <div className="text-4xl mb-4">{feeling.emoji}</div>
                        <h3 className="text-2xl font-bold mb-3">{feeling.title}</h3>
                        <p className="text-lg leading-relaxed">{feeling.description}</p>
                    </div>
                ))}
            </div>

            <div className="text-center max-w-4xl mx-auto bg-zinc-300/20 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <p className="text-xl font-bold leading-relaxed">
                    Eres alguien especial que ha llegado a mi vida y ha cambiado todo para mejor.
                    Cada sentimiento que experimento contigo es genuino y viene desde lo más profundo de mi corazón.
                </p>
            </div>
            <div className="text-center max-w-4xl mx-auto bg-zinc-300/20 backdrop-blur-lg rounded-2xl p-8 border mt-8 border-white/20">
                <p className="text-xl font-bold leading-relaxed">
                    Te quiero mucho 💖
                </p>
            </div>
        </div>
    )
}

export default MyFeelings