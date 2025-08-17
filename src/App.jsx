
import ProductCard from './component/ProductCard';


function App() {


  const productData = [
    {
      id: 1,
      image: "/img/converse_White.jpg",
      productName: "White Converse High-Tops",
      price: 3800,
      description: "Timeless classic, clean style for any outfit"

    },
    {
      id: 2,
      image: "/img/converse_Red.jpg",
      productName: "Red Converse High-Tops",
      price: 3600,
      description: "Bold and vibrant – stand out with every step."
    },
    {
      id: 3,
      image: "/img/converse_Yellow.jpg",
      productName: "Yellow Converse High-Tops",
      price: 3600,
      description: "Bright energy that adds sunshine to your look"

    },
    {
      id: 4,
      image: "/img/converse_Green.jpg",
      productName: "Green Converse High-Tops",
      price: 3500,
      description: "Sporty and fresh – a unique twist on a classic"

    },
    {
      id: 5,
      image: "/img/converse_Blue.jpg",
      productName: "Blue Converse High-Tops",
      price: 3600,
      description: "Cool retro vibes that never go out of fashion."

    },
    {
      id: 6,
      image: "/img/converse_Black.jpg",
      productName: "Black Converse High-Tops",
      price: 3800,
      description: "The ultimate everyday essential – iconic and versatile."

    },

  ]





  return (
    <div>
      <header style={{ textAlign: "center" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "bold", color: "#222", position: "relative", top: "90px" }}>Converse Shoes Product</h1>

      </header>
      <div className="container">
        {productData.map((product) => (

          <ProductCard
            key={product.id}
            image={product.image}
            productName={product.productName}
            price={product.price}
            description={product.description}
          />


        ))}
      </div>
    </div>

  )
}

export default App;



