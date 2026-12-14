# 華江斯坦國家圖書館 v0.1.0

將 ZIP 解壓後的內容上傳至 GitHub 儲存庫根目錄（不是外層資料夾）。現有 index.html 將被替換。GitHub Pages 使用 main / root。

- index.html 首頁；catalog.html 檢索；reader.html 閱讀。
- css/style.css 樣式；js/app.js 功能；data/catalog.json 館藏。
- assets/crest.svg 暫用圖示。正式館徽可替換此檔或修改三個 HTML 的圖片路徑。
- 新增館藏時複製 JSON 物件，使用唯一 id；date 使用 YYYY-MM-DD 或 null；status 可為現行有效、廢止、歷史版本、未確認或 null；articles 是 number/text 物件陣列；versions 是其他館藏 id 的陣列。正式資料 demo 設 false。附件可放 documents/ 並設定 attachment，例如 documents/law.pdf（使用英文檔名）。
- JSON 不可有多餘逗號。正式法律須人工校對。公開儲存庫不可放機密或個資。
- 本版無登入後台、無自動文件轉換；搜尋在瀏覽器執行。日期排序依已知公布日期，非實際入藏日期。測試館藏非正式文獻。
- 本機直接雙擊 HTML 可能因瀏覽器限制無法載入 JSON，請透過 GitHub Pages 測試。
