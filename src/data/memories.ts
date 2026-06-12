export type MemoryCard = {
  title: string;
  description: string;
  image: string;
  badge?: string;
  date?: string;
  accent?: string;
};

export const memories: MemoryCard[] = [
  {
    title: "Noites que brilham",
    description:
      "Uma lembrança alegre de vocês dois, com a energia de uma cena que fica na cabeça.",
    image: "/assets/photo-1.jpg",
    badge: "Memória quente",
    accent: "#f45d84"
  },
  {
    title: "Fantasia e sorriso",
    description:
      "Uma foto divertida que parece cena especial de um capítulo diferente.",
    image: "/assets/photo-2.jpg",
    badge: "Close especial",
    accent: "#ffb36b"
  },
  {
    title: "Nosso retrato favorito",
    description:
      "Uma foto de casal com aquele tipo de proximidade que sempre aquece a tela.",
    image: "/assets/photo-3.jpg",
    badge: "Cena de cinema",
    accent: "#7dd3fc"
  },
  {
    title: "Beleza em dia de sol",
    description:
      "O tipo de lembrança que combina luz, viagem e um sorriso muito verdadeiro.",
    image: "/assets/photo-4.jpg",
    badge: "Dia inesquecível",
    accent: "#f8c67a"
  },
  {
    title: "A foto que fecha a coleção",
    description:
      "Mais uma cena bonita para fechar a galeria com carinho e sensação de casa.",
    image: "/assets/photo-5.jpg",
    badge: "Memória querida",
    accent: "#c084fc"
  }
];
