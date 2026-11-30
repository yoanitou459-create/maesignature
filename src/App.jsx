import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    const $ = window.jQuery;

    if ($?.fn?.datepicker) {
      $("#datepicker").datepicker({
        uiLibrary: "bootstrap",
        locale: "fr-fr",
        format: "dd/mm/yyyy",
        weekStartDay: 1,
      });
    } else {
      document.getElementById("datepicker").type = "date";
    }

    if ($?.fn?.timepicker) {
      $("#timepicker").timepicker({ uiLibrary: "bootstrap", locale: "fr-fr" });
    } else {
      document.getElementById("timepicker").type = "time";
    }
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const message = [
      "Bonjour,",
      "",
      "Je souhaite prendre rendez-vous et vous contacter concernant les informations suivantes :",
      "",
      `Nom : ${formData.get("nom")}`,
      "",
      `Téléphone : ${formData.get("telephone")}`,
      "",
      `Date souhaitée : ${formData.get("date")}`,
      "",
      `Horaire souhaité : ${formData.get("horaire")}`,
      "",
      `Tarif / prestation choisie : ${formData.get("tarif")} / ${formData.get("prestation")}`,
      "",
      "Merci de me confirmer la disponibilité. Cordialement.",
    ].join("\n");
    const whatsappUrl = `https://wa.me/212674475091?${new URLSearchParams({
      text: message,
    }).toString()}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="contact_form" onSubmit={handleSubmit}>
      <div className="row">
        <div className="col-md-6">
          <input
            type="text"
            className="email_text"
            placeholder="Votre nom"
            name="nom"
            required
          />
        </div>
        <div className="col-md-6">
          <input
            type="tel"
            className="email_text"
            placeholder="Votre téléphone"
            name="telephone"
            required
          />
        </div>
      </div>
      <div className="row">
        <div className="col-md-6">
          <input
            id="datepicker"
            name="date"
            placeholder="Choisir une date"
            width="270"
            required
          />
        </div>
        <div className="col-md-6">
          <input
            id="timepicker"
            name="horaire"
            placeholder="Choisir un horaire"
            width="270"
            required
          />
        </div>
      </div>
      <div className="row">
        <div className="col-md-6">
          <div className="form-group">
            <select className="form-control" name="tarif" defaultValue="" required>
              <option value="" disabled>
                Choisir un tarif
              </option>
              <option value="200 MAD">200 MAD</option>
              <option value="300 MAD">300 MAD</option>
              <option value="400 MAD">400 MAD</option>
              <option value="500 MAD">500 MAD</option>
            </select>
          </div>
        </div>
        <div className="col-md-6">
          <div className="form-group">
            <select
              className="form-control"
              name="prestation"
              defaultValue=""
              required
            >
              <option value="" disabled>
                Choisir une prestation
              </option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value="4">4</option>
              <option value="5">5</option>
            </select>
          </div>
        </div>
      </div>
      <div className="book_btn">
        <button type="submit">Envoyer sur WhatsApp</button>
      </div>
    </form>
  );
}