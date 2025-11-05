# Flow Launcher DB Search Plugin

## 简介

这是一个为 [Flow Launcher](https://www.flowlauncher.com/) 设计的数据库搜索插件。它允许用户快速搜索指定的 MySQL 数据库，并根据预设的字段返回结果。

## 核心功能

- **MySQL 数据库支持**：直接连接并搜索指定的 MySQL 数据库。
- **多关键词搜索**：支持输入多个关键词进行搜索。插件会返回在指定字段中**同时包含所有**输入关键词的条目，从而实现更精确的查询。
- **自定义搜索字段**：可以灵活配置要在数据库的哪些列中执行搜索。
- **结果排序**：可以指定用于排序搜索结果的列。

## 安装方法

1.  打开 Flow Launcher 的设置。
2.  进入 "Plugins" 标签页，点击 "Browse Community Plugins"。
3.  在插件商店中搜索本插件并安装。
4.  或者，进行本地安装：将整个插件文件夹复制到 Flow Launcher 的用户插件目录（通常是 `%APPDATA%\FlowLauncher\Plugins`）。
5.  重启 Flow Launcher。

## 配置说明 (`config.json`)

插件的行为通过 `config.json` 文件进行配置。

```json
{
  "db": {
    "host": "your_host",
    "user": "your_user",
    "password": "your_password",
    "database": "your_database",
    "table": "your_table"
  },
  "searchFields": ["name", "description", "XH", "FZ"],
  "resultFields": ["tiaoma", "name", "XH", "description"],
  "resultsLimit": 10,
  "baseUrl": "https://example.com/item/"
}
```

- `db`:
  - **用途**：一个包含数据库连接和目标表信息的对象。
  - `host`: 数据库主机名或 IP 地址。
  - `user`: 数据库用户名。
  - `password`: 数据库密码。
  - `database`: 要连接的数据库名称。
  - `table`: 要在哪张数据表中执行搜索。

- `searchFields`:
  - **用途**：一个数组，定义了插件应该在哪些列（字段）中进行搜索。插件会在这些列中查找所有输入的关键词。
  - **示例**：`["name", "description"]`

- `resultFields`:
  - **用途**：一个数组，定义了搜索结果列表标题和副标题应显示哪些字段。
  - **示例**：`["tiaoma", "name", "XH"]`

- `resultsLimit`:
  - **用途**：定义单次搜索返回的最大结果数量。
  - **示例**：`10`

- `baseUrl`:
  - **用途**：（可选）一个 URL 前缀，用于为搜索结果生成可点击的链接。
  - **示例**：`https://example.com/item/`

## 使用方法

1.  **触发插件**：在 Flow Launcher 的输入框中，输入插件的关键词（例如 `db`，具体取决于 `plugin.json` 中的配置）。
2.  **输入搜索词**：在插件关键词后输入一个或多个你想要搜索的词语，用空格隔开。
3.  **查看结果**：插件将实时显示匹配所有关键词的搜索结果。
