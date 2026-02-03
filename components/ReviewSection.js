import React from 'react';

const ReviewSection = () => {
  const reviews = [
    {
      name: 'Sophie Martin',
      review: 'Meilleur burger de Paris ! La viande est savoureuse, les ingrédients sont frais et le service est impeccable. Je recommande vivement !',
      rating: 5,
    },
    {
      name: 'Pierre Dubois',
      review: 'Une expérience culinaire exceptionnelle. Le burger King House est devenu mon restaurant préféré. L\'ambiance est chaleureuse et conviviale.',
      rating: 5,
    },
    {
      name: 'Marie Laurent',
      review: 'Des burgers généreux et délicieux ! J\'adore particulièrement leurs frites croustillantes. Le rapport qualité-prix est excellent.',
      rating: 5,
    },
    {
      name: 'Thomas Bernard',
      review: 'Depuis que j\'ai découvert ce restaurant, je n\'en change plus. Les burgers sont toujours parfaits et le personnel très accueillant.',
      rating: 5,
    },
    {
      name: 'Julie Petit',
      review: 'Un vrai délice ! La cuisson de la viande est parfaite et les sauces maison font toute la différence. Je reviendrai sans hésiter.',
      rating: 5,
    },
    {
      name: 'Nicolas Rousseau',
      review: 'Qualité irréprochable et saveurs authentiques. C\'est le meilleur endroit pour déguster un bon burger fait maison. Bravo !',
      rating: 5,
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-light-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-dark-black mb-4">
            Ce Que Disent Nos <span className="text-primary-red">Clients</span>
          </h2>
          <p className="text-lg text-gray-600">
            Des milliers de clients satisfaits partagent leur expérience
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-background-beige p-6 rounded-lg shadow-lg hover:scale-105 transition-all-300 hover:shadow-xl"
            >
              {/* Review Text */}
              <div className="border-l-4 border-accent-blue pl-4 mb-4">
                <p className="text-dark-black italic leading-relaxed">
                  "{review.review}"
                </p>
              </div>

              {/* Author Info */}
              <div className="border-t-2 border-secondary-yellow pt-4">
                <p className="font-bold text-dark-black mb-2">{review.name}</p>
                {/* Star Rating */}
                <div className="flex gap-1 text-secondary-yellow">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-xl">★</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewSection;
