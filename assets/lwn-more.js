/* LearnwithNitin: "More free games" block, shared by every tool.
   Edit this one file to change it everywhere. Adds a strip at the end of the page
   and a short "Play next" row under the certificate box when a round is finished. */
(function(){
if(window.LWNMore)return;window.LWNMore=true;
var HOME='https://learnwithnitin.github.io/';
var T={
'GrammarQuest':['GrammarQuest','English · Grades 6–8','Grammar lessons with Hindi help'],
'WordQuest':['WordQuest','English · Grades 6–8','Unscramble words inside real sentences'],
'Phrasequest':['PhraseQuest','English · Grades 6–8','Everyday English phrases'],
'Communication-City':['Communication City','English · Grades 6–8','Practise real-life English'],
'English-Tenses-Mastery-Academy':['English Tenses Mastery Academy','English · Grade 6+','All 12 tenses, step by step'],
'Testyourtensesknowledge':['English Tenses Challenge','English · Grades 4–8','A quick tenses quiz in three levels'],
'Word-Power-Quiz':['Word Power Quiz','English · Grades 6–8','Synonyms, antonyms and more'],
'Maths-academy_Grade_6':['Maths Academy','Maths · Grade 6 · NCERT','All 10 Ganita Prakash chapters'],
'Vedicmathslearningadventure':['Vedic Maths Learning Adventure','Maths · Grades 4–6','Learn the tricks level by level'],
'Vedic-math-game-basic':['Vedic Maths Speed Challenge: Basic','Maths · Grades 4–6','10 questions, 15 seconds each'],
'LearnwithNitin-Vedic-Maths-Challenge-Advanced':['Vedic Maths Speed Challenge: Advanced','Maths · Grades 6–8','Shortcuts explained after each answer'],
'fractions-quiz':['Fractions Quiz','Maths · Grades 5–7','60 questions in three levels'],
'Averages-Percentages-Quiz':['Averages & Percentages Quiz','Maths · Grades 6–8','Percentages, profit, loss and discount'],
'Prime-Time-Math-Quiz':['Prime Time Quiz','Maths · Grade 6','Factors, primes, HCF and LCM'],
'Number-Play-Quiz':['Number Play Quiz','Maths · Grade 6','Supercells, palindromes and 6174'],
'Sanskrit-Basics-Grade-6-8':['Sanskrit Basics','Sanskrit · Grades 6–8','Vibhakti, dhatu roop and shabd roop'],
'India-State-Battle':['India State Battle','Geography · Grades 4–8','Name a state and claim it on the map'],
'Indian-Spices-Explorer':['Indian Spices Explorer','General Knowledge · Grades 6–8','25 spices with Hindi names']};
var N={
'vedic-maths-multiply-by-11':['Vedic-math-game-basic','Vedicmathslearningadventure','LearnwithNitin-Vedic-Maths-Challenge-Advanced'],
'GrammarQuest':['English-Tenses-Mastery-Academy','Word-Power-Quiz','India-State-Battle'],
'WordQuest':['Word-Power-Quiz','Phrasequest','India-State-Battle'],
'Phrasequest':['Communication-City','WordQuest','Indian-Spices-Explorer'],
'Communication-City':['Phrasequest','GrammarQuest','India-State-Battle'],
'English-Tenses-Mastery-Academy':['Testyourtensesknowledge','GrammarQuest','Vedic-math-game-basic'],
'Testyourtensesknowledge':['English-Tenses-Mastery-Academy','Word-Power-Quiz','Vedic-math-game-basic'],
'Word-Power-Quiz':['WordQuest','GrammarQuest','India-State-Battle'],
'Maths-academy_Grade_6':['Prime-Time-Math-Quiz','fractions-quiz','Vedicmathslearningadventure'],
'Vedicmathslearningadventure':['Vedic-math-game-basic','LearnwithNitin-Vedic-Maths-Challenge-Advanced','India-State-Battle'],
'Vedic-math-game-basic':['Vedicmathslearningadventure','LearnwithNitin-Vedic-Maths-Challenge-Advanced','India-State-Battle'],
'LearnwithNitin-Vedic-Maths-Challenge-Advanced':['Averages-Percentages-Quiz','Vedicmathslearningadventure','India-State-Battle'],
'fractions-quiz':['Averages-Percentages-Quiz','Prime-Time-Math-Quiz','Vedic-math-game-basic'],
'Averages-Percentages-Quiz':['fractions-quiz','LearnwithNitin-Vedic-Maths-Challenge-Advanced','Word-Power-Quiz'],
'Prime-Time-Math-Quiz':['fractions-quiz','Maths-academy_Grade_6','Vedic-math-game-basic'],
'Number-Play-Quiz':['Prime-Time-Math-Quiz','Maths-academy_Grade_6','Vedic-math-game-basic'],
'Sanskrit-Basics-Grade-6-8':['GrammarQuest','Indian-Spices-Explorer','India-State-Battle'],
'India-State-Battle':['Indian-Spices-Explorer','Vedic-math-game-basic','Word-Power-Quiz'],
'Indian-Spices-Explorer':['India-State-Battle','WordQuest','Vedic-math-game-basic'],
'Main-Kaun-Hoon':['Sanskrit-Basics-Grade-6-8','Indian-Spices-Explorer','India-State-Battle']};
var s=document.currentScript,me=(s&&s.getAttribute('data-tool'))||location.pathname.split('/')[1]||'';
var next=N[me]||['Vedic-math-game-basic','GrammarQuest','India-State-Battle'];
function esc(t){return t.replace(/&/g,'&amp;')}
var CSS=':host{all:initial;display:block;box-sizing:border-box}*{box-sizing:border-box}'+
'.w{font-family:"LWN Nunito",Nunito,system-ui,sans-serif;color:#14213d;text-align:left;line-height:1.4}'+
'.band{background:#fbf6ea;border-top:4px solid #fbb90b;padding:24px 16px 28px}.in{max-width:960px;margin:0 auto}'+
'h2{font:800 24px/1.2 "LWN Baloo","Baloo 2",Nunito,system-ui,sans-serif;color:#0b2a86;margin:0 0 14px}'+
'.g{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}'+
'a{color:#0b2a86;text-decoration:none}a:focus-visible{outline:3px solid #fbb90b;outline-offset:2px}'+
'.c{display:block;background:#fff;border:2px solid #e6ecfb;border-radius:14px;padding:14px 16px;min-height:44px}.c:hover{border-color:#fbb90b}'+
'.c b{display:block;font:700 18px/1.25 "LWN Baloo","Baloo 2",Nunito,system-ui,sans-serif}.c i{display:block;font-style:normal;font-size:13px;font-weight:700;color:#7a5600;margin-bottom:2px}.c span{display:block;font-size:15px;color:#5a6378}'+
'.all{display:inline-flex;align-items:center;min-height:48px;margin-top:16px;padding:0 22px;border-radius:12px;background:#0b2a86;color:#fff;font-weight:800;font-size:16px}.all:hover{background:#071a57}'+
'.n{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 18px;font-size:16px;font-weight:700}.n a{display:inline-flex;align-items:center;min-height:44px;padding:4px 16px;border-radius:12px;background:#e6ecfb;font-weight:800}.n a:hover{background:#fff1c2}'+
'@media print{:host{display:none}}';
function host(html){var h=document.createElement('div');h.className='lwn-more';h.style.cssText='width:100%;flex:0 0 100%;grid-column:1/-1';
var r=h.attachShadow({mode:'open'});r.innerHTML='<style>'+CSS+'</style><div class="w">'+html+'</div>';
r.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;
try{if(window.goatcounter&&goatcounter.count)goatcounter.count({path:'more-'+(me||'page')+'-to-'+a.getAttribute('data-to'),title:'More free games: '+me+' to '+a.getAttribute('data-to'),event:true})}catch(x){}});
return h}
function url(k){return HOME+k+'/'}
/* Fill the full width even when the page pads its body or lays it out as a flex row. */
function place(h){var b=document.body,c=getComputedStyle(b);
if(c.display==='flex'&&c.flexDirection==='row'){b.style.flexDirection='column';b.style.alignItems=c.justifyContent==='center'?'center':'stretch';b.style.justifyContent='flex-start'}
var l=parseFloat(c.paddingLeft)||0,r=parseFloat(c.paddingRight)||0;
h.style.cssText='flex:0 0 auto;grid-column:1/-1;align-self:stretch;width:auto;margin:'+(l||r?24:0)+'px -'+r+'px -'+(parseFloat(c.paddingBottom)||0)+'px -'+l+'px';
b.appendChild(h);
/* Leave room for a menu bar fixed to the bottom of the screen (PhraseQuest on phones). */
var e=document.elementFromPoint(innerWidth/2,innerHeight-4);while(e&&e!==b&&getComputedStyle(e).position!=='fixed')e=e.parentElement;
if(e&&e!==b&&e.offsetHeight<140)h.shadowRoot.querySelector('.band').style.paddingBottom=28+e.offsetHeight+'px'}
function strip(){place(host('<div class="band"><div class="in"><h2>More free games</h2><div class="g">'+next.map(function(k){var t=T[k];
return '<a class="c" data-to="'+k+'" href="'+url(k)+'"><i>'+t[1]+'</i><b>'+esc(t[0])+'</b><span>'+t[2]+'</span></a>'}).join('')+
'</div><a class="all" data-to="home" href="'+HOME+'">See all free tools</a></div></div>'))}
function row(box){var n=box.nextElementSibling;if(n&&n.classList.contains('lwn-more'))return;
box.insertAdjacentElement('afterend',host('<div class="n"><span>Play next:</span>'+next.slice(0,2).map(function(k){return '<a data-to="'+k+'" href="'+url(k)+'">'+esc(T[k][0])+'</a>'}).join('')+'</div>'))}
function scan(){document.querySelectorAll('.lwnc-box').forEach(row)}
function go(){strip();if(document.getElementById('root'))return; /* React page: leave its screens alone */
scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true})}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
