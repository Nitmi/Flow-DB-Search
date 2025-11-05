import mysql from "mysql2/promise";
import fs from "fs";

const config = JSON.parse(fs.readFileSync("./config.json", "utf-8"));

const pool = mysql.createPool({
  host: config.db.host,
  user: config.db.user,
  password: config.db.password,
  database: config.db.database,
  connectionLimit: 5,
});

export async function searchEntries(keyword) {
  // 将搜索字符串按空格分割成独立的关键词，并过滤掉空字符串。
  const keywords = keyword.split(" ").filter((k) => k.trim() !== "");

  if (keywords.length === 0) {
    return []; // 如果没有提供关键词，则返回空结果。
  }

  const searchFields = config.searchFields || ["*"];
  const params = [];

  // 为每个关键词创建一个条件块，例如：(field1 LIKE ? OR field2 LIKE ?)
  const whereClause = keywords
    .map((kw) => {
      // 针对当前关键词，为每个搜索字段添加一个参数。
      searchFields.forEach(() => {
        params.push(`%${kw}%`);
      });
      // 为这些字段创建通过 OR 连接的 LIKE 子句。
      return `(${searchFields.map((f) => `${f} LIKE ?`).join(" OR ")})`;
    })
    .join(" AND "); // 使用 AND 连接每个关键词对应的条件块。

  const resultFields = config.resultFields || ["id", "name"];

  const sql = `
    SELECT ${resultFields.join(", ")}
    FROM ${config.db.table}
    WHERE ${whereClause}
    LIMIT ${config.resultsLimit}
  `;

  const [rows] = await pool.query(sql, params);
  return sortResults(rows);
}

function sortResults(rows) {
  if (config.sortOrder === "desc") {
    return rows.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
  } else {
    return rows.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  }
}
