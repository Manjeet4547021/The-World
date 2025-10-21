import React from 'react';

export default function Africa() {
  const openCountryPage = (e) => {
    const page = e.target.value;
    if (page) window.location.href = page;
  };

  return (
    <div className="africa-page" style={{ padding: 16 }}>
      <ul className="topmenu">
        <li><a href="mainPage.html" className="active">Home</a></li>
        <li><a href="#news">News</a></li>
        <li><a href="contact.html">Contact</a></li>
        <li><a href="about.html">About</a></li>
      </ul>

      <div className="image" style={{ marginTop: 12 }}>
        <img
          src="Africa.png"
          alt="Map of Africa"
          style={{ width: 300, maxWidth: '100%', height: 'auto', display: 'block' }}
        />
      </div>

      <h1><strong>Welcome to AFRICA</strong></h1>

      <ul>
        <li>AREA: 30,368,609 sq. km.</li>
        <li>POPULATION: ~1.5 billion</li>
        <li>POPULATION DENSITY: ~52 people / sq. km</li>
        <li>GDP (nominal): $2.83 trillion</li>
        <li>GDP (PPP): $10.83 trillion</li>
        <li>GDP per capita: $1,930</li>
      </ul>

      <h3>Major religions</h3>
      <ul>
        <li>Christianity - 49.3%</li>
        <li>Islam - 42.8%</li>
        <li>Traditional African religions - 5.2%</li>
        <li>Hinduism - 1.5%</li>
        <li>Other - 1.2%</li>
      </ul>

      <div style={{ margin: '20px 0' }}>
        <label htmlFor="countrySelect"><strong>Choose country:</strong></label>
        <select
          id="countrySelect"
          onChange={openCountryPage}
          defaultValue=""
          aria-label="Select African country"
          style={{ padding: 8, fontSize: 16, marginLeft: 8 }}
        >
          <option value="">--AFRICA--</option>
          <option value="nigeria.html">NIGERIA</option>
          <option value="ethiopia.html">ETHIOPIA</option>
          <option value="egypt.html">EGYPT</option>
          <option value="drc.html">DR CONGO</option>
          <option value="tanzania.html">TANZANIA</option>
          <option value="southafrica.html">SOUTH AFRICA</option>
          <option value="kenya.html">KENYA</option>
          <option value="uganda.html">UGANDA</option>
          <option value="algeria.html">ALGERIA</option>
          <option value="sudan.html">SUDAN</option>
          <option value="morocco.html">MOROCCO</option>
          <option value="angola.html">ANGOLA</option>
          <option value="mozambique.html">MOZAMBIQUE</option>
          <option value="ghana.html">GHANA</option>
          <option value="madagascar.html">MADAGASCAR</option>
          <option value="cameroon.html">CAMEROON</option>
          <option value="cotedivoire.html">CÔTE D'IVOIRE</option>
          <option value="niger.html">NIGER</option>
          <option value="burkinafaso.html">BURKINA FASO</option>
          <option value="mali.html">MALI</option>
          <option value="malawi.html">MALAWI</option>
          <option value="zambia.html">ZAMBIA</option>
          <option value="senegal.html">SENEGAL</option>
          <option value="chad.html">CHAD</option>
          <option value="somalia.html">SOMALIA</option>
          <option value="zimbabwe.html">ZIMBABWE</option>
          <option value="guinea.html">GUINEA</option>
          <option value="rwanda.html">RWANDA</option>
          <option value="benin.html">BENIN</option>
          <option value="burundi.html">BURUNDI</option>
          <option value="tunisia.html">TUNISIA</option>
          <option value="southsudan.html">SOUTH SUDAN</option>
          <option value="togo.html">TOGO</option>
          <option value="sierraleone.html">SIERRA LEONE</option>
          <option value="libya.html">LIBYA</option>
          <option value="congo.html">CONGO</option>
          <option value="liberia.html">LIBERIA</option>
          <option value="centralafricanrepublic.html">CENTRAL AFRICAN REPUBLIC</option>
          <option value="mauritania.html">MAURITANIA</option>
          <option value="eritrea.html">ERITREA</option>
          <option value="namibia.html">NAMIBIA</option>
          <option value="gambia.html">GAMBIA</option>
          <option value="botswana.html">BOTSWANA</option>
          <option value="gabon.html">GABON</option>
          <option value="lesotho.html">LESOTHO</option>
          <option value="guinea-bissau.html">GUINEA-BISSAU</option>
          <option value="equatorialguinea.html">EQUATORIAL GUINEA</option>
          <option value="mauritius.html">MAURITIUS</option>
          <option value="eswatini.html">ESWATINI</option>
          <option value="djibouti.html">DJIBOUTI</option>
          <option value="comoros.html">COMOROS</option>
          <option value="caboverde.html">CABO VERDE</option>
          <option value="saotomeandprincipe.html">SAO TOME AND PRINCIPE</option>
          <option value="seychelles.html">SEYCHELLES</option>
        </select>
      </div>

      <h2>History of Africa</h2>
      <p>
        Archaic humans emerged out of Africa between 0.5 and 1.8 million years ago.
        Modern humans (Homo sapiens) first appeared in East Africa around 300,000–250,000 years ago.
        Written history began in Ancient Egypt and other early Nile valley and Sahelian states.
      </p>

      <p>
        Many kingdoms and empires rose and fell across the continent; oral tradition
        played a central role in preservation of history and culture in many regions.
      </p>

      <h2><strong>Ancient Bronze Age</strong></h2>
    </div>
  );
}
