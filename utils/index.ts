import { readdirSync, readFileSync } from "fs";
import { DefaultTheme } from "vitepress";

export const getLectures = (path: string): DefaultTheme.SidebarItem[] => {
  const lectures = readdirSync(path).sort((a, b) => {
    const a_num = +a.split(".md")[0];
    const b_num = +b.split(".md")[0];

    return a_num - b_num < 0 ? -1 : 1;
  });

  const data: string[] = [];
  const regex = /^[#] [0-9]{1,2}[.,]/;

  for (const file of lectures) {
    const lines = readFileSync(`${path}/${file}`, "utf-8").split("\n");

    for (const line of lines) {
      if (line.match(regex)) {
        const markdownHeader = line.match(regex)[0];
        const index = line.split(" ")[1];

        data.push(`${index} ${line.split(markdownHeader)[1].trim()}`);
      }
    }
  }

  return data.map((item, i) => {
    return {
      text: item,
      link: `${path.split("./docs")[1]}/${i + 1}`,
    };
  });
};

export const getNotes = (path: string): DefaultTheme.SidebarItem[] => {
  const lectures = readdirSync(path).filter(file => file.endsWith(".md"));

  const items = lectures
    .map(file => {
      const content = readFileSync(`${path}/${file}`, "utf-8");
      const firstLine = content.split("\n")[0];

      if (!firstLine.startsWith("# ")) return null;

      const title = firstLine.substring(2).trim();
      const fileName = file.replace(".md", "");

      // Ищем номер в начале заголовка: "# 1. ...", "# 12. ...", "# 3 ..."
      const match = title.match(/^(\d+)\.?\s+/);
      const order = match ? parseInt(match[1], 10) : Infinity;

      return {
        text: title,
        link: `${path.split("./docs")[1]}/${fileName}`,
        order,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .sort((a, b) => {
      // Сначала по числу (заголовки без номера — в конце)
      if (a.order !== b.order) return a.order - b.order;
      // При равных числах — по алфавиту
      return a.text.localeCompare(b.text, "ru");
    });

  // Убираем служебное поле order перед возвратом
  return items.map(({ order, ...rest }) => rest);
};