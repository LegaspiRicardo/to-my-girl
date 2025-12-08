import React, { useState } from 'react'

const Memories: React.FC = () => {
    const [selectedMemory, setSelectedMemory] = useState<number | null>(null)

    const memories = [
        {
            title: "Su primer 'Holi :)'",
            description: "Maravillosa la conexión que tuvimos. Como si nos conociéramos de toda la vida.",
            date: "26/12/24",
            image: "/images/holi.jpg"
        },
        {
            title: "'Ya la miré 👀'",
            description: "Ese momento quedó grabado en mi memoria para siempre, se veía tan hermosa de verde",
            date: "4/01/25",
            image: "/images/first.jpg"
        },
        {
            title: "Nuestro primer beso",
            description: "Su risita burlona. Usted iba con toda la intención jajaja",
            date: "24/01/25",
            image: "/images/date.jpg"
        },
        {
            title: "Su cumplee",
            description: "Super bonita que se veía. Y primer encuentro con los suegros",
            date: "22/03/25",
            image: "/images/sucumple.jpg"
        },
        {
            title: "Museo de miedoozzz",
            description: "Cita tenebrosisima en el centro de GDL",
            date: "21/06/25",
            image: "/images/museo.jpg"
        },
        {
            title: "Mazamitlazo",
            description: "Nuestro primer viaje juntos",
            date: "18/05/25",
            image: "/images/mazamitla.jpg"
        },

        {
            title: "Sus primeras flores",
            description: "Mi princesa va a recibir muchas muchas muchas más",
            date: "27/11/25",
            image: "/images/flores.jpg"
        },

        {
            title: "Halloween prron",
            description: "Los más tenebrosos y protagonista de la noche",
            date: "31/10/25",
            image: "/images/halloween.jpg"
        },


        {
            title: "Disque la primera vez que dormimos juntos",
            description: "Aún no se logra xd, pero segun el señorito yaa",
            date: "6/11/25",
            image: "/images/pijamada.jpg"
        },

        {
            title: "Mi cumplee",
            description: "De los mejores dias del año a su lado ;)",
            date: "8/09/25",
            image: "/images/micumple.jpg"
        },
        {
            title: "Visita Hospicio",
            description: "Por más idas a museos juntos",
            date: "12/04/25",
            image: "/images/hospicio.jpg"
        },
        {
            title: "San Juan Cosalazo",
            description: "Hay que volver a iiir, muy top a su lado",
            date: "31/05/25",
            image: "/images/joco.jpg"
        },
    ]

    return (
        <div className="min-h-screen text-white px-4 py-8 pt-8 pb-32">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-6xl font-bold mb-4">
                    Nuestra Historia Juntos
                </h1>
                <p className="text-xl opacity-90">
                    Momentos que llevo en mi corazón
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-12">
                {memories.map((memory, index) => (
                    <div
                        key={index}
                        className={`bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20 transition-all duration-300 cursor-pointer ${selectedMemory === index
                            ? 'md:col-span-2 transform scale-105'
                            : 'hover:bg-white/15 hover:-translate-y-2'
                            }`}
                        onClick={() => setSelectedMemory(selectedMemory === index ? null : index)}
                    >
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-2xl font-bold">{memory.title}</h3>
                            <span className="text-pink-300 bg-pink-500/20 px-3 py-1 rounded-full text-sm">
                                {memory.date}
                            </span>
                        </div>
                        <p className="text-lg mb-4">{memory.description}</p>
                        <div className="text-center  bg-black/20 rounded-xl">
                            <img
                                src={memory.image}
                                alt={memory.title}
                                className="mx-auto rounded-lg max-h-64 object-cover mb-2 shadow-lg"
                                onError={(e) => {
                                    // Si la imagen no carga, muestra un placeholder
                                    const target = e.target as HTMLImageElement;
                                    target.style.display = 'none';
                                    target.nextElementSibling?.classList.remove('hidden');
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="text-center max-w-4xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
                <h2 className="text-3xl font-bold mb-4">Y muchos más por crear...</h2>
                <p className="text-xl">
                    Espero poder llenar esta página con muchos muchos muchos más recuerdos a 2u lado.
                </p>
            </div>
        </div>
    )
}

export default Memories