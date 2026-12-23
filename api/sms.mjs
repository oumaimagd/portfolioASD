export default {
  async fetch(request) {

    if (request.method !== "POST") {
      return new Response("Méthode non autorisée", {
        status: 405
      });
    }

    try {
      const data = await request.formData();

      const message = String(
        data.get("message") || ""
      ).trim();

      if (!message || message.length > 100) {
        return new Response("Message invalide", {
          status: 400
        });
      }

      const response = await fetch(
        "https://textbelt.com/text",
        {
          method: "POST",
          body: new URLSearchParams({
            phone: process.env.SMS_PHONE,
            message: message,
            key: process.env.TEXTBELT_KEY
          })
        }
      );

      const result = await response.json();

      if (result.success) {
        return new Response("SMS envoyé avec succès !");
      }

      return new Response(
        "Échec de l'envoi : " + result.error,
        { status: 400 }
      );

    } catch (error) {
      return new Response("Erreur serveur", {
        status: 500
      });
    }
  }
};