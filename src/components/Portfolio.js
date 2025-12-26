import './Portfolio.css';

function Portfolio() {
  return (
    <section id="portfolio" className="portfolio">
      <h2>Это будто бы банк</h2>
      <div className="projects">
        <div className="project">
          <h3>Но я не коплю</h3>
          <p>Плюс</p>
        </div>
        <div className="project">
          <h3>Моя дама</h3>
          <p>Бьет туз</p>
        </div>
      </div>
    </section>
  );
}

export default Portfolio;