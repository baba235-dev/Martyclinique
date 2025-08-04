# 🏥 MartyClinique - Installation et Configuration

## 📋 Prérequis

- **Node.js** (version 18 ou supérieure)
- **XAMPP** avec MySQL
- **Navigateur web moderne**

## 🔧 Installation XAMPP et Configuration MySQL

### 1. Télécharger et Installer XAMPP
1. Téléchargez XAMPP depuis [https://www.apachefriends.org/](https://www.apachefriends.org/)
2. Installez XAMPP sur votre machine
3. Lancez le **XAMPP Control Panel**

### 2. Démarrer les Services
1. Dans le XAMPP Control Panel, cliquez sur **"Start"** pour :
   - **Apache** (serveur web)
   - **MySQL** (base de données)
2. Vérifiez que les deux services affichent un statut vert

### 3. Créer la Base de Données
1. Ouvrez votre navigateur et allez sur [http://localhost/phpmyadmin](http://localhost/phpmyadmin)
2. Cliquez sur **"Nouvelle"** dans le menu de gauche
3. Créez une nouvelle base de données nommée : `martyclinique`
4. Sélectionnez l'encodage : `utf8_general_ci`
5. Cliquez sur **"Créer"**

## 🚀 Installation de l'Application

### 1. Installation des Dépendances
```bash
npm install
```

### 2. Configuration de la Base de Données
La configuration MySQL est dans le fichier `lib/database.ts` :
```typescript
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: '',        // Mot de passe vide par défaut avec XAMPP
  database: 'martyclinique',
  port: 3306,
};
```

### 3. Démarrage de l'Application
```bash
npm run dev
```

L'application sera disponible sur [http://localhost:3000](http://localhost:3000)

## 🏥 Première Utilisation

### 1. Initialisation Automatique
- La base de données se crée automatiquement au premier lancement
- Les 3 médecins sont ajoutés automatiquement :
  - **Dr. Baba Cisse** - Médecine Générale
  - **Dr. Mahamat Ali** - Cardiologie  
  - **Dr. Mathurin Denodji** - Dermatologie

### 2. Fonctionnalités Disponibles
- ✅ **Prise de rendez-vous en ligne**
- ✅ **Consultation des médecins**
- ✅ **Portail patient** (recherche par email/téléphone)
- ✅ **Interface responsive**
- ✅ **Design médical moderne**

## 🔍 Vérification de l'Installation

### Base de Données
1. Allez sur [http://localhost/phpmyadmin](http://localhost/phpmyadmin)
2. Sélectionnez la base `martyclinique`
3. Vérifiez la présence des tables :
   - `doctors` (3 médecins)
   - `patients` (créés lors des RDV)
   - `appointments` (rendez-vous pris)

### Application Web
1. **Page d'accueil** : [http://localhost:3000](http://localhost:3000)
2. **Rendez-vous** : [http://localhost:3000/appointments](http://localhost:3000/appointments)  
3. **Médecins** : [http://localhost:3000/doctors](http://localhost:3000/doctors)
4. **Portail Patient** : [http://localhost:3000/patient-portal](http://localhost:3000/patient-portal)

## 🎨 Fonctionnalités Incluses

### 📅 Système de Rendez-vous
- Sélection du médecin
- Calendrier interactif 
- Créneaux horaires disponibles
- Formulaire patient complet

### 👨‍⚕️ Gestion des Médecins
- Affichage des spécialités
- Informations de contact
- Horaires de disponibilité
- Filtrage et recherche

### 🔍 Portail Patient
- Recherche par email/téléphone
- Historique des rendez-vous
- Statuts des consultations
- Informations détaillées

### 🎨 Design Moderne
- Interface médicale professionnelle
- Responsive design (mobile/tablet/desktop)
- Animations fluides
- Palette de couleurs médicales

## 🛠️ Dépannage

### Problème de Connexion MySQL
```
❌ Database connection failed
```
**Solutions :**
1. Vérifiez que XAMPP MySQL est démarré
2. Confirmez que le port 3306 n'est pas bloqué
3. Vérifiez la configuration dans `lib/database.ts`

### Erreur "Database not found"
```
❌ Database 'martyclinique' not found
```
**Solution :** Créez manuellement la base de données dans phpMyAdmin

### Port 3000 déjà utilisé
```
❌ Port 3000 is already in use
```
**Solutions :**
```bash
# Utiliser un autre port
npm run dev -- -p 3001

# Ou arrêter les processus sur le port 3000
npx kill-port 3000
```

## 📞 Support

Pour toute question ou problème :
1. Vérifiez que XAMPP est bien démarré
2. Consultez les logs de la console du navigateur (F12)
3. Vérifiez les tables dans phpMyAdmin

---

**MartyClinique** - Système de Gestion de Rendez-vous Médicaux
*Développé avec Next.js, TypeScript, MySQL et Tailwind CSS*