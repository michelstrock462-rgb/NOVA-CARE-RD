
export default function Home() {
  return (
    <main>
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; font-family: Arial, sans-serif; background: #f8fafc; }
        .header { background: #102a43; color: white; padding: 20px; }
        .nav { max-width: 1100px; margin: auto; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px; }
        .logo { font-size: 25px; font-weight: bold; color: #38d9a9; }
        .nav a { color: white; text-decoration: none; margin-left: 15px; }
        .hero { background: linear-gradient(120deg, #102a43, #176b87); color: white; padding: 75px 20px; text-align: center; }
        .hero h1 { font-size: 42px; margin: 0 0 15px; }
        .hero p { font-size: 18px; line-height: 1.6; }
        .btn { display: inline-block; background: #38d9a9; color: #102a43; padding: 14px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 15px; }
        .section { max-width: 1100px; margin: auto; padding: 45px 20px; text-align: center; }
        .cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 18px; margin-top: 25px; }
        .card { background: white; padding: 25px; border-radius: 12px; box-shadow: 0 3px 12px #00000010; }
        .card h3 { color: #176b87; }
        .seller { background: #e6fcf5; padding: 40px 20px; text-align: center; }
        footer { background: #102a43; color: white; text-align: center; padding: 25px; }
        @media(max-width:600px) { .hero h1 { font-size: 32px; } .nav { justify-content: center; } }
      `}</style>

      <header className="header">
        <div className="nav">
          <div className="logo">NOVA CARE RD</div>
          <nav>
            <a href="#inicio">Inicio</a>
            <a href="#categorias">Categorías</a>
            <a href="#vender">Vender</a>
          </nav>
        </div>
      </header>

      <section className="hero" id="inicio">
        <h1>Bienvenido a NOVA CARE RD</h1>
        <p>
          Tu mercado en línea en República Dominicana.
          <br />
          Compra y vende de manera fácil y segura.
        </p>
        <a className="btn" href="#categorias">Explorar categorías</a>
      </section>

      <section className="section" id="categorias">
        <h2>Explora nuestras categorías</h2>
        <p>Encuentra productos para tus necesidades.</p>
        <div className="cards">
          <div className="card">
            <h3>📱 Tecnología</h3>
            <p>Accesorios y productos electrónicos.</p>
          </div>
          <div className="card">
            <h3>👕 Moda</h3>
            <p>Ropa, calzado y accesorios.</p>
          </div>
          <div className="card">
            <h3>🏠 Hogar</h3>
            <p>Artículos para tu hogar.</p>
          </div>
          <div className="card">
            <h3>✨ Otros productos</h3>
            <p>Descubre más productos y ofertas.</p>
          </div>
        </div>
      </section>

      <section className="seller" id="vender">
        <h2>¿Quieres vender en NOVA CARE RD?</h2>
        <p>Prepara tu negocio para llegar a nuevos clientes.</p>
        <p>Próximamente podrás registrar tu tienda y publicar tus productos.</p>
      </section>

      <footer>
        <p>© 2026 NOVA CARE RD. Todos los derechos reservados.</p>
        <p>República Dominicana</p>
      </footer>
    </main>
  );
} 