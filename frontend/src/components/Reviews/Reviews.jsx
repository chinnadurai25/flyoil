import Reveal from '../Reveal/Reveal';
import './Reviews.css';

const reviews = [
  {
    name: 'Ananya Rao',
    text: 'The aroma is clean and the texture feels genuinely premium. FlyOil has become our go-to kitchen essential.',
  },
  {
    name: 'Mohit Sharma',
    text: 'I like how transparent the brand feels. The oil tastes fresh and the packaging looks elegant on the shelf.',
  },
  {
    name: 'Priya Nair',
    text: 'We switched to FlyOil for its chemical-free promise and the quality has been consistently excellent.',
  },
  {
    name: 'Rahul Mehta',
    text: 'Delivery was quick, the bottle looks premium, and the coconut oil itself is smooth and pure.',
  },
  {
    name: 'Sneha Iyer',
    text: 'It feels reassuring to use a coconut oil that is traditionally extracted and still presented so professionally.',
  },
  {
    name: 'Arjun Das',
    text: 'A great balance of quality and value. The product is simple, authentic, and family-friendly.',
  },
  {
    name: 'Farah Khan',
    text: 'I love the premium feel of the bottle and the freshness inside. It fits perfectly with our wellness routine.',
  },
  {
    name: 'Karthik Menon',
    text: 'The scrolling review section is fun, but the real story is the oil itself - clean, pure, and dependable.',
  },
];

function Rating() {
  return (
    <div className="review-card__rating" aria-label="5 star rating">
      {'★★★★★'}
    </div>
  );
}

export default function Reviews() {
  const loopedReviews = [...reviews, ...reviews];

  return (
    <section id="reviews" className="section reviews">
      <div className="section-inner">
        <Reveal direction="up">
          <div className="section-header">
            <span className="section-kicker">Reviews</span>
            <h2 className="section-title">Customers love the purity, feel, and premium finish.</h2>
            <p className="section-lead">
              Real people, real feedback, and a smooth moving review wall that keeps the momentum
              alive while spotlighting the trust behind the brand.
            </p>
          </div>
        </Reveal>
      </div>

      <div className="reviews__marquee" aria-label="Customer reviews">
        <div className="reviews__track">
          {loopedReviews.map((review, index) => {
            const duplicated = index >= reviews.length;
            return (
              <article
                className="review-card"
                key={`${review.name}-${index}`}
                aria-hidden={duplicated}
              >
                <div className="review-card__top">
                  <div className="review-card__meta">
                    <h3>{review.name}</h3>
                    <Rating />
                  </div>
                </div>
                <p>{review.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
