import { DefaultTheme } from "vitepress";
import { getLectures, getNotes} from "../../utils/index.ts";

export const sidebar: DefaultTheme.Sidebar = {
  "/": [
    {
      text: "Вступление",
      items: [
        {
          text: "О проекте",
          link: "/about",
        },
        {
          text: "Благодарности",
          link: "/thanks",
        },
        {
          text: "Семестры обучения",
          link: "/semesters.md",
        },
      ],
    }
  ],
  "/disciplines/5semester/algos": [
    {
      text: "О курсе",
      items: [
        {
          text: "Описание дисциплины",
          link: "/disciplines/5semester/algos/",
        },
      ],
    },
    {
      text: "Материалы",
      items: getLectures("./docs/disciplines/5semester/algos/lectures"),
    },
  ],
  "/disciplines/5semester/pis": [
    {
      text: "О курсе",
      items: [
        {
          text: "Описание дисциплины",
          link: "/disciplines/5semester/pis/",
        },
      ],
    },
    {
      text: "Материалы",
      items: getLectures("./docs/disciplines/5semester/pis/lectures"),
    },
  ],
  "/disciplines/5semester/prob": [
    {
      text: "О курсе",
      items: [
        {
          text: "Описание дисциплины",
          link: "/disciplines/5semester/prob/",
        },
      ],
    },
    {
      text: "Материалы",
      items: getLectures("./docs/disciplines/5semester/prob/lectures"),
    },
  ],
  "/disciplines/5semester/tppo": [
    {
      text: "О курсе",
      items: [
        {
          text: "Описание дисциплины",
          link: "/disciplines/5semester/tppo/",
        },
      ],
    },
    {
      text: "Материалы",
      items: getLectures("./docs/disciplines/5semester/tppo/lectures"),
    },
  ],
  "/disciplines/6semester/cipt/": [
    {
      text: "О курсе",
      items: [
        {
          text: "Описание дисциплины",
          link: "/disciplines/6semester/cipt/",
        },
      ],
    },
    {
      text: "Материалы",
      items: getLectures("./docs/disciplines/6semester/cipt/lectures"),
    },
  ],
  "/disciplines/6semester/pis": [
    {
      text: "О курсе",
      items: [
        {
          text: "Описание дисциплины",
          link: "/disciplines/6semester/pis/",
        },
      ],
    },
    {
      text: "Материалы",
      items: getLectures("./docs/disciplines/6semester/pis/lectures"),
    },
  ],
  "/disciplines/7semester/aot": [
    {
      text: "О курсе",
      items: [
        {
          text: "Описание дисциплины",
          link: "/disciplines/7semester/aot/",
        },
      ],
    },
    {
      text: "Материалы",
      items: getLectures("./docs/disciplines/7semester/aot/lectures"),
    },
  ],
  "/disciplines/7semester/ap": [
    {
      text: "О курсе",
      items: [
        {
          text: "Описание дисциплины",
          link: "/disciplines/7semester/ap/",
        },
      ],
    },
    {
      text: "Вопросы",
      items: getLectures("./docs/disciplines/7semester/ap/questions"),
    },
    
    {
      text: "Лекции",
      items: getLectures("./docs/disciplines/7semester/ap/lectures"),
    },
  ],
  "/disciplines/7semester/dap": [
    {
      text: "О курсе",
      items: [
        {
          text: "Описание дисциплины",
          link: "/disciplines/7semester/dap/",
        },
      ],
    },
    {
      text: "Материалы",
      items: getLectures("./docs/disciplines/7semester/dap/lectures"),
    },
  ],
  "/disciplines/7semester/ip": [
    {
      text: "О курсе",
      items: [
        {
          text: "Описание дисциплины",
          link: "/disciplines/7semester/ip/",
        },
      ],
    },
    {
      text: "Материалы",
      items: getLectures("./docs/disciplines/7semester/ip/lectures"),
    },
  ],
  "/disciplines/7semester/ooib": [
    {
      text: "О курсе",
      items: [
        {
          text: "Материалы",
          link: "/disciplines/7semester/ooib/",
        },
      ],
    },
  ],
  "/disciplines/7semester/mobile": [
    {
      text: "О курсе",
      items: [
        {
          text: "Материалы",
          link: "/disciplines/7semester/mobile/",
        },
      ],
    },
  ],
  "/disciplines/7semester/ssukpo": [
    {
      text: "О курсе",
      items: [
        {
          text: "Описание дисциплины",
          link: "/disciplines/7semester/ssukpo/",
        },
      ],
    },
    {
      text: "Материалы",
      items: getLectures("./docs/disciplines/7semester/ssukpo/lectures"),
    },
  ],
  "/disciplines/7semester/test": [
    {
      text: "О курсе",
      items: [
        {
          text: "Материалы",
          link: "/disciplines/7semester/test/",
        },
      ],
    },
  ],
  "/disciplines/dop/ib/": [
    {
      text: "О курсе",
      items: [
        {
          text: "Описание дисциплины",
          link: "/disciplines/dop/ib/",
        },
      ],
    },
    {
      text: "Материалы",
      items: getLectures("./docs/disciplines/dop/ib/lectures"),
    },
    {
      text: "Обзоры документов",
      items: getNotes("./docs/disciplines/dop/ib/overview"),
    },
  ],
  "/disciplines/dop/aurora/": [
    {
      text: "О курсе",
      items: [
        {
          text: "Материалы",
          link: "/disciplines/dop/aurora/",
        },
      ],
    },
  ],
};
