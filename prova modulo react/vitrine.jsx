import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";

function Vitrine() {

  const [produtos, setProdutos] = useState([]);

  useEffect(() => {

    fetch("http://localhost:3000/produtos")
      .then(res => res.json())
      .then(data => setProdutos(data));

  }, []);

  return (

    <div className="vitrine">

      <h1>Vitrine de Livros</h1>

      <div className="grid-livros">

        {produtos.map(produto => (
          <BookCard key={produto.id} produto={produto} />
        ))}

      </div>

    </div>

  );

}

export default Vitrine;