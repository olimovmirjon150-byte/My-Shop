import { useNavigate } from "react-router-dom";

const Hero = () => {

  const navigate = useNavigate();

  return (
    <section className="relative w-full h-[500px] mt-3">
      {/* background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('/public/hero-bg-e0-1UkWa.jpg')",
        }}
      />
      <div className="absolute inset-0 to-transparent" />
      <div className="relative max-w-7xl mx-auto h-full flex items-center px-6">
        <div className="text-white max-w-xl">
          <h1 className="text-5xl font-serif leading-tight mb-6">
            Zamonaviy uslub,
            <br />
            sifatli tanlov
          </h1>
          <p className="text-lg mb-8 text-gray-400">
            O'zbekistonning eng yaxshi onlayn do'konida xarid qiling
          </p>
          <button onClick={() => navigate("allProducts")} className="bg-orange-500 hover:bg-orange-600 px-10 py-3 rounded-full! font-medium flex items-center gap-2">
            Xarid qilish →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;