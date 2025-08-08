import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import "./App.css";

// Araba Verileri 
const cars = [
  {
    id: 1,
    name: "Ferrari",
    images: [
      "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1592198084033-aade902d1aae?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1517994112540-009c47ea476b?q=80&w=1206&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    description: "Ferrari, hızlı ve lüks bir spor arabadır.",
    details: "Ferrari, 710 beygir gücüne sahip motoruyla saatte 350 km'yi aşabilir. Araç, 0-100 km/s hızlanmayı sadece 3 saniyede tamamlayabilir.",
    price: "$300,000",
  },
  {
    id: 2,
    name: "Lamborghini",
    images: [
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?q=80&w=1095&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1516515429572-bf32372f2409?q=80&w=1331&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    description: "Lamborghini, eşsiz tasarımıyla dikkat çeker.",
    details: "Lamborghini, 740 beygir gücünde V12 motoru ile hız tutkunu sürücüler için ideal bir seçenektir. 0-100 km/s hızlanmayı sadece 2.8 saniyede tamamlar.",
    price: "$350,000",
  },
  {
    id: 3,
    name: "Porsche",
    images: [
      "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=1170&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1170&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1634673970798-a15ae56f6c65?q=80&w=1228&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    description: "Porsche, performansı ve konforuyla ünlüdür.",
    details: "Porsche 911, 450 beygir gücüne sahip motoruyla mükemmel bir hızlanma sunar. 0-100 km/s hızlanma süresi sadece 4 saniyedir.",
    price: "$200,000",
  },
  {
    id: 4,
    name: "Bugatti Veyron",
    images: [
      "https://images.unsplash.com/photo-1662240879329-00ca7503bd0f?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1672658074978-9aa523239fa0?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1596809011210-34f77e175150?q=80&w=1170&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    description: "Bugatti Veyron, dünyanın en hızlı arabalarından biridir.",
    details: "W16 motoru ile 1500 beygir gücü üretir. 0-100 km/s hızlanma süresi sadece 2.5 saniyedir. Saatte 400 km hıza ulaşabilir.",
    price: "$2,500,000",
  },
  {
    id: 5,
    name: "McLaren P1",
    images: [
      "https://images.unsplash.com/photo-1622009869983-f743a058fc60?q=80&w=1170&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1715372028767-f89c9818634a?q=80&w=1173&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1652992252915-f9b6592a61a3?q=80&w=1332&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    description: "McLaren P1, ileri teknolojisi ve hız tutkusuyla dikkat çeker.",
    details: "Elektrikli ve benzinli motor kombinasyonu ile 903 beygir gücüne ulaşır. 0-100 km/s hızlanma süresi sadece 2.8 saniyedir.",
    price: "$1,000,000",
  },
  {
    id: 6,
    name: "Aston Martin DB11",
    images: [
      "https://images.unsplash.com/photo-1618486613525-c694bf152b2c?q=80&w=1170&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://plus.unsplash.com/premium_photo-1737559694289-955ffb75cfac?q=80&w=1112&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1608340821332-3a73fadd890c?q=80&w=1169&auto=format&fit=crop&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    ],
    description: "Aston Martin DB11, zarif tasarımı ve üstün sürüş özellikleri ile bilinir.",
    details: "V12 motoru ile 600 beygir gücüne sahiptir. 0-100 km/s hızlanmayı 3.7 saniyede tamamlar.",
    price: "$205,000",
  },
];

// Ana Sayfa Bileşeni
function Home() {
  const [selectedCar, setSelectedCar] = useState(null);

const handleCarClick = (car) => {
  setSelectedCar(car);

  // Öğenin var olma durumu
  const carDetailsElement = document.getElementById("car-details");
  if (carDetailsElement) {
    carDetailsElement.scrollIntoView({ behavior: "smooth" });
  }
};


  return (
    <TransitionGroup>
      <CSSTransition timeout={300} classNames="fade" key="home">
        <div className="home-page">
          {/* Hero Bölümü */}
          <header className="hero-section">
            <div className="hero-content">
              <h1>Yüksek Performanslı Arabalar</h1>
              <p>En hızlı, en lüks arabalarla tanışın.</p>
            </div>
          </header>

          {/* Araba Galerisi */}
          <div className="car-gallery">
            {cars.map((car) => (
              <div
                key={car.id}
                className="car-card"
                onClick={() => handleCarClick(car)}
              >
                <img src={car.images[0]} alt={car.name} />
                <h2>{car.name}</h2>
              </div>
            ))}
          </div>

          {/* Araba Detayları */}
          {selectedCar && (
            <CarDetails car={selectedCar} />
          )}

          {/* Daha Fazla Araba Keşfet */}
          <div className="more-cars">
            <h2>Daha Fazla Araba Keşfedin!</h2>
            <p>Farklı modelleri keşfetmek için daha fazla arabaya göz atın.</p>
          </div>
        </div>
      </CSSTransition>
    </TransitionGroup>
  );
}

// Araba Detayları Bileşeni
function CarDetails({ car }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = () => {
    if (currentImageIndex < car.images.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
    } else {
      setCurrentImageIndex(0); 
    }
  };

  const prevImage = () => {
    if (currentImageIndex > 0) {
      setCurrentImageIndex(currentImageIndex - 1);
    } else {
      setCurrentImageIndex(car.images.length - 1); 
    }
  };

  return (
    <div id="car-details" className="car-details">
      <h2>{car.name}</h2>
      <div className="carousel">
        <button className="carousel-button prev" onClick={prevImage}>{"<"}</button>
        <img src={car.images[currentImageIndex]} alt={car.name} />
        <button className="carousel-button next" onClick={nextImage}>{">"}</button>
      </div>
      <p>{car.description}</p>
      <p>{car.details}</p>
      <p><strong>Fiyat: {car.price}</strong></p>
    </div>
  );
}

// Hakkında Bileşeni
function About() {
  return (
    <div className="about-page">
      <div className="about-content">
        <h1 className="fade-in">Hakkında</h1>
        <p className="fade-in">Bu site 'Barış Bağatur' tarafından tasarlandı.</p>
        <div className="about-info fade-in">
          <h3>Hedefimiz</h3>
          <p>Yüksek performanslı spor arabalar hakkında detaylı bilgileri sunmak. Herkesin en iyi arabaları keşfetmesini sağlamak.</p>
        </div>
        <div className="about-info fade-in">
          <h3>Nasıl Çalışıyoruz?</h3>
          <p>Site, her araba için derinlemesine inceleme yapmanıza olanak sağlar. Araba galerisine göz atabilir ve istediğiniz arabaya tıklayarak detaylara ulaşabilirsiniz.</p>
        </div>
      </div>
    </div>
  );
}

// Altbilgi (Footer) Bileşeni
function Footer() {
  return (
    <footer className="App-footer">
      <p>2025 © Web Tasarım - React ile yapılmıştır</p>
    </footer>
  );
}

// Ana App Bileşeni
function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <nav className="nav-links">
            <ul>
              <li><Link to="/" className="nav-link">Ana Sayfa</Link></li>
              <li><Link to="/about" className="nav-link">Hakkında</Link></li>
            </ul>
          </nav>
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </header>
        <Footer />
      </div>
    </Router>
  );
}

export default App;