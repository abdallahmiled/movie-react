import React, { useEffect } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';

function Cards() {
  useEffect(() => {
   // pop-up
window.onload = () => {
	const popup = document.getElementById("popup");

	// Show the popup
	setTimeout(() => {
		popup.classList.add("show");
	}, 500); // Delay the show for 0.5 seconds for the smooth effect

	// Hide the popup after 6 seconds
	setTimeout(() => {
		popup.classList.remove("show");
	}, 10500); // 10 seconds + 0.5 seconds for the fade out effect
};

//end pop-up

const imageContainer = document.getElementById("image-container");
imageContainer.innerHTML = "";
 {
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
    img: "//encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdsiBUZYc0fy83cRB_pKIqW5XFUMFbcDnL5w&s",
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
  
  }


// Create image elements
movies.forEach((movie) => {

	// 1️⃣ wrapper للحركة
	const wrapper = document.createElement("div");
	wrapper.classList.add("image-wrapper");

	// position random على الـ wrapper
	wrapper.style.left = `${Math.random() * 100}vw`;
	wrapper.style.top = `${Math.random() * 90}vh`;

	// 2️⃣ الصورة نفسها
	const img = document.createElement("img");
	img.src = movie.img;
	img.classList.add("image-item");
  img.title =movie.name;

	// animation float تمشي على الـ wrapper موش على الصورة
	wrapper.style.animation = `float 5s ease-in-out infinite`; // مدة ثابتة بدل Math.random


	// ربط العناصر
	wrapper.appendChild(img);
	imageContainer.appendChild(wrapper);


	// Set random positions
	img.style.left = `${Math.random() * 100}vw`; // Spread out the images
	img.style.top = `${Math.random() * 90}vh`;

	// Apply both animations: float first, then rotate
	img.style.animation = `float ${Math.random() * 4 + 3}s ease-in-out infinite`;


	imageContainer.appendChild(img);

	// Pause floating animation on hover
	img.addEventListener("mouseover", () => {
		console.log("Hovering over an image!");
		img.style.animationPlayState = "paused";
	});

	img.addEventListener("mouseout", () => {
		img.style.animationPlayState = "running";
	});

	// Open lightbox on click
	img.addEventListener("click", (e) => {
  e.stopPropagation();
  openLightbox(movie); // تبعث الـ object كامل
});

});

// Add the floating and rotation animations to the head of the document
const style = document.createElement("style");
style.innerHTML = `
  @keyframes float {
    0% { transform: translate(0, 0); }
    50% { transform: translate(30px, 30px); }
    100% { transform: translate(0, 0); }
  }

  @keyframes rotateAfterFloat {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  .image-item {
    position: absolute;
    width: 200px;
    height: 150px;
    animation-play-state: running; /* Allow hover to pause animation */
  }
`;
document.head.appendChild(style);

// Function to open a lightbox
function openLightbox(movie) {
  const overlay = document.createElement("div");
  overlay.className = "lightbox-overlay";

  overlay.innerHTML = `
    <div style="text-align:center;color:white">
      <img src="${movie.img}" class="lightbox-image"/>
      <h2>${movie.name}</h2>
      <p>${movie.description}</p>
      <p>⭐ ${movie.rates}</p>
    </div>
  `;

  overlay.onclick = () => document.body.removeChild(overlay);
  document.body.appendChild(overlay);
}

// Lightbox Styling (additional CSS rules for the lightbox)
const lightboxStyle = document.createElement("style");
lightboxStyle.innerHTML = `
  .lightbox-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.8); /* Dark background */
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
  }

  .lightbox-image {
    max-width: 80%;
    max-height: 80%;
    border: 2px solid white; /* Optional border */
    box-shadow: 0 0 20px rgba(255, 255, 255, 0.5); /* Optional shadow */
    cursor: pointer; /* Show that it can be clicked to close */
  }
`;
document.head.appendChild(lightboxStyle);

  }, [])
  
  return (
  <div className='mycard'>
  <div id="popup" className="popup">
    <div className="popup-content">
      <button
  style={{
    fontSize: 70,
    background: "transparent",
    border: "none",
    cursor: "pointer"
  }}
>
  +
</button>
      <p className="popup-text">
      Would you like to add your own movie ?
      </p>
    </div>
  </div>
  <div id="image-container" />
  <div className="container">
    <div className="tilt-card" data-tilt="">
      <div className="tilt-card-front"></div>
      <div className="tilt-card-back"></div>
    </div>
  </div>
</div>

  )
}

export default Cards