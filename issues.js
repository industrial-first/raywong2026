import {expand,perChapter} from './more.js?v=6'
const groups=['人工智能與數碼治理','中小企與工業','金融與商品交易','民生與社區','教育與科研','旅遊與消費']
const topics=[
['agent','香港需要怎樣的 AI 助手？','Hong Kong AI Agent',["https://www.facebook.com/raywongpage/posts/pfbid09LpPxDoW1TnAyeQ6ZwEmTNFCg6mrzNhFPNz5rLE1AZpngmKUa12xVjMUuk1Sgvmel","https://www.facebook.com/raywongpage/posts/pfbid0wtUPjphrN2AvY9jGVPMsCMrGcJWtomxZ9svrRyYt5VTQQwyGd9tpzv4mciTuJLQBl","https://www.facebook.com/reel/890717446996646/"],
'香港企業即使有人工智能工具可用，也未必負擔得起算力、整理數據和培訓員工的成本。黃永威在五月提出研發本地代理式人工智能，優先考慮香港的工業、民生服務和大灣區協作需要。',
'以居家安老為例，他在二月的人口政策辯論中提出，把本地數據、人工智能和機械人結合，按香港家庭的照顧需要調配設備。到九月回應施政報告時，他再促請政府簡化資助申請，減少企業重複提交資料，並完善本地算力及數據基建。'],
['gov','不同部門需要各自開發一套 AI 嗎？','政府資訊科技開支',["https://www.facebook.com/reel/1679865602994287/"],
'審議資訊科技撥款時，黃永威留意到多個部門所需的服務相似。他以網上問卷為例：若每個部門都重新開發，市民用到的功能相若，政府卻要多次支付開發費。',
'他提出由數字政策辦公室開發共用 AI 引擎，再按部門需要微調。接駁「智方便」亦可提供標準模組，減少改動原有系統的成本。他同時要求審視多項預算為 1,990 萬元、接近 2,000 萬元審批門檻的項目。'],
['privacy','核實年齡，需要交出整張身份證嗎？','網絡安全與私隱',["https://www.facebook.com/raywongpage/posts/pfbid0YhTM3ciXdUDPMZcLFzATJwfHRCa2CAG8o2fcBgHAMt72C3Sxqfz1ZpJEjBmDqg9kl"],
'商戶辦活動，只需要知道參加者是否年滿十八歲。如果同時收集出生日期和身份證號碼，一旦平台外洩，市民便要承受額外風險。',
'黃永威在十二月撰文建議把資料的持有和使用分開。市民授權後，平台只接收核驗結果，毋須保存整份身份資料。他亦提出按資料敏感程度和潛在危害作區分，讓不同服務只取得實際需要的資料。'],
['bud','企業開拓新市場，誰來分擔前期成本？','優化 BUD 專項基金',["https://www.facebook.com/reel/1866008684061814","https://www.facebook.com/reel/890717446996646/"],
'中小企試新市場，往往要先承擔大筆開支。黃永威建議檢討 BUD 配對比例，研究由政府出一份、企業出三份，調整至政府出一份、企業出兩份。',
'對於達到指定成效指標的項目，可研究進一步提高資助比例，甚至由政府和企業各出一半，鼓勵企業升級及開拓市場。'],
['credit','手上有訂單，為何仍然借不到錢？','中小企信貸',["https://www.facebook.com/reel/965813319602385"],
'工廈估值下跌，企業即使仍有訂單，也可能因抵押品貶值而面對信貸收緊。黃永威在六月財經事務委員會上指出，等待銀行完成數據平台接駁，未必趕得上企業的資金需要。',
'他建議為參與 CargoX 的銀行設定半年目標，提高使用報關和物流數據批出無抵押貸款的比例。銀行按原有方式審批時，可同步利用現有交易數據評估風險，對照兩種方法，逐步減少對物業抵押的依賴。'],
['industry','港投公司的投資，能否留住生產線？','北都與新型工業化',["https://www.facebook.com/reel/4318752221788389"],
'一項技術在香港研發，試產和製造卻可能在外地進行。黃永威向港投公司提出，投資硬科技企業時，應把中試線或先進製造環節落戶北都列作投資條件，令本地工程和生產職位一同增加。',
'企業還需要第一位客戶。他建議政府協調各局，為獲投資的項目提供試用機會或優先採購，讓企業向海外買家展示實際使用經驗。據會議帖文，財政司司長回應指政府鼓勵率先試用。'],
['finance','銀行怎樣衡量一項專利的價值？','數字金融與知識產權',["https://www.facebook.com/reel/862776670209945"],
'擁有專利的企業向銀行申請融資時，往往未能透過傳統財報說明技術的商業價值。黃永威建議參考新加坡的披露框架，讓企業以統一方式補充無形資產資料，方便銀行和投資者比較。',
'另一個問題是金融機構如何測試 AI 審批是否公平。他建議參照新加坡 Veritas 項目，開發本地開源測試工具，列明公平性指標與可接受的誤差，讓中小企有明確的測試方法，減少合規成本。'],
['rmb','由人民幣結算走到資產定價','離岸人民幣樞紐',["https://www.facebook.com/reel/3977715419193977"],
'貿易以人民幣付款，只是資金流動的一環。企業收到人民幣後，還需要投資、融資和管理風險。黃永威在五月議案發言中，與經民聯提出擴大離岸人民幣在香港的用途。',
'他們建議政府制定市場發展路線圖，爭取擴大離岸資金池，完善金融基建，鼓勵更多上市公司以人民幣計價交易。同時擴大債券市場，讓投資者有更多配置渠道，推動香港參與人民幣資產定價。'],
['commodities','一批貨物如何由入倉走到融資？','大宗商品交易',["https://www.facebook.com/reel/983198658027034"],
'儲存金屬需要足夠的地面承重能力及方便貨車進出的通道。黃永威建議研究在北都規劃大宗商品物流及倉儲設施。',
'參考國際倉儲標準，配置貨物裝卸、重量管理、保安和物流設施，既能吸引商品貿易，也可帶動倉儲融資及保險等專業服務。'],
['fuel','每公升三元補貼，司機實收多少？','油價與運輸成本',["https://www.facebook.com/reel/2188183525050655","https://www.facebook.com/reel/984014667533861","https://www.facebook.com/raywongpage/posts/pfbid0NSNdvYLvybAZT9g6bbCreHqwMAEZiDdkKabPu1GXgPKHoxwru1heEnrv7pXP4Pg7l"],
'柴油價格上升，運輸業最關心的是加油時實際付多少。黃永威支持政府提出的短期柴油補貼，但擔心零售價加快減慢，令每公升三元補貼的效果難以核對。',
'四月十日，他倡議參考新加坡成品油價格，與油商訂出透明基準，向跟隨基準調價的油商提供誘因。四月二十二日，他在撥款條例草案二讀時再提出這項建議，並要求把商用電單車和外賣員納入支援範圍。'],
['repairs','大廈維修：由標書追到業主授權票','打擊圍標',["https://www.facebook.com/raywongpage/posts/pfbid05LwrYqzdyWsa5Vz1WNQB2mNCV4Cy6aCPXPrDRXw4jWCFnPiLMkBFKjdedEpW3iJLl","https://www.facebook.com/reel/1272366481762972","https://www.facebook.com/reel/1105112285467599/"],
'業主收到幾份報價，怎樣知道投標公司是否互有關連？二月及四月，黃永威建議在市建局「招標妥」平台比對標書相似程度，並核查董事及股東關係，讓相關人員及早跟進異常個案。',
'十一月，他再提出分層匿名評標，評審時以編號代替公司名稱。他亦建議研究以「智方便+」簽發、查核及撤銷委任代表文書，保留紀錄處理爭議，同時為長者及不熟悉電子服務的業主保留實體渠道。'],
['silver','樂齡產品通過認證後，長者買得起嗎？','銀髮經濟',["https://www.facebook.com/reel/890717446996646/"],
'樂齡產品有助照顧長者，但家庭未必負擔得起。長者醫療券主要用於合資格醫療服務，並非一般樂齡產品消費券。',
'黃永威建議研究設立獨立的樂齡科技資助，涵蓋經認證的防跌、行動輔助和居家安全設備，減輕家庭的照顧負擔。'],
['research','大學科研成果，誰負責試產？','科研成果轉化',["https://www.facebook.com/reel/1185907930974127/"],
'實驗室的樣品即使測試成功，仍要找到試產設備、投資者和願意採用的機構。黃永威在北都大學城議案發言中建議，衡量大學科研成效時，應把技術獲企業採用的情況一併計算。',
'他建議建立跨園區協調機制，開放共用中試設施，按企業需求安排研發方向，減少重複投資。他亦支持研究成立創科應用場景促進中心，利用政府試用、監管沙盒和創新採購，為新技術找到首個使用場景。'],
['talent','留學生畢業後，第一份工在哪裏？','國際教育與留才',["https://www.facebook.com/reel/1145019924570336/"],
'香港能否留住海外學生，除了院校收生數字，還要看畢業生能否找到合適職位。黃永威在十一月提出，政府和院校應一起提供職場廣東話、文化體驗及求職支援，幫助學生融入本地工作環境。',
'他亦促請檢視職專畢業生留港計劃的求職期和轉換僱主安排。對於整體排名未必突出、但個別 STEM 學科表現優秀的院校，他建議研究納入高才通適用範圍，回應本地先進製造業的人才需求。'],
['reading','有 AI 摘要，為何還要讀完整本書？','全民閱讀',["https://www.facebook.com/reel/2002922610644872"],
'三月二十五日，黃永威在全民閱讀議案中談到，讀者會在閱讀過程中自行想像、比較和理解。直接取得 AI 整理的答案，難以取代這段思考過程。',
'他提出在社區閱讀活動中加入影音和互動體驗，讓市民和學生有興趣回到文本。政府採購相關產品時，可更多採用香港初創企業的數字閱讀服務，讓本地科研團隊直接了解讀者使用後的反應。'],
['yachts','遊艇抵港後，旅客怎樣上岸？','遊艇經濟',["https://www.facebook.com/reel/1702579417454232","https://www.facebook.com/raywongpage/posts/pfbid02gPtfzHVA9SikrFBcKXdfEhu5WYWvzvSg16dBHU77mrFaJZy2PtFJGiayg8298eeAl"],
'六月審議香港仔避風塘擴建時，黃永威要求工程預留容納超過 50 米遊艇的彈性，並查問極端風浪下的安全測試。據帖文，發展局表示會在下一階段繼續研究大型遊艇泊位。',
'十月談及「粵艇南下」，他再提出簡化申報、優化一站式通關，銜接船隻檢驗與船長資格標準。他亦要求評估泊位承載力，兼顧本地船主，並完善登岸設施和交通，讓旅客可以到附近景點及商戶消費。'],
['brands','參觀完香港工廠，回家還能再買嗎？','工業旅遊與跨境電商',["https://www.facebook.com/reel/1407321739125055/"],
'一次工場導賞結束後，品牌和旅客的聯繫往往就此中斷。黃永威在十月的政策簡報會提出，工業旅遊應配合跨境電商，讓旅客回到居住地後仍有途徑購買在香港體驗過的產品。',
'他建議透過旅發局海外宣傳、旅展及機場等渠道推廣參與品牌。評估成效時，除參觀人數外，還應追蹤多少人其後網購、再次購買，以及最終帶來多少海外訂單。'],
['events','啟德散場後，怎樣留住觀眾？','盛事與票尾經濟',["https://www.facebook.com/reel/1407321739125055/"],
'大型球賽或演唱會吸引數萬人進場，但若觀眾散場後立即離開，附近食肆和零售店未必受惠。黃永威提出「一場一主題」，讓場館、商戶及主辦方提早按活動內容設計消費體驗。',
'他舉例可設主題商品街、限定餐飲、聯乘產品及散場後活動。據帖文，局方回應啟德已有球隊快閃店等例子。他希望把個別活動的做法變成常態，讓商戶更容易預先安排。']
]
expand(topics,t=>[t.id,t.question,t.title,[t.url],t.copy,t.detail])
const posts=await fetch('posts.json').then(r=>r.json())
const lookup=new Map(posts.map(x=>[x.url,x]))
const $=s=>document.querySelector(s)
const text=(tag,str,parent)=>{let e=document.createElement(tag);e.textContent=str;parent.append(e);return e}
function show(){
 let i=topics.findIndex(x=>x[0]===location.hash.slice(1))
 if(i<0)i=0
 let [id,title,theme,urls,...paragraphs]=topics[i]
 let panel=$('article')
 panel.replaceChildren()
 text('small',groups[Math.floor(i/perChapter)]+'   /   '+theme,panel)
 text('h1',title,panel)
 paragraphs.forEach(p=>text('p',p,panel))
 text('h2','相關帖文 · '+urls.length,panel)
 for(let url of urls){
 let x=lookup.get(url)
 let d=document.createElement('details');panel.append(d)
 text('summary',x.iso+'　'+x.title,d)
 text('p',x.content,d)
 let link=text('a','到 Facebook 查看原帖',d);link.href=url;link.target='_blank';link.rel='noopener'
 }
 let next=topics[(i+1)%topics.length]
 let link=text('a','下一篇　'+next[2],panel);link.href='#'+next[0];link.className='next'
 $('select').value=id
 document.title=location.hash?theme+' | 黃永威 2026 政策倡議':'黃永威 2026 政策導讀｜30 項議會倡議'
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='topics/'+id+'.html'))
 scrollTo(0,0)
}
let group
topics.forEach(([id,,theme],i)=>{
 if(i%perChapter===0){
 let label=groups[i/perChapter];text('h3',label,$('nav'));group=document.createElement('optgroup')
 group.label=label;$('select').append(group)
 }
 group.append(new Option(theme,id))
 const link=text('a',theme,$('nav'))
 link.href='topics/'+id+'.html'
 link.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  location.hash=id
 }
})
$('select').onchange=e=>location.hash=e.target.value
window.onhashchange=show
show()
