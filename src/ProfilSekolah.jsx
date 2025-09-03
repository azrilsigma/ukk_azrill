import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function ProfilSekolah() {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ once: true, duration: 1000 });
  }, []);

  return (
    <>
 {/* Navbar */}
      <nav className="navbar bg-base-100 shadow-md sticky top-0 z-50" data-aos="fade-down">
        <div className="navbar-start">
          <div className="dropdown">
            <label tabIndex={0} className="btn btn-ghost lg:hidden">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6"
                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </label>
            <ul tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box mt-3 w-52 p-2 shadow">
              <li><a onClick={() => navigate("/")}>Beranda</a></li>
              <li><a onClick={() => navigate("/Profil")}>Profil Sekolah</a></li>
              <li><a onClick={() => navigate("/Ekstrakurikuler")}>Ekstrakurikuler</a></li>
              <li><a onClick={() => navigate("/Galeri")}>Galeri</a></li>
              <li><a onClick={() => navigate("/Kontak")}>Kontak</a></li>
            </ul>
          </div>
          <img
            src="https://lh6.googleusercontent.com/proxy/J0uUgN9rljxwFf9UmlAP1z5COJfb0t5Y5DMSdr5AhvayemVcRVMF8PAbUOEM-4nwGnCZsNm6Vy4X2ppOnx0SKyU"
            alt="logo-smk-4-tasikmalaya"
            className="w-12 h-12 rounded-full shadow-md"
          />
          <a className="btn btn-ghost text-lg font-bold normal-case">
            SMK Negeri 4 Tasikmalaya
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 font-medium">
            <li><a onClick={() => navigate("/")}>Beranda</a></li>
            <li><a onClick={() => navigate("/Profil")}>Profil Sekolah</a></li>
            <li><a onClick={() => navigate("/Ekstrakurikuler")}>Ekstrakurikuler</a></li>
            <li><a onClick={() => navigate("/Galeri")}>Galeri</a></li>
            <li><a onClick={() => navigate("/Kontak")}>Kontak</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section>
        <div
          className="hero min-h-screen"
          style={{
            backgroundImage:
              "url(https://i.ytimg.com/vi/WxxF-n4kZqE/hq720.jpg)",
          }}
          data-aos="fade-zoom-in"
          data-aos-delay="200"
        >
          <div className="hero-overlay bg-opacity-60"></div>
          <div className="hero-content text-neutral-content text-center">
            <div className="max-w-md">
              <h1 className="mb-5 text-5xl font-bold drop-shadow-lg" data-aos="fade-down">
                Selamat Datang
              </h1>
              <p className="mb-5 text-lg" data-aos="fade-up" data-aos-delay="400">
                Di Profil Sekolah <br /> SMK Negeri 4 Tasikmalaya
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
            data-aos="zoom-in"
          />
          <div className="w-full lg:w-2/3" data-aos="fade-left">
            <h2 className="text-4xl font-bold mb-6 text-center lg:text-left">Sejarah, Visi & Misi</h2>

            {/* Accordion */}
            <div className="space-y-4">
              <div className="collapse collapse-plus bg-white border border-base-300 shadow">
                <input type="radio" name="accordion" defaultChecked />
                <div className="collapse-title font-semibold text-lg">
                  Sejarah SMK Negeri 4 Tasikmalaya
                </div>
                <div className="collapse-content text-justify leading-relaxed">
                  <p>
                    Sejalan dengan Program Pemerintah di bidang pendidikan menengah kejuruan pada saat itu yakni pemerataan akses, ditambah dengan keinginan masyarakat Kecamatan Purbaratu Kota Tasikmalaya, beberapa tokoh masyarakat dan pejabat setempat mengusulkan pendirian SMK Negeri kepada pemerintah daerah dan provinsi.
                  </p>
                  <p className="mt-3">
                    Setelah perjuangan panjang dari berbagai pihak, akhirnya pada tahun pelajaran <b>2010/2011</b> berdirilah <b>SMK Negeri 4 Tasikmalaya</b>. Awalnya membuka kompetensi keahlian <b>Teknik Komputer dan Jaringan</b> dengan 44 peserta didik baru. Proses belajar mengajar sempat menumpang di <b>SMP Negeri 17</b> dengan sekolah induk <b>SMK Negeri 2 Tasikmalaya</b>, serta tenaga pendidik yang masih dibantu oleh kedua sekolah tersebut.
                  </p>
                </div>
              </div>

              <div className="collapse collapse-plus bg-white border border-base-300 shadow">
                <input type="radio" name="accordion" />
                <div className="collapse-title font-semibold text-lg">Visi</div>
                <div className="collapse-content">
                  <p>
                    "TERWUJUDNYA LULUSAN YANG CERDAS, AKTIF, KOMPETITIF, ADAPTIF, DAN PRODUKTIF BERLANDASKAN IMAN DAN TAKWA"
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

      {/* Identitas Sekolah */}
      <section>
        <div className="overflow-x-auto" data-aos="fade-up" data-aos-delay="200">
          <h2 className="text-4xl font-bold mb-15 text-center lg:text-center mt-10 ">
              Identitas Sekolah
          </h2>
          <table className="table mb-30">
            <tbody>
              <tr className="hover:bg-base-300"><th>Nama Sekolah</th><td>SMKN 4 TASIKMALAYA</td></tr>
              <tr className="hover:bg-base-300"><th>NPSN</th><td>20276063</td></tr>
              <tr className="hover:bg-base-300"><th>NSS</th><td>401327810004</td></tr>
              <tr className="hover:bg-base-300"><th>Alamat</th><td>Jl.Depok RT 02 RW 05, Sukamenak, Kec.Purbaratu, Kota Tasikmalaya, Jawa Barat</td></tr>
              <tr className="hover:bg-base-300"><th>Telepon/Faks</th><td>0265-7528981</td></tr>
              <tr className="hover:bg-base-300"><th>Email</th><td>info@smkn4-tsm.sgh.id</td></tr>
              <tr className="hover:bg-base-300"><th>Website</th><td>https://www.smkn4-tsm.sch.id/</td></tr>
              <tr className="hover:bg-base-300"><th>Tahun Berdiri</th><td>Operasional Sejak 2010 / SK Pendirian 6 Februari 2012 SK No. 420/9/SK-BPPT/2012</td></tr>
              <tr className="hover:bg-base-300"><th>Kepala Sekolah</th><td>Kurniawan, S.PD, M,PD.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Kompetensi Keahlian */}
      <section className="p-10">
        <h2 className="text-4xl font-bold mb-10 text-center" data-aos="fade-up">Kompetensi Keahlian Di SMK Negeri 4 Tasikmalaya</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
          <div className="card bg-white w-80 shadow-lg rounded-xl overflow-hidden transform hover:scale-105 hover:shadow-2xl transition duration-300" data-aos="fade-up" data-aos-delay="100">
            <figure><img src="https://www.gamelab.id/uploads/news/berita-327-apa-itu-jurusan-rpl-dan-apa-saja-keunggulan-jurusan-rpl-share-20201110-152329.jpg" alt="PPLG" className="h-48 w-full object-cover" /></figure>
            <div className="p-5 text-center">
              <h2 className="font-bold text-2xl text-green-700">PPLG</h2>
              <p className="text-gray-600">Pengembangan Perangkat Lunak dan Gim</p>
            </div>
          </div>

          <div className="card bg-white w-80 shadow-lg rounded-xl overflow-hidden transform hover:scale-105 hover:shadow-2xl transition duration-300" data-aos="fade-up" data-aos-delay="200">
            <figure><img src="https://course-net.com/wp-content/uploads/2025/03/jurusan-teknik-komputer-dan-jaringan_.jpg" alt="TJKT" className="h-48 w-full object-cover" /></figure>
            <div className="p-5 text-center">
              <h2 className="font-bold text-2xl text-blue-700">TJKT</h2>
              <p className="text-gray-600">Teknik Jaringan Komputer dan Telekomunikasi</p>
            </div>
          </div>

          <div className="card bg-white w-80 shadow-lg rounded-xl overflow-hidden transform hover:scale-105 hover:shadow-2xl transition duration-300" data-aos="fade-up" data-aos-delay="300">
            <figure><img src="https://assets.promediateknologi.id/crop/0x0:0x0/750x500/webp/photo/2022/01/27/1032148082.jpg" alt="TBSM" className="h-48 w-full object-cover" /></figure>
            <div className="p-5 text-center">
              <h2 className="font-bold text-2xl text-red-700">TBSM</h2>
              <p className="text-gray-600">Teknik dan Bisnis Sepeda Motor</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-8 mt-8">
          <div className="card bg-white w-80 shadow-lg rounded-xl overflow-hidden transform hover:scale-105 hover:shadow-2xl transition duration-300" data-aos="fade-up" data-aos-delay="400">
            <figure><img src="https://www.smkn1trenggalek.net/wp-content/uploads/2019/02/8ffbd1c7-4463-4e81-b5fd-acbe938ed1eb.jpg" alt="TOI" className="h-48 w-full object-cover" /></figure>
            <div className="p-5 text-center">
              <h2 className="font-bold text-2xl text-purple-700">TOI</h2>
              <p className="text-gray-600">Teknik Otomasi Industri</p>
            </div>
          </div>

          <div className="card bg-white w-80 shadow-lg rounded-xl overflow-hidden transform hover:scale-105 hover:shadow-2xl transition duration-300" data-aos="fade-up" data-aos-delay="500">
            <figure><img src="https://smkn1banyuwangi.sch.id/gambar/galeri_jurusan/DKV.jpg" alt="DKV" className="h-48 w-full object-cover" /></figure>
            <div className="p-5 text-center">
              <h2 className="font-bold text-2xl text-orange-600">DKV</h2>
              <p className="text-gray-600">Desain Komunikasi Visual</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer sm:footer-horizontal rounded-t-md bg-neutral text-neutral-content p-10" data-aos="fade-up" data-aos-duration="1500">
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
            {/* Twitter */}
            <a href="https://twitter.com/smkn4tasik" target="_blank" rel="noopener noreferrer" aria-label="Twitter" className="hover:text-blue-400 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-2.723 0-4.928 2.206-4.928 4.928 0 .386.044.762.128 1.124-4.094-.205-7.725-2.166-10.157-5.144-.424.725-.666 1.565-.666 2.465 0 1.7.867 3.2 2.184 4.08-.807-.026-1.566-.247-2.229-.616v.062c0 2.376 1.693 4.357 3.946 4.808-.413.112-.849.171-1.296.171-.317 0-.626-.031-.927-.088.627 1.956 2.444 3.379 4.6 3.419-1.685 1.32-3.808 2.106-6.114 2.106-.397 0-.788-.023-1.175-.069 2.179 1.397 4.768 2.212 7.548 2.212 9.054 0 14.01-7.503 14.01-14.01 0-.213-.004-.425-.014-.636.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
            {/* YouTube */}
            <a href="https://www.youtube.com/@smkn4tasik" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-red-600 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current">
                <path d="M23.498 6.186c-.272-1.023-1.074-1.828-2.09-2.103C19.332 3.5 12 3.5 12 3.5s-7.332 0-9.408.583c-1.016.275-1.818 1.08-2.09 2.103C0 8.332 0 12 0 12s0 3.668.502 5.814c.272 1.023 1.074 1.828 2.09 2.103C4.668 20.5 12 20.5 12 20.5s7.332 0 9.408-.583c1.016-.275 1.818-1.08 2.09-2.103.502-2.146.502-5.814.502-5.814s0-3.668-.502-5.814zM9.75 15.02V8.98l6.25 3.02-6.25 3.02z"/>
              </svg>
            </a>
              {/* Facebook */}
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
            {/* Instagram */}
            <a href="https://www.instagram.com/smkn4tasik" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-pink-500 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.338 3.608 1.313.975.975 1.251 2.242 1.313 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.338 2.633-1.313 3.608-.975.975-2.242 1.251-3.608 1.313-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.338-3.608-1.313-.975-.975-1.251-2.242-1.313-3.608C2.175 15.747 2.163 15.367 2.163 12s.012-3.584.07-4.85c.062-1.366.338-2.633 1.313-3.608C4.521 2.501 5.788 2.225 7.154 2.163 8.42 2.105 8.8 2.163 12 2.163zm0-2.163C8.736 0 8.332.012 7.052.07 5.72.128 4.415.437 3.3 1.552 2.185 2.667 1.876 3.972 1.818 5.304.76 6.584.748 6.988.748 12s.012 5.416.07 6.696c.058 1.332.367 2.637 1.482 3.752 1.115 1.115 2.42 1.424 3.752 1.482 1.28.058 1.684.07 6.696.07s5.416-.012 6.696-.07c1.332-.058 2.637-.367 3.752-1.482 1.115-1.115 1.424-2.42 1.482-3.752.058-1.28.07-1.684.07-6.696s-.012-5.416-.07-6.696c-.058-1.332-.367-2.637-1.482-3.752C20.385.437 19.08.128 17.748.07 16.468.012 16.064 0 12 0zM12 5.838a6.162 6.162 0 1 0 0 12.324A6.162 6.162 0 0 0 12 5.838zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
            </a>
          </div>
        </nav>
      </footer>
    </>
  );
}
