import { useNavigate } from "react-router-dom";

export default function Galeri() {
  const navigate = useNavigate();

  return (
    <>
     {/* Navbar */}
      <nav className="navbar bg-base-100 shadow-md sticky top-0 z-50">
        <div className="navbar-start">
          {/* Mobile Menu */}
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </label>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow"
            >
              <li><a onClick={() => navigate("/")}>Beranda</a></li>
              <li><a onClick={() => navigate("/Profil")}>Profil Sekolah</a></li>
              <li><a onClick={() => navigate("/Ekstrakurikuler")}>Ekstrakurikuler</a></li>
             <li><a onClick={() => navigate("/Galeri")}>Galeri</a></li>
            </ul>
          </div>

          {/* Logo */}
          <img
            src="https://lh6.googleusercontent.com/proxy/J0uUgN9rljxwFf9UmlAP1z5COJfb0t5Y5DMSdr5AhvayemVcRVMF8PAbUOEM-4nwGnCZsNm6Vy4X2ppOnx0SKyU"
            alt="logo-smk-4-tasikmalaya"
            className="w-12 h-12 rounded-full shadow-md"
          />
          <a className="btn btn-ghost text-lg font-bold normal-case">
            SMK Negeri 4 Tasikmalaya
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 font-medium">
            <li><a onClick={() => navigate("/")}>Beranda</a></li>
            <li><a onClick={() => navigate("/Profil")}>Profil Sekolah</a></li>
            <li><a onClick={() => navigate("/Ekstrakurikuler")}>Ekstrakurikuler</a></li>
           <li><a onClick={() => navigate("/Galeri")}>Galeri</a></li>
          </ul>
        </div>
      </nav>
      <section className="p-6">
        <h1 className="text-2xl font-bold mb-6 text-center">
          Galeri 
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center">
          
          {/* Card 1 */}
          <div className="card bg-base-100 w-100 shadow-md hover:shadow-xl transition">
            <figure className="px-6 pt-6">
              <img
                src="https://gameonfamily.com/cdn/shop/articles/Depositphotos_9388060_original.jpg?v=1739840875&width=1100"
                alt="Badminton"
                className="rounded-xl h-40 object-cover w-full"
              />
            </figure>
            <div className="card-body text-center">
              <h2 className="text-center font-bold text-2xl">Baminton</h2>
              <p>Melatih kedisiplinan, kepemimpinan, dan kerja sama tim.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="card bg-base-100 w-100 shadow-md hover:shadow-xl transition">
            <figure className="px-6 pt-6">
              <img
                src="https://asset.kompas.com/crops/7TKb-eZ0uTdWr4wlRpu_TJOSeng=/0x0:4500x3000/1200x800/data/photo/2019/12/01/5de3d7963c942.jpg"
                alt="Sepak Bola"
                className="rounded-xl h-40 object-cover w-full"
              />
            </figure>
            <div className="card-body text-center">
              <h2 className="text-center font-bold text-2xl">Sepak Bola</h2>
              <p>Membentuk siswa yang disiplin, berkarakter, dan cinta tanah air.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="card bg-base-100 w-100 shadow-md hover:shadow-xl transition">
            <figure className="px-6 pt-6">
              <img
                src="https://storage.googleapis.com/data.ayo.co.id/photos/77445/SEO%20HDI%204/78.%20Ketahui%20Sejarah%20dan%20Perkembangan%20Olahraga%20Basket%20di%20Dunia.jpg"
                alt="Basket"
                className="rounded-xl h-40 object-cover w-full"
              />
            </figure>
            <div className="card-body text-center">
              <h2 className=" text-center font-bold text-2xl">Basket</h2>
              <p>Mengembangkan bakat siswa di bidang olahraga bola basket.</p>
            </div>
          </div>

        </div>
      </section>

       <section className="p-6 mt-4">
         {/* Grid Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center">
          
          {/* Card 1 */}
          <div className="card bg-base-100 w-100 shadow-md hover:shadow-xl transition">
            <figure className="px-6 pt-6">
              <img
                src="https://gameonfamily.com/cdn/shop/articles/Depositphotos_9388060_original.jpg?v=1739840875&width=1100"
                alt="Badminton"
                className="rounded-xl h-40 object-cover w-full"
              />
            </figure>
            <div className="card-body text-center">
              <h2 className="text-center font-bold text-2xl">Baminton</h2>
              <p>Melatih kedisiplinan, kepemimpinan, dan kerja sama tim.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="card bg-base-100 w-100 shadow-md hover:shadow-xl transition">
            <figure className="px-6 pt-6">
              <img
                src="https://asset.kompas.com/crops/7TKb-eZ0uTdWr4wlRpu_TJOSeng=/0x0:4500x3000/1200x800/data/photo/2019/12/01/5de3d7963c942.jpg"
                alt="Sepak Bola"
                className="rounded-xl h-40 object-cover w-full"
              />
            </figure>
            <div className="card-body text-center">
              <h2 className="text-center font-bold text-2xl">Sepak Bola</h2>
              <p>Membentuk siswa yang disiplin, berkarakter, dan cinta tanah air.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="card bg-base-100 w-100 shadow-md hover:shadow-xl transition">
            <figure className="px-6 pt-6">
              <img
                src="https://storage.googleapis.com/data.ayo.co.id/photos/77445/SEO%20HDI%204/78.%20Ketahui%20Sejarah%20dan%20Perkembangan%20Olahraga%20Basket%20di%20Dunia.jpg"
                alt="Basket"
                className="rounded-xl h-40 object-cover w-full"
              />
            </figure>
            <div className="card-body text-center">
              <h2 className=" text-center font-bold text-2xl">Basket</h2>
              <p>Mengembangkan bakat siswa di bidang olahraga bola basket.</p>
            </div>
          </div>

        </div>
      </section>

       <section className="p-6 mt-4">
         {/* Grid Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center">
          
          {/* Card 1 */}
          <div className="card bg-base-100 w-100 shadow-md hover:shadow-xl transition">
            <figure className="px-6 pt-6">
              <img
                src="https://gameonfamily.com/cdn/shop/articles/Depositphotos_9388060_original.jpg?v=1739840875&width=1100"
                alt="Badminton"
                className="rounded-xl h-40 object-cover w-full"
              />
            </figure>
            <div className="card-body text-center">
              <h2 className="text-center font-bold text-2xl">Baminton</h2>
              <p>Melatih kedisiplinan, kepemimpinan, dan kerja sama tim.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="card bg-base-100 w-100 shadow-md hover:shadow-xl transition">
            <figure className="px-6 pt-6">
              <img
                src="https://asset.kompas.com/crops/7TKb-eZ0uTdWr4wlRpu_TJOSeng=/0x0:4500x3000/1200x800/data/photo/2019/12/01/5de3d7963c942.jpg"
                alt="Sepak Bola"
                className="rounded-xl h-40 object-cover w-full"
              />
            </figure>
            <div className="card-body text-center">
              <h2 className="text-center font-bold text-2xl">Sepak Bola</h2>
              <p>Membentuk siswa yang disiplin, berkarakter, dan cinta tanah air.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="card bg-base-100 w-100 shadow-md hover:shadow-xl transition">
            <figure className="px-6 pt-6">
              <img
                src="https://storage.googleapis.com/data.ayo.co.id/photos/77445/SEO%20HDI%204/78.%20Ketahui%20Sejarah%20dan%20Perkembangan%20Olahraga%20Basket%20di%20Dunia.jpg"
                alt="Basket"
                className="rounded-xl h-40 object-cover w-full"
              />
            </figure>
            <div className="card-body text-center">
              <h2 className=" text-center font-bold text-2xl">Basket</h2>
              <p>Mengembangkan bakat siswa di bidang olahraga bola basket.</p>
            </div>
          </div>

        </div>
      </section>

{/* Footer */}
<footer className="footer sm:footer-horizontal rounded-t-md bg-neutral text-neutral-content p-10">
  <aside>
    <img
      src="https://lh6.googleusercontent.com/proxy/J0uUgN9rljxwFf9UmlAP1z5COJfb0t5Y5DMSdr5AhvayemVcRVMF8PAbUOEM-4nwGnCZsNm6Vy4X2ppOnx0SKyU"
      alt="logo-smk-4-tasikmalaya"
      className="w-20 h-20 rounded-full mb-4"
    />
    <p className="font-bold leading-relaxed">
      Smk Negeri 4 Tasikmalaya
      <br />
      Jl. Depok No. 1, Tasikmalaya
      <br />
      &copy; 2025 - All rights reserved - By PPLG
    </p>
  </aside>
  <div className="flex flex-col items-center justify-center gap-2">
    <h6 className="footer-title mb-2">Lokasi</h6>
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.2131636317413!2d108.25189907411307!3d-7.3299399720880825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6f59eeb6bda36f%3A0xa9e724a275da6c2d!2sSMK%20Negeri%204%20Tasikmalaya!5e0!3m2!1sid!2sid!4v1756781632047!5m2!1sid!2sid"
      width="220"
      height="160"
      style={{ border: 0 }}
      allowFullScreen=""
      loading="lazy"
      className="rounded-lg shadow-md"
      title="Lokasi SMKN 4 Tasikmalaya"
    ></iframe>
  </div>
  <nav>
    <h6 className="footer-title mb-2">Social Media</h6>
    <div className="grid grid-flow-col gap-4">
      <a
        href="https://twitter.com/smkn4tasik"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Twitter"
        className="hover:text-blue-400 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          className="fill-current"
        >
          <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
        </svg>
      </a>
      <a
        href="https://www.youtube.com/@smkn4tasikmalaya"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="YouTube"
        className="hover:text-red-500 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          className="fill-current"
        >
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
        </svg>
      </a>
      <a
        href="https://facebook.com/smkn4tasikmalaya"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Facebook"
        className="hover:text-blue-600 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          className="fill-current"
        >
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
        </svg>
      </a>
      <a
        href="https://www.instagram.com/smkn4tasikmalaya"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Instagram"
        className="hover:text-pink-500 transition-colors"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          className="fill-current"
        >
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.334 3.608 1.308.974.974 1.246 2.241 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.334 2.633-1.308 3.608-.974.974-2.241 1.246-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.334-3.608-1.308-.974-.974-1.246-2.241-1.308-3.608C2.175 15.647 2.163 15.267 2.163 12s.012-3.584.07-4.85c.062-1.366.334-2.633 1.308-3.608.974-.974 2.241-1.246 3.608-1.308C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.771.131 4.659.363 3.678 1.344c-.981.981-1.213 2.093-1.272 3.374C2.013 5.668 2 6.077 2 12c0 5.923.013 6.332.072 7.613.059 1.281.291 2.393 1.272 3.374.981.981 2.093 1.213 3.374 1.272C8.332 23.987 8.741 24 12 24s3.668-.013 4.948-.072c1.281-.059 2.393-.291 3.374-1.272.981-.981 1.213-2.093 1.272-3.374.059-1.281.072-1.69.072-7.613 0-5.923-.013-6.332-.072-7.613-.059-1.281-.291-2.393-1.272-3.374-.981-.981-2.093-1.213-3.374-1.272C15.668.013 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
        </svg>
      </a>
    </div>
  </nav>
</footer>
    </>
  )
}