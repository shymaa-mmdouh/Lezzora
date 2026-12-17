import "../styles/About.css";
import heroImg from "../assets/A-shared-kitchen.png"

const reviews = [
  {
    name: "Rodolfo Goncalves",
    initials: "RG",
    rating: 5,
    text: "The explanation is simple, the preparation method is easy, and the taste is absolutely wonderful.",
  },
  {
    name: "Borhaeil Kashter",
    initials: "BK",
    rating: 4,
    text: "Every recipe is easy to follow, beautifully explained, and turns simple ingredients into something truly delicious.",
  },
  {
    name: "Tracy Dental",
    initials: "TD",
    rating: 5,
    text: "The recipes are amazing! Clear instructions, simple steps, and flavors that make you want to cook again and again.",
  },
];

export default function About() {
  return (
    <div className="about">
      {/* Hero */}
      <section className="about__container about__hero">
        <div>
          <p className="about__tag">About Us</p>
          <h1 className="about__title">
            Every recipe
            <br />
            has a story.
          </h1>
          <p className="about__lead">
            Welcome to Lezzora, your little corner of culinary inspiration.
            Good food, new flavors, and a place for everyone at the table.
          </p>
        </div>

        <div className="about__hero-img">
          <img
            src={heroImg}
            alt="Hands preparing fresh pasta together"
          />
         
        </div>
      </section>

      {/* Why we cook */}
      <section className="about__container about__why">
        <div>
          <small>Why we cook</small>
          <h2>
            More than food.
            <br />A feeling of home.
          </h2>
        </div>
        <div>
          <p>Welcome to Lezzora, your little corner of culinary inspiration!</p>
          <p>
            We believe that cooking is more than just preparing food, it's about
            creativity, passion, and bringing people together. Lezzora is here
            to make your cooking journey easier and more enjoyable by offering a
            variety of delicious recipes, inspiring ideas, and handy kitchen
            tips. Whether you're a beginner or an experienced home cook,
            there's always something waiting for you.
          </p>
        </div>
      </section>

      {/* Reviews */}
      <section className="about__good">
        <div className="about__container">
          <div className="about__good-head">
            <h2>Good food. Happy people.</h2>
            <span>A few kind words from our table</span>
          </div>
          <div className="about__cards">
            {reviews.map((r) => (
              <article className="about__card" key={r.name}>
                <div className="about__stars" aria-label={`${r.rating} stars`}>
                  {"★".repeat(r.rating)}
                  {"☆".repeat(5 - r.rating)}
                </div>
                <p>"{r.text}"</p>
                <div className="about__who">
                  <div className="about__avatar">{r.initials}</div>
                  {r.name}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about__container about__cta-wrap">
        <div className="about__cta">
          <div>
            <h3>Something delicious awaits.</h3>
            <p>
              Discover new recipes, follow your passion, and make every time
              special with Lezzora!
            </p>
          </div>
          <a href="/recipes" className="about__btn">
            Explore recipes
          </a>
        </div>
      </section>
    </div>
  );
}