import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

// Charger les variables d'environnement
dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// Configuration du transport email Gmail
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'mayelealbertisaac@gmail.com',
    pass: process.env.GMAIL_PASSWORD || 'your_app_password_here'
  }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Route pour servir le formulaire
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Route pour traiter les soumissions du formulaire
app.post('/api/submit-form', async (req, res) => {
  try {
    const { prenom, nom, email, indicatif, telephone, option, niveau, groupe, message, consent } = req.body;

    // Validation basique
    if (!prenom || !nom || !email || !telephone || !option || !groupe || !consent) {
      return res.status(400).json({ error: 'Champs obligatoires manquants' });
    }

    // Formater le téléphone complet
    const telephoneComplet = `${indicatif}${telephone}`;

    // Créer le corps du message pour l'email
    const emailContent = `
      <h2>Nouvelle Inscription - InfoTelCom</h2>
      <hr />
      <h3>Informations Personnelles</h3>
      <p><strong>Prénom :</strong> ${prenom}</p>
      <p><strong>Nom :</strong> ${nom}</p>
      <p><strong>Email :</strong> ${email}</p>
      <p><strong>Téléphone :</strong> ${telephoneComplet}</p>
      
      <h3>Informations de Formation</h3>
      <p><strong>Filière :</strong> ${option}</p>
      <p><strong>Niveau :</strong> ${niveau}</p>
      <p><strong>Groupe :</strong> ${groupe}</p>
      
      ${message ? `<h3>Message</h3><p>${message.replace(/\n/g, '<br>')}</p>` : ''}
      
      <hr />
      <p><small>Inscription reçue le ${new Date().toLocaleString('fr-FR')}</small></p>
    `;

    // Envoyer l'email via Gmail à mayelealbertisaac@gmail.com
    await transporter.sendMail({
      from: 'mayelealbertisaac@gmail.com',
      to: 'mayelealbertisaac@gmail.com',
      subject: `Nouvelle inscription : ${prenom} ${nom} - ${option}`,
      html: emailContent
    });

    // Envoyer aussi un email de confirmation au candidat
    const confirmationEmail = `
      <h2>Confirmation d'Inscription - InfoTelCom</h2>
      <p>Bonjour ${prenom},</p>
      <p>Merci pour votre inscription à <strong>InfoTelCom</strong>.</p>
      <p>Nous avons bien reçu votre demande et l'examinerons dans les 24 heures. Vous recevrez une réponse par email.</p>
      <p><strong>Détails de votre inscription :</strong></p>
      <ul>
        <li>Filière : ${option}</li>
        <li>Groupe : ${groupe}</li>
        <li>Téléphone : ${telephoneComplet}</li>
      </ul>
      <p>Cordialement,<br>L'équipe InfoTelCom</p>
    `;

    await transporter.sendMail({
      from: 'mayelealbertisaac@gmail.com',
      to: email,
      subject: 'Confirmation de votre inscription - InfoTelCom',
      html: confirmationEmail
    });

    return res.status(200).json({
      success: true,
      message: 'Inscription envoyée avec succès',
      sentTo: 'infotelcomtech@gmail.com'
    });
  } catch (error) {
    console.error('❌ Erreur lors de l\'envoi :', error.message);
    return res.status(500).json({
      error: 'Erreur lors de l\'envoi du formulaire',
      details: error.message
    });
  }
});

// Port d'écoute
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Serveur InfoTelCom en écoute sur http://localhost:${PORT}`);
  console.log('📧 Les emails seront envoyés à : mayelealbertisaac@gmail.com');
});
