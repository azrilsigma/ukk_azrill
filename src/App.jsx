import { useNavigate } from "react-router-dom";

export default function App() {
  const navigate = useNavigate();

  const DisplayCardBerita = ({ judul, deskripsi, foto }) => {
    return (
      <div className="card bg-base-100 w-96 shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
        <figure>
          <img src={foto} alt="Berita 1" className="rounded-t-xl" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{judul}</h2>
          <p className="line-clamp-3">{deskripsi}</p>
          <div className="card-actions justify-end">
            <button className="btn bg-black text-white btn-sm hover:bg-gray-800 transition-transform hover:scale-105">
              Selengkapnya
            </button>
          </div>
        </div>
      </div>
    );
  };

  const Card = ({ jumlah = 0, nama }) => {
    return (
      <div className="statistik-siswa shadow-lg p-5 rounded-xl bg-white hover:bg-gray-50 transition-all duration-300">
        <h1 className="font-bold text-sm">{nama}</h1>
        <h1 className="text-4xl font-bold text-black">{jumlah}</h1>
      </div>
    );
  };

  const DisplayCardGaleri = ({ Galeri }) => {
    return (
      <div className="bg-base-100 w-96 shadow-md rounded-xl overflow-hidden hover:scale-105 transition-transform duration-300">
        <figure>
          <img src={Galeri} alt="Galeri" className="w-full h-60 object-cover" />
        </figure>
      </div>
    );
  };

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
              <li>
                <details>
                  <summary>Ekstrakurikuler</summary>
                  <ul className="p-2">
                    <li><a>Pramuka</a></li>
                    <li><a>Rohis</a></li>
                  </ul>
                </details>
              </li>
              <li><a>Galeri</a></li>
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
            <li>
              <details>
                <summary>Ekstrakurikuler</summary>
                <ul className="p-2">
                  <li><a>Pramuka</a></li>
                  <li><a>Rohis</a></li>
                </ul>
              </details>
            </li>
            <li><a>Galeri</a></li>
          </ul>
        </div>
      </nav>

      {/* Berita */}
      <section className="container-berita p-5 mt-10">
        <h1 className="text-3xl font-semibold text-center">
          Berita Dan Informasi Sekolah
        </h1>
        <div className="content-card-berita flex justify-center mt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <DisplayCardBerita judul="Berita Hari ini" deskripsi="SMKN 4 Tasikmalaya" foto="https://motostylerz.com/wp-content/uploads/2023/03/343a76ef-fefc-4dc5-a9a2-6ccd4e315586.jp
            g"/>
            <DisplayCardBerita judul="Berita Hari ini" deskripsi="SMKN 4 Tasikmalaya" foto="https://radarsukabumi.com/wp-content/uploads/2023/03/PT-DAM-SMKN-Tasikmalaya.jpg"/>
            <DisplayCardBerita judul="Berita Hari ini" deskripsi="SMKN 4 Tasikmalaya" foto="https://asset-2.tstatic.net/priangan/foto/bank/images/cari-aman-jeu-honda.jpg"/>
          </div>
        </div>
      </section>

      {/* Galeri */}
      <section className="container-galeri p-5 mt-10">
        <h1 className="text-3xl font-semibold text-center">
          Galeri Sekolah / Galeri Acara
        </h1>
        <div className="flex flex-col items-center mt-10 gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <DisplayCardGaleri Galeri="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXKc2lhfkSb9EF7hCSkFotpgJGisfLD0PeEw&s"/>
            <DisplayCardGaleri Galeri="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXKc2lhfkSb9EF7hCSkFotpgJGisfLD0PeEw&s"/>
            <DisplayCardGaleri Galeri="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXKc2lhfkSb9EF7hCSkFotpgJGisfLD0PeEw&s"/>
          </div>
          <button className="btn bg-black text-white mt-5 hover:bg-gray-800 transition-transform hover:scale-105">
            Selengkapnya
          </button>
        </div>
      </section>

      {/* Statistik */}
      <section className="container-statistik mt-16 mb-50">
        <h1 className="text-3xl font-semibold text-center">
          Data Statistik
        </h1>
        <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-8 px-5">
          <Card jumlah="1500" nama="Jumlah Guru" />
          <Card jumlah="5" nama="Jumlah Jurusan" />
          <Card jumlah="1200" nama="Jumlah Siswa" />
          <Card jumlah="40" nama="Jumlah Rombel" />
        </div>
      </section>

      {/* Footer */}
      <footer className="footer sm:footer-horizontal rounded-t-md bg-neutral text-neutral-content p-10">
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
  );
}
