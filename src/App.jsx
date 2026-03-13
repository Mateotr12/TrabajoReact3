import { HashRouter, Routes, Route } from "react-router-dom";

// Layout Components
import { Header } from "./features/layout/components/Header";
import Content from "./features/layout/components/Content";
import { Footer } from "./features/layout/components/Footer";

// Auth Components
import { Myaccount } from "./features/auth/components/Myaccount";
import { Mybuys } from "./features/auth/components/Mybuys";
import { Myfavorities } from "./features/auth/components/Myfavorites";

// Articles Components
import Articles from "./features/articles/components/Articles";
import { Offers } from "./features/articles/components/Offers";

function App() {
  return (
    <HashRouter>

      {/* HEADER */}
      <Header />

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Content />} />
        <Route path="/articles" element={<Articles />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/myaccount" element={<Myaccount />} />
        <Route path="/mybuys" element={<Mybuys />} />
        <Route path="/myfavorities" element={<Myfavorities />} />
      </Routes>

      {/* FOOTER */}
      <Footer />

    </HashRouter>
  );
}

export default App;