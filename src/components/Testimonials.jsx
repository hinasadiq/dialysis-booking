import { testimonials } from "../data/data";

const Testimonials = () => {
  return (
    <section className="testimonials">
      <h2>What Our Users Say</h2>
      {testimonials.map((item, index) => (
        <div key={index} className="testimonial">
          <p>"{item.feedback}"</p>
          <strong>- {item.name}</strong>
        </div>
      ))}
    </section>
  );
};

export default Testimonials;
