# تجربة الدردشة والأسئلة ولوحة المؤسس بمكتبة Firebase الحقيقية على المحاكي، بحسابات وهمية
import json,base64,threading,http.server,urllib.request,time,os,re,traceback
from playwright.sync_api import sync_playwright as P
ROOT=os.environ['SITE'];OUT='/tmp/r/shots';os.makedirs(OUT,exist_ok=True);log=[];bad=0
def rec(n,ok,x=''):
    global bad;bad+=not ok;log.append(('OK   ' if ok else 'FAIL ')+n+(' :: '+str(x)[:400] if not ok or x and x!=True else ''))
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a):super().__init__(*a,directory=ROOT)
    def log_message(s,*a):pass
threading.Thread(target=http.server.ThreadingHTTPServer(('127.0.0.1',8123),Q).serve_forever,daemon=True).start()
U='http://127.0.0.1:8123/';E='http://127.0.0.1:8080/v1/';D='projects/demo-ch/databases/(default)/documents'
def rq(m,p,b=None,h={'authorization':'Bearer owner'}):
    r=urllib.request.Request(E+p,method=m,data=b if isinstance(b,(bytes,type(None))) else json.dumps(b).encode(),headers={'content-type':'application/json',**h})
    try:
        with urllib.request.urlopen(r) as x:return x.status,x.read()
    except urllib.error.HTTPError as e:return e.code,e.read()
val=lambda v:{'booleanValue':v} if isinstance(v,bool) else {'integerValue':str(v)} if isinstance(v,int) else {'timestampValue':v['ts']} if isinstance(v,dict) else {'stringValue':v}
put=lambda p,o:rq('PATCH',D+'/'+p,{'fields':{k:val(v) for k,v in o.items()}})
ts=lambda d:{'ts':time.strftime('%Y-%m-%dT%H:%M:%SZ',time.gmtime(time.time()-d*86400))}
ls=lambda c:json.loads(rq('GET',D+'/'+c+'?pageSize=300')[1]).get('documents',[])
who={'z':'z@x.com','boss':'boss@x.com','a':'a@x.com','b':'b@x.com','x':'x@x.com'}
b64=lambda o:base64.urlsafe_b64encode(json.dumps(o).encode()).decode().rstrip('=')
G='https://www.gstatic.com/firebasejs/10.14.1/'
AUTH="""let cb;const mk=u=>u&&{uid:u,displayName:u,email:WHO[u],getIdToken:async()=>TOK[u]};export const getAuth=()=>({});export class GoogleAuthProvider{};export const onAuthStateChanged=(a,f)=>{cb=f;setTimeout(()=>f(mk(localStorage.U||null)))};export const signInWithPopup=async()=>{localStorage.U=localStorage.next;location.reload()};export const signOut=async()=>{delete localStorage.U;location.reload()};"""
TOK={u:b64({'alg':'none','type':'JWT'})+'.'+b64({'iss':'https://securetoken.google.com/demo-ch','aud':'demo-ch','iat':0,'exp':9999999999,'auth_time':0,'sub':u,'user_id':u,'email':m,'email_verified':True,'firebase':{'sign_in_provider':'custom','identities':{}}})+'.' for u,m in who.items()}
def wrap(f):return f"import*as R from'{G}{f}?real';export*from'{G}{f}?real';const W={json.dumps(who)};export const getFirestore=a=>{{const d=R.getFirestore(a),u=localStorage.U;R.connectFirestoreEmulator(d,'127.0.0.1',8080,u?{{mockUserToken:{{sub:u,email:W[u],email_verified:true}}}}:undefined);return d}};"
def ctx(b,u,size,lang='ar'):
    c=b.new_context(viewport={'width':size[0],'height':size[1]},accept_downloads=True,service_workers='block')
    c.add_init_script(f"if(location.port==='8123'&&!localStorage.i){{localStorage.i=1;localStorage.lang='{lang}';localStorage.next='{u or 'x'}';{'' if u in('z',None) else 'localStorage.agree1=localStorage.next;'}{'localStorage.U='+json.dumps(u) if u else ''}}}")
    c.route('**/firebase.js',lambda r:r.fulfill(body='window.FB={apiKey:"k",projectId:"demo-ch",authDomain:"a",appId:"1:1:web:1"}',content_type='text/javascript'))
    c.route(G+'firebase-auth.js',lambda r:r.fulfill(body=AUTH.replace('WHO[u]',json.dumps(who)+'[u]').replace('TOK[u]','('+json.dumps(TOK)+')[u]'),content_type='text/javascript',headers={'access-control-allow-origin':'*'}))
    for f in('firebase-firestore.js','firebase-firestore-lite.js'):
        c.route(G+f,lambda r:r.fulfill(body=wrap(r.request.url.split('/')[-1]),content_type='text/javascript',headers={'access-control-allow-origin':'*'}))
    def rest(r):
        q=r.request;h={'authorization':q.headers['authorization']} if 'authorization' in q.headers else {}
        if q.method=='OPTIONS':return r.fulfill(status=200,headers={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'})
        s,b=rq(q.method,q.url.split('/v1/')[1].split('?')[0],q.post_data_buffer,h);r.fulfill(status=s,body=b,content_type='application/json',headers={'access-control-allow-origin':'*'})
    c.route(re.compile(r'https://firestore\.googleapis\.com/v1/'),rest)
    g=c.new_page();g.set_default_timeout(9000);g.on('pageerror',lambda e:log.append(f'  ERR[{u}] {e}'));g.on('console',lambda m:log.append(f'  CON[{u}] {m.text[:300]}') if m.type in('error','warning') and 'Failed to load' not in m.text else 0)
    return g
def step(n,f):
    t0=time.time()
    try:r=f();rec(f'{n} [{time.time()-t0:.0f}s]',r is not False,r)
    except Exception as e:rec(n,False,repr(e).replace('\n',' '))
import sys;sys.path.insert(0,'/tmp')
import hashlib;H=lambda d:hashlib.sha256(('crypto-hassaniya:'+d).encode()).hexdigest()
for k,v in{'students/a':{'n':'أحمد سالم','s':3,'c':20,'r':320,'at':ts(1)},'students/b':{'n':'بلال','s':1,'c':8,'r':108,'at':ts(1)},'members/a':{'name':'أحمد سالم','code':'','status':'approved','at':ts(1)},'members/b':{'name':'بلال','code':'','status':'approved','at':ts(1)},'students/r-old2':{'n':'فاطمة','s':1,'c':9,'r':109,'at':ts(1)},'lookup/'+H('44556677'):{'i':'r-old2','lock':True},'students/r-old1':{'n':'المحجوب','s':2,'c':26,'r':226,'at':ts(1)},'lookup/ready':{'i':'ready'},'lookup/'+H('22123456'):{'i':'r-old1'},
 'private/results':{'json':json.dumps({'KH3-26-68543-2-OK-L1BCJE':{'n':'المحجوب','s':2,'c':26,'i':'r-old1'}}),'at':ts(1)},
 'site/content':{'json':json.dumps({'v':2,'menu':[{'k':'home'},{'k':'chat','off':True}]}),'at':ts(1)},'site/lessons':{'json':json.dumps([{'i':'k1','t':'ما هي العملات الرقمية؟','l':0},{'i':'k2','t':'المحفظة','l':0}]),'at':ts(1)},'site/lesson-k1':{'json':json.dumps({'t':'ما هي العملات الرقمية؟','l':0,'b':[{'k':'p','t':'نص الدرس هنا.'}]}),'at':ts(1)},'site/lesson-k2':{'json':json.dumps({'t':'المحفظة','l':0,'b':[]}),'at':ts(1)},
 'chat/oldm':{'u':'b','n':'بلال','s':1,'t':'قديمة جداً','at':ts(40)},'pics/oldp':{'u':'b','d':'AAAA','at':ts(9)}}.items():
    assert put(k,v)[0]==200,put(k,v)
def main(p):
    br=p.chromium.launch();sm=(390,780);bg=(1360,800)
    A=ctx(br,'a',sm);B=ctx(br,'b',bg);X=ctx(br,'x',sm);O=ctx(br,'boss',bg);N=ctx(br,None,sm)
    N.goto(U+'chat.html');step('guest sees sign-in',lambda:N.wait_for_selector('#in',timeout=20000) and N.inner_text('#gate')[:60]);N.screenshot(path=OUT+'/1guest.png')
    X.goto(U+'chat.html');step('non-student sees link/exam',lambda:X.wait_for_selector('#so',timeout=20000) and True);X.screenshot(path=OUT+'/2nonstudent.png')
    for g in(A,B):g.goto(U+'chat.html');step('student enters',lambda:g.wait_for_selector('#room:visible',timeout=20000) is not None);log.append('  gate: '+g.inner_text('#gate')[:200].replace('\n',' '));g.screenshot(path=OUT+'/0.png')
    def send(g,t):g.fill('#tx',t);g.click('#go')
    txt=lambda g:g.inner_text('#ls')
    def until(g,s,ms=9000):g.wait_for_function('s=>document.querySelector("#ls").innerText.includes(s)',arg=s,timeout=ms);return True
    step('a sends, b sees live',lambda:(send(A,'السلام عليكم يا شباب'),until(B,'السلام عليكم يا شباب'))[1])
    step('two quick messages both land',lambda:(send(A,'أولى'),send(A,'ثانية'),until(B,'ثانية',12000))[2])
    def reply():
        B.locator('.mo').first.click();B.click('[data-a=re]');B.fill('#tx','وعليكم السلام\nأهلاً');B.keyboard.press('Enter');until(A,'أهلاً');return A.locator('.q').count()==1
    step('reply with quote',reply)
    msg=lambda g:g.inner_text('#msg')
    def block(t,w):n=A.locator('.m').count();send(A,t);A.wait_for_timeout(400);ok=w in msg(A) and A.locator('.m').count()==n;A.fill('#tx','');return ok or msg(A)
    step('link blocked',lambda:block('ادخل هنا t.me/abc','الروابط ممنوعة') is True)
    step('seed blocked',lambda:block('apple river table garden winter school yellow bridge candle forest simple ocean','كلمات استرداد') is True)
    step('numbered seed blocked',lambda:block('1. apple 2. river 3. table 4. garden 5. winter 6. school 7. yellow 8. bridge 9. candle 10. forest 11. simple 12. ocean','كلمات استرداد') is True)
    step('normal English passes',lambda:(send(A,'I think the price of bitcoin will go up after the next halving because the supply is lower and demand stays strong'),until(B,'halving'))[1])
    step('youtube',lambda:(send(A,'شاهدوا https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3'),B.wait_for_selector('[data-yt]',timeout=9000))[1] is not None)
    from PIL import Image,ImageDraw;import random
    im=Image.effect_noise((3000,2000),60).convert('RGB');ImageDraw.Draw(im).ellipse((600,300,2200,1700),fill=(240,150,60));im.save('/tmp/big.jpg',quality=95)
    def pic():
        A.set_input_files('#fi','/tmp/big.jpg');A.wait_for_selector('#pp:visible',timeout=15000);s=A.inner_text('#pp');A.fill('#tx','هذه صورة المحفظة');A.click('#go');until(B,'صورة المحفظة',12000);B.click('.pc');B.wait_for_selector('.pc:not(.lo)',timeout=9000);B.click('.pc');B.wait_for_selector('#view[open] img');w=B.evaluate("document.querySelector('#view img').naturalWidth")
        B.screenshot(path=OUT+'/5view.png');B.click('#view button');return s+' w='+str(w)+' size='+str(len(ls('pics')[0]['fields'].get('d',{}).get('stringValue','')))
    step('picture sent, loaded, enlarged',pic)
    def cached():
        for d in ls('pics'):
            rq('DELETE',d['name'])
        B.reload();B.wait_for_selector('#room:visible');B.wait_for_selector('.pc:not(.lo)',timeout=9000);return True
    step('picture stays on phone after deletion from db',cached)
    A.wait_for_timeout(300);A.screenshot(path=OUT+'/3phone.png');B.screenshot(path=OUT+'/4desk.png')
    step('no overflow',lambda:A.evaluate('document.documentElement.scrollWidth')==390)
    O.goto(U+'members.html');O.wait_for_selector('#v-boss:visible',timeout=20000);step('no old-rules notice',lambda:(O.wait_for_timeout(1500),O.inner_text('#newrules')=='')[1]);O.click('[data-tab=tlk]');step('panel tab loads',lambda:O.wait_for_selector('#t-tlk [data-show]',timeout=9000) is not None)
    def rpt():B.locator('.m:not(.me) .mo').first.click();B.click('[data-a=rp]');B.click('[data-a=rp]');B.wait_for_function("document.querySelector('#msg').textContent.includes('بلاغك')",timeout=9000);return len(ls('reports'))==1
    step('report',rpt)
    def own():n=len(ls('chat'));A.locator('.m.me .mo').nth(1).click();A.click('[data-a=rm]');A.click('[data-a=rm]');A.wait_for_timeout(1500);return len(ls('chat'))==n-1 and 'أولى' not in txt(B) or txt(B)
    step('delete own message, gone for all',lambda:own() is True)
    def foun():
        O.goto(U+'chat.html');O.wait_for_selector('#room:visible',timeout=20000);send(O,'مرحباً بكم https://crypto.kiffaa.com');until(A,'مرحباً بكم');O.screenshot(path=OUT+'/6boss.png');return A.locator('.fd').count()==1 and A.locator('.tx a').count()==1
    step('founder message, badge and link',foun)
    def ban():
        b=O.locator('.m',has_text='وعليكم السلام').first.locator('.mo');b.click();O.click('[data-a=ban]');O.click('[data-a=ban]');O.wait_for_timeout(1000);send(B,'هل أكتب؟');B.wait_for_function("document.querySelector('#msg').textContent.includes('أوقف')",timeout=12000);return not any('هل أكتب' in json.dumps(d,ensure_ascii=False) for d in ls('chat'))
    step('ban works at once',ban)
    step('sweep removed expired',lambda:(A.wait_for_timeout(4000),not any(d['name'].endswith(('/oldm','/oldp')) for d in ls('chat')+ls('pics')))[1])
    # ربط النتيجة بالرقم
    N0=len(ls('students'))
    def direct():
        X.goto(U+'chat.html');X.wait_for_selector('#lk:visible',timeout=20000);X.fill('#ln','99999999');X.click('#lb');X.wait_for_function("document.querySelector('#lo').textContent.includes('لست طالباً بعد')",timeout=9000);X.screenshot(path=OUT+'/7none.png');X.fill('#ln','+222 22 12 34 56');X.click('#lb');X.wait_for_function("document.querySelector('#lo').textContent.includes('ليس الذي كتبته')",timeout=9000);X.screenshot(path=OUT+'/7mail.png')
        open('/tmp/m.csv','w',encoding='utf-8-sig').write('"الاسم","الحالة","الرمز","واتساب","الإيميل"\n"المحجوب","مكتمل","KH3-26-68543-2-OK-L1BCJE","22222123456"," X@X.com "\n')
        O.goto(U+'members.html');O.wait_for_selector('#v-boss:visible',timeout=20000);O.wait_for_timeout(1200)
        if 'ليس البريد' not in O.inner_text('#reqs') or 'x@x.com' not in O.inner_text('#reqs'):return O.inner_text('#reqs')
        O.click('[data-tab=stu]')
        if 'بقيت خطوة ليدخل' not in O.inner_text('#look'):return O.inner_text('#look')
        O.set_input_files('#csv','/tmp/m.csv');O.wait_for_timeout(600);O.click('#save');O.wait_for_function("document.querySelector('#look').textContent.includes('طابق رقمه وبريده')",timeout=9000)
        if len(ls('students'))!=N0:return ['dup',len(ls('students'))]
        X.reload();X.wait_for_selector('#lk:visible',timeout=20000);X.fill('#ln','22123456');X.click('#lb');X.wait_for_selector('#room:visible',timeout=20000);until(X,'مرحباً بكم')
        S=[d['name'].split('/')[-1] for d in ls('students')];return ('x' in S and 'r-old1' not in S) or S
    step('old student enters at once by number',lambda:(lambda r:r is True or (_ for _ in()).throw(Exception(r)))(direct()))
    step('and can write',lambda:(send(X,'أنا المحجوب'),until(B,'أنا المحجوب'))[1])
    def panel():
        O.goto(U+'members.html');O.wait_for_selector('#v-boss:visible',timeout=20000);O.wait_for_selector('#reqs summary',timeout=9000);O.click('#reqs summary');O.screenshot(path=OUT+'/8req.png');s=O.inner_text('#reqs');r=json.loads([d for d in ls('private')][0]['fields']['json']['stringValue']);return ('x@x.com' in s and '22123456' in s and list(r.values())[0]['i']=='x') or [s,r]
    step('founder sees who linked, records follow',lambda:(lambda r:r is True or (_ for _ in()).throw(Exception(r)))(panel()))
    def undo():
        O.click('[data-un]');O.click('[data-un]');O.wait_for_function("document.querySelector('#msg').textContent.includes('رجعت النتيجة')",timeout=9000);X.goto(U+'chat.html');X.wait_for_selector('#lk:visible',timeout=20000);X.fill('#ln','22123456');X.click('#lb');X.wait_for_function("document.querySelector('#lo').textContent.includes('وصل طلبك')",timeout=9000);O.reload();O.wait_for_selector('[data-ok]',timeout=20000);O.click('[data-ok]');O.wait_for_timeout(2500);X.reload();X.wait_for_selector('#room:visible',timeout=20000);return True
    step('unlink, then only by approval',undo)
    # أسئلة الدروس
    def asks():
        A.goto(U+'lessons.html#l-k1');A.wait_for_selector('#ask [data-k=open]',timeout=20000);A.click('#ask [data-k=open]');A.wait_for_selector('#ask .aw textarea',timeout=20000);A.fill('#ask .aw textarea','ما الفرق بين العملة والتوكن؟');A.wait_for_timeout(1500);A.click('#ask .aw form button');A.wait_for_selector('#ask .ag',timeout=9000);return len(ls('asks'))==1
    step('ask a question',asks)
    def ans():
        O.goto(U+'members.html');O.wait_for_selector('#v-boss:visible');O.click('[data-tab=tlk]');O.wait_for_selector('#t-tlk a[href*=lessons]',timeout=9000);O.screenshot(path=OUT+'/9panel.png',full_page=True);O.click('#t-tlk a[href*=lessons]');O.wait_for_selector('#ask .ag [data-k=re]',timeout=20000);O.wait_for_selector('#ask .aw textarea',timeout=20000);O.click('[data-k=re]');O.fill('#ask .ar textarea','العملة لها شبكتها، والتوكن على شبكة غيره.');O.click('#ask .ar form button');O.wait_for_selector('#ask .ar .fo',timeout=9000);return len(ls('asks'))==2
    step('founder answers from the panel link',ans)
    def guest():
        N.goto(U+'lessons.html#l-k1');N.click('#ask [data-k=open]',timeout=20000);N.wait_for_selector('#ask .ar .fo',timeout=9000);N.locator('#ask').screenshot(path=OUT+'/10asks.png');N.evaluate("location.hash='#l-k2'");N.wait_for_function("document.querySelector('h1')?.textContent.includes('المحفظة')");return N.locator('#ask .ag').count()==0
    step('guest reads answers',guest)
    def leave():
        A.goto(U+'members.html');A.wait_for_selector('#m-leave:visible',timeout=20000);A.click('#m-leave');A.click('#m-leave');A.wait_for_function("document.querySelector('#msg').textContent.includes('حُذف اسمك')",timeout=15000);return not any(d['fields'].get('u',{}).get('stringValue')=='a' for c in('chat','asks') for d in ls(c))
    step('leaving erases my messages',leave)
    def show():
        O.goto(U+'members.html');O.wait_for_selector('#v-boss:visible');O.click('[data-tab=tlk]');O.click('#t-tlk [data-show]');O.wait_for_timeout(1500);N.goto(U);N.wait_for_selector('#nav a[href="chat.html"]',timeout=9000);N.goto('about:blank');return True
    step('founder shows it in the menu',show)
    # الامتحان كاملاً: رقم مستعمل، ثم 40 سؤالاً و5 كتابية، ثم الترتيب
    Z=ctx(br,'z',sm)
    def exam():
        Z.goto(U+'exam.html');Z.wait_for_selector('#agree-box[open]',timeout=20000);Z.screenshot(path=OUT+'/17agree.png');assert Z.is_disabled('#agree-box [data-y]') and not Z.is_visible('#entry');Z.click('#agree-box [data-n]');Z.wait_for_selector('#gate-go:visible',timeout=20000);Z.click('#gate-go');Z.wait_for_selector('#agree-box[open]');Z.keyboard.press('Escape');Z.wait_for_timeout(300);assert Z.evaluate('localStorage.U')is None;Z.click('#gate-go');Z.check('#agree-box input');Z.click('#agree-box [data-y]');Z.wait_for_selector('#entry:visible',timeout=20000);assert not Z.query_selector('#agree-box');Z.screenshot(path=OUT+'/12exam.png');Z.fill('#name','زينب محمد');Z.fill('#phone','22123456');Z.check('#agree');Z.click('#start');Z.wait_for_selector('#dup:visible',timeout=9000);Z.screenshot(path=OUT+'/13dup.png')
        Z.fill('#phone','٣٣٤٤٥٥٦٦');Z.click('#start');Z.wait_for_selector('#s-exam:visible',timeout=9000);Z.click('.opt');Z.click('#confirm');Z.click('#real-start');Z.wait_for_function("document.querySelector('#qnum').textContent.startsWith('01')",timeout=9000);put('attempts/z',{'n':'زينب محمد','at':ts(1)})
        for i in range(40):Z.locator('.opt').nth(i%4).click();Z.click('#confirm')
        for v in('2021','3','التعلم','الشبكة نفسها','لأن القواعد ثابتة'):Z.wait_for_selector('#open-ans:visible');Z.fill('#open-ans',v);Z.click('#confirm')
        Z.wait_for_function("document.querySelector('#join-h').textContent.includes('أُضيف اسمك')",timeout=15000);Z.wait_for_timeout(1500);Z.screenshot(path=OUT+'/14result.png',full_page=True)
        assert Z.is_visible('#rv');k=Z.locator('#rv .rvq').count();Z.locator('#rv button').nth(1).click();assert Z.locator('#rv .rvq').count()==40 and Z.locator('#rv .no').count()==k>0,k;Z.locator('#rv').screenshot(path=OUT+'/34review.png')
        Z.evaluate("localStorage.removeItem('kh_site_exam_z')");Z.goto(U+'exam.html?x=1#rv');Z.wait_for_selector('#rv2 .rvq',timeout=20000);assert Z.locator('#rv2 .rvq').count()==k;Z.screenshot(path=OUT+'/35locked.png')
        N.goto(U+'practice.html');N.click('[data-l="0"]');N.screenshot(path=OUT+'/36practice.png')
        for _ in range(6):
            N.locator('#o .opt').first.click();N.wait_for_selector('#why:visible');N.click('#next')
        N.wait_for_selector('#end:visible');N.screenshot(path=OUT+'/37end.png')
        Z.goto(U+'chat.html');Z.wait_for_function("document.querySelector('#gate').textContent.includes('تنتظر قبول المؤسس')",timeout=20000);Z.screenshot(path=OUT+'/15wait.png');assert 'زينب' in urllib.request.unquote(Z.get_attribute('#gate a[href*="wa.me"]','href'));Z.goto(U+'members.html');Z.wait_for_selector('.lvb',timeout=20000);assert Z.locator('.lvb').count()==5 and Z.is_visible('#tellf');Z.screenshot(path=OUT+'/28levels.png',full_page=True);Z.goto(U+'chat.html')
        O.goto(U+'members.html');O.wait_for_selector('[data-ok]',timeout=20000);O.click('#reqs .req summary');O.screenshot(path=OUT+'/16accept.png',full_page=True)
        if 'زينب' not in O.inner_text('#reqs') or 'التعلم' not in O.inner_text('#reqs'):return O.inner_text('#reqs')
        O.click('[data-ok]');O.wait_for_timeout(2000);Z.reload();Z.wait_for_selector('#room:visible',timeout=20000)
        return any(d['name'].endswith('students/z') for d in ls('students')) and any(d['name'].endswith(H('33445566')) for d in ls('lookup')) or Z.inner_text('#join-p')
    step('whole exam, ranked and searchable',lambda:(lambda r:r is True or (_ for _ in()).throw(Exception(r)))(exam()))
    def home():
        N.goto(U+'#students');N.wait_for_selector('.rk',timeout=9000);N.fill('#lkn','33445566');N.click('#lkb');N.wait_for_function("document.querySelector('#lko').textContent.includes('زينب')",timeout=9000);return True
    step('visitor finds the new result by number',home)
    def promo():
        N.goto(U);N.wait_for_selector('#nav a[href="#contact"]',timeout=9000);assert not N.query_selector('#nav a[href="#promo"]') and not N.is_visible('#hp')
        O.goto(U+'members.html');O.wait_for_selector('#v-boss:visible',timeout=20000);O.click('[data-tab=pro]');O.click('[data-pn]');O.fill('[data-p=n]','عطور كيفه');O.fill('[data-p=ar]','عطور أصلية وتوصيل داخل المدينة');O.click('#pfs');assert 'رقم واتساب' in O.inner_text('#msg'),O.inner_text('#msg')
        O.fill('[data-p=w]','٢٢١٢٣٤٥٦');O.set_input_files('#pfi','/tmp/big.jpg');O.click('#pfs');O.wait_for_selector('#t-pro .req',timeout=15000);O.fill('#pp [data-p=price]','1000 أوقية لمدة 30 دقيقة');O.click('#pp .btn');O.wait_for_function("document.querySelector('#msg').textContent.includes('نُشرت الأسعار')",timeout=9000);O.screenshot(path=OUT+'/18panel.png',full_page=True)
        N.reload();N.wait_for_selector('#hp img[src^=data]:visible',timeout=9000);N.wait_for_timeout(500);assert N.is_visible('#hpt');N.screenshot(path=OUT+'/19home.png');N.click('#hp');N.wait_for_selector('#l-promo img[src^=data]:visible',timeout=9000);assert 'wa.me/22222123456' in N.get_attribute('#l-promo a','href');N.screenshot(path=OUT+'/20promo.png',full_page=True)
        N.click('[data-adme]');N.wait_for_selector('#ctd:visible');assert N.is_checked('[name=ck][value=a]');N.screenshot(path=OUT+'/21contact.png',full_page=True);N.check('[name=ck][value=s]');assert '1000' in N.inner_text('#cti');N.screenshot(path=OUT+'/22session.png',full_page=True)
        N.evaluate("window.__u=null;document.addEventListener('click',e=>{const a=e.target;if(a.tagName==='A'&&/wa\\.me|whatsapp:/.test(a.href)&&!a.closest('#ctb')){e.preventDefault();window.__u=a.href+'|'+a.target}},true)");N.click('#ct button');assert N.evaluate('window.__u')is None;N.fill('#ctm','كيف أحمي محفظتي؟');N.fill('#cth','المساء');N.click('#ct button');u=urllib.request.unquote(N.evaluate('window.__u'));assert u.startswith(('https://wa.me/22248886188?text=','whatsapp://send?phone=22248886188&text=')) and 'جلسة' in u and 'المساء' in u and 'محفظتي' in u,u
        h=urllib.request.unquote(N.get_attribute('#ctb a','href'));assert N.is_visible('#ctb') and h.startswith('https://wa.me/22248886188?text=') and 'محفظتي' in h,h;N.screenshot(path=OUT+'/32wa.png',full_page=True);N.click('#ctb button');N.wait_for_function("document.querySelector('#ctb button').textContent==='نُسخت'",timeout=3000)
        c=br.new_context(viewport={'width':390,'height':780},user_agent='Mozilla/5.0 (Linux; Android 14; SM-A155F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36',service_workers='block');g=c.new_page();g.goto(U+'#contact');g.evaluate("window.__u=null;document.addEventListener('click',e=>{const a=e.target;if(a.tagName==='A'&&/wa\\.me|whatsapp:/.test(a.href)&&!a.closest('#ctb')){e.preventDefault();window.__u=a.href+'|'+a.target}},true)");g.fill('#ctm','تطبيق خدمات https://a.app/ar');g.click('#ct .btn');u=urllib.request.unquote(g.evaluate('window.__u'));assert u.startswith('whatsapp://send?phone=22248886188&text=') and u.endswith('https://a.app/ar|_self'),u;c.close()
        assert N.evaluate('document.documentElement.scrollWidth')==390
        N.click('#lang');N.wait_for_timeout(300);assert 'private lesson' in N.inner_text('#cti');N.screenshot(path=OUT+'/23en.png',full_page=True);N.click('#lang')
        assert rq('PATCH',D+'/site/promo',{'fields':{'json':val('{}')}},{})[0]==403
        N.goto(U+'#promo');N.wait_for_selector('#l-promo a',timeout=9000);h=urllib.request.unquote(N.get_attribute('#l-promo a','href'));k=re.search(r'\?ad=(\w+)$',h);assert k,h
        N.goto('about:blank');N.goto(U+'?ad='+k[1]);N.wait_for_selector('#promo.on .pr.me',timeout=9000);N.wait_for_timeout(400);assert N.evaluate("location.hash==='#promo'&&!location.search&&(r=>r.top<innerHeight&&r.bottom>0)(document.querySelector('.pr.me').getBoundingClientRect())");N.screenshot(path=OUT+'/33deep.png')
        N.goto(U+'?ad=zzz');N.wait_for_function("document.querySelector('#home').textContent.includes('انتهت مدة هذا الإعلان')",timeout=9000)
        O.locator('#t-pro [data-pr="7"]').click();O.wait_for_function("document.querySelector('#t-pro').textContent.includes('14 يوماً')",timeout=9000);O.click('[data-pd]');O.click('[data-pd]');O.wait_for_function("!document.querySelector('#t-pro .req')",timeout=9000);O.wait_for_timeout(800);assert not any('/pic-ad-' in d['name'] for d in ls('site'))
        N.reload();N.wait_for_function("!document.querySelector('#nav a[href=\"#promo\"]')&&document.querySelector('#hp').hidden&&document.querySelector('#hpt').hidden",timeout=9000);return True
    step('business ad and contact form',promo)
    def app():
        N.goto(U);N.wait_for_selector('[data-app]:visible');N.evaluate('scrollTo(0,0)');N.wait_for_timeout(500);N.screenshot(path=OUT+'/24app.png');N.locator('[data-app]').first.click();N.wait_for_selector('#app-box[open]');N.screenshot(path=OUT+'/25help.png');N.click('#app-box button');N.wait_for_selector('#app-box',state='detached',timeout=3000);assert N.evaluate('document.documentElement.scrollWidth')==390,'wide'
        c=br.new_context(viewport={'width':390,'height':780});g=c.new_page();g.goto(U);g.evaluate('navigator.serviceWorker.ready.then(()=>1)');g.wait_for_timeout(800)
        er=c.new_cdp_session(g).send('Page.getInstallabilityErrors');mf=c.new_cdp_session(g).send('Page.getAppManifest');assert not mf['errors'],mf['errors']
        c.set_offline(True);g.goto(U+'lessons.html');assert 'لا يوجد إنترنت' in g.inner_text('h1'),g.title();c.set_offline(False);g.goto(U+'lessons.html');assert 'لا يوجد' not in g.title();c.close();return 'install errors: '+str(er)
    step('phone app',app)
    def logos():
        O.goto(U+'members.html');O.wait_for_selector('#v-boss:visible',timeout=20000);O.click('[data-tab=con]');O.click('[data-k=exchanges]>summary');O.click('[data-k=exchanges] .it>summary') if O.locator('[data-k=exchanges] .it').count() else O.click('[data-k=exchanges] [data-new]');it=O.locator('[data-k=exchanges] .it').first
        it.locator('[data-f=name]').fill('Test X');it.locator('[data-f=url]').fill('https://www.example.com/a');it.locator('[data-logo]').set_input_files('/tmp/big.jpg');O.wait_for_selector('[data-k=exchanges] [data-lx]',timeout=9000);O.screenshot(path=OUT+'/26logo.png',full_page=True);O.click('#save');O.wait_for_function("document.querySelector('#msg').textContent.includes('تم الحفظ')",timeout=9000)
        N.goto('about:blank');N.goto(U+'#exchanges');N.wait_for_selector('#l-ex .mark img.ok[src^=data]',timeout=9000)
        O.locator('[data-k=exchanges] .it>summary').first.click();O.click('[data-k=exchanges] [data-lx]');O.click('#save');O.wait_for_timeout(1500);N.reload();N.wait_for_function("(document.querySelector('#l-ex .mark img')?.src||'').includes('domain=example.com')||!document.querySelector('#l-ex .mark img')",timeout=9000);return True
    step('logos',logos)
    def bak():
        O.goto(U+'members.html');O.wait_for_selector('#bknote [data-go]',timeout=20000);O.click('#bknote [data-go]')
        with O.expect_download() as d:O.click('[data-bk]')
        assert re.match(r'crypto-hassaniya-\d{4}-\d\d-\d\d-\d{4}\.json$',d.value.suggested_filename),d.value.suggested_filename
        d.value.save_as('/tmp/bk.json');J=json.load(open('/tmp/bk.json'));O.wait_for_function("!document.querySelector('#bknote [data-go]')",timeout=9000)
        O.set_input_files('[data-bf]','/tmp/bk.json');O.wait_for_function("document.querySelector('[data-bp]').textContent.includes('لا ينقص شيء')",timeout=9000)
        n0=len(ls('students'));c0=json.dumps([d for d in ls('contacts') if d['name'].endswith('/z')][0]['fields'],sort_keys=True)
        for c in('students','members','contacts','attempts'):rq('DELETE',D+'/'+c+'/z')
        rq('DELETE',D+'/lookup/'+H('33445566'));rq('DELETE',D+'/site/lesson-k1');put('students/b',{'n':'بلال تغير','s':1,'c':8,'r':108,'at':ts(0)})
        O.set_input_files('[data-bf]',[]);O.set_input_files('[data-bf]','/tmp/bk.json');O.wait_for_selector('[data-rs]',timeout=9000);O.screenshot(path=OUT+'/29restore.png',full_page=True);x=O.inner_text('[data-bp]')
        assert 'زينب' in x and 'درس: ما هي' in x and 'بلال تغير' in x and 'فاطمة' not in x and O.locator('[data-r=u]').count()==1,x
        O.click('[data-rs]');O.click('[data-rs]');O.wait_for_function("document.querySelector('[data-bp]').textContent.includes('تم الاسترجاع')",timeout=15000);assert 'لم ترجع' not in O.inner_text('[data-bp]')
        S=[d['name'].split('/')[-1] for d in ls('students')];assert 'z' in S and len(S)==n0;assert json.dumps([d for d in ls('contacts') if d['name'].endswith('/z')][0]['fields'],sort_keys=True)==c0
        z=[d for d in ls('members') if d['name'].endswith('/z')][0]['fields'];assert 'timestampValue' in z['at'] and any(d['name'].endswith('/lesson-k1') for d in ls('site')) and any(d['name'].endswith(H('33445566')) for d in ls('lookup'))
        assert any('تغير' in json.dumps(d,ensure_ascii=False) for d in ls('students'));assert rq('GET',D+'/private/backup',None,{})[0]==403;return True
    step('backup and restore',bak)
    def vis():
        day=lambda i:time.strftime('%Y-%m-%d',time.gmtime(time.time()-i*86400));st=[404,''];O.route(re.compile('.*/stats\\.json.*'),lambda r:r.fulfill(status=st[0],body=st[1],content_type='application/json',headers={'access-control-allow-origin':'*'}))
        O.goto(U+'members.html');O.wait_for_selector('#v-boss:visible',timeout=20000);O.click('[data-tab=vis]');O.wait_for_function("document.querySelector('#t-vis').textContent.includes('مفتاح القراءة')",timeout=9000)
        st[:]=[200,json.dumps({'at':1,'ok':int(time.time())-600,'err':[],'days':{day(i):[20+i*7%50,60] for i in range(12,-1,-1)},'ref':[['',90,1],['www.tiktok.com',50,1],['l.facebook.com',20,1],['m.facebook.com',9,1],['crypto.kiffaa.com',500,1]],'country':[['MR',120,1],['SN',12,1]],'device':[['mobile',100,1],['desktop',30,1]],'path':[['/',10,300],['/exam.html',5,40]]})]
        O.click('[data-tab=vis]');O.wait_for_selector('.sdb',timeout=9000);x=O.inner_text('#t-vis');assert 'موريتانيا' in x and 'فيسبوك' in x and '29' in x and 'kiffaa' not in x,x;O.locator('.sdb button').last.click();assert '20 زيارة' in O.inner_text('#sdd');O.screenshot(path=OUT+'/30vis.png',full_page=True);O.set_viewport_size({'width':390,'height':780});assert O.evaluate('document.documentElement.scrollWidth')==390;O.screenshot(path=OUT+'/31visph.png',full_page=True);O.set_viewport_size({'width':1360,'height':800});return True
    step('visitors tab',vis)
    def soc():
        N.goto('about:blank');put('site/content',{'json':json.dumps({'v':2,'social':[{'ar':'تيليغرام','en':'Telegram','handle':'كريبتو حسانية','url':'https://t.me/x'},{'ar':'واتساب','en':'WhatsApp','handle':'Crypto_El Hassaniya','url':'https://chat.whatsapp.com/x'}]}),'at':ts(0)});N.goto(U+'#social');N.wait_for_function("document.querySelectorAll('#l-soc>*').length===2",timeout=9000);N.wait_for_timeout(1500);N.screenshot(path=OUT+'/27soc.png');return N.evaluate("document.documentElement.scrollWidth")==390
    step('social logos',soc)
    def ai():
        h={'access-control-allow-origin':'*','access-control-allow-headers':'*'};seen=[];rep=[{'a':'المحفظة تحفظ مفاتيحك، والمنصة تحفظ أموالك عندها.','src':[{'i':'k2','t':'المحفظة'}],'left':2},{'e':'mine'}]
        def r(q):
            if q.request.method=='OPTIONS':return q.fulfill(status=204,headers=h)
            seen.append((q.request.headers.get('authorization'),q.request.post_data_json));q.fulfill(status=200,body=json.dumps(rep[min(len(seen),2)-1]),content_type='application/json',headers=h)
        for g in(N,B):g.route('https://ask.kiffaa.com/**',r)
        N.goto(U+'practice.html');N.click('#ai-b');N.screenshot(path=OUT+'/38ai.png');N.locator('#ai .q button').first.click();N.wait_for_selector('#ai a[href="members.html"]',timeout=20000);assert not seen and N.input_value('#ai textarea')
        B.goto(U+'lessons.html');B.click('#ai-b');B.fill('#ai textarea','apple river table garden winter school yellow bridge candle forest simple ocean');B.click('#ai form button');B.wait_for_function("document.querySelector('#ai .l').textContent.includes('كلمات استرداد')");assert not seen
        B.fill('#ai textarea','ما الفرق بين المحفظة والمنصة؟');B.keyboard.press('Enter');B.wait_for_selector('#ai a[href="lessons.html#l-k2"]',timeout=20000);assert seen[0][0].startswith('Bearer ') and seen[0][1]['h']==[];B.screenshot(path=OUT+'/39ai.png')
        B.fill('#ai textarea','وما الأفضل؟');B.click('#ai form button');B.wait_for_selector('#ai a[href="chat.html"]');assert len(seen[1][1]['h'])==2;B.keyboard.press('Escape');assert not B.is_visible('#ai');N.goto(U);N.wait_for_timeout(900);N.screenshot(path=OUT+'/40home.png');return N.evaluate('document.documentElement.scrollWidth')==390
    step('assistant',ai)
    M=ctx(br,'b',sm,'en');M.goto(U+'chat.html');step('English',lambda:M.wait_for_selector('#room:visible',timeout=20000) is not None);M.wait_for_timeout(1500);M.screenshot(path=OUT+'/11en.png')
try:
    with P() as p:main(p)
except Exception as e:rec('crash',False,repr(e))
log.insert(0,f'E2E {"BAD "+str(bad) if bad else "ALL OK"}');open('/tmp/r/e2e.txt','w').write('\n'.join(log))
