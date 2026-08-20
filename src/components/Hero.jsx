import heroImg from "../assets/gandalf-frodo-moria.jpeg";

function handleJoinClick() {
  alert("Comunidad llena");
}

export const Hero = () => {
  return (
    <section
      className="relative min-h-[85vh] flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImg})`, alt: "Gandalf y Frodo en Moria" }}
    >
      {/* Overlay: Moria Stone al 65% */}
      <div className="absolute inset-0 bg-moria-stone/65" />

      <div className="relative z-10 max-w-3xl mx-auto text-center px-4 sm:px-16">
        {/* Chip - sharp corners según el doc, no pill */}
        <span className="inline-block glass-surface rounded font-body text-[11px] font-semibold tracking-[0.05em] text-primary px-4 py-2 mb-8">
          Galdalf | Frodo
        </span>

        {/* Cita: EB Garamond Bold Italic, "manuscript feel" */}
        <blockquote className="font-headline italic font-semibold text-2xl sm:text-3xl md:text-4xl leading-snug text-on-surface mb-6">
          "Muchos de los que viven merecen la muerte. Y algunos de los que
          mueren merecen la vida.{" "}
          <span className="text-primary">¿Puedes dársela tú?</span>"
        </blockquote>

        <p className="font-body text-on-surface-variant text-sm sm:text-base mb-10">
          No te apresures a dispensar la muerte o el juicio. Ni siquiera los
          sabios pueden ver el fin de todos los caminos.
        </p>

        {/* Botón secundario "Ghost" con glow dorado en hover, radio soft (rounded, no full) */}
        <button
          onClick={handleJoinClick}
          className="font-display uppercase text-xs tracking-[0.1em] border border-outline text-primary hover:bg-primary hover:text-on-primary hover:glow-primary rounded px-6 py-3 transition-all inline-flex items-center gap-2"
        >
          Unirse a la comunidad
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
};
