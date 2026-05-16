import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="bg"></div>

  <div class="container">

    <header class="hero">
      <div class="badge">✨ Available for work</div>
      <h1>Hi, I'm Jhoreid Novie Dejos</h1>
      <p>Frontend Developer • UI Designer • Vite Enthusiast</p>
    </header>

    <section class="glass">
      <h2>About Me</h2>
      <p>
        I build clean, modern and aesthetic web experiences using HTML, CSS and JavaScript.
        I enjoy creating smooth UI designs and simple user-friendly systems.
      </p>
    </section>

    <section class="grid">

      <div class="card">
        <h3>⚡ Laundry System</h3>
        <p>Full dashboard system for managing laundry operations.</p>
      </div>

      <div class="card">
        <h3>🎨 Portfolio</h3>
        <p>Modern responsive portfolio built with Vite.</p>
      </div>

      <div class="card">
        <h3>🚀 More Coming</h3>
        <p>More projects will be added soon.</p>
      </div>

    </section>

    <section class="glass contact">
      <h2>Contact</h2>
      <p>📧 jadejos.student@asiancollege.edu.ph</p>
      <p>📱 +090938847467</p>
    </section>

    <footer>
      <p>© ${new Date().getFullYear()} Jhoreid Novie Dejos • Built with Vite</p>
    </footer>

  </div>
`