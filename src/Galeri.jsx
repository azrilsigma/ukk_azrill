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

         <footer className="footer sm:footer-horizontal rounded-t-md bg-neutral text-neutral-content p-10 mt-4">
        <aside>
          <img
            src="https://lh6.googleusercontent.com/proxy/J0uUgN9rljxwFf9UmlAP1z5COJfb0t5Y5DMSdr5AhvayemVcRVMF8PAbUOEM-4nwGnCZsNm6Vy4X2ppOnx0SKyU"
            alt="logo-smk-4-tasikmalaya"
            className="w-20 h-20 rounded-full"
          />
          <p className="font-bold">
            Smk Negeri 4 Tasikmalaya
            <br />
            Jl. Depok No. 1, Tasikmalaya
            <br />
            &copy; 2025 - All rights reserved - By PPLG
          </p>
        </aside>
        <nav>
          <h6 className="footer-title">Social</h6>
          <div className="grid grid-flow-col gap-4">
            <a>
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
            <a>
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
            <a>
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
          </div>
        </nav>
      </footer>
    </>
  )
}