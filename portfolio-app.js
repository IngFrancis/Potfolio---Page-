// App composition + mount
function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <Philosophy />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function mount() {
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(<App />);
}

mount();
