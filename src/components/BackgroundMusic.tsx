import React, { useState, useEffect, useRef } from 'react';

const BackgroundMusic: React.FC = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        // Crear el elemento de audio
        audioRef.current = new Audio();
        audioRef.current.src = '/music/remixhp.mp3'; // Ruta de tu música
        audioRef.current.loop = true;
        audioRef.current.volume = 0.3; // Volumen al 30%

        // Intentar reproducir automáticamente (puede requerir interacción del usuario)
        const playAudio = async () => {
            try {
                await audioRef.current?.play();
                setIsPlaying(true);
            } catch (error) {
                console.log('La reproducción automática fue bloqueada. El usuario debe interactuar primero.');
                setIsPlaying(false);
            }
        };

        playAudio();

        // Limpiar al desmontar
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        };
    }, []);

    const togglePlay = async () => {
        if (!audioRef.current) return;

        try {
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                await audioRef.current.play();
                setIsPlaying(true);
            }
        } catch (error) {
            console.error('Error al controlar la música:', error);
        }
    };

    const toggleMute = () => {
        if (!audioRef.current) return;

        audioRef.current.muted = !isMuted;
        setIsMuted(!isMuted);
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 flex items-center space-x-2">
            {/* Botón de play/pause */}
            <button
                onClick={togglePlay}
                className="glass-effect rounded-full p-3 text-white hover:scale-110 transition-all duration-300"
                title={isPlaying ? 'Pausar música' : 'Reproducir música'}
            >
                {isPlaying ? '⏸️' : '▶️'}
            </button>

            {/* Botón de mute/unmute */}
            <button
                onClick={toggleMute}
                className="glass-effect rounded-full p-3 text-white hover:scale-110 transition-all duration-300"
                title={isMuted ? 'Activar sonido' : 'Silenciar'}
            >
                {isMuted ? '🔇' : '🔊'}
            </button>

            {/* Indicador de estado */}
            <div className="glass-effect rounded-full px-3 py-1 text-white text-sm">
                {isPlaying ? 'Música ON' : 'Música OFF'}
            </div>
        </div>
    );
};

export default BackgroundMusic;