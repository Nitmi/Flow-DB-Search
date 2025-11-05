import { searchEntries } from "./db";

export default async function main(query) {
  const result = await searchEntries(query);

  if (result.length === 0) {
    return {
      Title: "未找到结果",
      SubTitle: "",
      IcoPath: "dbsearch.png",
    };
  }

  const flowResults = result.map((r) => ({
    Title: r.tiaoma,
    SubTitle: r.description,
    IcoPath: "dbsearch.png",
  }));

  return JSON.stringify(flowResults);
}
