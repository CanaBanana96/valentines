const fs=require('fs'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(require('path').join(__dirname,'New.html'),'utf8');
const data=html.match(/<script id="data" type="application\/json">([\s\S]*?)<\/script>/)[1],course=JSON.parse(data);
const nodes={};function node(id){return nodes[id]||={textContent:html.match(new RegExp('<script[^>]*id=\"'+id+'\"[^>]*>([\\s\\S]*?)<\\/script>'))?.[1]||'',innerHTML:'',value:id==='filter'?'all':'',style:{},scrollIntoView(){},classList:{toggle(){}},files:[]}}
let options=[];const saved=[];
const ctx={document:{getElementById:node,querySelectorAll:q=>q==='[data-option]'?options:[]},localStorage:{getItem:()=>null,setItem:(k,v)=>saved.push(JSON.parse(v))},console,Blob,URL,setTimeout,confirm:()=>true,window:{print(){}}};vm.createContext(ctx);vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);
function run(s){return vm.runInContext(s,ctx)}
assert.equal(course.lessons.length,18);assert.equal(course.lessons.flatMap(l=>l.mcqs).length,72);
for(const l of course.lessons){assert.equal(l.mcqs.length,4);for(const q of l.mcqs){assert.equal(new Set(q.options).size,4);assert(q.answer>=0&&q.answer<4&&q.why)}}
run(`for(selected=1;selected<=18;selected++){lessonQ=0;render();if(!document.getElementById('lesson').innerHTML.includes(DATA.lessons[selected-1].title))throw Error('Missing lesson')}
selected=1;lessonQ=0;render();update(1,{answer:'keep old answer',easyAnswer:'keep old easy answer',notes:'keep notes'});
if(!valid({lessons:{1:{status:'learning',checked:[0,3],notes:'old',answer:'old',solved:false}}}))throw Error('Old backup failed');
if(valid({lessons:{},mcq:{'1-0':{choice:8,history:[8]}}}))throw Error('Invalid backup accepted');
if(valid({lessons:{},mcq:{bogus:{choice:0,history:[0]}}}))throw Error('Unknown ID accepted');`);
// Exercise actual option handlers, feedback, retry, and first-try accounting.
const q=course.lessons[0].mcqs[0];options=[0,1,2,3].map(i=>({dataset:{option:String(i)}}));run('render()');options[(q.answer+1)%4].onclick();
assert(nodes.lesson.innerHTML.includes('Let’s work through it.'));assert(nodes.lesson.innerHTML.includes(q.why));
run('document.getElementById("retry").onclick()');options[q.answer].onclick();
assert(nodes.lesson.innerHTML.includes('That’s right.'));assert.equal(run(`result(QUESTIONS[0]).history.length`),2);assert.equal(run(`result(QUESTIONS[0]).history[0]===QUESTIONS[0].answer`),false);
assert.equal(run('item(1).answer'),'keep old answer');assert.equal(run('item(1).notes'),'keep notes');assert(run('valid(state)'));
run(`document.getElementById('qnext').onclick();if(lessonQ!==1)throw Error('Question next failed');document.getElementById('next').onclick();if(selected!==14||lessonQ!==0)throw Error('Lesson next failed');practice();if(pool().length!==18)throw Error('Easy pool');examPractice();if(pool().length!==54)throw Error('Applied pool');quizFilter='new';quizView();quizFilter='wrong';quizView();quizFilter='all';selected=17;render()`);
assert(nodes.lesson.innerHTML.includes('Route complete'));assert(saved.length);assert(!nodes.lesson.innerHTML.includes('id="answer"'));assert(!nodes.lesson.innerHTML.includes('Try this on paper'));
// Independently verify the numerical answer used in the clustering teaching content.
const pts=[[2,3],[3,2],[7,2],[8,2],[11,1]],man=(a,b)=>Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1]);
assert.equal(man(pts[2],pts[3]),1);assert.equal(Math.max(...[2,3,4].flatMap(a=>[0,1].map(b=>man(pts[a],pts[b])))),11);
console.log('Passed: 72 MCQs, 18 lessons, answer feedback/retry, first-try history, legacy progress, backup validation, navigation and question pools.');

run(`selected=10;lessonQ=3;render();selected=1;lessonQ=0;document.getElementById('resume').onclick();if(selected!==10||lessonQ!==3)throw Error('Resume failed');document.getElementById('qnext').onclick();if(selected!==5||lessonQ!==0)throw Error('Last question progression failed');document.getElementById('weak').onclick();if(quizMode!=='review'||quizFilter!=='wrong')throw Error('Review mode failed');if(pool().some(q=>!result(q).history.length||result(q).history.at(-1)===q.answer))throw Error('Review filter wrong');state.position={lesson:999,question:0};restorePosition();if(selected!==1||lessonQ!==0)throw Error('Unsafe saved position');`);
assert(course.lessons.every(l=>l.visual.rows.length>1));console.log('Passed: resume, invalid cursor recovery, next lesson after final question, weak-topic review and 18 visual examples');

assert.equal(course.professor.length,35);assert.deepStrictEqual(course.professor.map(q=>q.n),Array.from({length:35},(_,i)=>i+1));
for(const q of course.professor){assert(q.given&&q.formula&&q.work.length>=2&&q.answer);if(q.image)assert(fs.existsSync(require('path').join(__dirname,'professor_sources','slide'+q.image+'.png')))}
run(`for(professorIndex=0;professorIndex<35;professorIndex++){professorView();if(!document.getElementById('professorView').innerHTML.includes('Q'+(professorIndex+1)+' OF 35'))throw Error('Missing professor case')}professorIndex=0;professorView();document.getElementById('profnext').onclick();if(professorIndex!==1)throw Error('Professor next failed');document.getElementById('profprev').onclick();if(professorIndex!==0)throw Error('Professor previous failed');`);
assert(course.professor[15].answer.includes('√21'));assert(course.professor[34].answer.includes('3 × log(5)'));assert(Math.abs(Math.exp(.5476)-1.729)<.001);
console.log('Passed: Q1–Q35 rendering, formulas, answer wording, source assets and worked-answer navigation');

const mapped=course.lessons.flatMap(l=>l.professorQs);assert.equal(mapped.length,35);assert.equal(new Set(mapped).size,35);assert.deepStrictEqual([...mapped].sort((a,b)=>a-b),Array.from({length:35},(_,i)=>i+1));
for(const q of course.professor){assert(course.lessons[q.lesson-1].professorQs.includes(q.n));run(`selected=${q.lesson};render();if(!document.getElementById('lesson').innerHTML.includes('Q${q.n} ·'))throw Error('Case not embedded in lesson')`)}
run(`document.getElementById('startfinal').onclick();if(selected!==2)throw Error('Final route start');for(let i=1;i<DATA.finalOrder.length;i++){document.getElementById('next').onclick();if(selected!==DATA.finalOrder[i])throw Error('Wrong final route')}if(routeNext()!==null)throw Error('Core route should end before optional background');professorIndex=2;professorView();document.getElementById('teachtopic').onclick();if(selected!==3)throw Error('Question to lesson link failed');`);
console.log('Passed: all 35 questions mapped once, embedded worked answers, final-topic order, question-to-topic links and optional-background separation');

assert(html.includes('viewport-fit=cover'));assert(html.includes('id="topicdrawer"'));assert(html.includes('font-size:16px!important'));assert(html.includes('min-height:48px'));assert(html.includes('prefers-reduced-motion'));assert(html.includes('Open full-size slide to zoom'));console.log('Passed mobile structure: topic drawer, touch targets, safe areas, zoomable sources and reduced motion');
