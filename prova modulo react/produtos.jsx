function BookCard({ produto }) {

  return (

    <div className="card">

      <img src={produto.imagem} alt={produto.titulo} />

      <h3>{produto.titulo}</h3>

      <p>{produto.autor}</p>

      <p>R$ {produto.preco}</p>

    </div>

  );

}

export default BookCard;