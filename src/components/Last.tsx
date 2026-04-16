import { useNavigate } from "react-router-dom";

const Last = () => {

  const navigate = useNavigate();

  return (
    <div className="bg-dark h-80! flex justify-center items-center flex-column mb-5 dark:bg-white!">
        <h2 className="text-white font-serif dark:text-black!">Maxsus takliflar kutmoqda!</h2>
        <p className="text-gray-400 mt-2">Yangi kolleksiyamiz bilan tanishing 20% gacha chegirma oling.</p>
        <button onClick={() => navigate("allProducts")} className="bg-orange-500 hover:bg-orange-600 px-10 py-3 rounded-full! font-medium flex items-center gap-2 text-white">
            Hozir xarid qiling →
          </button>
    </div>
  );
}

export default Last;