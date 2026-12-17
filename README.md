# DIDADIDA 海洋館

以海洋館為主題的 Vue 3 網站，包含前台導覽、購票、商城、會員、互動遊戲與後台管理。
本專案為緯育 TibaMe「前端設計工程師班 CHD103」學員專題成果，僅供學習與展示。

**Demo：** https://nicole0322n.github.io/DIDADIDA_vue/

> 線上版為靜態展示版。GitHub Pages 無法執行 PHP，需要後端的功能（登入、下單、後台管理等）無法使用。


## 功能

| 頁面 | 路由 | 內容 |
|---|---|---|
| 首頁 | `/` | 主視覺、熱賣商品、活動資訊 |
| 關於我們 | `/about` | 海洋館介紹 |
| 最新消息 | `/news` | 活動與消息 |
| 探索海洋生物 | `/explore` | 依海洋分層介紹生物 |
| 購票 | `/ticket` | 票價、日期與張數選擇 |
| 商城 | `/product`、`/shoppingcart` | 商品列表與購物車 |
| 園區導覽 | `/guide` | 園區地圖 |
| 互動遊戲 | `/interact` | 問答與拉霸 |
| 常見問答 | `/faq` | 營業與購票資訊 |
| 會員 | `/member` | 帳號設定與訂單 |
| 後台 | `/backHome` | 商品、訂單、票券、會員等管理 |


## 使用技術
 
- Vue 3、Vue Router、Vuex
- Vue I18n（中文／英文）
- View UI Plus、V-Calendar
- SCSS
- PHP、MySQL（後端）
- Vue CLI

 
## 使用套件
 
| 套件 | 版本 | 用途 |
|---|---|---|
| vue | ^3.2.13 | 前端框架 |
| vue-router | ^4.0.3 | 頁面路由 |
| vuex | ^4.0.0 | 狀態管理 |
| vue-i18n | ^9.4.1 | 多語系 |
| view-ui-plus | ^1.3.14 | UI 元件庫 |
| v-calendar | ^3.0.3 | 日曆 |
| parallax-js | ^3.1.0 | 探索頁滑鼠視差 |
| vue-parallax | ^1.1.1 | 視差效果 |
| axios | ^1.5.1 | HTTP 請求 |
 
開發工具：Vue CLI 5（`@vue/cli-service`、Babel、Router、Vuex 外掛）、sass ^1.32.7、sass-loader ^12.0.0。完整清單見 `package.json`。

執行 `npm install` 即可安裝全部套件。


## 本機執行

```bash
git clone https://github.com/nicole0322n/DIDADIDA_vue.git
cd DIDADIDA_vue
npm install
npm run serve
```

依終端機顯示的網址開啟（通常是 http://localhost:8080）。


### 使用 PHP 後端（選用）

1. 啟動 MAMP（Apache 與 MySQL）。
2. 將 `server/php` 複製到 Document Root 下的 `dida_project/server/php/`。
3. 自行建立資料庫（repo 未附 SQL 檔），並設定 `connect.php`。
4. 將 `src/store/index.js` 中開發環境的 `publicpath` 改成 MAMP 的網址，例如 `http://localhost:8000/dida_project/server/php/`。Apache port 需避開 Vue 使用的 8080。


## 部署

```bash
npm run build
npx gh-pages -d dist
```

GitHub 的 **Settings → Pages** 來源設為 `gh-pages` 分支的 `/(root)`。`vue.config.js` 的 `publicPath` 需與 repo 名稱一致。


## 已知限制

- 部分頁面仍會呼叫 PHP API，線上版不會顯示相關資料。
- 路由使用 history 模式，在 GitHub Pages 直接開啟子頁面或重新整理可能出現 404。
