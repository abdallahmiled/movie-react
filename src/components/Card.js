import React, { useState, useRef, useEffect } from "react";

const initialMovies = [

  {
    name: "Venom",
    img: "https://www.sonypictures.be/sites/belgium2/files/2021-01/venom_key.jpg",
    description: "Marvel anti-hero with dark powers",
    rates: 5,
  },
  {
    name: "Gotham",
    img: "https://upload.wikimedia.org/wikipedia/en/2/29/Gotham_%28season_2%29.jpg",
    description: "The dark origins of Gotham City",
    rates: 5,
  },
  {
    name: "Prison Break",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3B7Z_2yiHdCYvicgKcxLm9SBqL6QHbEGgMw&s",
    description: "A smart prison escape plan",
    rates: 5,
  },
  {
    name: "Sinister",
    img: "https://m.media-amazon.com/images/M/MV5BMjM3MTQ5NjA0OV5BMl5BanBnXkFtZTgwMzg2OTYyNTE@._V1_.jpg",
    description: "A dark supernatural mystery",
    rates: 4,
  },
  {
    name: "Hérédité",
    img: "https://m.media-amazon.com/images/M/MV5BOTMyMjFjNzAtMzdiYS00YTliLTllYTgtY2I3YzFlMjA3YWRkXkEyXkFqcGc@._V1_.jpg",
    description: "Family haunted by secrets",
    rates: 5,
  },
  {
    name: "The Exorcist",
    img: "https://cdn.kobo.com/book-images/faa40931-9c63-4045-9b16-57d7827d6064/353/569/90/False/the-exorcist.jpg",
    description: "A fight against demonic possession",
    rates: 5,
  },
  {
    name: "John Wick",
    img: "https://m.media-amazon.com/images/M/MV5BMTU2NjA1ODgzMF5BMl5BanBnXkFtZTgwMTM2MTI4MjE@._V1_FMjpg_UX1000_.jpg",
    description: "A deadly revenge story",
    rates: 5,
  },
  {
    name: "Extraction",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqm0it2RenJrxNjRsXUc9TKlx4Zj21ks3umA&s",
    description: "A dangerous rescue mission",
    rates: 3,
  },
  {
    name: "Forrest Gump",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJWjhfyzGYY43y5ABjbQ3Hp_vTF87ylCpTKw&s",
    description: "A simple life with big moments",
    rates: 2,
  },
  {
    name: "Joker",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCTQWvk4yv3r3wZhUjjjK0OCgrPXcT4bd94g&s",
    description: "The birth of a criminal mind",
    rates: 1,
  },
  {
    name: "Shawshank",
    img: "https://play-lh.googleusercontent.com/VPQQg8y0oTqnBk7NPdklj7P_dOmfk5K7dheS3LSAEXNuh-CeP8yLXeqxeoLYxlbVdov3LQRh51WCLMbtpcLI",
    description: "Hope inside a prison",
    rates: 1,
  },
  {
    name: "Hangover",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTled2ZPIgIzLbAJUUVAca_QZm2BgARjRJUg&s",
    description: "A crazy night gone wrong",
    rates: 2,
  },
  {
    name: "SuperBad",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1SW_X_5e8-JS4w7ld_hWarODeyP_zJaGepA&s",
    description: "One last wild teen night",
    rates: 3,
  },
  {
    name: "The Mask",
    img: "//resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p15854_p_v13_al.jpg",
    description: "A man with cartoon powers",
    rates: 2,
  },
  {
    name: "Mr. Bean",
    img: "https://m.media-amazon.com/images/M/MV5BZTFlZTIxMzYtZTU4Ny00YjZiLTg0OGMtOTFmNmI1ZDVmODQ3XkEyXkFqcGc@._V1_.jpg",
    description: "Pure silent comedy",
    rates: 4,
  },
  {
    name: "Lucy",
    img: "https://resizing.flixster.com/-XZAfHZM39UwaGJIFWKAE8fS0ak=/v3/t/assets/p10479310_p_v10_ar.jpg",
    description: "A woman with super intelligence",
    rates: 4,
  },
  {
    name: "King Kong",
    img: "https://imusic.b-cdn.net/images/item/original/175/5055201849175.jpg",
    description: "A giant ape tragedy",
    rates: 3,
  },
];

function MovieCard({ movie , setNewMovie}) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;

    const move = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      card.style.transform = `
        rotateX(${(-y / 20)}deg)
        rotateY(${(x / 20)}deg)
        scale(1.05)
      `;
    };

    const reset = () => {
      card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    };

    card.addEventListener("mousemove", move);
    card.addEventListener("mouseleave", reset);

    return () => {
      card.removeEventListener("mousemove", move);
      card.removeEventListener("mouseleave", reset);
    };
  }, []);

  return (
    <div className="card" ref={cardRef}>
      <img src={movie.img} alt={movie.name} />
      <h3>{movie.name}</h3>
      <p>{movie.description}</p>
      <span>⭐ {movie.rates}</span>
    </div>
  );
}

function AddMovieCard({ onClick }) {
  return (
    <div className="card add-card" onClick={onClick}>
      <span className="plus">+</span>
      <p>Add Movie</p>
    </div>
  );
}

export default function App() {
  const [movies, setMovies] = useState(initialMovies);
  const [showForm, setShowForm] = useState(false);

  const [newMovie, setNewMovie] = useState({
    name: "",
    img: "",
    description: "",
    rates: 1,
  });

  const handleAdd = () => {
    setMovies([...movies, newMovie]);
    setNewMovie({ name: "", img: "", description: "", rates: 1 });
    setShowForm(false);
  };

  return (
    <>
      <main className="grid">
        {movies.map((movie, i) => (
          <MovieCard key={i} movie={movie} />
        ))}

        <AddMovieCard onClick={() => setShowForm(true)} />
      </main>

      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h2>Add new movie</h2>

            <input
              placeholder="Movie name"
              value={newMovie.name}
              onChange={(e) =>
                setNewMovie({ ...newMovie, name: e.target.value })
              }
            />

            <input
              placeholder="Image URL"
              value={newMovie.img}
              onChange={(e) =>
                setNewMovie({ ...newMovie, img: e.target.value })
              }
            />

            <textarea
              placeholder="Description"
              value={newMovie.description}
              onChange={(e) =>
                setNewMovie({ ...newMovie, description: e.target.value })
              }
            />

            <input
              type="number"
              min="1"
              max="5"
              value={newMovie.rates}
              onChange={(e) =>
                setNewMovie({ ...newMovie, rates: e.target.value })
              }
            />

            <div className="actions">
              <button onClick={handleAdd}>Add</button>
              <button onClick={() => setShowForm(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
