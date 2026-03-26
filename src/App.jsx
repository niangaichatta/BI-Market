import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Marche from "./pages/Marche";
import Fruits from "./pages/Fruits";
import APropos from "./pages/APropos";
import Inscription from "./pages/inscription";
import InscriptionLivreur from "./pages/inscription-livreur";
import InscriptionClient from "./pages/inscription-client";
import InscriptionVendeur from "./pages/inscription-vendeur";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/marche" element={<Marche />} />
      <Route path="/marche/fruits" element={<Fruits />} />
      <Route path="/apropos" element={<APropos />} />
      <Route path="/inscription" element={<Inscription />} />
      <Route path="/inscription/livreur" element={<InscriptionLivreur />} />
      <Route path="/inscription/client" element={<InscriptionClient />} />
      <Route path="/inscription/vendeur" element={<InscriptionVendeur />} />
    </Routes>
  );
}

export default App;
