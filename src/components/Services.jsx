import Card from "./Card";
import { services } from "../data/data";

const Services = () => {
  return (
    <section className="services">
      <h2>Our Services</h2>
      <div className="card-container">
        {services.map((service, index) => (
          <Card
            key={index}
            title={service.title}
            description={service.description}
          />
        ))}
      </div>
    </section>
  );
};

export default Services;
