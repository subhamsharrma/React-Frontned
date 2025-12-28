function Home({ products }) {
  return (
    <main className="main-content">
      <section className="hero">
        <h1>Welcome to E-Commerce</h1>

        <p>Discover our latest collections and exclusive deals.</p>
        <button className="cta-button">Shop Now</button>

        {/* products list */}
        <div>
          {products.map((title, index) => (
            <p key={index}>{title}</p>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
