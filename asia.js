import React from 'react';

export default function Asia() {
  const openCountryPage = (e) => {
    const page = e.target.value;
    if (page) window.location.href = page;
  };

  return (
    <div className="asia-page">
      <ul className="topmenu">
        <li><a href="mainPage.html" className="active">Home</a></li>
        <li><a href="#news">News</a></li>
        <li><a href="contact.html">Contact</a></li>
        <li><a href="about.html">About</a></li>
      </ul>

      <div className="header" style={{ marginTop: 16 }}>
        <h1>Welcome to ASIA</h1>
      </div>

      <ul>
        <li>AREA :- 44,579,000 sq. km.</li>
        <li>POPULATION :- 4,694,576,167</li>
        <li>POPULATION DENSITY :- 100/km² (260/sq mi)</li>
        <li>GDP (PPP) :- $94.66 trillion</li>
        <li>GDP (nominal) :- $41.02 trillion</li>
        <li>GDP (per capita) :- $9,180</li>
        <li>
          RELIGIONS :- Islam (28.0%); Hinduism (22.8%); No religion (13.9%);
          Buddhism (11.1%); Chinese folk religion (9.7%); Christianity (8.4%);
          Ethnic religions (3.5%); New religions (1.3%); Other (1.3%)
        </li>
      </ul>

      <div className="country-select" style={{ margin: 20 }}>
        <label htmlFor="countrySelect"><b>Select a Country:</b></label>
        <select
          id="countrySelect"
          onChange={openCountryPage}
          style={{ padding: 8, fontSize: 16 }}
        >
          <option value="">--ASIA--</option>
          <option value="india.html">INDIA</option>
          <option value="china.html">CHINA</option>
          <option value="indonesia.html">INDONESIA</option>
          <option value="pakistan.html">PAKISTAN</option>
          <option value="bangladesh.html">BANGLADESH</option>
          <option value="japan.html">JAPAN</option>
          <option value="philippines.html">PHILIPPINES</option>
          <option value="vietnam.html">VIETNAM</option>
          <option value="iran.html">IRAN</option>
          <option value="turkey.html">TURKEY</option>
          <option value="thailand.html">THAILAND</option>
          <option value="myanmar.html">MYANMAR</option>
          <option value="southkorea.html">SOUTH KOREA</option>
          <option value="iraq.html">IRAQ</option>
          <option value="afghanistan.html">AFGHANISTAN</option>
          <option value="saudiarabia.html">SAUDI ARABIA</option>
          <option value="uzbekistan.html">UZBEKISTAN</option>
          <option value="malaysia.html">MALAYSIA</option>
          <option value="yemen.html">YEMEN</option>
          <option value="nepal.html">NEPAL</option>
          <option value="northkorea.html">NORTH KOREA</option>
          <option value="kazakhstan.html">KAZAKHSTAN</option>
          <option value="syria.html">SYRIA</option>
          <option value="srilanka.html">SRI LANKA</option>
          <option value="jordan.html">JORDAN</option>
          <option value="azerbaijan.html">AZERBAIJAN</option>
          <option value="unitedarabemirates.html">UNITED ARAB EMIRATES</option>
          <option value="tajikistan.html">TAJIKISTAN</option>
          <option value="israel.html">ISRAEL</option>
          <option value="laos.html">LAOS</option>
          <option value="lebanon.html">LEBANON</option>
          <option value="kyrgyzstan.html">KYRGYZSTAN</option>
          <option value="turkmenistan.html">TURKMENISTAN</option>
          <option value="singapore.html">SINGAPORE</option>
          <option value="oman.html">OMAN</option>
          <option value="palestine.html">STATE OF PALESTINE</option>
          <option value="kuwait.html">KUWAIT</option>
          <option value="georgia.html">GEORGIA</option>
          <option value="mongolia.html">MONGOLIA</option>
          <option value="qatar.html">QATAR</option>
          <option value="armenia.html">ARMENIA</option>
          <option value="bahrain.html">BAHRAIN</option>
          <option value="timorleste.html">TIMOR-LESTE</option>
          <option value="cyprus.html">CYPRUS</option>
          <option value="bhutan.html">BHUTAN</option>
          <option value="maldives.html">MALDIVES</option>
          <option value="brunei.html">BRUNEI</option>
        </select>
      </div>

      <h2><b>HISTORY OF ASIA</b></h2>
      <p>
        The history of Asia can be seen as the collective history of several
        distinct peripheral coastal regions such as East Asia, South Asia,
        Southeast Asia and the Middle East linked by the interior mass of the
        Eurasian steppe.
      </p>

      <p>
        The coastal periphery was the home to some of the world's earliest known
        civilizations and religions, with each of three regions developing early
        civilizations around fertile river valleys. These valleys were fertile
        because the soil there was rich and could bear many root crops. The
        civilizations in Mesopotamia, ancient India, and ancient China shared
        many similarities and likely exchanged technologies and ideas such as
        mathematics and the wheel. Other notions such as that of writing likely
        developed individually in each area. Cities, states, and then empires
        developed in these lowlands.
      </p>
      <p>
        The steppe region had long been inhabited by mounted nomads, and from the
        central steppes, they could reach all areas of the Asian continent. The
        northern part of the continent, covering much of Siberia was also
        inaccessible to the steppe nomads due to the dense forests and the
        tundra. These areas in Siberia were very sparsely populated
      </p>
      <p>
        The centre and periphery were kept separate by mountains and deserts. The
        Caucasus, Himalaya, Karakum Desert, and Gobi Desert formed barriers
        that the steppe horsemen could only cross with difficulty. While
        technologically and culturally the city dwellers were more advanced,
        they could do little militarily to defend against the mounted hordes of
        the steppe. However, the lowlands did not have enough open grasslands
        to support a large horsebound force. Thus the nomads who conquered
        states in the Middle East were soon forced to adapt to the local
        societies.
      </p>
      <p>
        The spread of Islam waved the Islamic Golden Age and the Timurid
        Renaissance, which later influenced the age of Islamic gunpowder
        empires.
      </p>
      <p>
        Asia's history features major developments seen in other parts of the
        world, as well as events that have affected those other regions. These
        include the trade of the Silk Road, which spread cultures, languages,
        religions, and diseases throughout Afro-Eurasian trade. Another major
        advancement was the innovation of gunpowder in medieval China, later
        developed by the Gunpowder empires, mainly by the Mughals and Safavids,
        which led to advanced warfare through the use of guns.
      </p>

      <h3><b>ANCIENT BRONZE AGE</b></h3>
      <p>1. South Asia — Lahuradewa (India)</p>
      <ul>
        <li>Date: 9000–8000 BC (C14 dating)</li>
        <li>Significance: Earliest Neolithic site in South Asia</li>
        <li>Key Feature: Evidence of rice cultivation.</li>
        <li>Context: Early development of settled agricultural life on the Indian subcontinent.</li>
      </ul>

      <p>Western Asia – Göbekli Tepe (Turkey)</p>
      <ul>
        <li>Date: 9500–8000 BC (Pre-Pottery Neolithic)</li>
        <li>Significance: Oldest known megalithic structures in the world.</li>
        <li>Key Feature: Monumental stone architecture predating sedentary farming.</li>
      </ul>

      <p>East Asia – Beifudi Site (China)</p>
      <ul>
        <li>Date: 8000–7000 BC</li>
        <li>Significance: Fills cultural and chronological gaps between Neolithic cultures.</li>
        <li>Key Feature: Early sedentary settlements and evidence of ritual life.</li>
      </ul>
    </div>
  );
}
