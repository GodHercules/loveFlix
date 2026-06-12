export type Episode = {
  title: string;
  description: string;
  image: string;
};

export type Season = {
  title: string;
  subtitle: string;
  episodes: Episode[];
};

export const seasons: Season[] = [
  {
    title: "Temporada 1",
    subtitle: "O começo de tudo",
    episodes: [
      {
        title: "O primeiro sorriso",
        description: "Quando a história começou a ficar impossível de ignorar.",
        image: "/assets/photo-1.jpg"
      },
      {
        title: "A coragem de ficar",
        description: "O episódio em que a vida escolheu permanência.",
        image: "/assets/photo-2.jpg"
      },
      {
        title: "O abraço que virou casa",
        description: "A sensação de pertencimento que só o amor verdadeiro entrega.",
        image: "/assets/photo-3.jpg"
      }
    ]
  },
  {
    title: "Temporada 2",
    subtitle: "Quando tudo ficou especial",
    episodes: [
      {
        title: "Os detalhes que importam",
        description: "A descoberta de que pequenas coisas guardam grandes sentimentos.",
        image: "/assets/photo-4.jpg"
      },
      {
        title: "O jeito que você me acalma",
        description: "A cena que sempre volta quando eu preciso respirar melhor.",
        image: "/assets/photo-5.jpg"
      },
      {
        title: "Nossa linguagem secreta",
        description: "Olhares, apelidos e risadas que só a gente entende.",
        image: "/assets/couple-selfie.jpg"
      }
    ]
  },
  {
    title: "Temporada 3",
    subtitle: "As memórias que eu mais amo",
    episodes: [
      {
        title: "A foto que eu nunca esqueço",
        description: "Um registro simples que carrega um mundo inteiro de afeto.",
        image: "/assets/birthday-love.jpg"
      },
      {
        title: "O dia em que tudo fez sentido",
        description: "Quando a certeza chegou sem barulho, mas com muita verdade.",
        image: "/assets/profile-ively.jpg"
      },
      {
        title: "As risadas que salvam o dia",
        description: "A leveza que faz qualquer rotina ficar mais bonita.",
        image: "/assets/sunset-love.jpg"
      }
    ]
  },
  {
    title: "Temporada 4",
    subtitle: "O futuro que eu quero viver com você",
    episodes: [
      {
        title: "Mais dias comuns e mais felizes",
        description: "Porque o extraordinário também mora no cotidiano ao seu lado.",
        image: "/assets/photo-6.jpg"
      },
      {
        title: "Novos lugares, o mesmo amor",
        description: "A vontade de colecionar mundo com a sua mão na minha.",
        image: "/assets/photo-7.jpg"
      },
      {
        title: "Nosso próximo capítulo",
        description: "O melhor ainda não foi lançado, e eu mal posso esperar.",
        image: "/assets/photo-8.jpg"
      }
    ]
  }
];
