# 📡 Formulaire d'Inscription InfoTelCom

Formulaire d'inscription pour le département Informatique & Télécommunications avec intégration d'envoi d'emails via **Resend API**.

## 🚀 Fonctionnalités

✅ Formulaire responsive et moderne  
✅ Validation côté client et serveur  
✅ Envoi d'emails automatique vers votre Gmail  
✅ Confirmation d'inscription au candidat  
✅ Designs épurés avec animations  

## 📋 Prérequis

- Node.js 16+ ([télécharger](https://nodejs.org))
- Compte Resend pour l'API d'emails ([resend.com](https://resend.com))
- Git

## 🔧 Installation Locale

### 1. Cloner le repository
```bash
git clone https://github.com/VOTRE_USERNAME/infotelcom-formulaire.git
cd infotelcom-formulaire
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Configurer les variables d'environnement
```bash
# Renommer le fichier d'exemple
cp .env.example .env

# Éditer .env et ajouter votre clé API Resend
# RESEND_API_KEY=your_actual_key_here
```

### 4. Démarrer le serveur
```bash
npm start
```

Le formulaire sera accessible à `http://localhost:3000`

## 📤 Déploiement

### Option 1 : Vercel (Recommandé) ⭐

Vercel intègre parfaitement les applications Node.js avec GitHub.

```bash
# Installer Vercel CLI
npm install -g vercel

# Déployer
vercel
```

**Puis configurer les variables d'environnement dans Vercel :**
1. Allez sur [vercel.com/dashboard](https://vercel.com/dashboard)
2. Sélectionnez votre projet
3. Settings → Environment Variables
4. Ajoutez `RESEND_API_KEY` avec votre clé

### Option 2 : Heroku

```bash
# Installer Heroku CLI
npm install -g heroku

# Déployer
heroku create infotelcom-formulaire
git push heroku main

# Configurer la variable d'environnement
heroku config:set RESEND_API_KEY=your_api_key
```

### Option 3 : Railway, Render, etc.

Ces services supportent aussi Node.js et GitHub. Connectez simplement votre repo et configurez les variables d'environnement.

## 🔐 Sécurité

⚠️ **IMPORTANT :**
- ✅ Ne commitez JAMAIS votre `.env` avec les vraies clés
- ✅ Utilisez `.env.example` pour les clés factices
- ✅ GitHub est configuré pour ignorer `.env` (voir `.gitignore`)
- ✅ Configurez toujours les vraies clés dans votre service de déploiement

## 📧 Configuration des Emails

### Email de destination
Les emails de soumission vont à : **infotelcomtech@gmail.com**

### Email d'expédition
Les emails sont envoyés depuis : **inscription@infotelcom.fr**

⚠️ **Note :** Vous devez vérifier le domaine dans Resend pour que les emails fonctionnent en production.

## 🛠️ Structure du Projet

```
infotelcom-formulaire/
├── formulaire_inscription_infotelcom.html  # Interface du formulaire
├── server.js                                # Backend Node.js/Express
├── package.json                             # Dépendances
├── .env.example                             # Template des variables d'env
├── .gitignore                               # Fichiers à ignorer
└── README.md                                # Ce fichier
```

## 📝 API Endpoints

### POST `/api/submit-form`
Soumet le formulaire d'inscription.

**Body (JSON) :**
```json
{
  "prenom": "Jean",
  "nom": "Dupont",
  "email": "jean@example.com",
  "indicatif": "+242",
  "telephone": "068498792",
  "option": "SIGL",
  "niveau": "1ere",
  "groupe": "A",
  "message": "Je suis enthousiaste...",
  "consent": true
}
```

**Réponse (200) :**
```json
{
  "success": true,
  "message": "Inscription envoyée avec succès",
  "id": "email_id_123"
}
```

## 🐛 Dépannage

### Les emails ne s'envoient pas
1. Vérifiez que `RESEND_API_KEY` est correctement défini
2. Vérifiez la page de [Resend Dashboard](https://resend.com/dashboard) pour les erreurs
3. Assurez-vous que votre domaine est vérifié dans Resend

### CORS errors
Si vous avez des erreurs CORS, assurez-vous que le frontend accède à la bonne URL du backend.

## 📞 Support

Pour des questions sur :
- **Resend API** : [docs.resend.com](https://docs.resend.com)
- **Express.js** : [expressjs.com](https://expressjs.com)
- **Déploiement** : Consultez la doc du service (Vercel, Heroku, etc.)

## 📄 Licence

MIT License - Libre d'utilisation dans du code open source ou fermé.

---

**Créé pour InfoTelCom** 📡
