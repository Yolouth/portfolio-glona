import test from 'node:test';
import assert from 'node:assert/strict';
import { validateInquiry, safeHttpUrl, safeDemoUrl, mailtoLink } from '../src/data/validation.ts';
import { portfolio, inquiryOptions } from '../src/data/portfolio.ts';
const good = {name:'Anna',contact:'anna@example.com',subject:inquiryOptions[0],message:'Dzień dobry!',website:''};
test('poprawny e-mail i polski telefon',()=>{assert.deepEqual(validateInquiry(good,inquiryOptions),{});assert.deepEqual(validateInquiry({...good,contact:'+48 123 456 789'},inquiryOptions),{});});
test('wymagane pola i błędne dane',()=>{assert.deepEqual(Object.keys(validateInquiry({...good,name:' ',contact:'abc',subject:'x'},inquiryOptions)),['name','contact','subject']);});
test('ograniczenia długości',()=>{assert.ok(validateInquiry({...good,message:'a'.repeat(2001)},inquiryOptions).message);assert.ok(validateInquiry({...good,contact:'12345'},inquiryOptions).contact);});
test('bezpieczne linki demonstracyjne',()=>{assert.equal(safeHttpUrl('javascript:alert(1)'),undefined);assert.equal(safeHttpUrl('https://example.com/'),'https://example.com/');assert.equal(safeHttpUrl(''),undefined);assert.equal(safeHttpUrl('https://x:y@example.com'),undefined);});
test('kodowanie polskich znaków i parametrów mailto',()=>{const url=mailtoLink('kontakt@example.com',{...good,message:'A&B? Żółć'});assert.match(url,/A%26B%3F%20/);assert.ok(decodeURIComponent(url).includes('Żółć'));});
test('trzy kompletne projekty, prawdziwe adresy HTTPS i brak kategorii',()=>{
  const expected = [['kinetik','demo-trener-personalny','trener123'],['lune','demo-zlotnik','lune123'],['verde','demo-fizjoterapia','fizjo123']];
  assert.deepEqual(portfolio.projects.map(p=>p.id),expected.map(p=>p[0]));
  for(const [id,host,password] of expected){const p=portfolio.projects.find(p=>p.id===id);const base=`https://${host}.olivierdrozdek.workers.dev`;
    assert.equal(p.liveUrl,base);assert.equal(p.adminUrl,base+'/admin');assert.equal(p.adminDemoPassword,password);
    assert.ok(safeDemoUrl(p.liveUrl));assert.ok(safeDemoUrl(p.adminUrl));assert.ok(p.adminAccessNote);
    assert.ok(p.title&&p.subtitle&&p.shortSummary&&p.whatItIs);assert.ok(p.howItWorks.customer.length>=3);assert.ok(p.howItWorks.owner.length>=3);assert.ok(p.whyThisApproach.length>=2);assert.ok(p.keyFeatures.length>=4);
    assert.ok(p.themeColors.every(c=>/^#[0-9a-f]{6}$/i.test(c)));assert.ok(!('categories' in p));assert.ok(!('badge' in p));
  }
});
test('adresy demo: HTTPS i ścieżki względne',()=>{for(const v of ['https://demo.example.com/admin','/demo/kinetik','./demo','../demo','demo/admin'])assert.equal(safeDemoUrl(v),v);});
test('adresy demo: odrzucanie niebezpiecznych lub pustych adresów',()=>{for(const v of ['', 'javascript:alert(1)','data:text/html,x','//example.com','/\\example.com','https://x:y@example.com','#kontakt','?x=1','https://','java\tscript:alert(1)'])assert.equal(safeDemoUrl(v),undefined);});
