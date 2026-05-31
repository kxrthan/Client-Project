import "./ServiceBanner.css";

export default function ServiceBanner() {
  const services = [
    "Commercial & Residential",
    "Offices | Restaurants | Gyms",
    "Post-Construction",
    "Window Cleaning"
  ];

  return (
    <div className="service-banner bg-primary">
      <div className="banner-scroll">
        <div className="banner-content">
          {services.map((service, index) => (
            <div key={index} className="banner-item">
              <span>{service}</span>
              <span className="banner-icon">✦</span>
            </div>
          ))}
          {/* Duplicate for infinite scroll effect */}
          {services.map((service, index) => (
            <div key={`dup-${index}`} className="banner-item">
              <span>{service}</span>
              <span className="banner-icon">✦</span>
            </div>
          ))}
           {/* Triplicate for smoother infinite scroll on wide screens */}
           {services.map((service, index) => (
            <div key={`trip-${index}`} className="banner-item">
              <span>{service}</span>
              <span className="banner-icon">✦</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
