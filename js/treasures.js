'use strict';
// Curated exhibition order (oldest first). The catalogue remains the source of record.
const treasureSelection = [
  {id:'law-0042', period:'2013', theme:'早期法制', intro:'反都聯邦時期的三條訂例，見證華江斯坦早期法制的萌芽。', detail:'僅三條的《走道法》以日常行為為規範對象，罰金卻高達京、兆等數量級。從文字與立法形式中，可以觀察早期社群如何理解法律及秩序。館藏記錄指出其未正常施行，現政府亦不視為有效法律。其價值在於記錄早期歷史，而非現行法制。', article:'01'},
  {id:'for-0096', period:'2020', theme:'政權與遷都', intro:'以傳統詔書形式宣告遷都，留下鵝意志帝國前政權的政治記憶。', detail:'阿鵝帝國以傳統帝王詔書語彙宣布遷都至梗圖大帝國，並預告首都更名。文獻既保存前政權的名稱，也呈現微國家借用歷史文書形式建構政治認同的方式。正文公開，原始圖片私人典藏；詔書本身不等於遷都已經完成的證明。', article:'詔書題頭'},
  {id:'law-0004', period:'2021', theme:'制憲萌芽', intro:'一份從未施行的憲法草案，保留日後建國體制形成之前的構想。', detail:'草案以「吸狐主義」與「半民主帝國」為開端，設計帝國的政治制度。2021年7月，制憲大會決議採用「王金平小狐狸園」為新國名。這份未施行的草案記錄了當時尚未定型的政治想像，是理解後續憲政演變的重要前史。', article:'第1條'},
  {id:'law-0003', period:'2021–2024', theme:'憲政沿革', intro:'三個館藏全文版本，記錄聯邦制度與華江斯坦國家體制的演變。', detail:'從2021年首次公布、2022年改版至2023年印刷版，本館保存三個全文版本。聯邦制於2023年12月15日終止，憲法於2024年12月15日由國家總法取代。讀者可以逐版比較條文，觀察政體、制度與國家自我定位的變化。', article:'第 1 條', compare:true},
  {id:'his-0005', period:'2022', theme:'地方歷史', intro:'江寧地方的歷史編纂，保存南京王國、江寧民國及地方政治變遷的敘事。', detail:'江寧地方統一行政長官公署編纂的地方史料，具有地方政治、社群記憶與史學編纂的研究價值。它讓讀者接觸地方自身的歷史敘事；其中的事件解釋仍須與其他史料相互參照，不能逕作唯一的歷史定論。', article:'一、江寧建國', excerpt:'江寧民國為繼承2021年5月8日建國之南京王國之主權而來'},
  {id:'dip-0025', period:'2023', theme:'外交與和解', intro:'雙方以正式條約處理歷史爭議，留下外交協商及關係正常化的紀錄。', detail:'華江斯坦君憲國與馬英九與標太郎美食研究會於2023年3月26日簽署條約，將過往的侵害、致歉及裁決程序等問題納入雙邊協商。這份文件不僅記錄外交關係，也呈現微國家如何透過制度化形式處理歷史爭議。', article:'前言', excerpt:'通過協商妥善地解決歷史問題有助於維持繁榮與穩定'}
];
function renderTreasures(docs){
  const home=document.getElementById('treasure-preview');
  const gallery=document.getElementById('treasure-gallery');
  if(!home&&!gallery)return;
  const byId=new Map(docs.map(d=>[d.id,d]));
  const make=(tag,value,cls)=>{const n=document.createElement(tag);if(value!=null)n.textContent=value;if(cls)n.className=cls;return n};
  const anchor=(title,href,cls)=>{const a=make('a',title,cls);a.href=href;return a};
  for(const root of [home,gallery].filter(Boolean)){
    root.replaceChildren();
    for(const t of treasureSelection){
      const d=byId.get(t.id);
      if(!d)continue;
      const card=make('article',null,root===home?'treasure-card':'treasure-exhibit');
      const href='reader.html?id='+encodeURIComponent(d.id);
      const heading=make('h3');heading.append(anchor(d.title,root===home?'treasures.html#'+d.id:href));
      const context=make('div',null,'treasure-context');
      context.append(make('span',t.period,'treasure-year'),make('span',t.theme,'treasure-theme'));
      if(root===home){
        card.append(context,heading,make('p',t.intro));
      }else{
        card.id=d.id;
        const body=make('div',null,'treasure-description');
        body.append(context,heading,make('p',t.detail),make('p',[d.id.toUpperCase(),d.category,d.status].filter(Boolean).join(' · '),'meta'));
        const actions=make('div',null,'treasure-actions');
        actions.append(anchor('閱讀館藏全文',href,'treasure-button'));
        if(t.compare&&d.versions?.length)actions.append(anchor('比較歷史版本','compare.html?id='+encodeURIComponent(d.id)));
        body.append(actions);
        card.append(body);
        const article=d.articles?.find(a=>a.number===t.article);
        const excerpt=t.excerpt?(article?.text?.includes(t.excerpt)?t.excerpt:null):article?.text;
        if(excerpt){
          const sample=make('figure',null,'treasure-excerpt');
          sample.append(make('figcaption','正文摘錄（文字轉錄）'),make('blockquote',excerpt),make('small',article.number+' · '+d.title));
          card.append(sample);
        }
      }
      root.append(card);
    }
    if(!root.children.length)root.append(make('p','目前沒有可展示的館藏珍品。'));
  }
  if(gallery&&location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
