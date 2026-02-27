import './App.css';

const hobbies = [
  {
    name: "MMA",
    desc: "MMA საჭიროა ყველამ უნდა იცოდეს, მუღამში თუ შეხვედი მერე თავის დანებება რთულია",
    img: "https://images.wallpaperscraft.com/image/single/mixed_martial_arts_mma_wrestling_124946_3840x2400.jpg"
  },
  {
    name: "კოდირება",
    desc: "ძალიან სასიამოვნო პროცესია არ გააჩნია არანაირი საზღვარი",
    img: "https://wallpapers.com/images/featured/coding-background-9izlympnd0ovmpli.jpg"
  },
];

//ბუნების სურათები
const galleryImgs = [
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=300&fit=crop",
]

export default function App() {
  return (
    <div className="page">
      <div className="container">

        {/* სახელი და ფოტო */}
        <section className="hero">
          <div className="hero-text">
            <p className="hero-label">გამარჯობა, მე ვარ</p>
            <h1 className="name">ბა<em>ჩო</em></h1>
            <p className="surname">წიკლაური</p>
            <p style={{ color: "var(--muted)", lineHeight: 1.7, maxWidth: "380px" }}>
              პროგრამისტი და MMA-მებრძოლი. ვცხოვრობ თბილისში
              და ვცდილობ ვისწავლო react.
            </p>
          </div>
          <div className="hero-img-wrap">
            <img
              className="hero-img"
              src="https://scontent.ftbs4-2.fna.fbcdn.net/v/t39.30808-6/495249752_1222164689242618_3136820501606074800_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=111&ccb=1-7&_nc_sid=1d70fc&_nc_eui2=AeEc71oCEyKGP_eA7HtdO8hrTgvyYFwbVihOC_JgXBtWKPmZAzpu_YWEYkFa9fXGcNbMASi9NmWappuFN7L0Cv0F&_nc_ohc=OGcaifKMhwQQ7kNvwHeAMpb&_nc_oc=Adn2A_KbICDKsrH0f3EGhr5Fci9IwbZRTzV5Gf3sDPchIvEO40t1QjkBoIJfH5XPgWQ&_nc_zt=23&_nc_ht=scontent.ftbs4-2.fna&_nc_gid=wqEsNPrQlhsN1SMtmgvJBg&oh=00_Afu_ieaKMaIqA6oDxQ9udw7d5C0oRr9wB851UN03DKM1Uw&oe=69A239DE"
              alt="პროფილი"
            />
            <div className="hero-img-deco" />
          </div>
        </section>

       {/* სამი div */}
        <div className="info-row">
          <div className="card">
            <span className="card-icon">👤</span>
            <h1 className="card-label">სახელი</h1>
            <h1 className="card-value">ბაჩო</h1>
          </div>
          <div className="card">
            <span className="card-icon">📛</span>
            <h1 className="card-label">გვარი</h1>
            <h1 className="card-value">წიკლაური</h1>
          </div>
          <div className="card">
            <span className="card-icon">🎂</span>
            <h1 className="card-label">ასაკი</h1>
            <h1 className="card-value">17</h1>
          </div>
        </div>


        {/* ჰობი აქტივობა ... */}
        <h2 className="section-title">ჩემი <span>ჰობი</span></h2>
        <div className="hobbies-grid">
          {hobbies.map((h, i) => (
            <div className="hobby-card" key={i}>{/* თითოეული ჰობისთვის იქმნება ბარათი */}
              <img className="hobby-img" src={h.img} alt={h.name} />
              <div>
                <h1 className="hobby-name">{h.name}</h1>
                <p className="hobby-desc">{h.desc}</p>
              </div>
            </div>
          ))}{/* ამეებში ვიცი რომშეიძლება ქულა დამაკლოთ და ავხსნი თან ამას სხვაგანაც ვიყენებ */}
        </div>{/* მესამე ხაზზე მაქვს const ელემენტი სადაც მიწერია ორი ჰობი სწორედ ეგ ორი ჰობი გადმომაქვს აქ ოღონდ სტრუქტურას ვაძლევ სტილებს და ასე შემდეგ */}
        {/* მეორე ვარიანტი იყო რომ ორი div გამეკეთა მაგრამ მაგას ადრეც ვაკეთებდით და ახალი გზა ვცადე სტრუქტურის აწყობა გავდა ჯავასკრიპტში innerhtml  რომ ვწერდით და*/}
        {/* `ამათ შიგნით რომ ვწერდით ეგრედწოდებულ card-ებს ` {hobbies.map((h, i)ეს კოდი  map გადაივლის ყველა ელემენტზე და HTMl ის მსგავს სტრუქტურას აბრუნებს  , h ეს კიდე მასივია hobbies*/}
        {/* Gallery */}
        <h2 className="section-title">უბრალოდ <span>გალერეა </span></h2>
        <div className="gallery">
          {galleryImgs.map((src, i) => (
            <div className="gallery-item" key={i}>
              <img src={src} alt={`ფოტო ${i + 1}`} />
            </div>
          ))}
          <p className='p-tag'>დამატებით რამე ხომ უნდა გაგვეკეთა სამი ქულისთვის</p>
        </div>

        <div className="footer">
          © 2025 ყველა უფლება არ არის დაცული ბაჩო წიკლაურის მიერ
        </div>
      </div>
    </div>
  );
}