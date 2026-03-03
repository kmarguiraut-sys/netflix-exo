function Section(props) {
  const category = props.category;
  const images = props.images;

  return (
    <section className="body">
      {/*Quand j'utilise <body></body> pour nom de balise la console locale host m'affiche l'erreur suivante
       react-dom_client.js?v=5698aa90:16194 You are mounting a new body component when a previous one has not first unmounted. It is an error to render more than one body component at a time and attributes and children of these components will likely fail in unpredictable ways. Please only render a single instance of <body> and if you need to mount a new one, ensure any previous ones have unmounted first.
       Je ne comprends pas pourquoi, apparemment c'est à cause du DOM? Avec la balise <section></section> sa marche ??/*/}
      <h2>{category}</h2>

      <div className="body-row">
        {images.map((image, index) => (
          <img key={index} src={image} alt={category} />
        ))}
      </div>
    </section>
  );
}

export default Section;
