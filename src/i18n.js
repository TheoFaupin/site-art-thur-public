import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// English translations
const enTranslations = {
  navbar: {
    home: "Home",
    about: "About",
    artworks: "Artworks",
    contact: "Contact"
  },
  home: {
    welcome: "Welcome to Arthur's Portfolio",
    description: "Discover my artistic universe"
  },
  about: {
    title: "About Me",
    bio: "I am an artist passionate about..."
  },
  artworks: {
    title: "My Artworks",
    viewMore: "View More"
  },
  contact: {
    title: "Contact Me",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send"
  },
  language: {
    en: "English",
    fr: "French"
  }
};

// French translations
const frTranslations = {
  navbar: {
    home: "Accueil",
    about: "À propos",
    artworks: "Œuvres",
    contact: "Contact"
  },
  home: {
    welcome: "Bienvenue sur le Portfolio d'Arthur",
    description: "Découvrez mon univers artistique"
  },
  about: {
    title: "À propos de moi",
    bio: "Je suis un artiste passionné par..."
  },
  artworks: {
    title: "Mes Œuvres",
    viewMore: "Voir plus"
  },
  contact: {
    title: "Me contacter",
    name: "Nom",
    email: "Email",
    message: "Message",
    send: "Envoyer"
  },
  language: {
    en: "Anglais",
    fr: "Français"
  }
};

i18n
  // detect user language
  .use(LanguageDetector)
  // pass the i18n instance to react-i18next
  .use(initReactI18next)
  // init i18next
  .init({
    resources: {
      en: {
        translation: enTranslations
      },
      fr: {
        translation: frTranslations
      }
    },
    fallbackLng: 'en',
    debug: true,
    interpolation: {
      escapeValue: false, // not needed for react as it escapes by default
    }
  });

export default i18n;