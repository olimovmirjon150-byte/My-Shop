const Footer = () => {
  return (
    <footer>
        <div className="h-30 w-320! border-bottom mb-5 mx-auto flex justify-between">
            <div>
            <h5 className="font-serif dark:text-white!">My Shop</h5>
            <p className="text-gray-500 mt-2">Sifatli mahsulotlar, qulay narxlar. O'zbekistonning
                <br />
                 eng yaxshi onlayn do'koni.
            </p>
            </div>
            <div>
            <ul>
            <li className="font-medium dark:text-white!">Sahifalar</li>
            <li className="text-gray-500 hover:text-orange-500 cursor-pointer">Bosh sahifa</li>
            <li className="text-gray-500 hover:text-orange-500 cursor-pointer">Mahsulotlar</li>
            <li className="text-gray-500 hover:text-orange-500 cursor-pointer">Kategoryalar</li>
            </ul>
            </div>
            <div>
               <ul>
            <li className="font-medium dark:text-white!">Yordam</li>
            <li className="text-gray-500">Yetkazib berish</li>
            <li className="text-gray-500">Qaytarish</li>
            <li className="text-gray-500">Bog'lanish</li>
            </ul> 
            </div>
            <div>
                <ul>
            <li className="font-medium dark:text-white!">Aloqa</li>
            <li className="text-gray-500">info@myshop.uz</li>
            <li className="text-gray-500">+998 97 301 88 01</li>
            <li className="text-gray-500">Bukhara, Uzbekistan</li>
            </ul> 
            </div>
        </div>
        <div className="flex justify-center items-center">
            <p className="text-gray-400">© 2026 UzShop. Barcha huquqlar himoyalangan.</p>
        </div>
    </footer>
  );
}

export default Footer;