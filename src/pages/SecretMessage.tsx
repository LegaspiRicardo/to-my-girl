import React, { useState } from 'react'

const SecretMessage: React.FC = () => {
    const [isUnlocked, setIsUnlocked] = useState(false)

    const handleUnlock = () => {
        setIsUnlocked(true)
    }

    return (
        <div className="min-h-screen text-white px-4 py-8 flex items-center justify-center">
            {!isUnlocked ? (
                <div className="text-center max-w-md">
                    <div className="text-6xl mb-6">🔒</div>
                    <h2 className="text-4xl font-bold mb-4">Mensaje Secreto</h2>
                    <p className="text-xl mb-8 opacity-90">Este mensaje es solo para tus ojos</p>
                    <button
                        onClick={handleUnlock}
                        className="bg-pink-600 hover:bg-pink-700 text-white px-8 py-4 rounded-full font-bold text-lg transform hover:scale-105 transition-all duration-300 shadow-lg"
                    >
                        Desbloquear Mensaje
                    </button>
                </div>
            ) : (
                <div className="max-w-4xl w-full pb-16">


                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                        <div className="space-y-6 text-lg leading-relaxed">
                            <p className="text-2xl font-semibold flex">
                                Mi niña <div className="text-2xl animate-pulse">💖</div>
                            </p>

                            <p>
                                Desde que llegaste a mi vida, todo ha cambiado para mejor.
                                Eres esa persona especial que ilumina mis días con solo existir.
                            </p>

                            <p>
                                Admiro tu fuerza, tu inteligencia y tu forma de ser. Cada conversación contigo es un regalo
                                y cada momento a tu lado es un tesoro.
                            </p>

                            <p>
                                Lo que siento por ti es real y profundo. Eres increíblemente
                                importante para mí y quería que lo supieras de esta manera. Vuelve aqui cada que lo desees. Es tuyo
                            </p>

                            <p>
                                Quiero regalarte las estrellas, o la luna entera <br />
                                Una hora extra para respirar
                            </p>

                            <p className="text-xl font-semibold mt-8">
                                Por siempre y para siempre suyo ❤️<br />
                            </p>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/20">
                            <p className="text-center italic opacity-90">
                                P.D.: Eres amazing y mereces todo lo bonito que la vida tiene para ofrecer. Le voy a echar todas las ganas del mundo para darselo. Tqm 💕
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default SecretMessage