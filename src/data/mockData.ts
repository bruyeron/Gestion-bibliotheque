import type { Book, Reservation, UserProfile } from "../types";

export const MOCK_USERS: UserProfile[] = [
  { id: 1, first_name: "Marie",   last_name: "Dupont",  email: "admin@library.fr",   phone: "06 12 34 56 78", role: "admin",  joined: "2023-01-15" },
  { id: 2, first_name: "Thomas",  last_name: "Bernard", email: "thomas@library.fr",  phone: "06 98 76 54 32", role: "client", joined: "2023-03-22" },
  { id: 3, first_name: "Sophie",  last_name: "Martin",  email: "sophie@library.fr",  phone: "07 11 22 33 44", role: "client", joined: "2023-06-10" },
  { id: 4, first_name: "Lucas",   last_name: "Petit",   email: "lucas@library.fr",   phone: "06 55 66 77 88", role: "client", joined: "2024-01-08" },
  { id: 5, first_name: "Camille", last_name: "Leroy",   email: "camille@library.fr", phone: "07 44 55 66 77", role: "client", joined: "2024-02-14" },
  { id: 6, first_name: "Antoine", last_name: "Moreau",  email: "antoine@library.fr", phone: "06 33 44 55 66", role: "client", joined: "2024-04-01" },
];

export const MOCK_BOOKS: Book[] = [
  {
    id: 1, title: "Les Misérables", author: "Victor Hugo",
    category: "Littérature classique",
    description: "Un chef-d'œuvre de la littérature française qui explore la justice, l'amour et la rédemption dans la France du XIXe siècle. Jean Valjean, ancien forçat, cherche la rédemption dans une société impitoyable.",
    publication_year: 1862, isbn: "978-2-07-036024-5",
    book_image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=560&fit=crop&auto=format",
    available: true, rating: 4.8, copies: 3,
  },
  {
    id: 2, title: "Le Petit Prince", author: "Antoine de Saint-Exupéry",
    category: "Fable",
    description: "Un pilote d'avion en panne dans le désert rencontre un mystérieux petit garçon venu d'une autre planète. Un conte poétique qui explore l'amitié, l'amour et la perte de l'innocence.",
    publication_year: 1943, isbn: "978-2-07-040850-4",
    book_image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=560&fit=crop&auto=format",
    available: false, rating: 4.9, copies: 5,
  },
  {
    id: 3, title: "L'Étranger", author: "Albert Camus",
    category: "Roman philosophique",
    description: "Meursault, un homme ordinaire, commet un meurtre et fait face à l'absurdité de l'existence humaine. Un roman fondateur de la philosophie de l'absurde.",
    publication_year: 1942, isbn: "978-2-07-036024-6",
    book_image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=560&fit=crop&auto=format",
    available: true, rating: 4.5, copies: 2,
  },
  {
    id: 4, title: "Madame Bovary", author: "Gustave Flaubert",
    category: "Réalisme",
    description: "Emma Bovary, une femme de médecin romantique, cherche l'amour et l'aventure dans la France provinciale du XIXe siècle. Un portrait saisissant du romantisme désenchanté.",
    publication_year: 1857, isbn: "978-2-07-036024-7",
    book_image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=560&fit=crop&auto=format",
    available: true, rating: 4.3, copies: 2,
  },
  {
    id: 5, title: "Germinal", author: "Émile Zola",
    category: "Naturalisme",
    description: "La vie brutale des mineurs du Nord de la France au XIXe siècle, leur lutte pour survivre et leur grève épique. Le roman social le plus puissant de la littérature française.",
    publication_year: 1885, isbn: "978-2-07-036024-8",
    book_image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=560&fit=crop&auto=format",
    available: false, rating: 4.6, copies: 1,
  },
  {
    id: 6, title: "Notre-Dame de Paris", author: "Victor Hugo",
    category: "Littérature classique",
    description: "Quasimodo, le sonneur bossu de Notre-Dame, et son amour impossible pour la belle Esméralda dans le Paris médiéval. Une fresque historique et romantique exceptionnelle.",
    publication_year: 1831, isbn: "978-2-07-036024-9",
    book_image: "https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=400&h=560&fit=crop&auto=format",
    available: true, rating: 4.7, copies: 2,
  },
  {
    id: 7, title: "Voyage au bout de la nuit", author: "Louis-Ferdinand Céline",
    category: "Roman moderne",
    description: "Ferdinand Bardamu traverse la Première Guerre mondiale, l'Afrique coloniale et l'Amérique industrielle dans ce roman sombre et révolutionnaire dans sa forme.",
    publication_year: 1932, isbn: "978-2-07-036025-0",
    book_image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=560&fit=crop&auto=format",
    available: true, rating: 4.4, copies: 1,
  },
  {
    id: 8, title: "À la recherche du temps perdu", author: "Marcel Proust",
    category: "Roman moderne",
    description: "Une exploration magistrale de la mémoire, du temps et de l'identité à travers la vie du narrateur dans la haute société française du début du XXe siècle.",
    publication_year: 1913, isbn: "978-2-07-036025-1",
    book_image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400&h=560&fit=crop&auto=format",
    available: true, rating: 4.2, copies: 2,
  },
];

export const MOCK_RESERVATIONS: Reservation[] = [
  { id: 1, book_id: 2, user_id: 2, reservation_date: "2025-06-01", return_date: "2025-06-15", status: "active" },
  { id: 2, book_id: 5, user_id: 3, reservation_date: "2025-06-05", return_date: "2025-06-20", status: "active" },
  { id: 3, book_id: 1, user_id: 2, reservation_date: "2025-05-15", return_date: "2025-05-30", status: "returned" },
  { id: 4, book_id: 3, user_id: 4, reservation_date: "2025-06-10", return_date: "2025-06-25", status: "pending" },
  { id: 5, book_id: 4, user_id: 5, reservation_date: "2025-06-08", return_date: "2025-06-22", status: "cancelled" },
  { id: 6, book_id: 6, user_id: 6, reservation_date: "2025-06-12", return_date: "2025-06-26", status: "pending" },
  { id: 7, book_id: 7, user_id: 3, reservation_date: "2025-05-20", return_date: "2025-06-03", status: "returned" },
];

export const BOOK_CATEGORIES = [
  "Littérature classique", "Réalisme", "Naturalisme", "Roman philosophique",
  "Roman moderne", "Fable", "Science-fiction", "Policier",
  "Biographie", "Histoire", "Essai", "Poésie",
];
