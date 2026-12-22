"use client";

import { useState, useEffect } from "react";

export default function ArtistsPage() {

  const allArtists = [
    { name: "Ahmed Alsaeed", category: "photography", role: "Photography", image: "/images/ahmed1.jpg" },
    { name: "Basma Moktar", category: "visual", role: "Visual Art & Sculpting", image: "/images/basma.jpg" },
    { name: "Marwa Abulenein", category: "visual", role: "Visual Art", image: "/images/mrwa1.jpg" },
    { name: "Dina Alazaatre", category: "visual", role: "Visual Art", image: "/images/dina1.jpg" },
    { name: "Fahad Alammar", category: "visual", role: "Visual Art", image: "/images/fahad1.jpg" },
    { name: "Mazin Andijani", category: "calligraphy", role: "Calligraphy", image: "/images/maziin.jpg" },
    { name: "Dr. Sawsan Alsajjan", category: "visual", role: "Visual Art", image: "/images/sawsan.jpg" },
    { name: "Sahila Rakhdari", category: "visual", role: "Visual Art & Illumination", image: "/images/sah111.jpg" },
    { name: "Stuart Williams", category: "photography", role: "Photography", image: "/images/steuart.jpg" },
    { name: "Tajaliyat", category: "calligraphy", role: "Calligraphy & Illumination", image: "/images/tjlyat.jpg" },
    { name: "Leena Al-Ayoobi", category: "visual", role: "Visual Art", image: "/images/leena1.jpg" },
    { name: "Waleed AlKawmani", category: "visual", role: "Visual Art", image: "/images/waleed1.jpg" },
    { name: "Dr. Siraj Allaf", category: "calligraphy", role: "Calligraphy", image: "/images/siraj1.jpg" },
    { name: "Zaki Alhashimi", category: "calligraphy", role: "Calligraphy", image: "/images/zkiphoto.jpg" },
  ];

  const [filter, setFilter] = useState("all");
  const [artists, setArtists] = useState<any[]>([]);
  const [selected, setSelected] = useState<any>(null);

  useEffect(() => {
    const basma = allArtists.find(a => a.name === "Basma Moktar");
    const others = allArtists.filter(a => a.name !== "Basma Moktar");
    const shuffled = others.sort(() => Math.random() - 0.5);
    setArtists(basma ? [basma, ...shuffled] : shuffled);
  }, []);

  const filteredArtists =
    filter === "all"
      ? artists
      : artists.filter((a) => a.category === filter);

  return (
    <main className="page">

      <h1 className="title">الفنانون</h1>

      <div className="artists-intro">
        <p className="intro-main">
          تفخر مآب بتمثيل مجموعة مختارة من الفنانين، لكلٍ منهم تجربته المتفردة
          ومسيرته الراسخة في مجاله.
        </p>

        <p className="intro-secondary">
          تتنوع ممارساتهم الفنية وتتقاطع في أصالة التجربة وخصوصية الرؤية،
          ليقدم كل فنان لغة بصرية تعبّر عن هويته ومسيرته، وتشكل مجتمعةً
          المشهد الفني الذي تمثله مآب.
        </p>
      </div>

      <div className="filters">
        <button
          onClick={() => setFilter("all")}
          className={filter === "all" ? "active" : ""}
        >
          All
        </button>

        <button
          onClick={() => setFilter("calligraphy")}
          className={filter === "calligraphy" ? "active" : ""}
        >
          Calligraphy
        </button>

        <button
          onClick={() => setFilter("photography")}
          className={filter === "photography" ? "active" : ""}
        >
          Photography
        </button>

        <button
          onClick={() => setFilter("visual")}
          className={filter === "visual" ? "active" : ""}
        >
          Visual Art
        </button>
      </div>

      <div className="grid">
        {filteredArtists.map((artist, i) => (
          <div
            key={i}
            className="card"
            onClick={() => setSelected(artist)}
          >
            <img src={artist.image} alt={artist.name} />
            <p className="name">{artist.name}</p>
            <p className="role">{artist.role}</p>
          </div>
        ))}
      </div>

      {selected && (
        <div
          className="modal"
          onClick={() => setSelected(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={selected.image} alt={selected.name} />
            <p className="title-modal">{selected.name}</p>
            <p className="meta">{selected.role}</p>
          </div>
        </div>
      )}

      <style jsx>{`
        .page {
          padding: 120px 20px;
          max-width: 1200px;
          margin: auto;
          text-align: center;
        }

        .artists-intro {
          max-width: 820px;
          margin: 0 auto 45px;
          line-height: 2;
        }

        .intro-main {
          margin: 0 0 10px;
          color: #ffffff;
          font-size: 18px;
          font-weight: 600;
        }

        .intro-secondary {
          margin: 0;
          color: #bdbdbd;
          font-size: 16px;
        }

        .filters {
          margin-bottom: 30px;
          display: flex;
          justify-content: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .filters button {
          padding: 8px 16px;
          border: 1px solid #f2d23b;
          background: transparent;
          color: #f2d23b;
          border-radius: 20px;
          cursor: pointer;
          transition: 0.3s;
        }

        .filters button.active,
        .filters button:hover {
          background: #f2d23b;
          color: black;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 15px;
        }

        @media (max-width: 900px) {
          .grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .card {
          border-radius: 8px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          background: #111;
        }

        .card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow:
            0 0 0 2px #f2d23b,
            0 10px 30px rgba(242, 210, 59, 0.2);
        }

        .card img {
          width: 100%;
          height: 260px;
          object-fit: cover;
          display: block;
        }

        @media (max-width: 768px) {
          .artists-intro {
            margin-bottom: 35px;
          }

          .intro-main {
            font-size: 17px;
          }

          .intro-secondary {
            font-size: 15px;
          }

          .card img {
            aspect-ratio: 3 / 4;
            height: auto;
            object-fit: contain;
            background: #111;
          }
        }

        .name {
          margin-top: 8px;
          font-weight: bold;
        }

        .role {
          font-size: 13px;
          color: #ccc;
          margin-bottom: 10px;
        }

        .modal {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.9);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 999;
        }

        .modal-content {
          text-align: center;
        }

        .modal img {
          max-width: 90vw;
          max-height: 65vh;
        }

        .title-modal {
          color: white;
          margin-top: 10px;
          font-size: 18px;
          font-weight: bold;
        }

        .meta {
          color: #ccc;
          margin-top: 5px;
        }
      `}</style>

    </main>
  );
}