import Head from 'next/head';
import Image from 'next/image';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

export default function Menu() {
    const menuItems = [
        {
            name: 'Whopper Classique',
            description: 'Le burger emblématique avec bœuf grillé à la flamme, tomates fraîches, laitue croquante, cornichons, oignons et notre sauce signature.',
            price: 8.99,
            image: 'https://burgeraddict.fr/wp-content/uploads/2024/09/MSG-Smash-Burger-FT-RECIPE0124-d9682401f3554ef683e24311abdf342b.jpg',
            tag: 'Populaire',
        },
        {
            name: 'Double Cheese Bacon',
            description: 'Deux steaks de bœuf juteux, fromage cheddar fondu, bacon croustillant et sauce barbecue maison.',
            price: 10.99,
            image: 'https://cache.marieclaire.fr/data/photo/w1000_ci/76/burger-maison-facile-rapide.jpg',
            tag: 'Nouveau',
        },
        {
            name: 'Chicken Royal',
            description: 'Poulet pané croustillant, salade fraîche, tomates et sauce mayonnaise épicée dans un pain moelleux.',
            price: 7.99,
            image: 'https://www.yabio.fr/wp-content/uploads/2025/06/ingredients-burger.jpg',
            tag: 'Léger',
        },
        {
            name: 'Triple Mega Burger',
            description: 'Trois steaks de bœuf, triple fromage, bacon, oignons caramélisés et sauce spéciale. Pour les gros appétits !',
            price: 13.99,
            image: 'https://burgeraddict.fr/wp-content/uploads/2024/09/MSG-Smash-Burger-FT-RECIPE0124-d9682401f3554ef683e24311abdf342b.jpg',
            tag: 'XXL',
        },
        {
            name: 'Fish Burger',
            description: 'Filet de poisson pané, salade croquante, sauce tartare maison et fromage dans un pain aux graines de sésame.',
            price: 7.49,
            image: 'https://cache.marieclaire.fr/data/photo/w1000_ci/76/burger-maison-facile-rapide.jpg',
            tag: 'Poisson',
        },
    ];

    const tagColors = {
        'Populaire': 'bg-primary-red',
        'Nouveau': 'bg-secondary-yellow text-dark-black',
        'Léger': 'bg-accent-blue',
        'Végétarien': 'bg-green-600',
        'XXL': 'bg-purple-600',
        'Poisson': 'bg-blue-500',
    };

    return (
        <>
            <Head>
                <title>Notre Menu - Burger King House</title>
                <meta name="description" content="Découvrez notre menu de burgers savoureux, préparés avec des ingrédients frais et de qualité supérieure." />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>

            <div className="min-h-screen">
                <Navigation />

                <main>
                    {/* Hero Section */}
                    <div className="bg-dark-black text-light-white flex flex-col items-center justify-center h-screen">
                        <h1 className="text-5xl md:text-6xl font-bold mb-4">
                            Notre <span className="text-secondary-yellow">Menu</span>
                        </h1>
                        <p className="text-xl text-gray-300 max-w-2xl text-center">
                            Découvrez nos burgers savoureux, préparés avec passion et des ingrédients de première qualité
                        </p>
                    </div>

                    {/* Menu Grid */}
                    <section className="py-20 bg-background-beige">
                        <div className="container mx-auto px-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {menuItems.map((item, index) => (
                                    <div
                                        key={index}
                                        className="bg-light-white rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-all-300 hover:shadow-2xl"
                                    >
                                        {/* Image Container */}
                                        <div className="relative h-64 overflow-hidden">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover transition-all-500 hover:scale-110"
                                            />
                                            {/* Tag Badge */}
                                            {item.tag && (
                                                <div className={`absolute top-4 right-4 ${tagColors[item.tag] || 'bg-primary-red'} text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg`}>
                                                    {item.tag}
                                                </div>
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className="p-6">
                                            <h3 className="text-2xl font-bold text-dark-black mb-3">
                                                {item.name}
                                            </h3>
                                            <p className="text-gray-600 mb-4 leading-relaxed">
                                                {item.description}
                                            </p>

                                            {/* Price and Button */}
                                            <div className="flex items-center justify-between">
                                                <span className="text-3xl font-bold text-accent-blue">
                                                    {item.price.toFixed(2)}€
                                                </span>
                                                <button className="relative bg-primary-red text-white px-6 py-3 rounded-lg font-bold overflow-hidden group">
                                                    <span className="relative z-10">Commander</span>
                                                    <span className="absolute inset-0 bg-secondary-yellow transform translate-x-full group-hover:translate-x-0 transition-all-500"></span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Call to Action */}
                    <section className="py-16 bg-primary-red text-white">
                        <div className="container mx-auto px-4 text-center">
                            <h2 className="text-4xl font-bold mb-4">
                                Envie de Commander ?
                            </h2>
                            <p className="text-xl mb-8 text-gray-100">
                                Contactez-nous dès maintenant pour passer votre commande
                            </p>
                            <a href="tel:0123456789">
                                <button className="bg-secondary-yellow text-dark-black px-8 py-4 rounded-lg font-bold text-lg hover:scale-105 transition-all-300 hover:shadow-lg">
                                    Appeler Maintenant
                                </button>
                            </a>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
}
