import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const StorySection = () => {
    return (
        <section id="story" className="py-20 bg-background-beige">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="space-y-6">
                        <div className="border-l-4 border-primary-red pl-4">
                            <h2 className="text-4xl md:text-5xl font-bold text-dark-black">
                                Notre <span className="text-primary-red">Histoire</span>
                            </h2>
                        </div>

                        <p className="text-lg text-gray-700 leading-relaxed">
                            Depuis 1985, Burger King House s'est imposé comme une référence incontournable
                            dans l'art du burger. Notre passion pour la qualité et l'authenticité nous a
                            permis de créer des recettes uniques qui ravissent les papilles de nos clients.
                        </p>

                        <p className="text-lg text-gray-700 leading-relaxed">
                            Chaque burger est préparé avec soin, utilisant uniquement les ingrédients les
                            plus frais. Notre viande 100% pur bœuf est grillée à la flamme pour un goût
                            incomparable qui fait notre renommée.
                        </p>

                        <p className="text-lg text-gray-700 leading-relaxed">
                            De génération en génération, nous perpétuons la tradition d'excellence qui
                            fait de Burger King House bien plus qu'un simple restaurant - c'est une
                            <span className="text-accent-blue font-bold"> expérience culinaire</span> à part entière.
                        </p>

                        {/* Custom Button */}
                        <div className="pt-4">
                            <Link href="/menu">
                                <button className="relative bg-primary-red text-white px-8 py-4 rounded-lg font-bold text-lg overflow-hidden group">
                                    <span className="relative z-10">Découvrir Notre Menu</span>
                                    <span className="absolute inset-0 bg-secondary-yellow transform translate-y-full group-hover:translate-y-0 transition-all-500"></span>
                                    <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all-300 shadow-lg"></span>
                                </button>
                            </Link>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative h-96 md:h-[500px] group">
                        <div className="absolute inset-0 rounded-lg overflow-hidden shadow-2xl">
                            <Image
                                src="https://www.tastingtable.com/img/gallery/the-best-burgers-in-the-us-according-to-tasting-table-staff/l-intro-1682525259.jpg"
                                alt="Notre histoire"
                                fill
                                className="object-cover transition-all-500 group-hover:scale-110"
                            />
                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-dark-black/50 to-transparent"></div>
                        </div>

                        {/* Decorative Border */}
                        <div className="absolute -bottom-4 -right-4 w-32 h-32 border-4 border-secondary-yellow rounded-lg -z-10"></div>
                        <div className="absolute -top-4 -left-4 w-32 h-32 border-4 border-primary-red rounded-lg -z-10"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default StorySection;
