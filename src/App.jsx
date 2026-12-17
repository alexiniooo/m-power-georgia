import { useMemo, useState } from "react";
import "./App.css";

const cars = [
  {
    name: "BMW M2",
    year: "2024",
    power: "460 HP",
    engine: "3.0L Twin-Turbo",
    acceleration: "4.1 წმ",
    category: "Coupe",
    image:
      "https://mediapool.bmwgroup.com/download/edown/pressclub/publicq?actEvent=scaleBig&attachment=1&dokNo=P90642467&quality=90&square=0",
  },
  {
    name: "BMW M3 Competition",
    year: "2024",
    power: "510 HP",
    engine: "3.0L Twin-Turbo",
    acceleration: "3.9 წმ",
    category: "Sedan",
    image:
      "https://mediapool.bmwgroup.com/download/edown/pressclub/publicq?actEvent=scaleBig&attachment=1&dokNo=P90550999&quality=90&square=0",
  },
  {
    name: "BMW M4 Competition",
    year: "2024",
    power: "510 HP",
    engine: "3.0L Twin-Turbo",
    acceleration: "3.9 წმ",
    category: "Coupe",
    image: "https://images.pistonheads.com/nimg/44127/_DSF5709.jpg",
  },
  {
    name: "BMW M5",
    year: "2024",
    power: "625 HP",
    engine: "4.4L V8 Twin-Turbo",
    acceleration: "3.3 წმ",
    category: "Sedan",
    image:
      "https://mediapool.bmwgroup.com/download/edown/pressclub/publicq?actEvent=scaleBig&attachment=1&dokNo=P90580757&quality=90&square=0",
  },
  {
    name: "BMW M6 Gran Coupe",
    year: "2018",
    power: "600 HP",
    engine: "4.4L V8 Twin-Turbo",
    acceleration: "3.9 წმ",
    category: "Sedan",
    image: "/images/IMG_5112.jpg",
  },
  {
    name: "BMW M8 Competition",
    year: "2024",
    power: "625 HP",
    engine: "4.4L V8 Twin-Turbo",
    acceleration: "3.2 წმ",
    category: "Coupe",
    image:
      "https://mediapool.bmwgroup.com/download/edown/pressclub/publicq?actEvent=scaleBig&attachment=1&dokNo=P90448625&quality=90&square=0",
  },
  {
    name: "BMW X3 M Competition",
    year: "2023",
    power: "510 HP",
    engine: "3.0L Twin-Turbo",
    acceleration: "3.8 წმ",
    category: "SUV",
    image:
      "https://mediapool.bmwgroup.com/download/edown/pressclub/publicq?actEvent=scaleBig&attachment=1&dokNo=P90423906&quality=90&square=0",
  },
  {
    name: "BMW X5 M Competition",
    year: "2024",
    power: "625 HP",
    engine: "4.4L V8 Twin-Turbo",
    acceleration: "3.9 წმ",
    category: "SUV",
    image:
      "https://mediapool.bmwgroup.com/download/edown/pressclub/publicq?actEvent=scaleBig&attachment=1&dokNo=P90517886&quality=90&square=0",
  },
  {
    name: "BMW X6 M Competition",
    year: "2024",
    power: "625 HP",
    engine: "4.4L V8 Twin-Turbo",
    acceleration: "3.8 წმ",
    category: "SUV",
    image:
      "https://mediapool.bmwgroup.com/download/edown/pressclub/publicq?actEvent=scaleBig&attachment=1&dokNo=P90495603&quality=90&square=0",
  },
];

const engineTypes = [
  {
    name: "S58",
    type: "3.0L INLINE-6 TWIN-TURBO",
    power: "460–510 HP",
    models: "BMW M2 / M3 / M4 / X3 M",
    description:
      "თანამედროვე BMW M-ის ექვსცილინდრიანი Twin-Turbo ძრავი. გამოირჩევა ძლიერი სიმძლავრით, სწრაფი რეაქციითა და ტიუნინგის პოტენციალით.",
  },
  {
    name: "S63",
    type: "4.4L V8 TWIN-TURBO",
    power: "600–625 HP",
    models: "BMW M5 / M6 / M8 / X5 M / X6 M",
    description:
      "BMW M-ის ძლიერი V8 Twin-Turbo ძრავი, რომელიც აერთიანებს მაღალ სიმძლავრეს, ძლიერ ბრუნვასა და გამორჩეულ ხასიათს.",
  },
];

const quizQuestions = [
  {
    question: "რომელი ძრავი გამოიყენება თანამედროვე BMW M3 და M4 მოდელებში?",
    answers: ["N55", "S58", "S65", "B48"],
    correct: 1,
    explanation:
      "BMW M3 და M4 Competition იყენებენ 3.0-ლიტრიან S58 Twin-Turbo ძრავს.",
  },
  {
    question: "რამდენი ცილინდრი აქვს BMW M-ის S63 ძრავს?",
    answers: ["4", "6", "8", "10"],
    correct: 2,
    explanation: "S63 არის 4.4-ლიტრიანი V8 Twin-Turbo ძრავი.",
  },
  {
    question:
      "რომელი მოდელია ამ კატალოგში ყველაზე სწრაფი 0–100 კმ/სთ მონაცემით?",
    answers: ["BMW M2", "BMW M5", "BMW M8 Competition", "BMW X3 M"],
    correct: 2,
    explanation:
      "კატალოგში მითითებული მონაცემებით M8 Competition-ს 3.2 წამი სჭირდება.",
  },
  {
    question: "რას ნიშნავს BMW M?",
    answers: ["Motorsport", "Maximum", "Modern", "Mechanical"],
    correct: 0,
    explanation: "BMW M განყოფილების სახელი Motorsport-იდან მოდის.",
  },
  {
    question: "რომელი მოდელია SUV ამ ჩამონათვალში?",
    answers: ["BMW M4", "BMW M6 Gran Coupe", "BMW X5 M", "BMW M8 Coupe"],
    correct: 2,
    explanation: "BMW X5 M არის მაღალი წარმადობის SUV.",
  },
  {
    question: "რომელი ძრავის კონფიგურაცია აქვს S58-ს?",
    answers: [
      "2.0L ოთხცილინდრიანი",
      "3.0L რიგითი ექვსცილინდრიანი",
      "4.4L V8",
      "6.0L V12",
    ],
    correct: 1,
    explanation: "S58 არის 3.0-ლიტრიანი რიგითი ექვსცილინდრიანი Twin-Turbo.",
  },
];

const parsePower = (value) => Number.parseInt(value, 10) || 0;

const parseSeconds = (value) => Number.parseFloat(value.replace(",", ".")) || 0;

function App() {
  const [activeFilter, setActiveFilter] = useState("ყველა");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [selectedCar, setSelectedCar] = useState(null);
  const [galleryCar, setGalleryCar] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [formSent, setFormSent] = useState(false);

  const [compareFirst, setCompareFirst] = useState("BMW M6 Gran Coupe");
  const [compareSecond, setCompareSecond] = useState("BMW M4 Competition");

  const [tuningCarName, setTuningCarName] = useState("BMW M4 Competition");
  const [tuningStage, setTuningStage] = useState("Stock");
  const [intakeOn, setIntakeOn] = useState(false);
  const [exhaustOn, setExhaustOn] = useState(false);

  const [quizIndex, setQuizIndex] = useState(0);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const firstCar = cars.find((car) => car.name === compareFirst);
  const secondCar = cars.find((car) => car.name === compareSecond);
  const tuningCar = cars.find((car) => car.name === tuningCarName) || cars[0];

  const filters = ["ყველა", "Coupe", "Sedan", "SUV"];

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const matchesFilter =
        activeFilter === "ყველა" || car.category === activeFilter;
      const matchesSearch = car.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  const ranking = useMemo(
    () =>
      [...cars].sort(
        (a, b) => parseSeconds(a.acceleration) - parseSeconds(b.acceleration)
      ),
    []
  );

  const tuningBasePower = parsePower(tuningCar.power);
  const stageBonus =
    tuningStage === "Stage 1" ? 50 : tuningStage === "Stage 2" ? 90 : 0;
  const intakeBonus = intakeOn ? 10 : 0;
  const exhaustBonus = exhaustOn ? 10 : 0;

  const estimatedPower =
    tuningBasePower + stageBonus + intakeBonus + exhaustBonus;

  const toggleFavorite = (name) => {
    setFavorites((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  const closeMenu = () => setMenuOpen(false);

  const handleImageError = (e) => {
    e.currentTarget.style.display = "none";
  };

  const answerQuiz = (answerIndex) => {
    if (quizAnswer !== null) return;

    setQuizAnswer(answerIndex);

    if (answerIndex === quizQuestions[quizIndex].correct) {
      setQuizScore((score) => score + 1);
    }
  };

  const nextQuestion = () => {
    if (quizIndex === quizQuestions.length - 1) {
      setQuizFinished(true);
    } else {
      setQuizIndex((index) => index + 1);
      setQuizAnswer(null);
    }
  };

  const restartQuiz = () => {
    setQuizIndex(0);
    setQuizAnswer(null);
    setQuizScore(0);
    setQuizFinished(false);
  };

  return (
    <>
      <header className="header">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-mark">M</span>
          <span>
            POWER<span className="logo-light"> GEORGIA</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="მენიუს გახსნა"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#home" onClick={closeMenu}>
            მთავარი
          </a>
          <a href="#about" onClick={closeMenu}>
            ჩვენ შესახებ
          </a>
          <a href="#catalog" onClick={closeMenu}>
            კატალოგი
          </a>
          <a href="#engine-room" onClick={closeMenu}>
            ძრავები
          </a>
          <a href="#gallery" onClick={closeMenu}>
            გალერეა
          </a>
          <a href="#tuning" onClick={closeMenu}>
            ტიუნინგი
          </a>
          <a href="#ranking" onClick={closeMenu}>
            რეიტინგი
          </a>
          <a href="#quiz" onClick={closeMenu}>
            Quiz
          </a>
          <a href="#comparison" onClick={closeMenu}>
            შედარება
          </a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>
            კონტაქტი
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <div className="eyebrow">
              <span></span> BMW M PERFORMANCE
            </div>

            <h1>
              THE POWER
              <br />
              OF <span>M.</span>
            </h1>

            <p>
              სიჩქარე შენი არჩევანია.
              <br />
              მეტი სიმძლავრე. მეტი ადრენალინი. ნამდვილი M ხასიათი.
            </p>

            <div className="hero-buttons">
              <a href="#catalog" className="btn-primary">
                მანქანების ნახვა ↗
              </a>
              <a href="#about" className="btn-outline">
                ჩვენ შესახებ
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>
                  625<span>+</span>
                </strong>
                <small>მაქსიმალური HP</small>
              </div>
              <div>
                <strong>
                  3.2<span>s</span>
                </strong>
                <small>0-100 კმ/სთ</small>
              </div>
              <div>
                <strong>M</strong>
                <small>განსაკუთრებული ხასიათი</small>
              </div>
            </div>
          </div>

          <div className="hero-bottom">BORN TO PERFORM — BMW M</div>
        </section>

        <section className="about section" id="about">
          <div className="section-tag">01 / ჩვენ შესახებ</div>

          <div className="about-grid">
            <div>
              <h2>
                ეს უბრალოდ
                <br />
                ავტომობილი <span>არ არის.</span>
              </h2>
            </div>

            <div className="about-text">
              <p>
                M POWER GEORGIA არის პლატფორმა BMW M-ის სამყაროს
                მოყვარულებისთვის. ჩვენი მიზანია წარმოგიდგინოთ M სერიის
                ავტომობილები, მათი ისტორია, ტექნოლოგიები და გამორჩეული
                შესაძლებლობები.
              </p>
              <a href="#catalog" className="text-link">
                აღმოაჩინე M სერია ↗
              </a>
            </div>
          </div>

          <div
            className="about-banner"
            style={{
              backgroundImage:
                'linear-gradient(90deg, rgba(0,0,0,0.85), rgba(0,0,0,0.15)), url("/images/IMG_5112.jpg")',
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="banner-text">
              <span>THE POWER OF M</span>
              <h3>
                სიჩქარე შენი
                <br />
                არჩევანია.
              </h3>
              <p>BMW 650i GRAN COUPE</p>
            </div>
          </div>
        </section>

        <section className="catalog section" id="catalog">
          <div className="section-tag">02 / ავტომობილების კოლექცია</div>

          <div className="section-heading">
            <div>
              <h2>
                ჩვენი <span>კატალოგი</span>
              </h2>
              <p>აირჩიე შენი M ავტომობილი.</p>
            </div>
            <div className="favorite-count">♡ {favorites.length} ფავორიტი</div>
          </div>

          <div className="catalog-controls">
            <div className="filters">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={
                    activeFilter === filter ? "filter active" : "filter"
                  }
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter === "ყველა" ? "ყველა მოდელი" : filter}
                </button>
              ))}
            </div>

            <input
              className="search"
              type="search"
              placeholder="მოძებნე ავტომობილი..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="car-grid">
            {filteredCars.map((car, index) => (
              <article className="car-card" key={car.name}>
                <div className="car-image">
                  <img
                    src={car.image}
                    alt={car.name}
                    loading="lazy"
                    onError={handleImageError}
                  />
                  <span className="car-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <button
                    className={
                      favorites.includes(car.name) ? "heart liked" : "heart"
                    }
                    onClick={() => toggleFavorite(car.name)}
                    aria-label="ფავორიტებში დამატება"
                  >
                    {favorites.includes(car.name) ? "♥" : "♡"}
                  </button>

                  <span className="car-category">{car.category}</span>
                </div>

                <div className="car-info">
                  <div className="car-year">{car.year} / BMW M SERIES</div>
                  <h3>{car.name}</h3>

                  <div className="car-specs">
                    <div>
                      <span>სიმძლავრე</span>
                      <strong>{car.power}</strong>
                    </div>
                    <div>
                      <span>ძრავი</span>
                      <strong>{car.engine}</strong>
                    </div>
                    <div>
                      <span>0–100 კმ/სთ</span>
                      <strong>{car.acceleration}</strong>
                    </div>
                  </div>

                  <button
                    className="details-btn"
                    onClick={() => setSelectedCar(car)}
                  >
                    დეტალურად <span>↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredCars.length === 0 && (
            <p className="no-results">ავტომობილი ვერ მოიძებნა.</p>
          )}
        </section>

        <section className="engine-room section" id="engine-room">
          <div className="section-tag">03 / M POWER ENGINE ROOM</div>

          <div className="engine-heading">
            <span>BMW M ENGINE TECHNOLOGY</span>
            <h2>
              ძალა იწყება <span>ძრავიდან.</span>
            </h2>
            <p>აღმოაჩინე BMW M-ის ცნობილი ძრავები და მათი შესაძლებლობები.</p>
          </div>

          <div className="engine-grid">
            {engineTypes.map((engine) => (
              <article className="engine-card" key={engine.name}>
                <div className="engine-card-top">
                  <span>BMW M POWER</span>
                  <strong>{engine.name}</strong>
                </div>
                <div className="engine-line"></div>
                <h3>{engine.type}</h3>
                <div className="engine-power">{engine.power}</div>
                <p>{engine.description}</p>
                <div className="engine-models">
                  <span>გამოიყენება მოდელებში:</span>
                  <strong>{engine.models}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="m-gallery section" id="gallery">
          <div className="section-tag">04 / BMW M GALLERY</div>
          <div className="new-section-heading">
            <span>VISUAL COLLECTION</span>
            <h2>
              BMW M <span>გალერეა</span>
            </h2>
            <p>დაათვალიერე M სერიის მოდელები. დააჭირე ფოტოს გასადიდებლად.</p>
          </div>

          <div className="gallery-grid">
            {cars.map((car) => (
              <button
                className="gallery-item"
                key={car.name}
                onClick={() => setGalleryCar(car)}
              >
                <img
                  src={car.image}
                  alt={car.name}
                  loading="lazy"
                  onError={handleImageError}
                />
                <span className="gallery-overlay">
                  <strong>{car.name}</strong>
                  <small>
                    {car.year} · {car.category}
                  </small>
                  <em>ფოტოს ნახვა ↗</em>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="tuning-section section" id="tuning">
          <div className="section-tag">05 / M TUNING STUDIO</div>
          <div className="new-section-heading">
            <span>BUILD YOUR OWN M</span>
            <h2>
              შექმენი შენი <span>BMW M.</span>
            </h2>
            <p>
              აირჩიე მოდელი და ტიუნინგის კომპონენტები სავარაუდო სიმძლავრის
              სანახავად.
            </p>
          </div>

          <div className="tuning-layout">
            <div className="tuning-controls">
              <label>
                ავტომობილის არჩევა
                <select
                  value={tuningCarName}
                  onChange={(e) => setTuningCarName(e.target.value)}
                >
                  {cars.map((car) => (
                    <option key={car.name} value={car.name}>
                      {car.name}
                    </option>
                  ))}
                </select>
              </label>

              <div className="tuning-label">ტიუნინგის დონე</div>

              <div className="stage-options">
                {["Stock", "Stage 1", "Stage 2"].map((stage) => (
                  <button
                    key={stage}
                    className={
                      tuningStage === stage
                        ? "stage-option selected"
                        : "stage-option"
                    }
                    onClick={() => setTuningStage(stage)}
                  >
                    {stage}
                    <small>
                      {stage === "Stock"
                        ? "ქარხნული"
                        : stage === "Stage 1"
                        ? "+50 HP*"
                        : "+90 HP*"}
                    </small>
                  </button>
                ))}
              </div>

              <div className="tuning-label">დამატებითი კომპონენტები</div>

              <label className="tuning-check">
                <input
                  type="checkbox"
                  checked={intakeOn}
                  onChange={(e) => setIntakeOn(e.target.checked)}
                />
                <span>
                  <strong>Performance Intake</strong>
                  <small>სავარაუდოდ +10 HP*</small>
                </span>
              </label>

              <label className="tuning-check">
                <input
                  type="checkbox"
                  checked={exhaustOn}
                  onChange={(e) => setExhaustOn(e.target.checked)}
                />
                <span>
                  <strong>Performance Exhaust</strong>
                  <small>სავარაუდოდ +10 HP*</small>
                </span>
              </label>

              <p className="tuning-disclaimer">
                *ეს არის პირობითი გამოთვლა და არა დინოსტენდით დადასტურებული
                შედეგი. რეალური მატება დამოკიდებულია ძრავზე, საწვავზე,
                პროგრამასა და ნაწილებზე.
              </p>
            </div>

            <div className="tuning-result">
              <div className="tuning-result-top">
                <span>YOUR BUILD</span>
                <strong>{tuningCar.name}</strong>
              </div>

              <img
                src={tuningCar.image}
                alt={tuningCar.name}
                onError={handleImageError}
              />

              <div className="power-comparison">
                <div>
                  <small>ქარხნული სიმძლავრე</small>
                  <strong>
                    {tuningBasePower} <span>HP</span>
                  </strong>
                </div>
                <div className="power-arrow">→</div>
                <div>
                  <small>სავარაუდო სიმძლავრე</small>
                  <strong className="estimated-power">
                    {estimatedPower} <span>HP</span>
                  </strong>
                </div>
              </div>

              <div className="tuning-summary">
                <span>{tuningStage}</span>
                {intakeOn && <span>Intake</span>}
                {exhaustOn && <span>Exhaust</span>}
                {!intakeOn && !exhaustOn && tuningStage === "Stock" && (
                  <span>ქარხნული კონფიგურაცია</span>
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="ranking-section section" id="ranking">
          <div className="section-tag">06 / PERFORMANCE RANKING</div>
          <div className="new-section-heading">
            <span>0–100 KM/H CHALLENGE</span>
            <h2>
              სიჩქარის <span>რეიტინგი.</span>
            </h2>
            <p>კატალოგში მითითებული 0–100 კმ/სთ მონაცემების მიხედვით.</p>
          </div>

          <div className="ranking-list">
            {ranking.map((car, index) => (
              <div className="ranking-row" key={car.name}>
                <strong className="rank-number">
                  {String(index + 1).padStart(2, "0")}
                </strong>
                <img
                  src={car.image}
                  alt={car.name}
                  loading="lazy"
                  onError={handleImageError}
                />
                <div className="rank-car-info">
                  <h3>{car.name}</h3>
                  <span>
                    {car.power} · {car.engine}
                  </span>
                </div>
                <div className="rank-time">
                  <strong>{car.acceleration}</strong>
                  <small>0–100 კმ/სთ</small>
                </div>
              </div>
            ))}
          </div>

          <p className="ranking-note">
            მონაცემები საინფორმაციოა და შეიძლება განსხვავდებოდეს წლის, ბაზრის,
            ამძრავისა და კონკრეტული ვერსიის მიხედვით.
          </p>
        </section>

        <section className="quiz-section section" id="quiz">
          <div className="section-tag">07 / BMW M QUIZ</div>
          <div className="new-section-heading">
            <span>TEST YOUR M KNOWLEDGE</span>
            <h2>
              რამდენად კარგად <span>იცნობ BMW M-ს?</span>
            </h2>
            <p>უპასუხე კითხვებს და შეამოწმე შენი ცოდნა BMW M-ის შესახებ.</p>
          </div>

          <div className="quiz-card">
            {!quizFinished ? (
              <>
                <div className="quiz-progress">
                  <span>
                    კითხვა {quizIndex + 1} / {quizQuestions.length}
                  </span>
                  <span>ქულა: {quizScore}</span>
                </div>

                <div className="quiz-progress-track">
                  <span
                    style={{
                      width: `${
                        ((quizIndex + 1) / quizQuestions.length) * 100
                      }%`,
                    }}
                  />
                </div>

                <h3 className="quiz-question">
                  {quizQuestions[quizIndex].question}
                </h3>

                <div className="quiz-answers">
                  {quizQuestions[quizIndex].answers.map((answer, index) => {
                    const isCorrect =
                      index === quizQuestions[quizIndex].correct;
                    const isSelected = quizAnswer === index;
                    let className = "quiz-answer";

                    if (quizAnswer !== null && isCorrect)
                      className += " correct";
                    else if (quizAnswer !== null && isSelected)
                      className += " incorrect";

                    return (
                      <button
                        className={className}
                        key={answer}
                        onClick={() => answerQuiz(index)}
                        disabled={quizAnswer !== null}
                      >
                        <span>{String.fromCharCode(65 + index)}</span>
                        {answer}
                        {quizAnswer !== null && isCorrect && <b>✓</b>}
                        {quizAnswer !== null && isSelected && !isCorrect && (
                          <b>✕</b>
                        )}
                      </button>
                    );
                  })}
                </div>

                {quizAnswer !== null && (
                  <div className="quiz-feedback">
                    <strong>
                      {quizAnswer === quizQuestions[quizIndex].correct
                        ? "სწორია! +1 ქულა"
                        : "არასწორია!"}
                    </strong>
                    <p>{quizQuestions[quizIndex].explanation}</p>
                    <button className="btn-primary" onClick={nextQuestion}>
                      {quizIndex === quizQuestions.length - 1
                        ? "შედეგის ნახვა"
                        : "შემდეგი კითხვა"}{" "}
                      ↗
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="quiz-result">
                <span>QUIZ COMPLETED</span>
                <strong>
                  {quizScore} / {quizQuestions.length}
                </strong>
                <h3>
                  {quizScore === quizQuestions.length
                    ? "შესანიშნავია! ნამდვილი M ექსპერტი ხარ!"
                    : quizScore >= 4
                    ? "ძალიან კარგი შედეგია!"
                    : quizScore >= 2
                    ? "კარგი დასაწყისია — კიდევ სცადე!"
                    : "დროა BMW M-ის შესახებ მეტი გაიგო!"}
                </h3>
                <p>
                  შენ დააგროვე {quizScore} ქულა {quizQuestions.length}-დან.
                </p>
                <button className="btn-primary" onClick={restartQuiz}>
                  თავიდან დაწყება ↻
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="comparison-section section" id="comparison">
          <div className="section-tag">08 / BMW COMPARISON</div>
          <div className="comparison-heading">
            <span>COMPARE YOUR BMW</span>
            <h2>
              შეადარე <span>BMW მოდელები</span>
            </h2>
            <p>აირჩიე ორი ავტომობილი და შეადარე მათი ტექნიკური მონაცემები.</p>
          </div>

          <div className="comparison-selects">
            <div>
              <label htmlFor="compare-first">პირველი ავტომობილი</label>
              <select
                id="compare-first"
                value={compareFirst}
                onChange={(e) => setCompareFirst(e.target.value)}
              >
                {cars.map((car) => (
                  <option key={car.name} value={car.name}>
                    {car.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="versus">VS</div>
            <div>
              <label htmlFor="compare-second">მეორე ავტომობილი</label>
              <select
                id="compare-second"
                value={compareSecond}
                onChange={(e) => setCompareSecond(e.target.value)}
              >
                {cars.map((car) => (
                  <option key={car.name} value={car.name}>
                    {car.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {firstCar && secondCar && (
            <div className="comparison-table">
              <div className="comparison-car-names">
                <div>
                  <img
                    src={firstCar.image}
                    alt={firstCar.name}
                    onError={handleImageError}
                  />
                  <h3>{firstCar.name}</h3>
                </div>
                <span>VS</span>
                <div>
                  <img
                    src={secondCar.image}
                    alt={secondCar.name}
                    onError={handleImageError}
                  />
                  <h3>{secondCar.name}</h3>
                </div>
              </div>

              {[
                ["წელი", firstCar.year, secondCar.year],
                ["სიმძლავრე", firstCar.power, secondCar.power],
                ["ძრავი", firstCar.engine, secondCar.engine],
                ["0–100 კმ/სთ", firstCar.acceleration, secondCar.acceleration],
                ["კატეგორია", firstCar.category, secondCar.category],
              ].map(([label, first, second]) => (
                <div className="comparison-row" key={label}>
                  <strong>{first}</strong>
                  <span>{label}</span>
                  <strong>{second}</strong>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="features section" id="features">
          <div className="section-tag">09 / შესაძლებლობები</div>
          <h2>
            რას გთავაზობთ <span>M POWER</span>
          </h2>

          <div className="features-grid">
            <div className="feature-card">
              <span className="feature-icon">01</span>
              <h3>ტექნიკური მონაცემები</h3>
              <p>
                გაეცანი თითოეული მოდელის ძრავს, სიმძლავრესა და დინამიკურ
                მონაცემებს.
              </p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">02</span>
              <h3>მოდელების კატალოგი</h3>
              <p>აღმოაჩინე BMW M-ის სპორტული ავტომობილების კოლექცია.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">03</span>
              <h3>ფავორიტები</h3>
              <p>
                შეინახე შენთვის საინტერესო ავტომობილები და მარტივად იპოვე ისინი.
              </p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">04</span>
              <h3>M Tuning Studio</h3>
              <p>
                შეარჩიე ტიუნინგის დონე და ნახე სიმძლავრის სავარაუდო ცვლილება.
              </p>
            </div>
          </div>
        </section>

        <section className="contact section" id="contact">
          <div className="section-tag">10 / დაგვიკავშირდი</div>

          <div className="contact-grid">
            <div>
              <h2>
                დავიწყოთ
                <br />
                <span>საუბარი.</span>
              </h2>
              <p>გაქვს შეკითხვა BMW M-ის შესახებ? მოგვწერე.</p>
              <div className="contact-line">M POWER GEORGIA · TBILISI</div>
            </div>

            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                setFormSent(true);
              }}
            >
              <label>
                სახელი
                <input required placeholder="შენი სახელი" />
              </label>
              <label>
                ელფოსტა
                <input required type="email" placeholder="example@email.com" />
              </label>
              <label>
                შეტყობინება
                <textarea
                  required
                  rows="4"
                  placeholder="დაწერე შეტყობინება..."
                />
              </label>
              <button className="btn-primary" type="submit">
                შეტყობინების გაგზავნა ↗
              </button>
              {formSent && (
                <p className="form-success">
                  მადლობა! ფორმა შევსებულია. რეალური გაგზავნისთვის საჭიროა
                  სერვერთან დაკავშირება.
                </p>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="logo">
          <span className="logo-mark">M</span>
          POWER GEORGIA
        </a>
        <p>სიჩქარე. ძალა. ემოცია.</p>
        <span>© 2026 M POWER GEORGIA. ყველა უფლება დაცულია.</span>
      </footer>

      {selectedCar && (
        <div className="modal-backdrop" onClick={() => setSelectedCar(null)}>
          <div className="car-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedCar(null)}
            >
              ✕
            </button>
            <img
              src={selectedCar.image}
              alt={selectedCar.name}
              onError={handleImageError}
            />
            <div className="modal-content">
              <span className="section-tag">BMW M PERFORMANCE</span>
              <h2>{selectedCar.name}</h2>
              <p>{selectedCar.year} წლის მოდელი</p>
              <div className="modal-specs">
                <div>
                  <small>სიმძლავრე</small>
                  <strong>{selectedCar.power}</strong>
                </div>
                <div>
                  <small>ძრავი</small>
                  <strong>{selectedCar.engine}</strong>
                </div>
                <div>
                  <small>აჩქარება</small>
                  <strong>{selectedCar.acceleration}</strong>
                </div>
              </div>
              <button
                className="btn-primary"
                onClick={() => toggleFavorite(selectedCar.name)}
              >
                {favorites.includes(selectedCar.name)
                  ? "ფავორიტებიდან წაშლა"
                  : "♡ ფავორიტებში დამატება"}
              </button>
            </div>
          </div>
        </div>
      )}

      {galleryCar && (
        <div className="gallery-lightbox" onClick={() => setGalleryCar(null)}>
          <button className="gallery-close" onClick={() => setGalleryCar(null)}>
            ✕
          </button>
          <div
            className="gallery-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={galleryCar.image}
              alt={galleryCar.name}
              onError={handleImageError}
            />
            <div>
              <h2>{galleryCar.name}</h2>
              <p>
                {galleryCar.year} · {galleryCar.power} · {galleryCar.category}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
