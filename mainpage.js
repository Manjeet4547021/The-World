import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';  // Add this import
import Asia from './asia';
import Africa from './africa';

export default function MainPage() {
  const [selectedContinent, setSelectedContinent] = useState('');
  const navigate = useNavigate();  // Add this hook

  const openCountryPage = (e) => {
    const continent = e.target.value;
    if (continent) {
      // Navigate to a new route instead of just setting state
      navigate(`/${continent.toLowerCase()}`);
    }
  };

  // Update the topmenu click handlers
  const handleNavClick = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const renderContent = () => {
    switch (selectedContinent) {
      case 'asia':
        return (
          <>
            <div style={{ margin: 12 }}>
              <button onClick={clearSelection}>← Back</button>
            </div>
            <Asia />
          </>
        );

      case 'africa':
        return (
          <>
            <div style={{ margin: 12 }}>
              <button onClick={clearSelection}>← Back</button>
            </div>
            <Africa />
          </>
        );

      default:
        return (
          <>
            <div className="footer">
              <p>
                <marquee style={{ color: 'rgb(141,141,182)', fontSize: '18px' }}>
                  for more details contact us: +91 xxxxxxxxxx
                </marquee>
              </p>
            </div>

            <div className="column content">
              <div className="header">
                <h1><b>OUR CONTINENT</b></h1>
              </div>

              <h1><b>History of the continent</b></h1>

              <p>
                <b>Pangaea or Pangea</b> was a supercontinent that existed during the late
                Paleozoic and early Mesozoic eras. It assembled from the earlier continental
                units of Gondwana, Euramerica and Siberia during the Carboniferous period
                approximately 335 million years ago, and began to break apart about 200
                million years ago, at the end of the Triassic and beginning of the Jurassic.
                Pangaea was C-shaped, with the bulk of its mass stretching between Earth's
                northern and southern polar regions and surrounded by the superocean
                Panthalassa and the Paleo-Tethys and subsequent Tethys Oceans. Pangaea is
                the most recent supercontinent to have existed and was the first to be
                reconstructed by geologists.
              </p>

              <p>
                During the time of <b>Pangaea</b>, the continents were joined together in a
                single landmass, which had significant implications for Earth's climate,
                sea levels, and biodiversity. The formation of Pangaea led to the creation
                of vast inland deserts and a reduction in the number of coastlines, which
                affected marine life. The breakup of Pangaea eventually led to the formation
                of the continents as we know them today.
              </p>

              <p>
                It is believed that the name <b>Pangaea</b> comes from the Ancient Greek
                words "pan" (meaning "all") and "Gaia" (meaning "Earth"), thus translating
                to "all Earth". The concept of Pangaea was first proposed by the German
                meteorologist Alfred Wegener in 1912 as part of his theory of continental
                drift, which suggested that continents were once joined together and have
                since drifted apart.
              </p>

              <p>We know that Pangaea later separated into seven continents:</p>
              <ul>
                <li>Asia</li>
                <li>Africa</li>
                <li>North America</li>
                <li>South America</li>
                <li>Antarctica</li>
                <li>Europe</li>
                <li>Australia</li>
              </ul>
            </div>
          </>
        );
    }
  };

  return (
    <div>
      <ul className="topmenu">
        <li><a href="/" onClick={(e) => handleNavClick(e, '/')} className="active">Home</a></li>
        <li><a href="/news" onClick={(e) => handleNavClick(e, '/news')}>News</a></li>
        <li><a href="/contact" onClick={(e) => handleNavClick(e, '/contact')}>Contact</a></li>
        <li><a href="/about" onClick={(e) => handleNavClick(e, '/about')}>About</a></li>
      </ul>

      <div>
        <input
          type="text"
          placeholder="Search..."
          aria-label="Search"
          style={{ padding: '8px', fontSize: '16px', margin: '20px' }}
        />
      </div>

      <div style={{ margin: '20px' }}>
        <label htmlFor="countrySelect">Choose continent:</label>
        <select
          id="countrySelect"
          value={selectedContinent}
          onChange={openCountryPage}
          aria-label="Select continent"
          style={{ padding: '8px', fontSize: '16px', marginLeft: 8 }}
        >
          <option value="">--CONTINENT--</option>
          <option value="asia">ASIA</option>
          <option value="africa">AFRICA</option>
          <option value="north_america">NORTH AMERICA</option>
          <option value="south_america">SOUTH AMERICA</option>
          <option value="antarctica">ANTARCTICA</option>
          <option value="europe">EUROPE</option>
          <option value="australia">AUSTRALIA</option>
        </select>
      </div>

      {renderContent()}
    </div>
  );
}
