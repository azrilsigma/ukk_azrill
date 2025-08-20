import { useNavigate } from "react-router-dom";

export default function ProfilSekolah() {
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

      {/* Hero Section */}
      <section>
        <div
          className="hero min-h-screen"
          style={{
            backgroundImage:
              "url(https://i.ytimg.com/vi/WxxF-n4kZqE/hq720.jpg)",
          }}
        >
          <div className="hero-overlay bg-opacity-60"></div>
          <div className="hero-content text-neutral-content text-center">
            <div className="max-w-md animate-fade-in">
              <h1 className="mb-5 text-5xl font-bold drop-shadow-lg">
                Selamat Datang
              </h1>
              <p className="mb-5 text-lg">
                Profil • Sejarah • Visi & Misi <br /> SMK Negeri 4 Tasikmalaya
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visi Misi + Sejarah */}
      <section className="hero bg-base-200 min-h-screen py-16">
        <div className="hero-content flex-col lg:flex-row gap-12">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwXtIfItcyFoOkhVafsTe47EcbF8rO91GETw&s"
            className="max-w-sm rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
          />
          <div className="w-full lg:w-2/3">
            <h2 className="text-4xl font-bold mb-6 text-center lg:text-left">
              Sejarah, Visi & Misi
            </h2>

            {/* Accordion */}
            <div className="space-y-4">
              <div className="collapse collapse-plus bg-white border border-base-300 shadow">
                <input type="radio" name="accordion" defaultChecked />
                <div className="collapse-title font-semibold text-lg">
                  Sejarah SMK Negeri 4 Tasikmalaya
                </div>
                <div className="collapse-content text-justify leading-relaxed">
                  <p>
                    Sejalan dengan Program Pemerintah di bidang pendidikan
                    menengah kejuruan pada saat itu yakni pemerataan akses,
                    ditambah dengan keinginan masyarakat Kecamatan Purbaratu
                    Kota Tasikmalaya, beberapa tokoh masyarakat dan pejabat
                    setempat mengusulkan pendirian SMK Negeri kepada pemerintah
                    daerah dan provinsi.
                  </p>
                  <p className="mt-3">
                    Setelah perjuangan panjang dari berbagai pihak, akhirnya
                    pada tahun pelajaran <b>2010/2011</b> berdirilah
                    <b> SMK Negeri 4 Tasikmalaya</b>. Awalnya membuka kompetensi
                    keahlian <b>Teknik Komputer dan Jaringan</b> dengan 44
                    peserta didik baru. Proses belajar mengajar sempat menumpang
                    di <b>SMP Negeri 17</b> dengan sekolah induk
                    <b> SMK Negeri 2 Tasikmalaya</b>, serta tenaga pendidik yang
                    masih dibantu oleh kedua sekolah tersebut.
                  </p>
                </div>
              </div>

              <div className="collapse collapse-plus bg-white border border-base-300 shadow">
                <input type="radio" name="accordion" />
                <div className="collapse-title font-semibold text-lg">Visi</div>
                <div className="collapse-content">
                  <p>
                    "TERWUJUDNYA LULUSAN YANG CERDAS, AKTIF, KOMPETITIF, ADAPTIF, DAN PRODUKTIF BERLANDASKAN IMAN DAN TAKWA CAKAP BERIMTAK"
                  </p>
                </div>
              </div>

              <div className="collapse collapse-plus bg-white border border-base-300 shadow">
                <input type="radio" name="accordion" />
                <div className="collapse-title font-semibold text-lg">Misi</div>
                <div className="collapse-content">
                  <ul className="list-disc list-inside space-y-2">
                    <li>Menyiapkan Sumber Daya Manusia yang cerdas dan kompeten baik hardskill maupun softskill</li>
                    <li>Meningkatkan dan mengembangkan aktifitas serta kreatifitas seluruh warga sekolah dalam berbagai kegiatan positif.</li>
                    <li>Mewujudkan manajemen pengelolaan yang efektif, efesien, transparan, akuntabel dan layanan prima</li>
                    <li>Menumbuhkan dan mengembangkan potensi dan kemampuan Sumber Daya Manusia yang berdaya saing tinggi melalui berbagai kegiatan akademik maupun non akademik</li>
                    <li>Menyelenggarakan berbagai program kegiatan dalam upaya meningkatkan Sumber Daya Manusia yang mampu menyesuaikan dengan perkembangan</li>
                    <li>Mengembangkan sarana prasarana dan lingkungan sekolah yang menyenangkan sebagai wadah menumbuhkembangkan daya kreasi dan inovasi untuk menghasilkan produk teknologi tepat guna</li>
                    <li>Membangun jiwa wirausaha yang handal melalui pembelajaran Teaching Factory (TEFA) dan Kelas Industri</li>
                    <li>Menjalin dan mengembangkan kemitraan dengan Industri dan Dunia Kerja (IDUKA) serta lembaga lainnya yang relevan.</li>
                    <li>Menanamkan dan membudayakan sikap dan perilaku yang baik pada aktivitas di sekolah maupun dalam kehidupan sehari-hari.</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
