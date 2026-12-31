window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();window.install19=e;window.dispatchEvent(new Event('installready19'))})
window.addEventListener('appinstalled',()=>{window.install19=null;window.dispatchEvent(new Event('installready19'))})
let start19
document.addEventListener('touchstart',e=>{
 const t=e.touches[0]
 start19=e.touches.length===1&&t.clientX>25&&t.clientX<innerWidth-25&&!e.target.closest('a,button,input,select,dialog,textarea,.monthPanel,.r16,.hz')&&e.target.closest('.mast20,.boardtop')?t:null
},{passive:true})
document.addEventListener('touchend',e=>{
 if(!start19)return
 const end=e.changedTouches[0],x=end.clientX-start19.clientX,y=end.clientY-start19.clientY;start19=null
 if(Math.abs(x)<60||Math.abs(x)<2*Math.abs(y)||(window.visualViewport?.scale||1)>1.01)return
 const delta=(x<0?1:-1)*(getComputedStyle(e.target).direction==='rtl'?-1:1)
 if(e.target.closest('.mast20')){
  const imgs=[...document.querySelectorAll('.slideshow button[aria-pressed]')].slice(0,3)
  if(!imgs.length)return;imgs[(imgs.findIndex(x=>x.getAttribute('aria-pressed')==='true')+delta+3)%3]?.click()
 }else if(e.target.closest('.boardtop')){
  const buttons=document.querySelectorAll('.boardtop .date button')
  buttons[delta>0?buttons.length-1:0]?.click()
 }
},{passive:true})

;(() => {
  var n3 = Object.create;
  var Tp = Object.defineProperty;
  var r3 = Object.getOwnPropertyDescriptor;
  var s3 = Object.getOwnPropertyNames;
  var l3 = Object.getPrototypeOf,
    c3 = Object.prototype.hasOwnProperty;
  var p = (a, e, t) => () => {
    if (t) throw t[0];
    try {
      return (a && (e = a((a = 0))), e);
    } catch (o) {
      throw ((t = [o]), o);
    }
  };
  var Eo = (a, e) => () => {
      try {
        return (e || a((e = { exports: {} }).exports, e), e.exports);
      } catch (t) {
        throw ((e = 0), t);
      }
    },
    mV = (a, e) => {
      for (var t in e) Tp(a, t, { get: e[t], enumerable: !0 });
    },
    m3 = (a, e, t, o) => {
      if ((e && typeof e == "object") || typeof e == "function")
        for (let A of s3(e))
          !c3.call(a, A) &&
            A !== t &&
            Tp(a, A, {
              get: () => e[A],
              enumerable: !(o = r3(e, A)) || o.enumerable,
            });
      return a;
    };
  var B = (a, e, t) => (
    (t = a != null ? n3(l3(a)) : {}),
    m3(
      e || !a || !a.__esModule
        ? Tp(t, "default", { value: a, enumerable: !0 })
        : t,
      a,
    )
  );
  var pV,
    uV = p(() => {
      pV = [
        {
          text: `\u062A\u0633\u0645\u064A\u0629 \u0627\u0644\u0633\u0648\u0631\u0629

\u2022 \u0633\u0645\u064A\u062A \u0627\u0644\u0641\u0627\u062A\u062D\u0629\u061B \u0644\u0623\u0646\u0647\u0627 \u0648\u0642\u0639\u062A \u0623\u0648\u0644 \u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u0643\u0631\u064A\u0645\u060C \u0641\u064A\u0641\u062A\u062A\u062D \u0628\u0647\u0627 \u0627\u0644\u0645\u0635\u062D\u0641 \u0643\u062A\u0627\u0628\u0629\u064B \u0648\u0642\u0631\u0627\u0621\u0629\u064B \u0641\u064A \u0627\u0644\u0635\u0644\u0648\u0627\u062A \u0648\u063A\u064A\u0631\u0647\u0627.

\u0645\u0646 \u0645\u0642\u0627\u0635\u062F \u0627\u0644\u0633\u0648\u0631\u0629

\u2022 \u0627\u0644\u062B\u0646\u0627\u0621\u064F \u0639\u0644\u0649 \u0627\u0644\u0644\u0647 \u0628\u062C\u0645\u064A\u0639 \u0627\u0644\u0645\u064E\u062D\u0627\u0645\u0650\u062F\u060C \u0648\u062A\u0648\u062D\u064A\u062F\u064F\u0647 \u062A\u0639\u0627\u0644\u0649 \u0628\u0627\u0644\u0631\u0628\u0648\u0628\u064A\u0629\u060C \u0648\u0625\u0641\u0631\u0627\u062F\u064F\u0647 \u0628\u0627\u0644\u0625\u0644\u0647\u064A\u0629 \u0648\u0627\u0644\u0639\u0628\u0627\u062F\u0629\u0650 \u0628\u0623\u0646\u0648\u0627\u0639\u0647\u0627\u060C \u0648\u0627\u0644\u0625\u064A\u0645\u0627\u0646\u064F \u0628\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0644\u0647\u0650 - \u0633\u0628\u062D\u0627\u0646\u0647 \u0648\u062A\u0639\u0627\u0644\u0649 - \u0648\u0635\u0641\u0627\u062A\u0650\u0647\u060C \u0648\u0625\u062B\u0628\u0627\u062A\u064F \u0627\u0644\u0628\u0639\u062B \u0648\u0627\u0644\u062C\u0632\u0627\u0621.

\u2022 \u0627\u0644\u062A\u0651\u064E\u0648\u062C\u0651\u064F\u0647\u064F \u0625\u0644\u0649 \u0627\u0644\u0644\u0647 \u062A\u0639\u0627\u0644\u0649 \u0628\u0637\u0644\u0628\u0650 \u0627\u0644\u0647\u062F\u0627\u064A\u0629\u0650 \u0625\u0644\u0649 \u0627\u0644\u062F\u064A\u0646 \u0627\u0644\u062D\u0642 \u0648\u0627\u0644\u0635\u0631\u0627\u0637 \u0627\u0644\u0645\u0633\u062A\u0642\u064A\u0645\u060C \u0648\u0627\u0644\u062A\u0648\u0641\u064A\u0642\u0650 \u0648\u0627\u0644\u062A\u062B\u0628\u064A\u062A\u0650 \u0639\u0644\u0649 \u0627\u0644\u0625\u064A\u0645\u0627\u0646\u0650 \u0648\u0646\u064E\u0647\u0652\u062C\u0650 \u0633\u0628\u064A\u0644 \u0627\u0644\u0635\u0627\u0644\u062D\u064A\u0646\u060C \u0648\u062A\u062C\u0646\u0651\u064F\u0628\u0650 \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u063A\u0636\u0648\u0628 \u0639\u0644\u064A\u0647\u0645 \u0648\u0627\u0644\u0636\u0627\u0644\u064A\u0646.

[\u0627\u0644\u062A\u0641\u0633\u064A\u0631]

\u0623\u0628\u062A\u062F\u0626 \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0642\u0631\u0622\u0646 \u0628\u0627\u0633\u0645 \u0627\u0644\u0644\u0647 \u0645\u0633\u062A\u0639\u064A\u0646\u064B\u0627 \u0628\u0647\u060C \uFD3F\u200A\u0671\u0644\u0644\u0651\u064E\u0647\u0650\uFD3E \u0639\u0644\u0645 \u0639\u0644\u0649 \u0627\u0644\u0631\u0628 -\u062A\u0628\u0627\u0631\u0643 \u0648\u062A\u0639\u0627\u0644\u0649- \u0627\u0644\u0645\u0639\u0628\u0648\u062F \u0628\u062D\u0642 \u062F\u0648\u0646 \u0633\u0648\u0627\u0647\u060C \u0648\u0647\u0648 \u0623\u062E\u0635 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0644\u0647 \u062A\u0639\u0627\u0644\u0649\u060C \u0648\u0644\u0627 \u064A\u0633\u0645\u0649 \u0628\u0647 \u063A\u064A\u0631\u0647 \u0633\u0628\u062D\u0627\u0646\u0647. \uFD3F\u0671\u0644\u0631\u0651\u064E\u062D\u06E1\u0645\u064E\u0670\u0646\u0650\uFD3E \u0630\u064A \u0627\u0644\u0631\u062D\u0645\u0629 \u0627\u0644\u0639\u0627\u0645\u0629 \u0627\u0644\u0630\u064A \u0648\u0633\u0639\u062A \u0631\u062D\u0645\u062A\u0647 \u062C\u0645\u064A\u0639 \u0627\u0644\u062E\u0644\u0642\u060C \uFD3F\u0671\u0644\u0631\u0651\u064E\u062D\u0650\u064A\u0645\u0650\uFD3E \u0628\u0627\u0644\u0645\u0624\u0645\u0646\u064A\u0646\u060C \u0648\u0647\u0645\u0627 \u0627\u0633\u0645\u0627\u0646 \u0645\u0646 \u0623\u0633\u0645\u0627\u0626\u0647 \u062A\u0639\u0627\u0644\u0649\u060C \u064A\u062A\u0636\u0645\u0646\u0627\u0646 \u0625\u062B\u0628\u0627\u062A \u0635\u0641\u0629 \u0627\u0644\u0631\u062D\u0645\u0629 \u0644\u0644\u0647 \u062A\u0639\u0627\u0644\u0649\u060C \u0643\u0645\u0627 \u064A\u0644\u064A\u0642 \u0628\u062C\u0644\u0627\u0644\u0647.`,
          ayah: 1,
          surah: 1,
        },
        {
          text: "\u0627\u0644\u062B\u0646\u0627\u0621 \u0639\u0644\u0649 \u0627\u0644\u0644\u0647 \u0628\u0635\u0641\u0627\u062A\u0647 \u0627\u0644\u062A\u064A \u0643\u0644\u0651\u064F\u0647\u0627 \u0623\u0648\u0635\u0627\u0641 \u0643\u0645\u0627\u0644\u060C \u0648\u0628\u0646\u0639\u0645\u0647 \u0627\u0644\u0638\u0627\u0647\u0631\u0629 \u0648\u0627\u0644\u0628\u0627\u0637\u0646\u0629\u060C \u0627\u0644\u062F\u064A\u0646\u064A\u0629 \u0648\u0627\u0644\u062F\u0646\u064A\u0648\u064A\u0629. \u0648\u0641\u064A \u0636\u0645\u0646\u0647 \u0623\u064E\u0645\u0652\u0631\u064C \u0644\u0639\u0628\u0627\u062F\u0647 \u0623\u0646 \u064A\u062D\u0645\u062F\u0648\u0647\u060C \u0641\u0647\u0648 \u0627\u0644\u0645\u0633\u062A\u062D\u0642 \u0644\u0647 \u0648\u062D\u062F\u0647\u060C \u0648\u0647\u0648 \u0633\u0628\u062D\u0627\u0646\u0647 \u0627\u0644\u0645\u0646\u0634\u0626 \u0644\u0644\u062E\u0644\u0642\u060C \u0627\u0644\u0642\u0627\u0626\u0645 \u0628\u0623\u0645\u0648\u0631\u0647\u0645\u060C \u0627\u0644\u0645\u0631\u0628\u064A \u0644\u062C\u0645\u064A\u0639 \u062E\u0644\u0642\u0647 \u0628\u0646\u0639\u0645\u0647\u060C \u0648\u0644\u0623\u0648\u0644\u064A\u0627\u0626\u0647 \u0628\u0627\u0644\u0625\u064A\u0645\u0627\u0646 \u0648\u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0635\u0627\u0644\u062D.",
          ayah: 2,
          surah: 1,
        },
        {
          text: "\uFD3F\u0671\u0644\u0631\u0651\u064E\u062D\u06E1\u0645\u064E\u0670\u0646\u0650\uFD3E \u0630\u064A \u0627\u0644\u0631\u062D\u0645\u0629 \u0627\u0644\u0639\u0627\u0645\u0629 \u0627\u0644\u0630\u064A \u0648\u0633\u0639\u062A \u0631\u062D\u0645\u062A\u0647 \u062C\u0645\u064A\u0639 \u0627\u0644\u062E\u0644\u0642\u060C \uFD3F\u0671\u0644\u0631\u0651\u064E\u062D\u0650\u064A\u0645\u0650\uFD3E \u0628\u0627\u0644\u0645\u0624\u0645\u0646\u064A\u0646\u060C \u0648\u0647\u0645\u0627 \u0627\u0633\u0645\u0627\u0646 \u0645\u0646 \u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0644\u0647 \u062A\u0639\u0627\u0644\u0649.",
          ayah: 3,
          surah: 1,
        },
        {
          text: "\u0648\u0647\u0648 \u0633\u0628\u062D\u0627\u0646\u0647 \u0648\u062D\u062F\u0647 \u0645\u0627\u0644\u0643 \u064A\u0648\u0645 \u0627\u0644\u0642\u064A\u0627\u0645\u0629\u060C \u0648\u0647\u0648 \u064A\u0648\u0645 \u0627\u0644\u062C\u0632\u0627\u0621 \u0639\u0644\u0649 \u0627\u0644\u0623\u0639\u0645\u0627\u0644. \u0648\u0641\u064A \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0645\u0633\u0644\u0645 \u0644\u0647\u0630\u0647 \u0627\u0644\u0622\u064A\u0629 \u0641\u064A \u0643\u0644 \u0631\u0643\u0639\u0629 \u0645\u0646 \u0635\u0644\u0648\u0627\u062A\u0647 \u062A\u0630\u0643\u064A\u0631 \u0644\u0647 \u0628\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0622\u062E\u0631\u060C \u0648\u062D\u062B\u0651\u064C \u0644\u0647 \u0639\u0644\u0649 \u0627\u0644\u0627\u0633\u062A\u0639\u062F\u0627\u062F \u0628\u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0635\u0627\u0644\u062D\u060C \u0648\u0627\u0644\u0643\u0641 \u0639\u0646 \u0627\u0644\u0645\u0639\u0627\u0635\u064A \u0648\u0627\u0644\u0633\u064A\u0626\u0627\u062A.",
          ayah: 4,
          surah: 1,
        },
        {
          text: "\u0625\u0646\u0627 \u0646\u062E\u0635\u0643 \u0648\u062D\u062F\u0643 \u0628\u0627\u0644\u0639\u0628\u0627\u062F\u0629\u060C \u0648\u0646\u0633\u062A\u0639\u064A\u0646 \u0628\u0643 \u0648\u062D\u062F\u0643 \u0641\u064A \u062C\u0645\u064A\u0639 \u0623\u0645\u0648\u0631\u0646\u0627\u060C \u0641\u0627\u0644\u0623\u0645\u0631 \u0643\u0644\u0647 \u0628\u064A\u062F\u0643\u060C \u0644\u0627 \u064A\u0645\u0644\u0643 \u0645\u0646\u0647 \u0623\u062D\u062F \u0645\u062B\u0642\u0627\u0644 \u0630\u0631\u0629. \u0648\u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0622\u064A\u0629 \u062F\u0644\u064A\u0644 \u0639\u0644\u0649 \u0623\u0646 \u0627\u0644\u0639\u0628\u062F \u0644\u0627 \u064A\u062C\u0648\u0632 \u0644\u0647 \u0623\u0646 \u064A\u0635\u0631\u0641 \u0634\u064A\u0626\u064B\u0627 \u0645\u0646 \u0623\u0646\u0648\u0627\u0639 \u0627\u0644\u0639\u0628\u0627\u062F\u0629 \u0643\u0627\u0644\u062F\u0639\u0627\u0621\u060C \u0648\u0627\u0644\u0627\u0633\u062A\u063A\u0627\u062B\u0629\u060C \u0648\u0627\u0644\u0630\u0628\u062D\u060C \u0648\u0627\u0644\u0637\u0648\u0627\u0641 \u0625\u0644\u0627 \u0644\u0644\u0647 \u0648\u062D\u062F\u0647\u060C \u0648\u0641\u064A\u0647\u0627 \u0634\u0641\u0627\u0621 \u0627\u0644\u0642\u0644\u0648\u0628 \u0645\u0646 \u062F\u0627\u0621 \u0627\u0644\u062A\u0639\u0644\u0642 \u0628\u063A\u064A\u0631 \u0627\u0644\u0644\u0647\u060C \u0648\u0645\u0646 \u0623\u0645\u0631\u0627\u0636 \u0627\u0644\u0631\u064A\u0627\u0621\u060C \u0648\u0627\u0644\u0639\u062C\u0628\u060C \u0648\u0627\u0644\u0643\u0628\u0631\u064A\u0627\u0621.",
          ayah: 5,
          surah: 1,
        },
        {
          text: "\u062F\u064F\u0644\u0651\u064E\u0646\u0627 \u0648\u0623\u0631\u0634\u062F\u0646\u0627\u060C \u0648\u0648\u0641\u0642\u0646\u0627 \u0625\u0644\u0649 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u0633\u062A\u0642\u064A\u0645\u060C \u0648\u062B\u0628\u062A\u0646\u0627 \u0639\u0644\u064A\u0647 \u062D\u062A\u0649 \u0646\u0644\u0642\u0627\u0643\u060C \u0648\u0647\u0648 \u0627\u0644\u0625\u0633\u0644\u0627\u0645 \u0627\u0644\u0630\u064A \u0647\u0648 \u0627\u0644\u0637\u0631\u064A\u0642 \u0627\u0644\u0648\u0627\u0636\u062D \u0627\u0644\u0645\u0648\u0635\u0644 \u0625\u0644\u0649 \u0631\u0636\u0648\u0627\u0646 \u0627\u0644\u0644\u0647 \u0648\u0625\u0644\u0649 \u062C\u0646\u062A\u0647\u060C \u0627\u0644\u0630\u064A \u062F\u0644\u0651\u064E \u0639\u0644\u064A\u0647 \u062E\u0627\u062A\u0645 \u0631\u0633\u0644\u0647 \u0648\u0623\u0646\u0628\u064A\u0627\u0626\u0647 \u0645\u062D\u0645\u062F \uFDFA\u060C \u0641\u0644\u0627 \u0633\u0628\u064A\u0644 \u0625\u0644\u0649 \u0633\u0639\u0627\u062F\u0629 \u0627\u0644\u0639\u0628\u062F \u0625\u0644\u0627 \u0628\u0627\u0644\u0627\u0633\u062A\u0642\u0627\u0645\u0629 \u0639\u0644\u064A\u0647.",
          ayah: 6,
          surah: 1,
        },
        {
          text: "\u0637\u0631\u064A\u0642 \u0627\u0644\u0630\u064A\u0646 \u0623\u0646\u0639\u0645\u062A \u0639\u0644\u064A\u0647\u0645\u060C \u0645\u0646 \u0627\u0644\u0646\u0628\u064A\u064A\u0646 \u0648\u0627\u0644\u0635\u062F\u0651\u0650\u064A\u0642\u064A\u0646 \u0648\u0627\u0644\u0634\u0647\u062F\u0627\u0621 \u0648\u0627\u0644\u0635\u0627\u0644\u062D\u064A\u0646\u060C \u0641\u0647\u0645 \u0623\u0647\u0644 \u0627\u0644\u0647\u062F\u0627\u064A\u0629 \u0648\u0627\u0644\u0627\u0633\u062A\u0642\u0627\u0645\u0629\u060C \u0648\u0644\u0627 \u062A\u062C\u0639\u0644\u0646\u0627 \u0645\u0645\u0646 \u0633\u0644\u0643 \u0637\u0631\u064A\u0642 \u0627\u0644\u0645\u063A\u0636\u0648\u0628 \u0639\u0644\u064A\u0647\u0645\u060C \u0627\u0644\u0630\u064A\u0646 \u0639\u0631\u0641\u0648\u0627 \u0627\u0644\u062D\u0642 \u0648\u0644\u0645 \u064A\u0639\u0645\u0644\u0648\u0627 \u0628\u0647\u060C \u0648\u0647\u0645 \u0627\u0644\u064A\u0647\u0648\u062F\u060C \u0648\u0645\u0646 \u0643\u0627\u0646 \u0639\u0644\u0649 \u0634\u0627\u0643\u0644\u062A\u0647\u0645\u060C \u0648\u0644\u0627 \u062A\u062C\u0639\u0644\u0646\u0627 \u0645\u0646 \u0627\u0644\u0636\u0627\u0644\u064A\u0646\u060C \u0648\u0647\u0645 \u0627\u0644\u0630\u064A\u0646 \u0644\u0645 \u064A\u0647\u062A\u062F\u0648\u0627 \u0639\u0646 \u062C\u0647\u0644 \u0645\u0646\u0647\u0645\u060C \u0641\u0636\u0644\u0648\u0627 \u0627\u0644\u0637\u0631\u064A\u0642\u060C \u0648\u0647\u0645 \u0627\u0644\u0646\u0635\u0627\u0631\u0649\u060C \u0648\u0645\u0646 \u0627\u062A\u0628\u0639 \u0633\u0646\u062A\u0647\u0645. \u0648\u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u062F\u0639\u0627\u0621 \u0634\u0641\u0627\u0621 \u0644\u0642\u0644\u0628 \u0627\u0644\u0645\u0633\u0644\u0645 \u0645\u0646 \u0645\u0631\u0636 \u0627\u0644\u062C\u062D\u0648\u062F \u0648\u0627\u0644\u062C\u0647\u0644 \u0648\u0627\u0644\u0636\u0644\u0627\u0644\u060C \u0648\u062F\u0644\u0627\u0644\u0629 \u0639\u0644\u0649 \u0623\u0646 \u0623\u0639\u0638\u0645 \u0646\u0639\u0645\u0629 \u0639\u0644\u0649 \u0627\u0644\u0625\u0637\u0644\u0627\u0642 \u0647\u064A \u0646\u0639\u0645\u0629 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u060C \u0641\u0645\u0646 \u0643\u0627\u0646 \u0623\u0639\u0631\u0641 \u0644\u0644\u062D\u0642 \u0648\u0623\u062A\u0628\u0639 \u0644\u0647\u060C \u0643\u0627\u0646 \u0623\u0648\u0644\u0649 \u0628\u0627\u0644\u0635\u0631\u0627\u0637 \u0627\u0644\u0645\u0633\u062A\u0642\u064A\u0645\u060C \u0648\u0644\u0627 \u0631\u064A\u0628 \u0623\u0646 \u0623\u0635\u062D\u0627\u0628 \u0631\u0633\u0648\u0644 \u0627\u0644\u0644\u0647 \uFDFA \u0647\u0645 \u0623\u0648\u0644\u0649 \u0627\u0644\u0646\u0627\u0633 \u0628\u0630\u0644\u0643 \u0628\u0639\u062F \u0627\u0644\u0623\u0646\u0628\u064A\u0627\u0621 \u0639\u0644\u064A\u0647\u0645 \u0627\u0644\u0633\u0644\u0627\u0645\u060C \u0641\u062F\u0644\u062A \u0627\u0644\u0622\u064A\u0629 \u0639\u0644\u0649 \u0641\u0636\u0644\u0647\u0645\u060C \u0648\u0639\u0638\u064A\u0645 \u0645\u0646\u0632\u0644\u062A\u0647\u0645\u060C \u0631\u0636\u064A \u0627\u0644\u0644\u0647 \u0639\u0646\u0647\u0645. \u0648\u064A\u0633\u062A\u062D\u0628 \u0644\u0644\u0642\u0627\u0631\u0626 \u0623\u0646 \u064A\u0642\u0648\u0644 \u0641\u064A \u0627\u0644\u0635\u0644\u0627\u0629 \u0628\u0639\u062F \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0641\u0627\u062A\u062D\u0629: (\u0622\u0645\u064A\u0646)\u060C \u0648\u0645\u0639\u0646\u0627\u0647\u0627: \u0627\u0644\u0644\u0647\u0645 \u0627\u0633\u062A\u062C\u0628\u060C \u0648\u0644\u064A\u0633\u062A \u0622\u064A\u0629 \u0645\u0646 \u0633\u0648\u0631\u0629 \u0627\u0644\u0641\u0627\u062A\u062D\u0629 \u0628\u0627\u062A\u0641\u0627\u0642 \u0627\u0644\u0639\u0644\u0645\u0627\u0621\u061B \u0648\u0644\u0647\u0630\u0627 \u0623\u062C\u0645\u0639\u0648\u0627 \u0639\u0644\u0649 \u0639\u062F\u0645 \u0643\u062A\u0627\u0628\u062A\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u0635\u0627\u062D\u0641.",
          ayah: 7,
          surah: 1,
        },
      ];
    });
  var QV = Eo((L) => {
    "use strict";
    var Rp = Symbol.for("react.transitional.element"),
      p3 = Symbol.for("react.portal"),
      f3 = Symbol.for("react.fragment"),
      h3 = Symbol.for("react.strict_mode"),
      g3 = Symbol.for("react.profiler"),
      I3 = Symbol.for("react.consumer"),
      d3 = Symbol.for("react.context"),
      V3 = Symbol.for("react.forward_ref"),
      E3 = Symbol.for("react.suspense"),
      S3 = Symbol.for("react.memo"),
      dV = Symbol.for("react.lazy"),
      q3 = Symbol.for("react.activity"),
      C3 = Symbol.for("react.view_transition"),
      fV = Symbol.iterator;
    function M3(a) {
      return a === null || typeof a != "object"
        ? null
        : ((a = (fV && a[fV]) || a["@@iterator"]),
          typeof a == "function" ? a : null);
    }
    var VV = {
        isMounted: function () {
          return !1;
        },
        enqueueForceUpdate: function () {},
        enqueueReplaceState: function () {},
        enqueueSetState: function () {},
      },
      EV = Object.assign,
      SV = {};
    function Fn(a, e, t) {
      ((this.props = a),
        (this.context = e),
        (this.refs = SV),
        (this.updater = t || VV));
    }
    Fn.prototype.isReactComponent = {};
    Fn.prototype.setState = function (a, e) {
      if (typeof a != "object" && typeof a != "function" && a != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, a, e, "setState");
    };
    Fn.prototype.forceUpdate = function (a) {
      this.updater.enqueueForceUpdate(this, a, "forceUpdate");
    };
    function qV() {}
    qV.prototype = Fn.prototype;
    function Fp(a, e, t) {
      ((this.props = a),
        (this.context = e),
        (this.refs = SV),
        (this.updater = t || VV));
    }
    var wp = (Fp.prototype = new qV());
    wp.constructor = Fp;
    EV(wp, Fn.prototype);
    wp.isPureReactComponent = !0;
    var hV = Array.isArray;
    function kp() {}
    var Da = { H: null, A: null, T: null, S: null },
      CV = Object.prototype.hasOwnProperty;
    function Np(a, e, t) {
      var o = t.ref;
      return {
        $$typeof: Rp,
        type: a,
        key: e,
        ref: o !== void 0 ? o : null,
        props: t,
      };
    }
    function y3(a, e) {
      return Np(a.type, e, a.props);
    }
    function Kp(a) {
      return typeof a == "object" && a !== null && a.$$typeof === Rp;
    }
    function Q3(a) {
      var e = { "=": "=0", ":": "=2" };
      return (
        "$" +
        a.replace(/[=:]/g, function (t) {
          return e[t];
        })
      );
    }
    var gV = /\/+/g;
    function Dp(a, e) {
      return typeof a == "object" && a !== null && a.key != null
        ? Q3("" + a.key)
        : e.toString(36);
    }
    function U3(a) {
      switch (a.status) {
        case "fulfilled":
          return a.value;
        case "rejected":
          throw a.reason;
        default:
          switch (
            (typeof a.status == "string"
              ? a.then(kp, kp)
              : ((a.status = "pending"),
                a.then(
                  function (e) {
                    a.status === "pending" &&
                      ((a.status = "fulfilled"), (a.value = e));
                  },
                  function (e) {
                    a.status === "pending" &&
                      ((a.status = "rejected"), (a.reason = e));
                  },
                )),
            a.status)
          ) {
            case "fulfilled":
              return a.value;
            case "rejected":
              throw a.reason;
          }
      }
      throw a;
    }
    function Rn(a, e, t, o, A) {
      var i = typeof a;
      (i === "undefined" || i === "boolean") && (a = null);
      var n = !1;
      if (a === null) n = !0;
      else
        switch (i) {
          case "bigint":
          case "string":
          case "number":
            n = !0;
            break;
          case "object":
            switch (a.$$typeof) {
              case Rp:
              case p3:
                n = !0;
                break;
              case dV:
                return ((n = a._init), Rn(n(a._payload), e, t, o, A));
            }
        }
      if (n)
        return (
          (A = A(a)),
          (n = o === "" ? "." + Dp(a, 0) : o),
          hV(A)
            ? ((t = ""),
              n != null && (t = n.replace(gV, "$&/") + "/"),
              Rn(A, e, t, "", function (l) {
                return l;
              }))
            : A != null &&
              (Kp(A) &&
                (A = y3(
                  A,
                  t +
                    (A.key == null || (a && a.key === A.key)
                      ? ""
                      : ("" + A.key).replace(gV, "$&/") + "/") +
                    n,
                )),
              e.push(A)),
          1
        );
      n = 0;
      var r = o === "" ? "." : o + ":";
      if (hV(a))
        for (var s = 0; s < a.length; s++)
          ((o = a[s]), (i = r + Dp(o, s)), (n += Rn(o, e, t, i, A)));
      else if (((s = M3(a)), typeof s == "function"))
        for (a = s.call(a), s = 0; !(o = a.next()).done;)
          ((o = o.value), (i = r + Dp(o, s++)), (n += Rn(o, e, t, i, A)));
      else if (i === "object") {
        if (typeof a.then == "function") return Rn(U3(a), e, t, o, A);
        throw (
          (e = String(a)),
          Error(
            "Objects are not valid as a React child (found: " +
              (e === "[object Object]"
                ? "object with keys {" + Object.keys(a).join(", ") + "}"
                : e) +
              "). If you meant to render a collection of children, use an array instead.",
          )
        );
      }
      return n;
    }
    function Bc(a, e, t) {
      if (a == null) return a;
      var o = [],
        A = 0;
      return (
        Rn(a, o, "", "", function (i) {
          return e.call(t, i, A++);
        }),
        o
      );
    }
    function B3(a) {
      if (a._status === -1) {
        var e = a._result,
          t = e();
        (t.then(
          function (o) {
            (a._status === 0 || a._status === -1) &&
              ((a._status = 1),
              (a._result = o),
              t.status === void 0 && ((t.status = "fulfilled"), (t.value = o)));
          },
          function (o) {
            (a._status === 0 || a._status === -1) &&
              ((a._status = 2),
              (a._result = o),
              t.status === void 0 && ((t.status = "rejected"), (t.reason = o)));
          },
        ),
          a._status === -1 && ((a._status = 0), (a._result = t)));
      }
      if (a._status === 1) return a._result.default;
      throw a._result;
    }
    var IV =
      typeof reportError == "function"
        ? reportError
        : function (a) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof a == "object" &&
                  a !== null &&
                  typeof a.message == "string"
                    ? String(a.message)
                    : String(a),
                error: a,
              });
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", a);
              return;
            }
            console.error(a);
          };
    function MV(a) {
      var e = Da.T,
        t = {};
      ((t.types = e !== null ? e.types : null), (Da.T = t));
      try {
        var o = a(),
          A = Da.S;
        (A !== null && A(t, o),
          typeof o == "object" &&
            o !== null &&
            typeof o.then == "function" &&
            o.then(kp, IV));
      } catch (i) {
        IV(i);
      } finally {
        (e !== null && t.types !== null && (e.types = t.types), (Da.T = e));
      }
    }
    function yV(a) {
      var e = Da.T;
      if (e !== null) {
        var t = e.types;
        t === null ? (e.types = [a]) : t.indexOf(a) === -1 && t.push(a);
      } else MV(yV.bind(null, a));
    }
    var T3 = {
      map: Bc,
      forEach: function (a, e, t) {
        Bc(
          a,
          function () {
            e.apply(this, arguments);
          },
          t,
        );
      },
      count: function (a) {
        var e = 0;
        return (
          Bc(a, function () {
            e++;
          }),
          e
        );
      },
      toArray: function (a) {
        return (
          Bc(a, function (e) {
            return e;
          }) || []
        );
      },
      only: function (a) {
        if (!Kp(a))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return a;
      },
    };
    L.Activity = q3;
    L.Children = T3;
    L.Component = Fn;
    L.Fragment = f3;
    L.Profiler = g3;
    L.PureComponent = Fp;
    L.StrictMode = h3;
    L.Suspense = E3;
    L.ViewTransition = C3;
    L.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Da;
    L.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (a) {
        return Da.H.useMemoCache(a);
      },
    };
    L.addTransitionType = yV;
    L.cache = function (a) {
      return function () {
        return a.apply(null, arguments);
      };
    };
    L.cacheSignal = function () {
      return null;
    };
    L.cloneElement = function (a, e, t) {
      if (a == null)
        throw Error(
          "The argument must be a React element, but you passed " + a + ".",
        );
      var o = EV({}, a.props),
        A = a.key;
      if (e != null)
        for (i in (e.key !== void 0 && (A = "" + e.key), e))
          !CV.call(e, i) ||
            i === "key" ||
            i === "__self" ||
            i === "__source" ||
            (i === "ref" && e.ref === void 0) ||
            (o[i] = e[i]);
      var i = arguments.length - 2;
      if (i === 1) o.children = t;
      else if (1 < i) {
        for (var n = Array(i), r = 0; r < i; r++) n[r] = arguments[r + 2];
        o.children = n;
      }
      return Np(a.type, A, o);
    };
    L.createContext = function (a) {
      return (
        (a = {
          $$typeof: d3,
          _currentValue: a,
          _currentValue2: a,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (a.Provider = a),
        (a.Consumer = { $$typeof: I3, _context: a }),
        a
      );
    };
    L.createElement = function (a, e, t) {
      var o,
        A = {},
        i = null;
      if (e != null)
        for (o in (e.key !== void 0 && (i = "" + e.key), e))
          CV.call(e, o) &&
            o !== "key" &&
            o !== "__self" &&
            o !== "__source" &&
            (A[o] = e[o]);
      var n = arguments.length - 2;
      if (n === 1) A.children = t;
      else if (1 < n) {
        for (var r = Array(n), s = 0; s < n; s++) r[s] = arguments[s + 2];
        A.children = r;
      }
      if (a && a.defaultProps)
        for (o in ((n = a.defaultProps), n)) A[o] === void 0 && (A[o] = n[o]);
      return Np(a, i, A);
    };
    L.createRef = function () {
      return { current: null };
    };
    L.forwardRef = function (a) {
      return { $$typeof: V3, render: a };
    };
    L.isValidElement = Kp;
    L.lazy = function (a) {
      return { $$typeof: dV, _payload: { _status: -1, _result: a }, _init: B3 };
    };
    L.memo = function (a, e) {
      return { $$typeof: S3, type: a, compare: e === void 0 ? null : e };
    };
    L.startTransition = MV;
    L.unstable_useCacheRefresh = function () {
      return Da.H.useCacheRefresh();
    };
    L.use = function (a) {
      return Da.H.use(a);
    };
    L.useActionState = function (a, e, t) {
      return Da.H.useActionState(a, e, t);
    };
    L.useCallback = function (a, e) {
      return Da.H.useCallback(a, e);
    };
    L.useContext = function (a) {
      return Da.H.useContext(a);
    };
    L.useDebugValue = function () {};
    L.useDeferredValue = function (a, e) {
      return Da.H.useDeferredValue(a, e);
    };
    L.useEffect = function (a, e) {
      return Da.H.useEffect(a, e);
    };
    L.useEffectEvent = function (a) {
      return Da.H.useEffectEvent(a);
    };
    L.useId = function () {
      return Da.H.useId();
    };
    L.useImperativeHandle = function (a, e, t) {
      return Da.H.useImperativeHandle(a, e, t);
    };
    L.useInsertionEffect = function (a, e) {
      return Da.H.useInsertionEffect(a, e);
    };
    L.useLayoutEffect = function (a, e) {
      return Da.H.useLayoutEffect(a, e);
    };
    L.useMemo = function (a, e) {
      return Da.H.useMemo(a, e);
    };
    L.useOptimistic = function (a, e) {
      return Da.H.useOptimistic(a, e);
    };
    L.useReducer = function (a, e, t) {
      return Da.H.useReducer(a, e, t);
    };
    L.useRef = function (a) {
      return Da.H.useRef(a);
    };
    L.useState = function (a) {
      return Da.H.useState(a);
    };
    L.useSyncExternalStore = function (a, e, t) {
      return Da.H.useSyncExternalStore(a, e, t);
    };
    L.useTransition = function () {
      return Da.H.useTransition();
    };
    L.version = "19.3.1";
  });
  var T = Eo((K7, UV) => {
    "use strict";
    UV.exports = QV();
  });
  var xV = Eo((Ya) => {
    "use strict";
    function bp(a, e) {
      var t = a.length;
      a.push(e);
      a: for (; 0 < t;) {
        var o = (t - 1) >>> 1,
          A = a[o];
        if (0 < Tc(A, e)) ((a[o] = e), (a[t] = A), (t = o));
        else break a;
      }
    }
    function wo(a) {
      return a.length === 0 ? null : a[0];
    }
    function kc(a) {
      if (a.length === 0) return null;
      var e = a[0],
        t = a.pop();
      if (t !== e) {
        a[0] = t;
        a: for (var o = 0, A = a.length, i = A >>> 1; o < i;) {
          var n = 2 * (o + 1) - 1,
            r = a[n],
            s = n + 1,
            l = a[s];
          if (0 > Tc(r, t))
            s < A && 0 > Tc(l, r)
              ? ((a[o] = l), (a[s] = t), (o = s))
              : ((a[o] = r), (a[n] = t), (o = n));
          else if (s < A && 0 > Tc(l, t)) ((a[o] = l), (a[s] = t), (o = s));
          else break a;
        }
      }
      return e;
    }
    function Tc(a, e) {
      var t = a.sortIndex - e.sortIndex;
      return t !== 0 ? t : a.id - e.id;
    }
    Ya.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function"
      ? ((BV = performance),
        (Ya.unstable_now = function () {
          return BV.now();
        }))
      : ((xp = Date),
        (TV = xp.now()),
        (Ya.unstable_now = function () {
          return xp.now() - TV;
        }));
    var BV,
      xp,
      TV,
      rA = [],
      xA = [],
      D3 = 1,
      oo = null,
      ft = 3,
      Op = !1,
      fs = !1,
      hs = !1,
      jp = !1,
      RV = typeof setTimeout == "function" ? setTimeout : null,
      FV = typeof clearTimeout == "function" ? clearTimeout : null,
      DV = typeof setImmediate < "u" ? setImmediate : null;
    function Dc(a) {
      for (var e = wo(xA); e !== null;) {
        if (e.callback === null) kc(xA);
        else if (e.startTime <= a)
          (kc(xA), (e.sortIndex = e.expirationTime), bp(rA, e));
        else break;
        e = wo(xA);
      }
    }
    function vp(a) {
      if (((hs = !1), Dc(a), !fs))
        if (wo(rA) !== null) ((fs = !0), Nn || ((Nn = !0), wn()));
        else {
          var e = wo(xA);
          e !== null && Zp(vp, e.startTime - a);
        }
    }
    var Nn = !1,
      gs = -1,
      wV = 5,
      NV = -1;
    function KV() {
      return jp ? !0 : !(Ya.unstable_now() - NV < wV);
    }
    function Yp() {
      if (((jp = !1), Nn)) {
        var a = Ya.unstable_now();
        NV = a;
        var e = !0;
        try {
          a: {
            ((fs = !1), hs && ((hs = !1), FV(gs), (gs = -1)), (Op = !0));
            var t = ft;
            try {
              e: {
                for (
                  Dc(a), oo = wo(rA);
                  oo !== null && !(oo.expirationTime > a && KV());
                ) {
                  var o = oo.callback;
                  if (typeof o == "function") {
                    ((oo.callback = null), (ft = oo.priorityLevel));
                    var A = o(oo.expirationTime <= a);
                    if (((a = Ya.unstable_now()), typeof A == "function")) {
                      ((oo.callback = A), Dc(a), (e = !0));
                      break e;
                    }
                    (oo === wo(rA) && kc(rA), Dc(a));
                  } else kc(rA);
                  oo = wo(rA);
                }
                if (oo !== null) e = !0;
                else {
                  var i = wo(xA);
                  (i !== null && Zp(vp, i.startTime - a), (e = !1));
                }
              }
              break a;
            } finally {
              ((oo = null), (ft = t), (Op = !1));
            }
            e = void 0;
          }
        } finally {
          e ? wn() : (Nn = !1);
        }
      }
    }
    var wn;
    typeof DV == "function"
      ? (wn = function () {
          DV(Yp);
        })
      : typeof MessageChannel < "u"
        ? ((Gp = new MessageChannel()),
          (kV = Gp.port2),
          (Gp.port1.onmessage = Yp),
          (wn = function () {
            kV.postMessage(null);
          }))
        : (wn = function () {
            RV(Yp, 0);
          });
    var Gp, kV;
    function Zp(a, e) {
      gs = RV(function () {
        a(Ya.unstable_now());
      }, e);
    }
    Ya.unstable_IdlePriority = 5;
    Ya.unstable_ImmediatePriority = 1;
    Ya.unstable_LowPriority = 4;
    Ya.unstable_NormalPriority = 3;
    Ya.unstable_Profiling = null;
    Ya.unstable_UserBlockingPriority = 2;
    Ya.unstable_cancelCallback = function (a) {
      a.callback = null;
    };
    Ya.unstable_forceFrameRate = function (a) {
      0 > a || 125 < a
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (wV = 0 < a ? Math.floor(1e3 / a) : 5);
    };
    Ya.unstable_getCurrentPriorityLevel = function () {
      return ft;
    };
    Ya.unstable_next = function (a) {
      switch (ft) {
        case 1:
        case 2:
        case 3:
          var e = 3;
          break;
        default:
          e = ft;
      }
      var t = ft;
      ft = e;
      try {
        return a();
      } finally {
        ft = t;
      }
    };
    Ya.unstable_requestPaint = function () {
      jp = !0;
    };
    Ya.unstable_runWithPriority = function (a, e) {
      switch (a) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          a = 3;
      }
      var t = ft;
      ft = a;
      try {
        return e();
      } finally {
        ft = t;
      }
    };
    Ya.unstable_scheduleCallback = function (a, e, t) {
      var o = Ya.unstable_now();
      switch (
        (typeof t == "object" && t !== null
          ? ((t = t.delay), (t = typeof t == "number" && 0 < t ? o + t : o))
          : (t = o),
        a)
      ) {
        case 1:
          var A = -1;
          break;
        case 2:
          A = 250;
          break;
        case 5:
          A = 1073741823;
          break;
        case 4:
          A = 1e4;
          break;
        default:
          A = 5e3;
      }
      return (
        (A = t + A),
        (a = {
          id: D3++,
          callback: e,
          priorityLevel: a,
          startTime: t,
          expirationTime: A,
          sortIndex: -1,
        }),
        t > o
          ? ((a.sortIndex = t),
            bp(xA, a),
            wo(rA) === null &&
              a === wo(xA) &&
              (hs ? (FV(gs), (gs = -1)) : (hs = !0), Zp(vp, t - o)))
          : ((a.sortIndex = A),
            bp(rA, a),
            fs || Op || ((fs = !0), Nn || ((Nn = !0), wn()))),
        a
      );
    };
    Ya.unstable_shouldYield = KV;
    Ya.unstable_wrapCallback = function (a) {
      var e = ft;
      return function () {
        var t = ft;
        ft = e;
        try {
          return a.apply(this, arguments);
        } finally {
          ft = t;
        }
      };
    };
  });
  var GV = Eo((Y7, YV) => {
    "use strict";
    YV.exports = xV();
  });
  var jV = Eo((ht) => {
    "use strict";
    var k3 = T();
    function OV(a) {
      var e = "https://react.dev/errors/" + a;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          e += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return (
        "Minified React error #" +
        a +
        "; visit " +
        e +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function YA() {}
    var Et = {
        d: {
          f: YA,
          r: function () {
            throw Error(OV(522));
          },
          D: YA,
          C: YA,
          L: YA,
          m: YA,
          X: YA,
          S: YA,
          M: YA,
        },
        p: 0,
        findDOMNode: null,
      },
      R3 = Symbol.for("react.portal"),
      F3 = Symbol.for("react.recoverable"),
      bV = Symbol.for("react.optimistic_key");
    function w3(a, e, t) {
      var o =
        3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: R3,
        key: o == null ? null : o === bV ? bV : "" + o,
        children: a,
        containerInfo: e,
        implementation: t,
      };
    }
    var Is = k3.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function Rc(a, e) {
      if (a === "font") return "";
      if (typeof e == "string") return e === "use-credentials" ? e : "";
    }
    ht.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Et;
    ht.browser = function (a) {
      return { $$typeof: F3, _reason: a };
    };
    ht.createPortal = function (a, e) {
      var t =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11))
        throw Error(OV(299));
      return w3(a, e, null, t);
    };
    ht.flushSync = function (a) {
      var e = Is.T,
        t = Et.p;
      try {
        if (((Is.T = null), (Et.p = 2), a)) return a();
      } finally {
        ((Is.T = e), (Et.p = t), Et.d.f());
      }
    };
    ht.preconnect = function (a, e) {
      typeof a == "string" &&
        (e
          ? ((e = e.crossOrigin),
            (e =
              typeof e == "string"
                ? e === "use-credentials"
                  ? e
                  : ""
                : void 0))
          : (e = null),
        Et.d.C(a, e));
    };
    ht.prefetchDNS = function (a) {
      typeof a == "string" && Et.d.D(a);
    };
    ht.preinit = function (a, e) {
      if (typeof a == "string" && e && typeof e.as == "string") {
        var t = e.as,
          o = Rc(t, e.crossOrigin),
          A = typeof e.integrity == "string" ? e.integrity : void 0,
          i = typeof e.fetchPriority == "string" ? e.fetchPriority : void 0;
        t === "style"
          ? Et.d.S(a, typeof e.precedence == "string" ? e.precedence : void 0, {
              crossOrigin: o,
              integrity: A,
              fetchPriority: i,
            })
          : t === "script" &&
            Et.d.X(a, {
              crossOrigin: o,
              integrity: A,
              fetchPriority: i,
              nonce: typeof e.nonce == "string" ? e.nonce : void 0,
            });
      }
    };
    ht.preinitModule = function (a, e) {
      if (typeof a == "string")
        if (typeof e == "object" && e !== null) {
          if (e.as == null || e.as === "script") {
            var t = Rc(e.as, e.crossOrigin);
            Et.d.M(a, {
              crossOrigin: t,
              integrity: typeof e.integrity == "string" ? e.integrity : void 0,
              nonce: typeof e.nonce == "string" ? e.nonce : void 0,
              fetchPriority:
                typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
            });
          }
        } else e == null && Et.d.M(a);
    };
    ht.preload = function (a, e) {
      if (
        typeof a == "string" &&
        typeof e == "object" &&
        e !== null &&
        typeof e.as == "string"
      ) {
        var t = e.as,
          o = Rc(t, e.crossOrigin);
        Et.d.L(a, t, {
          crossOrigin: o,
          integrity: typeof e.integrity == "string" ? e.integrity : void 0,
          nonce: typeof e.nonce == "string" ? e.nonce : void 0,
          type: typeof e.type == "string" ? e.type : void 0,
          fetchPriority:
            typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
          referrerPolicy:
            typeof e.referrerPolicy == "string" ? e.referrerPolicy : void 0,
          imageSrcSet:
            typeof e.imageSrcSet == "string" ? e.imageSrcSet : void 0,
          imageSizes: typeof e.imageSizes == "string" ? e.imageSizes : void 0,
          media: typeof e.media == "string" ? e.media : void 0,
        });
      }
    };
    ht.preloadModule = function (a, e) {
      if (typeof a == "string")
        if (e) {
          var t = Rc(e.as, e.crossOrigin);
          Et.d.m(a, {
            as: typeof e.as == "string" && e.as !== "script" ? e.as : void 0,
            crossOrigin: t,
            integrity: typeof e.integrity == "string" ? e.integrity : void 0,
            nonce: typeof e.nonce == "string" ? e.nonce : void 0,
            fetchPriority:
              typeof e.fetchPriority == "string" ? e.fetchPriority : void 0,
          });
        } else Et.d.m(a);
    };
    ht.requestFormReset = function (a) {
      Et.d.r(a);
    };
    ht.unstable_batchedUpdates = function (a, e) {
      return a(e);
    };
    ht.useFormState = function (a, e, t) {
      return Is.H.useFormState(a, e, t);
    };
    ht.useFormStatus = function () {
      return Is.H.useHostTransitionStatus();
    };
    ht.version = "19.3.1";
  });
  var LV = Eo((b7, ZV) => {
    "use strict";
    function vV() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(vV);
        } catch (a) {
          console.error(a);
        }
    }
    (vV(), (ZV.exports = jV()));
  });
  var k4 = Eo((pm) => {
    "use strict";
    var ze = GV(),
      DS = T(),
      N3 = LV();
    function U(a) {
      var e = "https://react.dev/errors/" + a;
      if (1 < arguments.length) {
        e += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var t = 2; t < arguments.length; t++)
          e += "&args[]=" + encodeURIComponent(arguments[t]);
      }
      return (
        "Minified React error #" +
        a +
        "; visit " +
        e +
        " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
      );
    }
    function kS(a) {
      return !(
        !a ||
        (a.nodeType !== 1 && a.nodeType !== 9 && a.nodeType !== 11)
      );
    }
    function Al(a) {
      for (var e = a, t = e; t && !t.alternate;)
        ((e = t), (e.flags & 4098) !== 0 && (a = e.return), (t = e.return));
      for (; e.return;) e = e.return;
      return e.tag === 3 ? a : null;
    }
    function RS(a) {
      if (a.tag === 13) {
        var e = a.memoizedState;
        if (
          (e === null &&
            ((a = a.alternate), a !== null && (e = a.memoizedState)),
          e !== null)
        )
          return e.dehydrated;
      }
      return null;
    }
    function FS(a) {
      if (a.tag === 31) {
        var e = a.memoizedState;
        if (
          (e === null &&
            ((a = a.alternate), a !== null && (e = a.memoizedState)),
          e !== null)
        )
          return e.dehydrated;
      }
      return null;
    }
    function HV(a) {
      if (Al(a) !== a) throw Error(U(188));
    }
    function K3(a) {
      var e = a.alternate;
      if (!e) {
        if (((e = Al(a)), e === null)) throw Error(U(188));
        return e !== a ? null : a;
      }
      for (var t = a, o = e; ;) {
        var A = t.return;
        if (A === null) break;
        var i = A.alternate;
        if (i === null) {
          if (((o = A.return), o !== null)) {
            t = o;
            continue;
          }
          break;
        }
        if (A.child === i.child) {
          for (i = A.child; i;) {
            if (i === t) return (HV(A), a);
            if (i === o) return (HV(A), e);
            i = i.sibling;
          }
          throw Error(U(188));
        }
        if (t.return !== o.return) ((t = A), (o = i));
        else {
          for (var n = !1, r = A.child; r;) {
            if (r === t) {
              ((n = !0), (t = A), (o = i));
              break;
            }
            if (r === o) {
              ((n = !0), (o = A), (t = i));
              break;
            }
            r = r.sibling;
          }
          if (!n) {
            for (r = i.child; r;) {
              if (r === t) {
                ((n = !0), (t = i), (o = A));
                break;
              }
              if (r === o) {
                ((n = !0), (o = i), (t = A));
                break;
              }
              r = r.sibling;
            }
            if (!n) throw Error(U(189));
          }
        }
        if (t.alternate !== o) throw Error(U(190));
      }
      if (t.tag !== 3) throw Error(U(188));
      return t.stateNode.current === t ? a : e;
    }
    function wS(a) {
      var e = a.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return a;
      for (a = a.child; a !== null;) {
        if (((e = wS(a)), e !== null)) return e;
        a = a.sibling;
      }
      return null;
    }
    function Nt(a, e, t, o, A, i) {
      for (; a !== null;) {
        if (
          ((a.tag === 5 || a.tag === 27 || a.tag === 6) && t(a, o, A, i)) ||
          ((a.tag !== 22 || a.memoizedState === null) &&
            (e || (a.tag !== 5 && a.tag !== 27)) &&
            Nt(a.child, e, t, o, A, i))
        )
          return !0;
        a = a.sibling;
      }
      return !1;
    }
    function zi(a) {
      for (a = a.return; a !== null;) {
        if (a.tag === 3 || a.tag === 5 || a.tag === 27) return a;
        a = a.return;
      }
      return null;
    }
    function WV(a) {
      var e = !1;
      for (
        a = a.return;
        a !== null &&
        (a.tag === 4 && (e = !0),
        !(a.tag === 3 || a.tag === 5 || a.tag === 27));
      )
        a = a.return;
      return e;
    }
    function NS(a) {
      var e = [null, null],
        t = zi(a);
      return (t === null || KS(e, a, t.child, { foundSelf: !1 }), e);
    }
    function KS(a, e, t, o) {
      for (; t !== null;) {
        if (t === e) o.foundSelf = !0;
        else if (t.tag === 5 || t.tag === 27 || t.tag === 6) {
          if (o.foundSelf) return ((a[1] = t), !0);
          a[0] = t;
        } else if (
          (t.tag !== 22 || t.memoizedState === null) &&
          KS(a, e, t.child, o)
        )
          return !0;
        t = t.sibling;
      }
      return !1;
    }
    function Je(a) {
      switch (a.tag) {
        case 5:
        case 27:
        case 6:
          return a.stateNode;
        case 3:
          return a.stateNode.containerInfo;
        default:
          throw Error(U(559));
      }
    }
    var jn = null,
      Cf = null;
    function x3(a, e, t) {
      return a === t ? !0 : a === e ? ((jn = a), !0) : !1;
    }
    function Y3(a, e, t) {
      return a === t
        ? ((Cf = a), !1)
        : a === e
          ? (Cf !== null && (jn = a), !0)
          : !1;
    }
    function JV(a) {
      if (a === null) return null;
      do a = a === null ? null : a.return;
      while (a && a.tag !== 5 && a.tag !== 27 && a.tag !== 3);
      return a || null;
    }
    function Mf(a, e, t) {
      for (var o = 0, A = a; A; A = t(A)) o++;
      A = 0;
      for (var i = e; i; i = t(i)) A++;
      for (; 0 < o - A;) ((a = t(a)), o--);
      for (; 0 < A - o;) ((e = t(e)), A--);
      for (; o--;) {
        if (a === e || (e !== null && a === e.alternate)) return a;
        ((a = t(a)), (e = t(e)));
      }
      return null;
    }
    var Qa = Object.assign,
      G3 = Symbol.for("react.element"),
      Fc = Symbol.for("react.transitional.element"),
      Ms = Symbol.for("react.portal"),
      vn = Symbol.for("react.fragment"),
      xS = Symbol.for("react.strict_mode"),
      yf = Symbol.for("react.profiler"),
      YS = Symbol.for("react.consumer"),
      bo = Symbol.for("react.context"),
      wh = Symbol.for("react.forward_ref"),
      Qf = Symbol.for("react.suspense"),
      Uf = Symbol.for("react.suspense_list"),
      Nh = Symbol.for("react.memo"),
      jA = Symbol.for("react.lazy"),
      Bf = Symbol.for("react.activity"),
      b3 = Symbol.for("react.legacy_hidden"),
      O3 = Symbol.for("react.memo_cache_sentinel"),
      Tf = Symbol.for("react.view_transition"),
      j3 = Symbol.for("react.recoverable"),
      zV = Symbol.iterator;
    function ds(a) {
      return a === null || typeof a != "object"
        ? null
        : ((a = (zV && a[zV]) || a["@@iterator"]),
          typeof a == "function" ? a : null);
    }
    var v3 = Symbol.for("react.client.reference");
    function Df(a) {
      if (a == null) return null;
      if (typeof a == "function")
        return a.$$typeof === v3 ? null : a.displayName || a.name || null;
      if (typeof a == "string") return a;
      switch (a) {
        case vn:
          return "Fragment";
        case yf:
          return "Profiler";
        case xS:
          return "StrictMode";
        case Qf:
          return "Suspense";
        case Uf:
          return "SuspenseList";
        case Bf:
          return "Activity";
        case Tf:
          return "ViewTransition";
      }
      if (typeof a == "object")
        switch (a.$$typeof) {
          case Ms:
            return "Portal";
          case bo:
            return a.displayName || "Context";
          case YS:
            return (a._context.displayName || "Context") + ".Consumer";
          case wh:
            var e = a.render;
            return (
              (a = a.displayName),
              a ||
                ((a = e.displayName || e.name || ""),
                (a = a !== "" ? "ForwardRef(" + a + ")" : "ForwardRef")),
              a
            );
          case Nh:
            return (
              (e = a.displayName || null),
              e !== null ? e : Df(a.type) || "Memo"
            );
          case jA:
            ((e = a._payload), (a = a._init));
            try {
              return Df(a(e));
            } catch {}
        }
      return null;
    }
    var ys = Array.isArray,
      v = DS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      pa = N3.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
      Ki = { pending: !1, data: null, method: null, action: null },
      kf = [],
      Zn = -1;
    function Wo(a) {
      return { current: a };
    }
    function nt(a) {
      0 > Zn || ((a.current = kf[Zn]), (kf[Zn] = null), Zn--);
    }
    function Fa(a, e) {
      (Zn++, (kf[Zn] = a.current), (a.current = e));
    }
    var Zo = Wo(null),
      js = Wo(null),
      XA = Wo(null),
      V0 = Wo(null);
    function E0(a, e) {
      switch ((Fa(XA, e), Fa(js, a), Fa(Zo, null), e.nodeType)) {
        case 9:
        case 11:
          a = (a = e.documentElement) && (a = a.namespaceURI) ? lS(a) : 0;
          break;
        default:
          if (((a = e.tagName), (e = e.namespaceURI)))
            ((e = lS(e)), (a = n4(e, a)));
          else
            switch (a) {
              case "svg":
                a = 1;
                break;
              case "math":
                a = 2;
                break;
              default:
                a = 0;
            }
      }
      (nt(Zo), Fa(Zo, a));
    }
    function cr() {
      (nt(Zo), nt(js), nt(XA));
    }
    function Rf(a) {
      var e = a.memoizedState;
      (e !== null && ((Er._currentValue = e.memoizedState), Fa(V0, a)),
        (e = Zo.current));
      var t = n4(e, a.type);
      e !== t && (Fa(js, a), Fa(Zo, t));
    }
    function S0(a) {
      (js.current === a && (nt(Zo), nt(js)),
        V0.current === a && (nt(V0), (Er._currentValue = Ki)));
    }
    var Lp, PV;
    function bA(a) {
      if (Lp === void 0)
        try {
          throw Error();
        } catch (t) {
          var e = t.stack.trim().match(/\n( *(at )?)/);
          ((Lp = (e && e[1]) || ""),
            (PV =
              -1 <
              t.stack.indexOf(`
    at`)
                ? " (<anonymous>)"
                : -1 < t.stack.indexOf("@")
                  ? "@unknown:0:0"
                  : ""));
        }
      return (
        `
` +
        Lp +
        a +
        PV
      );
    }
    var Hp = !1;
    function Wp(a, e) {
      if (!a || Hp) return "";
      Hp = !0;
      var t = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var o = {
          DetermineComponentFrameRoot: function () {
            try {
              if (e) {
                var f = function () {
                  throw Error();
                };
                if (
                  (Object.defineProperty(f.prototype, "props", {
                    set: function () {
                      throw Error();
                    },
                  }),
                  typeof Reflect == "object" && Reflect.construct)
                ) {
                  try {
                    Reflect.construct(f, []);
                  } catch (S) {
                    var c = S;
                  }
                  Reflect.construct(a, [], f);
                } else {
                  try {
                    f.call();
                  } catch (S) {
                    c = S;
                  }
                  f = !1;
                  try {
                    var h = Object.getOwnPropertyDescriptor(
                      a.prototype,
                      "props",
                    );
                    (Object.defineProperty(a.prototype, "props", {
                      configurable: !0,
                      set: function () {
                        throw Error();
                      },
                    }),
                      (f = !0),
                      new a());
                  } finally {
                    f &&
                      (h !== void 0
                        ? Object.defineProperty(a.prototype, "props", h)
                        : delete a.prototype.props);
                  }
                }
              } else {
                try {
                  throw Error();
                } catch (S) {
                  c = S;
                }
                (f = a()) &&
                  typeof f.catch == "function" &&
                  f.catch(function () {});
              }
            } catch (S) {
              if (S && c && typeof S.stack == "string")
                return [S.stack, c.stack];
            }
            return [null, null];
          },
        };
        o.DetermineComponentFrameRoot.displayName =
          "DetermineComponentFrameRoot";
        var A = Object.getOwnPropertyDescriptor(
          o.DetermineComponentFrameRoot,
          "name",
        );
        A &&
          A.configurable &&
          Object.defineProperty(o.DetermineComponentFrameRoot, "name", {
            value: "DetermineComponentFrameRoot",
          });
        var i = o.DetermineComponentFrameRoot(),
          n = i[0],
          r = i[1];
        if (n && r) {
          var s = n.split(`
`),
            l = r.split(`
`);
          for (
            A = o = 0;
            o < s.length && !s[o].includes("DetermineComponentFrameRoot");
          )
            o++;
          for (; A < l.length && !l[A].includes("DetermineComponentFrameRoot");)
            A++;
          if (o === s.length || A === l.length)
            for (
              o = s.length - 1, A = l.length - 1;
              1 <= o && 0 <= A && s[o] !== l[A];
            )
              A--;
          for (; 1 <= o && 0 <= A; o--, A--)
            if (s[o] !== l[A]) {
              if (o !== 1 || A !== 1)
                do
                  if ((o--, A--, 0 > A || s[o] !== l[A])) {
                    var m =
                      `
` + s[o].replace(" at new ", " at ");
                    return (
                      a.displayName &&
                        m.includes("<anonymous>") &&
                        (m = m.replace("<anonymous>", a.displayName)),
                      m
                    );
                  }
                while (1 <= o && 0 <= A);
              break;
            }
        }
      } finally {
        ((Hp = !1), (Error.prepareStackTrace = t));
      }
      return (t = a ? a.displayName || a.name : "") ? bA(t) : "";
    }
    function Z3(a, e) {
      switch (a.tag) {
        case 26:
        case 27:
        case 5:
          return bA(a.type);
        case 16:
          return bA("Lazy");
        case 13:
          return a.child !== e && e !== null
            ? bA("Suspense Fallback")
            : bA("Suspense");
        case 19:
          return bA("SuspenseList");
        case 0:
        case 15:
          return Wp(a.type, !1);
        case 11:
          return Wp(a.type.render, !1);
        case 1:
          return Wp(a.type, !0);
        case 31:
          return bA("Activity");
        case 30:
          return bA("ViewTransition");
        default:
          return "";
      }
    }
    function XV(a) {
      try {
        var e = "",
          t = null;
        do ((e += Z3(a, t)), (t = a), (a = a.return));
        while (a);
        return e;
      } catch (o) {
        return (
          `
Error generating stack: ` +
          o.message +
          `
` +
          o.stack
        );
      }
    }
    var Ff = Object.prototype.hasOwnProperty,
      Kh = ze.unstable_scheduleCallback,
      Jp = ze.unstable_cancelCallback,
      L3 = ze.unstable_shouldYield,
      H3 = ze.unstable_requestPaint,
      Wt = ze.unstable_now,
      W3 = ze.unstable_getCurrentPriorityLevel,
      GS = ze.unstable_ImmediatePriority,
      bS = ze.unstable_UserBlockingPriority,
      q0 = ze.unstable_NormalPriority,
      J3 = ze.unstable_LowPriority,
      OS = ze.unstable_IdlePriority,
      z3 = ze.log,
      P3 = ze.unstable_setDisableYieldValue,
      il = null,
      Jt = null;
    function LA(a) {
      if (
        (typeof z3 == "function" && P3(a),
        Jt && typeof Jt.setStrictMode == "function")
      )
        try {
          Jt.setStrictMode(il, a);
        } catch {}
    }
    var zt = Math.clz32 ? Math.clz32 : $3,
      X3 = Math.log,
      _3 = Math.LN2;
    function $3(a) {
      return ((a >>>= 0), a === 0 ? 32 : (31 - ((X3(a) / _3) | 0)) | 0);
    }
    var wc = 256,
      Nc = 262144,
      Kc = 4194304;
    function ki(a) {
      var e = a & 42;
      if (e !== 0) return e;
      switch (a & -a) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return a & -a;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return a & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return a & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return a;
      }
    }
    function J0(a, e, t) {
      var o = a.pendingLanes;
      if (o === 0) return 0;
      var A = 0,
        i = a.suspendedLanes,
        n = a.pingedLanes;
      a = a.warmLanes;
      var r = o & 134217727;
      return (
        r !== 0
          ? ((o = r & ~i),
            o !== 0
              ? (A = ki(o))
              : ((n &= r),
                n !== 0
                  ? (A = ki(n))
                  : t || ((t = r & ~a), t !== 0 && (A = ki(t)))))
          : ((r = o & ~i),
            r !== 0
              ? (A = ki(r))
              : n !== 0
                ? (A = ki(n))
                : t || ((t = o & ~a), t !== 0 && (A = ki(t)))),
        A === 0
          ? 0
          : e !== 0 &&
              e !== A &&
              (e & i) === 0 &&
              ((i = A & -A),
              (t = e & -e),
              i >= t || (i === 32 && (t & 4194048) !== 0))
            ? e
            : A
      );
    }
    function nl(a, e) {
      return (a.pendingLanes & ~(a.suspendedLanes & ~a.pingedLanes) & e) === 0;
    }
    function jS(a, e) {
      (e & 8) !== 0 && (e |= e & 32);
      var t = a.entangledLanes;
      if (t !== 0)
        for (a = a.entanglements, t &= e; 0 < t;) {
          var o = 31 - zt(t),
            A = 1 << o;
          ((e |= a[o]), (t &= ~A));
        }
      return e;
    }
    function a5(a, e) {
      switch (a) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return e + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return e + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function vS() {
      var a = Kc;
      return ((Kc <<= 1), (Kc & 62914560) === 0 && (Kc = 4194304), a);
    }
    function zp(a) {
      for (var e = [], t = 0; 31 > t; t++) e.push(a);
      return e;
    }
    function rl(a, e) {
      ((a.pendingLanes |= e),
        e !== 268435456 &&
          ((a.suspendedLanes = 0), (a.pingedLanes = 0), (a.warmLanes = 0)));
    }
    function e5(a, e, t, o, A, i) {
      var n = a.pendingLanes;
      ((a.pendingLanes = t),
        (a.suspendedLanes = 0),
        (a.pingedLanes = 0),
        (a.warmLanes = 0),
        (a.expiredLanes &= t),
        (a.entangledLanes &= t),
        (a.errorRecoveryDisabledLanes &= t),
        (a.shellSuspendCounter = 0));
      var r = a.entanglements,
        s = a.expirationTimes,
        l = a.hiddenUpdates;
      for (t = n & ~t; 0 < t;) {
        var m = 31 - zt(t),
          f = 1 << m;
        ((r[m] = 0), (s[m] = -1));
        var c = l[m];
        if (c !== null)
          for (l[m] = null, m = 0; m < c.length; m++) {
            var h = c[m];
            h !== null && (h.lane &= -536870913);
          }
        t &= ~f;
      }
      (o !== 0 && ZS(a, o, 0),
        i !== 0 &&
          A === 0 &&
          a.tag !== 0 &&
          (a.suspendedLanes |= i & ~(n & ~e)));
    }
    function ZS(a, e, t) {
      ((a.pendingLanes |= e), (a.suspendedLanes &= ~e));
      var o = 31 - zt(e);
      ((a.entangledLanes |= e),
        (a.entanglements[o] = a.entanglements[o] | 1073741824 | (t & 261930)));
    }
    function LS(a, e) {
      var t = (a.entangledLanes |= e);
      for (a = a.entanglements; t;) {
        var o = 31 - zt(t),
          A = 1 << o;
        ((A & e) | (a[o] & e) && (a[o] |= e), (t &= ~A));
      }
    }
    function HS(a, e) {
      var t = e & -e;
      return (
        (t = (t & 42) !== 0 ? 1 : xh(t)),
        (t & (a.suspendedLanes | e)) !== 0 ? 0 : t
      );
    }
    function xh(a) {
      switch (a) {
        case 2:
          a = 1;
          break;
        case 8:
          a = 4;
          break;
        case 32:
          a = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          a = 128;
          break;
        case 268435456:
          a = 134217728;
          break;
        default:
          a = 0;
      }
      return a;
    }
    function Yh(a) {
      return (
        (a &= -a),
        2 < a ? (8 < a ? ((a & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
      );
    }
    function WS() {
      var a = pa.p;
      return a !== 0 ? a : ((a = window.event), a === void 0 ? 32 : B4(a.type));
    }
    function _V(a, e) {
      var t = pa.p;
      try {
        return ((pa.p = a), e());
      } finally {
        pa.p = t;
      }
    }
    var EA = Math.random().toString(36).slice(2),
      At = "__reactFiber$" + EA,
      Kt = "__reactProps$" + EA,
      Cr = "__reactContainer$" + EA,
      $V = "__reactEvents$" + EA,
      t5 = "__reactListeners$" + EA,
      o5 = "__reactHandles$" + EA,
      aE = "__reactResources$" + EA,
      sl = "__reactMarker$" + EA,
      C0 = "__reactLoad$" + EA;
    function z0(a) {
      (delete a[At], delete a[Kt], delete a[t5], delete a[o5]);
    }
    function wi(a) {
      var e;
      if ((e = a[At])) return e;
      for (var t = a.parentNode; t;) {
        if ((e = t[Cr] || t[At])) {
          if (
            ((t = e.alternate),
            e.child !== null || (t !== null && t.child !== null))
          )
            for (a = IS(a); a !== null;) {
              if ((t = a[At])) return t;
              a = IS(a);
            }
          return e;
        }
        ((a = t), (t = a.parentNode));
      }
      return null;
    }
    function Mr(a) {
      if ((a = a[At] || a[Cr])) {
        var e = a.tag;
        if (
          e === 5 ||
          e === 6 ||
          e === 13 ||
          e === 31 ||
          e === 26 ||
          e === 27 ||
          e === 3
        )
          return a;
      }
      return null;
    }
    function Qs(a) {
      var e = a.tag;
      if (e === 5 || e === 26 || e === 27 || e === 6) return a.stateNode;
      throw Error(U(33));
    }
    function ar(a) {
      var e = a[aE];
      return (
        e ||
          (e = a[aE] =
            { hoistableStyles: new Map(), hoistableScripts: new Map() }),
        e
      );
    }
    function at(a) {
      a[sl] = !0;
    }
    function JS(a) {
      a[C0] = void 0;
    }
    var zS = new Set(),
      PS = {};
    function Pi(a, e) {
      (mr(a, e), mr(a + "Capture", e));
    }
    function mr(a, e) {
      for (PS[a] = e, a = 0; a < e.length; a++) zS.add(e[a]);
    }
    var A5 = RegExp(
        "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$",
      ),
      eE = {},
      tE = {};
    function i5(a) {
      return Ff.call(tE, a)
        ? !0
        : Ff.call(eE, a)
          ? !1
          : A5.test(a)
            ? (tE[a] = !0)
            : ((eE[a] = !0), !1);
    }
    var ca = !1;
    function oE() {
      var a = ca;
      return ((ca = !1), a);
    }
    function a0(a, e, t) {
      if (i5(e))
        if (t === null) a.removeAttribute(e);
        else {
          switch (typeof t) {
            case "undefined":
            case "function":
            case "symbol":
              a.removeAttribute(e);
              return;
            case "boolean":
              var o = e.toLowerCase().slice(0, 5);
              if (o !== "data-" && o !== "aria-") {
                a.removeAttribute(e);
                return;
              }
          }
          a.setAttribute(e, t);
        }
    }
    function xc(a, e, t) {
      if (t === null) a.removeAttribute(e);
      else {
        switch (typeof t) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            a.removeAttribute(e);
            return;
        }
        a.setAttribute(e, t);
      }
    }
    function sA(a, e, t, o) {
      if (o === null) a.removeAttribute(t);
      else {
        switch (typeof o) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            a.removeAttribute(t);
            return;
        }
        a.setAttributeNS(e, t, o);
      }
    }
    function vt(a) {
      switch (typeof a) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return a;
        case "object":
          return a;
        default:
          return "";
      }
    }
    function XS(a) {
      var e = a.type;
      return (
        (a = a.nodeName) &&
        a.toLowerCase() === "input" &&
        (e === "checkbox" || e === "radio")
      );
    }
    function n5(a, e, t) {
      var o = Object.getOwnPropertyDescriptor(a.constructor.prototype, e);
      if (
        !a.hasOwnProperty(e) &&
        typeof o < "u" &&
        typeof o.get == "function" &&
        typeof o.set == "function"
      ) {
        var A = o.get,
          i = o.set;
        return (
          Object.defineProperty(a, e, {
            configurable: !0,
            get: function () {
              return A.call(this);
            },
            set: function (n) {
              ((t = "" + n), i.call(this, n));
            },
          }),
          Object.defineProperty(a, e, { enumerable: o.enumerable }),
          {
            getValue: function () {
              return t;
            },
            setValue: function (n) {
              t = "" + n;
            },
            stopTracking: function () {
              ((a._valueTracker = null), delete a[e]);
            },
          }
        );
      }
    }
    function wf(a) {
      if (!a._valueTracker) {
        var e = XS(a) ? "checked" : "value";
        a._valueTracker = n5(a, e, "" + a[e]);
      }
    }
    function _S(a) {
      if (!a) return !1;
      var e = a._valueTracker;
      if (!e) return !0;
      var t = e.getValue(),
        o = "";
      return (
        a && (o = XS(a) ? (a.checked ? "true" : "false") : a.value),
        (a = o),
        a !== t ? (e.setValue(a), !0) : !1
      );
    }
    var r5 = /[\n"\\]/g;
    function so(a) {
      return a.replace(r5, function (e) {
        return "\\" + e.charCodeAt(0).toString(16) + " ";
      });
    }
    function Nf(a, e, t, o, A, i, n, r) {
      ((a.name = ""),
        n != null &&
        typeof n != "function" &&
        typeof n != "symbol" &&
        typeof n != "boolean"
          ? (a.type = n)
          : a.removeAttribute("type"),
        e != null
          ? n === "number"
            ? ((e === 0 && a.value === "") || a.value != e) &&
              (a.value = "" + vt(e))
            : a.value !== "" + vt(e) && (a.value = "" + vt(e))
          : (n !== "submit" && n !== "reset") || a.removeAttribute("value"),
        e != null
          ? n === "number" && a.value == e
            ? Pp(a, vt(a.value))
            : Pp(a, vt(e))
          : t != null
            ? Pp(a, vt(t))
            : o != null && a.removeAttribute("value"),
        A == null && i != null && (a.defaultChecked = !!i),
        A != null &&
          (a.checked = A && typeof A != "function" && typeof A != "symbol"),
        r != null &&
        typeof r != "function" &&
        typeof r != "symbol" &&
        typeof r != "boolean"
          ? (a.name = "" + vt(r))
          : a.removeAttribute("name"));
    }
    function $S(a, e, t, o, A, i, n, r) {
      if (
        (i != null &&
          typeof i != "function" &&
          typeof i != "symbol" &&
          typeof i != "boolean" &&
          (a.type = i),
        e != null || t != null)
      ) {
        if (!((i !== "submit" && i !== "reset") || e != null)) {
          wf(a);
          return;
        }
        ((t = t != null ? "" + vt(t) : ""),
          (e = e != null ? "" + vt(e) : t),
          r || e === a.value || (a.value = e),
          (a.defaultValue = e));
      }
      ((o = o ?? A),
        (o = typeof o != "function" && typeof o != "symbol" && !!o),
        (a.checked = r ? a.checked : !!o),
        (a.defaultChecked = !!o),
        n != null &&
          typeof n != "function" &&
          typeof n != "symbol" &&
          typeof n != "boolean" &&
          (a.name = n),
        wf(a));
    }
    function Pp(a, e) {
      a.defaultValue !== "" + e && (a.defaultValue = "" + e);
    }
    function er(a, e, t, o) {
      if (((a = a.options), e)) {
        e = {};
        for (var A = 0; A < t.length; A++) e["$" + t[A]] = !0;
        for (t = 0; t < a.length; t++)
          ((A = e.hasOwnProperty("$" + a[t].value)),
            a[t].selected !== A && (a[t].selected = A),
            A && o && (a[t].defaultSelected = !0));
      } else {
        for (t = "" + vt(t), e = null, A = 0; A < a.length; A++) {
          if (a[A].value === t) {
            ((a[A].selected = !0), o && (a[A].defaultSelected = !0));
            return;
          }
          e !== null || a[A].disabled || (e = a[A]);
        }
        e !== null && (e.selected = !0);
      }
    }
    function aq(a, e, t) {
      if (
        e != null &&
        ((e = "" + vt(e)), e !== a.value && (a.value = e), t == null)
      ) {
        a.defaultValue !== e && (a.defaultValue = e);
        return;
      }
      a.defaultValue = t != null ? "" + vt(t) : "";
    }
    function eq(a, e, t, o) {
      if (e == null) {
        if (o != null) {
          if (t != null) throw Error(U(92));
          if (ys(o)) {
            if (1 < o.length) throw Error(U(93));
            o = o[0];
          }
          t = o;
        }
        (t == null && (t = ""), (e = t));
      }
      ((t = vt(e)),
        (a.defaultValue = t),
        (o = a.textContent),
        o === t && o !== "" && o !== null && (a.value = o),
        wf(a));
    }
    function ur(a, e) {
      if (e) {
        var t = a.firstChild;
        if (t && t === a.lastChild && t.nodeType === 3) {
          t.nodeValue = e;
          return;
        }
      }
      a.textContent = e;
    }
    var s5 = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " ",
      ),
    );
    function AE(a, e, t) {
      var o = e.indexOf("--") === 0;
      t == null || typeof t == "boolean" || t === ""
        ? o
          ? a.setProperty(e, "")
          : e === "float"
            ? (a.cssFloat = "")
            : (a[e] = "")
        : o
          ? a.setProperty(e, t)
          : typeof t != "number" || t === 0 || s5.has(e)
            ? e === "float"
              ? (a.cssFloat = t)
              : (a[e] = ("" + t).trim())
            : (a[e] = t + "px");
    }
    function tq(a, e, t) {
      if (e != null && typeof e != "object") throw Error(U(62));
      if (((a = a.style), t != null)) {
        for (var o in t)
          !t.hasOwnProperty(o) ||
            (e != null && e.hasOwnProperty(o)) ||
            (o.indexOf("--") === 0
              ? a.setProperty(o, "")
              : o === "float"
                ? (a.cssFloat = "")
                : (a[o] = ""),
            (ca = !0));
        for (var A in e)
          ((o = e[A]),
            e.hasOwnProperty(A) && t[A] !== o && (AE(a, A, o), (ca = !0)));
      } else for (var i in e) e.hasOwnProperty(i) && AE(a, i, e[i]);
    }
    function Gh(a) {
      if (a.indexOf("-") === -1) return !1;
      switch (a) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var l5 = new Map([
        ["acceptCharset", "accept-charset"],
        ["htmlFor", "for"],
        ["httpEquiv", "http-equiv"],
        ["crossOrigin", "crossorigin"],
        ["accentHeight", "accent-height"],
        ["alignmentBaseline", "alignment-baseline"],
        ["arabicForm", "arabic-form"],
        ["baselineShift", "baseline-shift"],
        ["capHeight", "cap-height"],
        ["clipPath", "clip-path"],
        ["clipRule", "clip-rule"],
        ["colorInterpolation", "color-interpolation"],
        ["colorInterpolationFilters", "color-interpolation-filters"],
        ["colorProfile", "color-profile"],
        ["colorRendering", "color-rendering"],
        ["dominantBaseline", "dominant-baseline"],
        ["enableBackground", "enable-background"],
        ["fillOpacity", "fill-opacity"],
        ["fillRule", "fill-rule"],
        ["floodColor", "flood-color"],
        ["floodOpacity", "flood-opacity"],
        ["fontFamily", "font-family"],
        ["fontSize", "font-size"],
        ["fontSizeAdjust", "font-size-adjust"],
        ["fontStretch", "font-stretch"],
        ["fontStyle", "font-style"],
        ["fontVariant", "font-variant"],
        ["fontWeight", "font-weight"],
        ["glyphName", "glyph-name"],
        ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
        ["glyphOrientationVertical", "glyph-orientation-vertical"],
        ["horizAdvX", "horiz-adv-x"],
        ["horizOriginX", "horiz-origin-x"],
        ["imageRendering", "image-rendering"],
        ["letterSpacing", "letter-spacing"],
        ["lightingColor", "lighting-color"],
        ["markerEnd", "marker-end"],
        ["markerMid", "marker-mid"],
        ["markerStart", "marker-start"],
        ["maskType", "mask-type"],
        ["overlinePosition", "overline-position"],
        ["overlineThickness", "overline-thickness"],
        ["paintOrder", "paint-order"],
        ["panose-1", "panose-1"],
        ["pointerEvents", "pointer-events"],
        ["renderingIntent", "rendering-intent"],
        ["shapeRendering", "shape-rendering"],
        ["stopColor", "stop-color"],
        ["stopOpacity", "stop-opacity"],
        ["strikethroughPosition", "strikethrough-position"],
        ["strikethroughThickness", "strikethrough-thickness"],
        ["strokeDasharray", "stroke-dasharray"],
        ["strokeDashoffset", "stroke-dashoffset"],
        ["strokeLinecap", "stroke-linecap"],
        ["strokeLinejoin", "stroke-linejoin"],
        ["strokeMiterlimit", "stroke-miterlimit"],
        ["strokeOpacity", "stroke-opacity"],
        ["strokeWidth", "stroke-width"],
        ["textAnchor", "text-anchor"],
        ["textDecoration", "text-decoration"],
        ["textRendering", "text-rendering"],
        ["transformOrigin", "transform-origin"],
        ["underlinePosition", "underline-position"],
        ["underlineThickness", "underline-thickness"],
        ["unicodeBidi", "unicode-bidi"],
        ["unicodeRange", "unicode-range"],
        ["unitsPerEm", "units-per-em"],
        ["vAlphabetic", "v-alphabetic"],
        ["vHanging", "v-hanging"],
        ["vIdeographic", "v-ideographic"],
        ["vMathematical", "v-mathematical"],
        ["vectorEffect", "vector-effect"],
        ["vertAdvY", "vert-adv-y"],
        ["vertOriginX", "vert-origin-x"],
        ["vertOriginY", "vert-origin-y"],
        ["wordSpacing", "word-spacing"],
        ["writingMode", "writing-mode"],
        ["xmlnsXlink", "xmlns:xlink"],
        ["xHeight", "x-height"],
      ]),
      c5 =
        /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function e0(a) {
      return c5.test("" + a)
        ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
        : a;
    }
    function Oo() {}
    var Kf = null;
    function bh(a) {
      return (
        (a = a.target || a.srcElement || window),
        a.correspondingUseElement && (a = a.correspondingUseElement),
        a.nodeType === 3 ? a.parentNode : a
      );
    }
    var Ln = null,
      tr = null;
    function iE(a) {
      var e = Mr(a);
      if (e && (a = e.stateNode)) {
        var t = a[Kt] || null;
        a: switch (((a = e.stateNode), e.type)) {
          case "input":
            if (
              (Nf(
                a,
                t.value,
                t.defaultValue,
                t.defaultValue,
                t.checked,
                t.defaultChecked,
                t.type,
                t.name,
              ),
              (e = t.name),
              t.type === "radio" && e != null)
            ) {
              for (t = a; t.parentNode;) t = t.parentNode;
              for (
                t = t.querySelectorAll(
                  'input[name="' + so("" + e) + '"][type="radio"]',
                ),
                  e = 0;
                e < t.length;
                e++
              ) {
                var o = t[e];
                if (o !== a && o.form === a.form) {
                  var A = o[Kt] || null;
                  if (!A) throw Error(U(90));
                  Nf(
                    o,
                    A.value,
                    A.defaultValue,
                    A.defaultValue,
                    A.checked,
                    A.defaultChecked,
                    A.type,
                    A.name,
                  );
                }
              }
              for (e = 0; e < t.length; e++)
                ((o = t[e]), o.form === a.form && _S(o));
            }
            break a;
          case "textarea":
            aq(a, t.value, t.defaultValue);
            break a;
          case "select":
            ((e = t.value), e != null && er(a, !!t.multiple, e, !1));
        }
      }
    }
    var Xp = !1;
    function oq(a, e, t) {
      if (Xp) return a(e, t);
      Xp = !0;
      try {
        var o = a(e);
        return o;
      } finally {
        if (
          ((Xp = !1),
          (Ln !== null || tr !== null) &&
            (lm(), Ln && ((e = Ln), (a = tr), (tr = Ln = null), iE(e), a)))
        )
          for (e = 0; e < a.length; e++) iE(a[e]);
      }
    }
    function vs(a, e) {
      var t = a.stateNode;
      if (t === null) return null;
      var o = t[Kt] || null;
      if (o === null) return null;
      t = o[e];
      a: switch (e) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          ((o = !o.disabled) ||
            ((a = a.type),
            (o = !(
              a === "button" ||
              a === "input" ||
              a === "select" ||
              a === "textarea"
            ))),
            (a = !o));
          break a;
        default:
          a = !1;
      }
      if (a) return null;
      if (t && typeof t != "function") throw Error(U(231, e, typeof t));
      return t;
    }
    var fA = !(
        typeof window > "u" ||
        typeof window.document > "u" ||
        typeof window.document.createElement > "u"
      ),
      xf = !1;
    if (fA)
      try {
        ((Kn = {}),
          Object.defineProperty(Kn, "passive", {
            get: function () {
              xf = !0;
            },
          }),
          window.addEventListener("test", Kn, Kn),
          window.removeEventListener("test", Kn, Kn));
      } catch {
        xf = !1;
      }
    var Kn,
      HA = null,
      Oh = null,
      t0 = null;
    function Aq() {
      if (t0) return t0;
      var a,
        e = Oh,
        t = e.length,
        o,
        A = "value" in HA ? HA.value : HA.textContent,
        i = A.length;
      for (a = 0; a < t && e[a] === A[a]; a++);
      var n = t - a;
      for (o = 1; o <= n && e[t - o] === A[i - o]; o++);
      return (t0 = A.slice(a, 1 < o ? 1 - o : void 0));
    }
    function o0(a) {
      var e = a.keyCode;
      return (
        "charCode" in a
          ? ((a = a.charCode), a === 0 && e === 13 && (a = 13))
          : (a = e),
        a === 10 && (a = 13),
        32 <= a || a === 13 ? a : 0
      );
    }
    function Yc() {
      return !0;
    }
    function nE() {
      return !1;
    }
    function Mt(a) {
      function e(t, o, A, i, n) {
        ((this._reactName = t),
          (this._targetInst = A),
          (this.type = o),
          (this.nativeEvent = i),
          (this.target = n),
          (this.currentTarget = null));
        for (var r in a)
          a.hasOwnProperty(r) && ((t = a[r]), (this[r] = t ? t(i) : i[r]));
        return (
          (this.isDefaultPrevented = (
            i.defaultPrevented != null
              ? i.defaultPrevented
              : i.returnValue === !1
          )
            ? Yc
            : nE),
          (this.isPropagationStopped = nE),
          this
        );
      }
      return (
        Qa(e.prototype, {
          preventDefault: function () {
            this.defaultPrevented = !0;
            var t = this.nativeEvent;
            t &&
              (t.preventDefault
                ? t.preventDefault()
                : typeof t.returnValue != "unknown" && (t.returnValue = !1),
              (this.isDefaultPrevented = Yc));
          },
          stopPropagation: function () {
            var t = this.nativeEvent;
            t &&
              (t.stopPropagation
                ? t.stopPropagation()
                : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0),
              (this.isPropagationStopped = Yc));
          },
          persist: function () {},
          isPersistent: Yc,
        }),
        e
      );
    }
    var ui = {
        eventPhase: 0,
        bubbles: 0,
        cancelable: 0,
        timeStamp: function (a) {
          return a.timeStamp || Date.now();
        },
        defaultPrevented: 0,
        isTrusted: 0,
      },
      P0 = Mt(ui),
      ll = Qa({}, ui, { view: 0, detail: 0 }),
      m5 = Mt(ll),
      _p,
      $p,
      Vs,
      X0 = Qa({}, ll, {
        screenX: 0,
        screenY: 0,
        clientX: 0,
        clientY: 0,
        pageX: 0,
        pageY: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        getModifierState: jh,
        button: 0,
        buttons: 0,
        relatedTarget: function (a) {
          return a.relatedTarget === void 0
            ? a.fromElement === a.srcElement
              ? a.toElement
              : a.fromElement
            : a.relatedTarget;
        },
        movementX: function (a) {
          return "movementX" in a
            ? a.movementX
            : (a !== Vs &&
                (Vs && a.type === "mousemove"
                  ? ((_p = a.screenX - Vs.screenX),
                    ($p = a.screenY - Vs.screenY))
                  : ($p = _p = 0),
                (Vs = a)),
              _p);
        },
        movementY: function (a) {
          return "movementY" in a ? a.movementY : $p;
        },
      }),
      rE = Mt(X0),
      u5 = Qa({}, X0, { dataTransfer: 0 }),
      p5 = Mt(u5),
      f5 = Qa({}, ll, { relatedTarget: 0 }),
      af = Mt(f5),
      h5 = Qa({}, ui, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
      g5 = Mt(h5),
      I5 = Qa({}, ui, {
        clipboardData: function (a) {
          return "clipboardData" in a ? a.clipboardData : window.clipboardData;
        },
      }),
      d5 = Mt(I5),
      V5 = Qa({}, ui, { data: 0 }),
      sE = Mt(V5),
      E5 = {
        Esc: "Escape",
        Spacebar: " ",
        Left: "ArrowLeft",
        Up: "ArrowUp",
        Right: "ArrowRight",
        Down: "ArrowDown",
        Del: "Delete",
        Win: "OS",
        Menu: "ContextMenu",
        Apps: "ContextMenu",
        Scroll: "ScrollLock",
        MozPrintableKey: "Unidentified",
      },
      S5 = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        45: "Insert",
        46: "Delete",
        112: "F1",
        113: "F2",
        114: "F3",
        115: "F4",
        116: "F5",
        117: "F6",
        118: "F7",
        119: "F8",
        120: "F9",
        121: "F10",
        122: "F11",
        123: "F12",
        144: "NumLock",
        145: "ScrollLock",
        224: "Meta",
      },
      q5 = {
        Alt: "altKey",
        Control: "ctrlKey",
        Meta: "metaKey",
        Shift: "shiftKey",
      };
    function C5(a) {
      var e = this.nativeEvent;
      return e.getModifierState
        ? e.getModifierState(a)
        : (a = q5[a])
          ? !!e[a]
          : !1;
    }
    function jh() {
      return C5;
    }
    var M5 = Qa({}, ll, {
        key: function (a) {
          if (a.key) {
            var e = E5[a.key] || a.key;
            if (e !== "Unidentified") return e;
          }
          return a.type === "keypress"
            ? ((a = o0(a)), a === 13 ? "Enter" : String.fromCharCode(a))
            : a.type === "keydown" || a.type === "keyup"
              ? S5[a.keyCode] || "Unidentified"
              : "";
        },
        code: 0,
        location: 0,
        ctrlKey: 0,
        shiftKey: 0,
        altKey: 0,
        metaKey: 0,
        repeat: 0,
        locale: 0,
        getModifierState: jh,
        charCode: function (a) {
          return a.type === "keypress" ? o0(a) : 0;
        },
        keyCode: function (a) {
          return a.type === "keydown" || a.type === "keyup" ? a.keyCode : 0;
        },
        which: function (a) {
          return a.type === "keypress"
            ? o0(a)
            : a.type === "keydown" || a.type === "keyup"
              ? a.keyCode
              : 0;
        },
      }),
      y5 = Mt(M5),
      Q5 = Qa({}, X0, {
        pointerId: 0,
        width: 0,
        height: 0,
        pressure: 0,
        tangentialPressure: 0,
        tiltX: 0,
        tiltY: 0,
        twist: 0,
        pointerType: 0,
        isPrimary: 0,
      }),
      lE = Mt(Q5),
      U5 = Qa({}, ui, { submitter: 0 }),
      B5 = Mt(U5),
      T5 = Qa({}, ll, {
        touches: 0,
        targetTouches: 0,
        changedTouches: 0,
        altKey: 0,
        metaKey: 0,
        ctrlKey: 0,
        shiftKey: 0,
        getModifierState: jh,
      }),
      D5 = Mt(T5),
      k5 = Qa({}, ui, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
      R5 = Mt(k5),
      F5 = Qa({}, X0, {
        deltaX: function (a) {
          return "deltaX" in a
            ? a.deltaX
            : "wheelDeltaX" in a
              ? -a.wheelDeltaX
              : 0;
        },
        deltaY: function (a) {
          return "deltaY" in a
            ? a.deltaY
            : "wheelDeltaY" in a
              ? -a.wheelDeltaY
              : "wheelDelta" in a
                ? -a.wheelDelta
                : 0;
        },
        deltaZ: 0,
        deltaMode: 0,
      }),
      w5 = Mt(F5),
      N5 = Qa({}, ui, { newState: 0, oldState: 0, source: 0 }),
      K5 = Mt(N5),
      x5 = [9, 13, 27, 32],
      vh = fA && "CompositionEvent" in window,
      Ts = null;
    fA && "documentMode" in document && (Ts = document.documentMode);
    var Y5 = fA && "TextEvent" in window && !Ts,
      iq = fA && (!vh || (Ts && 8 < Ts && 11 >= Ts)),
      cE = " ",
      mE = !1;
    function nq(a, e) {
      switch (a) {
        case "keyup":
          return x5.indexOf(e.keyCode) !== -1;
        case "keydown":
          return e.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function rq(a) {
      return (
        (a = a.detail),
        typeof a == "object" && "data" in a ? a.data : null
      );
    }
    var Hn = !1;
    function G5(a, e) {
      switch (a) {
        case "compositionend":
          return rq(e);
        case "keypress":
          return e.which !== 32 ? null : ((mE = !0), cE);
        case "textInput":
          return ((a = e.data), a === cE && mE ? null : a);
        default:
          return null;
      }
    }
    function b5(a, e) {
      if (Hn)
        return a === "compositionend" || (!vh && nq(a, e))
          ? ((a = Aq()), (t0 = Oh = HA = null), (Hn = !1), a)
          : null;
      switch (a) {
        case "paste":
          return null;
        case "keypress":
          if (
            !(e.ctrlKey || e.altKey || e.metaKey) ||
            (e.ctrlKey && e.altKey)
          ) {
            if (e.char && 1 < e.char.length) return e.char;
            if (e.which) return String.fromCharCode(e.which);
          }
          return null;
        case "compositionend":
          return iq && e.locale !== "ko" ? null : e.data;
        default:
          return null;
      }
    }
    var O5 = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0,
    };
    function uE(a) {
      var e = a && a.nodeName && a.nodeName.toLowerCase();
      return e === "input" ? !!O5[a.type] : e === "textarea";
    }
    function sq(a, e, t, o) {
      (Ln ? (tr ? tr.push(o) : (tr = [o])) : (Ln = o),
        (e = L0(e, "onChange")),
        0 < e.length &&
          ((t = new P0("onChange", "change", null, t, o)),
          a.push({ event: t, listeners: e })));
    }
    var Ds = null,
      Zs = null;
    function j5(a) {
      o4(a, 0);
    }
    function _0(a) {
      var e = Qs(a);
      if (_S(e)) return a;
    }
    function pE(a, e) {
      if (a === "change") return e;
    }
    var lq = !1;
    fA &&
      (fA
        ? ((bc = "oninput" in document),
          bc ||
            ((ef = document.createElement("div")),
            ef.setAttribute("oninput", "return;"),
            (bc = typeof ef.oninput == "function")),
          (Gc = bc))
        : (Gc = !1),
      (lq = Gc && (!document.documentMode || 9 < document.documentMode)));
    var Gc, bc, ef;
    function fE() {
      Ds && (Ds.detachEvent("onpropertychange", cq), (Zs = Ds = null));
    }
    function cq(a) {
      if (a.propertyName === "value" && _0(Zs)) {
        var e = [];
        (sq(e, Zs, a, bh(a)), oq(j5, e));
      }
    }
    function v5(a, e, t) {
      a === "focusin"
        ? (fE(), (Ds = e), (Zs = t), Ds.attachEvent("onpropertychange", cq))
        : a === "focusout" && fE();
    }
    function Z5(a) {
      if (a === "selectionchange" || a === "keyup" || a === "keydown")
        return _0(Zs);
    }
    function L5(a, e) {
      if (a === "click") return _0(e);
    }
    function H5(a, e) {
      if (a === "input" || a === "change") return _0(e);
    }
    function W5(a, e) {
      return (a === e && (a !== 0 || 1 / a === 1 / e)) || (a !== a && e !== e);
    }
    var Xt = typeof Object.is == "function" ? Object.is : W5;
    function Ls(a, e) {
      if (Xt(a, e)) return !0;
      if (
        typeof a != "object" ||
        a === null ||
        typeof e != "object" ||
        e === null
      )
        return !1;
      var t = Object.keys(a),
        o = Object.keys(e);
      if (t.length !== o.length) return !1;
      for (o = 0; o < t.length; o++) {
        var A = t[o];
        if (!Ff.call(e, A) || !Xt(a[A], e[A])) return !1;
      }
      return !0;
    }
    function Yf(a) {
      if (
        ((a = a || (typeof document < "u" ? document : void 0)), typeof a > "u")
      )
        return null;
      try {
        return a.activeElement || a.body;
      } catch {
        return a.body;
      }
    }
    function hE(a) {
      for (; a && a.firstChild;) a = a.firstChild;
      return a;
    }
    function gE(a, e) {
      var t = hE(a);
      a = 0;
      for (var o; t;) {
        if (t.nodeType === 3) {
          if (((o = a + t.textContent.length), a <= e && o >= e))
            return { node: t, offset: e - a };
          a = o;
        }
        a: {
          for (; t;) {
            if (t.nextSibling) {
              t = t.nextSibling;
              break a;
            }
            t = t.parentNode;
          }
          t = void 0;
        }
        t = hE(t);
      }
    }
    function mq(a, e) {
      return a && e
        ? a === e
          ? !0
          : a && a.nodeType === 3
            ? !1
            : e && e.nodeType === 3
              ? mq(a, e.parentNode)
              : "contains" in a
                ? a.contains(e)
                : a.compareDocumentPosition
                  ? !!(a.compareDocumentPosition(e) & 16)
                  : !1
        : !1;
    }
    function uq(a) {
      a =
        a != null &&
        a.ownerDocument != null &&
        a.ownerDocument.defaultView != null
          ? a.ownerDocument.defaultView
          : window;
      for (var e = Yf(a.document); e instanceof a.HTMLIFrameElement;) {
        try {
          var t = typeof e.contentWindow.location.href == "string";
        } catch {
          t = !1;
        }
        if (t) a = e.contentWindow;
        else break;
        e = Yf(a.document);
      }
      return e;
    }
    function Zh(a) {
      var e = a && a.nodeName && a.nodeName.toLowerCase();
      return (
        e &&
        ((e === "input" &&
          (a.type === "text" ||
            a.type === "search" ||
            a.type === "tel" ||
            a.type === "url" ||
            a.type === "password")) ||
          e === "textarea" ||
          a.contentEditable === "true")
      );
    }
    var J5 = fA && "documentMode" in document && 11 >= document.documentMode,
      Wn = null,
      Gf = null,
      ks = null,
      bf = !1;
    function IE(a, e, t) {
      var o =
        t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
      bf ||
        Wn == null ||
        Wn !== Yf(o) ||
        ((o = Wn),
        "selectionStart" in o && Zh(o)
          ? (o = { start: o.selectionStart, end: o.selectionEnd })
          : ((o = (
              (o.ownerDocument && o.ownerDocument.defaultView) ||
              window
            ).getSelection()),
            (o = {
              anchorNode: o.anchorNode,
              anchorOffset: o.anchorOffset,
              focusNode: o.focusNode,
              focusOffset: o.focusOffset,
            })),
        (ks && Ls(ks, o)) ||
          ((ks = o),
          (o = L0(Gf, "onSelect")),
          0 < o.length &&
            ((e = new P0("onSelect", "select", null, e, t)),
            a.push({ event: e, listeners: o }),
            (e.target = Wn))));
    }
    function Ti(a, e) {
      var t = {};
      return (
        (t[a.toLowerCase()] = e.toLowerCase()),
        (t["Webkit" + a] = "webkit" + e),
        (t["Moz" + a] = "moz" + e),
        t
      );
    }
    var Jn = {
        animationend: Ti("Animation", "AnimationEnd"),
        animationiteration: Ti("Animation", "AnimationIteration"),
        animationstart: Ti("Animation", "AnimationStart"),
        transitionrun: Ti("Transition", "TransitionRun"),
        transitionstart: Ti("Transition", "TransitionStart"),
        transitioncancel: Ti("Transition", "TransitionCancel"),
        transitionend: Ti("Transition", "TransitionEnd"),
      },
      tf = {},
      pq = {};
    fA &&
      ((pq = document.createElement("div").style),
      "AnimationEvent" in window ||
        (delete Jn.animationend.animation,
        delete Jn.animationiteration.animation,
        delete Jn.animationstart.animation),
      "TransitionEvent" in window || delete Jn.transitionend.transition);
    function Xi(a) {
      if (tf[a]) return tf[a];
      if (!Jn[a]) return a;
      var e = Jn[a],
        t;
      for (t in e) if (e.hasOwnProperty(t) && t in pq) return (tf[a] = e[t]);
      return a;
    }
    var fq = Xi("animationend"),
      hq = Xi("animationiteration"),
      gq = Xi("animationstart"),
      z5 = Xi("transitionrun"),
      P5 = Xi("transitionstart"),
      X5 = Xi("transitioncancel"),
      Iq = Xi("transitionend"),
      dq = new Map(),
      Of =
        "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
          " ",
        );
    Of.push("scrollEnd");
    function Qo(a, e) {
      (dq.set(a, e), Pi(e, [a]));
    }
    var _5 = 0;
    function hA(a, e) {
      if (a.name != null && a.name !== "auto") return a.name;
      if (e.autoName !== null) return e.autoName;
      a = yo.identifierPrefix;
      var t = _5++;
      return ((a = "_" + a + "t_" + t.toString(32) + "_"), (e.autoName = a));
    }
    function dE(a) {
      if (a == null || typeof a == "string") return a;
      var e = null,
        t = lr;
      if (t !== null)
        for (var o = 0; o < t.length; o++) {
          var A = a[t[o]];
          if (A != null) {
            if (A === "none") return "none";
            e = e == null ? A : e + (" " + A);
          }
        }
      return e ?? a.default;
    }
    function SA(a, e) {
      return (
        (a = dE(a)),
        (e = dE(e)),
        e == null ? (a === "auto" ? null : a) : e === "auto" ? null : e
      );
    }
    var M0 =
        typeof reportError == "function"
          ? reportError
          : function (a) {
              if (
                typeof window == "object" &&
                typeof window.ErrorEvent == "function"
              ) {
                var e = new window.ErrorEvent("error", {
                  bubbles: !0,
                  cancelable: !0,
                  message:
                    typeof a == "object" &&
                    a !== null &&
                    typeof a.message == "string"
                      ? String(a.message)
                      : String(a),
                  error: a,
                });
                if (!window.dispatchEvent(e)) return;
              } else if (
                typeof process == "object" &&
                typeof process.emit == "function"
              ) {
                process.emit("uncaughtException", a);
                return;
              }
              console.error(a);
            },
      io = [],
      zn = 0,
      Lh = 0;
    function $0() {
      for (var a = zn, e = (Lh = zn = 0); e < a;) {
        var t = io[e];
        io[e++] = null;
        var o = io[e];
        io[e++] = null;
        var A = io[e];
        io[e++] = null;
        var i = io[e];
        if (((io[e++] = null), o !== null && A !== null)) {
          var n = o.pending;
          (n === null ? (A.next = A) : ((A.next = n.next), (n.next = A)),
            (o.pending = A));
        }
        i !== 0 && Vq(t, A, i);
      }
    }
    function am(a, e, t, o) {
      ((io[zn++] = a),
        (io[zn++] = e),
        (io[zn++] = t),
        (io[zn++] = o),
        (Lh |= o),
        (a.lanes |= o),
        (a = a.alternate),
        a !== null && (a.lanes |= o));
    }
    function Hh(a, e, t, o) {
      return (am(a, e, t, o), y0(a));
    }
    function _i(a, e) {
      return (am(a, null, null, e), y0(a));
    }
    function Vq(a, e, t) {
      a.lanes |= t;
      var o = a.alternate;
      o !== null && (o.lanes |= t);
      for (var A = !1, i = a.return; i !== null;)
        ((i.childLanes |= t),
          (o = i.alternate),
          o !== null && (o.childLanes |= t),
          i.tag === 22 &&
            ((a = i.stateNode), a === null || a._visibility & 1 || (A = !0)),
          (a = i),
          (i = i.return));
      return a.tag === 3
        ? ((i = a.stateNode),
          A &&
            e !== null &&
            ((A = 31 - zt(t)),
            (a = i.hiddenUpdates),
            (o = a[A]),
            o === null ? (a[A] = [e]) : o.push(e),
            (e.lane = t | 536870912)),
          i)
        : null;
    }
    function y0(a) {
      if (50 < Os) throw ((Os = 0), (p0 = null), Error(U(185)));
      for (var e = a.return; e !== null;) ((a = e), (e = a.return));
      return a.tag === 3 ? a.stateNode : null;
    }
    var Pn = {};
    function $5(a, e, t, o) {
      ((this.tag = a),
        (this.key = t),
        (this.sibling =
          this.child =
          this.return =
          this.stateNode =
          this.type =
          this.elementType =
            null),
        (this.index = 0),
        (this.refCleanup = this.ref = null),
        (this.pendingProps = e),
        (this.dependencies =
          this.memoizedState =
          this.updateQueue =
          this.memoizedProps =
            null),
        (this.mode = o),
        (this.subtreeFlags = this.flags = 0),
        (this.deletions = null),
        (this.childLanes = this.lanes = 0),
        (this.alternate = null));
    }
    function Ft(a, e, t, o) {
      return new $5(a, e, t, o);
    }
    function Wh(a) {
      return ((a = a.prototype), !(!a || !a.isReactComponent));
    }
    function uA(a, e) {
      var t = a.alternate;
      return (
        t === null
          ? ((t = Ft(a.tag, e, a.key, a.mode)),
            (t.elementType = a.elementType),
            (t.type = a.type),
            (t.stateNode = a.stateNode),
            (t.alternate = a),
            (a.alternate = t))
          : ((t.pendingProps = e),
            (t.type = a.type),
            (t.flags = 0),
            (t.subtreeFlags = 0),
            (t.deletions = null)),
        (t.flags = a.flags & 1206910976),
        (t.childLanes = a.childLanes),
        (t.lanes = a.lanes),
        (t.child = a.child),
        (t.memoizedProps = a.memoizedProps),
        (t.memoizedState = a.memoizedState),
        (t.updateQueue = a.updateQueue),
        (e = a.dependencies),
        (t.dependencies =
          e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
        (t.sibling = a.sibling),
        (t.index = a.index),
        (t.ref = a.ref),
        (t.refCleanup = a.refCleanup),
        t
      );
    }
    function Eq(a, e) {
      a.flags &= 1206910978;
      var t = a.alternate;
      return (
        t === null
          ? ((a.childLanes = 0),
            (a.lanes = e),
            (a.child = null),
            (a.subtreeFlags = 0),
            (a.memoizedProps = null),
            (a.memoizedState = null),
            (a.updateQueue = null),
            (a.dependencies = null),
            (a.stateNode = null))
          : ((a.childLanes = t.childLanes),
            (a.lanes = t.lanes),
            (a.child = t.child),
            (a.subtreeFlags = 0),
            (a.deletions = null),
            (a.memoizedProps = t.memoizedProps),
            (a.memoizedState = t.memoizedState),
            (a.updateQueue = t.updateQueue),
            (a.type = t.type),
            (e = t.dependencies),
            (a.dependencies =
              e === null
                ? null
                : { lanes: e.lanes, firstContext: e.firstContext })),
        a
      );
    }
    function A0(a, e, t, o, A, i) {
      var n = 0;
      if (((o = a), typeof o == "function")) Wh(o) && (n = 1);
      else if (typeof o == "string")
        n = yF(a, t, Zo.current)
          ? 26
          : a === "html" || a === "head" || a === "body"
            ? 27
            : 5;
      else
        a: switch (o) {
          case Bf:
            return (
              (a = Ft(31, t, e, A)),
              (a.elementType = Bf),
              (a.lanes = i),
              a
            );
          case vn:
            return xi(t.children, A, i, e);
          case xS:
            ((n = 8), (A |= 24));
            break;
          case yf:
            return (
              (a = Ft(12, t, e, A | 2)),
              (a.elementType = yf),
              (a.lanes = i),
              a
            );
          case Qf:
            return (
              (a = Ft(13, t, e, A)),
              (a.elementType = Qf),
              (a.lanes = i),
              a
            );
          case Uf:
            return (
              (a = Ft(19, t, e, A)),
              (a.elementType = Uf),
              (a.lanes = i),
              a
            );
          case b3:
          case Tf:
            return (
              (a = A | 32),
              (a = Ft(30, t, e, a)),
              (a.elementType = Tf),
              (a.lanes = i),
              (a.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
              a
            );
          default:
            if (typeof o == "object" && o !== null)
              switch (o.$$typeof) {
                case bo:
                  n = 10;
                  break a;
                case YS:
                  n = 9;
                  break a;
                case wh:
                  n = 11;
                  break a;
                case Nh:
                  n = 14;
                  break a;
                case jA:
                  ((n = 16), (o = null));
                  break a;
              }
            ((n = 29),
              (t = Error(U(130, a === null ? "null" : typeof a, ""))),
              (o = null));
        }
      return (
        (e = Ft(n, t, e, A)),
        (e.elementType = a),
        (e.type = o),
        (e.lanes = i),
        e
      );
    }
    function xi(a, e, t, o) {
      return ((a = Ft(7, a, o, e)), (a.lanes = t), a);
    }
    function of(a, e, t) {
      return ((a = Ft(6, a, null, e)), (a.lanes = t), a);
    }
    function Sq(a) {
      var e = Ft(18, null, null, 0);
      return ((e.stateNode = a), e);
    }
    function Af(a, e, t) {
      return (
        (e = Ft(4, a.children !== null ? a.children : [], a.key, e)),
        (e.lanes = t),
        (e.stateNode = {
          containerInfo: a.containerInfo,
          pendingChildren: null,
          implementation: a.implementation,
        }),
        e
      );
    }
    var VE = new WeakMap();
    function lo(a, e) {
      if (typeof a == "object" && a !== null) {
        var t = VE.get(a);
        return t !== void 0
          ? t
          : ((e = { value: a, source: e, stack: XV(e) }), VE.set(a, e), e);
      }
      return { value: a, source: e, stack: XV(e) };
    }
    var Xn = [],
      _n = 0,
      Q0 = null,
      Hs = 0,
      no = [],
      ro = 0,
      ri = null,
      jo = 1,
      vo = "";
    function cA(a, e) {
      ((Xn[_n++] = Hs), (Xn[_n++] = Q0), (Q0 = a), (Hs = e));
    }
    function qq(a, e, t) {
      ((no[ro++] = jo), (no[ro++] = vo), (no[ro++] = ri), (ri = a));
      var o = jo;
      a = vo;
      var A = 32 - zt(o) - 1;
      ((o &= ~(1 << A)), (t += 1));
      var i = 32 - zt(e) + A;
      if (30 < i) {
        var n = A - (A % 5);
        ((i = (o & ((1 << n) - 1)).toString(32)),
          (o >>= n),
          (A -= n),
          (jo = (1 << (32 - zt(e) + A)) | (t << A) | o),
          (vo = i + a));
      } else ((jo = (1 << i) | (t << A) | o), (vo = a));
    }
    function em(a) {
      a.return !== null && (cA(a, 1), qq(a, 1, 0));
    }
    function Jh(a) {
      for (; a === Q0;)
        ((Q0 = Xn[--_n]), (Xn[_n] = null), (Hs = Xn[--_n]), (Xn[_n] = null));
      for (; a === ri;)
        ((ri = no[--ro]),
          (no[ro] = null),
          (vo = no[--ro]),
          (no[ro] = null),
          (jo = no[--ro]),
          (no[ro] = null));
    }
    function Cq(a, e) {
      ((no[ro++] = jo),
        (no[ro++] = vo),
        (no[ro++] = ri),
        (jo = e.id),
        (vo = e.overflow),
        (ri = a));
    }
    var et = null,
      Ra = null,
      X = !1,
      _A = null,
      co = !1,
      jf = Error(U(519));
    function si(a) {
      var e = Error(
        U(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1]
            ? "text"
            : "HTML",
          "",
        ),
      );
      throw (Ws(lo(e, a)), jf);
    }
    function EE(a) {
      var e = a.stateNode,
        t = a.type,
        o = a.memoizedProps;
      switch (((e[At] = a), (e[Kt] = o), t)) {
        case "dialog":
          (aa("cancel", e), aa("close", e));
          break;
        case "iframe":
        case "object":
        case "embed":
          aa("load", e);
          break;
        case "video":
        case "audio":
          for (t = 0; t < Xs.length; t++) aa(Xs[t], e);
          break;
        case "source":
          aa("error", e);
          break;
        case "img":
        case "image":
        case "link":
          (aa("error", e), aa("load", e));
          break;
        case "details":
          aa("toggle", e);
          break;
        case "input":
          (aa("invalid", e),
            $S(
              e,
              o.value,
              o.defaultValue,
              o.checked,
              o.defaultChecked,
              o.type,
              o.name,
              !0,
            ));
          break;
        case "select":
          aa("invalid", e);
          break;
        case "textarea":
          (aa("invalid", e), eq(e, o.value, o.defaultValue, o.children));
      }
      ((t = o.children),
        (typeof t != "string" &&
          typeof t != "number" &&
          typeof t != "bigint") ||
        e.textContent === "" + t ||
        o.suppressHydrationWarning === !0 ||
        i4(e.textContent, t)
          ? (o.popover != null && (aa("beforetoggle", e), aa("toggle", e)),
            o.onScroll != null && aa("scroll", e),
            o.onScrollEnd != null && aa("scrollend", e),
            o.onClick != null && (e.onclick = Oo),
            (e = !0))
          : (e = !1),
        e || si(a, !0));
    }
    function U0(a) {
      for (et = a.return; et;)
        switch (et.tag) {
          case 5:
          case 31:
          case 13:
            co = !1;
            return;
          case 27:
          case 3:
            co = !0;
            return;
          default:
            et = et.return;
        }
    }
    function xn(a) {
      if (a !== et) return !1;
      if (!X) return (U0(a), (X = !0), !1);
      var e = a.tag,
        t;
      if (
        ((t = e !== 3 && e !== 27) &&
          ((t = e === 5) &&
            ((t = a.type),
            (t =
              !(t !== "form" && t !== "button") ||
              Qh(a.type, a.memoizedProps))),
          (t = !t)),
        t && Ra && si(a),
        U0(a),
        e === 13)
      ) {
        if (((a = a.memoizedState), (a = a !== null ? a.dehydrated : null), !a))
          throw Error(U(317));
        Ra = gS(a);
      } else if (e === 31) {
        if (((a = a.memoizedState), (a = a !== null ? a.dehydrated : null), !a))
          throw Error(U(317));
        Ra = gS(a);
      } else
        e === 27
          ? ((e = Ra),
            pi(a.type) ? ((a = Dh), (Dh = null), (Ra = a)) : (Ra = e))
          : (Ra = et ? mo(a.stateNode.nextSibling) : null);
      return !0;
    }
    function Oi() {
      ((Ra = et = null), (X = !1));
    }
    function nf() {
      var a = _A;
      return (
        a !== null &&
          (kt === null ? (kt = a) : kt.push.apply(kt, a), (_A = null)),
        a
      );
    }
    function Ws(a) {
      _A === null ? (_A = [a]) : _A.push(a);
    }
    var vf = Wo(null),
      $i = null,
      mA = null;
    function WA(a, e, t) {
      (Fa(vf, e._currentValue), (e._currentValue = t));
    }
    function pA(a) {
      ((a._currentValue = vf.current), nt(vf));
    }
    function i0(a, e, t) {
      for (; a !== null;) {
        var o = a.alternate;
        if (
          ((a.childLanes & e) !== e
            ? ((a.childLanes |= e), o !== null && (o.childLanes |= e))
            : o !== null && (o.childLanes & e) !== e && (o.childLanes |= e),
          a === t)
        )
          break;
        a = a.return;
      }
    }
    function Zf(a, e, t, o) {
      var A = a.child;
      for (A !== null && (A.return = a); A !== null;) {
        var i = A.dependencies;
        if (i !== null) {
          var n = A.child;
          i = i.firstContext;
          a: for (; i !== null;) {
            var r = i;
            i = A;
            for (var s = 0; s < e.length; s++)
              if (r.context === e[s]) {
                ((i.lanes |= t),
                  (r = i.alternate),
                  r !== null && (r.lanes |= t),
                  i0(i.return, t, a),
                  o || (n = null));
                break a;
              }
            i = r.next;
          }
        } else if (A.tag === 18) {
          if (((n = A.return), n === null)) throw Error(U(341));
          ((n.lanes |= t),
            (i = n.alternate),
            i !== null && (i.lanes |= t),
            i0(n, t, a),
            (n = null));
        } else
          A.tag === 13 &&
          A.memoizedState !== null &&
          A.memoizedState.dehydrated === null
            ? ((A.lanes |= t),
              (n = A.alternate),
              n !== null && (n.lanes |= t),
              i0(A.return, t, a),
              (n = A.child),
              (n = n !== null ? n.sibling : null))
            : (n = A.child);
        if (n !== null) n.return = A;
        else
          for (n = A; n !== null;) {
            if (n === a) {
              n = null;
              break;
            }
            if (((A = n.sibling), A !== null)) {
              ((A.return = n.return), (n = A));
              break;
            }
            n = n.return;
          }
        A = n;
      }
    }
    function ji(a, e, t, o) {
      a = null;
      for (var A = e, i = !1; A !== null;) {
        if (!i) {
          if ((A.flags & 524288) !== 0) i = !0;
          else if ((A.flags & 262144) !== 0) break;
        }
        if (A.tag === 10) {
          var n = A.alternate;
          if (n === null) throw Error(U(387));
          if (((n = n.memoizedProps), n !== null)) {
            var r = A.type;
            Xt(A.pendingProps.value, n.value) ||
              (a !== null ? a.push(r) : (a = [r]));
          }
        } else if (A === V0.current) {
          if (((n = A.alternate), n === null)) throw Error(U(387));
          n.memoizedState.memoizedState !== A.memoizedState.memoizedState &&
            (a !== null ? a.push(Er) : (a = [Er]));
        }
        A = A.return;
      }
      return (a !== null && Zf(e, a, t, o), (e.flags |= 262144), a !== null);
    }
    function B0(a) {
      for (a = a.firstContext; a !== null;) {
        if (!Xt(a.context._currentValue, a.memoizedValue)) return !0;
        a = a.next;
      }
      return !1;
    }
    function vi(a) {
      (($i = a),
        (mA = null),
        (a = a.dependencies),
        a !== null && (a.firstContext = null));
    }
    function it(a) {
      return Mq($i, a);
    }
    function Oc(a, e) {
      return ($i === null && vi(a), Mq(a, e));
    }
    function Mq(a, e) {
      var t = e._currentValue;
      if (((e = { context: e, memoizedValue: t, next: null }), mA === null)) {
        if (a === null) throw Error(U(308));
        ((mA = e),
          (a.dependencies = { lanes: 0, firstContext: e }),
          (a.flags |= 524288));
      } else mA = mA.next = e;
      return t;
    }
    var aR =
        typeof AbortController < "u"
          ? AbortController
          : function () {
              var a = [],
                e = (this.signal = {
                  aborted: !1,
                  addEventListener: function (t, o) {
                    a.push(o);
                  },
                });
              this.abort = function () {
                ((e.aborted = !0),
                  a.forEach(function (t) {
                    return t();
                  }));
              };
            },
      eR = ze.unstable_scheduleCallback,
      tR = ze.unstable_NormalPriority,
      je = {
        $$typeof: bo,
        Consumer: null,
        Provider: null,
        _currentValue: null,
        _currentValue2: null,
        _threadCount: 0,
      };
    function zh() {
      return { controller: new aR(), data: new Map(), refCount: 0 };
    }
    function cl(a) {
      (a.refCount--,
        a.refCount === 0 &&
          eR(tR, function () {
            a.controller.abort();
          }));
    }
    function SE(a, e) {
      if ((a.pendingLanes & 4194048) !== 0) {
        var t = a.transitionTypes;
        for (
          t === null && (t = a.transitionTypes = []), a = 0;
          a < e.length;
          a++
        ) {
          var o = e[a];
          t.indexOf(o) === -1 && t.push(o);
        }
      }
    }
    var Us = null;
    function oR(a) {
      var e = a.transitionTypes;
      return ((a.transitionTypes = null), e);
    }
    var Rs = null,
      Lf = 0,
      Zi = 0,
      or = null;
    function AR(a, e) {
      if (Rs === null) {
        var t = (Rs = []);
        ((Lf = 0),
          (Zi = Cg()),
          (or = {
            status: "pending",
            value: void 0,
            then: function (o) {
              t.push(o);
            },
          }));
      }
      return (Lf++, e.then(qE, qE), e);
    }
    function qE() {
      if (--Lf === 0 && ((Us = null), Rs !== null)) {
        or !== null && (or.status = "fulfilled");
        var a = Rs;
        ((Rs = null), (Zi = 0), (or = null));
        for (var e = 0; e < a.length; e++) (0, a[e])();
      }
    }
    function iR(a, e) {
      var t = [],
        o = {
          status: "pending",
          value: null,
          reason: null,
          then: function (A) {
            t.push(A);
          },
        };
      return (
        a.then(
          function () {
            ((o.status = "fulfilled"), (o.value = e));
            for (var A = 0; A < t.length; A++) (0, t[A])(e);
          },
          function (A) {
            for (o.status = "rejected", o.reason = A, A = 0; A < t.length; A++)
              (0, t[A])(void 0);
          },
        ),
        o
      );
    }
    var CE = v.S;
    v.S = function (a, e) {
      if (
        ((jC = Wt()),
        typeof e == "object" &&
          e !== null &&
          typeof e.then == "function" &&
          AR(a, e),
        Us !== null)
      )
        for (var t = Ir; t !== null;) (SE(t, Us), (t = t.next));
      if (((t = a.types), t !== null)) {
        for (var o = Ir; o !== null;) (SE(o, t), (o = o.next));
        if (Zi !== 0) {
          ((o = Us), o === null && (o = Us = []));
          for (var A = 0; A < t.length; A++) {
            var i = t[A];
            o.indexOf(i) === -1 && o.push(i);
          }
        }
      }
      CE !== null && CE(a, e);
    };
    var Yi = Wo(null);
    function Ph() {
      var a = Yi.current;
      return a !== null ? a : ya.pooledCache;
    }
    function n0(a, e) {
      e === null ? Fa(Yi, Yi.current) : Fa(Yi, e.pool);
    }
    function yq() {
      var a = Ph();
      return a === null ? null : { parent: je._currentValue, pool: a };
    }
    var yr = Error(U(460)),
      Xh = Error(U(474)),
      tm = Error(U(542)),
      T0 = { then: function () {} };
    function ME(a) {
      return ((a = a.status), a === "fulfilled" || a === "rejected");
    }
    function Qq(a, e, t) {
      switch (
        ((t = a[t]),
        t === void 0 ? a.push(e) : t !== e && (e.then(Oo, Oo), (e = t)),
        e.status)
      ) {
        case "fulfilled":
          return e.value;
        case "rejected":
          throw (
            (a = e.reason),
            QE(a),
            a === void 0 && !("reason" in e) ? Error(U(600)) : a
          );
        default:
          if (typeof e.status == "string") e.then(Oo, Oo);
          else {
            if (((a = ya), a !== null && 100 < a.shellSuspendCounter))
              throw Error(U(482));
            ((a = e),
              (a.status = "pending"),
              a.then(
                function (o) {
                  if (e.status === "pending") {
                    var A = e;
                    ((A.status = "fulfilled"), (A.value = o));
                  }
                },
                function (o) {
                  if (e.status === "pending") {
                    var A = e;
                    ((A.status = "rejected"), (A.reason = o));
                  }
                },
              ));
          }
          switch (e.status) {
            case "fulfilled":
              return e.value;
            case "rejected":
              throw ((a = e.reason), QE(a), a);
          }
          throw ((Gi = e), yr);
      }
    }
    function Ri(a) {
      try {
        var e = a._init;
        return e(a._payload);
      } catch (t) {
        throw t !== null && typeof t == "object" && typeof t.then == "function"
          ? ((Gi = t), yr)
          : t;
      }
    }
    var Gi = null;
    function yE() {
      if (Gi === null) throw Error(U(459));
      var a = Gi;
      return ((Gi = null), a);
    }
    function QE(a) {
      if (a === yr || a === tm) throw Error(U(483));
    }
    var Ar = null,
      Js = 0;
    function jc(a) {
      var e = Js;
      return ((Js += 1), Ar === null && (Ar = []), Qq(Ar, a, e));
    }
    function GA(a, e) {
      ((e = e.props.ref), (a.ref = e !== void 0 ? e : null));
    }
    function vc(a, e) {
      throw e.$$typeof === G3
        ? Error(U(525))
        : ((a = Object.prototype.toString.call(e)),
          Error(
            U(
              31,
              a === "[object Object]"
                ? "object with keys {" + Object.keys(e).join(", ") + "}"
                : a,
            ),
          ));
    }
    function Uq(a) {
      function e(I, g) {
        if (a) {
          var d = I.deletions;
          d === null ? ((I.deletions = [g]), (I.flags |= 16)) : d.push(g);
        }
      }
      function t(I, g) {
        if (!a) return null;
        for (; g !== null;) (e(I, g), (g = g.sibling));
        return null;
      }
      function o(I) {
        for (var g = new Map(); I !== null;)
          (I.key === null ? g.set(I.index, I) : g.set(I.key, I),
            (I = I.sibling));
        return g;
      }
      function A(I, g) {
        return ((I = uA(I, g)), (I.index = 0), (I.sibling = null), I);
      }
      function i(I, g, d) {
        return (
          (I.index = d),
          a
            ? ((d = I.alternate),
              d !== null
                ? ((d = d.index), d < g ? ((I.flags |= 2), g) : d)
                : ((I.flags |= 134217730), g))
            : ((I.flags |= 1048576), g)
        );
      }
      function n(I) {
        return (a && I.alternate === null && (I.flags |= 134217730), I);
      }
      function r(I, g, d, q) {
        return g === null || g.tag !== 6
          ? ((g = of(d, I.mode, q)), (g.return = I), g)
          : ((g = A(g, d)), (g.return = I), g);
      }
      function s(I, g, d, q) {
        var M = d.type;
        return M === vn
          ? ((I = m(I, g, d.props.children, q, d.key)), GA(I, d), I)
          : g !== null &&
              (g.elementType === M ||
                (typeof M == "object" &&
                  M !== null &&
                  M.$$typeof === jA &&
                  Ri(M) === g.type))
            ? ((g = A(g, d.props)), GA(g, d), (g.return = I), g)
            : ((g = A0(d.type, d.key, d.props, null, I.mode, q)),
              GA(g, d),
              (g.return = I),
              g);
      }
      function l(I, g, d, q) {
        return g === null ||
          g.tag !== 4 ||
          g.stateNode.containerInfo !== d.containerInfo ||
          g.stateNode.implementation !== d.implementation
          ? ((g = Af(d, I.mode, q)), (g.return = I), g)
          : ((g = A(g, d.children || [])), (g.return = I), g);
      }
      function m(I, g, d, q, M) {
        return g === null || g.tag !== 7
          ? ((g = xi(d, I.mode, q, M)), (g.return = I), g)
          : ((g = A(g, d)), (g.return = I), g);
      }
      function f(I, g, d) {
        if (
          (typeof g == "string" && g !== "") ||
          typeof g == "number" ||
          typeof g == "bigint"
        )
          return ((g = of("" + g, I.mode, d)), (g.return = I), g);
        if (typeof g == "object" && g !== null) {
          switch (g.$$typeof) {
            case Fc:
              return (
                (d = A0(g.type, g.key, g.props, null, I.mode, d)),
                GA(d, g),
                (d.return = I),
                d
              );
            case Ms:
              return ((g = Af(g, I.mode, d)), (g.return = I), g);
            case jA:
              return ((g = Ri(g)), f(I, g, d));
          }
          if (ys(g) || ds(g))
            return ((g = xi(g, I.mode, d, null)), (g.return = I), g);
          if (typeof g.then == "function") return f(I, jc(g), d);
          if (g.$$typeof === bo) return f(I, Oc(I, g), d);
          vc(I, g);
        }
        return null;
      }
      function c(I, g, d, q) {
        var M = g !== null ? g.key : null;
        if (
          (typeof d == "string" && d !== "") ||
          typeof d == "number" ||
          typeof d == "bigint"
        )
          return M !== null ? null : r(I, g, "" + d, q);
        if (typeof d == "object" && d !== null) {
          switch (d.$$typeof) {
            case Fc:
              return d.key === M ? s(I, g, d, q) : null;
            case Ms:
              return d.key === M ? l(I, g, d, q) : null;
            case jA:
              return ((d = Ri(d)), c(I, g, d, q));
          }
          if (ys(d) || ds(d)) return M !== null ? null : m(I, g, d, q, null);
          if (typeof d.then == "function") return c(I, g, jc(d), q);
          if (d.$$typeof === bo) return c(I, g, Oc(I, d), q);
          vc(I, d);
        }
        return null;
      }
      function h(I, g, d, q, M) {
        if (
          (typeof q == "string" && q !== "") ||
          typeof q == "number" ||
          typeof q == "bigint"
        )
          return ((I = I.get(d) || null), r(g, I, "" + q, M));
        if (typeof q == "object" && q !== null) {
          switch (q.$$typeof) {
            case Fc:
              return (
                (I = I.get(q.key === null ? d : q.key) || null),
                s(g, I, q, M)
              );
            case Ms:
              return (
                (I = I.get(q.key === null ? d : q.key) || null),
                l(g, I, q, M)
              );
            case jA:
              return ((q = Ri(q)), h(I, g, d, q, M));
          }
          if (ys(q) || ds(q))
            return ((I = I.get(d) || null), m(g, I, q, M, null));
          if (typeof q.then == "function") return h(I, g, d, jc(q), M);
          if (q.$$typeof === bo) return h(I, g, d, Oc(g, q), M);
          vc(g, q);
        }
        return null;
      }
      function S(I, g, d, q) {
        for (
          var M = null, k = null, C = g, y = (g = 0), R = null;
          C !== null && y < d.length;
          y++
        ) {
          C.index > y ? ((R = C), (C = null)) : (R = C.sibling);
          var D = c(I, C, d[y], q);
          if (D === null) {
            C === null && (C = R);
            break;
          }
          (a && C && D.alternate === null && e(I, C),
            (g = i(D, g, y)),
            k === null ? (M = D) : (k.sibling = D),
            (k = D),
            (C = R));
        }
        if (y === d.length) return (t(I, C), X && cA(I, y), M);
        if (C === null) {
          for (; y < d.length; y++)
            ((C = f(I, d[y], q)),
              C !== null &&
                ((g = i(C, g, y)),
                k === null ? (M = C) : (k.sibling = C),
                (k = C)));
          return (X && cA(I, y), M);
        }
        for (C = o(C); y < d.length; y++)
          ((R = h(C, I, y, d[y], q)),
            R !== null &&
              (a &&
                ((D = R.alternate),
                D !== null && C.delete(D.key === null ? y : D.key)),
              (g = i(R, g, y)),
              k === null ? (M = R) : (k.sibling = R),
              (k = R)));
        return (
          a &&
            C.forEach(function (z) {
              return e(I, z);
            }),
          X && cA(I, y),
          M
        );
      }
      function E(I, g, d, q) {
        if (d == null) throw Error(U(151));
        for (
          var M = null, k = null, C = g, y = (g = 0), R = null, D = d.next();
          C !== null && !D.done;
          y++, D = d.next()
        ) {
          C.index > y ? ((R = C), (C = null)) : (R = C.sibling);
          var z = c(I, C, D.value, q);
          if (z === null) {
            C === null && (C = R);
            break;
          }
          (a && C && z.alternate === null && e(I, C),
            (g = i(z, g, y)),
            k === null ? (M = z) : (k.sibling = z),
            (k = z),
            (C = R));
        }
        if (D.done) return (t(I, C), X && cA(I, y), M);
        if (C === null) {
          for (; !D.done; y++, D = d.next())
            ((D = f(I, D.value, q)),
              D !== null &&
                ((g = i(D, g, y)),
                k === null ? (M = D) : (k.sibling = D),
                (k = D)));
          return (X && cA(I, y), M);
        }
        for (C = o(C); !D.done; y++, D = d.next())
          ((D = h(C, I, y, D.value, q)),
            D !== null &&
              (a &&
                ((R = D.alternate),
                R !== null && C.delete(R.key === null ? y : R.key)),
              (g = i(D, g, y)),
              k === null ? (M = D) : (k.sibling = D),
              (k = D)));
        return (
          a &&
            C.forEach(function (H) {
              return e(I, H);
            }),
          X && cA(I, y),
          M
        );
      }
      function V(I, g, d, q) {
        if (
          (typeof d == "object" &&
            d !== null &&
            d.type === vn &&
            d.key === null &&
            d.props.ref === void 0 &&
            (d = d.props.children),
          typeof d == "object" && d !== null)
        ) {
          switch (d.$$typeof) {
            case Fc:
              a: {
                for (var M = d.key; g !== null;) {
                  if (g.key === M) {
                    if (((M = d.type), M === vn)) {
                      if (g.tag === 7) {
                        (t(I, g.sibling),
                          (q = A(g, d.props.children)),
                          GA(q, d),
                          (q.return = I),
                          (I = q));
                        break a;
                      }
                    } else if (
                      g.elementType === M ||
                      (typeof M == "object" &&
                        M !== null &&
                        M.$$typeof === jA &&
                        Ri(M) === g.type)
                    ) {
                      (t(I, g.sibling),
                        (q = A(g, d.props)),
                        GA(q, d),
                        (q.return = I),
                        (I = q));
                      break a;
                    }
                    t(I, g);
                    break;
                  } else e(I, g);
                  g = g.sibling;
                }
                d.type === vn
                  ? ((q = xi(d.props.children, I.mode, q, d.key)),
                    GA(q, d),
                    (q.return = I),
                    (I = q))
                  : ((q = A0(d.type, d.key, d.props, null, I.mode, q)),
                    GA(q, d),
                    (q.return = I),
                    (I = q));
              }
              return n(I);
            case Ms:
              a: {
                for (M = d.key; g !== null;) {
                  if (g.key === M)
                    if (
                      g.tag === 4 &&
                      g.stateNode.containerInfo === d.containerInfo &&
                      g.stateNode.implementation === d.implementation
                    ) {
                      (t(I, g.sibling),
                        (q = A(g, d.children || [])),
                        (q.return = I),
                        (I = q));
                      break a;
                    } else {
                      t(I, g);
                      break;
                    }
                  else e(I, g);
                  g = g.sibling;
                }
                ((q = Af(d, I.mode, q)), (q.return = I), (I = q));
              }
              return n(I);
            case jA:
              return ((d = Ri(d)), V(I, g, d, q));
          }
          if (ys(d)) return S(I, g, d, q);
          if (ds(d)) {
            if (((M = ds(d)), typeof M != "function")) throw Error(U(150));
            return ((d = M.call(d)), E(I, g, d, q));
          }
          if (typeof d.then == "function") return V(I, g, jc(d), q);
          if (d.$$typeof === bo) return V(I, g, Oc(I, d), q);
          vc(I, d);
        }
        return (typeof d == "string" && d !== "") ||
          typeof d == "number" ||
          typeof d == "bigint"
          ? ((d = "" + d),
            g !== null && g.tag === 6
              ? (t(I, g.sibling), (q = A(g, d)), (q.return = I), (I = q))
              : (t(I, g), (q = of(d, I.mode, q)), (q.return = I), (I = q)),
            n(I))
          : t(I, g);
      }
      return function (I, g, d, q) {
        try {
          Js = 0;
          var M = V(I, g, d, q);
          return ((Ar = null), M);
        } catch (C) {
          if (C === yr || C === tm) throw C;
          var k = Ft(29, C, null, I.mode);
          return ((k.lanes = q), (k.return = I), k);
        }
      };
    }
    var Li = Uq(!0),
      Bq = Uq(!1),
      vA = !1;
    function _h(a) {
      a.updateQueue = {
        baseState: a.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null,
      };
    }
    function Hf(a, e) {
      ((a = a.updateQueue),
        e.updateQueue === a &&
          (e.updateQueue = {
            baseState: a.baseState,
            firstBaseUpdate: a.firstBaseUpdate,
            lastBaseUpdate: a.lastBaseUpdate,
            shared: a.shared,
            callbacks: null,
          }));
    }
    function $A(a) {
      return { lane: a, tag: 0, payload: null, callback: null, next: null };
    }
    function ai(a, e, t) {
      var o = a.updateQueue;
      if (o === null) return null;
      if (((o = o.shared), (ua & 2) !== 0)) {
        var A = o.pending;
        return (
          A === null ? (e.next = e) : ((e.next = A.next), (A.next = e)),
          (o.pending = e),
          (e = y0(a)),
          Vq(a, null, t),
          e
        );
      }
      return (am(a, o, e, t), y0(a));
    }
    function Fs(a, e, t) {
      if (
        ((e = e.updateQueue),
        e !== null && ((e = e.shared), (t & 4194048) !== 0))
      ) {
        var o = e.lanes;
        ((o &= a.pendingLanes), (t |= o), (e.lanes = t), LS(a, t));
      }
    }
    function rf(a, e) {
      var t = a.updateQueue,
        o = a.alternate;
      if (o !== null && ((o = o.updateQueue), t === o)) {
        var A = null,
          i = null;
        if (((t = t.firstBaseUpdate), t !== null)) {
          do {
            var n = {
              lane: t.lane,
              tag: t.tag,
              payload: t.payload,
              callback: null,
              next: null,
            };
            (i === null ? (A = i = n) : (i = i.next = n), (t = t.next));
          } while (t !== null);
          i === null ? (A = i = e) : (i = i.next = e);
        } else A = i = e;
        ((t = {
          baseState: o.baseState,
          firstBaseUpdate: A,
          lastBaseUpdate: i,
          shared: o.shared,
          callbacks: o.callbacks,
        }),
          (a.updateQueue = t));
        return;
      }
      ((a = t.lastBaseUpdate),
        a === null ? (t.firstBaseUpdate = e) : (a.next = e),
        (t.lastBaseUpdate = e));
    }
    var Wf = !1;
    function ws() {
      if (Wf) {
        var a = or;
        if (a !== null) throw a;
      }
    }
    function Ns(a, e, t, o) {
      Wf = !1;
      var A = a.updateQueue;
      vA = !1;
      var i = A.firstBaseUpdate,
        n = A.lastBaseUpdate,
        r = A.shared.pending;
      if (r !== null) {
        A.shared.pending = null;
        var s = r,
          l = s.next;
        ((s.next = null), n === null ? (i = l) : (n.next = l), (n = s));
        var m = a.alternate;
        m !== null &&
          ((m = m.updateQueue),
          (r = m.lastBaseUpdate),
          r !== n &&
            (r === null ? (m.firstBaseUpdate = l) : (r.next = l),
            (m.lastBaseUpdate = s)));
      }
      if (i !== null) {
        var f = A.baseState;
        ((n = 0), (m = l = s = null), (r = i));
        do {
          var c = r.lane & -536870913,
            h = c !== r.lane;
          if (h ? (oa & c) === c : (o & c) === c) {
            (c !== 0 && c === Zi && (Wf = !0),
              m !== null &&
                (m = m.next =
                  {
                    lane: 0,
                    tag: r.tag,
                    payload: r.payload,
                    callback: null,
                    next: null,
                  }));
            a: {
              var S = a,
                E = r;
              c = e;
              var V = t;
              switch (E.tag) {
                case 1:
                  if (((S = E.payload), typeof S == "function")) {
                    f = S.call(V, f, c);
                    break a;
                  }
                  f = S;
                  break a;
                case 3:
                  S.flags = (S.flags & -65537) | 128;
                case 0:
                  if (
                    ((S = E.payload),
                    (c = typeof S == "function" ? S.call(V, f, c) : S),
                    c == null)
                  )
                    break a;
                  f = Qa({}, f, c);
                  break a;
                case 2:
                  vA = !0;
              }
            }
            ((c = r.callback),
              c !== null &&
                ((a.flags |= 64),
                h && (a.flags |= 8192),
                (h = A.callbacks),
                h === null ? (A.callbacks = [c]) : h.push(c)));
          } else
            ((h = {
              lane: c,
              tag: r.tag,
              payload: r.payload,
              callback: r.callback,
              next: null,
            }),
              m === null ? ((l = m = h), (s = f)) : (m = m.next = h),
              (n |= c));
          if (((r = r.next), r === null)) {
            if (((r = A.shared.pending), r === null)) break;
            ((h = r),
              (r = h.next),
              (h.next = null),
              (A.lastBaseUpdate = h),
              (A.shared.pending = null));
          }
        } while (!0);
        (m === null && (s = f),
          (A.baseState = s),
          (A.firstBaseUpdate = l),
          (A.lastBaseUpdate = m),
          i === null && (A.shared.lanes = 0),
          (mi |= n),
          (a.lanes = n),
          (a.memoizedState = f));
      }
    }
    function Tq(a, e) {
      if (typeof a != "function") throw Error(U(191, a));
      a.call(e);
    }
    function Dq(a, e) {
      var t = a.callbacks;
      if (t !== null)
        for (a.callbacks = null, a = 0; a < t.length; a++) Tq(t[a], e);
    }
    var li = Wo(null),
      D0 = Wo(0);
    function UE(a, e) {
      ((a = VA), Fa(D0, a), Fa(li, e), (VA = a | e.baseLanes));
    }
    function Jf() {
      (Fa(D0, VA), Fa(li, li.current));
    }
    function $h() {
      ((VA = D0.current), nt(li), nt(D0));
    }
    var lt = Wo(null),
      gt = null;
    function ei(a) {
      var e = a.alternate;
      (Fa(rt, rt.current & 1),
        Fa(lt, a),
        gt === null &&
          (e === null || li.current !== null || e.memoizedState !== null) &&
          (gt = a));
    }
    function zf(a) {
      (Fa(rt, rt.current), Fa(lt, a), gt === null && (gt = a));
    }
    function kq(a) {
      a.tag === 22
        ? (Fa(rt, rt.current), Fa(lt, a), gt === null && (gt = a))
        : ti();
    }
    function ti() {
      (Fa(rt, rt.current), Fa(lt, lt.current));
    }
    function Zt(a) {
      (nt(lt), gt === a && (gt = null), nt(rt));
    }
    var rt = Wo(0);
    function zs(a, e) {
      (Fa(lt, lt.current), Fa(rt, e));
    }
    function ag(a) {
      (nt(rt), nt(lt), gt === a && (gt = null));
    }
    function k0(a) {
      for (var e = a; e !== null;) {
        if (e.tag === 13) {
          var t = e.memoizedState;
          if (t !== null && ((t = t.dehydrated), t === null || Th(t) || Ug(t)))
            return e;
        } else if (
          e.tag === 19 &&
          e.memoizedProps.revealOrder !== "independent"
        ) {
          if ((e.flags & 128) !== 0) return e;
        } else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === a) break;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === a) return null;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
      return null;
    }
    var gA = 0,
      W = null,
      qa = null,
      Oe = null,
      R0 = !1,
      ir = !1,
      Hi = !1,
      F0 = 0,
      Ps = 0,
      nr = null,
      nR = 0;
    function Wa() {
      throw Error(U(321));
    }
    function eg(a, e) {
      if (e === null) return !1;
      for (var t = 0; t < e.length && t < a.length; t++)
        if (!Xt(a[t], e[t])) return !1;
      return !0;
    }
    function tg(a, e, t, o, A, i) {
      return (
        (gA = i),
        (W = e),
        (e.memoizedState = null),
        (e.updateQueue = null),
        (e.lanes = 0),
        (v.H = a === null || a.memoizedState === null ? sC : lC),
        (Hi = !1),
        (i = t(o, A)),
        (Hi = !1),
        ir && (i = Fq(e, t, o, A)),
        Rq(a),
        i
      );
    }
    function Rq(a) {
      v.H = w0;
      var e = qa !== null && qa.next !== null;
      if (((gA = 0), (Oe = qa = W = null), (R0 = !1), (Ps = 0), (nr = null), e))
        throw Error(U(300));
      a === null ||
        ve ||
        ((a = a.dependencies), a !== null && B0(a) && (ve = !0));
    }
    function Fq(a, e, t, o) {
      W = a;
      var A = 0;
      do {
        if ((ir && (nr = null), (Ps = 0), (ir = !1), 25 <= A))
          throw Error(U(301));
        if (((A += 1), (Oe = qa = null), a.updateQueue != null)) {
          var i = a.updateQueue;
          ((i.lastEffect = null),
            (i.events = null),
            (i.stores = null),
            i.memoCache != null && (i.memoCache.index = 0));
        }
        ((v.H = fR), (i = e(t, o)));
      } while (ir);
      return i;
    }
    function rR() {
      var a = v.H,
        e = a.useState()[0];
      return (
        (e = typeof e.then == "function" ? ml(e) : e),
        (a = a.useState()[0]),
        (qa !== null ? qa.memoizedState : null) !== a && (W.flags |= 1024),
        e
      );
    }
    function og() {
      var a = F0 !== 0;
      return ((F0 = 0), a);
    }
    function Ag(a, e, t) {
      ((e.updateQueue = a.updateQueue), (e.flags &= -2053), (a.lanes &= ~t));
    }
    function ig(a) {
      if (R0) {
        for (a = a.memoizedState; a !== null;) {
          var e = a.queue;
          (e !== null && (e.pending = null), (a = a.next));
        }
        R0 = !1;
      }
      ((gA = 0), (Oe = qa = W = null), (ir = !1), (Ps = F0 = 0), (nr = null));
    }
    function Ct() {
      var a = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null,
      };
      return (
        Oe === null ? (W.memoizedState = Oe = a) : (Oe = Oe.next = a),
        Oe
      );
    }
    function _a() {
      if (qa === null) {
        var a = W.alternate;
        a = a !== null ? a.memoizedState : null;
      } else a = qa.next;
      var e = Oe === null ? W.memoizedState : Oe.next;
      if (e !== null) ((Oe = e), (qa = a));
      else {
        if (a === null)
          throw W.alternate === null ? Error(U(467)) : Error(U(310));
        ((qa = a),
          (a = {
            memoizedState: qa.memoizedState,
            baseState: qa.baseState,
            baseQueue: qa.baseQueue,
            queue: qa.queue,
            next: null,
          }),
          Oe === null ? (W.memoizedState = Oe = a) : (Oe = Oe.next = a));
      }
      return Oe;
    }
    function om() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function ml(a) {
      var e = Ps;
      return (
        (Ps += 1),
        nr === null && (nr = []),
        (a = Qq(nr, a, e)),
        (e = W),
        (Oe === null ? e.memoizedState : Oe.next) === null &&
          ((e = e.alternate),
          (v.H = e === null || e.memoizedState === null ? sC : lC)),
        a
      );
    }
    function Am(a) {
      if (a !== null && typeof a == "object") {
        if (typeof a.then == "function") return ml(a);
        if (a.$$typeof === j3) return;
        if (a.$$typeof === bo) return it(a);
      }
      throw Error(U(438, String(a)));
    }
    function ng(a) {
      var e = null,
        t = W.updateQueue;
      if ((t !== null && (e = t.memoCache), e == null)) {
        var o = W.alternate;
        o !== null &&
          ((o = o.updateQueue),
          o !== null &&
            ((o = o.memoCache),
            o != null &&
              (e = {
                data: o.data.map(function (A) {
                  return A.slice();
                }),
                index: 0,
              })));
      }
      if (
        (e == null && (e = { data: [], index: 0 }),
        t === null && ((t = om()), (W.updateQueue = t)),
        (t.memoCache = e),
        (t = e.data[e.index]),
        t === void 0)
      )
        for (t = e.data[e.index] = Array(a), o = 0; o < a; o++) t[o] = O3;
      return (e.index++, t);
    }
    function IA(a, e) {
      return typeof e == "function" ? e(a) : e;
    }
    function r0(a) {
      var e = _a();
      return rg(e, qa, a);
    }
    function rg(a, e, t) {
      var o = a.queue;
      if (o === null) throw Error(U(311));
      o.lastRenderedReducer = t;
      var A = a.baseQueue,
        i = o.pending;
      if (i !== null) {
        if (A !== null) {
          var n = A.next;
          ((A.next = i.next), (i.next = n));
        }
        ((e.baseQueue = A = i), (o.pending = null));
      }
      if (((i = a.baseState), A === null)) a.memoizedState = i;
      else {
        e = A.next;
        var r = (n = null),
          s = null,
          l = e,
          m = !1;
        do {
          var f = l.lane & -536870913;
          if (f !== l.lane ? (oa & f) === f : (gA & f) === f) {
            var c = l.revertLane;
            if (c === 0)
              (s !== null &&
                (s = s.next =
                  {
                    lane: 0,
                    revertLane: 0,
                    gesture: null,
                    action: l.action,
                    hasEagerState: l.hasEagerState,
                    eagerState: l.eagerState,
                    next: null,
                  }),
                f === Zi && (m = !0));
            else if ((gA & c) === c) {
              ((l = l.next), c === Zi && (m = !0));
              continue;
            } else
              ((f = {
                lane: 0,
                revertLane: l.revertLane,
                gesture: null,
                action: l.action,
                hasEagerState: l.hasEagerState,
                eagerState: l.eagerState,
                next: null,
              }),
                s === null ? ((r = s = f), (n = i)) : (s = s.next = f),
                (W.lanes |= c),
                (mi |= c));
            ((f = l.action),
              Hi && t(i, f),
              (i = l.hasEagerState ? l.eagerState : t(i, f)));
          } else
            ((c = {
              lane: f,
              revertLane: l.revertLane,
              gesture: l.gesture,
              action: l.action,
              hasEagerState: l.hasEagerState,
              eagerState: l.eagerState,
              next: null,
            }),
              s === null ? ((r = s = c), (n = i)) : (s = s.next = c),
              (W.lanes |= f),
              (mi |= f));
          l = l.next;
        } while (l !== null && l !== e);
        if (
          (s === null ? (n = i) : (s.next = r),
          !Xt(i, a.memoizedState) && ((ve = !0), m && ((t = or), t !== null)))
        )
          throw t;
        ((a.memoizedState = i),
          (a.baseState = n),
          (a.baseQueue = s),
          (o.lastRenderedState = i));
      }
      return (A === null && (o.lanes = 0), [a.memoizedState, o.dispatch]);
    }
    function sf(a) {
      var e = _a(),
        t = e.queue;
      if (t === null) throw Error(U(311));
      t.lastRenderedReducer = a;
      var o = t.dispatch,
        A = t.pending,
        i = e.memoizedState;
      if (A !== null) {
        t.pending = null;
        var n = (A = A.next);
        do ((i = a(i, n.action)), (n = n.next));
        while (n !== A);
        (Xt(i, e.memoizedState) || (ve = !0),
          (e.memoizedState = i),
          e.baseQueue === null && (e.baseState = i),
          (t.lastRenderedState = i));
      }
      return [i, o];
    }
    function wq(a, e, t) {
      var o = W,
        A = _a(),
        i = X;
      if (i) {
        if (t === void 0) throw Error(U(407));
        t = t();
      } else t = e();
      var n = !Xt((qa || A).memoizedState, t);
      if (
        (n && ((A.memoizedState = t), (ve = !0)),
        (A = A.queue),
        sg(xq.bind(null, o, A, a), [a]),
        (a =
          A.getSnapshot !== e ||
          n ||
          (Oe !== null && (Oe.memoizedState.tag & 1) !== 0)),
        pr(a ? 9 : 8, { destroy: void 0 }, Kq.bind(null, o, A, t, e), null),
        a)
      ) {
        if (((o.flags |= 2048), ya === null)) throw Error(U(349));
        i || (gA & 127) !== 0 || Nq(o, e, t);
      }
      return t;
    }
    function Nq(a, e, t) {
      ((a.flags |= 16384),
        (a = { getSnapshot: e, value: t }),
        (e = W.updateQueue),
        e === null
          ? ((e = om()), (W.updateQueue = e), (e.stores = [a]))
          : ((t = e.stores), t === null ? (e.stores = [a]) : t.push(a)));
    }
    function Kq(a, e, t, o) {
      ((e.value = t), (e.getSnapshot = o), Yq(e) && Gq(a));
    }
    function xq(a, e, t) {
      return t(function () {
        Yq(e) && Gq(a);
      });
    }
    function Yq(a) {
      var e = a.getSnapshot;
      a = a.value;
      try {
        var t = e();
        return !Xt(a, t);
      } catch {
        return !0;
      }
    }
    function Gq(a) {
      var e = _i(a, 2);
      e !== null && wt(e, a, 2);
    }
    function Pf(a) {
      var e = Ct();
      if (typeof a == "function") {
        var t = a;
        if (((a = t()), Hi)) {
          LA(!0);
          try {
            t();
          } finally {
            LA(!1);
          }
        }
      }
      return (
        (e.memoizedState = e.baseState = a),
        (e.queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: IA,
          lastRenderedState: a,
        }),
        e
      );
    }
    function bq(a, e, t, o) {
      return ((a.baseState = t), rg(a, qa, typeof o == "function" ? o : IA));
    }
    function sR(a, e, t, o, A) {
      if (nm(a)) throw Error(U(485));
      if (((a = e.action), a !== null)) {
        var i = {
          payload: A,
          action: a,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function (n) {
            i.listeners.push(n);
          },
        };
        (v.T !== null ? t(!0) : (i.isTransition = !1),
          o(i),
          (t = e.pending),
          t === null
            ? ((i.next = e.pending = i), Oq(e, i))
            : ((i.next = t.next), (e.pending = t.next = i)));
      }
    }
    function Oq(a, e) {
      var t = e.action,
        o = e.payload,
        A = a.state;
      if (e.isTransition) {
        var i = v.T,
          n = {};
        ((n.types = i !== null ? i.types : null), (v.T = n));
        try {
          var r = t(A, o),
            s = v.S;
          (s !== null && s(n, r), BE(a, e, r));
        } catch (l) {
          Xf(a, e, l);
        } finally {
          (i !== null && n.types !== null && (i.types = n.types), (v.T = i));
        }
      } else
        try {
          ((i = t(A, o)), BE(a, e, i));
        } catch (l) {
          Xf(a, e, l);
        }
    }
    function BE(a, e, t) {
      t !== null && typeof t == "object" && typeof t.then == "function"
        ? t.then(
            function (o) {
              TE(a, e, o);
            },
            function (o) {
              return Xf(a, e, o);
            },
          )
        : TE(a, e, t);
    }
    function TE(a, e, t) {
      ((e.status = "fulfilled"),
        (e.value = t),
        jq(e),
        (a.state = t),
        (e = a.pending),
        e !== null &&
          ((t = e.next),
          t === e
            ? (a.pending = null)
            : ((t = t.next), (e.next = t), Oq(a, t))));
    }
    function Xf(a, e, t) {
      var o = a.pending;
      if (((a.pending = null), o !== null)) {
        o = o.next;
        do ((e.status = "rejected"), (e.reason = t), jq(e), (e = e.next));
        while (e !== o);
      }
      a.action = null;
    }
    function jq(a) {
      a = a.listeners;
      for (var e = 0; e < a.length; e++) (0, a[e])();
    }
    function vq(a, e) {
      return e;
    }
    function DE(a, e) {
      if (X) {
        var t = ya.formState;
        if (t !== null) {
          a: {
            var o = W;
            if (X) {
              if (Ra) {
                e: {
                  for (var A = Ra, i = co; A.nodeType !== 8;) {
                    if (!i) {
                      A = null;
                      break e;
                    }
                    if (((A = mo(A.nextSibling)), A === null)) {
                      A = null;
                      break e;
                    }
                  }
                  ((i = A.data), (A = i === "F!" || i === "F" ? A : null));
                }
                if (A) {
                  ((Ra = mo(A.nextSibling)), (o = A.data === "F!"));
                  break a;
                }
              }
              si(o);
            }
            o = !1;
          }
          o && (e = t[0]);
        }
      }
      return (
        (t = Ct()),
        (t.memoizedState = t.baseState = e),
        (o = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: vq,
          lastRenderedState: e,
        }),
        (t.queue = o),
        (t = iC.bind(null, W, o)),
        (o.dispatch = t),
        (o = Pf(!1)),
        (i = ug.bind(null, W, !1, o.queue)),
        (o = Ct()),
        (A = { state: e, dispatch: null, action: a, pending: null }),
        (o.queue = A),
        (t = sR.bind(null, W, A, i, t)),
        (A.dispatch = t),
        (o.memoizedState = a),
        [e, t, !1]
      );
    }
    function kE(a) {
      var e = _a();
      return Zq(e, qa, a);
    }
    function Zq(a, e, t) {
      if (
        ((e = rg(a, e, vq)[0]),
        (a = r0(IA)[0]),
        typeof e == "object" && e !== null && typeof e.then == "function")
      )
        try {
          var o = ml(e);
        } catch (n) {
          throw n === yr ? tm : n;
        }
      else o = e;
      e = _a();
      var A = e.queue,
        i = A.dispatch;
      return (
        t !== e.memoizedState &&
          ((W.flags |= 2048),
          pr(9, { destroy: void 0 }, lR.bind(null, A, t), null)),
        [o, i, a]
      );
    }
    function lR(a, e) {
      a.action = e;
    }
    function RE(a) {
      var e = _a(),
        t = qa;
      if (t !== null) return Zq(e, t, a);
      (_a(), (e = e.memoizedState), (t = _a()));
      var o = t.queue.dispatch;
      return ((t.memoizedState = a), [e, o, !1]);
    }
    function pr(a, e, t, o) {
      return (
        (a = { tag: a, create: t, deps: o, inst: e, next: null }),
        (e = W.updateQueue),
        e === null && ((e = om()), (W.updateQueue = e)),
        (t = e.lastEffect),
        t === null
          ? (e.lastEffect = a.next = a)
          : ((o = t.next), (t.next = a), (a.next = o), (e.lastEffect = a)),
        a
      );
    }
    function Lq() {
      return _a().memoizedState;
    }
    function s0(a, e, t, o) {
      var A = Ct();
      ((W.flags |= a),
        (A.memoizedState = pr(
          1 | e,
          { destroy: void 0 },
          t,
          o === void 0 ? null : o,
        )));
    }
    function im(a, e, t, o) {
      var A = _a();
      o = o === void 0 ? null : o;
      var i = A.memoizedState.inst;
      qa !== null && o !== null && eg(o, qa.memoizedState.deps)
        ? (A.memoizedState = pr(e, i, t, o))
        : ((W.flags |= a), (A.memoizedState = pr(1 | e, i, t, o)));
    }
    function FE(a, e) {
      s0(8390656, 8, a, e);
    }
    function sg(a, e) {
      im(2048, 8, a, e);
    }
    function cR(a) {
      W.flags |= 4;
      var e = W.updateQueue;
      if (e === null) ((e = om()), (W.updateQueue = e), (e.events = [a]));
      else {
        var t = e.events;
        t === null ? (e.events = [a]) : t.push(a);
      }
    }
    function Hq(a) {
      var e = _a().memoizedState;
      return (
        cR({ ref: e, nextImpl: a }),
        function () {
          if ((ua & 2) !== 0) throw Error(U(440));
          return e.impl.apply(void 0, arguments);
        }
      );
    }
    function Wq(a, e) {
      return im(4, 2, a, e);
    }
    function Jq(a, e) {
      return im(4, 4, a, e);
    }
    function zq(a, e) {
      if (typeof e == "function") {
        a = a();
        var t = e(a);
        return function () {
          typeof t == "function" ? t() : e(null);
        };
      }
      if (e != null)
        return (
          (a = a()),
          (e.current = a),
          function () {
            e.current = null;
          }
        );
    }
    function Pq(a, e, t) {
      ((t = t != null ? t.concat([a]) : null),
        im(4, 4, zq.bind(null, e, a), t));
    }
    function lg() {}
    function Xq(a, e) {
      var t = _a();
      e = e === void 0 ? null : e;
      var o = t.memoizedState;
      return e !== null && eg(e, o[1]) ? o[0] : ((t.memoizedState = [a, e]), a);
    }
    function _q(a, e) {
      var t = _a();
      e = e === void 0 ? null : e;
      var o = t.memoizedState;
      if (e !== null && eg(e, o[1])) return o[0];
      if (((o = a()), Hi)) {
        LA(!0);
        try {
          a();
        } finally {
          LA(!1);
        }
      }
      return ((t.memoizedState = [o, e]), o);
    }
    function cg(a, e, t) {
      return t === void 0 || ((gA & 1073741824) !== 0 && (oa & 261930) === 0)
        ? (a.memoizedState = e)
        : ((a.memoizedState = t), (a = ZC()), (W.lanes |= a), (mi |= a), t);
    }
    function $q(a, e, t, o) {
      return Xt(t, e)
        ? t
        : li.current !== null
          ? ((a = cg(a, t, o)), Xt(a, e) || (ve = !0), a)
          : (gA & 106) === 0 || ((gA & 1073741824) !== 0 && (oa & 261930) === 0)
            ? ((ve = !0), (a.memoizedState = t))
            : ((a = ZC()), (W.lanes |= a), (mi |= a), e);
    }
    function aC(a, e, t, o, A) {
      var i = pa.p;
      pa.p = i !== 0 && 8 > i ? i : 8;
      var n = v.T,
        r = {};
      ((r.types = n !== null ? n.types : null), (v.T = r), ug(a, !1, e, t));
      try {
        var s = A(),
          l = v.S;
        if (
          (l !== null && l(r, s),
          s !== null && typeof s == "object" && typeof s.then == "function")
        ) {
          var m = iR(s, o);
          Ks(a, e, m, Pt(a));
        } else Ks(a, e, o, Pt(a));
      } catch (f) {
        Ks(a, e, { then: function () {}, status: "rejected", reason: f }, Pt());
      } finally {
        ((pa.p = i),
          n !== null && r.types !== null && (n.types = r.types),
          (v.T = n));
      }
    }
    function mR() {}
    function _f(a, e, t, o) {
      if (a.tag !== 5) throw Error(U(476));
      var A = eC(a).queue;
      aC(
        a,
        A,
        e,
        Ki,
        t === null
          ? mR
          : function () {
              return (tC(a), t(o));
            },
      );
    }
    function eC(a) {
      var e = a.memoizedState;
      if (e !== null) return e;
      e = {
        memoizedState: Ki,
        baseState: Ki,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: IA,
          lastRenderedState: Ki,
        },
        next: null,
      };
      var t = {};
      return (
        (e.next = {
          memoizedState: t,
          baseState: t,
          baseQueue: null,
          queue: {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: IA,
            lastRenderedState: t,
          },
          next: null,
        }),
        (a.memoizedState = e),
        (a = a.alternate),
        a !== null && (a.memoizedState = e),
        e
      );
    }
    function tC(a) {
      var e = eC(a);
      (e.next === null && (e = a.alternate.memoizedState),
        Ks(a, e.next.queue, {}, Pt()));
    }
    function mg() {
      return it(Er);
    }
    function oC() {
      return _a().memoizedState;
    }
    function AC() {
      return _a().memoizedState;
    }
    function uR(a) {
      for (var e = a.return; e !== null;) {
        switch (e.tag) {
          case 24:
          case 3:
            var t = Pt();
            a = $A(t);
            var o = ai(e, a, t);
            (o !== null && (wt(o, e, t), Fs(o, e, t)),
              (e = { cache: zh() }),
              (a.payload = e));
            return;
        }
        e = e.return;
      }
    }
    function pR(a, e, t) {
      var o = Pt();
      ((t = {
        lane: o,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
        nm(a)
          ? nC(e, t)
          : ((t = Hh(a, e, t, o)), t !== null && (wt(t, a, o), rC(t, e, o))));
    }
    function iC(a, e, t) {
      var o = Pt();
      Ks(a, e, t, o);
    }
    function Ks(a, e, t, o) {
      var A = {
        lane: o,
        revertLane: 0,
        gesture: null,
        action: t,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
      if (nm(a)) nC(e, A);
      else {
        var i = a.alternate;
        if (
          a.lanes === 0 &&
          (i === null || i.lanes === 0) &&
          ((i = e.lastRenderedReducer), i !== null)
        )
          try {
            var n = e.lastRenderedState,
              r = i(n, t);
            if (((A.hasEagerState = !0), (A.eagerState = r), Xt(r, n)))
              return (am(a, e, A, 0), ya === null && $0(), !1);
          } catch {}
        if (((t = Hh(a, e, A, o)), t !== null))
          return (wt(t, a, o), rC(t, e, o), !0);
      }
      return !1;
    }
    function ug(a, e, t, o) {
      if (
        ((o = {
          lane: 2,
          revertLane: Cg(),
          gesture: null,
          action: o,
          hasEagerState: !1,
          eagerState: null,
          next: null,
        }),
        nm(a))
      ) {
        if (e) throw Error(U(479));
      } else ((e = Hh(a, t, o, 2)), e !== null && wt(e, a, 2));
    }
    function nm(a) {
      var e = a.alternate;
      return a === W || (e !== null && e === W);
    }
    function nC(a, e) {
      ir = R0 = !0;
      var t = a.pending;
      (t === null ? (e.next = e) : ((e.next = t.next), (t.next = e)),
        (a.pending = e));
    }
    function rC(a, e, t) {
      if ((t & 4194048) !== 0) {
        var o = e.lanes;
        ((o &= a.pendingLanes), (t |= o), (e.lanes = t), LS(a, t));
      }
    }
    var w0 = {
        readContext: it,
        use: Am,
        useCallback: Wa,
        useContext: Wa,
        useEffect: Wa,
        useImperativeHandle: Wa,
        useLayoutEffect: Wa,
        useInsertionEffect: Wa,
        useMemo: Wa,
        useReducer: Wa,
        useRef: Wa,
        useState: Wa,
        useDebugValue: Wa,
        useDeferredValue: Wa,
        useTransition: Wa,
        useSyncExternalStore: Wa,
        useId: Wa,
        useHostTransitionStatus: Wa,
        useFormState: Wa,
        useActionState: Wa,
        useOptimistic: Wa,
        useMemoCache: Wa,
        useCacheRefresh: Wa,
        useEffectEvent: Wa,
      },
      sC = {
        readContext: it,
        use: Am,
        useCallback: function (a, e) {
          return ((Ct().memoizedState = [a, e === void 0 ? null : e]), a);
        },
        useContext: it,
        useEffect: FE,
        useImperativeHandle: function (a, e, t) {
          ((t = t != null ? t.concat([a]) : null),
            s0(4194308, 4, zq.bind(null, e, a), t));
        },
        useLayoutEffect: function (a, e) {
          return s0(4194308, 4, a, e);
        },
        useInsertionEffect: function (a, e) {
          s0(4, 2, a, e);
        },
        useMemo: function (a, e) {
          var t = Ct();
          e = e === void 0 ? null : e;
          var o = a();
          if (Hi) {
            LA(!0);
            try {
              a();
            } finally {
              LA(!1);
            }
          }
          return ((t.memoizedState = [o, e]), o);
        },
        useReducer: function (a, e, t) {
          var o = Ct();
          if (t !== void 0) {
            var A = t(e);
            if (Hi) {
              LA(!0);
              try {
                t(e);
              } finally {
                LA(!1);
              }
            }
          } else A = e;
          return (
            (o.memoizedState = o.baseState = A),
            (a = {
              pending: null,
              lanes: 0,
              dispatch: null,
              lastRenderedReducer: a,
              lastRenderedState: A,
            }),
            (o.queue = a),
            (a = a.dispatch = pR.bind(null, W, a)),
            [o.memoizedState, a]
          );
        },
        useRef: function (a) {
          var e = Ct();
          return ((a = { current: a }), (e.memoizedState = a));
        },
        useState: function (a) {
          a = Pf(a);
          var e = a.queue,
            t = iC.bind(null, W, e);
          return ((e.dispatch = t), [a.memoizedState, t]);
        },
        useDebugValue: lg,
        useDeferredValue: function (a, e) {
          var t = Ct();
          return cg(t, a, e);
        },
        useTransition: function () {
          var a = Pf(!1);
          return (
            (a = aC.bind(null, W, a.queue, !0, !1)),
            (Ct().memoizedState = a),
            [!1, a]
          );
        },
        useSyncExternalStore: function (a, e, t) {
          var o = W,
            A = Ct();
          if (X) {
            if (t === void 0) throw Error(U(407));
            t = t();
          } else {
            if (((t = e()), ya === null)) throw Error(U(349));
            (oa & 127) !== 0 || Nq(o, e, t);
          }
          A.memoizedState = t;
          var i = { value: t, getSnapshot: e };
          return (
            (A.queue = i),
            FE(xq.bind(null, o, i, a), [a]),
            (o.flags |= 2048),
            pr(9, { destroy: void 0 }, Kq.bind(null, o, i, t, e), null),
            t
          );
        },
        useId: function () {
          var a = Ct(),
            e = ya.identifierPrefix;
          if (X) {
            var t = vo,
              o = jo;
            ((t = (o & ~(1 << (32 - zt(o) - 1))).toString(32) + t),
              (e = "_" + e + "R_" + t),
              (t = F0++),
              0 < t && (e += "H" + t.toString(32)),
              (e += "_"));
          } else ((t = nR++), (e = "_" + e + "r_" + t.toString(32) + "_"));
          return (a.memoizedState = e);
        },
        useHostTransitionStatus: mg,
        useFormState: DE,
        useActionState: DE,
        useOptimistic: function (a) {
          var e = Ct();
          e.memoizedState = e.baseState = a;
          var t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: null,
            lastRenderedState: null,
          };
          return (
            (e.queue = t),
            (e = ug.bind(null, W, !0, t)),
            (t.dispatch = e),
            [a, e]
          );
        },
        useMemoCache: ng,
        useCacheRefresh: function () {
          return (Ct().memoizedState = uR.bind(null, W));
        },
        useEffectEvent: function (a) {
          var e = Ct(),
            t = { impl: a };
          return (
            (e.memoizedState = t),
            function () {
              if ((ua & 2) !== 0) throw Error(U(440));
              return t.impl.apply(void 0, arguments);
            }
          );
        },
      },
      lC = {
        readContext: it,
        use: Am,
        useCallback: Xq,
        useContext: it,
        useEffect: sg,
        useImperativeHandle: Pq,
        useInsertionEffect: Wq,
        useLayoutEffect: Jq,
        useMemo: _q,
        useReducer: r0,
        useRef: Lq,
        useState: function () {
          return r0(IA);
        },
        useDebugValue: lg,
        useDeferredValue: function (a, e) {
          var t = _a();
          return $q(t, qa.memoizedState, a, e);
        },
        useTransition: function () {
          var a = r0(IA)[0],
            e = _a().memoizedState;
          return [typeof a == "boolean" ? a : ml(a), e];
        },
        useSyncExternalStore: wq,
        useId: oC,
        useHostTransitionStatus: mg,
        useFormState: kE,
        useActionState: kE,
        useOptimistic: function (a, e) {
          var t = _a();
          return bq(t, qa, a, e);
        },
        useMemoCache: ng,
        useCacheRefresh: AC,
        useEffectEvent: Hq,
      },
      fR = {
        readContext: it,
        use: Am,
        useCallback: Xq,
        useContext: it,
        useEffect: sg,
        useImperativeHandle: Pq,
        useInsertionEffect: Wq,
        useLayoutEffect: Jq,
        useMemo: _q,
        useReducer: sf,
        useRef: Lq,
        useState: function () {
          return sf(IA);
        },
        useDebugValue: lg,
        useDeferredValue: function (a, e) {
          var t = _a();
          return qa === null ? cg(t, a, e) : $q(t, qa.memoizedState, a, e);
        },
        useTransition: function () {
          var a = sf(IA)[0],
            e = _a().memoizedState;
          return [typeof a == "boolean" ? a : ml(a), e];
        },
        useSyncExternalStore: wq,
        useId: oC,
        useHostTransitionStatus: mg,
        useFormState: RE,
        useActionState: RE,
        useOptimistic: function (a, e) {
          var t = _a();
          return qa !== null
            ? bq(t, qa, a, e)
            : ((t.baseState = a), [a, t.queue.dispatch]);
        },
        useMemoCache: ng,
        useCacheRefresh: AC,
        useEffectEvent: Hq,
      };
    function lf(a, e, t, o) {
      ((e = a.memoizedState),
        (t = t(o, e)),
        (t = t == null ? e : Qa({}, e, t)),
        (a.memoizedState = t),
        a.lanes === 0 && (a.updateQueue.baseState = t));
    }
    var $f = {
      enqueueSetState: function (a, e, t) {
        a = a._reactInternals;
        var o = Pt(),
          A = $A(o);
        ((A.payload = e),
          t != null && (A.callback = t),
          (e = ai(a, A, o)),
          e !== null && (wt(e, a, o), Fs(e, a, o)));
      },
      enqueueReplaceState: function (a, e, t) {
        a = a._reactInternals;
        var o = Pt(),
          A = $A(o);
        ((A.tag = 1),
          (A.payload = e),
          t != null && (A.callback = t),
          (e = ai(a, A, o)),
          e !== null && (wt(e, a, o), Fs(e, a, o)));
      },
      enqueueForceUpdate: function (a, e) {
        a = a._reactInternals;
        var t = Pt(),
          o = $A(t);
        ((o.tag = 2),
          e != null && (o.callback = e),
          (e = ai(a, o, t)),
          e !== null && (wt(e, a, t), Fs(e, a, t)));
      },
    };
    function wE(a, e, t, o, A, i, n) {
      return (
        (a = a.stateNode),
        typeof a.shouldComponentUpdate == "function"
          ? a.shouldComponentUpdate(o, i, n)
          : e.prototype && e.prototype.isPureReactComponent
            ? !Ls(t, o) || !Ls(A, i)
            : !0
      );
    }
    function NE(a, e, t, o) {
      ((a = e.state),
        typeof e.componentWillReceiveProps == "function" &&
          e.componentWillReceiveProps(t, o),
        typeof e.UNSAFE_componentWillReceiveProps == "function" &&
          e.UNSAFE_componentWillReceiveProps(t, o),
        e.state !== a && $f.enqueueReplaceState(e, e.state, null));
    }
    function Wi(a, e) {
      var t = e;
      if ("ref" in e) {
        t = {};
        for (var o in e) o !== "ref" && (t[o] = e[o]);
      }
      if ((a = a.defaultProps)) {
        t === e && (t = Qa({}, t));
        for (var A in a) t[A] === void 0 && (t[A] = a[A]);
      }
      return t;
    }
    function cC(a) {
      M0(a);
    }
    function mC(a) {
      console.error(a);
    }
    function uC(a) {
      M0(a);
    }
    function N0(a, e) {
      try {
        var t = a.onUncaughtError;
        t(e.value, { componentStack: e.stack });
      } catch (o) {
        setTimeout(function () {
          throw o;
        });
      }
    }
    function KE(a, e, t) {
      try {
        var o = a.onCaughtError;
        o(t.value, {
          componentStack: t.stack,
          errorBoundary: e.tag === 1 ? e.stateNode : null,
        });
      } catch (A) {
        setTimeout(function () {
          throw A;
        });
      }
    }
    function ah(a, e, t) {
      return (
        (t = $A(t)),
        (t.tag = 3),
        (t.payload = { element: null }),
        (t.callback = function () {
          N0(a, e);
        }),
        t
      );
    }
    function pC(a) {
      return ((a = $A(a)), (a.tag = 3), a);
    }
    function fC(a, e, t, o) {
      var A = t.type.getDerivedStateFromError;
      if (typeof A == "function") {
        var i = o.value;
        ((a.payload = function () {
          return A(i);
        }),
          (a.callback = function () {
            KE(e, t, o);
          }));
      }
      var n = t.stateNode;
      n !== null &&
        typeof n.componentDidCatch == "function" &&
        (a.callback = function () {
          (KE(e, t, o),
            typeof A != "function" &&
              (oi === null ? (oi = new Set([this])) : oi.add(this)));
          var r = o.stack;
          this.componentDidCatch(o.value, {
            componentStack: r !== null ? r : "",
          });
        });
    }
    function hR(a, e, t, o, A) {
      if (
        ((t.flags |= 32768),
        o !== null && typeof o == "object" && typeof o.then == "function")
      ) {
        if (
          ((e = t.alternate),
          e !== null && ji(e, t, A, !0),
          (t = lt.current),
          t !== null)
        ) {
          switch (t.tag) {
            case 31:
            case 13:
            case 19:
              return (
                gt === null
                  ? v0()
                  : t.alternate === null && Ja === 0 && (Ja = 3),
                (t.flags &= -257),
                (t.flags |= 65536),
                (t.lanes = A),
                o === T0
                  ? (t.flags |= 16384)
                  : ((e = t.updateQueue),
                    e === null ? (t.updateQueue = new Set([o])) : e.add(o),
                    gf(a, o, A)),
                !1
              );
            case 22:
              return (
                (t.flags |= 65536),
                o === T0
                  ? (t.flags |= 16384)
                  : ((e = t.updateQueue),
                    e === null
                      ? ((e = {
                          transitions: null,
                          markerInstances: null,
                          retryQueue: new Set([o]),
                        }),
                        (t.updateQueue = e))
                      : ((t = e.retryQueue),
                        t === null ? (e.retryQueue = new Set([o])) : t.add(o)),
                    gf(a, o, A)),
                !1
              );
          }
          throw Error(U(435, t.tag));
        }
        return (gf(a, o, A), v0(), !1);
      }
      if (X)
        return (
          (e = lt.current),
          e !== null
            ? ((e.flags & 65536) === 0 && (e.flags |= 256),
              (e.flags |= 65536),
              (e.lanes = A),
              o !== jf && ((a = Error(U(422), { cause: o })), Ws(lo(a, t))))
            : (o !== jf && ((e = Error(U(423), { cause: o })), Ws(lo(e, t))),
              (a = a.current.alternate),
              (a.flags |= 65536),
              (A &= -A),
              (a.lanes |= A),
              (o = lo(o, t)),
              (A = ah(a.stateNode, o, A)),
              rf(a, A),
              Ja !== 4 && (Ja = 2)),
          !1
        );
      var i = Error(U(520), { cause: o });
      if (
        ((i = lo(i, t)),
        bs === null ? (bs = [i]) : bs.push(i),
        Ja !== 4 && (Ja = 2),
        e === null)
      )
        return !0;
      ((o = lo(o, t)), (t = e));
      do {
        switch (t.tag) {
          case 3:
            return (
              (t.flags |= 65536),
              (a = A & -A),
              (t.lanes |= a),
              (a = ah(t.stateNode, o, a)),
              rf(t, a),
              !1
            );
          case 1:
            if (
              ((e = t.type),
              (i = t.stateNode),
              (t.flags & 128) === 0 &&
                (typeof e.getDerivedStateFromError == "function" ||
                  (i !== null &&
                    typeof i.componentDidCatch == "function" &&
                    (oi === null || !oi.has(i)))))
            )
              return (
                (t.flags |= 65536),
                (A &= -A),
                (t.lanes |= A),
                (A = pC(A)),
                fC(A, a, t, o),
                rf(t, A),
                !1
              );
            break;
          case 22:
            if (t.memoizedState !== null) return ((t.flags |= 65536), !1);
        }
        t = t.return;
      } while (t !== null);
      return !1;
    }
    var pg = Error(U(461)),
      ve = !1;
    function We(a, e, t, o) {
      e.child = a === null ? Bq(e, null, t, o) : Li(e, a.child, t, o);
    }
    function xE(a, e, t, o, A) {
      t = t.render;
      var i = e.ref;
      if ("ref" in o) {
        var n = {};
        for (var r in o) r !== "ref" && (n[r] = o[r]);
      } else n = o;
      return (
        vi(e),
        (o = tg(a, e, t, n, i, A)),
        (r = og()),
        a !== null && !ve
          ? (Ag(a, e, A), dA(a, e, A))
          : (X && r && em(e), (e.flags |= 1), We(a, e, o, A), e.child)
      );
    }
    function YE(a, e, t, o, A) {
      if (a === null) {
        var i = t.type;
        return typeof i == "function" &&
          !Wh(i) &&
          i.defaultProps === void 0 &&
          t.compare === null
          ? ((e.tag = 15), (e.type = i), hC(a, e, i, o, A))
          : ((a = A0(t.type, null, o, e, e.mode, A)),
            (a.ref = e.ref),
            (a.return = e),
            (e.child = a));
      }
      if (((i = a.child), !hg(a, A))) {
        var n = i.memoizedProps;
        if (
          ((t = t.compare),
          (t = t !== null ? t : Ls),
          t(n, o) && a.ref === e.ref)
        )
          return dA(a, e, A);
      }
      return (
        (e.flags |= 1),
        (a = uA(i, o)),
        (a.ref = e.ref),
        (a.return = e),
        (e.child = a)
      );
    }
    function hC(a, e, t, o, A) {
      if (a !== null) {
        var i = a.memoizedProps;
        if (Ls(i, o) && a.ref === e.ref)
          if (((ve = !1), (e.pendingProps = o = i), hg(a, A)))
            (a.flags & 131072) !== 0 && (ve = !0);
          else return ((e.lanes = a.lanes), dA(a, e, A));
      }
      return eh(a, e, t, o, A);
    }
    function gC(a, e, t, o) {
      var A = o.children,
        i = a !== null ? a.memoizedState : null;
      if (
        (a === null &&
          e.stateNode === null &&
          (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        o.mode === "hidden")
      ) {
        if ((e.flags & 128) !== 0) {
          if (((i = i !== null ? i.baseLanes | t : t), a !== null)) {
            for (o = e.child = a.child, A = 0; o !== null;)
              ((A = A | o.lanes | o.childLanes), (o = o.sibling));
            o = A & ~i;
          } else ((o = 0), (e.child = null));
          return GE(a, e, i, t, o);
        }
        if ((t & 536870912) !== 0)
          ((e.memoizedState = { baseLanes: 0, cachePool: null }),
            a !== null && n0(e, i !== null ? i.cachePool : null),
            i !== null ? UE(e, i) : Jf(),
            kq(e));
        else
          return (
            (o = e.lanes = 536870912),
            GE(a, e, i !== null ? i.baseLanes | t : t, t, o)
          );
      } else
        i !== null
          ? (n0(e, i.cachePool), UE(e, i), ti(), (e.memoizedState = null))
          : (a !== null && n0(e, null), Jf(), ti());
      return (We(a, e, A, t), e.child);
    }
    function xs(a, e) {
      return (
        (a !== null && a.tag === 22) ||
          e.stateNode !== null ||
          (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null,
          }),
        e.sibling
      );
    }
    function GE(a, e, t, o, A) {
      var i = Ph();
      return (
        (i = i === null ? null : { parent: je._currentValue, pool: i }),
        (e.memoizedState = { baseLanes: t, cachePool: i }),
        a !== null && n0(e, null),
        Jf(),
        kq(e),
        a !== null && ji(a, e, o, !0),
        (e.childLanes = A),
        null
      );
    }
    function l0(a, e) {
      return (
        (e = rm({ mode: e.mode, children: e.children }, a.mode)),
        (e.ref = a.ref),
        (a.child = e),
        (e.return = a),
        e
      );
    }
    function bE(a, e, t) {
      return (
        Li(e, a.child, null, t),
        (a = l0(e, e.pendingProps)),
        (a.flags |= 2),
        Zt(e),
        (e.memoizedState = null),
        a
      );
    }
    function gR(a, e, t) {
      var o = e.pendingProps,
        A = (e.flags & 128) !== 0;
      if (((e.flags &= -129), a === null)) {
        if (X) {
          if (o.mode === "hidden")
            return (
              (a = l0(e, o)),
              (e.lanes = 536870912),
              (a.memoizedState = { baseLanes: 0, cachePool: null }),
              xs(null, a)
            );
          if (
            (zf(e),
            (a = Ra)
              ? ((a = g4(a, co)),
                (a = a !== null && a.data === "&" ? a : null),
                a !== null &&
                  ((e.memoizedState = {
                    dehydrated: a,
                    treeContext: ri !== null ? { id: jo, overflow: vo } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (t = Sq(a)),
                  (t.return = e),
                  (e.child = t),
                  (et = e),
                  (Ra = null)))
              : (a = null),
            a === null)
          )
            throw si(e);
          return ((e.lanes = 536870912), null);
        }
        return l0(e, o);
      }
      var i = a.memoizedState;
      if (i !== null) {
        var n = i.dehydrated;
        if ((zf(e), A))
          if (e.flags & 256) ((e.flags &= -257), (e = bE(a, e, t)));
          else if (e.memoizedState !== null)
            ((e.child = a.child), (e.flags |= 128), (e = null));
          else throw Error(U(558));
        else if (
          (ve || ji(a, e, t, !1), (A = (t & a.childLanes) !== 0), ve || A)
        ) {
          if (li.current === null) {
            if (
              ((o = ya),
              o !== null && ((n = HS(o, t)), n !== 0 && n !== i.retryLane))
            )
              throw ((i.retryLane = n), _i(a, n), wt(o, a, n), pg);
            v0();
          }
          e = bE(a, e, t);
        } else
          ((a = i.treeContext),
            (Ra = mo(n.nextSibling)),
            (et = e),
            (X = !0),
            (_A = null),
            (co = !1),
            a !== null && Cq(e, a),
            (e = l0(e, o)),
            (e.flags |= 134221824));
        return e;
      }
      return (
        (a = uA(a.child, { mode: o.mode, children: o.children })),
        (a.ref = e.ref),
        (e.child = a),
        (a.return = e),
        a
      );
    }
    function Gn(a, e) {
      var t = e.ref;
      if (t === null) a !== null && a.ref !== null && (e.flags |= 4194816);
      else {
        if (typeof t != "function" && typeof t != "object") throw Error(U(284));
        (a === null || a.ref !== t) && (e.flags |= 4194816);
      }
    }
    function eh(a, e, t, o, A) {
      return (
        vi(e),
        (t = tg(a, e, t, o, void 0, A)),
        (o = og()),
        a !== null && !ve
          ? (Ag(a, e, A), dA(a, e, A))
          : (X && o && em(e), (e.flags |= 1), We(a, e, t, A), e.child)
      );
    }
    function OE(a, e, t, o, A, i) {
      return (
        vi(e),
        (e.updateQueue = null),
        (t = Fq(e, o, t, A)),
        Rq(a),
        (o = og()),
        a !== null && !ve
          ? (Ag(a, e, i), dA(a, e, i))
          : (X && o && em(e), (e.flags |= 1), We(a, e, t, i), e.child)
      );
    }
    function jE(a, e, t, o, A) {
      if ((vi(e), e.stateNode === null)) {
        var i = Pn,
          n = t.contextType;
        (typeof n == "object" && n !== null && (i = it(n)),
          (i = new t(o, i)),
          (e.memoizedState =
            i.state !== null && i.state !== void 0 ? i.state : null),
          (i.updater = $f),
          (e.stateNode = i),
          (i._reactInternals = e),
          (i = e.stateNode),
          (i.props = o),
          (i.state = e.memoizedState),
          (i.refs = {}),
          _h(e),
          (n = t.contextType),
          (i.context = typeof n == "object" && n !== null ? it(n) : Pn),
          (i.state = e.memoizedState),
          (n = t.getDerivedStateFromProps),
          typeof n == "function" &&
            (lf(e, t, n, o), (i.state = e.memoizedState)),
          typeof t.getDerivedStateFromProps == "function" ||
            typeof i.getSnapshotBeforeUpdate == "function" ||
            (typeof i.UNSAFE_componentWillMount != "function" &&
              typeof i.componentWillMount != "function") ||
            ((n = i.state),
            typeof i.componentWillMount == "function" && i.componentWillMount(),
            typeof i.UNSAFE_componentWillMount == "function" &&
              i.UNSAFE_componentWillMount(),
            n !== i.state && $f.enqueueReplaceState(i, i.state, null),
            Ns(e, o, i, A),
            ws(),
            (i.state = e.memoizedState)),
          typeof i.componentDidMount == "function" && (e.flags |= 4194308),
          (o = !0));
      } else if (a === null) {
        i = e.stateNode;
        var r = e.memoizedProps,
          s = Wi(t, r);
        i.props = s;
        var l = i.context,
          m = t.contextType;
        ((n = Pn), typeof m == "object" && m !== null && (n = it(m)));
        var f = t.getDerivedStateFromProps;
        ((m =
          typeof f == "function" ||
          typeof i.getSnapshotBeforeUpdate == "function"),
          (r = e.pendingProps !== r),
          m ||
            (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
              typeof i.componentWillReceiveProps != "function") ||
            ((r || l !== n) && NE(e, i, o, n)),
          (vA = !1));
        var c = e.memoizedState;
        ((i.state = c),
          Ns(e, o, i, A),
          ws(),
          (l = e.memoizedState),
          r || c !== l || vA
            ? (typeof f == "function" &&
                (lf(e, t, f, o), (l = e.memoizedState)),
              (s = vA || wE(e, t, s, o, c, l, n))
                ? (m ||
                    (typeof i.UNSAFE_componentWillMount != "function" &&
                      typeof i.componentWillMount != "function") ||
                    (typeof i.componentWillMount == "function" &&
                      i.componentWillMount(),
                    typeof i.UNSAFE_componentWillMount == "function" &&
                      i.UNSAFE_componentWillMount()),
                  typeof i.componentDidMount == "function" &&
                    (e.flags |= 4194308))
                : (typeof i.componentDidMount == "function" &&
                    (e.flags |= 4194308),
                  (e.memoizedProps = o),
                  (e.memoizedState = l)),
              (i.props = o),
              (i.state = l),
              (i.context = n),
              (o = s))
            : (typeof i.componentDidMount == "function" && (e.flags |= 4194308),
              (o = !1)));
      } else {
        ((i = e.stateNode),
          Hf(a, e),
          (n = e.memoizedProps),
          (m = Wi(t, n)),
          (i.props = m),
          (f = e.pendingProps),
          (c = i.context),
          (l = t.contextType),
          (s = Pn),
          typeof l == "object" && l !== null && (s = it(l)),
          (r = t.getDerivedStateFromProps),
          (l =
            typeof r == "function" ||
            typeof i.getSnapshotBeforeUpdate == "function") ||
            (typeof i.UNSAFE_componentWillReceiveProps != "function" &&
              typeof i.componentWillReceiveProps != "function") ||
            ((n !== f || c !== s) && NE(e, i, o, s)),
          (vA = !1),
          (c = e.memoizedState),
          (i.state = c),
          Ns(e, o, i, A),
          ws());
        var h = e.memoizedState;
        n !== f ||
        c !== h ||
        vA ||
        (a !== null && a.dependencies !== null && B0(a.dependencies))
          ? (typeof r == "function" && (lf(e, t, r, o), (h = e.memoizedState)),
            (m =
              vA ||
              wE(e, t, m, o, c, h, s) ||
              (a !== null && a.dependencies !== null && B0(a.dependencies)))
              ? (l ||
                  (typeof i.UNSAFE_componentWillUpdate != "function" &&
                    typeof i.componentWillUpdate != "function") ||
                  (typeof i.componentWillUpdate == "function" &&
                    i.componentWillUpdate(o, h, s),
                  typeof i.UNSAFE_componentWillUpdate == "function" &&
                    i.UNSAFE_componentWillUpdate(o, h, s)),
                typeof i.componentDidUpdate == "function" && (e.flags |= 4),
                typeof i.getSnapshotBeforeUpdate == "function" &&
                  (e.flags |= 1024))
              : (typeof i.componentDidUpdate != "function" ||
                  (n === a.memoizedProps && c === a.memoizedState) ||
                  (e.flags |= 4),
                typeof i.getSnapshotBeforeUpdate != "function" ||
                  (n === a.memoizedProps && c === a.memoizedState) ||
                  (e.flags |= 1024),
                (e.memoizedProps = o),
                (e.memoizedState = h)),
            (i.props = o),
            (i.state = h),
            (i.context = s),
            (o = m))
          : (typeof i.componentDidUpdate != "function" ||
              (n === a.memoizedProps && c === a.memoizedState) ||
              (e.flags |= 4),
            typeof i.getSnapshotBeforeUpdate != "function" ||
              (n === a.memoizedProps && c === a.memoizedState) ||
              (e.flags |= 1024),
            (o = !1));
      }
      return (
        (i = o),
        Gn(a, e),
        (o = (e.flags & 128) !== 0),
        i || o
          ? ((i = e.stateNode),
            (t =
              o && typeof t.getDerivedStateFromError != "function"
                ? null
                : i.render()),
            (e.flags |= 1),
            a !== null && o
              ? ((e.child = Li(e, a.child, null, A)),
                (e.child = Li(e, null, t, A)))
              : We(a, e, t, A),
            (e.memoizedState = i.state),
            (a = e.child))
          : (a = dA(a, e, A)),
        a
      );
    }
    function vE(a, e, t, o) {
      return (Oi(), (e.flags |= 256), We(a, e, t, o), e.child);
    }
    var th = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null,
    };
    function oh(a) {
      return { baseLanes: a, cachePool: yq() };
    }
    function Ah(a, e, t) {
      return ((a = a !== null ? a.childLanes & ~t : 0), e && (a |= Ht), a);
    }
    function IC(a, e, t) {
      var o = e.pendingProps,
        A = !1,
        i = (e.flags & 128) !== 0,
        n;
      if (
        ((n = i) ||
          (n =
            a !== null && a.memoizedState === null
              ? !1
              : (rt.current & 2) !== 0),
        n && ((A = !0), (e.flags &= -129)),
        (n = (e.flags & 32) !== 0),
        (e.flags &= -33),
        a === null)
      ) {
        if (X) {
          if (
            (A ? ei(e) : ti(),
            (a = Ra)
              ? ((a = g4(a, co)),
                (a = a !== null && a.data !== "&" ? a : null),
                a !== null &&
                  ((e.memoizedState = {
                    dehydrated: a,
                    treeContext: ri !== null ? { id: jo, overflow: vo } : null,
                    retryLane: 536870912,
                    hydrationErrors: null,
                  }),
                  (t = Sq(a)),
                  (t.return = e),
                  (e.child = t),
                  (et = e),
                  (Ra = null)))
              : (a = null),
            a === null)
          )
            throw si(e);
          return (Ug(a) ? (e.lanes = 32) : (e.lanes = 536870912), null);
        }
        return (
          (i = o.children),
          (o = o.fallback),
          A
            ? (ti(),
              (A = e.mode),
              (i = rm({ mode: "hidden", children: i }, A)),
              (o = xi(o, A, t, null)),
              (i.return = e),
              (o.return = e),
              (i.sibling = o),
              (e.child = i),
              (o = e.child),
              (o.memoizedState = oh(t)),
              (o.childLanes = Ah(a, n, t)),
              (e.memoizedState = th),
              xs(null, o))
            : (ei(e), fg(e, i))
        );
      }
      var r = a.memoizedState;
      if (r !== null) {
        var s = r.dehydrated;
        if (s !== null) return IR(a, e, i, n, o, s, r, t);
      }
      return A
        ? (ti(),
          (A = o.fallback),
          (i = e.mode),
          (r = a.child),
          (s = r.sibling),
          (o = uA(r, { mode: "hidden", children: o.children })),
          (o.subtreeFlags = r.subtreeFlags & 1206910976),
          s !== null
            ? (A = uA(s, A))
            : ((A = xi(A, i, t, null)), (A.flags |= 2)),
          (A.return = e),
          (o.return = e),
          (o.sibling = A),
          (e.child = o),
          xs(null, o),
          (o = e.child),
          (A = a.child.memoizedState),
          A === null
            ? (A = oh(t))
            : ((i = A.cachePool),
              i !== null
                ? ((r = je._currentValue),
                  (i = i.parent !== r ? { parent: r, pool: r } : i))
                : (i = yq()),
              (A = { baseLanes: A.baseLanes | t, cachePool: i })),
          (o.memoizedState = A),
          (o.childLanes = Ah(a, n, t)),
          (e.memoizedState = th),
          xs(a.child, o))
        : (ei(e),
          (t = a.child),
          (a = t.sibling),
          (t = uA(t, { mode: "visible", children: o.children })),
          (t.return = e),
          (t.sibling = null),
          a !== null &&
            ((n = e.deletions),
            n === null ? ((e.deletions = [a]), (e.flags |= 16)) : n.push(a)),
          (e.child = t),
          (e.memoizedState = null),
          t);
    }
    function fg(a, e) {
      return (
        (e = rm({ mode: "visible", children: e }, a.mode)),
        (e.return = a),
        (a.child = e)
      );
    }
    function rm(a, e) {
      return ((a = Ft(22, a, null, e)), (a.lanes = 0), a);
    }
    function Zc(a, e, t) {
      return (
        Li(e, a.child, null, t),
        (a = fg(e, e.pendingProps.children)),
        (a.flags |= 2),
        (e.memoizedState = null),
        a
      );
    }
    function IR(a, e, t, o, A, i, n, r) {
      if (t)
        return e.flags & 256
          ? (ei(e), (e.flags &= -257), Zc(a, e, r))
          : e.memoizedState !== null
            ? (ti(), (e.child = a.child), (e.flags |= 128), null)
            : (ti(),
              (i = A.fallback),
              (n = e.mode),
              (A = rm({ mode: "visible", children: A.children }, n)),
              (i = xi(i, n, r, null)),
              (i.flags |= 2),
              (A.return = e),
              (i.return = e),
              (A.sibling = i),
              (e.child = A),
              Li(e, a.child, null, r),
              (A = e.child),
              (A.memoizedState = oh(r)),
              (A.childLanes = Ah(a, o, r)),
              (e.memoizedState = th),
              xs(null, A));
      if ((ei(e), Ug(i))) {
        if (((o = i.nextSibling && i.nextSibling.dataset), o)) var s = o.dgst;
        return (
          (o = s),
          o !== "" &&
            ((A = Error(U(419))),
            (A.stack = ""),
            (A.digest = o),
            Ws({ value: A, source: null, stack: null })),
          Zc(a, e, r)
        );
      }
      if ((ve || ji(a, e, r, !1), (o = (r & a.childLanes) !== 0), ve || o)) {
        if (li.current !== null) return Zc(a, e, r);
        if (
          ((o = ya),
          o !== null && ((A = HS(o, r)), A !== 0 && A !== n.retryLane))
        )
          throw ((n.retryLane = A), _i(a, A), wt(o, a, A), pg);
        return (Th(i) || v0(), Zc(a, e, r));
      }
      return Th(i)
        ? ((e.flags |= 192), (e.child = a.child), null)
        : ((a = n.treeContext),
          (Ra = mo(i.nextSibling)),
          (et = e),
          (X = !0),
          (_A = null),
          (co = !1),
          a !== null && Cq(e, a),
          (e = fg(e, A.children)),
          (e.flags |= 134221824),
          e);
    }
    function ZE(a, e, t) {
      a.lanes |= e;
      var o = a.alternate;
      (o !== null && (o.lanes |= e), i0(a.return, e, t));
    }
    function LE(a) {
      for (var e = null; a !== null;) {
        var t = a.alternate;
        (t !== null && k0(t) === null && (e = a), (a = a.sibling));
      }
      return e;
    }
    function Lc(a, e, t, o, A, i) {
      var n = a.memoizedState;
      n === null
        ? (a.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: o,
            tail: t,
            tailMode: A,
            treeForkCount: i,
          })
        : ((n.isBackwards = e),
          (n.rendering = null),
          (n.renderingStartTime = 0),
          (n.last = o),
          (n.tail = t),
          (n.tailMode = A),
          (n.treeForkCount = i));
    }
    function cf(a) {
      var e = a.child;
      for (a.child = null; e !== null;) {
        var t = e.sibling;
        ((e.sibling = a.child), (a.child = e), (e = t));
      }
    }
    function ih(a, e, t) {
      var o = e.pendingProps,
        A = o.revealOrder,
        i = o.tail;
      o = o.children;
      var n = rt.current;
      if (e.flags & 128) return (zs(e, n), null);
      var r = (n & 2) !== 0;
      if (
        (r ? ((n = (n & 1) | 2), (e.flags |= 128)) : (n &= 1),
        zs(e, n),
        A === "backwards" && a !== null
          ? (cf(a), We(a, e, o, t), cf(a))
          : We(a, e, o, t),
        (o = X ? Hs : 0),
        !r && a !== null && (a.flags & 128) !== 0)
      )
        a: for (a = e.child; a !== null;) {
          if (a.tag === 13) a.memoizedState !== null && ZE(a, t, e);
          else if (a.tag === 19) ZE(a, t, e);
          else if (a.child !== null) {
            ((a.child.return = a), (a = a.child));
            continue;
          }
          if (a === e) break a;
          for (; a.sibling === null;) {
            if (a.return === null || a.return === e) break a;
            a = a.return;
          }
          ((a.sibling.return = a.return), (a = a.sibling));
        }
      switch (A) {
        case "backwards":
          ((t = LE(e.child)),
            t === null
              ? ((A = e.child), (e.child = null))
              : ((A = t.sibling), (t.sibling = null), cf(e)),
            Lc(e, !0, A, null, i, o));
          break;
        case "unstable_legacy-backwards":
          for (t = null, A = e.child, e.child = null; A !== null;) {
            if (((a = A.alternate), a !== null && k0(a) === null)) {
              e.child = A;
              break;
            }
            ((a = A.sibling), (A.sibling = t), (t = A), (A = a));
          }
          Lc(e, !0, t, null, i, o);
          break;
        case "together":
          Lc(e, !1, null, null, void 0, o);
          break;
        case "independent":
          e.memoizedState = null;
          break;
        default:
          ((t = LE(e.child)),
            t === null
              ? ((A = e.child), (e.child = null))
              : ((A = t.sibling), (t.sibling = null)),
            Lc(e, !1, A, t, i, o));
      }
      return e.child;
    }
    function HE(a, e, t) {
      var o = e.pendingProps;
      return (WA(e, e.type, o.value), We(a, e, o.children, t), e.child);
    }
    function dA(a, e, t) {
      if (
        (a !== null && (e.dependencies = a.dependencies),
        (mi |= e.lanes),
        (t & e.childLanes) === 0)
      )
        if (a !== null) {
          if ((ji(a, e, t, !1), (t & e.childLanes) === 0)) return null;
        } else return null;
      if (a !== null && e.child !== a.child) throw Error(U(153));
      if (e.child !== null) {
        for (
          a = e.child, t = uA(a, a.pendingProps), e.child = t, t.return = e;
          a.sibling !== null;
        )
          ((a = a.sibling),
            (t = t.sibling = uA(a, a.pendingProps)),
            (t.return = e));
        t.sibling = null;
      }
      return e.child;
    }
    function hg(a, e) {
      return (a.lanes & e) !== 0
        ? !0
        : ((a = a.dependencies), !!(a !== null && B0(a)));
    }
    function dR(a, e, t) {
      switch (e.tag) {
        case 3:
          (E0(e, e.stateNode.containerInfo),
            WA(e, je, a.memoizedState.cache),
            Oi());
          break;
        case 27:
        case 5:
          Rf(e);
          break;
        case 4:
          E0(e, e.stateNode.containerInfo);
          break;
        case 10:
          WA(e, e.type, e.memoizedProps.value);
          break;
        case 31:
          if (e.memoizedState !== null) return ((e.flags |= 128), zf(e), null);
          break;
        case 13:
          var o = e.memoizedState;
          if (o !== null) {
            if (o.dehydrated !== null) return (ei(e), (e.flags |= 128), null);
            o = ji(a, e, t, !1);
            var A = e.child.childLanes;
            return o || (t & A) !== 0
              ? IC(a, e, t)
              : (ei(e), (a = dA(a, e, t)), a !== null ? a.sibling : null);
          }
          ei(e);
          break;
        case 19:
          if (e.flags & 128) return ih(a, e, t);
          if (
            ((A = (a.flags & 128) !== 0),
            (o = (t & e.childLanes) !== 0),
            o || (ji(a, e, t, !1), (o = (t & e.childLanes) !== 0)),
            A)
          ) {
            if (o) return ih(a, e, t);
            e.flags |= 128;
          }
          if (
            ((A = e.memoizedState),
            A !== null &&
              ((A.rendering = null), (A.tail = null), (A.lastEffect = null)),
            zs(e, rt.current),
            o)
          )
            break;
          return null;
        case 22:
          return ((e.lanes = 0), gC(a, e, t, e.pendingProps));
        case 24:
          WA(e, je, a.memoizedState.cache);
      }
      return dA(a, e, t);
    }
    function dC(a, e, t) {
      if (a !== null)
        if (a.memoizedProps !== e.pendingProps) ve = !0;
        else {
          if (!hg(a, t) && (e.flags & 128) === 0)
            return ((ve = !1), dR(a, e, t));
          ve = (a.flags & 131072) !== 0;
        }
      else ((ve = !1), X && (e.flags & 1048576) !== 0 && qq(e, Hs, e.index));
      switch (((e.lanes = 0), e.tag)) {
        case 16:
          a: {
            var o = e.pendingProps;
            if (((a = Ri(e.elementType)), (e.type = a), typeof a == "function"))
              Wh(a)
                ? ((o = Wi(a, o)), (e.tag = 1), (e = jE(null, e, a, o, t)))
                : ((e.tag = 0), (e = eh(null, e, a, o, t)));
            else {
              if (a != null) {
                var A = a.$$typeof;
                if (A === wh) {
                  ((e.tag = 11), (e = xE(null, e, a, o, t)));
                  break a;
                } else if (A === Nh) {
                  ((e.tag = 14), (e = YE(null, e, a, o, t)));
                  break a;
                } else if (A === bo) {
                  ((e.tag = 10), (e.type = a), (e = HE(null, e, t)));
                  break a;
                }
              }
              throw ((e = Df(a) || a), Error(U(306, e, "")));
            }
          }
          return e;
        case 0:
          return eh(a, e, e.type, e.pendingProps, t);
        case 1:
          return ((o = e.type), (A = Wi(o, e.pendingProps)), jE(a, e, o, A, t));
        case 3:
          a: {
            if ((E0(e, e.stateNode.containerInfo), a === null))
              throw Error(U(387));
            o = e.pendingProps;
            var i = e.memoizedState;
            ((A = i.element), Hf(a, e), Ns(e, o, null, t));
            var n = e.memoizedState;
            if (
              ((o = n.cache),
              WA(e, je, o),
              o !== i.cache && Zf(e, [je], t, !0),
              ws(),
              (o = n.element),
              i.isDehydrated)
            )
              if (
                ((i = { element: o, isDehydrated: !1, cache: n.cache }),
                (e.updateQueue.baseState = i),
                (e.memoizedState = i),
                e.flags & 256)
              ) {
                e = vE(a, e, o, t);
                break a;
              } else if (o !== A) {
                ((A = lo(Error(U(424)), e)), Ws(A), (e = vE(a, e, o, t)));
                break a;
              } else
                for (
                  a = e.stateNode.containerInfo,
                    a.nodeType === 9
                      ? (a = a.body)
                      : (a = a.nodeName === "HTML" ? a.ownerDocument.body : a),
                    Ra = mo(a.firstChild),
                    et = e,
                    X = !0,
                    _A = null,
                    co = !0,
                    t = Bq(e, null, o, t),
                    e.child = t;
                  t;
                )
                  ((t.flags = (t.flags & -3) | 134221824), (t = t.sibling));
            else {
              if ((Oi(), o === A)) {
                e = dA(a, e, t);
                break a;
              }
              We(a, e, o, t);
            }
            e = e.child;
          }
          return e;
        case 26:
          return (
            Gn(a, e),
            a === null
              ? (t = VS(e.type, null, e.pendingProps, null))
                ? (e.memoizedState = t)
                : X || (e.stateNode = r4(e.type, e.pendingProps, XA.current, e))
              : (e.memoizedState = VS(
                  e.type,
                  a.memoizedProps,
                  e.pendingProps,
                  a.memoizedState,
                )),
            null
          );
        case 27:
          return (
            Rf(e),
            a === null &&
              X &&
              ((o = e.stateNode = I4(e.type, e.pendingProps, XA.current)),
              (et = e),
              (co = !0),
              (A = Ra),
              pi(e.type) ? ((Dh = A), (Ra = mo(o.firstChild))) : (Ra = A)),
            We(a, e, e.pendingProps.children, t),
            Gn(a, e),
            a === null && (e.flags |= 4194304),
            e.child
          );
        case 5:
          return (
            a === null &&
              X &&
              ((A = o = Ra) &&
                ((o = cF(o, e.type, e.pendingProps, co)),
                o !== null
                  ? ((e.stateNode = o),
                    (et = e),
                    (Ra = mo(o.firstChild)),
                    (co = !1),
                    (A = !0))
                  : (A = !1)),
              A || si(e)),
            Rf(e),
            (A = e.type),
            (i = e.pendingProps),
            (n = a !== null ? a.memoizedProps : null),
            (o = i.children),
            Qh(A, i) ? (o = null) : n !== null && Qh(A, n) && (e.flags |= 32),
            e.memoizedState !== null &&
              ((A = tg(a, e, rR, null, null, t)), (Er._currentValue = A)),
            Gn(a, e),
            We(a, e, o, t),
            e.child
          );
        case 6:
          return (
            a === null &&
              X &&
              ((a = t = Ra) &&
                ((t = mF(t, e.pendingProps, co)),
                t !== null
                  ? ((e.stateNode = t), (et = e), (Ra = null), (a = !0))
                  : (a = !1)),
              a || si(e)),
            null
          );
        case 13:
          return IC(a, e, t);
        case 4:
          return (
            E0(e, e.stateNode.containerInfo),
            (o = e.pendingProps),
            a === null ? (e.child = Li(e, null, o, t)) : We(a, e, o, t),
            e.child
          );
        case 11:
          return xE(a, e, e.type, e.pendingProps, t);
        case 7:
          return ((o = e.pendingProps), Gn(a, e), We(a, e, o, t), e.child);
        case 8:
          return (We(a, e, e.pendingProps.children, t), e.child);
        case 12:
          return (We(a, e, e.pendingProps.children, t), e.child);
        case 10:
          return HE(a, e, t);
        case 9:
          return (
            (A = e.type._context),
            (o = e.pendingProps.children),
            vi(e),
            (A = it(A)),
            (o = o(A)),
            (e.flags |= 1),
            We(a, e, o, t),
            e.child
          );
        case 14:
          return YE(a, e, e.type, e.pendingProps, t);
        case 15:
          return hC(a, e, e.type, e.pendingProps, t);
        case 19:
          return ih(a, e, t);
        case 31:
          return gR(a, e, t);
        case 22:
          return gC(a, e, t, e.pendingProps);
        case 24:
          return (
            vi(e),
            (o = it(je)),
            a === null
              ? ((A = Ph()),
                A === null &&
                  ((A = ya),
                  (i = zh()),
                  (A.pooledCache = i),
                  i.refCount++,
                  i !== null && (A.pooledCacheLanes |= t),
                  (A = i)),
                (e.memoizedState = { parent: o, cache: A }),
                _h(e),
                WA(e, je, A))
              : ((a.lanes & t) !== 0 && (Hf(a, e), Ns(e, null, null, t), ws()),
                (A = a.memoizedState),
                (i = e.memoizedState),
                A.parent !== o
                  ? ((A = { parent: o, cache: o }),
                    (e.memoizedState = A),
                    e.lanes === 0 &&
                      (e.memoizedState = e.updateQueue.baseState = A),
                    WA(e, je, o))
                  : ((o = i.cache),
                    WA(e, je, o),
                    o !== A.cache && Zf(e, [je], t, !0))),
            We(a, e, e.pendingProps.children, t),
            e.child
          );
        case 30:
          return (
            e.stateNode === null &&
              (e.stateNode = {
                autoName: null,
                paired: null,
                clones: null,
                ref: null,
              }),
            (o = e.pendingProps),
            o.name != null && o.name !== "auto"
              ? (e.flags |= a === null ? 18882560 : 18874368)
              : X && em(e),
            a !== null && a.memoizedProps.name !== o.name
              ? (e.flags |= 4194816)
              : Gn(a, e),
            We(a, e, o.children, t),
            e.child
          );
        case 29:
          throw e.pendingProps;
      }
      throw Error(U(156, e.tag));
    }
    function lA(a) {
      a.flags |= 4;
    }
    function mf(a, e, t, o, A) {
      var i;
      if (
        ((i = (a.mode & 32) !== 0) &&
          (i =
            t === null
              ? qS(e, o)
              : qS(e, o) && (o.src !== t.src || o.srcSet !== t.srcSet)),
        i)
      ) {
        if (((a.flags |= 16777216), (A & 335544128) === A))
          if (a.stateNode.complete) a.flags |= 8192;
          else if (WC()) a.flags |= 8192;
          else throw ((Gi = T0), Xh);
      } else a.flags &= -16777217;
    }
    function WE(a, e) {
      if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
        a.flags &= -16777217;
      else if (((a.flags |= 16777216), !S4(e)))
        if (WC()) a.flags |= 8192;
        else throw ((Gi = T0), Xh);
    }
    function Hc(a, e) {
      (e !== null && (a.flags |= 4),
        a.flags & 16384 &&
          ((e = a.tag !== 22 ? vS() : 536870912), (a.lanes |= e), (fr |= e)));
    }
    function Es(a, e) {
      if (!X)
        switch (a.tailMode) {
          case "visible":
            break;
          case "collapsed":
            for (var t = a.tail, o = null; t !== null;)
              (t.alternate !== null && (o = t), (t = t.sibling));
            o === null
              ? e || a.tail === null
                ? (a.tail = null)
                : (a.tail.sibling = null)
              : (o.sibling = null);
            break;
          default:
            for (e = a.tail, t = null; e !== null;)
              (e.alternate !== null && (t = e), (e = e.sibling));
            t === null ? (a.tail = null) : (t.sibling = null);
        }
    }
    function ka(a) {
      var e = a.alternate !== null && a.alternate.child === a.child,
        t = 0,
        o = 0;
      if (e)
        for (var A = a.child; A !== null;)
          ((t |= A.lanes | A.childLanes),
            (o |= A.subtreeFlags & 1206910976),
            (o |= A.flags & 1206910976),
            (A.return = a),
            (A = A.sibling));
      else
        for (A = a.child; A !== null;)
          ((t |= A.lanes | A.childLanes),
            (o |= A.subtreeFlags),
            (o |= A.flags),
            (A.return = a),
            (A = A.sibling));
      return ((a.subtreeFlags |= o), (a.childLanes = t), e);
    }
    function VR(a, e, t) {
      var o = e.pendingProps;
      switch ((Jh(e), e.tag)) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return (ka(e), null);
        case 1:
          return (ka(e), null);
        case 3:
          return (
            (t = e.stateNode),
            (o = null),
            a !== null && (o = a.memoizedState.cache),
            e.memoizedState.cache !== o && (e.flags |= 2048),
            pA(je),
            cr(),
            t.pendingContext &&
              ((t.context = t.pendingContext), (t.pendingContext = null)),
            (a === null || a.child === null) &&
              (xn(e)
                ? lA(e)
                : a === null ||
                  (a.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                  ((e.flags |= 1024), nf())),
            ka(e),
            null
          );
        case 26:
          var A = e.type,
            i = e.memoizedState;
          return (
            a === null
              ? (lA(e),
                i !== null ? (ka(e), WE(e, i)) : (ka(e), mf(e, A, null, o, t)))
              : i
                ? i !== a.memoizedState
                  ? (lA(e), ka(e), WE(e, i))
                  : (ka(e), (e.flags &= -16777217))
                : ((a = a.memoizedProps),
                  a !== o && lA(e),
                  ka(e),
                  mf(e, A, a, o, t)),
            null
          );
        case 27:
          if (
            (S0(e),
            (t = XA.current),
            (A = e.type),
            a !== null && e.stateNode != null)
          )
            a.memoizedProps !== o && lA(e);
          else {
            if (!o) {
              if (e.stateNode === null) throw Error(U(166));
              return (ka(e), (e.subtreeFlags &= -33554433), null);
            }
            ((a = Zo.current),
              xn(e) ? EE(e, a) : ((a = I4(A, o, t)), (e.stateNode = a), lA(e)));
          }
          return (ka(e), (e.subtreeFlags &= -33554433), null);
        case 5:
          if ((S0(e), (A = e.type), a !== null && e.stateNode != null))
            a.memoizedProps !== o && lA(e);
          else {
            if (!o) {
              if (e.stateNode === null) throw Error(U(166));
              return (ka(e), (e.subtreeFlags &= -33554433), null);
            }
            if (((i = Zo.current), xn(e))) EE(e, i);
            else {
              var n = $s(XA.current);
              switch (i) {
                case 1:
                  i = n.createElementNS("http://www.w3.org/2000/svg", A);
                  break;
                case 2:
                  i = n.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    A,
                  );
                  break;
                default:
                  switch (A) {
                    case "svg":
                      i = n.createElementNS("http://www.w3.org/2000/svg", A);
                      break;
                    case "math":
                      i = n.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        A,
                      );
                      break;
                    case "script":
                      ((i = n.createElement("div")),
                        (i.innerHTML = "<script><\/script>"),
                        (i = i.removeChild(i.firstChild)));
                      break;
                    case "select":
                      ((i =
                        typeof o.is == "string"
                          ? n.createElement("select", { is: o.is })
                          : n.createElement("select")),
                        o.multiple
                          ? (i.multiple = !0)
                          : o.size && (i.size = o.size));
                      break;
                    default:
                      i =
                        typeof o.is == "string"
                          ? n.createElement(A, { is: o.is })
                          : n.createElement(A);
                  }
              }
              ((i[At] = e), (i[Kt] = o));
              a: for (n = e.child; n !== null;) {
                if (n.tag === 5 || n.tag === 6) i.appendChild(n.stateNode);
                else if (n.tag !== 4 && n.tag !== 27 && n.child !== null) {
                  ((n.child.return = n), (n = n.child));
                  continue;
                }
                if (n === e) break a;
                for (; n.sibling === null;) {
                  if (n.return === null || n.return === e) break a;
                  n = n.return;
                }
                ((n.sibling.return = n.return), (n = n.sibling));
              }
              e.stateNode = i;
              a: switch ((st(i, A, o), A)) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  o = !!o.autoFocus;
                  break a;
                case "img":
                  o = !0;
                  break a;
                default:
                  o = !1;
              }
              o && lA(e);
            }
          }
          return (
            ka(e),
            (e.subtreeFlags &= -33554433),
            mf(
              e,
              e.type,
              a === null ? null : a.memoizedProps,
              e.pendingProps,
              t,
            ),
            null
          );
        case 6:
          if (a && e.stateNode != null) a.memoizedProps !== o && lA(e);
          else {
            if (typeof o != "string" && e.stateNode === null)
              throw Error(U(166));
            if (((a = XA.current), xn(e))) {
              if (
                ((a = e.stateNode),
                (t = e.memoizedProps),
                (o = null),
                (A = et),
                A !== null)
              )
                switch (A.tag) {
                  case 27:
                  case 5:
                    o = A.memoizedProps;
                }
              ((a[At] = e),
                (a = !!(
                  a.nodeValue === t ||
                  (o !== null && o.suppressHydrationWarning === !0) ||
                  i4(a.nodeValue, t)
                )),
                a || si(e, !0));
            } else
              ((a = $s(a).createTextNode(o)), (a[At] = e), (e.stateNode = a));
          }
          return (ka(e), null);
        case 31:
          if (((t = e.memoizedState), a === null || a.memoizedState !== null)) {
            if (((o = xn(e)), t !== null)) {
              if (a === null) {
                if (!o) throw Error(U(318));
                if (
                  ((a = e.memoizedState),
                  (a = a !== null ? a.dehydrated : null),
                  !a)
                )
                  throw Error(U(557));
                a[At] = e;
              } else
                (Oi(),
                  (e.flags & 128) === 0 && (e.memoizedState = null),
                  (e.flags |= 4));
              (ka(e), (a = !1));
            } else
              ((t = nf()),
                a !== null &&
                  a.memoizedState !== null &&
                  (a.memoizedState.hydrationErrors = t),
                (a = !0));
            if (!a) return e.flags & 256 ? (Zt(e), e) : (Zt(e), null);
            if ((e.flags & 128) !== 0) throw Error(U(558));
          }
          return (ka(e), null);
        case 13:
          if (
            ((o = e.memoizedState),
            a === null ||
              (a.memoizedState !== null && a.memoizedState.dehydrated !== null))
          ) {
            if (((A = xn(e)), o !== null && o.dehydrated !== null)) {
              if (a === null) {
                if (!A) throw Error(U(318));
                if (
                  ((A = e.memoizedState),
                  (A = A !== null ? A.dehydrated : null),
                  !A)
                )
                  throw Error(U(317));
                A[At] = e;
              } else
                (Oi(),
                  (e.flags & 128) === 0 && (e.memoizedState = null),
                  (e.flags |= 4));
              (ka(e), (A = !1));
            } else
              ((A = nf()),
                a !== null &&
                  a.memoizedState !== null &&
                  (a.memoizedState.hydrationErrors = A),
                (A = !0));
            if (!A) return e.flags & 256 ? (Zt(e), e) : (Zt(e), null);
          }
          return (
            Zt(e),
            (e.flags & 128) !== 0
              ? ((e.lanes = t), e)
              : ((t = o !== null),
                (a = a !== null && a.memoizedState !== null),
                t &&
                  ((o = e.child),
                  (A = null),
                  o.alternate !== null &&
                    o.alternate.memoizedState !== null &&
                    o.alternate.memoizedState.cachePool !== null &&
                    (A = o.alternate.memoizedState.cachePool.pool),
                  (i = null),
                  o.memoizedState !== null &&
                    o.memoizedState.cachePool !== null &&
                    (i = o.memoizedState.cachePool.pool),
                  i !== A && (o.flags |= 2048)),
                t !== a && t && (e.child.flags |= 8192),
                Hc(e, e.updateQueue),
                ka(e),
                null)
          );
        case 4:
          return (
            cr(),
            a === null && Mg(e.stateNode.containerInfo),
            (e.flags |= 67108864),
            ka(e),
            null
          );
        case 10:
          return (pA(e.type), ka(e), null);
        case 19:
          if ((ag(e), (o = e.memoizedState), o === null)) return (ka(e), null);
          if (((A = (e.flags & 128) !== 0), (i = o.rendering), i === null))
            if (A) Es(o, !1);
            else {
              if (Ja !== 0 || (a !== null && (a.flags & 128) !== 0))
                for (a = e.child; a !== null;) {
                  if (((i = k0(a)), i !== null)) {
                    for (
                      e.flags |= 128,
                        Es(o, !1),
                        a = i.updateQueue,
                        e.updateQueue = a,
                        Hc(e, a),
                        e.subtreeFlags = 0,
                        a = t,
                        t = e.child;
                      t !== null;
                    )
                      (Eq(t, a), (t = t.sibling));
                    return (
                      zs(e, (rt.current & 1) | 2),
                      X && cA(e, o.treeForkCount),
                      e.child
                    );
                  }
                  a = a.sibling;
                }
              o.tail !== null &&
                Wt() > O0 &&
                ((e.flags |= 128), (A = !0), Es(o, !1), (e.lanes = 4194304));
            }
          else {
            if (!A)
              if (((a = k0(i)), a !== null)) {
                if (
                  ((e.flags |= 128),
                  (A = !0),
                  (a = a.updateQueue),
                  (e.updateQueue = a),
                  Hc(e, a),
                  Es(o, !0),
                  o.tail === null &&
                    o.tailMode !== "collapsed" &&
                    o.tailMode !== "visible" &&
                    !i.alternate &&
                    !X)
                )
                  return (ka(e), null);
              } else
                2 * Wt() - o.renderingStartTime > O0 &&
                  t !== 536870912 &&
                  ((e.flags |= 128), (A = !0), Es(o, !1), (e.lanes = 4194304));
            o.isBackwards
              ? ((i.sibling = e.child), (e.child = i))
              : ((a = o.last),
                a !== null ? (a.sibling = i) : (e.child = i),
                (o.last = i));
          }
          if (o.tail !== null) {
            a = o.tail;
            a: {
              for (t = a; t !== null;) {
                if (t.alternate !== null) {
                  t = !1;
                  break a;
                }
                t = t.sibling;
              }
              t = !0;
            }
            return (
              (o.rendering = a),
              (o.tail = a.sibling),
              (o.renderingStartTime = Wt()),
              (a.sibling = null),
              (i = rt.current),
              (i = A ? (i & 1) | 2 : i & 1),
              o.tailMode === "visible" || o.tailMode === "collapsed" || !t || X
                ? zs(e, i)
                : ((t = i), Fa(lt, e), Fa(rt, t), gt === null && (gt = e)),
              X && cA(e, o.treeForkCount),
              a
            );
          }
          return (ka(e), null);
        case 22:
        case 23:
          return (
            Zt(e),
            $h(),
            (o = e.memoizedState !== null),
            a !== null
              ? (a.memoizedState !== null) !== o && (e.flags |= 8192)
              : o && (e.flags |= 8192),
            o
              ? (t & 536870912) !== 0 &&
                (e.flags & 128) === 0 &&
                (ka(e), e.subtreeFlags & 6 && (e.flags |= 8192))
              : ka(e),
            (t = e.updateQueue),
            t !== null && Hc(e, t.retryQueue),
            (t = null),
            a !== null &&
              a.memoizedState !== null &&
              a.memoizedState.cachePool !== null &&
              (t = a.memoizedState.cachePool.pool),
            (o = null),
            e.memoizedState !== null &&
              e.memoizedState.cachePool !== null &&
              (o = e.memoizedState.cachePool.pool),
            o !== t && (e.flags |= 2048),
            a !== null && nt(Yi),
            null
          );
        case 24:
          return (
            (t = null),
            a !== null && (t = a.memoizedState.cache),
            e.memoizedState.cache !== t && (e.flags |= 2048),
            pA(je),
            ka(e),
            null
          );
        case 25:
          return null;
        case 30:
          return ((e.flags |= 33554432), ka(e), null);
      }
      throw Error(U(156, e.tag));
    }
    function ER(a, e) {
      switch ((Jh(e), e.tag)) {
        case 1:
          return (
            (a = e.flags),
            a & 65536 ? ((e.flags = (a & -65537) | 128), e) : null
          );
        case 3:
          return (
            pA(je),
            cr(),
            (a = e.flags),
            (a & 65536) !== 0 && (a & 128) === 0
              ? ((e.flags = (a & -65537) | 128), e)
              : null
          );
        case 26:
        case 27:
        case 5:
          return (S0(e), null);
        case 31:
          if (e.memoizedState !== null) {
            if ((Zt(e), e.alternate === null)) throw Error(U(340));
            Oi();
          }
          return (
            (a = e.flags),
            a & 65536 ? ((e.flags = (a & -65537) | 128), e) : null
          );
        case 13:
          if (
            (Zt(e), (a = e.memoizedState), a !== null && a.dehydrated !== null)
          ) {
            if (e.alternate === null) throw Error(U(340));
            Oi();
          }
          return (
            (a = e.flags),
            a & 65536 ? ((e.flags = (a & -65537) | 128), e) : null
          );
        case 19:
          return (
            ag(e),
            (a = e.flags),
            a & 65536
              ? ((e.flags = (a & -65537) | 128),
                (a = e.memoizedState),
                a !== null && ((a.rendering = null), (a.tail = null)),
                (e.flags |= 4),
                e)
              : null
          );
        case 4:
          return (cr(), null);
        case 10:
          return (pA(e.type), null);
        case 22:
        case 23:
          return (
            Zt(e),
            $h(),
            a !== null && nt(Yi),
            (a = e.flags),
            a & 65536 ? ((e.flags = (a & -65537) | 128), e) : null
          );
        case 24:
          return (pA(je), null);
        case 25:
          return null;
        default:
          return null;
      }
    }
    function VC(a, e) {
      switch ((Jh(e), e.tag)) {
        case 3:
          (pA(je), cr());
          break;
        case 26:
        case 27:
        case 5:
          S0(e);
          break;
        case 4:
          cr();
          break;
        case 31:
          e.memoizedState !== null && Zt(e);
          break;
        case 13:
          Zt(e);
          break;
        case 19:
          ag(e);
          break;
        case 10:
          pA(e.type);
          break;
        case 22:
        case 23:
          (Zt(e), $h(), a !== null && nt(Yi));
          break;
        case 24:
          pA(je);
      }
    }
    function ul(a, e) {
      try {
        var t = e.updateQueue,
          o = t !== null ? t.lastEffect : null;
        if (o !== null) {
          var A = o.next;
          t = A;
          do {
            if ((t.tag & a) === a) {
              o = void 0;
              var i = t.create,
                n = t.inst;
              ((o = i()), (n.destroy = o));
            }
            t = t.next;
          } while (t !== A);
        }
      } catch (r) {
        Ea(e, e.return, r);
      }
    }
    function ci(a, e, t) {
      try {
        var o = e.updateQueue,
          A = o !== null ? o.lastEffect : null;
        if (A !== null) {
          var i = A.next;
          o = i;
          do {
            if ((o.tag & a) === a) {
              var n = o.inst,
                r = n.destroy;
              if (r !== void 0) {
                ((n.destroy = void 0), (A = e));
                var s = t,
                  l = r;
                try {
                  l();
                } catch (m) {
                  Ea(A, s, m);
                }
              }
            }
            o = o.next;
          } while (o !== i);
        }
      } catch (m) {
        Ea(e, e.return, m);
      }
    }
    function EC(a) {
      var e = a.updateQueue;
      if (e !== null) {
        var t = a.stateNode;
        try {
          Dq(e, t);
        } catch (o) {
          Ea(a, a.return, o);
        }
      }
    }
    function SC(a, e, t) {
      ((t.props = Wi(a.type, a.memoizedProps)), (t.state = a.memoizedState));
      try {
        t.componentWillUnmount();
      } catch (o) {
        Ea(a, e, o);
      }
    }
    function Yo(a, e) {
      try {
        var t = a.ref;
        if (t !== null) {
          switch (a.tag) {
            case 26:
            case 27:
            case 5:
              var o = a.stateNode;
              break;
            case 30:
              var A = a.stateNode,
                i = hA(a.memoizedProps, A);
              ((A.ref === null || A.ref.name !== i) && (A.ref = m4(i)),
                (o = A.ref));
              break;
            case 7:
              if (a.stateNode === null) {
                var n = new _t(a);
                (Nt(a.child, !1, sF, n, void 0, void 0), (a.stateNode = n));
              }
              o = a.stateNode;
              break;
            default:
              o = a.stateNode;
          }
          typeof t == "function" ? (a.refCleanup = t(o)) : (t.current = o);
        }
      } catch (r) {
        Ea(a, e, r);
      }
    }
    function ot(a, e) {
      var t = a.ref,
        o = a.refCleanup;
      if (t !== null)
        if (typeof o == "function")
          try {
            o();
          } catch (A) {
            Ea(a, e, A);
          } finally {
            ((a.refCleanup = null),
              (a = a.alternate),
              a != null && (a.refCleanup = null));
          }
        else if (typeof t == "function")
          try {
            t(null);
          } catch (A) {
            Ea(a, e, A);
          }
        else t.current = null;
    }
    function K0(a, e) {
      if (
        (a.tag === 5 || a.tag === 27 || a.tag === 6) &&
        a.alternate === null &&
        e !== null
      )
        for (var t = 0; t < e.length; t++) h4(a.stateNode, e[t]);
    }
    function JE(a) {
      for (
        var e = a.return;
        e !== null && (Ig(e) && h4(a.stateNode, e.stateNode), !gg(e));
      )
        e = e.return;
    }
    function Ys(a) {
      for (
        var e = a.return;
        e !== null && (Ig(e) && lF(a.stateNode, e.stateNode), !gg(e));
      )
        e = e.return;
    }
    function gg(a) {
      return a.tag === 5 || a.tag === 3 || a.tag === 27;
    }
    function Ig(a) {
      return a && a.tag === 7 && a.stateNode !== null;
    }
    function nh(a) {
      var e = a.type,
        t = a.memoizedProps,
        o = a.stateNode;
      try {
        a: switch (e) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            t.autoFocus && o.focus();
            break a;
          case "img":
            t.src ? (o.src = t.src) : t.srcSet && (o.srcset = t.srcSet);
        }
      } catch (A) {
        Ea(a, a.return, A);
      }
    }
    function uf(a, e, t) {
      try {
        var o = a.stateNode;
        (ZR(o, a.type, t, e), (o[Kt] = e));
      } catch (A) {
        Ea(a, a.return, A);
      }
    }
    function qC(a) {
      return (
        a.tag === 5 ||
        a.tag === 3 ||
        a.tag === 26 ||
        (a.tag === 27 && pi(a.type)) ||
        a.tag === 4
      );
    }
    function pf(a) {
      a: for (;;) {
        for (; a.sibling === null;) {
          if (a.return === null || qC(a.return)) return null;
          a = a.return;
        }
        for (
          a.sibling.return = a.return, a = a.sibling;
          a.tag !== 5 && a.tag !== 6 && a.tag !== 18;
        ) {
          if (
            (a.tag === 27 && pi(a.type)) ||
            a.flags & 2 ||
            a.child === null ||
            a.tag === 4
          )
            continue a;
          ((a.child.return = a), (a = a.child));
        }
        if (!(a.flags & 2)) return a.stateNode;
      }
    }
    function rh(a, e, t, o) {
      var A = a.tag;
      if (A === 5 || A === 6)
        ((A = a.stateNode),
          e
            ? (t.nodeType === 9
                ? t.body
                : t.nodeName === "HTML"
                  ? t.ownerDocument.body
                  : t
              ).insertBefore(A, e)
            : ((e =
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                    ? t.ownerDocument.body
                    : t),
              e.appendChild(A),
              (t = t._reactRootContainer),
              t != null || e.onclick !== null || (e.onclick = Oo)),
          K0(a, o),
          (ca = !0));
      else if (
        A !== 4 &&
        (A === 27 &&
          (K0(a, o), (o = null), pi(a.type) && ((t = a.stateNode), (e = null))),
        (a = a.child),
        a !== null)
      )
        for (rh(a, e, t, o), a = a.sibling; a !== null;)
          (rh(a, e, t, o), (a = a.sibling));
    }
    function x0(a, e, t, o) {
      var A = a.tag;
      if (A === 5 || A === 6)
        ((A = a.stateNode),
          e ? t.insertBefore(A, e) : t.appendChild(A),
          K0(a, o),
          (ca = !0));
      else if (
        A !== 4 &&
        (A === 27 && (K0(a, o), (o = null), pi(a.type) && (t = a.stateNode)),
        (a = a.child),
        a !== null)
      )
        for (x0(a, e, t, o), a = a.sibling; a !== null;)
          (x0(a, e, t, o), (a = a.sibling));
    }
    function CC(a) {
      var e = a.stateNode,
        t = a.memoizedProps;
      try {
        for (var o = a.type, A = e.attributes; A.length;)
          e.removeAttributeNode(A[0]);
        (st(e, o, t), (e[At] = a), (e[Kt] = t));
      } catch (i) {
        Ea(a, a.return, i);
      }
    }
    var Y0 = !1,
      Lt = null;
    function zE(a) {
      (a.tag === 30 || (a.subtreeFlags & 33554432) !== 0) && (Y0 = !0);
    }
    var Go = null;
    function PE() {
      var a = Go;
      return ((Go = null), a);
    }
    var Rt = 0;
    function Qr(a, e, t, o, A) {
      return ((Rt = 0), MC(a.child, e, t, o, A));
    }
    function MC(a, e, t, o, A) {
      for (var i = !1; a !== null;) {
        if (a.tag === 5) {
          var n = a.stateNode;
          if (o !== null) {
            var r = Uh(n);
            (o.push(r), r.view && (i = !0));
          } else i || (Uh(n).view && (i = !0));
          ((Y0 = !0), s4(n, Rt === 0 ? e : e + "_" + Rt, t), Rt++);
        } else
          (a.tag !== 22 || a.memoizedState === null) &&
            ((a.tag === 30 && A) || (MC(a.child, e, t, o, A) && (i = !0)));
        a = a.sibling;
      }
      return i;
    }
    function Ho(a, e) {
      for (; a !== null;)
        (a.tag === 5
          ? l4(a.stateNode, a.memoizedProps)
          : (a.tag !== 22 || a.memoizedState === null) &&
            ((a.tag === 30 && e) || Ho(a.child, e)),
          (a = a.sibling));
    }
    function c0(a) {
      if ((a.subtreeFlags & 18874368) !== 0)
        for (a = a.child; a !== null;) {
          if (
            (a.tag !== 22 || a.memoizedState === null) &&
            (c0(a),
            a.tag === 30 && (a.flags & 18874368) !== 0 && a.stateNode.paired)
          ) {
            var e = a.memoizedProps;
            if (e.name == null || e.name === "auto") throw Error(U(544));
            var t = e.name;
            ((e = SA(e.default, e.share)),
              e !== "none" && (Qr(a, t, e, null, !1) || Ho(a.child, !1)));
          }
          a = a.sibling;
        }
    }
    function sh(a, e) {
      if (a.tag === 30) {
        var t = a.stateNode,
          o = a.memoizedProps,
          A = hA(o, t),
          i = SA(o.default, t.paired ? o.share : o.enter);
        i !== "none"
          ? Qr(a, A, i, null, !1)
            ? (c0(a), t.paired || e || hr(a, o.onEnter))
            : Ho(a.child, !1)
          : c0(a);
      } else if ((a.subtreeFlags & 33554432) !== 0)
        for (a = a.child; a !== null;) (sh(a, e), (a = a.sibling));
      else c0(a);
    }
    function lh(a) {
      if (Lt !== null && Lt.size !== 0) {
        var e = Lt;
        if ((a.subtreeFlags & 18874368) !== 0)
          for (a = a.child; a !== null;) {
            if (a.tag !== 22 || a.memoizedState === null) {
              if (a.tag === 30 && (a.flags & 18874368) !== 0) {
                var t = a.memoizedProps,
                  o = t.name;
                if (o != null && o !== "auto") {
                  var A = e.get(o);
                  if (A !== void 0) {
                    var i = SA(t.default, t.share);
                    if (
                      (i !== "none" &&
                        (Qr(a, o, i, null, !1)
                          ? ((i = a.stateNode),
                            (A.paired = i),
                            (i.paired = A),
                            hr(a, t.onShare))
                          : Ho(a.child, !1)),
                      e.delete(o),
                      e.size === 0)
                    )
                      break;
                  }
                }
              }
              lh(a);
            }
            a = a.sibling;
          }
      }
    }
    function ch(a) {
      if (a.tag === 30) {
        var e = a.memoizedProps,
          t = hA(e, a.stateNode),
          o = Lt !== null ? Lt.get(t) : void 0,
          A = SA(e.default, o !== void 0 ? e.share : e.exit);
        (A !== "none" &&
          (Qr(a, t, A, null, !1)
            ? o !== void 0
              ? ((A = a.stateNode),
                (o.paired = A),
                (A.paired = o),
                Lt.delete(t),
                hr(a, e.onShare))
              : hr(a, e.onExit)
            : Ho(a.child, !1)),
          Lt !== null && lh(a));
      } else if ((a.subtreeFlags & 33554432) !== 0)
        for (a = a.child; a !== null;) (ch(a), (a = a.sibling));
      else Lt !== null && lh(a);
    }
    function yC(a) {
      for (a = a.child; a !== null;) {
        if (a.tag === 30) {
          var e = a.memoizedProps,
            t = hA(e, a.stateNode);
          ((e = SA(e.default, e.update)),
            (a.flags &= -5),
            e !== "none" && Qr(a, t, e, (a.memoizedState = []), !1));
        } else (a.subtreeFlags & 33554432) !== 0 && yC(a);
        a = a.sibling;
      }
    }
    function mh(a) {
      if ((a.subtreeFlags & 18874368) !== 0)
        for (a = a.child; a !== null;) {
          if (a.tag !== 22 || a.memoizedState === null) {
            if (a.tag === 30 && (a.flags & 18874368) !== 0) {
              var e = a.stateNode;
              e.paired !== null && ((e.paired = null), Ho(a.child, !1));
            }
            mh(a);
          }
          a = a.sibling;
        }
    }
    function m0(a) {
      if (a.tag === 30) ((a.stateNode.paired = null), Ho(a.child, !1), mh(a));
      else if ((a.subtreeFlags & 33554432) !== 0)
        for (a = a.child; a !== null;) (m0(a), (a = a.sibling));
      else mh(a);
    }
    function QC(a) {
      for (a = a.child; a !== null;)
        (a.tag === 30
          ? Ho(a.child, !1)
          : (a.subtreeFlags & 33554432) !== 0 && QC(a),
          (a = a.sibling));
    }
    function dg(a, e, t, o, A, i, n) {
      for (var r = !1; e !== null;) {
        if (e.tag === 5) {
          var s = e.stateNode;
          if (i !== null && Rt < i.length) {
            var l = i[Rt],
              m = Uh(s);
            (l.view || m.view) && (r = !0);
            var f;
            if ((f = (a.flags & 4) === 0))
              if (m.clip) f = !0;
              else {
                f = l.rect;
                var c = m.rect;
                f =
                  f.y !== c.y ||
                  f.x !== c.x ||
                  f.height !== c.height ||
                  f.width !== c.width;
              }
            (f && (a.flags |= 4),
              m.abs
                ? (m = !l.abs)
                : ((l = l.rect),
                  (m = m.rect),
                  (m = l.height !== m.height || l.width !== m.width)),
              m && (a.flags |= 32));
          } else a.flags |= 32;
          ((a.flags & 4) !== 0 && s4(s, Rt === 0 ? t : t + "_" + Rt, A),
            (r && (a.flags & 4) !== 0) ||
              (Go === null && (Go = []),
              Go.push(s, Rt === 0 ? o : o + "_" + Rt, e.memoizedProps)),
            Rt++);
        } else
          (e.tag !== 22 || e.memoizedState === null) &&
            (e.tag === 30 && n
              ? (a.flags |= e.flags & 32)
              : dg(a, e.child, t, o, A, i, n) && (r = !0));
        e = e.sibling;
      }
      return r;
    }
    function UC(a, e) {
      for (a = a.child; a !== null;) {
        if (a.tag === 30) {
          var t = a.memoizedProps,
            o = a.stateNode,
            A = hA(t, o),
            i = SA(t.default, t.update);
          if (e) {
            o = o.clones;
            var n = o === null ? null : o.map(PR);
          } else ((n = a.memoizedState), (a.memoizedState = null));
          o = a;
          var r = a.child;
          ((Rt = 0),
            (A = dg(o, r, A, A, i, n, !1)),
            (a.flags & 4) !== 0 && A && (e || hr(a, t.onUpdate)));
        } else (a.subtreeFlags & 33554432) !== 0 && UC(a, e);
        a = a.sibling;
      }
    }
    var _e = !1,
      ha = !1,
      No = !1,
      ff = !1,
      XE = typeof WeakSet == "function" ? WeakSet : Set,
      $e = null,
      Ko = !1,
      Bs = !1,
      G0 = !1,
      uh = !1;
    function SR(a, e, t) {
      if (((a = a.containerInfo), (Mh = Sr), (a = uq(a)), Zh(a))) {
        if ("selectionStart" in a)
          var o = { start: a.selectionStart, end: a.selectionEnd };
        else
          a: {
            o = ((o = a.ownerDocument) && o.defaultView) || window;
            var A = o.getSelection && o.getSelection();
            if (A && A.rangeCount !== 0) {
              o = A.anchorNode;
              var i = A.anchorOffset,
                n = A.focusNode;
              A = A.focusOffset;
              try {
                (o.nodeType, n.nodeType);
              } catch {
                o = null;
                break a;
              }
              var r = 0,
                s = -1,
                l = -1,
                m = 0,
                f = 0,
                c = a,
                h = null;
              e: for (;;) {
                for (
                  var S;
                  c !== o || (i !== 0 && c.nodeType !== 3) || (s = r + i),
                    c !== n || (A !== 0 && c.nodeType !== 3) || (l = r + A),
                    c.nodeType === 3 && (r += c.nodeValue.length),
                    (S = c.firstChild) !== null;
                )
                  ((h = c), (c = S));
                for (;;) {
                  if (c === a) break e;
                  if (
                    (h === o && ++m === i && (s = r),
                    h === n && ++f === A && (l = r),
                    (S = c.nextSibling) !== null)
                  )
                    break;
                  ((c = h), (h = c.parentNode));
                }
                c = S;
              }
              o = s === -1 || l === -1 ? null : { start: s, end: l };
            } else o = null;
          }
        o = o || { start: 0, end: 0 };
      } else o = null;
      for (
        yh = { focusedElem: a, selectionRange: o },
          Sr = !1,
          t = (t & 335544064) === t,
          $e = e,
          e = t ? 9270 : 1024;
        $e !== null;
      ) {
        if (((a = $e), t && ((o = a.deletions), o !== null)))
          for (i = 0; i < o.length; i++) t && ch(o[i]);
        if (a.alternate === null && (a.flags & 2) !== 0) (t && zE(a), Wc(t));
        else {
          if (a.tag === 22) {
            if (((o = a.alternate), a.memoizedState !== null)) {
              (o !== null && o.memoizedState === null && t && ch(o), Wc(t));
              continue;
            } else if (o !== null && o.memoizedState !== null) {
              (t && zE(a), Wc(t));
              continue;
            }
          }
          ((o = a.child),
            (a.subtreeFlags & e) !== 0 && o !== null
              ? ((o.return = a), ($e = o))
              : (t && yC(a), Wc(t)));
        }
      }
      Lt = null;
    }
    function Wc(a) {
      for (; $e !== null;) {
        var e = $e,
          t = a,
          o = e.alternate,
          A = e.flags;
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if ((A & 1024) !== 0 && o !== null) {
              ((t = void 0), (A = o.memoizedProps), (o = o.memoizedState));
              var i = e.stateNode;
              try {
                var n = Wi(e.type, A);
                ((t = i.getSnapshotBeforeUpdate(n, o)),
                  (i.__reactInternalSnapshotBeforeUpdate = t));
              } catch (r) {
                Ea(e, e.return, r);
              }
            }
            break;
          case 3:
            if ((A & 1024) !== 0) {
              if (((o = e.stateNode.containerInfo), (t = o.nodeType), t === 9))
                Bh(o);
              else if (t === 1)
                switch (o.nodeName) {
                  case "HEAD":
                  case "HTML":
                  case "BODY":
                    Bh(o);
                    break;
                  default:
                    o.textContent = "";
                }
            }
            break;
          case 5:
          case 26:
          case 27:
          case 6:
          case 4:
          case 17:
            break;
          case 30:
            t &&
              o !== null &&
              ((t = hA(o.memoizedProps, o.stateNode)),
              (A = e.memoizedProps),
              (A = SA(A.default, A.update)),
              A !== "none" && Qr(o, t, A, (o.memoizedState = []), !0));
            break;
          default:
            if ((A & 1024) !== 0) throw Error(U(163));
        }
        if (((o = e.sibling), o !== null)) {
          ((o.return = e.return), ($e = o));
          break;
        }
        $e = e.return;
      }
    }
    function BC(a, e, t) {
      var o = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          (xo(a, t), o & 4 && ul(5, t));
          break;
        case 1:
          if ((xo(a, t), o & 4))
            if (((a = t.stateNode), e === null))
              try {
                a.componentDidMount();
              } catch (n) {
                Ea(t, t.return, n);
              }
            else {
              var A = Wi(t.type, e.memoizedProps);
              e = e.memoizedState;
              try {
                a.componentDidUpdate(
                  A,
                  e,
                  a.__reactInternalSnapshotBeforeUpdate,
                );
              } catch (n) {
                Ea(t, t.return, n);
              }
            }
          (o & 64 && EC(t), o & 512 && Yo(t, t.return));
          break;
        case 3:
          if ((xo(a, t), o & 64 && ((a = t.updateQueue), a !== null))) {
            if (((e = null), t.child !== null))
              switch (t.child.tag) {
                case 27:
                case 5:
                  e = t.child.stateNode;
                  break;
                case 1:
                  e = t.child.stateNode;
              }
            try {
              Dq(a, e);
            } catch (n) {
              Ea(t, t.return, n);
            }
          }
          break;
        case 27:
          e === null && o & 4 && CC(t);
        case 26:
        case 5:
          (xo(a, t), e === null && o & 4 && nh(t), o & 512 && Yo(t, t.return));
          break;
        case 12:
          xo(a, t);
          break;
        case 31:
          (xo(a, t), o & 4 && RC(a, t));
          break;
        case 13:
          (xo(a, t),
            o & 4 && FC(a, t),
            o & 64 &&
              ((a = t.memoizedState),
              a !== null &&
                ((a = a.dehydrated),
                a !== null && ((t = FR.bind(null, t)), uF(a, t)))));
          break;
        case 22:
          if (((o = t.memoizedState !== null || _e), !o)) {
            var i = (e !== null && e.memoizedState !== null) || ha;
            ((e = _e),
              (A = ha),
              (_e = o),
              (ha = i) && !A
                ? ((o = 2),
                  (t.subtreeFlags & 8772) !== 0 && (o |= 1),
                  qo(a, t, o))
                : xo(a, t),
              (_e = e),
              (ha = A));
          }
          break;
        case 30:
          (xo(a, t), o & 512 && Yo(t, t.return));
          break;
        case 7:
          o & 512 && Yo(t, t.return);
        default:
          xo(a, t);
      }
    }
    function ph(a, e) {
      for (a = a.child; a !== null;) (TC(a, e), (a = a.sibling));
    }
    function TC(a, e) {
      switch (a.tag) {
        case 5:
        case 26:
          try {
            var t = a.stateNode;
            if (e) {
              var o = t.style;
              typeof o.setProperty == "function"
                ? o.setProperty("display", "none", "important")
                : (o.display = "none");
            } else {
              var A = a.stateNode,
                i = a.memoizedProps.style,
                n = i != null && i.hasOwnProperty("display") ? i.display : null;
              A.style.display =
                n == null || typeof n == "boolean" ? "" : ("" + n).trim();
            }
          } catch (s) {
            Ea(a, a.return, s);
          }
          fh(a, e);
          break;
        case 6:
          try {
            ((a.stateNode.nodeValue = e ? "" : a.memoizedProps), (ca = !0));
          } catch (s) {
            Ea(a, a.return, s);
          }
          break;
        case 18:
          try {
            var r = a.stateNode;
            e ? pS(r, !0) : pS(a.stateNode, !1);
          } catch (s) {
            Ea(a, a.return, s);
          }
          break;
        case 22:
        case 23:
          a.memoizedState === null && ph(a, e);
          break;
        default:
          ph(a, e);
      }
    }
    function fh(a, e) {
      if (a.subtreeFlags & 67108864)
        for (a = a.child; a !== null;) {
          a: {
            var t = a,
              o = e;
            switch (t.tag) {
              case 4:
                TC(t, o);
                break a;
              case 22:
                t.memoizedState === null && fh(t, o);
                break a;
              default:
                fh(t, o);
            }
          }
          a = a.sibling;
        }
    }
    function DC(a) {
      var e = a.alternate;
      (e !== null && ((a.alternate = null), DC(e)),
        (a.child = null),
        (a.deletions = null),
        (a.sibling = null),
        a.tag === 5 && ((e = a.stateNode), e !== null && z0(e)),
        (a.stateNode = null),
        (a.return = null),
        (a.dependencies = null),
        (a.memoizedProps = null),
        (a.memoizedState = null),
        (a.pendingProps = null),
        (a.stateNode = null),
        (a.updateQueue = null));
    }
    var Ga = null,
      Dt = !1;
    function So(a, e, t) {
      for (t = t.child; t !== null;) (kC(a, e, t), (t = t.sibling));
    }
    function kC(a, e, t) {
      if (Jt && typeof Jt.onCommitFiberUnmount == "function")
        try {
          Jt.onCommitFiberUnmount(il, t);
        } catch {}
      switch (t.tag) {
        case 26:
          (ha || ot(t, e),
            So(a, e, t),
            t.memoizedState
              ? t.memoizedState.count--
              : t.stateNode &&
                !ha &&
                ((t = t.stateNode), t.parentNode.removeChild(t)));
          break;
        case 27:
          (ha || ot(t, e), Ys(t));
          var o = Ga,
            A = Dt;
          (pi(t.type) && ((Ga = t.stateNode), (Dt = !1)),
            So(a, e, t),
            d4(t.stateNode, t.type, t.memoizedProps),
            (Ga = o),
            (Dt = A));
          break;
        case 5:
          (ha || ot(t, e), Ys(t));
        case 6:
          if (
            (t.tag === 6 && Ys(t),
            (o = Ga),
            (A = Dt),
            (Ga = null),
            So(a, e, t),
            (Ga = o),
            (Dt = A),
            Ga !== null)
          )
            if (Dt)
              try {
                ((Ga.nodeType === 9
                  ? Ga.body
                  : Ga.nodeName === "HTML"
                    ? Ga.ownerDocument.body
                    : Ga
                ).removeChild(t.stateNode),
                  (ca = !0));
              } catch (i) {
                Ea(t, e, i);
              }
            else
              try {
                (Ga.removeChild(t.stateNode), (ca = !0));
              } catch (i) {
                Ea(t, e, i);
              }
          break;
        case 18:
          Ga !== null &&
            (Dt
              ? ((a = Ga),
                uS(
                  a.nodeType === 9
                    ? a.body
                    : a.nodeName === "HTML"
                      ? a.ownerDocument.body
                      : a,
                  t.stateNode,
                ),
                qr(a))
              : uS(Ga, t.stateNode));
          break;
        case 4:
          ((o = Ga),
            (A = Dt),
            (Ga = t.stateNode.containerInfo),
            (Dt = !0),
            So(a, e, t),
            (Ga = o),
            (Dt = A));
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          (ci(2, t, e), ha || ci(4, t, e), So(a, e, t));
          break;
        case 1:
          (ha ||
            (ot(t, e),
            (o = t.stateNode),
            typeof o.componentWillUnmount == "function" && SC(t, e, o)),
            So(a, e, t));
          break;
        case 21:
          So(a, e, t);
          break;
        case 22:
          ((ha = (o = ha) || t.memoizedState !== null), So(a, e, t), (ha = o));
          break;
        case 30:
          (ot(t, e), So(a, e, t));
          break;
        case 7:
          (ha || ot(t, e), So(a, e, t));
          break;
        default:
          So(a, e, t);
      }
    }
    function RC(a, e) {
      if (
        e.memoizedState === null &&
        ((a = e.alternate), a !== null && ((a = a.memoizedState), a !== null))
      ) {
        a = a.dehydrated;
        try {
          qr(a);
        } catch (t) {
          Ea(e, e.return, t);
        }
      }
    }
    function FC(a, e) {
      if (
        e.memoizedState === null &&
        ((a = e.alternate),
        a !== null &&
          ((a = a.memoizedState),
          a !== null && ((a = a.dehydrated), a !== null)))
      )
        try {
          qr(a);
        } catch (t) {
          Ea(e, e.return, t);
        }
    }
    function qR(a) {
      switch (a.tag) {
        case 31:
        case 13:
        case 19:
          var e = a.stateNode;
          return (e === null && (e = a.stateNode = new XE()), e);
        case 22:
          return (
            (a = a.stateNode),
            (e = a._retryCache),
            e === null && (e = a._retryCache = new XE()),
            e
          );
        default:
          throw Error(U(435, a.tag));
      }
    }
    function Jc(a, e) {
      var t = qR(a);
      e.forEach(function (o) {
        if (!t.has(o)) {
          t.add(o);
          var A = wR.bind(null, a, o);
          o.then(A, A);
        }
      });
    }
    function St(a, e, t) {
      var o = e.deletions;
      if (o !== null)
        for (var A = 0; A < o.length; A++) {
          var i = o[A],
            n = a,
            r = e,
            s = r;
          a: for (; s !== null;) {
            switch (s.tag) {
              case 27:
                if (pi(s.type)) {
                  ((Ga = s.stateNode), (Dt = !1));
                  break a;
                }
                break;
              case 5:
                ((Ga = s.stateNode), (Dt = !1));
                break a;
              case 3:
              case 4:
                ((Ga = s.stateNode.containerInfo), (Dt = !0));
                break a;
            }
            s = s.return;
          }
          if (Ga === null) throw Error(U(160));
          (kC(n, r, i),
            (Ga = null),
            (Dt = !1),
            (n = i.alternate),
            n !== null && (n.return = null),
            (i.return = null));
        }
      if (e.subtreeFlags & 13886)
        for (e = e.child; e !== null;) (wC(e, a, t), (e = e.sibling));
    }
    var Co = null;
    function wC(a, e, t) {
      var o = a.alternate,
        A = a.flags;
      switch (a.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          if (
            A & 4 &&
            ((o = a.updateQueue),
            (o = o !== null ? o.events : null),
            o !== null)
          )
            for (var i = 0; i < o.length; i++) {
              var n = o[i];
              n.ref.impl = n.nextImpl;
            }
          (St(e, a, t),
            qt(a),
            A & 4 && (ci(3, a, a.return), ul(3, a), ci(5, a, a.return)));
          break;
        case 1:
          (St(e, a, t),
            qt(a),
            A & 512 && (ha || o === null || ot(o, o.return)),
            A & 64 &&
              _e &&
              ((a = a.updateQueue),
              a !== null &&
                ((e = a.callbacks),
                e !== null &&
                  ((t = a.shared.hiddenCallbacks),
                  (a.shared.hiddenCallbacks = t === null ? e : t.concat(e))))));
          break;
        case 26:
          if (
            ((i = Co),
            St(e, a, t),
            qt(a),
            A & 512 && (ha || o === null || ot(o, o.return)),
            A & 4)
          )
            if (
              ((A = o !== null ? o.memoizedState : null),
              (t = a.memoizedState),
              o === null)
            )
              if (t === null)
                if (a.stateNode === null)
                  if (_e)
                    a.stateNode = r4(
                      a.type,
                      a.memoizedProps,
                      e.containerInfo,
                      a,
                    );
                  else {
                    a: {
                      ((e = a.type),
                        (t = a.memoizedProps),
                        (A = i.ownerDocument || i));
                      e: switch (e) {
                        case "title":
                          ((o = A.getElementsByTagName("title")[0]),
                            (!o ||
                              o[sl] ||
                              o[At] ||
                              o.namespaceURI === "http://www.w3.org/2000/svg" ||
                              o.hasAttribute("itemprop")) &&
                              ((o = A.createElement(e)),
                              A.head.insertBefore(
                                o,
                                A.querySelector("head > title"),
                              )),
                            st(o, e, t),
                            (o[At] = a),
                            at(o),
                            (e = o));
                          break a;
                        case "link":
                          if (
                            (i = SS("link", "href", A).get(e + (t.href || "")))
                          ) {
                            for (n = 0; n < i.length; n++)
                              if (
                                ((o = i[n]),
                                o.getAttribute("href") ===
                                  (t.href == null || t.href === ""
                                    ? null
                                    : t.href) &&
                                  o.getAttribute("rel") ===
                                    (t.rel == null ? null : t.rel) &&
                                  o.getAttribute("title") ===
                                    (t.title == null ? null : t.title) &&
                                  o.getAttribute("crossorigin") ===
                                    (t.crossOrigin == null
                                      ? null
                                      : t.crossOrigin))
                              ) {
                                i.splice(n, 1);
                                break e;
                              }
                          }
                          ((o = A.createElement(e)),
                            st(o, e, t),
                            A.head.appendChild(o));
                          break;
                        case "meta":
                          if (
                            (i = SS("meta", "content", A).get(
                              e + (t.content || ""),
                            ))
                          ) {
                            for (n = 0; n < i.length; n++)
                              if (
                                ((o = i[n]),
                                o.getAttribute("content") ===
                                  (t.content == null ? null : "" + t.content) &&
                                  o.getAttribute("name") ===
                                    (t.name == null ? null : t.name) &&
                                  o.getAttribute("property") ===
                                    (t.property == null ? null : t.property) &&
                                  o.getAttribute("http-equiv") ===
                                    (t.httpEquiv == null
                                      ? null
                                      : t.httpEquiv) &&
                                  o.getAttribute("charset") ===
                                    (t.charSet == null ? null : t.charSet))
                              ) {
                                i.splice(n, 1);
                                break e;
                              }
                          }
                          ((o = A.createElement(e)),
                            st(o, e, t),
                            A.head.appendChild(o));
                          break;
                        default:
                          throw Error(U(468, e));
                      }
                      ((o[At] = a), at(o), (e = o));
                    }
                    a.stateNode = e;
                  }
                else _e || kh(i, a.type, a.stateNode);
              else a.stateNode = ES(i, t, a.memoizedProps);
            else
              A !== t
                ? (A === null
                    ? ((e = o.stateNode),
                      e === null || ha || e.parentNode.removeChild(e))
                    : A.count--,
                  t === null
                    ? _e || kh(i, a.type, a.stateNode)
                    : ES(i, t, a.memoizedProps))
                : t === null &&
                  a.stateNode !== null &&
                  uf(a, a.memoizedProps, o.memoizedProps);
          break;
        case 27:
          (St(e, a, t),
            qt(a),
            A & 512 && (ha || o === null || ot(o, o.return)),
            o !== null && A & 4 && uf(a, a.memoizedProps, o.memoizedProps));
          break;
        case 5:
          if (
            ((i = No),
            (No = !1),
            St(e, a, t),
            (No = i),
            qt(a),
            A & 512 && (ha || o === null || ot(o, o.return)),
            a.flags & 32)
          ) {
            e = a.stateNode;
            try {
              (ur(e, ""), (ca = !0));
            } catch (m) {
              Ea(a, a.return, m);
            }
          }
          (A & 4 &&
            a.stateNode != null &&
            ((e = a.memoizedProps), uf(a, e, o !== null ? o.memoizedProps : e)),
            A & 1024 && (ff = !0));
          break;
        case 6:
          if ((St(e, a, t), qt(a), A & 4)) {
            if (a.stateNode === null) throw Error(U(162));
            ((e = a.memoizedProps), (t = a.stateNode));
            try {
              ((t.nodeValue = e), (ca = !0));
            } catch (m) {
              Ea(a, a.return, m);
            }
          }
          break;
        case 3:
          if (
            ((ca = !1),
            (h0 = null),
            (i = Co),
            (Co = al(e.containerInfo)),
            St(e, a, t),
            (Co = i),
            qt(a),
            A & 4 && o !== null && o.memoizedState.isDehydrated)
          )
            try {
              qr(e.containerInfo);
            } catch (m) {
              Ea(a, a.return, m);
            }
          (ff && ((ff = !1), NC(a)), (ca = !1));
          break;
        case 4:
          ((A = No),
            (No = _e),
            (o = oE()),
            (i = Co),
            (Co = al(a.stateNode.containerInfo)),
            St(e, a, t),
            qt(a),
            (Co = i),
            ca && Bs && (G0 = !0),
            (ca = o),
            (No = A));
          break;
        case 12:
          (St(e, a, t), qt(a));
          break;
        case 31:
          (St(e, a, t),
            qt(a),
            A & 4 &&
              ((e = a.updateQueue),
              e !== null && ((a.updateQueue = null), Jc(a, e))));
          break;
        case 13:
          (St(e, a, t),
            qt(a),
            a.child.flags & 8192 &&
              (a.memoizedState !== null) !=
                (o !== null && o.memoizedState !== null) &&
              (sm = Wt()),
            A & 4 &&
              ((e = a.updateQueue),
              e !== null && ((a.updateQueue = null), Jc(a, e))));
          break;
        case 22:
          ((i = a.memoizedState !== null),
            (n = o !== null && o.memoizedState !== null));
          var r = _e,
            s = ha,
            l = No;
          ((_e = r || i),
            (No = l || i),
            (ha = s || n),
            St(e, a, t),
            (ha = s),
            (No = l),
            (_e = r),
            qt(a),
            A & 8192 &&
              ((e = a.stateNode),
              (e._visibility = i ? e._visibility & -2 : e._visibility | 1),
              !i ||
                o === null ||
                n ||
                _e ||
                ha ||
                ((e = n || ha),
                (t = _e),
                (o = ha),
                (_e = i || _e),
                (ha = e),
                OA(a, 2),
                (_e = t),
                (ha = o)),
              (!i && No) || ph(a, i)),
            A & 4 &&
              ((e = a.updateQueue),
              e !== null &&
                ((t = e.retryQueue),
                t !== null && ((e.retryQueue = null), Jc(a, t)))));
          break;
        case 19:
          (St(e, a, t),
            qt(a),
            A & 4 &&
              ((e = a.updateQueue),
              e !== null && ((a.updateQueue = null), Jc(a, e))));
          break;
        case 30:
          (A & 512 && (ha || o === null || ot(o, o.return)),
            (A = oE()),
            (i = Bs),
            (n = (t & 335544064) === t),
            (r = a.memoizedProps),
            (Bs = n && SA(r.default, r.update) !== "none"),
            St(e, a, t),
            qt(a),
            n && o !== null && ca && (a.flags |= 4),
            (Bs = i),
            (ca = A));
          break;
        case 21:
          break;
        case 7:
          (A & 512 && (ha || o === null || ot(o, o.return)),
            o && o.stateNode !== null && (o.stateNode._fragmentFiber = a));
        default:
          (St(e, a, t), qt(a));
      }
    }
    function qt(a) {
      var e = a.flags;
      if (e & 2) {
        try {
          for (var t, o = a.return; o !== null;) {
            if (qC(o)) {
              t = o;
              break;
            }
            o = o.return;
          }
          o = null;
          for (var A = a.return; A !== null;) {
            if (Ig(A)) {
              var i = A.stateNode;
              o === null ? (o = [i]) : o.push(i);
            }
            if (gg(A)) break;
            A = A.return;
          }
          var n = o;
          if (t == null) throw Error(U(160));
          switch (t.tag) {
            case 27:
              var r = t.stateNode,
                s = pf(a);
              x0(a, s, r, n);
              break;
            case 5:
              var l = t.stateNode;
              t.flags & 32 && (ur(l, ""), (t.flags &= -33));
              var m = pf(a);
              x0(a, m, l, n);
              break;
            case 3:
            case 4:
              var f = t.stateNode.containerInfo,
                c = pf(a);
              rh(a, c, f, n);
              break;
            default:
              throw Error(U(161));
          }
        } catch (h) {
          Ea(a, a.return, h);
        }
        a.flags &= -3;
      }
      e & 4096 && (a.flags &= -4097);
    }
    function NC(a) {
      if (a.subtreeFlags & 1024)
        for (a = a.child; a !== null;) {
          var e = a;
          (NC(e),
            e.tag === 5 &&
              e.flags & 1024 &&
              ((e = e.stateNode), (Sr = !0), e.reset(), (Sr = !1)),
            (a = a.sibling));
        }
    }
    function Yn(a, e) {
      if (e.subtreeFlags & 9270)
        for (e = e.child; e !== null;) (KC(e, a), (e = e.sibling));
      else UC(e, !1);
    }
    function KC(a, e) {
      var t = a.alternate;
      if (t === null) sh(a, !1);
      else
        switch (a.tag) {
          case 3:
            if (((uh = Ko = !1), PE(), Yn(e, a), !Ko && !G0)) {
              if (((a = Go), a !== null))
                for (var o = 0; o < a.length; o += 3) {
                  t = a[o];
                  var A = a[o + 1];
                  (l4(t, a[o + 2]),
                    (t = t.ownerDocument.documentElement),
                    t !== null &&
                      t.animate(
                        { opacity: [0, 0], pointerEvents: ["none", "none"] },
                        {
                          duration: 0,
                          fill: "forwards",
                          pseudoElement: "::view-transition-group(" + A + ")",
                        },
                      ));
                }
              ((a = e.containerInfo),
                (a =
                  a.nodeType === 9
                    ? a.documentElement
                    : a.ownerDocument.documentElement),
                a !== null &&
                  a.style.viewTransitionName === "" &&
                  ((a.style.viewTransitionName = "none"),
                  a.animate(
                    { opacity: [0, 0], pointerEvents: ["none", "none"] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition-group(root)",
                    },
                  ),
                  a.animate(
                    { width: [0, 0], height: [0, 0] },
                    {
                      duration: 0,
                      fill: "forwards",
                      pseudoElement: "::view-transition",
                    },
                  )),
                (uh = !0));
            }
            Go = null;
            break;
          case 5:
            Yn(e, a);
            break;
          case 4:
            ((o = Ko), (Ko = !1), Yn(e, a), Ko && (G0 = !0), (Ko = o));
            break;
          case 22:
            a.memoizedState === null &&
              (t.memoizedState !== null ? sh(a, !1) : Yn(e, a));
            break;
          case 30:
            ((o = Ko), (A = PE()), (Ko = !1), Yn(e, a), Ko && (a.flags |= 4));
            var i = a.memoizedProps,
              n = a.stateNode;
            ((e = hA(i, n)), (n = hA(t.memoizedProps, n)));
            var r = SA(i.default, i.update);
            (r === "none"
              ? (e = !1)
              : ((i = t.memoizedState),
                (t.memoizedState = null),
                (t = a.child),
                (Rt = 0),
                (e = dg(a, t, e, n, r, i, !0)),
                Rt !== (i === null ? 0 : i.length) && (a.flags |= 32)),
              (a.flags & 4) !== 0 && e
                ? (hr(a, a.memoizedProps.onUpdate), (Go = A))
                : A !== null && (A.push.apply(A, Go), (Go = A)),
              (Ko = (a.flags & 32) !== 0 ? !0 : o));
            break;
          default:
            Yn(e, a);
        }
    }
    function xo(a, e) {
      if (e.subtreeFlags & 8772)
        for (e = e.child; e !== null;) (BC(a, e.alternate, e), (e = e.sibling));
    }
    function OA(a, e) {
      for (a = a.child; a !== null;) {
        var t = a,
          o = e;
        switch (t.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            (ci(4, t, t.return), OA(t, o));
            break;
          case 1:
            ot(t, t.return);
            var A = t.stateNode;
            (typeof A.componentWillUnmount == "function" && SC(t, t.return, A),
              OA(t, o));
            break;
          case 27:
            (o & 2) !== 0 && d4(t.stateNode, t.type, t.memoizedProps);
          case 5:
            (ot(t, t.return), (t.tag !== 5 && t.tag !== 27) || Ys(t), OA(t, o));
            break;
          case 6:
            Ys(t);
            break;
          case 26:
            (ot(t, t.return),
              (A = t.stateNode),
              t.memoizedState !== null ||
                A === null ||
                ha ||
                A.parentNode.removeChild(A),
              OA(t, o));
            break;
          case 22:
            t.memoizedState === null && OA(t, o);
            break;
          case 30:
            (ot(t, t.return), OA(t, o));
            break;
          case 7:
            ot(t, t.return);
          default:
            OA(t, o);
        }
        a = a.sibling;
      }
    }
    function qo(a, e, t) {
      for (
        t = (e.subtreeFlags & 8772) !== 0 ? t : t & -2, e = e.child;
        e !== null;
      ) {
        var o = e.alternate,
          A = a,
          i = e,
          n = i.flags,
          r = (t & 1) !== 0;
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            (qo(A, i, t), ul(4, i));
            break;
          case 1:
            if (
              (qo(A, i, t),
              (o = i),
              (A = o.stateNode),
              typeof A.componentDidMount == "function")
            )
              try {
                A.componentDidMount();
              } catch (m) {
                Ea(o, o.return, m);
              }
            if (((o = i), (A = o.updateQueue), A !== null)) {
              var s = o.stateNode;
              try {
                var l = A.shared.hiddenCallbacks;
                if (l !== null)
                  for (
                    A.shared.hiddenCallbacks = null, A = 0;
                    A < l.length;
                    A++
                  )
                    Tq(l[A], s);
              } catch (m) {
                Ea(o, o.return, m);
              }
            }
            (r && n & 64 && EC(i), Yo(i, i.return));
            break;
          case 27:
            (t & 2) !== 0 && CC(i);
          case 5:
            ((i.tag !== 5 && i.tag !== 27) || JE(i),
              qo(A, i, t),
              r && o === null && n & 4 && nh(i),
              Yo(i, i.return));
            break;
          case 6:
            JE(i);
            break;
          case 26:
            ((s = i.stateNode),
              i.memoizedState !== null ||
                s === null ||
                _e ||
                kh(al(s.ownerDocument), i.type, s),
              qo(A, i, t),
              r && o === null && n & 4 && nh(i),
              Yo(i, i.return));
            break;
          case 12:
            qo(A, i, t);
            break;
          case 31:
            (qo(A, i, t), r && n & 4 && RC(A, i));
            break;
          case 13:
            (qo(A, i, t), r && n & 4 && FC(A, i));
            break;
          case 22:
            (i.memoizedState === null && qo(A, i, t), Yo(i, i.return));
            break;
          case 30:
            (qo(A, i, t), Yo(i, i.return));
            break;
          case 7:
            Yo(i, i.return);
          default:
            qo(A, i, t);
        }
        e = e.sibling;
      }
    }
    function Vg(a, e) {
      var t = null;
      (a !== null &&
        a.memoizedState !== null &&
        a.memoizedState.cachePool !== null &&
        (t = a.memoizedState.cachePool.pool),
        (a = null),
        e.memoizedState !== null &&
          e.memoizedState.cachePool !== null &&
          (a = e.memoizedState.cachePool.pool),
        a !== t && (a != null && a.refCount++, t != null && cl(t)));
    }
    function Eg(a, e) {
      ((a = null),
        e.alternate !== null && (a = e.alternate.memoizedState.cache),
        (e = e.memoizedState.cache),
        e !== a && (e.refCount++, a != null && cl(a)));
    }
    function Ao(a, e, t, o) {
      var A = (t & 335544064) === t;
      if (e.subtreeFlags & (A ? 10262 : 10256))
        for (e = e.child; e !== null;) (xC(a, e, t, o), (e = e.sibling));
      else A && QC(e);
    }
    function xC(a, e, t, o) {
      var A = (t & 335544064) === t;
      A &&
        e.alternate === null &&
        e.return !== null &&
        e.return.alternate !== null &&
        m0(e);
      var i = e.flags;
      switch (e.tag) {
        case 0:
        case 11:
        case 15:
          (Ao(a, e, t, o), i & 2048 && ul(9, e));
          break;
        case 1:
          Ao(a, e, t, o);
          break;
        case 3:
          (Ao(a, e, t, o),
            A &&
              uh &&
              ((a = a.containerInfo),
              (a =
                a.nodeType === 9
                  ? a.body
                  : a.nodeName === "HTML"
                    ? a.ownerDocument.body
                    : a),
              a.style.viewTransitionName === "root" &&
                (a.style.viewTransitionName = ""),
              (a = a.ownerDocument.documentElement),
              a !== null &&
                a.style.viewTransitionName === "none" &&
                (a.style.viewTransitionName = "")),
            i & 2048 &&
              ((i = null),
              e.alternate !== null && (i = e.alternate.memoizedState.cache),
              (e = e.memoizedState.cache),
              e !== i && (e.refCount++, i != null && cl(i))));
          break;
        case 12:
          if (i & 2048) {
            (Ao(a, e, t, o), (i = e.stateNode));
            try {
              var n = e.memoizedProps,
                r = n.id,
                s = n.onPostCommit;
              typeof s == "function" &&
                s(
                  r,
                  e.alternate === null ? "mount" : "update",
                  i.passiveEffectDuration,
                  -0,
                );
            } catch (l) {
              Ea(e, e.return, l);
            }
          } else Ao(a, e, t, o);
          break;
        case 31:
          Ao(a, e, t, o);
          break;
        case 13:
          Ao(a, e, t, o);
          break;
        case 23:
          break;
        case 22:
          ((n = e.stateNode),
            (r = e.alternate),
            e.memoizedState !== null
              ? (A && r !== null && r.memoizedState === null && m0(r),
                n._visibility & 2 ? Ao(a, e, t, o) : Gs(a, e))
              : (A && r !== null && r.memoizedState !== null && m0(e),
                n._visibility & 2
                  ? Ao(a, e, t, o)
                  : ((n._visibility |= 2),
                    bn(a, e, t, o, (e.subtreeFlags & 10256) !== 0 || !1))),
            i & 2048 && Vg(r, e));
          break;
        case 24:
          (Ao(a, e, t, o), i & 2048 && Eg(e.alternate, e));
          break;
        case 30:
          (A &&
            ((i = e.alternate),
            i !== null && (Ho(i.child, !0), Ho(e.child, !0))),
            Ao(a, e, t, o));
          break;
        default:
          Ao(a, e, t, o);
      }
    }
    function bn(a, e, t, o, A) {
      for (
        A = A && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
        e !== null;
      ) {
        var i = a,
          n = e,
          r = t,
          s = o,
          l = n.flags;
        switch (n.tag) {
          case 0:
          case 11:
          case 15:
            (bn(i, n, r, s, A), ul(8, n));
            break;
          case 23:
            break;
          case 22:
            var m = n.stateNode;
            (n.memoizedState !== null
              ? m._visibility & 2
                ? bn(i, n, r, s, A)
                : Gs(i, n)
              : ((m._visibility |= 2), bn(i, n, r, s, A)),
              A && l & 2048 && Vg(n.alternate, n));
            break;
          case 24:
            (bn(i, n, r, s, A), A && l & 2048 && Eg(n.alternate, n));
            break;
          default:
            bn(i, n, r, s, A);
        }
        e = e.sibling;
      }
    }
    function Gs(a, e) {
      if (e.subtreeFlags & 10256)
        for (e = e.child; e !== null;) {
          var t = a,
            o = e,
            A = o.flags;
          switch (o.tag) {
            case 22:
              (Gs(t, o), A & 2048 && Vg(o.alternate, o));
              break;
            case 24:
              (Gs(t, o), A & 2048 && Eg(o.alternate, o));
              break;
            default:
              Gs(t, o);
          }
          e = e.sibling;
        }
    }
    var Fi = 8192;
    function Di(a, e, t) {
      if (a.subtreeFlags & Fi)
        for (a = a.child; a !== null;) (YC(a, e, t), (a = a.sibling));
    }
    function YC(a, e, t) {
      switch (a.tag) {
        case 26:
          (Di(a, e, t),
            a.flags & Fi &&
              (a.memoizedState !== null
                ? QF(t, Co, a.memoizedState, a.memoizedProps)
                : ((a = a.stateNode), (e & 335544128) === e && CS(t, a))));
          break;
        case 5:
          (Di(a, e, t),
            a.flags & Fi &&
              ((a = a.stateNode), (e & 335544128) === e && CS(t, a)));
          break;
        case 3:
        case 4:
          var o = Co;
          ((Co = al(a.stateNode.containerInfo)), Di(a, e, t), (Co = o));
          break;
        case 22:
          a.memoizedState === null &&
            ((o = a.alternate),
            o !== null && o.memoizedState !== null
              ? ((o = Fi), (Fi = 16777216), Di(a, e, t), (Fi = o))
              : Di(a, e, t));
          break;
        case 30:
          if (
            (a.flags & Fi) !== 0 &&
            ((o = a.memoizedProps.name), o != null && o !== "auto")
          ) {
            var A = a.stateNode;
            ((A.paired = null), Lt === null && (Lt = new Map()), Lt.set(o, A));
          }
          Di(a, e, t);
          break;
        default:
          Di(a, e, t);
      }
    }
    function GC(a) {
      var e = a.alternate;
      if (e !== null && ((a = e.child), a !== null)) {
        e.child = null;
        do ((e = a.sibling), (a.sibling = null), (a = e));
        while (a !== null);
      }
    }
    function Ss(a) {
      var e = a.deletions;
      if ((a.flags & 16) !== 0) {
        if (e !== null)
          for (var t = 0; t < e.length; t++) {
            var o = e[t];
            (($e = o), OC(o, a));
          }
        GC(a);
      }
      if (a.subtreeFlags & 10256)
        for (a = a.child; a !== null;) (bC(a), (a = a.sibling));
    }
    function bC(a) {
      switch (a.tag) {
        case 0:
        case 11:
        case 15:
          (Ss(a), a.flags & 2048 && ci(9, a, a.return));
          break;
        case 3:
          Ss(a);
          break;
        case 12:
          Ss(a);
          break;
        case 22:
          var e = a.stateNode;
          a.memoizedState !== null &&
          e._visibility & 2 &&
          (a.return === null || a.return.tag !== 13)
            ? ((e._visibility &= -3), u0(a))
            : Ss(a);
          break;
        default:
          Ss(a);
      }
    }
    function u0(a) {
      var e = a.deletions;
      if ((a.flags & 16) !== 0) {
        if (e !== null)
          for (var t = 0; t < e.length; t++) {
            var o = e[t];
            (($e = o), OC(o, a));
          }
        GC(a);
      }
      for (a = a.child; a !== null;) {
        switch (((e = a), e.tag)) {
          case 0:
          case 11:
          case 15:
            (ci(8, e, e.return), u0(e));
            break;
          case 22:
            ((t = e.stateNode),
              t._visibility & 2 && ((t._visibility &= -3), u0(e)));
            break;
          default:
            u0(e);
        }
        a = a.sibling;
      }
    }
    function OC(a, e) {
      for (; $e !== null;) {
        var t = $e;
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            ci(8, t, e);
            break;
          case 23:
          case 22:
            if (
              t.memoizedState !== null &&
              t.memoizedState.cachePool !== null
            ) {
              var o = t.memoizedState.cachePool.pool;
              o != null && o.refCount++;
            }
            break;
          case 24:
            cl(t.memoizedState.cache);
        }
        if (((o = t.child), o !== null)) ((o.return = t), ($e = o));
        else
          a: for (t = a; $e !== null;) {
            o = $e;
            var A = o.sibling,
              i = o.return;
            if ((DC(o), o === t)) {
              $e = null;
              break a;
            }
            if (A !== null) {
              ((A.return = i), ($e = A));
              break a;
            }
            $e = i;
          }
      }
    }
    var CR = {
        getCacheForType: function (a) {
          var e = it(je),
            t = e.data.get(a);
          return (t === void 0 && ((t = a()), e.data.set(a, t)), t);
        },
        cacheSignal: function () {
          return it(je).controller.signal;
        },
      },
      MR = typeof WeakMap == "function" ? WeakMap : Map,
      ua = 0,
      ya = null,
      ea = null,
      oa = 0,
      da = 0,
      jt = null,
      JA = !1,
      Ur = !1,
      Sg = !1,
      VA = 0,
      Ja = 0,
      mi = 0,
      bi = 0,
      b0 = 0,
      Ht = 0,
      fr = 0,
      bs = null,
      kt = null,
      hh = !1,
      sm = 0,
      jC = 0,
      O0 = 1 / 0,
      j0 = null,
      oi = null,
      ja = 0,
      yo = null,
      Ji = null,
      Lo = 0,
      gh = 0,
      Ih = null,
      vC = null,
      rr = null,
      sr = null,
      lr = null,
      Os = 0,
      p0 = null;
    function Pt() {
      return (ua & 2) !== 0 && oa !== 0 ? oa & -oa : v.T !== null ? Cg() : WS();
    }
    function ZC() {
      if (Ht === 0)
        if ((oa & 536870912) === 0 || X) {
          var a = Nc;
          ((Nc <<= 1), (Nc & 3932160) === 0 && (Nc = 262144), (Ht = a));
        } else Ht = 536870912;
      return ((a = lt.current), a !== null && (a.flags |= 32), Ht);
    }
    function hr(a, e) {
      if (e != null) {
        var t = a.stateNode,
          o = t.ref;
        (o === null && (o = t.ref = m4(hA(a.memoizedProps, t))),
          sr === null && (sr = []),
          sr.push(e.bind(null, o)));
      }
    }
    function wt(a, e, t) {
      (((a === ya && (da === 2 || da === 9)) ||
        a.cancelPendingCommit !== null) &&
        (gr(a, 0), zA(a, oa, Ht, !1)),
        rl(a, t),
        ((ua & 2) === 0 || a !== ya) &&
          (a === ya &&
            ((ua & 2) === 0 && (bi |= t), Ja === 4 && zA(a, oa, Ht, !1)),
          Jo(a)));
    }
    function LC(a, e, t) {
      if ((ua & 6) !== 0) throw Error(U(327));
      var o = (!t && (e & 127) === 0 && (e & a.expiredLanes) === 0) || nl(a, e),
        A = o ? UR(a, e) : hf(a, e, !0),
        i = o;
      do {
        if (A === 0) {
          Ur && !o && zA(a, e, 0, !1);
          break;
        } else {
          if (((t = a.current.alternate), i && !yR(t))) {
            ((A = hf(a, e, !1)), (i = !1));
            continue;
          }
          if (A === 2) {
            if (((i = e), a.errorRecoveryDisabledLanes & i)) var n = 0;
            else
              ((n = a.pendingLanes & -536870913),
                (n = n !== 0 ? n : n & 536870912 ? 536870912 : 0));
            if (n !== 0) {
              e = n;
              a: {
                var r = a;
                A = bs;
                var s = r.current.memoizedState.isDehydrated;
                if (
                  (s && (gr(r, n).flags |= 256),
                  (n = hf(r, n, !1)),
                  n !== 2 && n !== 6)
                ) {
                  if (Sg && !s) {
                    ((r.errorRecoveryDisabledLanes |= i), (bi |= i), (A = 4));
                    break a;
                  }
                  ((i = kt),
                    (kt = A),
                    i !== null &&
                      (kt === null ? (kt = i) : kt.push.apply(kt, i)));
                }
                A = n;
              }
              if (((i = !1), A !== 2)) continue;
            }
          }
          if (A === 1) {
            (gr(a, 0), zA(a, e, 0, !0));
            break;
          }
          a: {
            switch (((o = a), (i = A), i)) {
              case 0:
              case 1:
                throw Error(U(345));
              case 4:
                if ((e & 4194048) !== e && (e & 62914560) !== e) break;
              case 6:
                zA(o, e, Ht, !JA);
                break a;
              case 2:
                kt = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(U(329));
            }
            if ((e & 62914560) === e && ((A = sm + 300 - Wt()), 10 < A)) {
              if ((zA(o, e, Ht, !JA), J0(o, 0, !0) !== 0)) break a;
              ((Lo = e),
                (o.timeoutHandle = yg(
                  _E.bind(
                    null,
                    o,
                    t,
                    kt,
                    j0,
                    hh,
                    e,
                    Ht,
                    bi,
                    fr,
                    JA,
                    i,
                    "Throttled",
                    -0,
                    0,
                  ),
                  A,
                )));
              break a;
            }
            _E(o, t, kt, j0, hh, e, Ht, bi, fr, JA, i, null, -0, 0);
          }
        }
        break;
      } while (!0);
      Jo(a);
    }
    function _E(a, e, t, o, A, i, n, r, s, l, m, f, c, h) {
      a.timeoutHandle = -1;
      var S = e.subtreeFlags,
        E = (i & 335544064) === i;
      if (
        ((f = null),
        (E || S & 8192 || (S & 16785408) === 16785408) &&
          ((f = {
            stylesheets: null,
            count: 0,
            imgCount: 0,
            imgBytes: 0,
            suspenseyImages: [],
            waitingForImages: !0,
            waitingForViewTransition: !1,
            unsuspend: Oo,
          }),
          (Lt = null),
          YC(e, i, f),
          E &&
            ((S = f),
            (E = a.containerInfo),
            (E = (E.nodeType === 9 ? E : E.ownerDocument)
              .__reactViewTransition),
            E != null &&
              (S.count++,
              (S.waitingForViewTransition = !0),
              (S = el.bind(S)),
              E.finished.then(S, S))),
          (S =
            (i & 62914560) === i
              ? sm - Wt()
              : (i & 4194048) === i
                ? jC - Wt()
                : 0),
          (S = UF(f, S)),
          S !== null))
      ) {
        ((Lo = i),
          (a.cancelPendingCommit = S(
            aS.bind(null, a, e, i, t, o, A, n, r, s, l, m, f, null, c, h),
          )),
          zA(a, i, n, !l));
        return;
      }
      aS(a, e, i, t, o, A, n, r, s, l, m, f);
    }
    function yR(a) {
      for (var e = a; ;) {
        var t = e.tag;
        if (
          (t === 0 || t === 11 || t === 15) &&
          e.flags & 16384 &&
          ((t = e.updateQueue), t !== null && ((t = t.stores), t !== null))
        )
          for (var o = 0; o < t.length; o++) {
            var A = t[o],
              i = A.getSnapshot;
            A = A.value;
            try {
              if (!Xt(i(), A)) return !1;
            } catch {
              return !1;
            }
          }
        if (((t = e.child), e.subtreeFlags & 16384 && t !== null))
          ((t.return = e), (e = t));
        else {
          if (e === a) break;
          for (; e.sibling === null;) {
            if (e.return === null || e.return === a) return !0;
            e = e.return;
          }
          ((e.sibling.return = e.return), (e = e.sibling));
        }
      }
      return !0;
    }
    function zA(a, e, t, o) {
      ((e = jS(a, e)),
        (e &= ~b0),
        (e &= ~bi),
        (a.suspendedLanes |= e),
        (a.pingedLanes &= ~e),
        o && (a.warmLanes |= e),
        (o = a.expirationTimes));
      for (var A = e; 0 < A;) {
        var i = 31 - zt(A),
          n = 1 << i;
        ((o[i] = -1), (A &= ~n));
      }
      t !== 0 && ZS(a, t, e);
    }
    function lm() {
      return (ua & 6) === 0 ? (pl(0, !1), !1) : !0;
    }
    function qg() {
      if (ea !== null) {
        if (da === 0) var a = ea.return;
        else
          ((a = ea), (mA = $i = null), ig(a), (Ar = null), (Js = 0), (a = ea));
        for (; a !== null;) (VC(a.alternate, a), (a = a.return));
        ea = null;
      }
    }
    function gr(a, e) {
      var t = a.timeoutHandle;
      return (
        t !== -1 && ((a.timeoutHandle = -1), WR(t)),
        (t = a.cancelPendingCommit),
        t !== null && ((a.cancelPendingCommit = null), t()),
        (Lo = 0),
        qg(),
        (ya = a),
        (ea = t = uA(a.current, null)),
        (oa = e),
        (da = 0),
        (jt = null),
        (JA = !1),
        (Ur = nl(a, e)),
        (Sg = !1),
        (fr = Ht = b0 = bi = mi = Ja = 0),
        (kt = bs = null),
        (hh = !1),
        (VA = jS(a, e)),
        $0(),
        t
      );
    }
    function HC(a, e) {
      ((W = null),
        (v.H = w0),
        e === yr || e === tm
          ? ((e = yE()), (da = 3))
          : e === Xh
            ? ((e = yE()), (da = 4))
            : (da =
                e === pg
                  ? 8
                  : e !== null &&
                      typeof e == "object" &&
                      typeof e.then == "function"
                    ? 6
                    : 1),
        (jt = e),
        ea === null && ((Ja = 1), N0(a, lo(e, a.current))));
    }
    function WC() {
      var a = lt.current;
      return a === null
        ? !0
        : (oa & 4194048) === oa
          ? gt === null
          : (oa & 62914560) === oa || (oa & 536870912) !== 0
            ? a === gt
            : !1;
    }
    function JC() {
      var a = v.H;
      return ((v.H = w0), a === null ? w0 : a);
    }
    function zC() {
      var a = v.A;
      return ((v.A = CR), a);
    }
    function v0() {
      ((Ja = 4),
        JA || ((oa & 4194048) !== oa && lt.current !== null) || (Ur = !0),
        ((mi & 134217727) === 0 && (bi & 134217727) === 0) ||
          ya === null ||
          zA(ya, oa, Ht, !1));
    }
    function hf(a, e, t) {
      var o = ua;
      ua |= 2;
      var A = JC(),
        i = zC();
      ((ya !== a || oa !== e) && ((j0 = null), gr(a, e)), (e = !1));
      var n = Ja;
      a: do
        try {
          if (da !== 0 && ea !== null) {
            var r = ea,
              s = jt;
            switch (da) {
              case 8:
                (qg(), (n = 6));
                break a;
              case 3:
              case 2:
              case 9:
              case 6:
                lt.current === null && (e = !0);
                var l = da;
                if (((da = 0), (jt = null), $n(a, r, s, l), t && Ur)) {
                  n = 0;
                  break a;
                }
                break;
              default:
                ((l = da), (da = 0), (jt = null), $n(a, r, s, l));
            }
          }
          (QR(), (n = Ja));
          break;
        } catch (m) {
          HC(a, m);
        }
      while (!0);
      return (
        e && a.shellSuspendCounter++,
        (mA = $i = null),
        (ua = o),
        (v.H = A),
        (v.A = i),
        ea === null && ((ya = null), (oa = 0), $0()),
        n
      );
    }
    function QR() {
      for (; ea !== null;) PC(ea);
    }
    function UR(a, e) {
      var t = ua;
      ua |= 2;
      var o = JC(),
        A = zC();
      ya !== a || oa !== e
        ? ((j0 = null), (O0 = Wt() + 500), gr(a, e))
        : (Ur = nl(a, e));
      a: do
        try {
          if (da !== 0 && ea !== null) {
            e = ea;
            var i = jt;
            e: switch (da) {
              case 1:
                ((da = 0), (jt = null), $n(a, e, i, 1));
                break;
              case 2:
              case 9:
                if (ME(i)) {
                  ((da = 0), (jt = null), $E(e));
                  break;
                }
                ((e = function () {
                  ((da !== 2 && da !== 9) || ya !== a || (da = 7), Jo(a));
                }),
                  i.then(e, e));
                break a;
              case 3:
                da = 7;
                break a;
              case 4:
                da = 5;
                break a;
              case 7:
                ME(i)
                  ? ((da = 0), (jt = null), $E(e))
                  : ((da = 0), (jt = null), $n(a, e, i, 7));
                break;
              case 5:
                var n = null;
                switch (ea.tag) {
                  case 26:
                    n = ea.memoizedState;
                  case 5:
                  case 27:
                    var r = ea;
                    if (n ? S4(n) : r.stateNode.complete) {
                      ((da = 0), (jt = null));
                      var s = r.sibling;
                      if (s !== null) ea = s;
                      else {
                        var l = r.return;
                        l !== null ? ((ea = l), cm(l)) : (ea = null);
                      }
                      break e;
                    }
                }
                ((da = 0), (jt = null), $n(a, e, i, 5));
                break;
              case 6:
                ((da = 0), (jt = null), $n(a, e, i, 6));
                break;
              case 8:
                (qg(), (Ja = 6));
                break a;
              default:
                throw Error(U(462));
            }
          }
          BR();
          break;
        } catch (m) {
          HC(a, m);
        }
      while (!0);
      return (
        (mA = $i = null),
        (v.H = o),
        (v.A = A),
        (ua = t),
        ea !== null ? 0 : ((ya = null), (oa = 0), $0(), Ja)
      );
    }
    function BR() {
      for (; ea !== null && !L3();) PC(ea);
    }
    function PC(a) {
      var e = dC(a.alternate, a, VA);
      ((a.memoizedProps = a.pendingProps), e === null ? cm(a) : (ea = e));
    }
    function $E(a) {
      var e = a,
        t = e.alternate;
      switch (e.tag) {
        case 15:
        case 0:
          e = OE(t, e, e.pendingProps, e.type, void 0, oa);
          break;
        case 11:
          e = OE(t, e, e.pendingProps, e.type.render, e.ref, oa);
          break;
        case 5:
          ig(e);
          var o = e;
          o === et &&
            (X
              ? (U0(o),
                o.tag === 5 && o.stateNode != null && (Ra = o.stateNode))
              : (U0(o), (X = !0)));
        default:
          (VC(t, e), (e = ea = Eq(e, VA)), (e = dC(t, e, VA)));
      }
      ((a.memoizedProps = a.pendingProps), e === null ? cm(a) : (ea = e));
    }
    function $n(a, e, t, o) {
      ((mA = $i = null), ig(e), (Ar = null), (Js = 0));
      var A = e.return;
      try {
        if (hR(a, A, e, t, oa)) {
          ((Ja = 1), N0(a, lo(t, a.current)), (ea = null));
          return;
        }
      } catch (i) {
        if (A !== null) throw ((ea = A), i);
        ((Ja = 1), N0(a, lo(t, a.current)), (ea = null));
        return;
      }
      e.flags & 32768
        ? (X || o === 1
            ? (a = !0)
            : Ur || (oa & 536870912) !== 0
              ? (a = !1)
              : ((JA = a = !0),
                (o === 2 || o === 9 || o === 3 || o === 6) &&
                  ((o = lt.current),
                  o !== null && o.tag === 13 && (o.flags |= 16384))),
          XC(e, a))
        : cm(e);
    }
    function cm(a) {
      var e = a;
      do {
        if ((e.flags & 32768) !== 0) {
          XC(e, JA);
          return;
        }
        a = e.return;
        var t = VR(e.alternate, e, VA);
        if (t !== null) {
          ea = t;
          return;
        }
        if (((e = e.sibling), e !== null)) {
          ea = e;
          return;
        }
        ea = e = a;
      } while (e !== null);
      Ja === 0 && (Ja = 5);
    }
    function XC(a, e) {
      do {
        var t = ER(a.alternate, a);
        if (t !== null) {
          ((t.flags &= 32767), (ea = t));
          return;
        }
        if (
          ((t = a.return),
          t !== null &&
            ((t.flags |= 32768), (t.subtreeFlags = 0), (t.deletions = null)),
          !e && ((a = a.sibling), a !== null))
        ) {
          ea = a;
          return;
        }
        ea = a = t;
      } while (a !== null);
      ((Ja = 6), (ea = null));
    }
    function aS(a, e, t, o, A, i, n, r, s, l, m, f) {
      a.cancelPendingCommit = null;
      do mm();
      while (ja !== 0);
      if ((ua & 6) !== 0) throw Error(U(327));
      if (e !== null) {
        if (e === a.current) throw Error(U(177));
        (a === ya && ((ea = ya = null), (oa = 0)),
          (Ji = e),
          (yo = a),
          (Lo = t),
          (Ih = A),
          (vC = o),
          TR(a, e, t, n, r, s, f));
      }
    }
    function TR(a, e, t, o, A, i, n) {
      var r = e.lanes | e.childLanes;
      if (
        ((gh = r),
        (r |= Lh),
        e5(a, t, r, o, A, i),
        (sr = null),
        (t & 335544064) === t
          ? ((lr = oR(a)), (o = 10262))
          : ((lr = null), (o = 10256)),
        (e.subtreeFlags & o) !== 0 || (e.flags & o) !== 0
          ? ((a.callbackNode = null),
            (a.callbackPriority = 0),
            NR(q0, function () {
              return (Sh(), null);
            }))
          : ((a.callbackNode = null), (a.callbackPriority = 0)),
        (Y0 = !1),
        (o = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || o)
      ) {
        ((o = v.T), (v.T = null), (A = pa.p), (pa.p = 2), (i = ua), (ua |= 4));
        try {
          SR(a, e, t);
        } finally {
          ((ua = i), (pa.p = A), (v.T = o));
        }
      }
      ((ja = 1),
        Y0
          ? (rr = $R(
              n,
              a.containerInfo,
              lr,
              dh,
              Vh,
              kR,
              Eh,
              Sh,
              DR,
              null,
              null,
            ))
          : (dh(), Vh(), Eh()));
    }
    function DR(a) {
      if (ja !== 0) {
        var e = yo.onRecoverableError;
        e(a, { componentStack: null });
      }
    }
    function kR() {
      ja === 3 && ((ja = 0), KC(Ji, yo), (ja = 4));
    }
    function dh() {
      if (ja === 1) {
        ja = 0;
        var a = yo,
          e = Ji,
          t = Lo,
          o = (e.flags & 13878) !== 0;
        if ((e.subtreeFlags & 13878) !== 0 || o) {
          ((o = v.T), (v.T = null));
          var A = pa.p;
          pa.p = 2;
          var i = ua;
          ua |= 4;
          try {
            ((Bs = G0 = !1), wC(e, a, t), (t = yh));
            var n = uq(a.containerInfo),
              r = t.focusedElem,
              s = t.selectionRange;
            if (
              n !== r &&
              r &&
              r.ownerDocument &&
              mq(r.ownerDocument.documentElement, r)
            ) {
              if (s !== null && Zh(r)) {
                var l = s.start,
                  m = s.end;
                if ((m === void 0 && (m = l), "selectionStart" in r))
                  ((r.selectionStart = l),
                    (r.selectionEnd = Math.min(m, r.value.length)));
                else {
                  var f = r.ownerDocument || document,
                    c = (f && f.defaultView) || window;
                  if (c.getSelection) {
                    var h = c.getSelection(),
                      S = r.textContent.length,
                      E = Math.min(s.start, S),
                      V = s.end === void 0 ? E : Math.min(s.end, S);
                    !h.extend && E > V && ((n = V), (V = E), (E = n));
                    var I = gE(r, E),
                      g = gE(r, V);
                    if (
                      I &&
                      g &&
                      (h.rangeCount !== 1 ||
                        h.anchorNode !== I.node ||
                        h.anchorOffset !== I.offset ||
                        h.focusNode !== g.node ||
                        h.focusOffset !== g.offset)
                    ) {
                      var d = f.createRange();
                      (d.setStart(I.node, I.offset),
                        h.removeAllRanges(),
                        E > V
                          ? (h.addRange(d), h.extend(g.node, g.offset))
                          : (d.setEnd(g.node, g.offset), h.addRange(d)));
                    }
                  }
                }
              }
              for (f = [], h = r; (h = h.parentNode);)
                h.nodeType === 1 &&
                  f.push({ element: h, left: h.scrollLeft, top: h.scrollTop });
              for (
                typeof r.focus == "function" && r.focus(), r = 0;
                r < f.length;
                r++
              ) {
                var q = f[r];
                ((q.element.scrollLeft = q.left),
                  (q.element.scrollTop = q.top));
              }
            }
            ((Sr = !!Mh), (yh = Mh = null));
          } finally {
            ((ua = i), (pa.p = A), (v.T = o));
          }
        }
        ((a.current = e), (ja = 2));
      }
    }
    function Vh() {
      if (ja === 2) {
        ja = 0;
        var a = yo,
          e = Ji,
          t = (e.flags & 8772) !== 0;
        if ((e.subtreeFlags & 8772) !== 0 || t) {
          ((t = v.T), (v.T = null));
          var o = pa.p;
          pa.p = 2;
          var A = ua;
          ua |= 4;
          try {
            BC(a, e.alternate, e);
          } finally {
            ((ua = A), (pa.p = o), (v.T = t));
          }
        }
        ja = 3;
      }
    }
    function Eh() {
      if (ja === 4 || ja === 3) {
        ja = 0;
        var a = rr;
        ((rr = null), H3());
        var e = yo,
          t = Ji,
          o = Lo,
          A = vC,
          i = (o & 335544064) === o ? 10262 : 10256;
        if (
          ((t.subtreeFlags & i) !== 0 || (t.flags & i) !== 0
            ? (ja = 5)
            : ((ja = 0), (Ji = yo = null), _C(e, e.pendingLanes)),
          (i = e.pendingLanes),
          i === 0 && (oi = null),
          Yh(o),
          (t = t.stateNode),
          Jt && typeof Jt.onCommitFiberRoot == "function")
        )
          try {
            Jt.onCommitFiberRoot(
              il,
              t,
              void 0,
              (t.current.flags & 128) === 128,
            );
          } catch {}
        if (A !== null) {
          ((t = v.T), (i = pa.p), (pa.p = 2), (v.T = null));
          try {
            for (var n = e.onRecoverableError, r = 0; r < A.length; r++) {
              var s = A[r];
              n(s.value, { componentStack: s.stack });
            }
          } finally {
            ((v.T = t), (pa.p = i));
          }
        }
        if (
          ((A = sr),
          (n = lr),
          (lr = null),
          A !== null && ((sr = null), n === null && (n = []), a !== null))
        )
          for (s = 0; s < A.length; s++)
            ((t = (0, A[s])(n)), t !== void 0 && a.finished.finally(t));
        ((Lo & 3) !== 0 && mm(),
          Jo(e),
          (i = e.pendingLanes),
          (o & 261930) !== 0 && (i & 42) !== 0
            ? e === p0
              ? Os++
              : ((Os = 0), (p0 = e))
            : ((Os = 0), (p0 = null)),
          pl(0, !1));
      }
    }
    function _C(a, e) {
      (a.pooledCacheLanes &= e) === 0 &&
        ((e = a.pooledCache), e != null && ((a.pooledCache = null), cl(e)));
    }
    function mm() {
      return (
        rr !== null && (rr.skipTransition(), (rr = null)),
        dh(),
        Vh(),
        Eh(),
        Sh()
      );
    }
    function Sh() {
      if (ja !== 5) return !1;
      var a = yo,
        e = gh;
      gh = 0;
      var t = Yh(Lo),
        o = v.T,
        A = pa.p;
      try {
        ((pa.p = 32 > t ? 32 : t), (v.T = null), (t = Ih), (Ih = null));
        var i = yo,
          n = Lo;
        if (((ja = 0), (Ji = yo = null), (Lo = 0), (ua & 6) !== 0))
          throw Error(U(331));
        var r = ua;
        if (
          ((ua |= 4),
          bC(i.current),
          xC(i, i.current, n, t),
          (ua = r),
          pl(0, !1),
          Jt && typeof Jt.onPostCommitFiberRoot == "function")
        )
          try {
            Jt.onPostCommitFiberRoot(il, i);
          } catch {}
        return !0;
      } finally {
        ((pa.p = A), (v.T = o), _C(a, e));
      }
    }
    function eS(a, e, t) {
      ((e = lo(t, e)),
        (e = ah(a.stateNode, e, 2)),
        (a = ai(a, e, 2)),
        a !== null && (rl(a, 2), Jo(a)));
    }
    function Ea(a, e, t) {
      if (a.tag === 3) eS(a, a, t);
      else
        for (; e !== null;) {
          if (e.tag === 3) {
            eS(e, a, t);
            break;
          } else if (e.tag === 1) {
            var o = e.stateNode;
            if (
              typeof e.type.getDerivedStateFromError == "function" ||
              (typeof o.componentDidCatch == "function" &&
                (oi === null || !oi.has(o)))
            ) {
              ((a = lo(t, a)),
                (t = pC(2)),
                (o = ai(e, t, 2)),
                o !== null && (fC(t, o, e, a), rl(o, 2), Jo(o)));
              break;
            }
          }
          e = e.return;
        }
    }
    function gf(a, e, t) {
      var o = a.pingCache;
      if (o === null) {
        o = a.pingCache = new MR();
        var A = new Set();
        o.set(e, A);
      } else ((A = o.get(e)), A === void 0 && ((A = new Set()), o.set(e, A)));
      A.has(t) ||
        ((Sg = !0), A.add(t), (a = RR.bind(null, a, e, t)), e.then(a, a));
    }
    function RR(a, e, t) {
      var o = a.pingCache;
      (o !== null && o.delete(e),
        (a.pingedLanes |= a.suspendedLanes & t),
        (a.warmLanes &= ~t),
        ya === a &&
          (oa & t) === t &&
          ((Ja === 4 ||
            (Ja === 3 && (oa & 62914560) === oa && 300 > Wt() - sm)) &&
          (ua & 2) === 0
            ? gr(a, 0)
            : (b0 |= t),
          fr === oa && (fr = 0)),
        Jo(a));
    }
    function $C(a, e) {
      (e === 0 && (e = vS()), (a = _i(a, e)), a !== null && (rl(a, e), Jo(a)));
    }
    function FR(a) {
      var e = a.memoizedState,
        t = 0;
      (e !== null && (t = e.retryLane), $C(a, t));
    }
    function wR(a, e) {
      var t = 0;
      switch (a.tag) {
        case 31:
        case 13:
          var o = a.stateNode,
            A = a.memoizedState;
          A !== null && (t = A.retryLane);
          break;
        case 19:
          o = a.stateNode;
          break;
        case 22:
          o = a.stateNode._retryCache;
          break;
        default:
          throw Error(U(314));
      }
      (o !== null && o.delete(e), $C(a, t));
    }
    function NR(a, e) {
      return Kh(a, e);
    }
    var Ir = null,
      On = null,
      qh = !1,
      Z0 = !1,
      If = !1,
      PA = 0;
    function Jo(a) {
      (a !== On &&
        a.next === null &&
        (On === null ? (Ir = On = a) : (On = On.next = a)),
        (Z0 = !0),
        qh || ((qh = !0), xR()));
    }
    function pl(a, e) {
      if (!If && Z0) {
        If = !0;
        do
          for (var t = !1, o = Ir; o !== null;) {
            if (!e)
              if (a !== 0) {
                var A = o.pendingLanes;
                if (A === 0) var i = 0;
                else {
                  var n = o.suspendedLanes,
                    r = o.pingedLanes;
                  ((i = (1 << (31 - zt(42 | a) + 1)) - 1),
                    (i &= A & ~(n & ~r)),
                    (i = i & 201326741 ? (i & 201326741) | 1 : i ? i | 2 : 0));
                }
                i !== 0 && ((t = !0), tS(o, i));
              } else
                ((i = oa),
                  (i = J0(
                    o,
                    o === ya ? i : 0,
                    o.cancelPendingCommit !== null || o.timeoutHandle !== -1,
                  )),
                  (i & 3) === 0 || nl(o, i) || ((t = !0), tS(o, i)));
            o = o.next;
          }
        while (t);
        If = !1;
      }
    }
    function KR() {
      a4();
    }
    function a4() {
      Z0 = qh = !1;
      var a = 0;
      PA !== 0 && HR() && (a = PA);
      for (var e = Wt(), t = null, o = Ir; o !== null;) {
        var A = o.next,
          i = e4(o, e);
        (i === 0
          ? ((o.next = null),
            t === null ? (Ir = A) : (t.next = A),
            A === null && (On = t))
          : ((t = o), (a !== 0 || (i & 3) !== 0) && (Z0 = !0)),
          (o = A));
      }
      ((ja !== 0 && ja !== 5) || pl(a, !1), PA !== 0 && (PA = 0));
    }
    function e4(a, e) {
      for (
        var t = a.suspendedLanes,
          o = a.pingedLanes,
          A = a.expirationTimes,
          i = a.pendingLanes & -62914561;
        0 < i;
      ) {
        var n = 31 - zt(i),
          r = 1 << n,
          s = A[n];
        (s === -1
          ? ((r & t) === 0 || (r & o) !== 0) && (A[n] = a5(r, e))
          : s <= e && (a.expiredLanes |= r),
          (i &= ~r));
      }
      if (
        ((e = ya),
        (t = oa),
        (t = J0(
          a,
          a === e ? t : 0,
          a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
        )),
        (o = a.callbackNode),
        t === 0 ||
          (a === e && (da === 2 || da === 9)) ||
          a.cancelPendingCommit !== null)
      )
        return (
          o !== null && o !== null && Jp(o),
          (a.callbackNode = null),
          (a.callbackPriority = 0)
        );
      if ((t & 3) === 0 || nl(a, t)) {
        if (((e = t & -t), e === a.callbackPriority)) return e;
        switch ((o !== null && Jp(o), Yh(t))) {
          case 2:
          case 8:
            t = bS;
            break;
          case 32:
            t = q0;
            break;
          case 268435456:
            t = OS;
            break;
          default:
            t = q0;
        }
        return (
          (o = t4.bind(null, a)),
          (t = Kh(t, o)),
          (a.callbackPriority = e),
          (a.callbackNode = t),
          e
        );
      }
      return (
        o !== null && o !== null && Jp(o),
        (a.callbackPriority = 2),
        (a.callbackNode = null),
        2
      );
    }
    function t4(a, e) {
      if (ja !== 0 && ja !== 5)
        return ((a.callbackNode = null), (a.callbackPriority = 0), null);
      var t = a.callbackNode;
      if (mm() && a.callbackNode !== t) return null;
      var o = oa;
      return (
        (o = J0(
          a,
          a === ya ? o : 0,
          a.cancelPendingCommit !== null || a.timeoutHandle !== -1,
        )),
        o === 0
          ? null
          : (LC(a, o, e),
            e4(a, Wt()),
            a.callbackNode != null && a.callbackNode === t
              ? t4.bind(null, a)
              : null)
      );
    }
    function tS(a, e) {
      if (mm()) return null;
      LC(a, e, !0);
    }
    function xR() {
      JR(function () {
        (ua & 6) !== 0 ? Kh(GS, KR) : a4();
      });
    }
    function Cg() {
      if (PA === 0) {
        var a = Zi;
        (a === 0 && ((a = wc), (wc <<= 1), (wc & 261888) === 0 && (wc = 256)),
          (PA = a));
      }
      return PA;
    }
    function oS(a) {
      return a == null || typeof a == "symbol" || typeof a == "boolean"
        ? null
        : typeof a == "function"
          ? a
          : e0(a);
    }
    function YR(a, e, t, o, A) {
      if (e === "submit" && t && t.stateNode === A) {
        var i = oS((A[Kt] || null).action),
          n = o.submitter;
        n &&
          ((e = (e = n[Kt] || null)
            ? oS(e.formAction)
            : n.getAttribute("formAction")),
          e !== null && ((i = e), (n = null)));
        var r = new P0("action", "action", null, o, A);
        a.push({
          event: r,
          listeners: [
            {
              instance: null,
              listener: function () {
                if (o.defaultPrevented) {
                  if (PA !== 0) {
                    var s = new FormData(A, n);
                    _f(
                      t,
                      { pending: !0, data: s, method: A.method, action: i },
                      null,
                      s,
                    );
                  }
                } else
                  typeof i == "function" &&
                    (r.preventDefault(),
                    (s = new FormData(A, n)),
                    _f(
                      t,
                      { pending: !0, data: s, method: A.method, action: i },
                      i,
                      s,
                    ));
              },
              currentTarget: A,
            },
          ],
        });
      }
    }
    for (zc = 0; zc < Of.length; zc++)
      ((Pc = Of[zc]),
        (AS = Pc.toLowerCase()),
        (iS = Pc[0].toUpperCase() + Pc.slice(1)),
        Qo(AS, "on" + iS));
    var Pc, AS, iS, zc;
    Qo(fq, "onAnimationEnd");
    Qo(hq, "onAnimationIteration");
    Qo(gq, "onAnimationStart");
    Qo("dblclick", "onDoubleClick");
    Qo("focusin", "onFocus");
    Qo("focusout", "onBlur");
    Qo(z5, "onTransitionRun");
    Qo(P5, "onTransitionStart");
    Qo(X5, "onTransitionCancel");
    Qo(Iq, "onTransitionEnd");
    mr("onMouseEnter", ["mouseout", "mouseover"]);
    mr("onMouseLeave", ["mouseout", "mouseover"]);
    mr("onPointerEnter", ["pointerout", "pointerover"]);
    mr("onPointerLeave", ["pointerout", "pointerover"]);
    Pi(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    );
    Pi(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    );
    Pi("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
    Pi(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    );
    Pi(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    );
    Pi(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    );
    var Xs =
        "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
          " ",
        ),
      GR = new Set(
        "beforetoggle cancel close invalid load scroll scrollend toggle"
          .split(" ")
          .concat(Xs),
      );
    function o4(a, e) {
      e = (e & 4) !== 0;
      for (var t = 0; t < a.length; t++) {
        var o = a[t],
          A = o.event;
        o = o.listeners;
        a: {
          var i = void 0;
          if (e)
            for (var n = o.length - 1; 0 <= n; n--) {
              var r = o[n],
                s = r.instance,
                l = r.currentTarget;
              if (((r = r.listener), s !== i && A.isPropagationStopped()))
                break a;
              ((i = r), (A.currentTarget = l));
              try {
                i(A);
              } catch (m) {
                M0(m);
              }
              ((A.currentTarget = null), (i = s));
            }
          else
            for (n = 0; n < o.length; n++) {
              if (
                ((r = o[n]),
                (s = r.instance),
                (l = r.currentTarget),
                (r = r.listener),
                s !== i && A.isPropagationStopped())
              )
                break a;
              ((i = r), (A.currentTarget = l));
              try {
                i(A);
              } catch (m) {
                M0(m);
              }
              ((A.currentTarget = null), (i = s));
            }
        }
      }
    }
    function aa(a, e) {
      var t = e[$V];
      t === void 0 && (t = e[$V] = new Set());
      var o = a + "__bubble";
      t.has(o) || (A4(e, a, 2, !1), t.add(o));
    }
    function df(a, e, t) {
      var o = 0;
      (e && (o |= 4), A4(t, a, o, e));
    }
    var Xc = "_reactListening" + Math.random().toString(36).slice(2);
    function Mg(a) {
      if (!a[Xc]) {
        ((a[Xc] = !0),
          zS.forEach(function (t) {
            t !== "selectionchange" &&
              (GR.has(t) || df(t, !1, a), df(t, !0, a));
          }));
        var e = a.nodeType === 9 ? a : a.ownerDocument;
        e === null || e[Xc] || ((e[Xc] = !0), df("selectionchange", !1, e));
      }
    }
    function A4(a, e, t, o) {
      switch (B4(e)) {
        case 2:
          var A = kF;
          break;
        case 8:
          A = RF;
          break;
        default:
          A = kg;
      }
      ((t = A.bind(null, e, t, a)),
        (A = void 0),
        !xf ||
          (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
          (A = !0),
        o
          ? A !== void 0
            ? a.addEventListener(e, t, { capture: !0, passive: A })
            : a.addEventListener(e, t, !0)
          : A !== void 0
            ? a.addEventListener(e, t, { passive: A })
            : a.addEventListener(e, t, !1));
    }
    function Vf(a, e, t, o, A) {
      var i = o;
      if ((e & 1) === 0 && (e & 2) === 0 && o !== null)
        a: for (;;) {
          if (o === null) return;
          var n = o.tag;
          if (n === 3 || n === 4) {
            var r = o.stateNode.containerInfo;
            if (r === A) break;
            if (n === 4)
              for (n = o.return; n !== null;) {
                var s = n.tag;
                if ((s === 3 || s === 4) && n.stateNode.containerInfo === A)
                  return;
                n = n.return;
              }
            for (; r !== null;) {
              if (((n = wi(r)), n === null)) return;
              if (((s = n.tag), s === 5 || s === 6 || s === 26 || s === 27)) {
                o = i = n;
                continue a;
              }
              r = r.parentNode;
            }
          }
          o = o.return;
        }
      oq(function () {
        var l = i,
          m = bh(t),
          f = [];
        a: {
          var c = dq.get(a);
          if (c !== void 0) {
            var h = P0,
              S = a;
            switch (a) {
              case "keypress":
                if (o0(t) === 0) break a;
              case "keydown":
              case "keyup":
                h = y5;
                break;
              case "focusin":
                ((S = "focus"), (h = af));
                break;
              case "focusout":
                ((S = "blur"), (h = af));
                break;
              case "beforeblur":
              case "afterblur":
                h = af;
                break;
              case "click":
                if (t.button === 2) break a;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                h = rE;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                h = p5;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                h = D5;
                break;
              case fq:
              case hq:
              case gq:
                h = g5;
                break;
              case Iq:
                h = R5;
                break;
              case "scroll":
              case "scrollend":
                h = m5;
                break;
              case "wheel":
                h = w5;
                break;
              case "copy":
              case "cut":
              case "paste":
                h = d5;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                h = lE;
                break;
              case "submit":
                h = B5;
                break;
              case "toggle":
              case "beforetoggle":
                h = K5;
            }
            var E = (e & 4) !== 0,
              V = !E && (a === "scroll" || a === "scrollend"),
              I = E ? (c !== null ? c + "Capture" : null) : c;
            E = [];
            for (var g = l, d; g !== null;) {
              var q = g;
              if (
                ((d = q.stateNode),
                (q = q.tag),
                (q !== 5 && q !== 26 && q !== 27) ||
                  d === null ||
                  I === null ||
                  ((q = vs(g, I)), q != null && E.push(_s(g, q, d))),
                V)
              )
                break;
              g = g.return;
            }
            0 < E.length &&
              ((c = new h(c, S, null, t, m)),
              f.push({ event: c, listeners: E }));
          }
        }
        if ((e & 7) === 0) {
          a: {
            if (
              ((h = a === "mouseover" || a === "pointerover"),
              (c = a === "mouseout" || a === "pointerout"),
              h &&
                t !== Kf &&
                (S = t.relatedTarget || t.fromElement) &&
                (wi(S) || S[Cr]))
            )
              break a;
            (c || h) &&
              ((S =
                m.window === m
                  ? m
                  : (h = m.ownerDocument)
                    ? h.defaultView || h.parentWindow
                    : window),
              c
                ? ((h = t.relatedTarget || t.toElement),
                  (c = l),
                  (h = h ? wi(h) : null),
                  h !== null &&
                    ((V = Al(h)),
                    (E = h.tag),
                    h !== V || (E !== 5 && E !== 27 && E !== 6)) &&
                    (h = null))
                : ((c = null), (h = l)),
              c !== h &&
                ((E = rE),
                (q = "onMouseLeave"),
                (I = "onMouseEnter"),
                (g = "mouse"),
                (a === "pointerout" || a === "pointerover") &&
                  ((E = lE),
                  (q = "onPointerLeave"),
                  (I = "onPointerEnter"),
                  (g = "pointer")),
                (V = c == null ? S : Qs(c)),
                (d = h == null ? S : Qs(h)),
                (S = new E(q, g + "leave", c, t, m)),
                (S.target = V),
                (S.relatedTarget = d),
                (q = null),
                wi(m) === l &&
                  ((E = new E(I, g + "enter", h, t, m)),
                  (E.target = d),
                  (E.relatedTarget = V),
                  (q = E)),
                (V = q),
                (E = c && h ? Mf(c, h, bR) : null),
                c !== null && nS(f, S, c, E, !1),
                h !== null && V !== null && nS(f, V, h, E, !0)));
          }
          a: {
            if (
              ((c = l ? Qs(l) : window),
              (h = c.nodeName && c.nodeName.toLowerCase()),
              h === "select" || (h === "input" && c.type === "file"))
            )
              var M = pE;
            else if (uE(c))
              if (lq) M = H5;
              else {
                M = Z5;
                var k = v5;
              }
            else
              ((h = c.nodeName),
                !h ||
                h.toLowerCase() !== "input" ||
                (c.type !== "checkbox" && c.type !== "radio")
                  ? l && Gh(l.elementType) && (M = pE)
                  : (M = L5));
            if (M && (M = M(a, l))) {
              sq(f, M, t, m);
              break a;
            }
            k && k(a, c, l);
          }
          switch (((k = l ? Qs(l) : window), a)) {
            case "focusin":
              (uE(k) || k.contentEditable === "true") &&
                ((Wn = k), (Gf = l), (ks = null));
              break;
            case "focusout":
              ks = Gf = Wn = null;
              break;
            case "mousedown":
              bf = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              ((bf = !1), IE(f, t, m));
              break;
            case "selectionchange":
              if (J5) break;
            case "keydown":
            case "keyup":
              IE(f, t, m);
          }
          var C;
          if (vh)
            a: {
              switch (a) {
                case "compositionstart":
                  var y = "onCompositionStart";
                  break a;
                case "compositionend":
                  y = "onCompositionEnd";
                  break a;
                case "compositionupdate":
                  y = "onCompositionUpdate";
                  break a;
              }
              y = void 0;
            }
          else
            Hn
              ? nq(a, t) && (y = "onCompositionEnd")
              : a === "keydown" &&
                t.keyCode === 229 &&
                (y = "onCompositionStart");
          (y &&
            (iq &&
              t.locale !== "ko" &&
              (Hn || y !== "onCompositionStart"
                ? y === "onCompositionEnd" && Hn && (C = Aq())
                : ((HA = m),
                  (Oh = "value" in HA ? HA.value : HA.textContent),
                  (Hn = !0))),
            (k = L0(l, y)),
            0 < k.length &&
              ((y = new sE(y, a, null, t, m)),
              f.push({ event: y, listeners: k }),
              C ? (y.data = C) : ((C = rq(t)), C !== null && (y.data = C)))),
            (C = Y5 ? G5(a, t) : b5(a, t)) &&
              ((y = L0(l, "onBeforeInput")),
              0 < y.length &&
                ((k = new sE("onBeforeInput", "beforeinput", null, t, m)),
                f.push({ event: k, listeners: y }),
                (k.data = C))),
            YR(f, a, l, t, m));
        }
        o4(f, e);
      });
    }
    function _s(a, e, t) {
      return { instance: a, listener: e, currentTarget: t };
    }
    function L0(a, e) {
      for (var t = e + "Capture", o = []; a !== null;) {
        var A = a,
          i = A.stateNode;
        if (
          ((A = A.tag),
          (A !== 5 && A !== 26 && A !== 27) ||
            i === null ||
            ((A = vs(a, t)),
            A != null && o.unshift(_s(a, A, i)),
            (A = vs(a, e)),
            A != null && o.push(_s(a, A, i))),
          a.tag === 3)
        )
          return o;
        a = a.return;
      }
      return [];
    }
    function bR(a) {
      if (a === null) return null;
      do a = a.return;
      while (a && a.tag !== 5 && a.tag !== 27);
      return a || null;
    }
    function nS(a, e, t, o, A) {
      for (var i = e._reactName, n = []; t !== null && t !== o;) {
        var r = t,
          s = r.alternate,
          l = r.stateNode;
        if (((r = r.tag), s !== null && s === o)) break;
        ((r !== 5 && r !== 26 && r !== 27) ||
          l === null ||
          ((s = l),
          A
            ? ((l = vs(t, i)), l != null && n.unshift(_s(t, l, s)))
            : A || ((l = vs(t, i)), l != null && n.push(_s(t, l, s)))),
          (t = t.return));
      }
      n.length !== 0 && a.push({ event: e, listeners: n });
    }
    var OR = /\r\n?/g,
      jR = /\u0000|\uFFFD/g;
    function rS(a) {
      return (typeof a == "string" ? a : "" + a)
        .replace(
          OR,
          `
`,
        )
        .replace(jR, "");
    }
    function i4(a, e) {
      return ((e = rS(e)), rS(a) === e);
    }
    function Va(a, e, t, o, A, i) {
      switch (t) {
        case "children":
          if (typeof o == "string")
            e === "body" || (e === "textarea" && o === "") || ur(a, o);
          else if (typeof o == "number" || typeof o == "bigint")
            e !== "body" && ur(a, "" + o);
          else return;
          break;
        case "className":
          xc(a, "class", o);
          break;
        case "tabIndex":
          xc(a, "tabindex", o);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          xc(a, t, o);
          break;
        case "style":
          tq(a, o, i);
          return;
        case "data":
          if (e !== "object") {
            xc(a, "data", o);
            break;
          }
        case "src":
        case "href":
          if (o === "" && (e !== "a" || t !== "href")) {
            a.removeAttribute(t);
            break;
          }
          if (
            o == null ||
            typeof o == "function" ||
            typeof o == "symbol" ||
            typeof o == "boolean"
          ) {
            a.removeAttribute(t);
            break;
          }
          ((o = e0(o)), a.setAttribute(t, o));
          break;
        case "action":
        case "formAction":
          if (typeof o == "function") {
            a.setAttribute(
              t,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')",
            );
            break;
          } else
            typeof i == "function" &&
              (t === "formAction"
                ? (e !== "input" && Va(a, e, "name", A.name, A, null),
                  Va(a, e, "formEncType", A.formEncType, A, null),
                  Va(a, e, "formMethod", A.formMethod, A, null),
                  Va(a, e, "formTarget", A.formTarget, A, null))
                : (Va(a, e, "encType", A.encType, A, null),
                  Va(a, e, "method", A.method, A, null),
                  Va(a, e, "target", A.target, A, null)));
          if (o == null || typeof o == "symbol" || typeof o == "boolean") {
            a.removeAttribute(t);
            break;
          }
          ((o = e0(o)), a.setAttribute(t, o));
          break;
        case "onClick":
          o != null && (a.onclick = Oo);
          return;
        case "onScroll":
          o != null && aa("scroll", a);
          return;
        case "onScrollEnd":
          o != null && aa("scrollend", a);
          return;
        case "dangerouslySetInnerHTML":
          if (o != null) {
            if (typeof o != "object" || !("__html" in o)) throw Error(U(61));
            if (((t = o.__html), t != null)) {
              if (A.children != null) throw Error(U(60));
              i?.__html !== t && (a.innerHTML = t);
            }
          }
          break;
        case "multiple":
          a.multiple = o && typeof o != "function" && typeof o != "symbol";
          break;
        case "muted":
          a.muted = o && typeof o != "function" && typeof o != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (
            o == null ||
            typeof o == "function" ||
            typeof o == "boolean" ||
            typeof o == "symbol"
          ) {
            a.removeAttribute("xlink:href");
            break;
          }
          ((t = e0(o)),
            a.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", t));
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          o != null && typeof o != "function" && typeof o != "symbol"
            ? a.setAttribute(t, o)
            : a.removeAttribute(t);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "credentialless":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          o && typeof o != "function" && typeof o != "symbol"
            ? a.setAttribute(t, "")
            : a.removeAttribute(t);
          break;
        case "capture":
        case "download":
          o === !0
            ? a.setAttribute(t, "")
            : o !== !1 &&
                o != null &&
                typeof o != "function" &&
                typeof o != "symbol"
              ? a.setAttribute(t, o)
              : a.removeAttribute(t);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          o != null &&
          typeof o != "function" &&
          typeof o != "symbol" &&
          !isNaN(o) &&
          1 <= o
            ? a.setAttribute(t, o)
            : a.removeAttribute(t);
          break;
        case "rowSpan":
        case "start":
          o == null ||
          typeof o == "function" ||
          typeof o == "symbol" ||
          isNaN(o)
            ? a.removeAttribute(t)
            : a.setAttribute(t, o);
          break;
        case "popover":
          (aa("beforetoggle", a), aa("toggle", a), a0(a, "popover", o));
          break;
        case "xlinkActuate":
          sA(a, "http://www.w3.org/1999/xlink", "xlink:actuate", o);
          break;
        case "xlinkArcrole":
          sA(a, "http://www.w3.org/1999/xlink", "xlink:arcrole", o);
          break;
        case "xlinkRole":
          sA(a, "http://www.w3.org/1999/xlink", "xlink:role", o);
          break;
        case "xlinkShow":
          sA(a, "http://www.w3.org/1999/xlink", "xlink:show", o);
          break;
        case "xlinkTitle":
          sA(a, "http://www.w3.org/1999/xlink", "xlink:title", o);
          break;
        case "xlinkType":
          sA(a, "http://www.w3.org/1999/xlink", "xlink:type", o);
          break;
        case "xmlBase":
          sA(a, "http://www.w3.org/XML/1998/namespace", "xml:base", o);
          break;
        case "xmlLang":
          sA(a, "http://www.w3.org/XML/1998/namespace", "xml:lang", o);
          break;
        case "xmlSpace":
          sA(a, "http://www.w3.org/XML/1998/namespace", "xml:space", o);
          break;
        case "is":
          a0(a, "is", o);
          break;
        case "innerText":
        case "textContent":
          return;
        default:
          if (
            !(2 < t.length) ||
            (t[0] !== "o" && t[0] !== "O") ||
            (t[1] !== "n" && t[1] !== "N")
          )
            ((t = l5.get(t) || t), a0(a, t, o));
          else return;
      }
      ca = !0;
    }
    function Ch(a, e, t, o, A, i) {
      switch (t) {
        case "style":
          tq(a, o, i);
          return;
        case "dangerouslySetInnerHTML":
          if (o != null) {
            if (typeof o != "object" || !("__html" in o)) throw Error(U(61));
            if (((t = o.__html), t != null)) {
              if (A.children != null) throw Error(U(60));
              i?.__html !== t && (a.innerHTML = t);
            }
          }
          break;
        case "children":
          if (typeof o == "string") ur(a, o);
          else if (typeof o == "number" || typeof o == "bigint") ur(a, "" + o);
          else return;
          break;
        case "onScroll":
          o != null && aa("scroll", a);
          return;
        case "onScrollEnd":
          o != null && aa("scrollend", a);
          return;
        case "onClick":
          o != null && (a.onclick = Oo);
          return;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          return;
        case "innerText":
        case "textContent":
          return;
        default:
          if (!PS.hasOwnProperty(t))
            a: {
              if (
                t[0] === "o" &&
                t[1] === "n" &&
                ((A = t.endsWith("Capture")),
                (i = t.slice(2, A ? t.length - 7 : void 0)),
                (e = a[Kt] || null),
                (e = e != null ? e[t] : null),
                typeof e == "function" && a.removeEventListener(i, e, A),
                typeof o == "function")
              ) {
                (typeof e != "function" &&
                  e !== null &&
                  (t in a
                    ? (a[t] = null)
                    : a.hasAttribute(t) && a.removeAttribute(t)),
                  a.addEventListener(i, o, A));
                break a;
              }
              ((ca = !0),
                t in a
                  ? (a[t] = o)
                  : o === !0
                    ? a.setAttribute(t, "")
                    : a0(a, t, o));
            }
          return;
      }
      ca = !0;
    }
    function st(a, e, t) {
      switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          (aa("error", a), aa("load", a));
          var o = !1,
            A = !1,
            i;
          for (i in t)
            if (t.hasOwnProperty(i)) {
              var n = t[i];
              if (n != null)
                switch (i) {
                  case "src":
                    o = !0;
                    break;
                  case "srcSet":
                    A = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(U(137, e));
                  default:
                    Va(a, e, i, n, t, null);
                }
            }
          (A && Va(a, e, "srcSet", t.srcSet, t, null),
            o && Va(a, e, "src", t.src, t, null));
          return;
        case "input":
          aa("invalid", a);
          var r = (i = n = A = null),
            s = null,
            l = null;
          for (o in t)
            if (t.hasOwnProperty(o)) {
              var m = t[o];
              if (m != null)
                switch (o) {
                  case "name":
                    A = m;
                    break;
                  case "type":
                    n = m;
                    break;
                  case "checked":
                    s = m;
                    break;
                  case "defaultChecked":
                    l = m;
                    break;
                  case "value":
                    i = m;
                    break;
                  case "defaultValue":
                    r = m;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (m != null) throw Error(U(137, e));
                    break;
                  default:
                    Va(a, e, o, m, t, null);
                }
            }
          $S(a, i, r, s, l, n, A, !1);
          return;
        case "select":
          (aa("invalid", a), (o = n = i = null));
          for (A in t)
            if (t.hasOwnProperty(A) && ((r = t[A]), r != null))
              switch (A) {
                case "value":
                  i = r;
                  break;
                case "defaultValue":
                  n = r;
                  break;
                case "multiple":
                  o = r;
                default:
                  Va(a, e, A, r, t, null);
              }
          ((e = i),
            (t = n),
            (a.multiple = !!o),
            e != null ? er(a, !!o, e, !1) : t != null && er(a, !!o, t, !0));
          return;
        case "textarea":
          (aa("invalid", a), (i = A = o = null));
          for (n in t)
            if (t.hasOwnProperty(n) && ((r = t[n]), r != null))
              switch (n) {
                case "value":
                  o = r;
                  break;
                case "defaultValue":
                  A = r;
                  break;
                case "children":
                  i = r;
                  break;
                case "dangerouslySetInnerHTML":
                  if (r != null) throw Error(U(91));
                  break;
                default:
                  Va(a, e, n, r, t, null);
              }
          eq(a, o, A, i);
          return;
        case "option":
          for (s in t)
            t.hasOwnProperty(s) &&
              ((o = t[s]), o != null) &&
              (s === "selected"
                ? (a.selected =
                    o && typeof o != "function" && typeof o != "symbol")
                : Va(a, e, s, o, t, null));
          return;
        case "dialog":
          (aa("beforetoggle", a),
            aa("toggle", a),
            aa("cancel", a),
            aa("close", a));
          break;
        case "iframe":
        case "object":
          aa("load", a);
          break;
        case "video":
        case "audio":
          for (o = 0; o < Xs.length; o++) aa(Xs[o], a);
          break;
        case "image":
          (aa("error", a), aa("load", a));
          break;
        case "details":
          aa("toggle", a);
          break;
        case "embed":
        case "source":
        case "link":
          (aa("error", a), aa("load", a));
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (l in t)
            if (t.hasOwnProperty(l) && ((o = t[l]), o != null))
              switch (l) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(U(137, e));
                default:
                  Va(a, e, l, o, t, null);
              }
          return;
        default:
          if (Gh(e)) {
            for (m in t)
              t.hasOwnProperty(m) &&
                ((o = t[m]), o !== void 0 && Ch(a, e, m, o, t, void 0));
            return;
          }
      }
      for (r in t)
        t.hasOwnProperty(r) &&
          ((o = t[r]), o != null && Va(a, e, r, o, t, null));
    }
    var vR = {};
    function ZR(a, e, t, o) {
      switch (e) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var A = null,
            i = null,
            n = null,
            r = null,
            s = null,
            l = null,
            m = null;
          for (h in t) {
            var f = t[h];
            if (t.hasOwnProperty(h) && f != null)
              switch (h) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  s = f;
                default:
                  o.hasOwnProperty(h) || Va(a, e, h, null, o, f);
              }
          }
          for (var c in o) {
            var h = o[c];
            if (((f = t[c]), o.hasOwnProperty(c) && (h != null || f != null)))
              switch (c) {
                case "type":
                  (h !== f && (ca = !0), (i = h));
                  break;
                case "name":
                  (h !== f && (ca = !0), (A = h));
                  break;
                case "checked":
                  (h !== f && (ca = !0), (l = h));
                  break;
                case "defaultChecked":
                  (h !== f && (ca = !0), (m = h));
                  break;
                case "value":
                  (h !== f && (ca = !0), (n = h));
                  break;
                case "defaultValue":
                  (h !== f && (ca = !0), (r = h));
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (h != null) throw Error(U(137, e));
                  break;
                default:
                  h !== f && Va(a, e, c, h, o, f);
              }
          }
          Nf(a, n, r, s, l, m, i, A);
          return;
        case "select":
          h = n = r = c = null;
          for (i in t)
            if (((s = t[i]), t.hasOwnProperty(i) && s != null))
              switch (i) {
                case "value":
                  break;
                case "multiple":
                  h = s;
                default:
                  o.hasOwnProperty(i) || Va(a, e, i, null, o, s);
              }
          for (A in o)
            if (
              ((i = o[A]),
              (s = t[A]),
              o.hasOwnProperty(A) && (i != null || s != null))
            )
              switch (A) {
                case "value":
                  (i !== s && (ca = !0), (c = i));
                  break;
                case "defaultValue":
                  (i !== s && (ca = !0), (r = i));
                  break;
                case "multiple":
                  (i !== s && (ca = !0), (n = i));
                default:
                  i !== s && Va(a, e, A, i, o, s);
              }
          ((e = r),
            (t = n),
            (o = h),
            c != null
              ? er(a, !!t, c, !1)
              : !!o != !!t &&
                (e != null ? er(a, !!t, e, !0) : er(a, !!t, t ? [] : "", !1)));
          return;
        case "textarea":
          h = c = null;
          for (r in t)
            if (
              ((A = t[r]),
              t.hasOwnProperty(r) && A != null && !o.hasOwnProperty(r))
            )
              switch (r) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  Va(a, e, r, null, o, A);
              }
          for (n in o)
            if (
              ((A = o[n]),
              (i = t[n]),
              o.hasOwnProperty(n) && (A != null || i != null))
            )
              switch (n) {
                case "value":
                  (A !== i && (ca = !0), (c = A));
                  break;
                case "defaultValue":
                  (A !== i && (ca = !0), (h = A));
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (A != null) throw Error(U(91));
                  break;
                default:
                  A !== i && Va(a, e, n, A, o, i);
              }
          aq(a, c, h);
          return;
        case "option":
          for (var S in t)
            ((c = t[S]),
              t.hasOwnProperty(S) &&
                c != null &&
                !o.hasOwnProperty(S) &&
                (S === "selected"
                  ? (a.selected = !1)
                  : Va(a, e, S, null, o, c)));
          for (s in o)
            ((c = o[s]),
              (h = t[s]),
              o.hasOwnProperty(s) &&
                c !== h &&
                (c != null || h != null) &&
                (s === "selected"
                  ? (c !== h && (ca = !0),
                    (a.selected =
                      c && typeof c != "function" && typeof c != "symbol"))
                  : Va(a, e, s, c, o, h)));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var E in t)
            ((c = t[E]),
              t.hasOwnProperty(E) &&
                c != null &&
                !o.hasOwnProperty(E) &&
                Va(a, e, E, null, o, c));
          for (l in o)
            if (
              ((c = o[l]),
              (h = t[l]),
              o.hasOwnProperty(l) && c !== h && (c != null || h != null))
            )
              switch (l) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (c != null) throw Error(U(137, e));
                  break;
                default:
                  Va(a, e, l, c, o, h);
              }
          return;
        default:
          if (Gh(e)) {
            for (var V in t)
              ((c = t[V]),
                t.hasOwnProperty(V) &&
                  c !== void 0 &&
                  !o.hasOwnProperty(V) &&
                  Ch(a, e, V, void 0, o, c));
            for (m in o)
              ((c = o[m]),
                (h = t[m]),
                !o.hasOwnProperty(m) ||
                  c === h ||
                  (c === void 0 && h === void 0) ||
                  Ch(a, e, m, c, o, h));
            return;
          }
      }
      for (var I in t)
        ((c = t[I]),
          t.hasOwnProperty(I) &&
            c != null &&
            !o.hasOwnProperty(I) &&
            Va(a, e, I, null, o, c));
      for (f in o)
        ((c = o[f]),
          (h = t[f]),
          !o.hasOwnProperty(f) ||
            c === h ||
            (c == null && h == null) ||
            Va(a, e, f, c, o, h));
    }
    function sS(a) {
      switch (a) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function LR() {
      if (typeof performance.getEntriesByType == "function") {
        for (
          var a = 0, e = 0, t = performance.getEntriesByType("resource"), o = 0;
          o < t.length;
          o++
        ) {
          var A = t[o],
            i = A.transferSize,
            n = A.initiatorType,
            r = A.duration;
          if (i && r && sS(n)) {
            for (n = 0, r = A.responseEnd, o += 1; o < t.length; o++) {
              var s = t[o],
                l = s.startTime;
              if (l > r) break;
              var m = s.transferSize,
                f = s.initiatorType;
              m &&
                sS(f) &&
                ((s = s.responseEnd),
                (n += m * (s < r ? 1 : (r - l) / (s - l))));
            }
            if ((--o, (e += (8 * (i + n)) / (A.duration / 1e3)), a++, 10 < a))
              break;
          }
        }
        if (0 < a) return e / a / 1e6;
      }
      return navigator.connection &&
        ((a = navigator.connection.downlink), typeof a == "number")
        ? a
        : 5;
    }
    var Mh = null,
      yh = null;
    function $s(a) {
      return a.nodeType === 9 ? a : a.ownerDocument;
    }
    function lS(a) {
      switch (a) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function n4(a, e) {
      if (a === 0)
        switch (e) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return a === 1 && e === "foreignObject" ? 0 : a;
    }
    function r4(a, e, t, o) {
      return (
        (t = $s(t).createElement(a)),
        (t[At] = o),
        (t[Kt] = e),
        st(t, a, e),
        at(t),
        t
      );
    }
    function Qh(a, e) {
      return (
        a === "textarea" ||
        a === "noscript" ||
        typeof e.children == "string" ||
        typeof e.children == "number" ||
        typeof e.children == "bigint" ||
        (typeof e.dangerouslySetInnerHTML == "object" &&
          e.dangerouslySetInnerHTML !== null &&
          e.dangerouslySetInnerHTML.__html != null)
      );
    }
    var Ef = null;
    function HR() {
      var a = window.event;
      return a && a.type === "popstate"
        ? a === Ef
          ? !1
          : ((Ef = a), !0)
        : ((Ef = null), !1);
    }
    var yg = typeof setTimeout == "function" ? setTimeout : void 0,
      WR = typeof clearTimeout == "function" ? clearTimeout : void 0,
      cS = typeof Promise == "function" ? Promise : void 0,
      mS =
        typeof requestAnimationFrame == "function" ? requestAnimationFrame : yg,
      JR =
        typeof queueMicrotask == "function"
          ? queueMicrotask
          : typeof cS < "u"
            ? function (a) {
                return cS.resolve(null).then(a).catch(zR);
              }
            : yg;
    function zR(a) {
      setTimeout(function () {
        throw a;
      });
    }
    function pi(a) {
      return a === "head";
    }
    function uS(a, e) {
      var t = e,
        o = 0;
      do {
        var A = t.nextSibling;
        if ((a.removeChild(t), A && A.nodeType === 8))
          if (((t = A.data), t === "/$" || t === "/&")) {
            if (o === 0) {
              (a.removeChild(A), qr(e));
              return;
            }
            o--;
          } else if (
            t === "$" ||
            t === "$?" ||
            t === "$~" ||
            t === "$!" ||
            t === "&"
          )
            o++;
          else if (t === "html") qf(a.ownerDocument.documentElement);
          else if (t === "head") {
            ((t = a.ownerDocument.head), qf(t));
            for (var i = t.firstChild; i;) {
              var n = i.nextSibling,
                r = i.nodeName;
              (i[sl] ||
                r === "SCRIPT" ||
                r === "STYLE" ||
                (r === "LINK" && i.rel.toLowerCase() === "stylesheet") ||
                t.removeChild(i),
                (i = n));
            }
          } else t === "body" && qf(a.ownerDocument.body);
        t = A;
      } while (t);
      qr(e);
    }
    function pS(a, e) {
      var t = a;
      a = 0;
      do {
        var o = t.nextSibling;
        if (
          (t.nodeType === 1
            ? e
              ? ((t._stashedDisplay = t.style.display),
                (t.style.display = "none"))
              : ((t.style.display = t._stashedDisplay || ""),
                t.getAttribute("style") === "" && t.removeAttribute("style"))
            : t.nodeType === 3 &&
              (e
                ? ((t._stashedText = t.nodeValue), (t.nodeValue = ""))
                : (t.nodeValue = t._stashedText || "")),
          o && o.nodeType === 8)
        )
          if (((t = o.data), t === "/$")) {
            if (a === 0) break;
            a--;
          } else (t !== "$" && t !== "$?" && t !== "$~" && t !== "$!") || a++;
        t = o;
      } while (t);
    }
    function s4(a, e, t) {
      if (
        ((e = CSS.escape(e) !== e ? "r-" + btoa(e).replace(/=/g, "") : e),
        (a.style.viewTransitionName = e),
        t != null && (a.style.viewTransitionClass = t),
        (t = getComputedStyle(a)),
        t.display === "inline")
      ) {
        if (((e = a.getClientRects()), e.length === 1)) var o = 1;
        else
          for (var A = (o = 0); A < e.length; A++) {
            var i = e[A];
            0 < i.width && 0 < i.height && o++;
          }
        o === 1 &&
          ((a = a.style),
          (a.display = e.length === 1 ? "inline-block" : "block"),
          (a.marginTop = "-" + t.paddingTop),
          (a.marginBottom = "-" + t.paddingBottom));
      }
    }
    function l4(a, e) {
      ((a = a.style), (e = e.style));
      var t =
        e != null
          ? e.hasOwnProperty("viewTransitionName")
            ? e.viewTransitionName
            : e.hasOwnProperty("view-transition-name")
              ? e["view-transition-name"]
              : null
          : null;
      ((a.viewTransitionName =
        t == null || typeof t == "boolean" ? "" : ("" + t).trim()),
        (t =
          e != null
            ? e.hasOwnProperty("viewTransitionClass")
              ? e.viewTransitionClass
              : e.hasOwnProperty("view-transition-class")
                ? e["view-transition-class"]
                : null
            : null),
        (a.viewTransitionClass =
          t == null || typeof t == "boolean" ? "" : ("" + t).trim()),
        a.display === "inline-block" &&
          (e == null
            ? (a.display = a.margin = "")
            : ((t = e.display),
              (a.display = t == null || typeof t == "boolean" ? "" : t),
              (t = e.margin),
              t != null
                ? (a.margin = t)
                : ((t = e.hasOwnProperty("marginTop")
                    ? e.marginTop
                    : e["margin-top"]),
                  (a.marginTop = t == null || typeof t == "boolean" ? "" : t),
                  (e = e.hasOwnProperty("marginBottom")
                    ? e.marginBottom
                    : e["margin-bottom"]),
                  (a.marginBottom =
                    e == null || typeof e == "boolean" ? "" : e)))));
    }
    function c4(a, e, t) {
      return (
        (t = t.ownerDocument.defaultView),
        {
          rect: a,
          abs: e.position === "absolute" || e.position === "fixed",
          clip:
            e.clipPath !== "none" ||
            e.overflow !== "visible" ||
            e.filter !== "none" ||
            e.mask !== "none" ||
            e.mask !== "none" ||
            e.borderRadius !== "0px",
          view:
            0 <= a.bottom &&
            0 <= a.right &&
            a.top <= t.innerHeight &&
            a.left <= t.innerWidth,
        }
      );
    }
    function Uh(a) {
      var e = a.getBoundingClientRect(),
        t = getComputedStyle(a);
      return c4(e, t, a);
    }
    function PR(a) {
      var e = a.getBoundingClientRect();
      e = new DOMRect(e.x + 2e4, e.y + 2e4, e.width, e.height);
      var t = getComputedStyle(a);
      return c4(e, t, a);
    }
    function XR(a) {
      return a.documentElement.clientHeight;
    }
    function _R(a) {
      (this.addEventListener("load", a), this.addEventListener("error", a));
    }
    function $R(a, e, t, o, A, i, n, r, s) {
      var l = e.nodeType === 9 ? e : e.ownerDocument;
      try {
        var m = l.startViewTransition({
          update: function () {
            var c = l.defaultView,
              h = c.navigation && c.navigation.transition,
              S = l.fonts.status;
            o();
            var E = [];
            if (
              (S === "loaded" &&
                (XR(l), l.fonts.status === "loading" && E.push(l.fonts.ready)),
              (S = E.length),
              a !== null)
            )
              for (var V = a.suspenseyImages, I = 0, g = 0; g < V.length; g++) {
                var d = V[g];
                if (!d.complete) {
                  var q = d.getBoundingClientRect();
                  if (
                    0 < q.bottom &&
                    0 < q.right &&
                    q.top < c.innerHeight &&
                    q.left < c.innerWidth
                  ) {
                    if (((I += q4(d)), I > g0)) {
                      E.length = S;
                      break;
                    }
                    ((d = new Promise(_R.bind(d))), E.push(d));
                  }
                }
              }
            if (0 < E.length)
              return (
                (c = Promise.race([
                  Promise.all(E),
                  new Promise(function (M) {
                    return setTimeout(M, 500);
                  }),
                ]).then(A, A)),
                (h ? Promise.allSettled([h.finished, c]) : c).then(i, i)
              );
            if ((A(), h)) return h.finished.then(i, i);
            i();
          },
          types: t,
        });
        l.__reactViewTransition = m;
        var f = [];
        return (
          m.ready.then(
            function () {
              for (
                var c = l.documentElement.getAnimations({ subtree: !0 }), h = 0;
                h < c.length;
                h++
              ) {
                var S = c[h],
                  E = S.effect,
                  V = E.pseudoElement;
                if (V != null && V.startsWith("::view-transition")) {
                  (f.push(S), (S = E.getKeyframes()));
                  for (var I = (V = void 0), g = !0, d = 0; d < S.length; d++) {
                    var q = S[d],
                      M = q.width;
                    if (V === void 0) V = M;
                    else if (V !== M) {
                      g = !1;
                      break;
                    }
                    if (((M = q.height), I === void 0)) I = M;
                    else if (I !== M) {
                      g = !1;
                      break;
                    }
                    (delete q.width,
                      delete q.height,
                      q.transform === "none" && delete q.transform);
                  }
                  g &&
                    V !== void 0 &&
                    I !== void 0 &&
                    (E.setKeyframes(S),
                    (g = getComputedStyle(E.target, E.pseudoElement)),
                    g.width !== V || g.height !== I) &&
                    ((g = S[0]),
                    (g.width = V),
                    (g.height = I),
                    (g = S[S.length - 1]),
                    (g.width = V),
                    (g.height = I),
                    E.setKeyframes(S));
                }
              }
              n();
            },
            function (c) {
              l.__reactViewTransition === m && (l.__reactViewTransition = null);
              try {
                (typeof c == "object" &&
                  c !== null &&
                  c.name === "InvalidStateError" &&
                  (c.message ===
                    "View transition was skipped because document visibility state is hidden." ||
                    c.message ===
                      "Skipping view transition because document visibility state has become hidden." ||
                    c.message ===
                      "Skipping view transition because viewport size changed." ||
                    c.message ===
                      "Transition was aborted because of invalid state") &&
                  (c = null),
                  c !== null && s(c));
              } finally {
                (o(), A(), n());
              }
            },
          ),
          m.finished.finally(function () {
            for (var c = 0; c < f.length; c++) f[c].cancel();
            (l.__reactViewTransition === m && (l.__reactViewTransition = null),
              r());
          }),
          m
        );
      } catch {
        return (o(), A(), n(), null);
      }
    }
    function Ni(a, e) {
      ((this._scope = document.documentElement),
        (this._selector = "::view-transition-" + a + "(" + e + ")"));
    }
    Ni.prototype.animate = function (a, e) {
      return (
        (e = typeof e == "number" ? { duration: e } : Qa({}, e)),
        (e.pseudoElement = this._selector),
        this._scope.animate(a, e)
      );
    };
    Ni.prototype.getAnimations = function () {
      for (
        var a = this._scope,
          e = this._selector,
          t = a.getAnimations({ subtree: !0 }),
          o = [],
          A = 0;
        A < t.length;
        A++
      ) {
        var i = t[A].effect;
        i !== null && i.target === a && i.pseudoElement === e && o.push(t[A]);
      }
      return o;
    };
    Ni.prototype.getComputedStyle = function () {
      return getComputedStyle(this._scope, this._selector);
    };
    function m4(a) {
      return {
        name: a,
        group: new Ni("group", a),
        imagePair: new Ni("image-pair", a),
        old: new Ni("old", a),
        new: new Ni("new", a),
      };
    }
    function _t(a) {
      ((this._fragmentFiber = a),
        (this._observers = this._eventListeners = null));
    }
    _t.prototype.addEventListener = function (a, e, t) {
      var o = null,
        A = null;
      if (!(
        t != null &&
        typeof t != "boolean" &&
        ((o = t.signal || null), o !== null && o.aborted)
      )) {
        this._eventListeners === null && (this._eventListeners = []);
        var i = this._eventListeners;
        if (u4(i, a, e, t) === -1) {
          var n = this,
            r = e;
          (t != null &&
            typeof t != "boolean" &&
            t.once === !0 &&
            (r = function (s) {
              (n.removeEventListener(a, e, t),
                typeof e == "function" ? e.call(this, s) : e.handleEvent(s));
            }),
            o !== null &&
              ((A = n.removeEventListener.bind(n, a, e, t)),
              o.addEventListener("abort", A, { once: !0 }),
              (A = o.removeEventListener.bind(o, "abort", A))),
            (o = dr(t)),
            i.push({
              type: a,
              listener: e,
              optionsOrUseCapture: t,
              attachedListener: r,
              cleanup: A,
            }),
            Nt(this._fragmentFiber.child, !1, aF, a, r, o));
        }
        this._eventListeners = i;
      }
    };
    function aF(a, e, t, o) {
      return (Je(a).addEventListener(e, t, o), !1);
    }
    _t.prototype.removeEventListener = function (a, e, t) {
      var o = this._eventListeners;
      if (o !== null && ((e = u4(o, a, e, t)), e !== -1)) {
        var A = o[e];
        t = A.attachedListener;
        var i = A.cleanup;
        ((A = dr(A.optionsOrUseCapture)),
          Nt(this._fragmentFiber.child, !1, eF, a, t, A),
          o.splice(e, 1),
          i !== null && i());
      }
    };
    function eF(a, e, t, o) {
      return (Je(a).removeEventListener(e, t, o), !1);
    }
    function dr(a) {
      return a != null &&
        typeof a != "boolean" &&
        (a.once === !0 || a.signal instanceof AbortSignal)
        ? { capture: a.capture, passive: a.passive }
        : a;
    }
    function fS(a) {
      return a == null
        ? "c=0"
        : typeof a == "boolean"
          ? "c=" + (a ? "1" : "0")
          : "c=" + (a.capture ? "1" : "0");
    }
    function u4(a, e, t, o) {
      if (a.length === 0) return -1;
      o = fS(o);
      for (var A = 0; A < a.length; A++) {
        var i = a[A];
        if (i.type === e && i.listener === t && fS(i.optionsOrUseCapture) === o)
          return A;
      }
      return -1;
    }
    _t.prototype.dispatchEvent = function (a) {
      var e = zi(this._fragmentFiber);
      if (e === null) return !0;
      e = Je(e);
      var t = this._eventListeners;
      if ((t !== null && 0 < t.length) || !a.bubbles) {
        var o =
          e.nodeType === 9 ? e.createComment("") : document.createTextNode("");
        if (t)
          for (var A = 0; A < t.length; A++) {
            var i = t[A];
            o.addEventListener(
              i.type,
              i.attachedListener,
              dr(i.optionsOrUseCapture),
            );
          }
        if ((e.appendChild(o), (a = o.dispatchEvent(a)), t))
          for (A = 0; A < t.length; A++)
            ((i = t[A]),
              o.removeEventListener(
                i.type,
                i.attachedListener,
                dr(i.optionsOrUseCapture),
              ));
        return (e.removeChild(o), a);
      }
      return e.dispatchEvent(a);
    };
    _t.prototype.focus = function (a) {
      Nt(this._fragmentFiber.child, !0, p4, a, void 0, void 0);
    };
    function p4(a, e) {
      return a.tag === 6 ? !1 : ((a = Je(a)), pF(a, e));
    }
    _t.prototype.focusLast = function (a) {
      var e = [];
      Nt(this._fragmentFiber.child, !0, Qg, e, void 0, void 0);
      for (var t = e.length - 1; 0 <= t && !p4(e[t], a); t--);
    };
    function Qg(a, e) {
      return (e.push(a), !1);
    }
    _t.prototype.blur = function () {
      var a = zi(this._fragmentFiber);
      a !== null &&
        ((a = Je(a)),
        (a = $s(a).activeElement),
        a !== null && Nt(this._fragmentFiber.child, !1, tF, a, void 0, void 0));
    };
    function tF(a, e) {
      return a.tag === 6
        ? !1
        : ((a = Je(a)), a === e || a.contains(e) ? (e.blur(), !0) : !1);
    }
    _t.prototype.observeUsing = function (a) {
      (this._observers === null && (this._observers = new Set()),
        this._observers.add(a),
        Nt(this._fragmentFiber.child, !1, oF, a, void 0, void 0));
    };
    function oF(a, e) {
      return (a.tag === 6 || ((a = Je(a)), e.observe(a)), !1);
    }
    _t.prototype.unobserveUsing = function (a) {
      var e = this._observers;
      if (e !== null && e.has(a)) {
        (e.delete(a), Nt(this._fragmentFiber.child, !1, AF, a, void 0, void 0));
        for (var t = (e = 0); t < Mo.length; t++) {
          var o = Mo[t];
          o.fragmentInstance === this && o.observer === a
            ? a.unobserve(o.instance)
            : (Mo[e++] = o);
        }
        Mo.length = e;
      }
    };
    function AF(a, e) {
      return (a.tag === 6 || ((a = Je(a)), e.unobserve(a)), !1);
    }
    var Mo = [],
      Sf = !1;
    function iF(a, e, t) {
      (Mo.push({ fragmentInstance: a, observer: e, instance: t }),
        Sf ||
          ((Sf = !0),
          fF(function () {
            Sf = !1;
            var o = Mo;
            Mo = [];
            for (var A = 0; A < o.length; A++) {
              var i = o[A];
              i.observer.unobserve(i.instance);
            }
          })));
    }
    _t.prototype.getClientRects = function () {
      var a = [];
      return (Nt(this._fragmentFiber.child, !1, nF, a, void 0, void 0), a);
    };
    function nF(a, e) {
      if (a.tag === 6) {
        a = a.stateNode;
        var t = a.ownerDocument.createRange();
        (t.selectNodeContents(a), e.push.apply(e, t.getClientRects()));
      } else ((a = Je(a)), e.push.apply(e, a.getClientRects()));
      return !1;
    }
    _t.prototype.getRootNode = function (a) {
      var e = zi(this._fragmentFiber);
      return e === null ? this : Je(e).getRootNode(a);
    };
    _t.prototype.compareDocumentPosition = function (a) {
      var e = zi(this._fragmentFiber);
      if (e === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      var t = [];
      Nt(this._fragmentFiber.child, !1, Qg, t, void 0, void 0);
      var o = Je(e);
      if (t.length === 0) {
        if (((t = o), WV(this._fragmentFiber))) {
          a: {
            for (e = this._fragmentFiber.return; e !== null;) {
              if (e.tag === 4) {
                e = e.stateNode.containerInfo;
                break a;
              }
              if (e.tag === 3 || e.tag === 5 || e.tag === 27) break;
              e = e.return;
            }
            e = null;
          }
          e != null && (t = e);
        }
        e = this._fragmentFiber;
        var A = (o = t.compareDocumentPosition(a));
        return (
          t === a
            ? (A = Node.DOCUMENT_POSITION_CONTAINS)
            : o & Node.DOCUMENT_POSITION_CONTAINED_BY &&
              ((t = NS(e)[1]),
              t === null
                ? (A = Node.DOCUMENT_POSITION_PRECEDING)
                : ((a = Je(t).compareDocumentPosition(a)),
                  (A =
                    a === 0 || a & Node.DOCUMENT_POSITION_FOLLOWING
                      ? Node.DOCUMENT_POSITION_FOLLOWING
                      : Node.DOCUMENT_POSITION_PRECEDING))),
          (A |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC)
        );
      }
      ((e = Je(t[0])), (A = Je(t[t.length - 1])));
      var i = WV(this._fragmentFiber) ? e.parentElement : o;
      if (i == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
      ((o = i.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_CONTAINED_BY),
        (i =
          i.compareDocumentPosition(A) & Node.DOCUMENT_POSITION_CONTAINED_BY));
      var n = e.compareDocumentPosition(a),
        r = A.compareDocumentPosition(a),
        s =
          n & Node.DOCUMENT_POSITION_CONTAINED_BY ||
          r & Node.DOCUMENT_POSITION_CONTAINED_BY;
      return (
        (r =
          o &&
          i &&
          n & Node.DOCUMENT_POSITION_FOLLOWING &&
          r & Node.DOCUMENT_POSITION_PRECEDING),
        (e =
          (o && e === a) || (i && A === a) || s || r
            ? Node.DOCUMENT_POSITION_CONTAINED_BY
            : (!o && e === a) || (!i && A === a)
              ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
              : n),
        e & Node.DOCUMENT_POSITION_DISCONNECTED ||
        e & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC ||
        rF(e, this._fragmentFiber, t[0], t[t.length - 1], a)
          ? e
          : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC
      );
    };
    function rF(a, e, t, o, A) {
      var i = wi(A);
      if (a & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if ((t = !!i))
          a: {
            for (; i !== null;) {
              if (i.tag === 7 && (i === e || i.alternate === e)) {
                t = !0;
                break a;
              }
              i = i.return;
            }
            t = !1;
          }
        return t;
      }
      if (a & Node.DOCUMENT_POSITION_CONTAINS) {
        if (i === null)
          return (
            (i = A.ownerDocument),
            A === i || A === i.documentElement || A === i.body
          );
        a: {
          for (i = e, e = zi(e); i !== null;) {
            if (!(
              (i.tag !== 5 && i.tag !== 3 && i.tag !== 27) ||
              (i !== e && i.alternate !== e)
            )) {
              i = !0;
              break a;
            }
            i = i.return;
          }
          i = !1;
        }
        return i;
      }
      return a & Node.DOCUMENT_POSITION_PRECEDING
        ? ((e = !!i) &&
            !(e = i === t) &&
            ((e = Mf(t, i, JV)),
            e === null
              ? (e = !1)
              : (Nt(e, !0, x3, i, t), (i = jn), (jn = null), (e = i !== null))),
          e)
        : a & Node.DOCUMENT_POSITION_FOLLOWING
          ? ((e = !!i) &&
              !(e = i === o) &&
              ((e = Mf(o, i, JV)),
              e === null
                ? (e = !1)
                : (Nt(e, !0, Y3, i, o),
                  (i = jn),
                  (Cf = jn = null),
                  (e = i !== null))),
            e)
          : !1;
    }
    function hS(a, e) {
      var t = a.ownerDocument.createRange();
      (t.selectNodeContents(a),
        (a = t.getBoundingClientRect()),
        window.scrollTo(
          window.scrollX + a.left,
          e
            ? window.scrollY + a.top
            : window.scrollY + a.bottom - window.innerHeight,
        ));
    }
    _t.prototype.scrollIntoView = function (a) {
      if (typeof a == "object") throw Error(U(566));
      var e = [];
      Nt(this._fragmentFiber.child, !1, Qg, e, void 0, void 0);
      var t = a !== !1;
      if (e.length === 0) {
        var o = NS(this._fragmentFiber);
        if (
          ((o = t ? o[1] || o[0] || zi(this._fragmentFiber) : o[0] || o[1]),
          o === null)
        )
          return;
        if (o.tag === 6) {
          ((a = Je(o)), hS(a, t));
          return;
        }
        if (((o = Je(o)), o.nodeType !== 9)) {
          if (o.nodeType === 11) {
            ((t = "host" in o ? o.host : null),
              t !== null && t.scrollIntoView(a));
            return;
          }
          o.scrollIntoView(a);
        }
      }
      for (o = t ? e.length - 1 : 0; o !== (t ? -1 : e.length);) {
        var A = e[o];
        (A.tag === 6 ? ((A = Je(A)), hS(A, t)) : Je(A).scrollIntoView(a),
          (o += t ? -1 : 1));
      }
    };
    function sF(a, e) {
      return ((a = Je(a)), f4(a, e), !1);
    }
    function f4(a, e) {
      (a.reactFragments == null && (a.reactFragments = new Set()),
        a.reactFragments.add(e));
    }
    function h4(a, e) {
      var t = e._eventListeners;
      if (t !== null)
        for (var o = 0; o < t.length; o++) {
          var A = t[o];
          a.addEventListener(
            A.type,
            A.attachedListener,
            dr(A.optionsOrUseCapture),
          );
        }
      a.nodeType !== 3 &&
        ((t = e._observers),
        t !== null &&
          t.forEach(function (i) {
            for (var n = 0, r = 0; r < Mo.length; r++) {
              var s = Mo[r];
              (s.fragmentInstance !== e ||
                s.observer !== i ||
                s.instance !== a) &&
                (Mo[n++] = s);
            }
            ((Mo.length = n), i.observe(a));
          }),
        f4(a, e));
    }
    function lF(a, e) {
      var t = e._eventListeners;
      if (t !== null)
        for (var o = 0; o < t.length; o++) {
          var A = t[o];
          a.removeEventListener(
            A.type,
            A.attachedListener,
            dr(A.optionsOrUseCapture),
          );
        }
      a.nodeType !== 3 &&
        ((t = e._observers),
        t !== null &&
          t.forEach(function (i) {
            typeof i.rootMargin == "string" ? iF(e, i, a) : i.unobserve(a);
          }),
        a.reactFragments != null && a.reactFragments.delete(e));
    }
    function Bh(a) {
      var e = a.firstChild;
      for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
        var t = e;
        switch (((e = e.nextSibling), t.nodeName)) {
          case "HTML":
          case "HEAD":
          case "BODY":
            (Bh(t), z0(t));
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (t.rel.toLowerCase() === "stylesheet") continue;
        }
        a.removeChild(t);
      }
    }
    function cF(a, e, t, o) {
      for (; a.nodeType === 1;) {
        var A = t;
        if (a.nodeName.toLowerCase() !== e.toLowerCase()) {
          if (!o && (a.nodeName !== "INPUT" || a.type !== "hidden")) break;
        } else if (o) {
          if (!a[sl])
            switch (e) {
              case "meta":
                if (!a.hasAttribute("itemprop")) break;
                return a;
              case "link":
                if (
                  ((i = a.getAttribute("rel")),
                  i === "stylesheet" && a.hasAttribute("data-precedence"))
                )
                  break;
                if (
                  i !== A.rel ||
                  a.getAttribute("href") !==
                    (A.href == null || A.href === "" ? null : A.href) ||
                  a.getAttribute("crossorigin") !==
                    (A.crossOrigin == null ? null : A.crossOrigin) ||
                  a.getAttribute("title") !== (A.title == null ? null : A.title)
                )
                  break;
                return a;
              case "style":
                if (a.hasAttribute("data-precedence")) break;
                return a;
              case "script":
                if (
                  ((i = a.getAttribute("src")),
                  (i !== (A.src == null ? null : A.src) ||
                    a.getAttribute("type") !==
                      (A.type == null ? null : A.type) ||
                    a.getAttribute("crossorigin") !==
                      (A.crossOrigin == null ? null : A.crossOrigin)) &&
                    i &&
                    a.hasAttribute("async") &&
                    !a.hasAttribute("itemprop"))
                )
                  break;
                return a;
              default:
                return a;
            }
        } else if (e === "input" && a.type === "hidden") {
          var i = A.name == null ? null : "" + A.name;
          if (A.type === "hidden" && a.getAttribute("name") === i) return a;
        } else return a;
        if (((a = mo(a.nextSibling)), a === null)) break;
      }
      return null;
    }
    function mF(a, e, t) {
      if (e === "") return null;
      for (; a.nodeType !== 3;)
        if (
          ((a.nodeType !== 1 ||
            a.nodeName !== "INPUT" ||
            a.type !== "hidden") &&
            !t) ||
          ((a = mo(a.nextSibling)), a === null)
        )
          return null;
      return a;
    }
    function g4(a, e) {
      for (; a.nodeType !== 8;)
        if (
          ((a.nodeType !== 1 ||
            a.nodeName !== "INPUT" ||
            a.type !== "hidden") &&
            !e) ||
          ((a = mo(a.nextSibling)), a === null)
        )
          return null;
      return a;
    }
    function Th(a) {
      return a.data === "$?" || a.data === "$~";
    }
    function Ug(a) {
      return (
        a.data === "$!" ||
        (a.data === "$?" && a.ownerDocument.readyState !== "loading")
      );
    }
    function uF(a, e) {
      var t = a.ownerDocument;
      if (a.data === "$~") a._reactRetry = e;
      else if (a.data !== "$?" || t.readyState !== "loading") e();
      else {
        var o = function () {
          (e(), t.removeEventListener("DOMContentLoaded", o));
        };
        (t.addEventListener("DOMContentLoaded", o), (a._reactRetry = o));
      }
    }
    function mo(a) {
      for (; a != null; a = a.nextSibling) {
        var e = a.nodeType;
        if (e === 1 || e === 3) break;
        if (e === 8) {
          if (
            ((e = a.data),
            e === "$" ||
              e === "$!" ||
              e === "$?" ||
              e === "$~" ||
              e === "&" ||
              e === "F!" ||
              e === "F")
          )
            break;
          if (e === "/$" || e === "/&") return null;
        }
      }
      return a;
    }
    var Dh = null;
    function gS(a) {
      a = a.nextSibling;
      for (var e = 0; a;) {
        if (a.nodeType === 8) {
          var t = a.data;
          if (t === "/$" || t === "/&") {
            if (e === 0) return mo(a.nextSibling);
            e--;
          } else
            (t !== "$" &&
              t !== "$!" &&
              t !== "$?" &&
              t !== "$~" &&
              t !== "&") ||
              e++;
        }
        a = a.nextSibling;
      }
      return null;
    }
    function IS(a) {
      a = a.previousSibling;
      for (var e = 0; a;) {
        if (a.nodeType === 8) {
          var t = a.data;
          if (
            t === "$" ||
            t === "$!" ||
            t === "$?" ||
            t === "$~" ||
            t === "&"
          ) {
            if (e === 0) return a;
            e--;
          } else (t !== "/$" && t !== "/&") || e++;
        }
        a = a.previousSibling;
      }
      return null;
    }
    function pF(a, e) {
      function t() {
        o = !0;
      }
      if (a.ownerDocument.activeElement === a) return !0;
      var o = !1;
      try {
        (a.ownerDocument.addEventListener("focus", t, !0),
          (a.focus || HTMLElement.prototype.focus).call(a, e));
      } finally {
        a.ownerDocument.removeEventListener("focus", t, !0);
      }
      return o;
    }
    function fF(a) {
      mS(function () {
        mS(function (e) {
          return a(e);
        });
      });
    }
    function I4(a, e, t) {
      switch (((e = $s(t)), a)) {
        case "html":
          if (((a = e.documentElement), !a)) throw Error(U(452));
          return a;
        case "head":
          if (((a = e.head), !a)) throw Error(U(453));
          return a;
        case "body":
          if (((a = e.body), !a)) throw Error(U(454));
          return a;
        default:
          throw Error(U(451));
      }
    }
    function d4(a, e, t) {
      for (var o in t) {
        var A = t[o];
        t.hasOwnProperty(o) && A != null && Va(a, e, o, null, vR, A);
      }
      (t.dangerouslySetInnerHTML != null && (a.textContent = ""),
        a.onclick === Oo && (a.onclick = null),
        z0(a));
    }
    function qf(a) {
      for (var e = a.attributes; e.length;) a.removeAttributeNode(e[0]);
      z0(a);
    }
    var uo = new Map(),
      dS = new Set();
    function al(a) {
      if (typeof a.getRootNode == "function") {
        var e = a.getRootNode();
        if (e.nodeType === 9 || e.nodeType === 11) return e;
      }
      return a.nodeType === 9 ? a : a.ownerDocument;
    }
    var qA = pa.d;
    pa.d = { f: hF, r: gF, D: IF, C: dF, L: VF, m: EF, X: qF, S: SF, M: CF };
    function hF() {
      var a = qA.f(),
        e = lm();
      return a || e;
    }
    function gF(a) {
      var e = Mr(a);
      e !== null && e.tag === 5 && e.type === "form" ? tC(e) : qA.r(a);
    }
    var Br = typeof document > "u" ? null : document;
    function V4(a, e, t) {
      var o = Br;
      if (o && typeof e == "string" && e) {
        var A = so(e);
        ((A = 'link[rel="' + a + '"][href="' + A + '"]'),
          typeof t == "string" && (A += '[crossorigin="' + t + '"]'),
          dS.has(A) ||
            (dS.add(A),
            (a = { rel: a, crossOrigin: t, href: e }),
            o.querySelector(A) === null &&
              ((e = o.createElement("link")),
              st(e, "link", a),
              at(e),
              o.head.appendChild(e))));
      }
    }
    function IF(a) {
      (qA.D(a), V4("dns-prefetch", a, null));
    }
    function dF(a, e) {
      (qA.C(a, e), V4("preconnect", a, e));
    }
    function VF(a, e, t) {
      qA.L(a, e, t);
      var o = Br;
      if (o && a && e) {
        var A = 'link[rel="preload"][as="' + so(e) + '"]';
        e === "image" && t && t.imageSrcSet
          ? ((A += '[imagesrcset="' + so(t.imageSrcSet) + '"]'),
            typeof t.imageSizes == "string" &&
              (A += '[imagesizes="' + so(t.imageSizes) + '"]'))
          : (A += '[href="' + so(a) + '"]');
        var i = A;
        switch (e) {
          case "style":
            i = Vr(a);
            break;
          case "script":
            i = Tr(a);
        }
        if (!(
          uo.has(i) ||
          ((a = Qa(
            {
              rel: "preload",
              href: e === "image" && t && t.imageSrcSet ? void 0 : a,
              as: e,
            },
            t,
          )),
          uo.set(i, a),
          o.querySelector(A) !== null ||
            (e === "style" && o.querySelector(fl(i))) ||
            (e === "script" && o.querySelector(hl(i))))
        )) {
          var n = o.createElement("link");
          (st(n, "link", a),
            e === "style" &&
              ((n[C0] = !0),
              (n.onload = n.onerror =
                function () {
                  JS(n);
                })),
            at(n),
            o.head.appendChild(n));
        }
      }
    }
    function EF(a, e) {
      qA.m(a, e);
      var t = Br;
      if (t && a) {
        var o = e && typeof e.as == "string" ? e.as : "script",
          A =
            'link[rel="modulepreload"][as="' +
            so(o) +
            '"][href="' +
            so(a) +
            '"]',
          i = A;
        switch (o) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            i = Tr(a);
        }
        if (
          !uo.has(i) &&
          ((a = Qa({ rel: "modulepreload", href: a }, e)),
          uo.set(i, a),
          t.querySelector(A) === null)
        ) {
          switch (o) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (t.querySelector(hl(i))) return;
          }
          ((o = t.createElement("link")),
            st(o, "link", a),
            at(o),
            t.head.appendChild(o));
        }
      }
    }
    function SF(a, e, t) {
      qA.S(a, e, t);
      var o = Br;
      if (o && a) {
        var A = ar(o).hoistableStyles,
          i = Vr(a);
        e = e || "default";
        var n = A.get(i);
        if (!n) {
          var r = { loading: 0, preload: null };
          if ((n = o.querySelector(fl(i)))) r.loading = 5;
          else {
            ((a = Qa({ rel: "stylesheet", href: a, "data-precedence": e }, t)),
              (t = uo.get(i)) && Bg(a, t));
            var s = (n = o.createElement("link"));
            (at(s),
              st(s, "link", a),
              (s._p = new Promise(function (l, m) {
                ((s.onload = l), (s.onerror = m));
              })),
              s.addEventListener("load", function () {
                r.loading |= 1;
              }),
              s.addEventListener("error", function () {
                r.loading |= 2;
              }),
              (r.loading |= 4),
              f0(n, e, o));
          }
          ((n = { type: "stylesheet", instance: n, count: 1, state: r }),
            A.set(i, n));
        }
      }
    }
    function qF(a, e) {
      qA.X(a, e);
      var t = Br;
      if (t && a) {
        var o = ar(t).hoistableScripts,
          A = Tr(a),
          i = o.get(A);
        i ||
          ((i = t.querySelector(hl(A))),
          i ||
            ((a = Qa({ src: a, async: !0 }, e)),
            (e = uo.get(A)) && Tg(a, e),
            (i = t.createElement("script")),
            at(i),
            st(i, "link", a),
            t.head.appendChild(i)),
          (i = { type: "script", instance: i, count: 1, state: null }),
          o.set(A, i));
      }
    }
    function CF(a, e) {
      qA.M(a, e);
      var t = Br;
      if (t && a) {
        var o = ar(t).hoistableScripts,
          A = Tr(a),
          i = o.get(A);
        i ||
          ((i = t.querySelector(hl(A))),
          i ||
            ((a = Qa({ src: a, async: !0, type: "module" }, e)),
            (e = uo.get(A)) && Tg(a, e),
            (i = t.createElement("script")),
            at(i),
            st(i, "link", a),
            t.head.appendChild(i)),
          (i = { type: "script", instance: i, count: 1, state: null }),
          o.set(A, i));
      }
    }
    function VS(a, e, t, o) {
      var A = (A = XA.current) ? al(A) : null;
      if (!A) throw Error(U(446));
      switch (a) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof t.precedence == "string" && typeof t.href == "string"
            ? ((t = Vr(t.href)),
              (e = ar(A).hoistableStyles),
              (o = e.get(t)),
              o ||
                ((o = { type: "style", instance: null, count: 0, state: null }),
                e.set(t, o)),
              o)
            : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (
            t.rel === "stylesheet" &&
            typeof t.href == "string" &&
            typeof t.precedence == "string"
          ) {
            a = Vr(t.href);
            var i = ar(A).hoistableStyles,
              n = i.get(a);
            if (
              (n ||
                ((A = A.ownerDocument || A),
                (n = {
                  type: "stylesheet",
                  instance: null,
                  count: 0,
                  state: { loading: 0, preload: null },
                }),
                i.set(a, n),
                (i = A.querySelector(fl(a)))
                  ? i._p || ((n.instance = i), (n.state.loading = 5))
                  : ((i = uo.get(a)),
                    i ||
                      ((i = {
                        rel: "preload",
                        as: "style",
                        href: t.href,
                        crossOrigin: t.crossOrigin,
                        integrity: t.integrity,
                        media: t.media,
                        hrefLang: t.hrefLang,
                        referrerPolicy: t.referrerPolicy,
                      }),
                      uo.set(a, i)),
                    MF(A, a, i, n.state))),
              e && o === null)
            )
              throw Error(U(528, ""));
            return n;
          }
          if (e && o !== null) throw Error(U(529, ""));
          return null;
        case "script":
          return (
            (e = t.async),
            (t = t.src),
            typeof t == "string" &&
            e &&
            typeof e != "function" &&
            typeof e != "symbol"
              ? ((t = Tr(t)),
                (e = ar(A).hoistableScripts),
                (o = e.get(t)),
                o ||
                  ((o = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null,
                  }),
                  e.set(t, o)),
                o)
              : { type: "void", instance: null, count: 0, state: null }
          );
        default:
          throw Error(U(444, a));
      }
    }
    function Vr(a) {
      return 'href="' + so(a) + '"';
    }
    function fl(a) {
      return 'link[rel="stylesheet"][' + a + "]";
    }
    function E4(a) {
      return Qa({}, a, { "data-precedence": a.precedence, precedence: null });
    }
    function MF(a, e, t, o) {
      if ((e = a.querySelector('link[rel="preload"][as="style"][' + e + "]"))) {
        if (e[C0] !== !0) {
          o.loading = 1;
          return;
        }
      } else
        ((e = a.createElement("link")),
          (e[C0] = !0),
          (e.onload = e.onerror = JS.bind(null, e)),
          st(e, "link", t),
          at(e),
          a.head.appendChild(e));
      ((o.preload = e),
        e.addEventListener("load", function () {
          return (o.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (o.loading |= 2);
        }));
    }
    function Tr(a) {
      return '[src="' + so(a) + '"]';
    }
    function hl(a) {
      return "script[async]" + a;
    }
    function ES(a, e, t) {
      if ((e.count++, e.instance === null))
        switch (e.type) {
          case "style":
            var o = a.querySelector('style[data-href~="' + so(t.href) + '"]');
            if (o) return ((e.instance = o), at(o), o);
            var A = Qa({}, t, {
              "data-href": t.href,
              "data-precedence": t.precedence,
              href: null,
              precedence: null,
            });
            return (
              (o = (a.ownerDocument || a).createElement("style")),
              at(o),
              st(o, "style", A),
              f0(o, t.precedence, a),
              (e.instance = o)
            );
          case "stylesheet":
            A = Vr(t.href);
            var i = a.querySelector(fl(A));
            if (i) return ((e.state.loading |= 4), (e.instance = i), at(i), i);
            ((o = E4(t)),
              (A = uo.get(A)) && Bg(o, A),
              (i = (a.ownerDocument || a).createElement("link")),
              at(i));
            var n = i;
            return (
              (n._p = new Promise(function (r, s) {
                ((n.onload = r), (n.onerror = s));
              })),
              st(i, "link", o),
              (e.state.loading |= 4),
              f0(i, t.precedence, a),
              (e.instance = i)
            );
          case "script":
            return (
              (i = Tr(t.src)),
              (A = a.querySelector(hl(i)))
                ? ((e.instance = A), at(A), A)
                : ((o = t),
                  (A = uo.get(i)) && ((o = Qa({}, t)), Tg(o, A)),
                  (a = a.ownerDocument || a),
                  (A = a.createElement("script")),
                  at(A),
                  st(A, "link", o),
                  a.head.appendChild(A),
                  (e.instance = A))
            );
          case "void":
            return null;
          default:
            throw Error(U(443, e.type));
        }
      else
        e.type === "stylesheet" &&
          (e.state.loading & 4) === 0 &&
          ((o = e.instance), (e.state.loading |= 4), f0(o, t.precedence, a));
      return e.instance;
    }
    function f0(a, e, t) {
      for (
        var o = t.querySelectorAll(
            'link[rel="stylesheet"][data-precedence],style[data-precedence]',
          ),
          A = o.length ? o[o.length - 1] : null,
          i = A,
          n = 0;
        n < o.length;
        n++
      ) {
        var r = o[n];
        if (r.dataset.precedence === e) i = r;
        else if (i !== A) break;
      }
      i
        ? i.parentNode.insertBefore(a, i.nextSibling)
        : ((e = t.nodeType === 9 ? t.head : t),
          e.insertBefore(a, e.firstChild));
    }
    function Bg(a, e) {
      (a.crossOrigin == null && (a.crossOrigin = e.crossOrigin),
        a.referrerPolicy == null && (a.referrerPolicy = e.referrerPolicy),
        a.title == null && (a.title = e.title));
    }
    function Tg(a, e) {
      (a.crossOrigin == null && (a.crossOrigin = e.crossOrigin),
        a.referrerPolicy == null && (a.referrerPolicy = e.referrerPolicy),
        a.integrity == null && (a.integrity = e.integrity));
    }
    var h0 = null;
    function SS(a, e, t) {
      if (h0 === null) {
        var o = new Map(),
          A = (h0 = new Map());
        A.set(t, o);
      } else ((A = h0), (o = A.get(t)), o || ((o = new Map()), A.set(t, o)));
      if (o.has(a)) return o;
      for (
        o.set(a, null), t = t.getElementsByTagName(a), A = 0;
        A < t.length;
        A++
      ) {
        var i = t[A];
        if (
          !(
            i[sl] ||
            i[At] ||
            (a === "link" && i.getAttribute("rel") === "stylesheet")
          ) &&
          i.namespaceURI !== "http://www.w3.org/2000/svg"
        ) {
          var n = i.getAttribute(e) || "";
          n = a + n;
          var r = o.get(n);
          r ? r.push(i) : o.set(n, [i]);
        }
      }
      return o;
    }
    function kh(a, e, t) {
      ((a = a.ownerDocument || a),
        a.head.insertBefore(
          t,
          e === "title" ? a.querySelector("head > title") : null,
        ));
    }
    function yF(a, e, t) {
      if (t === 1 || e.itemProp != null) return !1;
      switch (a) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (
            typeof e.precedence != "string" ||
            typeof e.href != "string" ||
            e.href === ""
          )
            break;
          return !0;
        case "link":
          if (
            typeof e.rel != "string" ||
            typeof e.href != "string" ||
            e.href === "" ||
            e.onLoad ||
            e.onError
          )
            break;
          return e.rel === "stylesheet"
            ? ((a = e.disabled), typeof e.precedence == "string" && a == null)
            : !0;
        case "script":
          if (
            e.async &&
            typeof e.async != "function" &&
            typeof e.async != "symbol" &&
            !e.onLoad &&
            !e.onError &&
            e.src &&
            typeof e.src == "string"
          )
            return !0;
      }
      return !1;
    }
    function qS(a, e) {
      return (
        a === "img" &&
        e.src != null &&
        e.src !== "" &&
        e.onLoad == null &&
        e.loading !== "lazy"
      );
    }
    function S4(a) {
      return !(a.type === "stylesheet" && (a.state.loading & 3) === 0);
    }
    function q4(a) {
      return (
        (a.width || 100) *
        (a.height || 100) *
        (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) *
        0.25
      );
    }
    function CS(a, e) {
      typeof e.decode == "function" &&
        (a.imgCount++,
        e.complete || ((a.imgBytes += q4(e)), a.suspenseyImages.push(e)),
        (a = BF.bind(a)),
        e.decode().then(a, a));
    }
    function QF(a, e, t, o) {
      if (
        t.type === "stylesheet" &&
        (typeof o.media != "string" || matchMedia(o.media).matches !== !1) &&
        (t.state.loading & 4) === 0
      ) {
        if (t.instance === null) {
          var A = Vr(o.href),
            i = e.querySelector(fl(A));
          if (i) {
            ((e = i._p),
              e !== null &&
                typeof e == "object" &&
                typeof e.then == "function" &&
                (a.count++, (a = el.bind(a)), e.then(a, a)),
              (t.state.loading |= 4),
              (t.instance = i),
              at(i));
            return;
          }
          ((i = e.ownerDocument || e),
            (o = E4(o)),
            (A = uo.get(A)) && Bg(o, A),
            (i = i.createElement("link")),
            at(i));
          var n = i;
          ((n._p = new Promise(function (r, s) {
            ((n.onload = r), (n.onerror = s));
          })),
            st(i, "link", o),
            (t.instance = i));
        }
        (a.stylesheets === null && (a.stylesheets = new Map()),
          a.stylesheets.set(t, e),
          (e = t.state.preload) &&
            (t.state.loading & 3) === 0 &&
            (a.count++,
            (t = el.bind(a)),
            e.addEventListener("load", t),
            e.addEventListener("error", t)));
      }
    }
    var g0 = 0;
    function UF(a, e) {
      return (
        a.stylesheets && a.count === 0 && I0(a, a.stylesheets),
        0 < a.count || 0 < a.imgCount
          ? function (t) {
              var o = setTimeout(function () {
                if ((a.stylesheets && I0(a, a.stylesheets), a.unsuspend)) {
                  var i = a.unsuspend;
                  ((a.unsuspend = null), i());
                }
              }, 6e4 + e);
              0 < a.imgBytes && g0 === 0 && (g0 = 62500 * LR());
              var A = setTimeout(
                function () {
                  if (
                    ((a.waitingForImages = !1),
                    a.count === 0 &&
                      (a.stylesheets && I0(a, a.stylesheets), a.unsuspend))
                  ) {
                    var i = a.unsuspend;
                    ((a.unsuspend = null), i());
                  }
                },
                (a.imgBytes > g0 ? 50 : 800) + e,
              );
              return (
                (a.unsuspend = t),
                function () {
                  ((a.unsuspend = null), clearTimeout(o), clearTimeout(A));
                }
              );
            }
          : null
      );
    }
    function C4(a) {
      if (a.count === 0 && (a.imgCount === 0 || !a.waitingForImages)) {
        if (a.stylesheets) I0(a, a.stylesheets);
        else if (a.unsuspend) {
          var e = a.unsuspend;
          ((a.unsuspend = null), e());
        }
      }
    }
    function el() {
      (this.count--, C4(this));
    }
    function BF() {
      (this.imgCount--, C4(this));
    }
    var H0 = null;
    function I0(a, e) {
      ((a.stylesheets = null),
        a.unsuspend !== null &&
          (a.count++,
          (H0 = new Map()),
          e.forEach(TF, a),
          (H0 = null),
          el.call(a)));
    }
    function TF(a, e) {
      if (!(e.state.loading & 4)) {
        var t = H0.get(a);
        if (t) var o = t.get(null);
        else {
          ((t = new Map()), H0.set(a, t));
          for (
            var A = a.querySelectorAll(
                "link[data-precedence],style[data-precedence]",
              ),
              i = 0;
            i < A.length;
            i++
          ) {
            var n = A[i];
            (n.nodeName === "LINK" || n.getAttribute("media") !== "not all") &&
              (t.set(n.dataset.precedence, n), (o = n));
          }
          o && t.set(null, o);
        }
        ((A = e.instance),
          (n = A.getAttribute("data-precedence")),
          (i = t.get(n) || o),
          i === o && t.set(null, A),
          t.set(n, A),
          this.count++,
          (o = el.bind(this)),
          A.addEventListener("load", o),
          A.addEventListener("error", o),
          i
            ? i.parentNode.insertBefore(A, i.nextSibling)
            : ((a = a.nodeType === 9 ? a.head : a),
              a.insertBefore(A, a.firstChild)),
          (e.state.loading |= 4));
      }
    }
    var Er = {
      $$typeof: bo,
      Provider: null,
      Consumer: null,
      _currentValue: Ki,
      _currentValue2: Ki,
      _threadCount: 0,
    };
    function DF(a, e, t, o, A, i, n, r, s) {
      ((this.tag = 1),
        (this.containerInfo = a),
        (this.pingCache = this.current = this.pendingChildren = null),
        (this.timeoutHandle = -1),
        (this.callbackNode =
          this.next =
          this.pendingContext =
          this.context =
          this.cancelPendingCommit =
            null),
        (this.callbackPriority = 0),
        (this.expirationTimes = zp(-1)),
        (this.entangledLanes =
          this.shellSuspendCounter =
          this.errorRecoveryDisabledLanes =
          this.expiredLanes =
          this.warmLanes =
          this.pingedLanes =
          this.suspendedLanes =
          this.pendingLanes =
            0),
        (this.entanglements = zp(0)),
        (this.hiddenUpdates = zp(null)),
        (this.identifierPrefix = o),
        (this.onUncaughtError = A),
        (this.onCaughtError = i),
        (this.onRecoverableError = n),
        (this.pooledCache = null),
        (this.pooledCacheLanes = 0),
        (this.formState = s),
        (this.transitionTypes = null),
        (this.incompleteTransitions = new Map()));
    }
    function M4(a, e, t, o, A, i, n, r, s, l, m, f) {
      return (
        (a = new DF(a, e, t, n, s, l, m, f, r)),
        (e = 1),
        i === !0 && (e |= 24),
        (i = Ft(3, null, null, e)),
        (a.current = i),
        (i.stateNode = a),
        (e = zh()),
        e.refCount++,
        (a.pooledCache = e),
        e.refCount++,
        (i.memoizedState = { element: o, isDehydrated: t, cache: e }),
        _h(i),
        a
      );
    }
    function y4(a) {
      return a ? ((a = Pn), a) : Pn;
    }
    function Q4(a, e, t, o, A, i) {
      ((A = y4(A)),
        o.context === null ? (o.context = A) : (o.pendingContext = A),
        (o = $A(e)),
        (o.payload = { element: t }),
        (i = i === void 0 ? null : i),
        i !== null && (o.callback = i),
        (t = ai(a, o, e)),
        t !== null && (wt(t, a, e), Fs(t, a, e)));
    }
    function MS(a, e) {
      if (((a = a.memoizedState), a !== null && a.dehydrated !== null)) {
        var t = a.retryLane;
        a.retryLane = t !== 0 && t < e ? t : e;
      }
    }
    function Dg(a, e) {
      (MS(a, e), (a = a.alternate) && MS(a, e));
    }
    function U4(a) {
      if (a.tag === 13 || a.tag === 31) {
        var e = _i(a, 67108864);
        (e !== null && wt(e, a, 67108864), Dg(a, 67108864));
      }
    }
    function yS(a) {
      if (a.tag === 13 || a.tag === 31) {
        var e = Pt();
        e = xh(e);
        var t = _i(a, e);
        (t !== null && wt(t, a, e), Dg(a, e));
      }
    }
    var Sr = !0;
    function kF(a, e, t, o) {
      var A = v.T;
      v.T = null;
      var i = pa.p;
      try {
        ((pa.p = 2), kg(a, e, t, o));
      } finally {
        ((pa.p = i), (v.T = A));
      }
    }
    function RF(a, e, t, o) {
      var A = v.T;
      v.T = null;
      var i = pa.p;
      try {
        ((pa.p = 8), kg(a, e, t, o));
      } finally {
        ((pa.p = i), (v.T = A));
      }
    }
    function kg(a, e, t, o) {
      if (Sr) {
        var A = Rh(o);
        if (A === null) (Vf(a, e, o, W0, t), QS(a, o));
        else if (wF(A, a, e, t, o)) o.stopPropagation();
        else if ((QS(a, o), e & 4 && -1 < FF.indexOf(a))) {
          for (; A !== null;) {
            var i = Mr(A);
            if (i !== null)
              switch (i.tag) {
                case 3:
                  if (
                    ((i = i.stateNode), i.current.memoizedState.isDehydrated)
                  ) {
                    var n = ki(i.pendingLanes);
                    if (n !== 0) {
                      var r = i;
                      for (r.pendingLanes |= 2, r.entangledLanes |= 2; n;) {
                        var s = 1 << (31 - zt(n));
                        ((r.entanglements[1] |= s), (n &= ~s));
                      }
                      (Jo(i), (ua & 6) === 0 && ((O0 = Wt() + 500), pl(0, !1)));
                    }
                  }
                  break;
                case 31:
                case 13:
                  ((r = _i(i, 2)), r !== null && wt(r, i, 2), lm(), Dg(i, 2));
              }
            if (((i = Rh(o)), i === null && Vf(a, e, o, W0, t), i === A)) break;
            A = i;
          }
          A !== null && o.stopPropagation();
        } else Vf(a, e, o, null, t);
      }
    }
    function Rh(a) {
      return ((a = bh(a)), Rg(a));
    }
    var W0 = null;
    function Rg(a) {
      if (((W0 = null), (a = wi(a)), a !== null)) {
        var e = Al(a);
        if (e === null) a = null;
        else {
          var t = e.tag;
          if (t === 13) {
            if (((a = RS(e)), a !== null)) return a;
            a = null;
          } else if (t === 31) {
            if (((a = FS(e)), a !== null)) return a;
            a = null;
          } else if (t === 3) {
            if (e.stateNode.current.memoizedState.isDehydrated)
              return e.tag === 3 ? e.stateNode.containerInfo : null;
            a = null;
          } else e !== a && (a = null);
        }
      }
      return ((W0 = a), null);
    }
    function B4(a) {
      switch (a) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "fullscreenerror":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "resize":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (W3()) {
            case GS:
              return 2;
            case bS:
              return 8;
            case q0:
            case J3:
              return 32;
            case OS:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var Fh = !1,
      Ai = null,
      ii = null,
      ni = null,
      tl = new Map(),
      ol = new Map(),
      ZA = [],
      FF =
        "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
          " ",
        );
    function QS(a, e) {
      switch (a) {
        case "focusin":
        case "focusout":
          Ai = null;
          break;
        case "dragenter":
        case "dragleave":
          ii = null;
          break;
        case "mouseover":
        case "mouseout":
          ni = null;
          break;
        case "pointerover":
        case "pointerout":
          tl.delete(e.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          ol.delete(e.pointerId);
      }
    }
    function qs(a, e, t, o, A, i) {
      return a === null || a.nativeEvent !== i
        ? ((a = {
            blockedOn: e,
            domEventName: t,
            eventSystemFlags: o,
            nativeEvent: i,
            targetContainers: [A],
          }),
          e !== null && ((e = Mr(e)), e !== null && U4(e)),
          a)
        : ((a.eventSystemFlags |= o),
          (e = a.targetContainers),
          A !== null && e.indexOf(A) === -1 && e.push(A),
          a);
    }
    function wF(a, e, t, o, A) {
      switch (e) {
        case "focusin":
          return ((Ai = qs(Ai, a, e, t, o, A)), !0);
        case "dragenter":
          return ((ii = qs(ii, a, e, t, o, A)), !0);
        case "mouseover":
          return ((ni = qs(ni, a, e, t, o, A)), !0);
        case "pointerover":
          var i = A.pointerId;
          return (tl.set(i, qs(tl.get(i) || null, a, e, t, o, A)), !0);
        case "gotpointercapture":
          return (
            (i = A.pointerId),
            ol.set(i, qs(ol.get(i) || null, a, e, t, o, A)),
            !0
          );
      }
      return !1;
    }
    function T4(a) {
      var e = wi(a.target);
      if (e !== null) {
        var t = Al(e);
        if (t !== null) {
          if (((e = t.tag), e === 13)) {
            if (((e = RS(t)), e !== null)) {
              ((a.blockedOn = e),
                _V(a.priority, function () {
                  yS(t);
                }));
              return;
            }
          } else if (e === 31) {
            if (((e = FS(t)), e !== null)) {
              ((a.blockedOn = e),
                _V(a.priority, function () {
                  yS(t);
                }));
              return;
            }
          } else if (
            e === 3 &&
            t.stateNode.current.memoizedState.isDehydrated
          ) {
            a.blockedOn = t.tag === 3 ? t.stateNode.containerInfo : null;
            return;
          }
        }
      }
      a.blockedOn = null;
    }
    function d0(a) {
      if (a.blockedOn !== null) return !1;
      for (var e = a.targetContainers; 0 < e.length;) {
        var t = Rh(a.nativeEvent);
        if (t === null) {
          t = a.nativeEvent;
          var o = new t.constructor(t.type, t);
          ((Kf = o), t.target.dispatchEvent(o), (Kf = null));
        } else return ((e = Mr(t)), e !== null && U4(e), (a.blockedOn = t), !1);
        e.shift();
      }
      return !0;
    }
    function US(a, e, t) {
      d0(a) && t.delete(e);
    }
    function NF() {
      ((Fh = !1),
        Ai !== null && d0(Ai) && (Ai = null),
        ii !== null && d0(ii) && (ii = null),
        ni !== null && d0(ni) && (ni = null),
        tl.forEach(US),
        ol.forEach(US));
    }
    function _c(a, e) {
      a.blockedOn === e &&
        ((a.blockedOn = null),
        Fh ||
          ((Fh = !0),
          ze.unstable_scheduleCallback(ze.unstable_NormalPriority, NF)));
    }
    var $c = null;
    function BS(a) {
      $c !== a &&
        (($c = a),
        ze.unstable_scheduleCallback(ze.unstable_NormalPriority, function () {
          $c === a && ($c = null);
          for (var e = 0; e < a.length; e += 3) {
            var t = a[e],
              o = a[e + 1],
              A = a[e + 2];
            if (typeof o != "function") {
              if (Rg(o || t) === null) continue;
              break;
            }
            var i = Mr(t);
            i !== null &&
              (a.splice(e, 3),
              (e -= 3),
              _f(
                i,
                { pending: !0, data: A, method: t.method, action: o },
                o,
                A,
              ));
          }
        }));
    }
    function qr(a) {
      function e(s) {
        return _c(s, a);
      }
      (Ai !== null && _c(Ai, a),
        ii !== null && _c(ii, a),
        ni !== null && _c(ni, a),
        tl.forEach(e),
        ol.forEach(e));
      for (var t = 0; t < ZA.length; t++) {
        var o = ZA[t];
        o.blockedOn === a && (o.blockedOn = null);
      }
      for (; 0 < ZA.length && ((t = ZA[0]), t.blockedOn === null);)
        (T4(t), t.blockedOn === null && ZA.shift());
      if (((t = (a.ownerDocument || a).$$reactFormReplay), t != null))
        for (o = 0; o < t.length; o += 3) {
          var A = t[o],
            i = t[o + 1],
            n = A[Kt] || null;
          if (typeof i == "function") n || BS(t);
          else if (n) {
            var r = null;
            if (i && i.hasAttribute("formAction")) {
              if (((A = i), (n = i[Kt] || null))) r = n.formAction;
              else if (Rg(A) !== null) continue;
            } else r = n.action;
            (typeof r == "function"
              ? (t[o + 1] = r)
              : (t.splice(o, 3), (o -= 3)),
              BS(t));
          }
        }
    }
    function D4() {
      function a(i) {
        i.canIntercept &&
          i.info === "react-transition" &&
          i.intercept({
            handler: function () {
              return new Promise(function (n) {
                return (A = n);
              });
            },
            focusReset: "manual",
            scroll: "manual",
          });
      }
      function e() {
        (A !== null && (A(), (A = null)), o || setTimeout(t, 20));
      }
      function t() {
        if (!o && !navigation.transition) {
          var i = navigation.currentEntry;
          i &&
            i.url != null &&
            navigation.navigate(i.url, {
              state: i.getState(),
              info: "react-transition",
              history: "replace",
            });
        }
      }
      if (typeof navigation == "object") {
        var o = !1,
          A = null;
        return (
          navigation.addEventListener("navigate", a),
          navigation.addEventListener("navigatesuccess", e),
          navigation.addEventListener("navigateerror", e),
          setTimeout(t, 100),
          function () {
            ((o = !0),
              navigation.removeEventListener("navigate", a),
              navigation.removeEventListener("navigatesuccess", e),
              navigation.removeEventListener("navigateerror", e),
              A !== null && (A(), (A = null)));
          }
        );
      }
    }
    function Fg(a) {
      this._internalRoot = a;
    }
    um.prototype.render = Fg.prototype.render = function (a) {
      var e = this._internalRoot;
      if (e === null) throw Error(U(409));
      var t = e.current,
        o = Pt();
      Q4(t, o, a, e, null, null);
    };
    um.prototype.unmount = Fg.prototype.unmount = function () {
      var a = this._internalRoot;
      if (a !== null) {
        this._internalRoot = null;
        var e = a.containerInfo;
        (Q4(a.current, 2, null, a, null, null), lm(), (e[Cr] = null));
      }
    };
    function um(a) {
      this._internalRoot = a;
    }
    um.prototype.unstable_scheduleHydration = function (a) {
      if (a) {
        var e = WS();
        a = { blockedOn: null, target: a, priority: e };
        for (var t = 0; t < ZA.length && e !== 0 && e < ZA[t].priority; t++);
        (ZA.splice(t, 0, a), t === 0 && T4(a));
      }
    };
    var TS = DS.version;
    if (TS !== "19.3.1") throw Error(U(527, TS, "19.3.1"));
    pa.findDOMNode = function (a) {
      var e = a._reactInternals;
      if (e === void 0)
        throw typeof a.render == "function"
          ? Error(U(188))
          : ((a = Object.keys(a).join(",")), Error(U(268, a)));
      return (
        (a = K3(e)),
        (a = a !== null ? wS(a) : null),
        (a = a === null ? null : a.stateNode),
        a
      );
    };
    var KF = {
      bundleType: 0,
      version: "19.3.1",
      rendererPackageName: "react-dom",
      currentDispatcherRef: v,
      reconcilerVersion: "19.3.1",
    };
    if (
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" &&
      ((Cs = __REACT_DEVTOOLS_GLOBAL_HOOK__),
      !Cs.isDisabled && Cs.supportsFiber)
    )
      try {
        ((il = Cs.inject(KF)), (Jt = Cs));
      } catch {}
    var Cs;
    pm.createRoot = function (a, e) {
      if (!kS(a)) throw Error(U(299));
      var t = !1,
        o = "",
        A = cC,
        i = mC,
        n = uC;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (t = !0),
          e.identifierPrefix !== void 0 && (o = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (A = e.onUncaughtError),
          e.onCaughtError !== void 0 && (i = e.onCaughtError),
          e.onRecoverableError !== void 0 && (n = e.onRecoverableError)),
        (e = M4(a, 1, !1, null, null, t, o, null, A, i, n, D4)),
        (a[Cr] = e.current),
        Mg(a),
        new Fg(e)
      );
    };
    pm.hydrateRoot = function (a, e, t) {
      if (!kS(a)) throw Error(U(299));
      var o = !1,
        A = "",
        i = cC,
        n = mC,
        r = uC,
        s = null;
      return (
        t != null &&
          (t.unstable_strictMode === !0 && (o = !0),
          t.identifierPrefix !== void 0 && (A = t.identifierPrefix),
          t.onUncaughtError !== void 0 && (i = t.onUncaughtError),
          t.onCaughtError !== void 0 && (n = t.onCaughtError),
          t.onRecoverableError !== void 0 && (r = t.onRecoverableError),
          t.formState !== void 0 && (s = t.formState)),
        (e = M4(a, 1, !0, e, t ?? null, o, A, s, i, n, r, D4)),
        (e.context = y4(null)),
        (t = e.current),
        (o = Pt()),
        (o = xh(o)),
        (A = $A(o)),
        (A.callback = null),
        ai(t, A, o),
        (t = o),
        (e.current.lanes = t),
        rl(e, t),
        Jo(e),
        (a[Cr] = e.current),
        Mg(a),
        new um(e)
      );
    };
    pm.version = "19.3.1";
  });
  var w4 = Eo((j7, F4) => {
    "use strict";
    function R4() {
      if (!(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      ))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(R4);
        } catch (a) {
          console.error(a);
        }
    }
    (R4(), (F4.exports = k4()));
  });
  var $a,
    FT,
    wT = p(() => {
      (($a = B(T(), 1)),
        (FT = new Map([
          [
            "bold",
            $a.createElement(
              $a.Fragment,
              null,
              $a.createElement("path", {
                d: "M228,128a12,12,0,0,1-12,12H69l51.52,51.51a12,12,0,0,1-17,17l-72-72a12,12,0,0,1,0-17l72-72a12,12,0,0,1,17,17L69,116H216A12,12,0,0,1,228,128Z",
              }),
            ),
          ],
          [
            "duotone",
            $a.createElement(
              $a.Fragment,
              null,
              $a.createElement("path", {
                d: "M112,56V200L40,128Z",
                opacity: "0.2",
              }),
              $a.createElement("path", {
                d: "M216,120H120V56a8,8,0,0,0-13.66-5.66l-72,72a8,8,0,0,0,0,11.32l72,72A8,8,0,0,0,120,200V136h96a8,8,0,0,0,0-16ZM104,180.69,51.31,128,104,75.31Z",
              }),
            ),
          ],
          [
            "fill",
            $a.createElement(
              $a.Fragment,
              null,
              $a.createElement("path", {
                d: "M224,128a8,8,0,0,1-8,8H120v64a8,8,0,0,1-13.66,5.66l-72-72a8,8,0,0,1,0-11.32l72-72A8,8,0,0,1,120,56v64h96A8,8,0,0,1,224,128Z",
              }),
            ),
          ],
          [
            "light",
            $a.createElement(
              $a.Fragment,
              null,
              $a.createElement("path", {
                d: "M222,128a6,6,0,0,1-6,6H54.49l61.75,61.76a6,6,0,1,1-8.48,8.48l-72-72a6,6,0,0,1,0-8.48l72-72a6,6,0,0,1,8.48,8.48L54.49,122H216A6,6,0,0,1,222,128Z",
              }),
            ),
          ],
          [
            "regular",
            $a.createElement(
              $a.Fragment,
              null,
              $a.createElement("path", {
                d: "M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z",
              }),
            ),
          ],
          [
            "thin",
            $a.createElement(
              $a.Fragment,
              null,
              $a.createElement("path", {
                d: "M220,128a4,4,0,0,1-4,4H49.66l65.17,65.17a4,4,0,0,1-5.66,5.66l-72-72a4,4,0,0,1,0-5.66l72-72a4,4,0,0,1,5.66,5.66L49.66,124H216A4,4,0,0,1,220,128Z",
              }),
            ),
          ],
        ])));
    });
  var ae,
    NT,
    KT = p(() => {
      ((ae = B(T(), 1)),
        (NT = new Map([
          [
            "bold",
            ae.createElement(
              ae.Fragment,
              null,
              ae.createElement("path", {
                d: "M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z",
              }),
            ),
          ],
          [
            "duotone",
            ae.createElement(
              ae.Fragment,
              null,
              ae.createElement("path", {
                d: "M216,128l-72,72V56Z",
                opacity: "0.2",
              }),
              ae.createElement("path", {
                d: "M221.66,122.34l-72-72A8,8,0,0,0,136,56v64H40a8,8,0,0,0,0,16h96v64a8,8,0,0,0,13.66,5.66l72-72A8,8,0,0,0,221.66,122.34ZM152,180.69V75.31L204.69,128Z",
              }),
            ),
          ],
          [
            "fill",
            ae.createElement(
              ae.Fragment,
              null,
              ae.createElement("path", {
                d: "M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z",
              }),
            ),
          ],
          [
            "light",
            ae.createElement(
              ae.Fragment,
              null,
              ae.createElement("path", {
                d: "M220.24,132.24l-72,72a6,6,0,0,1-8.48-8.48L201.51,134H40a6,6,0,0,1,0-12H201.51L139.76,60.24a6,6,0,0,1,8.48-8.48l72,72A6,6,0,0,1,220.24,132.24Z",
              }),
            ),
          ],
          [
            "regular",
            ae.createElement(
              ae.Fragment,
              null,
              ae.createElement("path", {
                d: "M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z",
              }),
            ),
          ],
          [
            "thin",
            ae.createElement(
              ae.Fragment,
              null,
              ae.createElement("path", {
                d: "M218.83,130.83l-72,72a4,4,0,0,1-5.66-5.66L206.34,132H40a4,4,0,0,1,0-8H206.34L141.17,58.83a4,4,0,0,1,5.66-5.66l72,72A4,4,0,0,1,218.83,130.83Z",
              }),
            ),
          ],
        ])));
    });
  var ee,
    xT,
    YT = p(() => {
      ((ee = B(T(), 1)),
        (xT = new Map([
          [
            "bold",
            ee.createElement(
              ee.Fragment,
              null,
              ee.createElement("path", {
                d: "M204,64V168a12,12,0,0,1-24,0V93L72.49,200.49a12,12,0,0,1-17-17L163,76H88a12,12,0,0,1,0-24H192A12,12,0,0,1,204,64Z",
              }),
            ),
          ],
          [
            "duotone",
            ee.createElement(
              ee.Fragment,
              null,
              ee.createElement("path", {
                d: "M192,64V168L88,64Z",
                opacity: "0.2",
              }),
              ee.createElement("path", {
                d: "M192,56H88a8,8,0,0,0-5.66,13.66L128.69,116,58.34,186.34a8,8,0,0,0,11.32,11.32L140,127.31l46.34,46.35A8,8,0,0,0,200,168V64A8,8,0,0,0,192,56Zm-8,92.69-38.34-38.34h0L107.31,72H184Z",
              }),
            ),
          ],
          [
            "fill",
            ee.createElement(
              ee.Fragment,
              null,
              ee.createElement("path", {
                d: "M200,64V168a8,8,0,0,1-13.66,5.66L140,127.31,69.66,197.66a8,8,0,0,1-11.32-11.32L128.69,116,82.34,69.66A8,8,0,0,1,88,56H192A8,8,0,0,1,200,64Z",
              }),
            ),
          ],
          [
            "light",
            ee.createElement(
              ee.Fragment,
              null,
              ee.createElement("path", {
                d: "M198,64V168a6,6,0,0,1-12,0V78.48L68.24,196.24a6,6,0,0,1-8.48-8.48L177.52,70H88a6,6,0,0,1,0-12H192A6,6,0,0,1,198,64Z",
              }),
            ),
          ],
          [
            "regular",
            ee.createElement(
              ee.Fragment,
              null,
              ee.createElement("path", {
                d: "M200,64V168a8,8,0,0,1-16,0V83.31L69.66,197.66a8,8,0,0,1-11.32-11.32L172.69,72H88a8,8,0,0,1,0-16H192A8,8,0,0,1,200,64Z",
              }),
            ),
          ],
          [
            "thin",
            ee.createElement(
              ee.Fragment,
              null,
              ee.createElement("path", {
                d: "M196,64V168a4,4,0,0,1-8,0V73.66L66.83,194.83a4,4,0,0,1-5.66-5.66L182.34,68H88a4,4,0,0,1,0-8H192A4,4,0,0,1,196,64Z",
              }),
            ),
          ],
        ])));
    });
  var te,
    GT,
    bT = p(() => {
      ((te = B(T(), 1)),
        (GT = new Map([
          [
            "bold",
            te.createElement(
              te.Fragment,
              null,
              te.createElement("path", {
                d: "M225.29,165.93C216.61,151,212,129.57,212,104a84,84,0,0,0-168,0c0,25.58-4.59,47-13.27,61.93A20.08,20.08,0,0,0,30.66,186,19.77,19.77,0,0,0,48,196H84.18a44,44,0,0,0,87.64,0H208a19.77,19.77,0,0,0,17.31-10A20.08,20.08,0,0,0,225.29,165.93ZM128,212a20,20,0,0,1-19.6-16h39.2A20,20,0,0,1,128,212ZM54.66,172C63.51,154,68,131.14,68,104a60,60,0,0,1,120,0c0,27.13,4.48,50,13.33,68Z",
              }),
            ),
          ],
          [
            "duotone",
            te.createElement(
              te.Fragment,
              null,
              te.createElement("path", {
                d: "M208,192H48a8,8,0,0,1-6.88-12C47.71,168.6,56,139.81,56,104a72,72,0,0,1,144,0c0,35.82,8.3,64.6,14.9,76A8,8,0,0,1,208,192Z",
                opacity: "0.2",
              }),
              te.createElement("path", {
                d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z",
              }),
            ),
          ],
          [
            "fill",
            te.createElement(
              te.Fragment,
              null,
              te.createElement("path", {
                d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216Z",
              }),
            ),
          ],
          [
            "light",
            te.createElement(
              te.Fragment,
              null,
              te.createElement("path", {
                d: "M220.07,176.94C214.41,167.2,206,139.73,206,104a78,78,0,1,0-156,0c0,35.74-8.42,63.2-14.08,72.94A14,14,0,0,0,48,198H90.48a38,38,0,0,0,75,0H208a14,14,0,0,0,12.06-21.06ZM128,218a26,26,0,0,1-25.29-20h50.58A26,26,0,0,1,128,218Zm81.71-33a1.9,1.9,0,0,1-1.7,1H48a1.9,1.9,0,0,1-1.7-1,2,2,0,0,1,0-2C53.87,170,62,139.69,62,104a66,66,0,1,1,132,0c0,35.68,8.14,65.95,15.71,79A2,2,0,0,1,209.71,185Z",
              }),
            ),
          ],
          [
            "regular",
            te.createElement(
              te.Fragment,
              null,
              te.createElement("path", {
                d: "M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z",
              }),
            ),
          ],
          [
            "thin",
            te.createElement(
              te.Fragment,
              null,
              te.createElement("path", {
                d: "M218.35,178C212.58,168,204,140.13,204,104a76,76,0,1,0-152,0c0,36.13-8.59,64-14.36,73.95A12,12,0,0,0,48,196H92.23a36,36,0,0,0,71.54,0H208A12,12,0,0,0,218.35,178ZM128,220a28,28,0,0,1-27.71-24h55.42A28,28,0,0,1,128,220Zm83.45-34a3.91,3.91,0,0,1-3.44,2H48a3.91,3.91,0,0,1-3.44-2,4,4,0,0,1,0-4C52,169.17,60,139.32,60,104a68,68,0,1,1,136,0c0,35.31,8,65.17,15.44,78A4,4,0,0,1,211.45,186Z",
              }),
            ),
          ],
        ])));
    });
  var oe,
    OT,
    jT = p(() => {
      ((oe = B(T(), 1)),
        (OT = new Map([
          [
            "bold",
            oe.createElement(
              oe.Fragment,
              null,
              oe.createElement("path", {
                d: "M208,20H72A36,36,0,0,0,36,56V224a12,12,0,0,0,12,12H192a12,12,0,0,0,0-24H60v-4a12,12,0,0,1,12-12H208a12,12,0,0,0,12-12V32A12,12,0,0,0,208,20ZM120,44h36v59l-10.51-8.41a12,12,0,0,0-15,0L120,103Zm76,128H72a35.59,35.59,0,0,0-12,2.06V56A12,12,0,0,1,72,44H96v84a12,12,0,0,0,19.5,9.37l22.49-18,22.51,18A12,12,0,0,0,180,128V44h16Z",
              }),
            ),
          ],
          [
            "duotone",
            oe.createElement(
              oe.Fragment,
              null,
              oe.createElement("path", {
                d: "M208,32V192H72a24,24,0,0,0-24,24V56A24,24,0,0,1,72,32h40v96l32-24,32,24V32Z",
                opacity: "0.2",
              }),
              oe.createElement("path", {
                d: "M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24ZM120,40h48v72L148.79,97.6a8,8,0,0,0-9.6,0L120,112Zm80,144H72a31.82,31.82,0,0,0-16,4.29V56A16,16,0,0,1,72,40h32v88a8,8,0,0,0,12.8,6.4L144,114l27.21,20.4A8,8,0,0,0,176,136a8.1,8.1,0,0,0,3.58-.84A8,8,0,0,0,184,128V40h16Z",
              }),
            ),
          ],
          [
            "fill",
            oe.createElement(
              oe.Fragment,
              null,
              oe.createElement("path", {
                d: "M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24Zm-24,96-25.61-19.2a4,4,0,0,0-4.8,0L128,120V40h56Z",
              }),
            ),
          ],
          [
            "light",
            oe.createElement(
              oe.Fragment,
              null,
              oe.createElement("path", {
                d: "M208,26H72A30,30,0,0,0,42,56V224a6,6,0,0,0,6,6H192a6,6,0,0,0,0-12H54v-2a18,18,0,0,1,18-18H208a6,6,0,0,0,6-6V32A6,6,0,0,0,208,26ZM118,38h52v78L147.59,99.2a6,6,0,0,0-7.2,0L118,116Zm84,148H72a29.87,29.87,0,0,0-18,6V56A18,18,0,0,1,72,38h34v90a6,6,0,0,0,9.6,4.8L144,111.5l28.41,21.3A6,6,0,0,0,182,128V38h20Z",
              }),
            ),
          ],
          [
            "regular",
            oe.createElement(
              oe.Fragment,
              null,
              oe.createElement("path", {
                d: "M208,24H72A32,32,0,0,0,40,56V224a8,8,0,0,0,8,8H192a8,8,0,0,0,0-16H56a16,16,0,0,1,16-16H208a8,8,0,0,0,8-8V32A8,8,0,0,0,208,24ZM120,40h48v72L148.79,97.6a8,8,0,0,0-9.6,0L120,112Zm80,144H72a31.82,31.82,0,0,0-16,4.29V56A16,16,0,0,1,72,40h32v88a8,8,0,0,0,12.8,6.4L144,114l27.21,20.4A8,8,0,0,0,176,136a8,8,0,0,0,8-8V40h16Z",
              }),
            ),
          ],
          [
            "thin",
            oe.createElement(
              oe.Fragment,
              null,
              oe.createElement("path", {
                d: "M208,28H72A28,28,0,0,0,44,56V224a4,4,0,0,0,4,4H192a4,4,0,0,0,0-8H52v-4a20,20,0,0,1,20-20H208a4,4,0,0,0,4-4V32A4,4,0,0,0,208,28Zm-92,8h56v84l-25.61-19.2a4,4,0,0,0-4.8,0L116,120Zm88,152H72a27.94,27.94,0,0,0-20,8.42V56A20,20,0,0,1,72,36h36v92a4,4,0,0,0,6.4,3.2L144,109l29.61,22.2a4,4,0,0,0,2.4.8,4,4,0,0,0,4-4V36h24Z",
              }),
            ),
          ],
        ])));
    });
  var Ae,
    vT,
    ZT = p(() => {
      ((Ae = B(T(), 1)),
        (vT = new Map([
          [
            "bold",
            Ae.createElement(
              Ae.Fragment,
              null,
              Ae.createElement("path", {
                d: "M184,28H72A20,20,0,0,0,52,48V224a12,12,0,0,0,18.36,10.18l57.63-36,57.65,36A12,12,0,0,0,204,224V48A20,20,0,0,0,184,28Zm-4,174.35-45.65-28.53a12,12,0,0,0-12.72,0L76,202.35V52H180Z",
              }),
            ),
          ],
          [
            "duotone",
            Ae.createElement(
              Ae.Fragment,
              null,
              Ae.createElement("path", {
                d: "M192,48V224l-64-40L64,224V48a8,8,0,0,1,8-8H184A8,8,0,0,1,192,48Z",
                opacity: "0.2",
              }),
              Ae.createElement("path", {
                d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z",
              }),
            ),
          ],
          [
            "fill",
            Ae.createElement(
              Ae.Fragment,
              null,
              Ae.createElement("path", {
                d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Z",
              }),
            ),
          ],
          [
            "light",
            Ae.createElement(
              Ae.Fragment,
              null,
              Ae.createElement("path", {
                d: "M184,34H72A14,14,0,0,0,58,48V224a6,6,0,0,0,9.18,5.09l60.81-38,60.83,38A6,6,0,0,0,198,224V48A14,14,0,0,0,184,34Zm2,179.17-54.83-34.26a6,6,0,0,0-6.36,0L70,213.17V48a2,2,0,0,1,2-2H184a2,2,0,0,1,2,2Z",
              }),
            ),
          ],
          [
            "regular",
            Ae.createElement(
              Ae.Fragment,
              null,
              Ae.createElement("path", {
                d: "M184,32H72A16,16,0,0,0,56,48V224a8,8,0,0,0,12.24,6.78L128,193.43l59.77,37.35A8,8,0,0,0,200,224V48A16,16,0,0,0,184,32Zm0,177.57-51.77-32.35a8,8,0,0,0-8.48,0L72,209.57V48H184Z",
              }),
            ),
          ],
          [
            "thin",
            Ae.createElement(
              Ae.Fragment,
              null,
              Ae.createElement("path", {
                d: "M184,36H72A12,12,0,0,0,60,48V224a4,4,0,0,0,6.12,3.39L128,188.72l61.89,38.67A4,4,0,0,0,192,228a4.06,4.06,0,0,0,1.94-.5A4,4,0,0,0,196,224V48A12,12,0,0,0,184,36Zm4,180.78-57.89-36.17a4,4,0,0,0-4.24,0L68,216.78V48a4,4,0,0,1,4-4H184a4,4,0,0,1,4,4Z",
              }),
            ),
          ],
        ])));
    });
  var ie,
    LT,
    HT = p(() => {
      ((ie = B(T(), 1)),
        (LT = new Map([
          [
            "bold",
            ie.createElement(
              ie.Fragment,
              null,
              ie.createElement("path", {
                d: "M200,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V40A20,20,0,0,0,200,20Zm-4,192H60V44H196ZM80,76A12,12,0,0,1,92,64h72a12,12,0,0,1,0,24H92A12,12,0,0,1,80,76Zm40,52a16,16,0,1,1-16-16A16,16,0,0,1,120,128Zm48,0a16,16,0,1,1-16-16A16,16,0,0,1,168,128Zm-48,48a16,16,0,1,1-16-16A16,16,0,0,1,120,176Zm48,0a16,16,0,1,1-16-16A16,16,0,0,1,168,176Z",
              }),
            ),
          ],
          [
            "duotone",
            ie.createElement(
              ie.Fragment,
              null,
              ie.createElement("path", {
                d: "M176,64v48H80V64Z",
                opacity: "0.2",
              }),
              ie.createElement("path", {
                d: "M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z",
              }),
            ),
          ],
          [
            "fill",
            ie.createElement(
              ie.Fragment,
              null,
              ie.createElement("path", {
                d: "M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM88,200a12,12,0,1,1,12-12A12,12,0,0,1,88,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,88,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,128,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,128,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,168,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,168,160Zm16-56a8,8,0,0,1-8,8H80a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8h96a8,8,0,0,1,8,8Z",
              }),
            ),
          ],
          [
            "light",
            ie.createElement(
              ie.Fragment,
              null,
              ie.createElement("path", {
                d: "M176,58H80a6,6,0,0,0-6,6v48a6,6,0,0,0,6,6h96a6,6,0,0,0,6-6V64A6,6,0,0,0,176,58Zm-6,48H86V70h84Zm30-80H56A14,14,0,0,0,42,40V216a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V40A14,14,0,0,0,200,26Zm2,190a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V40a2,2,0,0,1,2-2H200a2,2,0,0,1,2,2ZM98,148a10,10,0,1,1-10-10A10,10,0,0,1,98,148Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,138,148Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,178,148ZM98,188a10,10,0,1,1-10-10A10,10,0,0,1,98,188Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,138,188Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,178,188Z",
              }),
            ),
          ],
          [
            "regular",
            ie.createElement(
              ie.Fragment,
              null,
              ie.createElement("path", {
                d: "M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z",
              }),
            ),
          ],
          [
            "thin",
            ie.createElement(
              ie.Fragment,
              null,
              ie.createElement("path", {
                d: "M176,60H80a4,4,0,0,0-4,4v48a4,4,0,0,0,4,4h96a4,4,0,0,0,4-4V64A4,4,0,0,0,176,60Zm-4,48H84V68h88Zm28-80H56A12,12,0,0,0,44,40V216a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12V40A12,12,0,0,0,200,28Zm4,188a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V40a4,4,0,0,1,4-4H200a4,4,0,0,1,4,4ZM96,148a8,8,0,1,1-8-8A8,8,0,0,1,96,148Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,136,148Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,176,148ZM96,188a8,8,0,1,1-8-8A8,8,0,0,1,96,188Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,136,188Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,176,188Z",
              }),
            ),
          ],
        ])));
    });
  var ne,
    WT,
    JT = p(() => {
      ((ne = B(T(), 1)),
        (WT = new Map([
          [
            "bold",
            ne.createElement(
              ne.Fragment,
              null,
              ne.createElement("path", {
                d: "M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z",
              }),
            ),
          ],
          [
            "duotone",
            ne.createElement(
              ne.Fragment,
              null,
              ne.createElement("path", {
                d: "M216,48V88H40V48a8,8,0,0,1,8-8H208A8,8,0,0,1,216,48Z",
                opacity: "0.2",
              }),
              ne.createElement("path", {
                d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z",
              }),
            ),
          ],
          [
            "fill",
            ne.createElement(
              ne.Fragment,
              null,
              ne.createElement("path", {
                d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,48H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z",
              }),
            ),
          ],
          [
            "light",
            ne.createElement(
              ne.Fragment,
              null,
              ne.createElement("path", {
                d: "M208,34H182V24a6,6,0,0,0-12,0V34H86V24a6,6,0,0,0-12,0V34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM48,46H74V56a6,6,0,0,0,12,0V46h84V56a6,6,0,0,0,12,0V46h26a2,2,0,0,1,2,2V82H46V48A2,2,0,0,1,48,46ZM208,210H48a2,2,0,0,1-2-2V94H210V208A2,2,0,0,1,208,210Z",
              }),
            ),
          ],
          [
            "regular",
            ne.createElement(
              ne.Fragment,
              null,
              ne.createElement("path", {
                d: "M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z",
              }),
            ),
          ],
          [
            "thin",
            ne.createElement(
              ne.Fragment,
              null,
              ne.createElement("path", {
                d: "M208,36H180V24a4,4,0,0,0-8,0V36H84V24a4,4,0,0,0-8,0V36H48A12,12,0,0,0,36,48V208a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V48A12,12,0,0,0,208,36ZM48,44H76V56a4,4,0,0,0,8,0V44h88V56a4,4,0,0,0,8,0V44h28a4,4,0,0,1,4,4V84H44V48A4,4,0,0,1,48,44ZM208,212H48a4,4,0,0,1-4-4V92H212V208A4,4,0,0,1,208,212Z",
              }),
            ),
          ],
        ])));
    });
  var re,
    zT,
    PT = p(() => {
      ((re = B(T(), 1)),
        (zT = new Map([
          [
            "bold",
            re.createElement(
              re.Fragment,
              null,
              re.createElement("path", {
                d: "M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z",
              }),
            ),
          ],
          [
            "duotone",
            re.createElement(
              re.Fragment,
              null,
              re.createElement("path", {
                d: "M208,96l-80,80L48,96Z",
                opacity: "0.2",
              }),
              re.createElement("path", {
                d: "M215.39,92.94A8,8,0,0,0,208,88H48a8,8,0,0,0-5.66,13.66l80,80a8,8,0,0,0,11.32,0l80-80A8,8,0,0,0,215.39,92.94ZM128,164.69,67.31,104H188.69Z",
              }),
            ),
          ],
          [
            "fill",
            re.createElement(
              re.Fragment,
              null,
              re.createElement("path", {
                d: "M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z",
              }),
            ),
          ],
          [
            "light",
            re.createElement(
              re.Fragment,
              null,
              re.createElement("path", {
                d: "M212.24,100.24l-80,80a6,6,0,0,1-8.48,0l-80-80a6,6,0,0,1,8.48-8.48L128,167.51l75.76-75.75a6,6,0,0,1,8.48,8.48Z",
              }),
            ),
          ],
          [
            "regular",
            re.createElement(
              re.Fragment,
              null,
              re.createElement("path", {
                d: "M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z",
              }),
            ),
          ],
          [
            "thin",
            re.createElement(
              re.Fragment,
              null,
              re.createElement("path", {
                d: "M210.83,98.83l-80,80a4,4,0,0,1-5.66,0l-80-80a4,4,0,0,1,5.66-5.66L128,170.34l77.17-77.17a4,4,0,1,1,5.66,5.66Z",
              }),
            ),
          ],
        ])));
    });
  var se,
    XT,
    _T = p(() => {
      ((se = B(T(), 1)),
        (XT = new Map([
          [
            "bold",
            se.createElement(
              se.Fragment,
              null,
              se.createElement("path", {
                d: "M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z",
              }),
            ),
          ],
          [
            "duotone",
            se.createElement(
              se.Fragment,
              null,
              se.createElement("path", {
                d: "M160,48V208L80,128Z",
                opacity: "0.2",
              }),
              se.createElement("path", {
                d: "M163.06,40.61a8,8,0,0,0-8.72,1.73l-80,80a8,8,0,0,0,0,11.32l80,80A8,8,0,0,0,168,208V48A8,8,0,0,0,163.06,40.61ZM152,188.69,91.31,128,152,67.31Z",
              }),
            ),
          ],
          [
            "fill",
            se.createElement(
              se.Fragment,
              null,
              se.createElement("path", {
                d: "M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z",
              }),
            ),
          ],
          [
            "light",
            se.createElement(
              se.Fragment,
              null,
              se.createElement("path", {
                d: "M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z",
              }),
            ),
          ],
          [
            "regular",
            se.createElement(
              se.Fragment,
              null,
              se.createElement("path", {
                d: "M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z",
              }),
            ),
          ],
          [
            "thin",
            se.createElement(
              se.Fragment,
              null,
              se.createElement("path", {
                d: "M162.83,205.17a4,4,0,0,1-5.66,5.66l-80-80a4,4,0,0,1,0-5.66l80-80a4,4,0,1,1,5.66,5.66L85.66,128Z",
              }),
            ),
          ],
        ])));
    });
  var le,
    $T,
    aD = p(() => {
      ((le = B(T(), 1)),
        ($T = new Map([
          [
            "bold",
            le.createElement(
              le.Fragment,
              null,
              le.createElement("path", {
                d: "M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z",
              }),
            ),
          ],
          [
            "duotone",
            le.createElement(
              le.Fragment,
              null,
              le.createElement("path", {
                d: "M176,128,96,208V48Z",
                opacity: "0.2",
              }),
              le.createElement("path", {
                d: "M181.66,122.34l-80-80A8,8,0,0,0,88,48V208a8,8,0,0,0,13.66,5.66l80-80A8,8,0,0,0,181.66,122.34ZM104,188.69V67.31L164.69,128Z",
              }),
            ),
          ],
          [
            "fill",
            le.createElement(
              le.Fragment,
              null,
              le.createElement("path", {
                d: "M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z",
              }),
            ),
          ],
          [
            "light",
            le.createElement(
              le.Fragment,
              null,
              le.createElement("path", {
                d: "M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z",
              }),
            ),
          ],
          [
            "regular",
            le.createElement(
              le.Fragment,
              null,
              le.createElement("path", {
                d: "M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z",
              }),
            ),
          ],
          [
            "thin",
            le.createElement(
              le.Fragment,
              null,
              le.createElement("path", {
                d: "M178.83,130.83l-80,80a4,4,0,0,1-5.66-5.66L170.34,128,93.17,50.83a4,4,0,0,1,5.66-5.66l80,80A4,4,0,0,1,178.83,130.83Z",
              }),
            ),
          ],
        ])));
    });
  var ce,
    eD,
    tD = p(() => {
      ((ce = B(T(), 1)),
        (eD = new Map([
          [
            "bold",
            ce.createElement(
              ce.Fragment,
              null,
              ce.createElement("path", {
                d: "M224,196h-4V40a12,12,0,0,0-12-12H152a12,12,0,0,0-12,12V76H96A12,12,0,0,0,84,88v36H48a12,12,0,0,0-12,12v60H32a12,12,0,0,0,0,24H224a12,12,0,0,0,0-24ZM164,52h32V196H164Zm-56,48h32v96H108ZM60,148H84v48H60Z",
              }),
            ),
          ],
          [
            "duotone",
            ce.createElement(
              ce.Fragment,
              null,
              ce.createElement("path", {
                d: "M208,40V208H152V40Z",
                opacity: "0.2",
              }),
              ce.createElement("path", {
                d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z",
              }),
            ),
          ],
          [
            "fill",
            ce.createElement(
              ce.Fragment,
              null,
              ce.createElement("path", {
                d: "M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z",
              }),
            ),
          ],
          [
            "light",
            ce.createElement(
              ce.Fragment,
              null,
              ce.createElement("path", {
                d: "M224,202H214V40a6,6,0,0,0-6-6H152a6,6,0,0,0-6,6V82H96a6,6,0,0,0-6,6v42H48a6,6,0,0,0-6,6v66H32a6,6,0,0,0,0,12H224a6,6,0,0,0,0-12ZM158,46h44V202H158ZM102,94h44V202H102ZM54,142H90v60H54Z",
              }),
            ),
          ],
          [
            "regular",
            ce.createElement(
              ce.Fragment,
              null,
              ce.createElement("path", {
                d: "M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z",
              }),
            ),
          ],
          [
            "thin",
            ce.createElement(
              ce.Fragment,
              null,
              ce.createElement("path", {
                d: "M224,204H212V40a4,4,0,0,0-4-4H152a4,4,0,0,0-4,4V84H96a4,4,0,0,0-4,4v44H48a4,4,0,0,0-4,4v68H32a4,4,0,0,0,0,8H224a4,4,0,0,0,0-8ZM156,44h48V204H156ZM100,92h48V204H100ZM52,140H92v64H52Z",
              }),
            ),
          ],
        ])));
    });
  var me,
    oD,
    AD = p(() => {
      ((me = B(T(), 1)),
        (oD = new Map([
          [
            "bold",
            me.createElement(
              me.Fragment,
              null,
              me.createElement("path", {
                d: "M172,108a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,108Zm-12,28H96a12,12,0,0,0,0,24h64a12,12,0,0,0,0-24Zm76-8A108,108,0,0,1,78.77,224.15L46.34,235A20,20,0,0,1,21,209.66l10.81-32.43A108,108,0,1,1,236,128Zm-24,0A84,84,0,1,0,55.27,170.06a12,12,0,0,1,1,9.81l-9.93,29.79,29.79-9.93a12.1,12.1,0,0,1,3.8-.62,12,12,0,0,1,6,1.62A84,84,0,0,0,212,128Z",
              }),
            ),
          ],
          [
            "duotone",
            me.createElement(
              me.Fragment,
              null,
              me.createElement("path", {
                d: "M224,128A96,96,0,0,1,79.93,211.11h0L42.54,223.58a8,8,0,0,1-10.12-10.12l12.47-37.39h0A96,96,0,1,1,224,128Z",
                opacity: "0.2",
              }),
              me.createElement("path", {
                d: "M128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-4-1.08,7.85,7.85,0,0,0-2.53.42L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Zm40-104a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,112Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,144Z",
              }),
            ),
          ],
          [
            "fill",
            me.createElement(
              me.Fragment,
              null,
              me.createElement("path", {
                d: "M128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm32,128H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z",
              }),
            ),
          ],
          [
            "light",
            me.createElement(
              me.Fragment,
              null,
              me.createElement("path", {
                d: "M166,112a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,112Zm-6,26H96a6,6,0,0,0,0,12h64a6,6,0,0,0,0-12Zm70-10A102,102,0,0,1,79.31,217.65L44.44,229.27a14,14,0,0,1-17.71-17.71l11.62-34.87A102,102,0,1,1,230,128Zm-12,0A90,90,0,1,0,50.08,173.06a6,6,0,0,1,.5,4.91L38.12,215.35a2,2,0,0,0,2.53,2.53L78,205.42a6.2,6.2,0,0,1,1.9-.31,6.09,6.09,0,0,1,3,.81A90,90,0,0,0,218,128Z",
              }),
            ),
          ],
          [
            "regular",
            me.createElement(
              me.Fragment,
              null,
              me.createElement("path", {
                d: "M168,112a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,112Zm-8,24H96a8,8,0,0,0,0,16h64a8,8,0,0,0,0-16Zm72-8A104,104,0,0,1,79.12,219.82L45.07,231.17a16,16,0,0,1-20.24-20.24l11.35-34.05A104,104,0,1,1,232,128Zm-16,0A88,88,0,1,0,51.81,172.06a8,8,0,0,1,.66,6.54L40,216,77.4,203.53a7.85,7.85,0,0,1,2.53-.42,8,8,0,0,1,4,1.08A88,88,0,0,0,216,128Z",
              }),
            ),
          ],
          [
            "thin",
            me.createElement(
              me.Fragment,
              null,
              me.createElement("path", {
                d: "M164,112a4,4,0,0,1-4,4H96a4,4,0,0,1,0-8h64A4,4,0,0,1,164,112Zm-4,28H96a4,4,0,0,0,0,8h64a4,4,0,0,0,0-8Zm68-12A100,100,0,0,1,79.5,215.47l-35.69,11.9a12,12,0,0,1-15.18-15.18l11.9-35.69A100,100,0,1,1,228,128Zm-8,0A92,92,0,1,0,48.35,174.07a4,4,0,0,1,.33,3.27L36.22,214.72a4,4,0,0,0,5.06,5.06l37.38-12.46a3.93,3.93,0,0,1,1.27-.21,4.05,4.05,0,0,1,2,.54A92,92,0,0,0,220,128Z",
              }),
            ),
          ],
        ])));
    });
  var ue,
    iD,
    nD = p(() => {
      ((ue = B(T(), 1)),
        (iD = new Map([
          [
            "bold",
            ue.createElement(
              ue.Fragment,
              null,
              ue.createElement("path", {
                d: "M236.34,187.09A84,84,0,0,0,172.29,68.9,84,84,0,0,0,19.66,139.09l-6.84,23.26a20,20,0,0,0,24.83,24.83l23.26-6.84a83.94,83.94,0,0,0,22.76,6.74,84.06,84.06,0,0,0,111.42,41.26l23.26,6.84a20,20,0,0,0,24.83-24.83ZM62,155.5a11.88,11.88,0,0,0-3.39.49l-20.72,6.09L44,141.35a12,12,0,0,0-.93-9A60,60,0,1,1,67.7,156.92,12,12,0,0,0,62,155.5Zm150.89,24.8a12,12,0,0,0-.93,9l6.09,20.73L197.36,204a12,12,0,0,0-9.06.93A60,60,0,0,1,111,186.63a83.93,83.93,0,0,0,68.55-91.37,60,60,0,0,1,33.38,85Z",
              }),
            ),
          ],
          [
            "duotone",
            ue.createElement(
              ue.Fragment,
              null,
              ue.createElement("path", {
                d: "M231.66,213.73a8,8,0,0,1-9.93,9.93L194,215.5A72.05,72.05,0,0,1,92.06,175.89h0c1.31.07,2.62.11,3.94.11a72,72,0,0,0,67.93-95.88h0A72,72,0,0,1,223.5,186Z",
                opacity: "0.2",
              }),
              ue.createElement("path", {
                d: "M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z",
              }),
            ),
          ],
          [
            "fill",
            ue.createElement(
              ue.Fragment,
              null,
              ue.createElement("path", {
                d: "M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86Zm-16.25,1.47L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z",
              }),
            ),
          ],
          [
            "light",
            ue.createElement(
              ue.Fragment,
              null,
              ue.createElement("path", {
                d: "M229.93,186.58A78,78,0,0,0,168.16,74.42,78,78,0,1,0,26.07,138.58L18.58,164A14,14,0,0,0,36,181.42l25.46-7.49a78,78,0,0,0,26.39,7.63,78,78,0,0,0,106.77,40.37L220,229.42A14,14,0,0,0,237.42,212ZM62,161.5a6.05,6.05,0,0,0-1.69.24l-27.77,8.17a2,2,0,0,1-2.48-2.48l8.17-27.77a6.05,6.05,0,0,0-.47-4.53,66,66,0,1,1,27.08,27.08A6,6,0,0,0,62,161.5Zm155.71,26.16,8.17,27.77a2,2,0,0,1-2.48,2.48l-27.77-8.17a6.06,6.06,0,0,0-4.53.47,66,66,0,0,1-90-28.4,77.92,77.92,0,0,0,71-94.68,66,66,0,0,1,46.07,96A6.05,6.05,0,0,0,217.74,187.66Z",
              }),
            ),
          ],
          [
            "regular",
            ue.createElement(
              ue.Fragment,
              null,
              ue.createElement("path", {
                d: "M232.07,186.76a80,80,0,0,0-62.5-114.17A80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a80.39,80.39,0,0,0,25.18,7.35,80,80,0,0,0,108.34,40.65l24.71,7.27a16,16,0,0,0,19.87-19.86ZM62,159.5a8.28,8.28,0,0,0-2.26.32L32,168l8.17-27.76a8,8,0,0,0-.63-6,64,64,0,1,1,26.26,26.26A8,8,0,0,0,62,159.5Zm153.79,28.73L224,216l-27.76-8.17a8,8,0,0,0-6,.63,64.05,64.05,0,0,1-85.87-24.88A79.93,79.93,0,0,0,174.7,89.71a64,64,0,0,1,41.75,92.48A8,8,0,0,0,215.82,188.23Z",
              }),
            ),
          ],
          [
            "thin",
            ue.createElement(
              ue.Fragment,
              null,
              ue.createElement("path", {
                d: "M227.79,186.39a76,76,0,0,0-61-110.07A76,76,0,1,0,28.21,138.39L20.5,164.6a12,12,0,0,0,14.9,14.9l26.21-7.71a75.93,75.93,0,0,0,27.6,7.9,76,76,0,0,0,105.18,40.1l26.21,7.71a12,12,0,0,0,14.9-14.9ZM60.9,163.66l-27.76,8.17a4,4,0,0,1-5-5l8.17-27.76a4.07,4.07,0,0,0-.31-3A68,68,0,1,1,63.92,164,4.06,4.06,0,0,0,60.9,163.66Zm165.92,55.16a4,4,0,0,1-4,1l-27.76-8.17a4.07,4.07,0,0,0-3,.31A68,68,0,0,1,98,180a76,76,0,0,0,71.5-95.28A68,68,0,0,1,220,184.08a4.07,4.07,0,0,0-.31,3l8.17,27.76A4,4,0,0,1,226.82,218.82Z",
              }),
            ),
          ],
        ])));
    });
  var pe,
    rD,
    sD = p(() => {
      ((pe = B(T(), 1)),
        (rD = new Map([
          [
            "bold",
            pe.createElement(
              pe.Fragment,
              null,
              pe.createElement("path", {
                d: "M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z",
              }),
            ),
          ],
          [
            "duotone",
            pe.createElement(
              pe.Fragment,
              null,
              pe.createElement("path", {
                d: "M232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Z",
                opacity: "0.2",
              }),
              pe.createElement("path", {
                d: "M205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z",
              }),
            ),
          ],
          [
            "fill",
            pe.createElement(
              pe.Fragment,
              null,
              pe.createElement("path", {
                d: "M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z",
              }),
            ),
          ],
          [
            "light",
            pe.createElement(
              pe.Fragment,
              null,
              pe.createElement("path", {
                d: "M228.24,76.24l-128,128a6,6,0,0,1-8.48,0l-56-56a6,6,0,0,1,8.48-8.48L96,191.51,219.76,67.76a6,6,0,0,1,8.48,8.48Z",
              }),
            ),
          ],
          [
            "regular",
            pe.createElement(
              pe.Fragment,
              null,
              pe.createElement("path", {
                d: "M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z",
              }),
            ),
          ],
          [
            "thin",
            pe.createElement(
              pe.Fragment,
              null,
              pe.createElement("path", {
                d: "M226.83,74.83l-128,128a4,4,0,0,1-5.66,0l-56-56a4,4,0,0,1,5.66-5.66L96,194.34,221.17,69.17a4,4,0,1,1,5.66,5.66Z",
              }),
            ),
          ],
        ])));
    });
  var fe,
    lD,
    cD = p(() => {
      ((fe = B(T(), 1)),
        (lD = new Map([
          [
            "bold",
            fe.createElement(
              fe.Fragment,
              null,
              fe.createElement("path", {
                d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z",
              }),
            ),
          ],
          [
            "duotone",
            fe.createElement(
              fe.Fragment,
              null,
              fe.createElement("path", {
                d: "M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z",
                opacity: "0.2",
              }),
              fe.createElement("path", {
                d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z",
              }),
            ),
          ],
          [
            "fill",
            fe.createElement(
              fe.Fragment,
              null,
              fe.createElement("path", {
                d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z",
              }),
            ),
          ],
          [
            "light",
            fe.createElement(
              fe.Fragment,
              null,
              fe.createElement("path", {
                d: "M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218Zm62-90a6,6,0,0,1-6,6H128a6,6,0,0,1-6-6V72a6,6,0,0,1,12,0v50h50A6,6,0,0,1,190,128Z",
              }),
            ),
          ],
          [
            "regular",
            fe.createElement(
              fe.Fragment,
              null,
              fe.createElement("path", {
                d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z",
              }),
            ),
          ],
          [
            "thin",
            fe.createElement(
              fe.Fragment,
              null,
              fe.createElement("path", {
                d: "M128,28A100,100,0,1,0,228,128,100.11,100.11,0,0,0,128,28Zm0,192a92,92,0,1,1,92-92A92.1,92.1,0,0,1,128,220Zm60-92a4,4,0,0,1-4,4H128a4,4,0,0,1-4-4V72a4,4,0,0,1,8,0v52h52A4,4,0,0,1,188,128Z",
              }),
            ),
          ],
        ])));
    });
  var he,
    mD,
    uD = p(() => {
      ((he = B(T(), 1)),
        (mD = new Map([
          [
            "bold",
            he.createElement(
              he.Fragment,
              null,
              he.createElement("path", {
                d: "M144,128a16,16,0,1,1-16-16A16,16,0,0,1,144,128ZM60,112a16,16,0,1,0,16,16A16,16,0,0,0,60,112Zm136,0a16,16,0,1,0,16,16A16,16,0,0,0,196,112Z",
              }),
            ),
          ],
          [
            "duotone",
            he.createElement(
              he.Fragment,
              null,
              he.createElement("path", {
                d: "M240,96v64a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V96A16,16,0,0,1,32,80H224A16,16,0,0,1,240,96Z",
                opacity: "0.2",
              }),
              he.createElement("path", {
                d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z",
              }),
            ),
          ],
          [
            "fill",
            he.createElement(
              he.Fragment,
              null,
              he.createElement("path", {
                d: "M224,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V96A16,16,0,0,0,224,80ZM60,140a12,12,0,1,1,12-12A12,12,0,0,1,60,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,128,140Zm68,0a12,12,0,1,1,12-12A12,12,0,0,1,196,140Z",
              }),
            ),
          ],
          [
            "light",
            he.createElement(
              he.Fragment,
              null,
              he.createElement("path", {
                d: "M138,128a10,10,0,1,1-10-10A10,10,0,0,1,138,128ZM60,118a10,10,0,1,0,10,10A10,10,0,0,0,60,118Zm136,0a10,10,0,1,0,10,10A10,10,0,0,0,196,118Z",
              }),
            ),
          ],
          [
            "regular",
            he.createElement(
              he.Fragment,
              null,
              he.createElement("path", {
                d: "M140,128a12,12,0,1,1-12-12A12,12,0,0,1,140,128Zm56-12a12,12,0,1,0,12,12A12,12,0,0,0,196,116ZM60,116a12,12,0,1,0,12,12A12,12,0,0,0,60,116Z",
              }),
            ),
          ],
          [
            "thin",
            he.createElement(
              he.Fragment,
              null,
              he.createElement("path", {
                d: "M136,128a8,8,0,1,1-8-8A8,8,0,0,1,136,128Zm-76-8a8,8,0,1,0,8,8A8,8,0,0,0,60,120Zm136,0a8,8,0,1,0,8,8A8,8,0,0,0,196,120Z",
              }),
            ),
          ],
        ])));
    });
  var ge,
    pD,
    fD = p(() => {
      ((ge = B(T(), 1)),
        (pD = new Map([
          [
            "bold",
            ge.createElement(
              ge.Fragment,
              null,
              ge.createElement("path", {
                d: "M224,44H32A12,12,0,0,0,20,56V192a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A12,12,0,0,0,224,44ZM193.15,68,128,127.72,62.85,68ZM44,188V83.28l75.89,69.57a12,12,0,0,0,16.22,0L212,83.28V188Z",
              }),
            ),
          ],
          [
            "duotone",
            ge.createElement(
              ge.Fragment,
              null,
              ge.createElement("path", {
                d: "M224,56l-96,88L32,56Z",
                opacity: "0.2",
              }),
              ge.createElement("path", {
                d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z",
              }),
            ),
          ],
          [
            "fill",
            ge.createElement(
              ge.Fragment,
              null,
              ge.createElement("path", {
                d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-8,144H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z",
              }),
            ),
          ],
          [
            "light",
            ge.createElement(
              ge.Fragment,
              null,
              ge.createElement("path", {
                d: "M224,50H32a6,6,0,0,0-6,6V192a14,14,0,0,0,14,14H216a14,14,0,0,0,14-14V56A6,6,0,0,0,224,50ZM208.58,62,128,135.86,47.42,62ZM216,194H40a2,2,0,0,1-2-2V69.64l86,78.78a6,6,0,0,0,8.1,0L218,69.64V192A2,2,0,0,1,216,194Z",
              }),
            ),
          ],
          [
            "regular",
            ge.createElement(
              ge.Fragment,
              null,
              ge.createElement("path", {
                d: "M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z",
              }),
            ),
          ],
          [
            "thin",
            ge.createElement(
              ge.Fragment,
              null,
              ge.createElement("path", {
                d: "M224,52H32a4,4,0,0,0-4,4V192a12,12,0,0,0,12,12H216a12,12,0,0,0,12-12V56A4,4,0,0,0,224,52Zm-10.28,8L128,138.57,42.28,60ZM216,196H40a4,4,0,0,1-4-4V65.09L125.3,147a4,4,0,0,0,5.4,0L220,65.09V192A4,4,0,0,1,216,196Z",
              }),
            ),
          ],
        ])));
    });
  var Ie,
    hD,
    gD = p(() => {
      ((Ie = B(T(), 1)),
        (hD = new Map([
          [
            "bold",
            Ie.createElement(
              Ie.Fragment,
              null,
              Ie.createElement("path", {
                d: "M249.3,119.63a19.51,19.51,0,0,0-12-9.2A76,76,0,0,0,218.92,108a92.19,92.19,0,0,0-3-42,20.15,20.15,0,0,0-23.44-13.57A88.39,88.39,0,0,0,166.3,62.8,98,98,0,0,0,140,32,20.07,20.07,0,0,0,116,32,98,98,0,0,0,89.7,62.8,88.39,88.39,0,0,0,63.55,52.42,20.15,20.15,0,0,0,40.11,66a92.19,92.19,0,0,0-3,42,76,76,0,0,0-18.41,2.43,19.51,19.51,0,0,0-12,9.2,20,20,0,0,0-2,15.31c3.55,13.16,14.4,38.16,47.14,57.72C84.16,212,112.76,212,128.08,212s43.76,0,76.07-19.34c32.74-19.56,43.59-44.56,47.14-57.72A20,20,0,0,0,249.3,119.63ZM64.16,172.05c-22.29-13.32-31.35-29.13-35-39.35a57.54,57.54,0,0,1,14.54-.46,134,134,0,0,0,8.55,17.69,142.54,142.54,0,0,0,19.59,26.32C69.3,175,66.74,173.6,64.16,172.05ZM79,147.27c-2.1-3-4.12-6-6-9.29C57.37,110.7,58.84,88.94,62,76.76A69,69,0,0,1,80.5,85.33,124.18,124.18,0,0,0,76,119.17,127.59,127.59,0,0,0,79,147.27Zm49,38c-9.72-8.07-28-28.28-28-66.13,0-37.42,18-57.7,28-66.08,10,8.38,28,28.66,28,66.08C156,157,137.72,177.23,128,185.3Zm49-38a127.59,127.59,0,0,0,3-28.1,124.18,124.18,0,0,0-4.5-33.84A69.08,69.08,0,0,1,194,76.75c3.13,12.19,4.6,34-11.06,61.23C181.1,141.23,179.08,144.32,177,147.27Zm14.86,24.78c-2.56,1.53-5.09,2.91-7.58,4.16a142.54,142.54,0,0,0,19.51-26.28,134,134,0,0,0,8.55-17.69,57.54,57.54,0,0,1,14.54.46C223.19,142.92,214.13,158.73,191.84,172.05Z",
              }),
            ),
          ],
          [
            "duotone",
            Ie.createElement(
              Ie.Fragment,
              null,
              Ie.createElement("path", {
                d: "M128,200c-15.37,0-40.77-.18-70-17.64S19.31,143,16.28,131.82A7.94,7.94,0,0,1,21.74,122a69.59,69.59,0,0,1,30.82-.64h0c-7.63-23.88-4-42.44-1-51.71A8.2,8.2,0,0,1,61,64.18C68.56,65.79,81.28,70,94.6,80.8v0A108.49,108.49,0,0,0,88,119.18C88,178,128,200,128,200Zm106.26-78a69.59,69.59,0,0,0-30.82-.64h0c7.63-23.88,4-42.44,1-51.71A8.2,8.2,0,0,0,195,64.18c-7.52,1.61-20.24,5.8-33.56,16.62v0A108.49,108.49,0,0,1,168,119.18C168,178,128,200,128,200c15.37,0,40.77-.18,70-17.64s38.69-39.34,41.72-50.54A7.94,7.94,0,0,0,234.26,122Z",
                opacity: "0.2",
              }),
              Ie.createElement("path", {
                d: "M245.83,121.63a15.53,15.53,0,0,0-9.52-7.33,73.51,73.51,0,0,0-22.17-2.22c4-19.85,1-35.55-2.06-44.86a16.15,16.15,0,0,0-18.79-10.88,85.53,85.53,0,0,0-28.55,12.12,94.58,94.58,0,0,0-27.11-33.25,16.05,16.05,0,0,0-19.26,0A94.48,94.48,0,0,0,91.26,68.46,85.53,85.53,0,0,0,62.71,56.34,16.15,16.15,0,0,0,43.92,67.22c-3,9.31-6,25-2.06,44.86a73.51,73.51,0,0,0-22.17,2.22,15.53,15.53,0,0,0-9.52,7.33,16,16,0,0,0-1.6,12.27c3.39,12.57,13.8,36.48,45.33,55.32S113.13,208,128.05,208s42.67,0,74-18.78c31.53-18.84,41.94-42.75,45.33-55.32A16,16,0,0,0,245.83,121.63ZM59.14,72.14a.2.2,0,0,1,.23-.15A70.43,70.43,0,0,1,85.18,83.66,118.65,118.65,0,0,0,80,119.17c0,18.74,3.77,34,9.11,46.28A123.59,123.59,0,0,1,69.57,140C51.55,108.62,55.3,84,59.14,72.14Zm3,103.35C35.47,159.57,26.82,140.05,24,129.7a59.82,59.82,0,0,1,22.5-1.17,129.08,129.08,0,0,0,9.15,19.41,142.28,142.28,0,0,0,34,39.56A114.92,114.92,0,0,1,62.1,175.49ZM128,190.4c-9.33-6.94-32-28.23-32-71.23C96,76.7,118.38,55.24,128,48c9.62,7.26,32,28.72,32,71.19C160,162.17,137.33,183.46,128,190.4ZM170.82,83.66A70.43,70.43,0,0,1,196.63,72a.2.2,0,0,1,.23.15C200.7,84,204.45,108.62,186.43,140a123.32,123.32,0,0,1-19.54,25.48c5.34-12.26,9.11-27.54,9.11-46.28A118.65,118.65,0,0,0,170.82,83.66ZM232,129.72c-2.77,10.25-11.4,29.81-38.09,45.77a114.92,114.92,0,0,1-27.55,12,142.28,142.28,0,0,0,34-39.56,129.08,129.08,0,0,0,9.15-19.41A59.69,59.69,0,0,1,232,129.71Z",
              }),
            ),
          ],
          [
            "fill",
            Ie.createElement(
              Ie.Fragment,
              null,
              Ie.createElement("path", {
                d: "M245.83,121.63a15.53,15.53,0,0,0-9.52-7.33,73.55,73.55,0,0,0-22.17-2.22c4-19.85,1-35.55-2-44.86a16.17,16.17,0,0,0-18.8-10.88,85.53,85.53,0,0,0-28.55,12.12,94.58,94.58,0,0,0-27.11-33.25,16.05,16.05,0,0,0-19.26,0A94.58,94.58,0,0,0,91.26,68.46,85.53,85.53,0,0,0,62.71,56.34,16.14,16.14,0,0,0,43.92,67.22c-3,9.31-6,25-2.06,44.86a73.55,73.55,0,0,0-22.17,2.22,15.53,15.53,0,0,0-9.52,7.33,16,16,0,0,0-1.6,12.26c3.39,12.58,13.8,36.49,45.33,55.33S113.13,208,128.05,208s42.67,0,74-18.78c31.53-18.84,41.94-42.75,45.33-55.33A16,16,0,0,0,245.83,121.63ZM62.1,175.49C35.47,159.57,26.82,140.05,24,129.7a59.61,59.61,0,0,1,22.5-1.17,129.08,129.08,0,0,0,9.15,19.41,142.28,142.28,0,0,0,34,39.56A114.92,114.92,0,0,1,62.1,175.49ZM128,190.4c-9.33-6.94-32-28.23-32-71.23C96,76.7,118.38,55.24,128,48c9.62,7.26,32,28.72,32,71.19C160,162.17,137.33,183.46,128,190.4Zm104-60.68c-2.77,10.24-11.4,29.81-38.09,45.77a114.92,114.92,0,0,1-27.55,12,142.28,142.28,0,0,0,34-39.56,129.08,129.08,0,0,0,9.15-19.41A59.69,59.69,0,0,1,232,129.71Z",
              }),
            ),
          ],
          [
            "light",
            Ie.createElement(
              Ie.Fragment,
              null,
              Ie.createElement("path", {
                d: "M244.1,122.63a13.56,13.56,0,0,0-8.3-6.4,72.62,72.62,0,0,0-24.17-2c4.67-20.63,1.62-36.91-1.45-46.4A14.16,14.16,0,0,0,193.7,58.3a84.21,84.21,0,0,0-29.76,13.11,92.6,92.6,0,0,0-27.52-34.6,14,14,0,0,0-16.85,0,92.7,92.7,0,0,0-27.51,34.6A84.16,84.16,0,0,0,62.29,58.3a14.15,14.15,0,0,0-16.47,9.54c-3.07,9.49-6.12,25.77-1.45,46.4a72.62,72.62,0,0,0-24.17,2,13.56,13.56,0,0,0-8.3,6.4,14,14,0,0,0-1.4,10.74C13.81,145.66,24,169,54.92,187.51S113.29,206,128,206s42.12,0,73.06-18.49,41.11-41.85,44.42-54.14A14,14,0,0,0,244.1,122.63ZM168.48,82.9A73.1,73.1,0,0,1,196.22,70a2.2,2.2,0,0,1,2.54,1.5C202.7,83.72,206.57,109,188.17,141a129.75,129.75,0,0,1-28,33.37C167.85,161,174,142.93,174,119.17A116.13,116.13,0,0,0,168.48,82.9ZM57.24,71.53A2.2,2.2,0,0,1,59.78,70,73.1,73.1,0,0,1,87.52,82.9,116.13,116.13,0,0,0,82,119.17c0,23.76,6.15,41.85,13.81,55.17a129.58,129.58,0,0,1-28-33.37C49.43,109,53.3,83.72,57.24,71.53ZM61.08,177.2c-27.3-16.31-36.15-36.42-39-47a2.08,2.08,0,0,1,.21-1.61,1.71,1.71,0,0,1,1-.8A62.16,62.16,0,0,1,48,126.72,126.25,126.25,0,0,0,57.43,147a141,141,0,0,0,41,44.72A114.83,114.83,0,0,1,61.08,177.2ZM128,192.86c-8.68-6.2-34-28.2-34-73.69,0-43.36,22.94-65.34,32.8-72.78a2,2,0,0,1,2.4,0c9.86,7.44,32.8,29.42,32.8,72.78C162,164.94,136.81,186.67,128,192.86Zm105.9-62.62c-2.85,10.54-11.7,30.65-39,47a114.83,114.83,0,0,1-37.38,14.47,141,141,0,0,0,41-44.72A126.25,126.25,0,0,0,208,126.72a62.16,62.16,0,0,1,24.73,1.11,1.71,1.71,0,0,1,1,.8A2.08,2.08,0,0,1,233.92,130.24Z",
              }),
            ),
          ],
          [
            "regular",
            Ie.createElement(
              Ie.Fragment,
              null,
              Ie.createElement("path", {
                d: "M245.83,121.63a15.53,15.53,0,0,0-9.52-7.33,73.51,73.51,0,0,0-22.17-2.22c4-19.85,1-35.55-2.06-44.86a16.15,16.15,0,0,0-18.79-10.88,85.53,85.53,0,0,0-28.55,12.12,94.58,94.58,0,0,0-27.11-33.25,16.05,16.05,0,0,0-19.26,0A94.48,94.48,0,0,0,91.26,68.46,85.53,85.53,0,0,0,62.71,56.34,16.15,16.15,0,0,0,43.92,67.22c-3,9.31-6,25-2.06,44.86a73.51,73.51,0,0,0-22.17,2.22,15.53,15.53,0,0,0-9.52,7.33,16,16,0,0,0-1.6,12.27c3.39,12.57,13.8,36.48,45.33,55.32S113.13,208,128.05,208s42.67,0,74-18.78c31.53-18.84,41.94-42.75,45.33-55.32A16,16,0,0,0,245.83,121.63ZM59.14,72.14a.2.2,0,0,1,.23-.15A70.43,70.43,0,0,1,85.18,83.66,118.65,118.65,0,0,0,80,119.17c0,18.74,3.77,34,9.11,46.28A123.59,123.59,0,0,1,69.57,140C51.55,108.62,55.3,84,59.14,72.14Zm3,103.35C35.47,159.57,26.82,140.05,24,129.7a59.82,59.82,0,0,1,22.5-1.17,129.08,129.08,0,0,0,9.15,19.41,142.28,142.28,0,0,0,34,39.56A114.92,114.92,0,0,1,62.1,175.49ZM128,190.4c-9.33-6.94-32-28.23-32-71.23C96,76.7,118.38,55.24,128,48c9.62,7.26,32,28.72,32,71.19C160,162.17,137.33,183.46,128,190.4ZM170.82,83.66A70.43,70.43,0,0,1,196.63,72a.2.2,0,0,1,.23.15C200.7,84,204.45,108.62,186.43,140a123.32,123.32,0,0,1-19.54,25.48c5.34-12.26,9.11-27.54,9.11-46.28A118.65,118.65,0,0,0,170.82,83.66ZM232,129.72c-2.77,10.25-11.4,29.81-38.09,45.77a114.92,114.92,0,0,1-27.55,12,142.28,142.28,0,0,0,34-39.56,129.08,129.08,0,0,0,9.15-19.41A59.69,59.69,0,0,1,232,129.71Z",
              }),
            ),
          ],
          [
            "thin",
            Ie.createElement(
              Ie.Fragment,
              null,
              Ie.createElement("path", {
                d: "M242.37,123.65a11.54,11.54,0,0,0-7.08-5.46A71.5,71.5,0,0,0,209,116.52c5.48-21.46,2.38-38.36-.75-48a12.16,12.16,0,0,0-14.16-8.19,82.85,82.85,0,0,0-31,14.17,91.06,91.06,0,0,0-27.9-36,11.91,11.91,0,0,0-14.44,0,91.06,91.06,0,0,0-27.9,36,82.92,82.92,0,0,0-31-14.17,12.16,12.16,0,0,0-14.16,8.19c-3.13,9.68-6.23,26.58-.75,48a71.5,71.5,0,0,0-26.26,1.67,11.54,11.54,0,0,0-7.08,5.46,12,12,0,0,0-1.2,9.22c3.24,12,13.2,34.81,43.52,52.92S113.45,204,128,204s41.61,0,72.07-18.21,40.28-40.93,43.52-52.92A12,12,0,0,0,242.37,123.65ZM195.8,68.11A4.2,4.2,0,0,1,200.67,71c4,12.5,8,38.35-10.77,71-10.45,18.19-25.11,32.2-38.11,41.44C162,170,172,149.24,172,119.19a113.35,113.35,0,0,0-5.88-37A75.28,75.28,0,0,1,195.8,68.11ZM55.33,71a4.19,4.19,0,0,1,4.87-2.84A75.28,75.28,0,0,1,89.88,82.19a113.35,113.35,0,0,0-5.88,37c0,30.05,10,50.82,20.21,64.23-13-9.24-27.66-23.25-38.11-41.44C47.32,109.3,51.29,83.45,55.33,71Zm4.72,108c-27.9-16.67-37-37.32-39.9-48.15a4,4,0,0,1,.41-3.13,3.59,3.59,0,0,1,2.21-1.73,64.62,64.62,0,0,1,26.73-1,123.48,123.48,0,0,0,9.66,21c13.28,23.1,32.66,39.67,48.27,49.11A116.34,116.34,0,0,1,60.05,178.93Zm68,16.34a75.75,75.75,0,0,1-17.08-16.4C98.37,162.58,92,142.5,92,119.19c0-44.25,23.49-66.75,33.59-74.36a4,4,0,0,1,4.82,0C140.51,52.44,164,74.94,164,119.19c0,23.31-6.37,43.39-18.92,59.68A75.75,75.75,0,0,1,128,195.27Zm107.85-64.49c-2.92,10.83-12,31.48-39.9,48.15a116.34,116.34,0,0,1-47.38,16.15c15.61-9.44,35-26,48.27-49.11a123.48,123.48,0,0,0,9.66-21,64.45,64.45,0,0,1,26.73,1,3.59,3.59,0,0,1,2.21,1.73A4,4,0,0,1,235.85,130.78Z",
              }),
            ),
          ],
        ])));
    });
  var de,
    ID,
    dD = p(() => {
      ((de = B(T(), 1)),
        (ID = new Map([
          [
            "bold",
            de.createElement(
              de.Fragment,
              null,
              de.createElement("path", {
                d: "M249.8,85.49l-116-64a12,12,0,0,0-11.6,0l-116,64a12,12,0,0,0,0,21l21.8,12v47.76a19.89,19.89,0,0,0,5.09,13.32C46.63,194.7,77,220,128,220a136.88,136.88,0,0,0,40-5.75V240a12,12,0,0,0,24,0V204.12a119.53,119.53,0,0,0,30.91-24.51A19.89,19.89,0,0,0,228,166.29V118.53l21.8-12a12,12,0,0,0,0-21ZM128,45.71,219.16,96,186,114.3a1.88,1.88,0,0,1-.18-.12l-52-28.69a12,12,0,0,0-11.6,21l39,21.49L128,146.3,36.84,96ZM128,196c-40.42,0-64.65-19.07-76-31.27v-33l70.2,38.74a12,12,0,0,0,11.6,0L168,151.64v37.23A110.46,110.46,0,0,1,128,196Zm76-31.27a93.21,93.21,0,0,1-12,10.81V138.39l12-6.62Z",
              }),
            ),
          ],
          [
            "duotone",
            de.createElement(
              de.Fragment,
              null,
              de.createElement("path", {
                d: "M216,113.07v53.22a8,8,0,0,1-2,5.31c-11.3,12.59-38.9,36.4-86,36.4s-74.68-23.81-86-36.4a8,8,0,0,1-2-5.31V113.07L128,160Z",
                opacity: "0.2",
              }),
              de.createElement("path", {
                d: "M251.76,88.94l-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V240a8,8,0,0,0,16,0V199.51a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12ZM128,200c-43.27,0-68.72-21.14-80-33.71V126.4l76.24,40.66a8,8,0,0,0,7.52,0L176,143.47v46.34C163.4,195.69,147.52,200,128,200Zm80-33.75a97.83,97.83,0,0,1-16,14.25V134.93l16-8.53ZM188,118.94l-.22-.13-56-29.87a8,8,0,0,0-7.52,14.12L171,128l-43,22.93L25,96,128,41.07,231,96Z",
              }),
            ),
          ],
          [
            "fill",
            de.createElement(
              de.Fragment,
              null,
              de.createElement("path", {
                d: "M176,207.24a119,119,0,0,0,16-7.73V240a8,8,0,0,1-16,0Zm11.76-88.43-56-29.87a8,8,0,0,0-7.52,14.12L171,128l17-9.06Zm64-29.87-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V130.67L171,128l-43,22.93L43.83,106l0,0L25,96,128,41.07,231,96l-18.78,10-.06,0L188,118.94a8,8,0,0,1,4,6.93v73.64a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12Z",
              }),
            ),
          ],
          [
            "light",
            de.createElement(
              de.Fragment,
              null,
              de.createElement("path", {
                d: "M250.82,90.71l-120-64a5.94,5.94,0,0,0-5.64,0l-120,64a6,6,0,0,0,0,10.58L34,116.67v49.62a14,14,0,0,0,3.55,9.32C50.42,189.94,79.29,214,128,214a127.21,127.21,0,0,0,50-9.73V240a6,6,0,0,0,12,0V198.35a113.18,113.18,0,0,0,28.45-22.75,13.91,13.91,0,0,0,3.55-9.31V116.67l28.82-15.38a6,6,0,0,0,0-10.58ZM128,202c-44,0-70-21.56-81.52-34.41a2,2,0,0,1-.48-1.3V123.07l79.18,42.22a6,6,0,0,0,5.64,0L178,140.13v51C165,197.35,148.45,202,128,202Zm82-35.71a2,2,0,0,1-.48,1.3A100.25,100.25,0,0,1,190,184.3V133.73l20-10.66Zm-22.15-45a6.27,6.27,0,0,0-1-.71l-56-29.86a6,6,0,0,0-5.64,10.58L175.25,128,128,153.2,20.75,96,128,38.8,235.25,96Z",
              }),
            ),
          ],
          [
            "regular",
            de.createElement(
              de.Fragment,
              null,
              de.createElement("path", {
                d: "M251.76,88.94l-120-64a8,8,0,0,0-7.52,0l-120,64a8,8,0,0,0,0,14.12L32,117.87v48.42a15.91,15.91,0,0,0,4.06,10.65C49.16,191.53,78.51,216,128,216a130,130,0,0,0,48-8.76V240a8,8,0,0,0,16,0V199.51a115.63,115.63,0,0,0,27.94-22.57A15.91,15.91,0,0,0,224,166.29V117.87l27.76-14.81a8,8,0,0,0,0-14.12ZM128,200c-43.27,0-68.72-21.14-80-33.71V126.4l76.24,40.66a8,8,0,0,0,7.52,0L176,143.47v46.34C163.4,195.69,147.52,200,128,200Zm80-33.75a97.83,97.83,0,0,1-16,14.25V134.93l16-8.53ZM188,118.94l-.22-.13-56-29.87a8,8,0,0,0-7.52,14.12L171,128l-43,22.93L25,96,128,41.07,231,96Z",
              }),
            ),
          ],
          [
            "thin",
            de.createElement(
              de.Fragment,
              null,
              de.createElement("path", {
                d: "M249.88,92.47l-120-64a4,4,0,0,0-3.76,0l-120,64a4,4,0,0,0,0,7.06L36,115.47v50.82a11.92,11.92,0,0,0,3,8c12.65,14.09,41,37.73,89,37.73,21,0,38.2-4.52,52-10.79V240a4,4,0,0,0,8,0V197.18a111.64,111.64,0,0,0,29-22.91,11.94,11.94,0,0,0,3-8V115.47l29.88-15.94a4,4,0,0,0,0-7.06ZM128,204c-44.83,0-71.25-22-83-35.08a3.92,3.92,0,0,1-1-2.63V119.73l82.12,43.8a4,4,0,0,0,3.76,0L180,136.8v55.53C166.58,199,149.39,204,128,204Zm84-37.71a4,4,0,0,1-1,2.64,103.32,103.32,0,0,1-23,19v-55.4l24-12.8Zm-24.59-42.51a4,4,0,0,0-1.53-1.44l-56-29.87a4,4,0,0,0-3.76,7.06L179.5,128,128,155.47,16.5,96,128,36.53,239.5,96Z",
              }),
            ),
          ],
        ])));
    });
  var Ve,
    VD,
    ED = p(() => {
      ((Ve = B(T(), 1)),
        (VD = new Map([
          [
            "bold",
            Ve.createElement(
              Ve.Fragment,
              null,
              Ve.createElement("path", {
                d: "M238.15,177.18l-35.53-35.53L166.45,22.3A25.75,25.75,0,0,0,128,8,25.75,25.75,0,0,0,89.55,22.3L53.38,141.65,17.85,177.18a20,20,0,0,0,0,28.28l32.69,32.69a20,20,0,0,0,28.28,0l48.29-48.28c.31-.31.6-.62.89-.94.29.32.58.63.89.94l48.29,48.28a20,20,0,0,0,28.28,0l32.69-32.69A20,20,0,0,0,238.15,177.18ZM64.68,218.35l-27-27,11-11,27,27ZM116,158.75a19.85,19.85,0,0,1-5.86,14.14L92.68,190.35l-27-27,6.83-6.83a11.94,11.94,0,0,0,3-5l37-122.23a1.78,1.78,0,0,1,3.48.52Zm47.5,31.78-17.64-17.64A19.85,19.85,0,0,1,140,158.75v-129a1.78,1.78,0,0,1,3.48-.52l37,122.23a11.94,11.94,0,0,0,3,5l7.6,7.6Zm27.82,27.82-10.85-10.84,27.63-26.44,10.25,10.25Z",
              }),
            ),
          ],
          [
            "duotone",
            Ve.createElement(
              Ve.Fragment,
              null,
              Ve.createElement("path", {
                d: "M229.66,197,197,229.66a8,8,0,0,1-11.31,0l-18.35-18.35,44-44,18.35,18.35A8,8,0,0,1,229.66,197ZM26.34,185.66a8,8,0,0,0,0,11.31L59,229.66a8,8,0,0,0,11.31,0l18.35-18.35-44-44Z",
                opacity: "0.2",
              }),
              Ve.createElement("path", {
                d: "M235.32,180l-36.24-36.25L162.62,23.46A21.76,21.76,0,0,0,128,12.93,21.76,21.76,0,0,0,93.38,23.46L56.92,143.76,20.68,180a16,16,0,0,0,0,22.62l32.69,32.69a16,16,0,0,0,22.63,0L124.28,187a40.68,40.68,0,0,0,3.72-4.29,40.68,40.68,0,0,0,3.72,4.29L180,235.32a16,16,0,0,0,22.63,0l32.69-32.69A16,16,0,0,0,235.32,180ZM64.68,224,32,191.32l12.69-12.69,32.69,32.69ZM120,158.75a23.85,23.85,0,0,1-7,17L88.68,200,56,167.32l13.65-13.66a8,8,0,0,0,2-3.34l37-122.22A5.78,5.78,0,0,1,120,29.78Zm23,17a23.85,23.85,0,0,1-7-17v-129a5.78,5.78,0,0,1,11.31-1.68l37,122.22a8,8,0,0,0,2,3.34l14.49,14.49-33.4,32ZM191.32,224l-12.56-12.57,33.39-32L224,191.32Z",
              }),
            ),
          ],
          [
            "fill",
            Ve.createElement(
              Ve.Fragment,
              null,
              Ve.createElement("path", {
                d: "M235.32,180l-36.24-36.25L162.62,23.46A21.76,21.76,0,0,0,128,12.93,21.76,21.76,0,0,0,93.38,23.46L56.92,143.76,20.68,180a16,16,0,0,0,0,22.62l32.69,32.69a16,16,0,0,0,22.63,0L124.28,187a40.68,40.68,0,0,0,3.72-4.29,40.68,40.68,0,0,0,3.72,4.29L180,235.32a16,16,0,0,0,22.63,0l32.69-32.69A16,16,0,0,0,235.32,180ZM120,158.75a23.85,23.85,0,0,1-7,17L88.68,200,56,167.32l13.65-13.66a8,8,0,0,0,2-3.34l37-122.22A5.78,5.78,0,0,1,120,29.78Zm47.44,41.38L143,175.72a23.85,23.85,0,0,1-7-17v-129a5.78,5.78,0,0,1,11.31-1.68l37,122.22a8,8,0,0,0,2,3.34l14.49,14.49Z",
              }),
            ),
          ],
          [
            "light",
            Ve.createElement(
              Ve.Fragment,
              null,
              Ve.createElement("path", {
                d: "M233.9,181.42l-36.59-36.6L160.71,24A19.75,19.75,0,0,0,128,15.62,19.75,19.75,0,0,0,95.29,24L58.69,144.82,22.1,181.42a14,14,0,0,0,0,19.79L54.79,233.9a14,14,0,0,0,19.79,0l48.29-48.28a38,38,0,0,0,5.13-6.38,38,38,0,0,0,5.13,6.38l48.29,48.28a14,14,0,0,0,19.79,0l32.69-32.69a14,14,0,0,0,0-19.79Zm-167.8,44a2,2,0,0,1-2.83,0L30.58,192.73a2,2,0,0,1,0-2.83l14.11-14.1L80.2,211.31Zm48.28-48.29-25.69,25.7L53.17,167.31l15.07-15.07a6,6,0,0,0,1.5-2.5l37-122.22A7.78,7.78,0,0,1,122,29.78v129A25.83,25.83,0,0,1,114.38,177.13ZM134,158.75v-129a7.78,7.78,0,0,1,15.22-2.26l37,122.22a6,6,0,0,0,1.5,2.5l15.93,15.94-36.28,34.74-25.79-25.79A25.83,25.83,0,0,1,134,158.75Zm91.42,34-32.69,32.69a2,2,0,0,1-2.83,0l-14-14,36.29-34.74,13.24,13.23A2,2,0,0,1,225.42,192.73Z",
              }),
            ),
          ],
          [
            "regular",
            Ve.createElement(
              Ve.Fragment,
              null,
              Ve.createElement("path", {
                d: "M235.32,180l-36.24-36.25L162.62,23.46A21.76,21.76,0,0,0,128,12.93,21.76,21.76,0,0,0,93.38,23.46L56.92,143.76,20.68,180a16,16,0,0,0,0,22.62l32.69,32.69a16,16,0,0,0,22.63,0L124.28,187a40.68,40.68,0,0,0,3.72-4.29,40.68,40.68,0,0,0,3.72,4.29L180,235.32a16,16,0,0,0,22.63,0l32.69-32.69A16,16,0,0,0,235.32,180ZM64.68,224,32,191.32l12.69-12.69,32.69,32.69ZM120,158.75a23.85,23.85,0,0,1-7,17L88.68,200,56,167.32l13.65-13.66a8,8,0,0,0,2-3.34l37-122.22A5.78,5.78,0,0,1,120,29.78Zm23,17a23.85,23.85,0,0,1-7-17v-129a5.78,5.78,0,0,1,11.31-1.68l37,122.22a8,8,0,0,0,2,3.34l14.49,14.49-33.4,32ZM191.32,224l-12.56-12.57,33.39-32L224,191.32Z",
              }),
            ),
          ],
          [
            "thin",
            Ve.createElement(
              Ve.Fragment,
              null,
              Ve.createElement("path", {
                d: "M232.49,182.83l-37-37L158.79,24.62A17.77,17.77,0,0,0,128,18.56a17.77,17.77,0,0,0-30.79,6.06L60.46,145.88l-36.95,37a12,12,0,0,0,0,17L56.2,232.49a12,12,0,0,0,17,0l48.28-48.29a36,36,0,0,0,6.55-8.94,36,36,0,0,0,6.55,8.94l48.28,48.29a12,12,0,0,0,17,0l32.69-32.69A12,12,0,0,0,232.49,182.83Zm-165,44a4,4,0,0,1-5.66,0L29.17,194.15a4,4,0,0,1,0-5.66L44.68,173,83,211.32Zm48.29-48.28L88.68,205.66,50.34,167.32l16.48-16.49a3.92,3.92,0,0,0,1-1.67l37-122.22A9.78,9.78,0,0,1,124,29.78v129A27.81,27.81,0,0,1,115.8,178.55Zm16.2-19.8v-129a9.78,9.78,0,0,1,19.14-2.84l37,122.22a3.92,3.92,0,0,0,1,1.67l17.38,17.38-39.18,37.51L140.2,178.55A27.81,27.81,0,0,1,132,158.75Zm94.83,35.4-32.68,32.68a4,4,0,0,1-5.66,0L173,211.38l39.18-37.51,14.61,14.62A4,4,0,0,1,226.83,194.15Z",
              }),
            ),
          ],
        ])));
    });
  var Ee,
    SD,
    qD = p(() => {
      ((Ee = B(T(), 1)),
        (SD = new Map([
          [
            "bold",
            Ee.createElement(
              Ee.Fragment,
              null,
              Ee.createElement("path", {
                d: "M178,36c-20.09,0-37.92,7.93-50,21.56C115.92,43.93,98.09,36,78,36a66.08,66.08,0,0,0-66,66c0,72.34,105.81,130.14,110.31,132.57a12,12,0,0,0,11.38,0C138.19,232.14,244,174.34,244,102A66.08,66.08,0,0,0,178,36Zm-5.49,142.36A328.69,328.69,0,0,1,128,210.16a328.69,328.69,0,0,1-44.51-31.8C61.82,159.77,36,131.42,36,102A42,42,0,0,1,78,60c17.8,0,32.7,9.4,38.89,24.54a12,12,0,0,0,22.22,0C145.3,69.4,160.2,60,178,60a42,42,0,0,1,42,42C220,131.42,194.18,159.77,172.51,178.36Z",
              }),
            ),
          ],
          [
            "duotone",
            Ee.createElement(
              Ee.Fragment,
              null,
              Ee.createElement("path", {
                d: "M232,102c0,66-104,122-104,122S24,168,24,102A54,54,0,0,1,78,48c22.59,0,41.94,12.31,50,32,8.06-19.69,27.41-32,50-32A54,54,0,0,1,232,102Z",
                opacity: "0.2",
              }),
              Ee.createElement("path", {
                d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z",
              }),
            ),
          ],
          [
            "fill",
            Ee.createElement(
              Ee.Fragment,
              null,
              Ee.createElement("path", {
                d: "M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z",
              }),
            ),
          ],
          [
            "light",
            Ee.createElement(
              Ee.Fragment,
              null,
              Ee.createElement("path", {
                d: "M178,42c-21,0-39.26,9.47-50,25.34C117.26,51.47,99,42,78,42a60.07,60.07,0,0,0-60,60c0,29.2,18.2,59.59,54.1,90.31a334.68,334.68,0,0,0,53.06,37,6,6,0,0,0,5.68,0,334.68,334.68,0,0,0,53.06-37C219.8,161.59,238,131.2,238,102A60.07,60.07,0,0,0,178,42ZM128,217.11C111.59,207.64,30,157.72,30,102A48.05,48.05,0,0,1,78,54c20.28,0,37.31,10.83,44.45,28.27a6,6,0,0,0,11.1,0C140.69,64.83,157.72,54,178,54a48.05,48.05,0,0,1,48,48C226,157.72,144.41,207.64,128,217.11Z",
              }),
            ),
          ],
          [
            "regular",
            Ee.createElement(
              Ee.Fragment,
              null,
              Ee.createElement("path", {
                d: "M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z",
              }),
            ),
          ],
          [
            "thin",
            Ee.createElement(
              Ee.Fragment,
              null,
              Ee.createElement("path", {
                d: "M178,44c-21.44,0-39.92,10.19-50,27.07C117.92,54.19,99.44,44,78,44a58.07,58.07,0,0,0-58,58c0,28.59,18,58.47,53.4,88.79a333.81,333.81,0,0,0,52.7,36.73,4,4,0,0,0,3.8,0,333.81,333.81,0,0,0,52.7-36.73C218,160.47,236,130.59,236,102A58.07,58.07,0,0,0,178,44ZM128,219.42c-14-8-100-59.35-100-117.42A50.06,50.06,0,0,1,78,52c21.11,0,38.85,11.31,46.3,29.51a4,4,0,0,0,7.4,0C139.15,63.31,156.89,52,178,52a50.06,50.06,0,0,1,50,50C228,160,142,211.46,128,219.42Z",
              }),
            ),
          ],
        ])));
    });
  var Se,
    CD,
    MD = p(() => {
      ((Se = B(T(), 1)),
        (CD = new Map([
          [
            "bold",
            Se.createElement(
              Se.Fragment,
              null,
              Se.createElement("path", {
                d: "M128,60a44,44,0,1,0,44,44A44.05,44.05,0,0,0,128,60Zm0,64a20,20,0,1,1,20-20A20,20,0,0,1,128,124Zm0-112a92.1,92.1,0,0,0-92,92c0,77.36,81.64,135.4,85.12,137.83a12,12,0,0,0,13.76,0,259,259,0,0,0,42.18-39C205.15,170.57,220,136.37,220,104A92.1,92.1,0,0,0,128,12Zm31.3,174.71A249.35,249.35,0,0,1,128,216.89a249.35,249.35,0,0,1-31.3-30.18C80,167.37,60,137.31,60,104a68,68,0,0,1,136,0C196,137.31,176,167.37,159.3,186.71Z",
              }),
            ),
          ],
          [
            "duotone",
            Se.createElement(
              Se.Fragment,
              null,
              Se.createElement("path", {
                d: "M128,24a80,80,0,0,0-80,80c0,72,80,128,80,128s80-56,80-128A80,80,0,0,0,128,24Zm0,112a32,32,0,1,1,32-32A32,32,0,0,1,128,136Z",
                opacity: "0.2",
              }),
              Se.createElement("path", {
                d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z",
              }),
            ),
          ],
          [
            "fill",
            Se.createElement(
              Se.Fragment,
              null,
              Se.createElement("path", {
                d: "M128,16a88.1,88.1,0,0,0-88,88c0,75.3,80,132.17,83.41,134.55a8,8,0,0,0,9.18,0C136,236.17,216,179.3,216,104A88.1,88.1,0,0,0,128,16Zm0,56a32,32,0,1,1-32,32A32,32,0,0,1,128,72Z",
              }),
            ),
          ],
          [
            "light",
            Se.createElement(
              Se.Fragment,
              null,
              Se.createElement("path", {
                d: "M128,66a38,38,0,1,0,38,38A38,38,0,0,0,128,66Zm0,64a26,26,0,1,1,26-26A26,26,0,0,1,128,130Zm0-112a86.1,86.1,0,0,0-86,86c0,30.91,14.34,63.74,41.47,94.94a252.32,252.32,0,0,0,41.09,38,6,6,0,0,0,6.88,0,252.32,252.32,0,0,0,41.09-38c27.13-31.2,41.47-64,41.47-94.94A86.1,86.1,0,0,0,128,18Zm0,206.51C113,212.93,54,163.62,54,104a74,74,0,0,1,148,0C202,163.62,143,212.93,128,224.51Z",
              }),
            ),
          ],
          [
            "regular",
            Se.createElement(
              Se.Fragment,
              null,
              Se.createElement("path", {
                d: "M128,64a40,40,0,1,0,40,40A40,40,0,0,0,128,64Zm0,64a24,24,0,1,1,24-24A24,24,0,0,1,128,128Zm0-112a88.1,88.1,0,0,0-88,88c0,31.4,14.51,64.68,42,96.25a254.19,254.19,0,0,0,41.45,38.3,8,8,0,0,0,9.18,0A254.19,254.19,0,0,0,174,200.25c27.45-31.57,42-64.85,42-96.25A88.1,88.1,0,0,0,128,16Zm0,206c-16.53-13-72-60.75-72-118a72,72,0,0,1,144,0C200,161.23,144.53,209,128,222Z",
              }),
            ),
          ],
          [
            "thin",
            Se.createElement(
              Se.Fragment,
              null,
              Se.createElement("path", {
                d: "M128,68a36,36,0,1,0,36,36A36,36,0,0,0,128,68Zm0,64a28,28,0,1,1,28-28A28,28,0,0,1,128,132Zm0-112a84.09,84.09,0,0,0-84,84c0,30.42,14.17,62.79,41,93.62a250,250,0,0,0,40.73,37.66,4,4,0,0,0,4.58,0A250,250,0,0,0,171,197.62c26.81-30.83,41-63.2,41-93.62A84.09,84.09,0,0,0,128,20Zm37.1,172.23A254.62,254.62,0,0,1,128,227a254.62,254.62,0,0,1-37.1-34.81C73.15,171.8,52,139.9,52,104a76,76,0,0,1,152,0C204,139.9,182.85,171.8,165.1,192.23Z",
              }),
            ),
          ],
        ])));
    });
  var qe,
    yD,
    QD = p(() => {
      ((qe = B(T(), 1)),
        (yD = new Map([
          [
            "bold",
            qe.createElement(
              qe.Fragment,
              null,
              qe.createElement("path", {
                d: "M236.37,139.4a12,12,0,0,0-12-3A84.07,84.07,0,0,1,119.6,31.59a12,12,0,0,0-15-15A108.86,108.86,0,0,0,49.69,55.07,108,108,0,0,0,136,228a107.09,107.09,0,0,0,64.93-21.69,108.86,108.86,0,0,0,38.44-54.94A12,12,0,0,0,236.37,139.4Zm-49.88,47.74A84,84,0,0,1,68.86,69.51,84.93,84.93,0,0,1,92.27,48.29Q92,52.13,92,56A108.12,108.12,0,0,0,200,164q3.87,0,7.71-.27A84.79,84.79,0,0,1,186.49,187.14Z",
              }),
            ),
          ],
          [
            "duotone",
            qe.createElement(
              qe.Fragment,
              null,
              qe.createElement("path", {
                d: "M227.89,147.89A96,96,0,1,1,108.11,28.11,96.09,96.09,0,0,0,227.89,147.89Z",
                opacity: "0.2",
              }),
              qe.createElement("path", {
                d: "M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z",
              }),
            ),
          ],
          [
            "fill",
            qe.createElement(
              qe.Fragment,
              null,
              qe.createElement("path", {
                d: "M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z",
              }),
            ),
          ],
          [
            "light",
            qe.createElement(
              qe.Fragment,
              null,
              qe.createElement("path", {
                d: "M232.13,143.64a6,6,0,0,0-6-1.49A90.07,90.07,0,0,1,113.86,29.85a6,6,0,0,0-7.49-7.48A102.88,102.88,0,0,0,54.48,58.68,102,102,0,0,0,197.32,201.52a102.88,102.88,0,0,0,36.31-51.89A6,6,0,0,0,232.13,143.64Zm-42,48.29a90,90,0,0,1-126-126A90.9,90.9,0,0,1,99.65,37.66,102.06,102.06,0,0,0,218.34,156.35,90.9,90.9,0,0,1,190.1,191.93Z",
              }),
            ),
          ],
          [
            "regular",
            qe.createElement(
              qe.Fragment,
              null,
              qe.createElement("path", {
                d: "M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z",
              }),
            ),
          ],
          [
            "thin",
            qe.createElement(
              qe.Fragment,
              null,
              qe.createElement("path", {
                d: "M230.72,145.06a4,4,0,0,0-4-1A92.08,92.08,0,0,1,111.94,29.27a4,4,0,0,0-5-5A100.78,100.78,0,0,0,56.08,59.88a100,100,0,0,0,140,140,100.78,100.78,0,0,0,35.59-50.87A4,4,0,0,0,230.72,145.06ZM191.3,193.53A92,92,0,0,1,62.47,64.7a93,93,0,0,1,39.88-30.35,100.09,100.09,0,0,0,119.3,119.3A93,93,0,0,1,191.3,193.53Z",
              }),
            ),
          ],
        ])));
    });
  var Ce,
    UD,
    BD = p(() => {
      ((Ce = B(T(), 1)),
        (UD = new Map([
          [
            "bold",
            Ce.createElement(
              Ce.Fragment,
              null,
              Ce.createElement("path", {
                d: "M238.7,102.46,62.81,37.21l-.25-.09A20,20,0,0,0,37.12,62.56l.09.25L102.46,238.7A20,20,0,0,0,121.3,252h.35a20,20,0,0,0,18.77-14.12l.09-.29,21.23-75.85,75.85-21.23.29-.09a20,20,0,0,0,.82-38Zm-89.93,38a12,12,0,0,0-8.32,8.32l-19.68,70.29L62.8,62.8l156.26,58Z",
              }),
            ),
          ],
          [
            "duotone",
            Ce.createElement(
              Ce.Fragment,
              null,
              Ce.createElement("path", {
                d: "M234.35,129,152,152,129,234.35a8,8,0,0,1-15.21.27l-65.28-176A8,8,0,0,1,58.63,48.46l176,65.28A8,8,0,0,1,234.35,129Z",
                opacity: "0.2",
              }),
              Ce.createElement("path", {
                d: "M237.33,106.21,61.41,41l-.16-.05A16,16,0,0,0,40.9,61.25a1,1,0,0,0,.05.16l65.26,175.92A15.77,15.77,0,0,0,121.28,248h.3a15.77,15.77,0,0,0,15-11.29l.06-.2,21.84-78,78-21.84.2-.06a16,16,0,0,0,.62-30.38ZM149.84,144.3a8,8,0,0,0-5.54,5.54L121.3,232l-.06-.17L56,56l175.82,65.22.16.06Z",
              }),
            ),
          ],
          [
            "fill",
            Ce.createElement(
              Ce.Fragment,
              null,
              Ce.createElement("path", {
                d: "M248,121.58a15.76,15.76,0,0,1-11.29,15l-.2.06-78,21.84-21.84,78-.06.2a15.77,15.77,0,0,1-15,11.29h-.3a15.77,15.77,0,0,1-15.07-10.67L41,61.41a1,1,0,0,1-.05-.16A16,16,0,0,1,61.25,40.9l.16.05,175.92,65.26A15.78,15.78,0,0,1,248,121.58Z",
              }),
            ),
          ],
          [
            "light",
            Ce.createElement(
              Ce.Fragment,
              null,
              Ce.createElement("path", {
                d: "M236.65,108.1,60.72,42.83l-.13,0A14,14,0,0,0,42.78,60.59s0,.09,0,.13L108.1,236.65A13.77,13.77,0,0,0,121.28,246h.26a13.8,13.8,0,0,0,13.14-9.88l0-.15,22.14-79.1L236,134.73l.15,0a14,14,0,0,0,.53-26.58Zm-4,15.1-82.26,23a6,6,0,0,0-4.16,4.16l-23,82.26a1.85,1.85,0,0,1-1.86,1.36,1.82,1.82,0,0,1-1.92-1.35.61.61,0,0,0,0-.12L54.11,56.62a2,2,0,0,1,2.51-2.51l175.91,65.26.12,0a2,2,0,0,1,0,3.79Z",
              }),
            ),
          ],
          [
            "regular",
            Ce.createElement(
              Ce.Fragment,
              null,
              Ce.createElement("path", {
                d: "M237.33,106.21,61.41,41l-.16-.05A16,16,0,0,0,40.9,61.25a1,1,0,0,0,.05.16l65.26,175.92A15.77,15.77,0,0,0,121.28,248h.3a15.77,15.77,0,0,0,15-11.29l.06-.2,21.84-78,78-21.84.2-.06a16,16,0,0,0,.62-30.38ZM149.84,144.3a8,8,0,0,0-5.54,5.54L121.3,232l-.06-.17L56,56l175.82,65.22.16.06Z",
              }),
            ),
          ],
          [
            "thin",
            Ce.createElement(
              Ce.Fragment,
              null,
              Ce.createElement("path", {
                d: "M236,110,59.93,44.67A12,12,0,0,0,44.69,60L110,235.93A11.83,11.83,0,0,0,121.28,244h.22a11.82,11.82,0,0,0,11.26-8.47l0-.1,22.45-80.19,80.19-22.44.1,0A12,12,0,0,0,236,110Zm-2.79,15.12-82.3,23a4,4,0,0,0-2.78,2.77l-23,82.3a3.88,3.88,0,0,1-3.74,2.78,4,4,0,0,1-3.88-2.77L52.22,57.32a3.93,3.93,0,0,1,1-4.14A4,4,0,0,1,56,52a3.86,3.86,0,0,1,1.25.21l176.08,65.32a4,4,0,0,1-.09,7.59Z",
              }),
            ),
          ],
        ])));
    });
  var Me,
    TD,
    DD = p(() => {
      ((Me = B(T(), 1)),
        (TD = new Map([
          [
            "bold",
            Me.createElement(
              Me.Fragment,
              null,
              Me.createElement("path", {
                d: "M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z",
              }),
            ),
          ],
          [
            "duotone",
            Me.createElement(
              Me.Fragment,
              null,
              Me.createElement("path", {
                d: "M208,48V208a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8h40A8,8,0,0,1,208,48ZM96,40H56a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H96a8,8,0,0,0,8-8V48A8,8,0,0,0,96,40Z",
                opacity: "0.2",
              }),
              Me.createElement("path", {
                d: "M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z",
              }),
            ),
          ],
          [
            "fill",
            Me.createElement(
              Me.Fragment,
              null,
              Me.createElement("path", {
                d: "M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z",
              }),
            ),
          ],
          [
            "light",
            Me.createElement(
              Me.Fragment,
              null,
              Me.createElement("path", {
                d: "M200,34H160a14,14,0,0,0-14,14V208a14,14,0,0,0,14,14h40a14,14,0,0,0,14-14V48A14,14,0,0,0,200,34Zm2,174a2,2,0,0,1-2,2H160a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2h40a2,2,0,0,1,2,2ZM96,34H56A14,14,0,0,0,42,48V208a14,14,0,0,0,14,14H96a14,14,0,0,0,14-14V48A14,14,0,0,0,96,34Zm2,174a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2H96a2,2,0,0,1,2,2Z",
              }),
            ),
          ],
          [
            "regular",
            Me.createElement(
              Me.Fragment,
              null,
              Me.createElement("path", {
                d: "M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z",
              }),
            ),
          ],
          [
            "thin",
            Me.createElement(
              Me.Fragment,
              null,
              Me.createElement("path", {
                d: "M200,36H160a12,12,0,0,0-12,12V208a12,12,0,0,0,12,12h40a12,12,0,0,0,12-12V48A12,12,0,0,0,200,36Zm4,172a4,4,0,0,1-4,4H160a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4h40a4,4,0,0,1,4,4ZM96,36H56A12,12,0,0,0,44,48V208a12,12,0,0,0,12,12H96a12,12,0,0,0,12-12V48A12,12,0,0,0,96,36Zm4,172a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4H96a4,4,0,0,1,4,4Z",
              }),
            ),
          ],
        ])));
    });
  var ye,
    kD,
    RD = p(() => {
      ((ye = B(T(), 1)),
        (kD = new Map([
          [
            "bold",
            ye.createElement(
              ye.Fragment,
              null,
              ye.createElement("path", {
                d: "M224,154.8l-47.09-21.11-.18-.08a19.94,19.94,0,0,0-19,1.75,13.08,13.08,0,0,0-1.12.84l-22.31,19c-13-7.05-26.43-20.37-33.49-33.21l19.06-22.66a11.76,11.76,0,0,0,.85-1.15,20,20,0,0,0,1.66-18.83,1.42,1.42,0,0,1-.08-.18L101.2,32A20.06,20.06,0,0,0,80.42,20.15,60.27,60.27,0,0,0,28,80c0,81.61,66.39,148,148,148a60.27,60.27,0,0,0,59.85-52.42A20.06,20.06,0,0,0,224,154.8ZM176,204A124.15,124.15,0,0,1,52,80,36.29,36.29,0,0,1,80.48,44.46l18.82,42L80.14,109.28a12,12,0,0,0-.86,1.16A20,20,0,0,0,78,130.08c9.42,19.28,28.83,38.56,48.31,48A20,20,0,0,0,146,176.63a11.63,11.63,0,0,0,1.11-.85l22.43-19.07,42,18.81A36.29,36.29,0,0,1,176,204Z",
              }),
            ),
          ],
          [
            "duotone",
            ye.createElement(
              ye.Fragment,
              null,
              ye.createElement("path", {
                d: "M223.94,174.08A48.33,48.33,0,0,1,176,216,136,136,0,0,1,40,80,48.33,48.33,0,0,1,81.92,32.06a8,8,0,0,1,8.3,4.8l21.13,47.2a8,8,0,0,1-.66,7.53L89.32,117a7.93,7.93,0,0,0-.54,7.81c8.27,16.93,25.77,34.22,42.75,42.41a7.92,7.92,0,0,0,7.83-.59l25-21.3a8,8,0,0,1,7.59-.69l47.16,21.13A8,8,0,0,1,223.94,174.08Z",
                opacity: "0.2",
              }),
              ye.createElement("path", {
                d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z",
              }),
            ),
          ],
          [
            "fill",
            ye.createElement(
              ye.Fragment,
              null,
              ye.createElement("path", {
                d: "M231.88,175.08A56.26,56.26,0,0,1,176,224C96.6,224,32,159.4,32,80A56.26,56.26,0,0,1,80.92,24.12a16,16,0,0,1,16.62,9.52l21.12,47.15,0,.12A16,16,0,0,1,117.39,96c-.18.27-.37.52-.57.77L96,121.45c7.49,15.22,23.41,31,38.83,38.51l24.34-20.71a8.12,8.12,0,0,1,.75-.56,16,16,0,0,1,15.17-1.4l.13.06,47.11,21.11A16,16,0,0,1,231.88,175.08Z",
              }),
            ),
          ],
          [
            "light",
            ye.createElement(
              ye.Fragment,
              null,
              ye.createElement("path", {
                d: "M221.59,160.3l-47.24-21.17a14,14,0,0,0-13.28,1.22,4.81,4.81,0,0,0-.56.42l-24.69,21a1.88,1.88,0,0,1-1.68.06c-15.87-7.66-32.31-24-40-39.65a1.91,1.91,0,0,1,0-1.68l21.07-25a6.13,6.13,0,0,0,.42-.58,14,14,0,0,0,1.12-13.27L95.73,34.49a14,14,0,0,0-14.56-8.38A54.24,54.24,0,0,0,34,80c0,78.3,63.7,142,142,142a54.25,54.25,0,0,0,53.89-47.17A14,14,0,0,0,221.59,160.3ZM176,210C104.32,210,46,151.68,46,80A42.23,42.23,0,0,1,82.67,38h.23a2,2,0,0,1,1.84,1.31l21.1,47.11a2,2,0,0,1,0,1.67L84.73,113.15a4.73,4.73,0,0,0-.43.57,14,14,0,0,0-.91,13.73c8.87,18.16,27.17,36.32,45.53,45.19a14,14,0,0,0,13.77-1c.19-.13.38-.27.56-.42l24.68-21a1.92,1.92,0,0,1,1.6-.1l47.25,21.17a2,2,0,0,1,1.21,2A42.24,42.24,0,0,1,176,210Z",
              }),
            ),
          ],
          [
            "regular",
            ye.createElement(
              ye.Fragment,
              null,
              ye.createElement("path", {
                d: "M222.37,158.46l-47.11-21.11-.13-.06a16,16,0,0,0-15.17,1.4,8.12,8.12,0,0,0-.75.56L134.87,160c-15.42-7.49-31.34-23.29-38.83-38.51l20.78-24.71c.2-.25.39-.5.57-.77a16,16,0,0,0,1.32-15.06l0-.12L97.54,33.64a16,16,0,0,0-16.62-9.52A56.26,56.26,0,0,0,32,80c0,79.4,64.6,144,144,144a56.26,56.26,0,0,0,55.88-48.92A16,16,0,0,0,222.37,158.46ZM176,208A128.14,128.14,0,0,1,48,80,40.2,40.2,0,0,1,82.87,40a.61.61,0,0,0,0,.12l21,47L83.2,111.86a6.13,6.13,0,0,0-.57.77,16,16,0,0,0-1,15.7c9.06,18.53,27.73,37.06,46.46,46.11a16,16,0,0,0,15.75-1.14,8.44,8.44,0,0,0,.74-.56L168.89,152l47,21.05h0s.08,0,.11,0A40.21,40.21,0,0,1,176,208Z",
              }),
            ),
          ],
          [
            "thin",
            ye.createElement(
              ye.Fragment,
              null,
              ye.createElement("path", {
                d: "M220.78,162.13,173.56,141A12,12,0,0,0,162.18,142a3.37,3.37,0,0,0-.38.28L137,163.42a3.93,3.93,0,0,1-3.7.21c-16.24-7.84-33.05-24.52-40.89-40.57a3.9,3.9,0,0,1,.18-3.69l21.2-25.21c.1-.12.19-.25.28-.38a12,12,0,0,0,1-11.36L93.9,35.28a12,12,0,0,0-12.48-7.19A52.25,52.25,0,0,0,36,80c0,77.2,62.8,140,140,140a52.25,52.25,0,0,0,51.91-45.42A12,12,0,0,0,220.78,162.13ZM220,173.58A44.23,44.23,0,0,1,176,212C103.22,212,44,152.78,44,80A44.23,44.23,0,0,1,82.42,36a3.87,3.87,0,0,1,.48,0,4,4,0,0,1,3.67,2.49l21.11,47.14a4,4,0,0,1-.23,3.6l-21.19,25.2c-.1.13-.2.25-.29.39a12,12,0,0,0-.78,11.75c8.69,17.79,26.61,35.58,44.6,44.27a12,12,0,0,0,11.79-.87l.37-.28,24.83-21.12a3.93,3.93,0,0,1,3.57-.27l47.21,21.16A4,4,0,0,1,220,173.58Z",
              }),
            ),
          ],
        ])));
    });
  var Qe,
    FD,
    wD = p(() => {
      ((Qe = B(T(), 1)),
        (FD = new Map([
          [
            "bold",
            Qe.createElement(
              Qe.Fragment,
              null,
              Qe.createElement("path", {
                d: "M234.49,111.07,90.41,22.94A20,20,0,0,0,60,39.87V216.13a20,20,0,0,0,30.41,16.93l144.08-88.13a19.82,19.82,0,0,0,0-33.86ZM84,208.85V47.15L216.16,128Z",
              }),
            ),
          ],
          [
            "duotone",
            Qe.createElement(
              Qe.Fragment,
              null,
              Qe.createElement("path", {
                d: "M228.23,134.69,84.15,222.81A8,8,0,0,1,72,216.12V39.88a8,8,0,0,1,12.15-6.69l144.08,88.12A7.82,7.82,0,0,1,228.23,134.69Z",
                opacity: "0.2",
              }),
              Qe.createElement("path", {
                d: "M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z",
              }),
            ),
          ],
          [
            "fill",
            Qe.createElement(
              Qe.Fragment,
              null,
              Qe.createElement("path", {
                d: "M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z",
              }),
            ),
          ],
          [
            "light",
            Qe.createElement(
              Qe.Fragment,
              null,
              Qe.createElement("path", {
                d: "M231.36,116.19,87.28,28.06a14,14,0,0,0-14.18-.27A13.69,13.69,0,0,0,66,39.87V216.13a13.69,13.69,0,0,0,7.1,12.08,14,14,0,0,0,14.18-.27l144.08-88.13a13.82,13.82,0,0,0,0-23.62Zm-6.26,13.38L81,217.7a2,2,0,0,1-2.06,0,1.78,1.78,0,0,1-1-1.61V39.87a1.78,1.78,0,0,1,1-1.61A2.06,2.06,0,0,1,80,38a2,2,0,0,1,1,.31L225.1,126.43a1.82,1.82,0,0,1,0,3.14Z",
              }),
            ),
          ],
          [
            "regular",
            Qe.createElement(
              Qe.Fragment,
              null,
              Qe.createElement("path", {
                d: "M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z",
              }),
            ),
          ],
          [
            "thin",
            Qe.createElement(
              Qe.Fragment,
              null,
              Qe.createElement("path", {
                d: "M230.32,117.9,86.24,29.79a11.91,11.91,0,0,0-12.17-.23A11.71,11.71,0,0,0,68,39.89V216.11a11.71,11.71,0,0,0,6.07,10.33,11.91,11.91,0,0,0,12.17-.23L230.32,138.1a11.82,11.82,0,0,0,0-20.2Zm-4.18,13.37L82.06,219.39a4,4,0,0,1-4.07.07,3.77,3.77,0,0,1-2-3.35V39.89a3.77,3.77,0,0,1,2-3.35,4,4,0,0,1,4.07.07l144.08,88.12a3.8,3.8,0,0,1,0,6.54Z",
              }),
            ),
          ],
        ])));
    });
  var Ue,
    ND,
    KD = p(() => {
      ((Ue = B(T(), 1)),
        (ND = new Map([
          [
            "bold",
            Ue.createElement(
              Ue.Fragment,
              null,
              Ue.createElement("path", {
                d: "M144,180a16,16,0,1,1-16-16A16,16,0,0,1,144,180Zm92-52A108,108,0,1,1,128,20,108.12,108.12,0,0,1,236,128Zm-24,0a84,84,0,1,0-84,84A84.09,84.09,0,0,0,212,128ZM128,64c-24.26,0-44,17.94-44,40v4a12,12,0,0,0,24,0v-4c0-8.82,9-16,20-16s20,7.18,20,16-9,16-20,16a12,12,0,0,0-12,12v8a12,12,0,0,0,23.73,2.56C158.31,137.88,172,122.37,172,104,172,81.94,152.26,64,128,64Z",
              }),
            ),
          ],
          [
            "duotone",
            Ue.createElement(
              Ue.Fragment,
              null,
              Ue.createElement("path", {
                d: "M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z",
                opacity: "0.2",
              }),
              Ue.createElement("path", {
                d: "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z",
              }),
            ),
          ],
          [
            "fill",
            Ue.createElement(
              Ue.Fragment,
              null,
              Ue.createElement("path", {
                d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,168a12,12,0,1,1,12-12A12,12,0,0,1,128,192Zm8-48.72V144a8,8,0,0,1-16,0v-8a8,8,0,0,1,8-8c13.23,0,24-9,24-20s-10.77-20-24-20-24,9-24,20v4a8,8,0,0,1-16,0v-4c0-19.85,17.94-36,40-36s40,16.15,40,36C168,125.38,154.24,139.93,136,143.28Z",
              }),
            ),
          ],
          [
            "light",
            Ue.createElement(
              Ue.Fragment,
              null,
              Ue.createElement("path", {
                d: "M138,180a10,10,0,1,1-10-10A10,10,0,0,1,138,180ZM128,74c-21,0-38,15.25-38,34v4a6,6,0,0,0,12,0v-4c0-12.13,11.66-22,26-22s26,9.87,26,22-11.66,22-26,22a6,6,0,0,0-6,6v8a6,6,0,0,0,12,0v-2.42c18.11-2.58,32-16.66,32-33.58C166,89.25,149,74,128,74Zm102,54A102,102,0,1,1,128,26,102.12,102.12,0,0,1,230,128Zm-12,0a90,90,0,1,0-90,90A90.1,90.1,0,0,0,218,128Z",
              }),
            ),
          ],
          [
            "regular",
            Ue.createElement(
              Ue.Fragment,
              null,
              Ue.createElement("path", {
                d: "M140,180a12,12,0,1,1-12-12A12,12,0,0,1,140,180ZM128,72c-22.06,0-40,16.15-40,36v4a8,8,0,0,0,16,0v-4c0-11,10.77-20,24-20s24,9,24,20-10.77,20-24,20a8,8,0,0,0-8,8v8a8,8,0,0,0,16,0v-.72c18.24-3.35,32-17.9,32-35.28C168,88.15,150.06,72,128,72Zm104,56A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88,88,0,1,0-88,88A88.1,88.1,0,0,0,216,128Z",
              }),
            ),
          ],
          [
            "thin",
            Ue.createElement(
              Ue.Fragment,
              null,
              Ue.createElement("path", {
                d: "M136,180a8,8,0,1,1-8-8A8,8,0,0,1,136,180ZM128,76c-19.85,0-36,14.36-36,32v4a4,4,0,0,0,8,0v-4c0-13.23,12.56-24,28-24s28,10.77,28,24-12.56,24-28,24a4,4,0,0,0-4,4v8a4,4,0,0,0,8,0v-4.2c18-1.77,32-15.36,32-31.8C164,90.36,147.85,76,128,76Zm100,52A100,100,0,1,1,128,28,100.11,100.11,0,0,1,228,128Zm-8,0a92,92,0,1,0-92,92A92.1,92.1,0,0,0,220,128Z",
              }),
            ),
          ],
        ])));
    });
  var Be,
    xD,
    YD = p(() => {
      ((Be = B(T(), 1)),
        (xD = new Map([
          [
            "bold",
            Be.createElement(
              Be.Fragment,
              null,
              Be.createElement("path", {
                d: "M40,92H70.06a36,36,0,0,0,67.88,0H216a12,12,0,0,0,0-24H137.94a36,36,0,0,0-67.88,0H40a12,12,0,0,0,0,24Zm64-24A12,12,0,1,1,92,80,12,12,0,0,1,104,68Zm112,96H201.94a36,36,0,0,0-67.88,0H40a12,12,0,0,0,0,24h94.06a36,36,0,0,0,67.88,0H216a12,12,0,0,0,0-24Zm-48,24a12,12,0,1,1,12-12A12,12,0,0,1,168,188Z",
              }),
            ),
          ],
          [
            "duotone",
            Be.createElement(
              Be.Fragment,
              null,
              Be.createElement("path", {
                d: "M128,80a24,24,0,1,1-24-24A24,24,0,0,1,128,80Zm40,72a24,24,0,1,0,24,24A24,24,0,0,0,168,152Z",
                opacity: "0.2",
              }),
              Be.createElement("path", {
                d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z",
              }),
            ),
          ],
          [
            "fill",
            Be.createElement(
              Be.Fragment,
              null,
              Be.createElement("path", {
                d: "M32,80a8,8,0,0,1,8-8H77.17a28,28,0,0,1,53.66,0H216a8,8,0,0,1,0,16H130.83a28,28,0,0,1-53.66,0H40A8,8,0,0,1,32,80Zm184,88H194.83a28,28,0,0,0-53.66,0H40a8,8,0,0,0,0,16H141.17a28,28,0,0,0,53.66,0H216a8,8,0,0,0,0-16Z",
              }),
            ),
          ],
          [
            "light",
            Be.createElement(
              Be.Fragment,
              null,
              Be.createElement("path", {
                d: "M40,86H74.6a30,30,0,0,0,58.8,0H216a6,6,0,0,0,0-12H133.4a30,30,0,0,0-58.8,0H40a6,6,0,0,0,0,12Zm64-24A18,18,0,1,1,86,80,18,18,0,0,1,104,62ZM216,170H197.4a30,30,0,0,0-58.8,0H40a6,6,0,0,0,0,12h98.6a30,30,0,0,0,58.8,0H216a6,6,0,0,0,0-12Zm-48,24a18,18,0,1,1,18-18A18,18,0,0,1,168,194Z",
              }),
            ),
          ],
          [
            "regular",
            Be.createElement(
              Be.Fragment,
              null,
              Be.createElement("path", {
                d: "M40,88H73a32,32,0,0,0,62,0h81a8,8,0,0,0,0-16H135a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16Zm64-24A16,16,0,1,1,88,80,16,16,0,0,1,104,64ZM216,168H199a32,32,0,0,0-62,0H40a8,8,0,0,0,0,16h97a32,32,0,0,0,62,0h17a8,8,0,0,0,0-16Zm-48,24a16,16,0,1,1,16-16A16,16,0,0,1,168,192Z",
              }),
            ),
          ],
          [
            "thin",
            Be.createElement(
              Be.Fragment,
              null,
              Be.createElement("path", {
                d: "M40,84H76.29a28,28,0,0,0,55.42,0H216a4,4,0,0,0,0-8H131.71a28,28,0,0,0-55.42,0H40a4,4,0,0,0,0,8Zm64-24A20,20,0,1,1,84,80,20,20,0,0,1,104,60ZM216,172H195.71a28,28,0,0,0-55.42,0H40a4,4,0,0,0,0,8H140.29a28,28,0,0,0,55.42,0H216a4,4,0,0,0,0-8Zm-48,24a20,20,0,1,1,20-20A20,20,0,0,1,168,196Z",
              }),
            ),
          ],
        ])));
    });
  var Te,
    GD,
    bD = p(() => {
      ((Te = B(T(), 1)),
        (GD = new Map([
          [
            "bold",
            Te.createElement(
              Te.Fragment,
              null,
              Te.createElement("path", {
                d: "M230.86,109.25,169.18,86.82,146.75,25.14a19.95,19.95,0,0,0-37.5,0L86.82,86.82,25.14,109.25a19.95,19.95,0,0,0,0,37.5l61.68,22.43,22.43,61.68a19.95,19.95,0,0,0,37.5,0l22.43-61.68,61.68-22.43a19.95,19.95,0,0,0,0-37.5Zm-75.14,39.29a12,12,0,0,0-7.18,7.18L128,212.21l-20.54-56.49a12,12,0,0,0-7.18-7.18L43.79,128l56.49-20.54a12,12,0,0,0,7.18-7.18L128,43.79l20.54,56.49a12,12,0,0,0,7.18,7.18L212.21,128Z",
              }),
            ),
          ],
          [
            "duotone",
            Te.createElement(
              Te.Fragment,
              null,
              Te.createElement("path", {
                d: "M226.76,135.48l-66.94,24.34-24.34,66.94a8,8,0,0,1-15,0L96.18,159.82,29.24,135.48a8,8,0,0,1,0-15L96.18,96.18l24.34-66.94a8,8,0,0,1,15,0l24.34,66.94,66.94,24.34A8,8,0,0,1,226.76,135.48Z",
                opacity: "0.2",
              }),
              Te.createElement("path", {
                d: "M229.5,113,166.06,89.94,143,26.5a16,16,0,0,0-30,0L89.94,89.94,26.5,113a16,16,0,0,0,0,30l63.44,23.07L113,229.5a16,16,0,0,0,30,0l23.07-63.44L229.5,143a16,16,0,0,0,0-30ZM157.08,152.3a8,8,0,0,0-4.78,4.78L128,223.9l-24.3-66.82a8,8,0,0,0-4.78-4.78L32.1,128l66.82-24.3a8,8,0,0,0,4.78-4.78L128,32.1l24.3,66.82a8,8,0,0,0,4.78,4.78L223.9,128Z",
              }),
            ),
          ],
          [
            "fill",
            Te.createElement(
              Te.Fragment,
              null,
              Te.createElement("path", {
                d: "M240,128a15.79,15.79,0,0,1-10.5,15l-63.44,23.07L143,229.5a16,16,0,0,1-30,0L89.94,166.06,26.5,143a16,16,0,0,1,0-30L89.94,89.94,113,26.5a16,16,0,0,1,30,0l23.07,63.44L229.5,113A15.79,15.79,0,0,1,240,128Z",
              }),
            ),
          ],
          [
            "light",
            Te.createElement(
              Te.Fragment,
              null,
              Te.createElement("path", {
                d: "M228.81,114.89,164.5,91.5,141.11,27.19a13.95,13.95,0,0,0-26.22,0L91.5,91.5,27.19,114.89a13.95,13.95,0,0,0,0,26.22L91.5,164.5l23.39,64.31a13.95,13.95,0,0,0,26.22,0L164.5,164.5l64.31-23.39a13.95,13.95,0,0,0,0-26.22Zm-4.1,15-66.94,24.34a6,6,0,0,0-3.59,3.59l-24.34,66.94a2,2,0,0,1-3.68,0l-24.34-66.94a6,6,0,0,0-3.59-3.59L31.29,129.84a2,2,0,0,1,0-3.68l66.94-24.34a6,6,0,0,0,3.59-3.59l24.34-66.94a2,2,0,0,1,3.68,0l24.34,66.94a6,6,0,0,0,3.59,3.59l66.94,24.34a2,2,0,0,1,0,3.68Z",
              }),
            ),
          ],
          [
            "regular",
            Te.createElement(
              Te.Fragment,
              null,
              Te.createElement("path", {
                d: "M229.5,113,166.06,89.94,143,26.5a16,16,0,0,0-30,0L89.94,89.94,26.5,113a16,16,0,0,0,0,30l63.44,23.07L113,229.5a16,16,0,0,0,30,0l23.07-63.44L229.5,143a16,16,0,0,0,0-30ZM157.08,152.3a8,8,0,0,0-4.78,4.78L128,223.9l-24.3-66.82a8,8,0,0,0-4.78-4.78L32.1,128l66.82-24.3a8,8,0,0,0,4.78-4.78L128,32.1l24.3,66.82a8,8,0,0,0,4.78,4.78L223.9,128Z",
              }),
            ),
          ],
          [
            "thin",
            Te.createElement(
              Te.Fragment,
              null,
              Te.createElement("path", {
                d: "M228.13,116.77,162.94,93.06,139.23,27.87a11.95,11.95,0,0,0-22.46,0L93.06,93.06,27.87,116.77a11.95,11.95,0,0,0,0,22.46l65.19,23.71,23.71,65.19a11.95,11.95,0,0,0,22.46,0l23.71-65.19,65.19-23.71a11.95,11.95,0,0,0,0-22.46Zm-2.73,15-67,24.34a4,4,0,0,0-2.39,2.39l-24.34,67a4,4,0,0,1-7.44,0l-24.34-67a4,4,0,0,0-2.39-2.39L30.6,131.72a4,4,0,0,1,0-7.44L97.55,99.94a4,4,0,0,0,2.39-2.39L124.28,30.6a4,4,0,0,1,7.44,0l24.34,66.95a4,4,0,0,0,2.39,2.39l67,24.34a4,4,0,0,1,0,7.44Z",
              }),
            ),
          ],
        ])));
    });
  var De,
    OD,
    jD = p(() => {
      ((De = B(T(), 1)),
        (OD = new Map([
          [
            "bold",
            De.createElement(
              De.Fragment,
              null,
              De.createElement("path", {
                d: "M227.79,52.62l-96-32a11.85,11.85,0,0,0-7.58,0l-96,32A12,12,0,0,0,20,63.37,6.05,6.05,0,0,0,20,64v80a12,12,0,0,0,24,0V80.65l23.71,7.9a67.92,67.92,0,0,0,18.42,85A100.36,100.36,0,0,0,46,209.44a12,12,0,1,0,20.1,13.11C80.37,200.59,103,188,128,188s47.63,12.59,61.95,34.55a12,12,0,1,0,20.1-13.11,100.36,100.36,0,0,0-40.18-35.92,67.92,67.92,0,0,0,18.42-85l39.5-13.17a12,12,0,0,0,0-22.76Zm-99.79-8L186.05,64,128,83.35,70,64ZM172,120A44,44,0,1,1,90.94,96.29l33.27,11.09a11.89,11.89,0,0,0,7.58,0l33.27-11.09A43.85,43.85,0,0,1,172,120Z",
              }),
            ),
          ],
          [
            "duotone",
            De.createElement(
              De.Fragment,
              null,
              De.createElement("path", {
                d: "M224,64,128,96,32,64l96-32Z",
                opacity: "0.2",
              }),
              De.createElement("path", {
                d: "M226.53,56.41l-96-32a8,8,0,0,0-5.06,0l-96,32a8,8,0,0,0-5.4,6.75A5,5,0,0,0,24,64v80a8,8,0,0,0,16,0V75.1L73.59,86.29a64,64,0,0,0,20.65,88.05c-18,7.06-33.56,19.83-44.94,37.29a8,8,0,1,0,13.4,8.74C77.77,197.25,101.57,184,128,184s50.23,13.25,65.3,36.37a8,8,0,0,0,13.4-8.74c-11.38-17.46-27-30.23-44.94-37.29a64,64,0,0,0,20.65-88l44.12-14.7a8,8,0,0,0,0-15.18ZM176,120A48,48,0,1,1,89.35,91.55l36.12,12a8,8,0,0,0,5.06,0l36.12-12A47.89,47.89,0,0,1,176,120ZM128,87.57,57.3,64,128,40.43,198.7,64Z",
              }),
            ),
          ],
          [
            "fill",
            De.createElement(
              De.Fragment,
              null,
              De.createElement("path", {
                d: "M226.53,56.41l-96-32a8,8,0,0,0-5.06,0l-96,32A8,8,0,0,0,24,64v80a8,8,0,0,0,16,0V75.1L73.59,86.29a64,64,0,0,0,20.65,88.05c-18,7.06-33.56,19.83-44.94,37.29a8,8,0,1,0,13.4,8.74C77.77,197.25,101.57,184,128,184s50.23,13.25,65.3,36.37a8,8,0,0,0,13.4-8.74c-11.38-17.46-27-30.23-44.94-37.29a64,64,0,0,0,20.65-88l44.12-14.7a8,8,0,0,0,0-15.18ZM176,120A48,48,0,1,1,89.35,91.55l36.12,12a8,8,0,0,0,5.06,0l36.12-12A47.89,47.89,0,0,1,176,120Z",
              }),
            ),
          ],
          [
            "light",
            De.createElement(
              De.Fragment,
              null,
              De.createElement("path", {
                d: "M225.9,58.31l-96-32a6,6,0,0,0-3.8,0l-96,32A6,6,0,0,0,26,64v80a6,6,0,0,0,12,0V72.32l38.68,12.9A62,62,0,0,0,99,174.75c-19.25,6.53-36,19.59-48,38A6,6,0,0,0,61,219.28C76.47,195.59,100.88,182,128,182s51.53,13.59,67,37.28A6,6,0,0,0,205,212.72c-12-18.38-28.73-31.44-48-38a62,62,0,0,0,22.27-89.53L225.9,69.69a6,6,0,0,0,0-11.38ZM178,120A50,50,0,1,1,88.63,89.2l37.47,12.49a6,6,0,0,0,3.8,0L167.37,89.2A49.78,49.78,0,0,1,178,120ZM128,89.68,51,64l77-25.68L205,64Z",
              }),
            ),
          ],
          [
            "regular",
            De.createElement(
              De.Fragment,
              null,
              De.createElement("path", {
                d: "M226.53,56.41l-96-32a8,8,0,0,0-5.06,0l-96,32A8,8,0,0,0,24,64v80a8,8,0,0,0,16,0V75.1L73.59,86.29a64,64,0,0,0,20.65,88.05c-18,7.06-33.56,19.83-44.94,37.29a8,8,0,1,0,13.4,8.74C77.77,197.25,101.57,184,128,184s50.23,13.25,65.3,36.37a8,8,0,0,0,13.4-8.74c-11.38-17.46-27-30.23-44.94-37.29a64,64,0,0,0,20.65-88l44.12-14.7a8,8,0,0,0,0-15.18ZM176,120A48,48,0,1,1,89.35,91.55l36.12,12a8,8,0,0,0,5.06,0l36.12-12A47.89,47.89,0,0,1,176,120ZM128,87.57,57.3,64,128,40.43,198.7,64Z",
              }),
            ),
          ],
          [
            "thin",
            De.createElement(
              De.Fragment,
              null,
              De.createElement("path", {
                d: "M225.27,60.21l-96-32a4,4,0,0,0-2.54,0l-96,32A4,4,0,0,0,28,64v80a4,4,0,0,0,8,0V69.55L79.88,84.18a60,60,0,0,0,24.54,91c-20.86,5.74-39,19.13-51.77,38.65a4,4,0,0,0,6.7,4.36C75.17,193.92,100.2,180,128,180s52.83,13.92,68.65,38.18a4,4,0,0,0,6.7-4.36c-12.72-19.52-30.91-32.91-51.77-38.65a60,60,0,0,0,24.54-91l49.15-16.39a4,4,0,0,0,0-7.58ZM180,120A52,52,0,1,1,87.93,86.86l38.8,12.93a3.95,3.95,0,0,0,2.54,0l38.8-12.93A51.85,51.85,0,0,1,180,120ZM128,91.78,44.65,64,128,36.22,211.35,64Z",
              }),
            ),
          ],
        ])));
    });
  var ke,
    vD,
    ZD = p(() => {
      ((ke = B(T(), 1)),
        (vD = new Map([
          [
            "bold",
            ke.createElement(
              ke.Fragment,
              null,
              ke.createElement("path", {
                d: "M116,36V20a12,12,0,0,1,24,0V36a12,12,0,0,1-24,0Zm80,92a68,68,0,1,1-68-68A68.07,68.07,0,0,1,196,128Zm-24,0a44,44,0,1,0-44,44A44.05,44.05,0,0,0,172,128ZM51.51,68.49a12,12,0,1,0,17-17l-12-12a12,12,0,0,0-17,17Zm0,119-12,12a12,12,0,0,0,17,17l12-12a12,12,0,1,0-17-17ZM196,72a12,12,0,0,0,8.49-3.51l12-12a12,12,0,0,0-17-17l-12,12A12,12,0,0,0,196,72Zm8.49,115.51a12,12,0,0,0-17,17l12,12a12,12,0,0,0,17-17ZM48,128a12,12,0,0,0-12-12H20a12,12,0,0,0,0,24H36A12,12,0,0,0,48,128Zm80,80a12,12,0,0,0-12,12v16a12,12,0,0,0,24,0V220A12,12,0,0,0,128,208Zm108-92H220a12,12,0,0,0,0,24h16a12,12,0,0,0,0-24Z",
              }),
            ),
          ],
          [
            "duotone",
            ke.createElement(
              ke.Fragment,
              null,
              ke.createElement("path", {
                d: "M184,128a56,56,0,1,1-56-56A56,56,0,0,1,184,128Z",
                opacity: "0.2",
              }),
              ke.createElement("path", {
                d: "M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z",
              }),
            ),
          ],
          [
            "fill",
            ke.createElement(
              ke.Fragment,
              null,
              ke.createElement("path", {
                d: "M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z",
              }),
            ),
          ],
          [
            "light",
            ke.createElement(
              ke.Fragment,
              null,
              ke.createElement("path", {
                d: "M122,40V16a6,6,0,0,1,12,0V40a6,6,0,0,1-12,0Zm68,88a62,62,0,1,1-62-62A62.07,62.07,0,0,1,190,128Zm-12,0a50,50,0,1,0-50,50A50.06,50.06,0,0,0,178,128ZM59.76,68.24a6,6,0,1,0,8.48-8.48l-16-16a6,6,0,0,0-8.48,8.48Zm0,119.52-16,16a6,6,0,1,0,8.48,8.48l16-16a6,6,0,1,0-8.48-8.48ZM192,70a6,6,0,0,0,4.24-1.76l16-16a6,6,0,0,0-8.48-8.48l-16,16A6,6,0,0,0,192,70Zm4.24,117.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48-8.48ZM46,128a6,6,0,0,0-6-6H16a6,6,0,0,0,0,12H40A6,6,0,0,0,46,128Zm82,82a6,6,0,0,0-6,6v24a6,6,0,0,0,12,0V216A6,6,0,0,0,128,210Zm112-88H216a6,6,0,0,0,0,12h24a6,6,0,0,0,0-12Z",
              }),
            ),
          ],
          [
            "regular",
            ke.createElement(
              ke.Fragment,
              null,
              ke.createElement("path", {
                d: "M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z",
              }),
            ),
          ],
          [
            "thin",
            ke.createElement(
              ke.Fragment,
              null,
              ke.createElement("path", {
                d: "M124,40V16a4,4,0,0,1,8,0V40a4,4,0,0,1-8,0Zm64,88a60,60,0,1,1-60-60A60.07,60.07,0,0,1,188,128Zm-8,0a52,52,0,1,0-52,52A52.06,52.06,0,0,0,180,128ZM61.17,66.83a4,4,0,0,0,5.66-5.66l-16-16a4,4,0,0,0-5.66,5.66Zm0,122.34-16,16a4,4,0,0,0,5.66,5.66l16-16a4,4,0,0,0-5.66-5.66ZM192,68a4,4,0,0,0,2.83-1.17l16-16a4,4,0,1,0-5.66-5.66l-16,16A4,4,0,0,0,192,68Zm2.83,121.17a4,4,0,0,0-5.66,5.66l16,16a4,4,0,0,0,5.66-5.66ZM40,124H16a4,4,0,0,0,0,8H40a4,4,0,0,0,0-8Zm88,88a4,4,0,0,0-4,4v24a4,4,0,0,0,8,0V216A4,4,0,0,0,128,212Zm112-88H216a4,4,0,0,0,0,8h24a4,4,0,0,0,0-8Z",
              }),
            ),
          ],
        ])));
    });
  var Re,
    LD,
    HD = p(() => {
      ((Re = B(T(), 1)),
        (LD = new Map([
          [
            "bold",
            Re.createElement(
              Re.Fragment,
              null,
              Re.createElement("path", {
                d: "M240,148H203.89c.07-1.33.11-2.66.11-4a76,76,0,0,0-152,0c0,1.34,0,2.67.11,4H16a12,12,0,0,0,0,24H240a12,12,0,0,0,0-24ZM76,144a52,52,0,0,1,104,0c0,1.34-.07,2.67-.17,4H76.17C76.07,146.67,76,145.34,76,144Zm144,56a12,12,0,0,1-12,12H48a12,12,0,0,1,0-24H208A12,12,0,0,1,220,200ZM12.62,92.21a12,12,0,0,1,15.17-7.59l12,4a12,12,0,1,1-7.58,22.77l-12-4A12,12,0,0,1,12.62,92.21Zm56-48.41a12,12,0,1,1,22.76-7.59l4,12A12,12,0,1,1,72.62,55.8Zm140,60a12,12,0,0,1,7.59-15.18l12-4a12,12,0,0,1,7.58,22.77l-12,4a12,12,0,0,1-15.17-7.59Zm-48-55.59,4-12a12,12,0,1,1,22.76,7.59l-4,12a12,12,0,1,1-22.76-7.59Z",
              }),
            ),
          ],
          [
            "duotone",
            Re.createElement(
              Re.Fragment,
              null,
              Re.createElement("path", {
                d: "M192,144a64.33,64.33,0,0,1-2,16H66a64,64,0,1,1,126-16Z",
                opacity: "0.2",
              }),
              Re.createElement("path", {
                d: "M240,152H199.55a73.54,73.54,0,0,0,.45-8,72,72,0,0,0-144,0,73.54,73.54,0,0,0,.45,8H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM72,144a56,56,0,1,1,111.41,8H72.59A56.13,56.13,0,0,1,72,144Zm144,56a8,8,0,0,1-8,8H48a8,8,0,0,1,0-16H208A8,8,0,0,1,216,200ZM72.84,43.58a8,8,0,0,1,14.32-7.16l8,16a8,8,0,0,1-14.32,7.16Zm-56,48.84a8,8,0,0,1,10.74-3.57l16,8a8,8,0,0,1-7.16,14.31l-16-8A8,8,0,0,1,16.84,92.42Zm192,15.16a8,8,0,0,1,3.58-10.73l16-8a8,8,0,1,1,7.16,14.31l-16,8a8,8,0,0,1-10.74-3.58Zm-48-55.16,8-16a8,8,0,0,1,14.32,7.16l-8,16a8,8,0,1,1-14.32-7.16Z",
              }),
            ),
          ],
          [
            "fill",
            Re.createElement(
              Re.Fragment,
              null,
              Re.createElement("path", {
                d: "M248,160a8,8,0,0,1-8,8H16a8,8,0,0,1,0-16H56.45a73.54,73.54,0,0,1-.45-8,72,72,0,0,1,144,0,73.54,73.54,0,0,1-.45,8H240A8,8,0,0,1,248,160Zm-40,32H48a8,8,0,0,0,0,16H208a8,8,0,0,0,0-16ZM80.84,59.58a8,8,0,0,0,14.32-7.16l-8-16a8,8,0,0,0-14.32,7.16ZM20.42,103.16l16,8a8,8,0,1,0,7.16-14.31l-16-8a8,8,0,1,0-7.16,14.31ZM216,112a8,8,0,0,0,3.57-.84l16-8a8,8,0,1,0-7.16-14.31l-16,8A8,8,0,0,0,216,112ZM164.42,63.16a8,8,0,0,0,10.74-3.58l8-16a8,8,0,0,0-14.32-7.16l-8,16A8,8,0,0,0,164.42,63.16Z",
              }),
            ),
          ],
          [
            "light",
            Re.createElement(
              Re.Fragment,
              null,
              Re.createElement("path", {
                d: "M240,154H197.28a70.91,70.91,0,0,0,.72-10,70,70,0,0,0-140,0,70.91,70.91,0,0,0,.72,10H16a6,6,0,0,0,0,12H240a6,6,0,0,0,0-12ZM70,144a58,58,0,1,1,115.13,10H70.87A58.63,58.63,0,0,1,70,144Zm144,56a6,6,0,0,1-6,6H48a6,6,0,0,1,0-12H208A6,6,0,0,1,214,200ZM74.63,42.69a6,6,0,0,1,10.74-5.37l8,16a6,6,0,0,1-10.74,5.36Zm-56,50.63a6,6,0,0,1,8.05-2.69l16,8a6,6,0,0,1-5.36,10.74l-16-8A6,6,0,0,1,18.63,93.32Zm192,13.36a6,6,0,0,1,2.69-8.05l16-8a6,6,0,1,1,5.36,10.74l-16,8a6,6,0,0,1-8.05-2.69Zm-48-53.36,8-16a6,6,0,0,1,10.74,5.37l-8,16a6,6,0,1,1-10.74-5.36Z",
              }),
            ),
          ],
          [
            "regular",
            Re.createElement(
              Re.Fragment,
              null,
              Re.createElement("path", {
                d: "M240,152H199.55a73.54,73.54,0,0,0,.45-8,72,72,0,0,0-144,0,73.54,73.54,0,0,0,.45,8H16a8,8,0,0,0,0,16H240a8,8,0,0,0,0-16ZM72,144a56,56,0,1,1,111.41,8H72.59A56.13,56.13,0,0,1,72,144Zm144,56a8,8,0,0,1-8,8H48a8,8,0,0,1,0-16H208A8,8,0,0,1,216,200ZM72.84,43.58a8,8,0,0,1,14.32-7.16l8,16a8,8,0,0,1-14.32,7.16Zm-56,48.84a8,8,0,0,1,10.74-3.57l16,8a8,8,0,0,1-7.16,14.31l-16-8A8,8,0,0,1,16.84,92.42Zm192,15.16a8,8,0,0,1,3.58-10.73l16-8a8,8,0,1,1,7.16,14.31l-16,8a8,8,0,0,1-10.74-3.58Zm-48-55.16,8-16a8,8,0,0,1,14.32,7.16l-8,16a8,8,0,1,1-14.32-7.16Z",
              }),
            ),
          ],
          [
            "thin",
            Re.createElement(
              Re.Fragment,
              null,
              Re.createElement("path", {
                d: "M240,156H194.94A68,68,0,1,0,60,144a68.73,68.73,0,0,0,1.06,12H16a4,4,0,0,0,0,8H240a4,4,0,0,0,0-8ZM68,144a60,60,0,1,1,118.79,12H69.21A60.16,60.16,0,0,1,68,144Zm144,56a4,4,0,0,1-4,4H48a4,4,0,0,1,0-8H208A4,4,0,0,1,212,200ZM76.42,41.79a4,4,0,0,1,7.16-3.58l8,16a4,4,0,0,1-7.16,3.58Zm-56,52.42a4,4,0,0,1,5.37-1.79l16,8a4,4,0,0,1-3.58,7.16l-16-8A4,4,0,0,1,20.42,94.21Zm192,11.58a4,4,0,0,1,1.79-5.37l16-8a4,4,0,1,1,3.58,7.16l-16,8a4,4,0,0,1-5.37-1.79Zm-48-51.58,8-16a4,4,0,1,1,7.16,3.58l-8,16a4,4,0,0,1-7.16-3.58Z",
              }),
            ),
          ],
        ])));
    });
  var Fe,
    WD,
    JD = p(() => {
      ((Fe = B(T(), 1)),
        (WD = new Map([
          [
            "bold",
            Fe.createElement(
              Fe.Fragment,
              null,
              Fe.createElement("path", {
                d: "M90.86,50.89a12,12,0,0,0-21.72,0l-64,136a12,12,0,0,0,21.71,10.22L42.44,164h75.12l15.58,33.11a12,12,0,0,0,21.72-10.22ZM53.74,140,80,84.18,106.27,140ZM200,84c-13.85,0-24.77,3.86-32.45,11.48a12,12,0,1,0,16.9,17c3-3,8.26-4.52,15.55-4.52,11,0,20,7.18,20,16v4.39A47.28,47.28,0,0,0,200,124c-24.26,0-44,17.94-44,40s19.74,40,44,40a47.18,47.18,0,0,0,22-5.38A12,12,0,0,0,244,192V124C244,101.94,224.26,84,200,84Zm0,96c-11,0-20-7.18-20-16s9-16,20-16,20,7.18,20,16S211,180,200,180Z",
              }),
            ),
          ],
          [
            "duotone",
            Fe.createElement(
              Fe.Fragment,
              null,
              Fe.createElement("path", {
                d: "M232,164c0,15.46-14.33,28-32,28s-32-12.54-32-28,14.33-28,32-28S232,148.54,232,164ZM34.82,152h90.36L80,56Z",
                opacity: "0.2",
              }),
              Fe.createElement("path", {
                d: "M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z",
              }),
            ),
          ],
          [
            "fill",
            Fe.createElement(
              Fe.Fragment,
              null,
              Fe.createElement("path", {
                d: "M200,156c0,6.5-7.33,12-16,12s-16-5.5-16-12,7.33-12,16-12S200,149.5,200,156ZM232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56ZM143.37,172.88l-44-104a8,8,0,0,0-14.74,0l-44,104a8,8,0,0,0,14.74,6.24L66.84,152h50.32l11.47,27.12a8,8,0,0,0,14.74-6.24ZM216,124c0-15.44-14.36-28-32-28a34.86,34.86,0,0,0-20.78,6.68,8,8,0,0,0,9.56,12.83A18.84,18.84,0,0,1,184,112c8.56,0,15.8,5.36,16,11.76v8A35.24,35.24,0,0,0,184,128c-17.64,0-32,12.56-32,28s14.36,28,32,28a35.13,35.13,0,0,0,16.93-4.26A8,8,0,0,0,216,176ZM73.61,136h36.78L92,92.53Z",
              }),
            ),
          ],
          [
            "light",
            Fe.createElement(
              Fe.Fragment,
              null,
              Fe.createElement("path", {
                d: "M85.43,53.45a6,6,0,0,0-10.86,0l-64,136a6,6,0,1,0,10.86,5.11L38.63,158h82.74l17.2,36.55a6,6,0,1,0,10.86-5.11ZM44.28,146,80,70.09,115.72,146ZM200,98c-12.21,0-21.71,3.28-28.23,9.74a6,6,0,0,0,8.46,8.52c4.18-4.15,10.84-6.26,19.77-6.26,14.34,0,26,9.87,26,22v7.24A40.36,40.36,0,0,0,200,130c-20.95,0-38,15.25-38,34s17.05,34,38,34a40.36,40.36,0,0,0,26-9.24V192a6,6,0,0,0,12,0V132C238,113.25,221,98,200,98Zm0,88c-14.34,0-26-9.87-26-22s11.66-22,26-22,26,9.87,26,22S214.34,186,200,186Z",
              }),
            ),
          ],
          [
            "regular",
            Fe.createElement(
              Fe.Fragment,
              null,
              Fe.createElement("path", {
                d: "M87.24,52.59a8,8,0,0,0-14.48,0l-64,136a8,8,0,1,0,14.48,6.81L39.9,160h80.2l16.66,35.4a8,8,0,1,0,14.48-6.81ZM47.43,144,80,74.79,112.57,144ZM200,96c-12.76,0-22.73,3.47-29.63,10.32a8,8,0,0,0,11.26,11.36c3.8-3.77,10-5.68,18.37-5.68,13.23,0,24,9,24,20v3.22A42.76,42.76,0,0,0,200,128c-22.06,0-40,16.15-40,36s17.94,36,40,36a42.73,42.73,0,0,0,24-7.25,8,8,0,0,0,16-.75V132C240,112.15,222.06,96,200,96Zm0,88c-13.23,0-24-9-24-20s10.77-20,24-20,24,9,24,20S213.23,184,200,184Z",
              }),
            ),
          ],
          [
            "thin",
            Fe.createElement(
              Fe.Fragment,
              null,
              Fe.createElement("path", {
                d: "M83.62,54.3a4,4,0,0,0-7.24,0l-64,136a4,4,0,0,0,7.24,3.4L37.36,156h85.28l17.74,37.7a4,4,0,1,0,7.24-3.4ZM41.13,148,80,65.39,118.87,148ZM200,100c-11.67,0-20.69,3.08-26.82,9.16a4,4,0,1,0,5.64,5.68c4.57-4.54,11.7-6.84,21.18-6.84,15.44,0,28,10.77,28,24v11.92A37.78,37.78,0,0,0,200,132c-19.85,0-36,14.35-36,32s16.15,32,36,32a37.78,37.78,0,0,0,28-11.92V192a4,4,0,0,0,8,0V132C236,114.36,219.85,100,200,100Zm0,88c-15.44,0-28-10.77-28-24s12.56-24,28-24,28,10.77,28,24S215.44,188,200,188Z",
              }),
            ),
          ],
        ])));
    });
  var we,
    zD,
    PD = p(() => {
      ((we = B(T(), 1)),
        (zD = new Map([
          [
            "bold",
            we.createElement(
              we.Fragment,
              null,
              we.createElement("path", {
                d: "M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20ZM79.57,196.57a60,60,0,0,1,96.86,0,83.72,83.72,0,0,1-96.86,0ZM100,120a28,28,0,1,1,28,28A28,28,0,0,1,100,120ZM194,179.94a83.48,83.48,0,0,0-29-23.42,52,52,0,1,0-74,0,83.48,83.48,0,0,0-29,23.42,84,84,0,1,1,131.9,0Z",
              }),
            ),
          ],
          [
            "duotone",
            we.createElement(
              we.Fragment,
              null,
              we.createElement("path", {
                d: "M224,128a95.76,95.76,0,0,1-31.8,71.37A72,72,0,0,0,128,160a40,40,0,1,0-40-40,40,40,0,0,0,40,40,72,72,0,0,0-64.2,39.37h0A96,96,0,1,1,224,128Z",
                opacity: "0.2",
              }),
              we.createElement("path", {
                d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z",
              }),
            ),
          ],
          [
            "fill",
            we.createElement(
              we.Fragment,
              null,
              we.createElement("path", {
                d: "M172,120a44,44,0,1,1-44-44A44.05,44.05,0,0,1,172,120Zm60,8A104,104,0,1,1,128,24,104.11,104.11,0,0,1,232,128Zm-16,0a88.09,88.09,0,0,0-91.47-87.93C77.43,41.89,39.87,81.12,40,128.25a87.65,87.65,0,0,0,22.24,58.16A79.71,79.71,0,0,1,84,165.1a4,4,0,0,1,4.83.32,59.83,59.83,0,0,0,78.28,0,4,4,0,0,1,4.83-.32,79.71,79.71,0,0,1,21.79,21.31A87.62,87.62,0,0,0,216,128Z",
              }),
            ),
          ],
          [
            "light",
            we.createElement(
              we.Fragment,
              null,
              we.createElement("path", {
                d: "M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26ZM71.44,198a66,66,0,0,1,113.12,0,89.8,89.8,0,0,1-113.12,0ZM94,120a34,34,0,1,1,34,34A34,34,0,0,1,94,120Zm99.51,69.64a77.53,77.53,0,0,0-40-31.38,46,46,0,1,0-51,0,77.53,77.53,0,0,0-40,31.38,90,90,0,1,1,131,0Z",
              }),
            ),
          ],
          [
            "regular",
            we.createElement(
              we.Fragment,
              null,
              we.createElement("path", {
                d: "M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z",
              }),
            ),
          ],
          [
            "thin",
            we.createElement(
              we.Fragment,
              null,
              we.createElement("path", {
                d: "M128,28A100,100,0,1,0,228,128,100.11,100.11,0,0,0,128,28ZM68.87,198.42a68,68,0,0,1,118.26,0,91.8,91.8,0,0,1-118.26,0Zm124.3-5.55a75.61,75.61,0,0,0-44.51-34,44,44,0,1,0-41.32,0,75.61,75.61,0,0,0-44.51,34,92,92,0,1,1,130.34,0ZM128,156a36,36,0,1,1,36-36A36,36,0,0,1,128,156Z",
              }),
            ),
          ],
        ])));
    });
  var Ne,
    XD,
    _D = p(() => {
      ((Ne = B(T(), 1)),
        (XD = new Map([
          [
            "bold",
            Ne.createElement(
              Ne.Fragment,
              null,
              Ne.createElement("path", {
                d: "M164.38,181.1a52,52,0,1,0-72.76,0,75.89,75.89,0,0,0-30,28.89,12,12,0,0,0,20.78,12,53,53,0,0,1,91.22,0,12,12,0,1,0,20.78-12A75.89,75.89,0,0,0,164.38,181.1ZM100,144a28,28,0,1,1,28,28A28,28,0,0,1,100,144Zm147.21,9.59a12,12,0,0,1-16.81-2.39c-8.33-11.09-19.85-19.59-29.33-21.64a12,12,0,0,1-1.82-22.91,20,20,0,1,0-24.78-28.3,12,12,0,1,1-21-11.6,44,44,0,1,1,73.28,48.35,92.18,92.18,0,0,1,22.85,21.69A12,12,0,0,1,247.21,153.59Zm-192.28-24c-9.48,2.05-21,10.55-29.33,21.65A12,12,0,0,1,6.41,136.79,92.37,92.37,0,0,1,29.26,115.1a44,44,0,1,1,73.28-48.35,12,12,0,1,1-21,11.6,20,20,0,1,0-24.78,28.3,12,12,0,0,1-1.82,22.91Z",
              }),
            ),
          ],
          [
            "duotone",
            Ne.createElement(
              Ne.Fragment,
              null,
              Ne.createElement("path", {
                d: "M168,144a40,40,0,1,1-40-40A40,40,0,0,1,168,144ZM64,56A32,32,0,1,0,96,88,32,32,0,0,0,64,56Zm128,0a32,32,0,1,0,32,32A32,32,0,0,0,192,56Z",
                opacity: "0.2",
              }),
              Ne.createElement("path", {
                d: "M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1,0-16,24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.85,8,57,57,0,0,0-98.15,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z",
              }),
            ),
          ],
          [
            "fill",
            Ne.createElement(
              Ne.Fragment,
              null,
              Ne.createElement("path", {
                d: "M64.12,147.8a4,4,0,0,1-4,4.2H16a8,8,0,0,1-7.8-6.17,8.35,8.35,0,0,1,1.62-6.93A67.79,67.79,0,0,1,37,117.51a40,40,0,1,1,66.46-35.8,3.94,3.94,0,0,1-2.27,4.18A64.08,64.08,0,0,0,64,144C64,145.28,64,146.54,64.12,147.8Zm182-8.91A67.76,67.76,0,0,0,219,117.51a40,40,0,1,0-66.46-35.8,3.94,3.94,0,0,0,2.27,4.18A64.08,64.08,0,0,1,192,144c0,1.28,0,2.54-.12,3.8a4,4,0,0,0,4,4.2H240a8,8,0,0,0,7.8-6.17A8.33,8.33,0,0,0,246.17,138.89Zm-89,43.18a48,48,0,1,0-58.37,0A72.13,72.13,0,0,0,65.07,212,8,8,0,0,0,72,224H184a8,8,0,0,0,6.93-12A72.15,72.15,0,0,0,157.19,182.07Z",
              }),
            ),
          ],
          [
            "light",
            Ne.createElement(
              Ne.Fragment,
              null,
              Ne.createElement("path", {
                d: "M243.6,148.8a6,6,0,0,1-8.4-1.2A53.58,53.58,0,0,0,192,126a6,6,0,0,1,0-12,26,26,0,1,0-25.18-32.5,6,6,0,0,1-11.62-3,38,38,0,1,1,59.91,39.63A65.69,65.69,0,0,1,244.8,140.4,6,6,0,0,1,243.6,148.8ZM189.19,213a6,6,0,0,1-2.19,8.2,5.9,5.9,0,0,1-3,.81,6,6,0,0,1-5.2-3,59,59,0,0,0-101.62,0,6,6,0,1,1-10.38-6A70.1,70.1,0,0,1,103,182.55a46,46,0,1,1,50.1,0A70.1,70.1,0,0,1,189.19,213ZM128,178a34,34,0,1,0-34-34A34,34,0,0,0,128,178ZM70,120a6,6,0,0,0-6-6A26,26,0,1,1,89.18,81.49a6,6,0,1,0,11.62-3,38,38,0,1,0-59.91,39.63A65.69,65.69,0,0,0,11.2,140.4a6,6,0,1,0,9.6,7.2A53.58,53.58,0,0,1,64,126,6,6,0,0,0,70,120Z",
              }),
            ),
          ],
          [
            "regular",
            Ne.createElement(
              Ne.Fragment,
              null,
              Ne.createElement("path", {
                d: "M244.8,150.4a8,8,0,0,1-11.2-1.6A51.6,51.6,0,0,0,192,128a8,8,0,0,1-7.37-4.89,8,8,0,0,1,0-6.22A8,8,0,0,1,192,112a24,24,0,1,0-23.24-30,8,8,0,1,1-15.5-4A40,40,0,1,1,219,117.51a67.94,67.94,0,0,1,27.43,21.68A8,8,0,0,1,244.8,150.4ZM190.92,212a8,8,0,1,1-13.84,8,57,57,0,0,0-98.16,0,8,8,0,1,1-13.84-8,72.06,72.06,0,0,1,33.74-29.92,48,48,0,1,1,58.36,0A72.06,72.06,0,0,1,190.92,212ZM128,176a32,32,0,1,0-32-32A32,32,0,0,0,128,176ZM72,120a8,8,0,0,0-8-8A24,24,0,1,1,87.24,82a8,8,0,1,0,15.5-4A40,40,0,1,0,37,117.51,67.94,67.94,0,0,0,9.6,139.19a8,8,0,1,0,12.8,9.61A51.6,51.6,0,0,1,64,128,8,8,0,0,0,72,120Z",
              }),
            ),
          ],
          [
            "thin",
            Ne.createElement(
              Ne.Fragment,
              null,
              Ne.createElement("path", {
                d: "M237,147.44a4,4,0,0,1-5.48-1.4c-8.33-14-20.93-22-34.56-22a4,4,0,0,1-1.2-.2,36.76,36.76,0,0,1-3.8.2,4,4,0,0,1,0-8,28,28,0,1,0-27.12-35,4,4,0,0,1-7.75-2,36,36,0,1,1,54,39.48c10.81,3.85,20.51,12,27.31,23.48A4,4,0,0,1,237,147.44ZM187.46,214a4,4,0,0,1-1.46,5.46,3.93,3.93,0,0,1-2,.54,4,4,0,0,1-3.46-2,61,61,0,0,0-105.08,0,4,4,0,0,1-6.92-4,68.35,68.35,0,0,1,39.19-31,44,44,0,1,1,40.54,0A68.35,68.35,0,0,1,187.46,214ZM128,180a36,36,0,1,0-36-36A36,36,0,0,0,128,180ZM64,116A28,28,0,1,1,91.12,81a4,4,0,0,0,7.75-2A36,36,0,1,0,45.3,118.75,63.55,63.55,0,0,0,12.8,141.6a4,4,0,0,0,6.4,4.8A55.55,55.55,0,0,1,64,124a4,4,0,0,0,0-8Z",
              }),
            ),
          ],
        ])));
    });
  var Ke,
    $D,
    ak = p(() => {
      ((Ke = B(T(), 1)),
        ($D = new Map([
          [
            "bold",
            Ke.createElement(
              Ke.Fragment,
              null,
              Ke.createElement("path", {
                d: "M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z",
              }),
            ),
          ],
          [
            "duotone",
            Ke.createElement(
              Ke.Fragment,
              null,
              Ke.createElement("path", {
                d: "M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z",
                opacity: "0.2",
              }),
              Ke.createElement("path", {
                d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z",
              }),
            ),
          ],
          [
            "fill",
            Ke.createElement(
              Ke.Fragment,
              null,
              Ke.createElement("path", {
                d: "M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z",
              }),
            ),
          ],
          [
            "light",
            Ke.createElement(
              Ke.Fragment,
              null,
              Ke.createElement("path", {
                d: "M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z",
              }),
            ),
          ],
          [
            "regular",
            Ke.createElement(
              Ke.Fragment,
              null,
              Ke.createElement("path", {
                d: "M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z",
              }),
            ),
          ],
          [
            "thin",
            Ke.createElement(
              Ke.Fragment,
              null,
              Ke.createElement("path", {
                d: "M202.83,197.17a4,4,0,0,1-5.66,5.66L128,133.66,58.83,202.83a4,4,0,0,1-5.66-5.66L122.34,128,53.17,58.83a4,4,0,0,1,5.66-5.66L128,122.34l69.17-69.17a4,4,0,1,1,5.66,5.66L133.66,128Z",
              }),
            ),
          ],
        ])));
    });
  var ek,
    tk,
    ok = p(() => {
      ((ek = B(T(), 1)),
        (tk = (0, ek.createContext)({
          color: "currentColor",
          size: "1em",
          weight: "regular",
          mirrored: !1,
        })));
    });
  var Dn,
    F,
    _ = p(() => {
      Dn = B(T(), 1);
      ok();
      F = Dn.forwardRef((a, e) => {
        let {
            alt: t,
            color: o,
            size: A,
            weight: i,
            mirrored: n,
            children: r,
            weights: s,
            ...l
          } = a,
          {
            color: m = "currentColor",
            size: f,
            weight: c = "regular",
            mirrored: h = !1,
            ...S
          } = Dn.useContext(tk);
        return Dn.createElement(
          "svg",
          {
            ref: e,
            xmlns: "http://www.w3.org/2000/svg",
            width: A ?? f,
            height: A ?? f,
            fill: o ?? m,
            viewBox: "0 0 256 256",
            transform: n || h ? "scale(-1, 1)" : void 0,
            ...S,
            ...l,
          },
          !!t && Dn.createElement("title", null, t),
          r,
          s.get(i ?? c),
        );
      });
      F.displayName = "IconBase";
    });
  var Ru,
    Jd,
    zd,
    Ak = p(() => {
      Ru = B(T(), 1);
      _();
      wT();
      Jd = Ru.forwardRef((a, e) =>
        Ru.createElement(F, { ref: e, ...a, weights: FT }),
      );
      Jd.displayName = "ArrowLeftIcon";
      zd = Jd;
    });
  var Fu,
    Pd,
    Sc,
    ik = p(() => {
      Fu = B(T(), 1);
      _();
      KT();
      Pd = Fu.forwardRef((a, e) =>
        Fu.createElement(F, { ref: e, ...a, weights: NT }),
      );
      Pd.displayName = "ArrowRightIcon";
      Sc = Pd;
    });
  var wu,
    Xd,
    Nu,
    nk = p(() => {
      wu = B(T(), 1);
      _();
      YT();
      Xd = wu.forwardRef((a, e) =>
        wu.createElement(F, { ref: e, ...a, weights: xT }),
      );
      Xd.displayName = "ArrowUpRightIcon";
      Nu = Xd;
    });
  var Ku,
    _d,
    qc,
    rk = p(() => {
      Ku = B(T(), 1);
      _();
      bT();
      _d = Ku.forwardRef((a, e) =>
        Ku.createElement(F, { ref: e, ...a, weights: GT }),
      );
      _d.displayName = "BellIcon";
      qc = _d;
    });
  var xu,
    $d,
    a6,
    sk = p(() => {
      xu = B(T(), 1);
      _();
      jT();
      $d = xu.forwardRef((a, e) =>
        xu.createElement(F, { ref: e, ...a, weights: OT }),
      );
      $d.displayName = "BookBookmarkIcon";
      a6 = $d;
    });
  var Yu,
    e6,
    Gu,
    lk = p(() => {
      Yu = B(T(), 1);
      _();
      ZT();
      e6 = Yu.forwardRef((a, e) =>
        Yu.createElement(F, { ref: e, ...a, weights: vT }),
      );
      e6.displayName = "BookmarkSimpleIcon";
      Gu = e6;
    });
  var bu,
    t6,
    o6,
    ck = p(() => {
      bu = B(T(), 1);
      _();
      HT();
      t6 = bu.forwardRef((a, e) =>
        bu.createElement(F, { ref: e, ...a, weights: LT }),
      );
      t6.displayName = "CalculatorIcon";
      o6 = t6;
    });
  var Ou,
    A6,
    i6,
    mk = p(() => {
      Ou = B(T(), 1);
      _();
      JT();
      A6 = Ou.forwardRef((a, e) =>
        Ou.createElement(F, { ref: e, ...a, weights: WT }),
      );
      A6.displayName = "CalendarBlankIcon";
      i6 = A6;
    });
  var ju,
    n6,
    vu,
    uk = p(() => {
      ju = B(T(), 1);
      _();
      PT();
      n6 = ju.forwardRef((a, e) =>
        ju.createElement(F, { ref: e, ...a, weights: zT }),
      );
      n6.displayName = "CaretDownIcon";
      vu = n6;
    });
  var Zu,
    r6,
    s6,
    pk = p(() => {
      Zu = B(T(), 1);
      _();
      _T();
      r6 = Zu.forwardRef((a, e) =>
        Zu.createElement(F, { ref: e, ...a, weights: XT }),
      );
      r6.displayName = "CaretLeftIcon";
      s6 = r6;
    });
  var Lu,
    l6,
    Cc,
    fk = p(() => {
      Lu = B(T(), 1);
      _();
      aD();
      l6 = Lu.forwardRef((a, e) =>
        Lu.createElement(F, { ref: e, ...a, weights: $T }),
      );
      l6.displayName = "CaretRightIcon";
      Cc = l6;
    });
  var Hu,
    c6,
    m6,
    hk = p(() => {
      Hu = B(T(), 1);
      _();
      tD();
      c6 = Hu.forwardRef((a, e) =>
        Hu.createElement(F, { ref: e, ...a, weights: eD }),
      );
      c6.displayName = "ChartBarIcon";
      m6 = c6;
    });
  var Wu,
    u6,
    p6,
    gk = p(() => {
      Wu = B(T(), 1);
      _();
      AD();
      u6 = Wu.forwardRef((a, e) =>
        Wu.createElement(F, { ref: e, ...a, weights: oD }),
      );
      u6.displayName = "ChatCircleTextIcon";
      p6 = u6;
    });
  var Ju,
    f6,
    h6,
    Ik = p(() => {
      Ju = B(T(), 1);
      _();
      nD();
      f6 = Ju.forwardRef((a, e) =>
        Ju.createElement(F, { ref: e, ...a, weights: iD }),
      );
      f6.displayName = "ChatsCircleIcon";
      h6 = f6;
    });
  var zu,
    g6,
    Pu,
    dk = p(() => {
      zu = B(T(), 1);
      _();
      sD();
      g6 = zu.forwardRef((a, e) =>
        zu.createElement(F, { ref: e, ...a, weights: rD }),
      );
      g6.displayName = "CheckIcon";
      Pu = g6;
    });
  var Xu,
    I6,
    d6,
    Vk = p(() => {
      Xu = B(T(), 1);
      _();
      cD();
      I6 = Xu.forwardRef((a, e) =>
        Xu.createElement(F, { ref: e, ...a, weights: lD }),
      );
      I6.displayName = "ClockIcon";
      d6 = I6;
    });
  var _u,
    V6,
    $u,
    Ek = p(() => {
      _u = B(T(), 1);
      _();
      uD();
      V6 = _u.forwardRef((a, e) =>
        _u.createElement(F, { ref: e, ...a, weights: mD }),
      );
      V6.displayName = "DotsThreeIcon";
      $u = V6;
    });
  var ap,
    E6,
    ep,
    Sk = p(() => {
      ap = B(T(), 1);
      _();
      fD();
      E6 = ap.forwardRef((a, e) =>
        ap.createElement(F, { ref: e, ...a, weights: pD }),
      );
      E6.displayName = "EnvelopeSimpleIcon";
      ep = E6;
    });
  var tp,
    S6,
    q6,
    qk = p(() => {
      tp = B(T(), 1);
      _();
      gD();
      S6 = tp.forwardRef((a, e) =>
        tp.createElement(F, { ref: e, ...a, weights: hD }),
      );
      S6.displayName = "FlowerLotusIcon";
      q6 = S6;
    });
  var op,
    C6,
    Ap,
    Ck = p(() => {
      op = B(T(), 1);
      _();
      dD();
      C6 = op.forwardRef((a, e) =>
        op.createElement(F, { ref: e, ...a, weights: ID }),
      );
      C6.displayName = "GraduationCapIcon";
      Ap = C6;
    });
  var ip,
    M6,
    y6,
    Mk = p(() => {
      ip = B(T(), 1);
      _();
      ED();
      M6 = ip.forwardRef((a, e) =>
        ip.createElement(F, { ref: e, ...a, weights: VD }),
      );
      M6.displayName = "HandsPrayingIcon";
      y6 = M6;
    });
  var np,
    Q6,
    U6,
    yk = p(() => {
      np = B(T(), 1);
      _();
      qD();
      Q6 = np.forwardRef((a, e) =>
        np.createElement(F, { ref: e, ...a, weights: SD }),
      );
      Q6.displayName = "HeartIcon";
      U6 = Q6;
    });
  var rp,
    B6,
    T6,
    Qk = p(() => {
      rp = B(T(), 1);
      _();
      MD();
      B6 = rp.forwardRef((a, e) =>
        rp.createElement(F, { ref: e, ...a, weights: CD }),
      );
      B6.displayName = "MapPinIcon";
      T6 = B6;
    });
  var sp,
    D6,
    k6,
    Uk = p(() => {
      sp = B(T(), 1);
      _();
      QD();
      D6 = sp.forwardRef((a, e) =>
        sp.createElement(F, { ref: e, ...a, weights: yD }),
      );
      D6.displayName = "MoonIcon";
      k6 = D6;
    });
  var lp,
    R6,
    F6,
    Bk = p(() => {
      lp = B(T(), 1);
      _();
      BD();
      R6 = lp.forwardRef((a, e) =>
        lp.createElement(F, { ref: e, ...a, weights: UD }),
      );
      R6.displayName = "NavigationArrowIcon";
      F6 = R6;
    });
  var cp,
    w6,
    Mc,
    Tk = p(() => {
      cp = B(T(), 1);
      _();
      DD();
      w6 = cp.forwardRef((a, e) =>
        cp.createElement(F, { ref: e, ...a, weights: TD }),
      );
      w6.displayName = "PauseIcon";
      Mc = w6;
    });
  var mp,
    N6,
    K6,
    Dk = p(() => {
      mp = B(T(), 1);
      _();
      RD();
      N6 = mp.forwardRef((a, e) =>
        mp.createElement(F, { ref: e, ...a, weights: kD }),
      );
      N6.displayName = "PhoneIcon";
      K6 = N6;
    });
  var up,
    x6,
    us,
    kk = p(() => {
      up = B(T(), 1);
      _();
      wD();
      x6 = up.forwardRef((a, e) =>
        up.createElement(F, { ref: e, ...a, weights: FD }),
      );
      x6.displayName = "PlayIcon";
      us = x6;
    });
  var pp,
    Y6,
    G6,
    Rk = p(() => {
      pp = B(T(), 1);
      _();
      KD();
      Y6 = pp.forwardRef((a, e) =>
        pp.createElement(F, { ref: e, ...a, weights: ND }),
      );
      Y6.displayName = "QuestionIcon";
      G6 = Y6;
    });
  var fp,
    b6,
    O6,
    Fk = p(() => {
      fp = B(T(), 1);
      _();
      YD();
      b6 = fp.forwardRef((a, e) =>
        fp.createElement(F, { ref: e, ...a, weights: xD }),
      );
      b6.displayName = "SlidersHorizontalIcon";
      O6 = b6;
    });
  var hp,
    j6,
    v6,
    wk = p(() => {
      hp = B(T(), 1);
      _();
      bD();
      j6 = hp.forwardRef((a, e) =>
        hp.createElement(F, { ref: e, ...a, weights: GD }),
      );
      j6.displayName = "StarFourIcon";
      v6 = j6;
    });
  var gp,
    Z6,
    L6,
    Nk = p(() => {
      gp = B(T(), 1);
      _();
      jD();
      Z6 = gp.forwardRef((a, e) =>
        gp.createElement(F, { ref: e, ...a, weights: OD }),
      );
      Z6.displayName = "StudentIcon";
      L6 = Z6;
    });
  var Ip,
    H6,
    W6,
    Kk = p(() => {
      Ip = B(T(), 1);
      _();
      ZD();
      H6 = Ip.forwardRef((a, e) =>
        Ip.createElement(F, { ref: e, ...a, weights: vD }),
      );
      H6.displayName = "SunIcon";
      W6 = H6;
    });
  var dp,
    J6,
    z6,
    xk = p(() => {
      dp = B(T(), 1);
      _();
      HD();
      J6 = dp.forwardRef((a, e) =>
        dp.createElement(F, { ref: e, ...a, weights: LD }),
      );
      J6.displayName = "SunHorizonIcon";
      z6 = J6;
    });
  var Vp,
    P6,
    X6,
    Yk = p(() => {
      Vp = B(T(), 1);
      _();
      JD();
      P6 = Vp.forwardRef((a, e) =>
        Vp.createElement(F, { ref: e, ...a, weights: WD }),
      );
      P6.displayName = "TextAaIcon";
      X6 = P6;
    });
  var Ep,
    _6,
    $6,
    Gk = p(() => {
      Ep = B(T(), 1);
      _();
      PD();
      _6 = Ep.forwardRef((a, e) =>
        Ep.createElement(F, { ref: e, ...a, weights: zD }),
      );
      _6.displayName = "UserCircleIcon";
      $6 = _6;
    });
  var Sp,
    aV,
    qp,
    bk = p(() => {
      Sp = B(T(), 1);
      _();
      _D();
      aV = Sp.forwardRef((a, e) =>
        Sp.createElement(F, { ref: e, ...a, weights: XD }),
      );
      aV.displayName = "UsersThreeIcon";
      qp = aV;
    });
  var Cp,
    eV,
    Mp,
    Ok = p(() => {
      Cp = B(T(), 1);
      _();
      ak();
      eV = Cp.forwardRef((a, e) =>
        Cp.createElement(F, { ref: e, ...a, weights: $D }),
      );
      eV.displayName = "XIcon";
      Mp = eV;
    });
  var tV = p(() => {
    Ak();
    ik();
    nk();
    rk();
    sk();
    lk();
    ck();
    mk();
    uk();
    pk();
    fk();
    hk();
    gk();
    Ik();
    dk();
    Vk();
    Ek();
    Sk();
    qk();
    Ck();
    Mk();
    yk();
    Qk();
    Uk();
    Bk();
    Tk();
    Dk();
    kk();
    Rk();
    Fk();
    wk();
    Nk();
    Kk();
    xk();
    Yk();
    Gk();
    bk();
    Ok();
  });
  var oV,
    vk,
    AV,
    Zk,
    jk = p(() => {
      ((oV = [
        "hub/v8/assets/minbar.webp",
        "hub/v8/assets/wide-hall.webp",
        "hub/v8/assets/front-hall.webp",
      ]),
        (vk = [
          "hub/v8/assets/fatihah-1.mp3",
          "hub/v8/assets/fatihah-2.mp3",
          "hub/v8/assets/fatihah-3.mp3",
          "hub/v8/assets/fatihah-4.mp3",
          "hub/v8/assets/fatihah-5.mp3",
          "hub/v8/assets/fatihah-6.mp3",
          "hub/v8/assets/fatihah-7.mp3",
        ]),
        (AV = window.ICL.events),
        (Zk = [
          [
            "\uFEFF\u0628\u0650\u0633\u0652\u0645\u0650 \u0671\u0644\u0644\u0651\u064E\u0647\u0650 \u0671\u0644\u0631\u0651\u064E\u062D\u0652\u0645\u064E\u0670\u0646\u0650 \u0671\u0644\u0631\u0651\u064E\u062D\u0650\u064A\u0645\u0650",
            "In the name of God, The Most Gracious, The Dispenser of Grace:",
          ],
          [
            "\u0671\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u0651\u064E\u0647\u0650 \u0631\u064E\u0628\u0651\u0650 \u0671\u0644\u0652\u0639\u064E\u0670\u0644\u064E\u0645\u0650\u064A\u0646\u064E",
            "All praise is due to God alone, the Sustainer of all the worlds,",
          ],
          [
            "\u0671\u0644\u0631\u0651\u064E\u062D\u0652\u0645\u064E\u0670\u0646\u0650 \u0671\u0644\u0631\u0651\u064E\u062D\u0650\u064A\u0645\u0650",
            "The Most Gracious, the Dispenser of Grace,",
          ],
          [
            "\u0645\u064E\u0670\u0644\u0650\u0643\u0650 \u064A\u064E\u0648\u0652\u0645\u0650 \u0671\u0644\u062F\u0651\u0650\u064A\u0646\u0650",
            "Lord of the Day of Judgment!",
          ],
          [
            "\u0625\u0650\u064A\u0651\u064E\u0627\u0643\u064E \u0646\u064E\u0639\u0652\u0628\u064F\u062F\u064F \u0648\u064E\u0625\u0650\u064A\u0651\u064E\u0627\u0643\u064E \u0646\u064E\u0633\u0652\u062A\u064E\u0639\u0650\u064A\u0646\u064F",
            "Thee alone do we worship; and unto Thee alone do we turn for aid.",
          ],
          [
            "\u0671\u0647\u0652\u062F\u0650\u0646\u064E\u0627 \u0671\u0644\u0635\u0651\u0650\u0631\u064E\u0670\u0637\u064E \u0671\u0644\u0652\u0645\u064F\u0633\u0652\u062A\u064E\u0642\u0650\u064A\u0645\u064E",
            "Guide us the straight way.",
          ],
          [
            "\u0635\u0650\u0631\u064E\u0670\u0637\u064E \u0671\u0644\u0651\u064E\u0630\u0650\u064A\u0646\u064E \u0623\u064E\u0646\u0652\u0639\u064E\u0645\u0652\u062A\u064E \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650\u0645\u0652 \u063A\u064E\u064A\u0652\u0631\u0650 \u0671\u0644\u0652\u0645\u064E\u063A\u0652\u0636\u064F\u0648\u0628\u0650 \u0639\u064E\u0644\u064E\u064A\u0652\u0647\u0650\u0645\u0652 \u0648\u064E\u0644\u064E\u0627 \u0671\u0644\u0636\u0651\u064E\u0627\u0653\u0644\u0651\u0650\u064A\u0646\u064E",
            "The way of those upon whom Thou hast bestowed Thy blessings, not of those who have been condemned [by Thee], nor of those who go astray!",
          ],
        ]));
    });
  var Hk,
    Lk = p(() => {
      Hk = [
        {
          id: 75,
          key: "75",
          name: "Ayat al-Kursi \xB7 Quran 2:255",
          ar: "\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0627\u0644\u0644\u0651\u064E\u0647\u0650 \u0645\u0650\u0646\u064E \u0627\u0644\u0634\u0651\u064E\u064A\u0637\u064E\u0627\u0646\u0650 \u0627\u0644\u0631\u0651\u064E\u062C\u0650\u064A\u0645\u0650 \uFD3F\u0627\u0644\u0644\u0651\u064E\u0647\u064F \u0644\u0627\u064E \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u0627\u0651\u064E \u0647\u064F\u0648\u064E \u0627\u0644\u0652\u062D\u064E\u064A\u0651\u064F \u0627\u0644\u0652\u0642\u064E\u064A\u0651\u064F\u0648\u0645\u064F \u0644\u0627\u064E \u062A\u064E\u0623\u0652\u062E\u064F\u0630\u064F\u0647\u064F \u0633\u0650\u0646\u064E\u0629\u064C \u0648\u064E\u0644\u0627\u064E \u0646\u064E\u0648\u0652\u0645\u064C \u0644\u0651\u064E\u0647\u064F \u0645\u064E\u0627 \u0641\u0650\u064A \u0627\u0644\u0633\u0651\u064E\u0645\u064E\u0648\u064E\u0627\u062A\u0650 \u0648\u064E\u0645\u064E\u0627 \u0641\u0650\u064A \u0627\u0644\u0623\u064E\u0631\u0652\u0636\u0650 \u0645\u064E\u0646 \u0630\u064E\u0627 \u0627\u0644\u0651\u064E\u0630\u0650\u064A \u064A\u064E\u0634\u0652\u0641\u064E\u0639\u064F \u0639\u0650\u0646\u0652\u062F\u064E\u0647\u064F \u0625\u0650\u0644\u0627\u0651\u064E \u0628\u0650\u0625\u0650\u0630\u0652\u0646\u0650\u0647\u0650 \u064A\u064E\u0639\u0652\u0644\u064E\u0645\u064F \u0645\u064E\u0627 \u0628\u064E\u064A\u0652\u0646\u064E \u0623\u064E\u064A\u0652\u062F\u0650\u064A\u0647\u0650\u0645\u0652 \u0648\u064E\u0645\u064E\u0627 \u062E\u064E\u0644\u0652\u0641\u064E\u0647\u064F\u0645\u0652 \u0648\u064E\u0644\u0627\u064E \u064A\u064F\u062D\u0650\u064A\u0637\u064F\u0648\u0646\u064E \u0628\u0650\u0634\u064E\u064A\u0652\u0621\u064D \u0645\u0651\u0650\u0646\u0652 \u0639\u0650\u0644\u0652\u0645\u0650\u0647\u0650 \u0625\u0650\u0644\u0627\u0651\u064E \u0628\u0650\u0645\u064E\u0627 \u0634\u064E\u0627\u0621 \u0648\u064E\u0633\u0650\u0639\u064E \u0643\u064F\u0631\u0652\u0633\u0650\u064A\u0651\u064F\u0647\u064F \u0627\u0644\u0633\u0651\u064E\u0645\u064E\u0648\u064E\u0627\u062A\u0650 \u0648\u064E\u0627\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u064E \u0648\u064E\u0644\u0627\u064E \u064A\u064E\u0624\u064F\u0648\u062F\u064F\u0647\u064F \u062D\u0650\u0641\u0652\u0638\u064F\u0647\u064F\u0645\u064E\u0627 \u0648\u064E\u0647\u064F\u0648\u064E \u0627\u0644\u0652\u0639\u064E\u0644\u0650\u064A\u0651\u064F \u0627\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u064F\uFD3E.",
          total: 1,
        },
        {
          id: 76,
          key: "112",
          name: "Al-Ikhlas",
          ar: `\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0627\u0644\u0631\u064E\u0651\u062D\u0652\u0645\u064E\u0670\u0646\u0650 \u0627\u0644\u0631\u064E\u0651\u062D\u0650\u064A\u0645\u0650
\u0642\u064F\u0644\u0652 \u0647\u064F\u0648\u064E \u0627\u0644\u0644\u0651\u064E\u0647\u064F \u0623\u064E\u062D\u064E\u062F\u064C \u06DD  \u0627\u0644\u0644\u0651\u064E\u0647\u064F \u0627\u0644\u0635\u0651\u064E\u0645\u064E\u062F\u064F \u06DD  \u0644\u064E\u0645\u0652 \u064A\u064E\u0644\u0650\u062F\u0652 \u0648\u064E\u0644\u064E\u0645\u0652 \u064A\u064F\u0648\u0644\u064E\u062F\u0652 \u06DD  \u0648\u064E\u0644\u064E\u0645\u0652 \u064A\u064E\u0643\u064F\u0646 \u0644\u0651\u064E\u0647\u064F \u0643\u064F\u0641\u064F\u0648\u0627\u064B \u0623\u064E\u062D\u064E\u062F\u064C`,
          total: 3,
        },
        {
          id: 76,
          key: "113",
          name: "Al-Falaq",
          ar: `\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0627\u0644\u0631\u064E\u0651\u062D\u0652\u0645\u064E\u0670\u0646\u0650 \u0627\u0644\u0631\u064E\u0651\u062D\u0650\u064A\u0645\u0650
\u0642\u064F\u0644\u0652 \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0631\u064E\u0628\u0651\u0650 \u0627\u0644\u0652\u0641\u064E\u0644\u064E\u0642\u0650 \u06DD  \u0645\u0650\u0646 \u0634\u064E\u0631\u0651\u0650 \u0645\u064E\u0627 \u062E\u064E\u0644\u064E\u0642\u064E \u06DD  \u0648\u064E\u0645\u0650\u0646 \u0634\u064E\u0631\u0651\u0650 \u063A\u064E\u0627\u0633\u0650\u0642\u064D \u0625\u0650\u0630\u064E\u0627 \u0648\u064E\u0642\u064E\u0628\u064E \u06DD  \u0648\u064E\u0645\u0650\u0646 \u0634\u064E\u0631\u0651\u0650 \u0627\u0644\u0646\u0651\u064E\u0641\u0651\u064E\u0627\u062B\u064E\u0627\u062A\u0650 \u0641\u0650\u064A \u0627\u0644\u0652\u0639\u064F\u0642\u064E\u062F\u0650 \u06DD  \u0648\u064E\u0645\u0650\u0646 \u0634\u064E\u0631\u0651\u0650 \u062D\u064E\u0627\u0633\u0650\u062F\u064D \u0625\u0650\u0630\u064E\u0627 \u062D\u064E\u0633\u064E\u062F\u064E`,
          total: 3,
        },
        {
          id: 76,
          key: "114",
          name: "An-Nas",
          ar: `\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0627\u0644\u0631\u064E\u0651\u062D\u0652\u0645\u064E\u0670\u0646\u0650 \u0627\u0644\u0631\u064E\u0651\u062D\u0650\u064A\u0645\u0650
\u0642\u064F\u0644\u0652 \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0631\u064E\u0628\u0651\u0650 \u0627\u0644\u0646\u0651\u064E\u0627\u0633\u0650 \u06DD  \u0645\u064E\u0644\u0650\u0643\u0650 \u0627\u0644\u0646\u0651\u064E\u0627\u0633\u0650 \u06DD  \u0625\u0650\u0644\u064E\u0647\u0650 \u0627\u0644\u0646\u0651\u064E\u0627\u0633\u0650 \u06DD  \u0645\u0650\u0646 \u0634\u064E\u0631\u0651\u0650 \u0627\u0644\u0652\u0648\u064E\u0633\u0652\u0648\u064E\u0627\u0633\u0650 \u0627\u0644\u0652\u062E\u064E\u0646\u0651\u064E\u0627\u0633\u0650 \u06DD  \u0627\u0644\u0651\u064E\u0630\u0650\u064A \u064A\u064F\u0648\u064E\u0633\u0652\u0648\u0650\u0633\u064F \u0641\u0650\u064A \u0635\u064F\u062F\u064F\u0648\u0631\u0650 \u0627\u0644\u0646\u0651\u064E\u0627\u0633\u0650 \u06DD  \u0645\u0650\u0646\u064E \u0627\u0644\u0652\u062C\u0650\u0646\u0651\u064E\u0629\u0650 \u0648\u064E \u0627\u0644\u0646\u0651\u064E\u0627\u0633\u0650`,
          total: 3,
        },
        {
          id: 77,
          key: "77",
          name: "Ask for the good of the hours ahead",
          ar: "\u0623\u064E\u0635\u0652\u0628\u064E\u062D\u0652\u0646\u064E\u0627 \u0648\u064E\u0623\u064E\u0635\u0652\u0628\u064E\u062D\u064E \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0644\u0650\u0644\u0651\u064E\u0647\u0650 \u060C \u0648\u064E\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u0651\u064E\u0647\u0650\u060C \u0644\u0627\u064E \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0644\u0627\u0651\u064E \u0627\u0644\u0644\u0651\u064E\u0647\u064F \u0648\u064E\u062D\u0652\u062F\u064E\u0647\u064F \u0644\u0627\u064E \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0647\u064F\u060C \u0644\u064E\u0647\u064F \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0648\u064E\u0644\u064E\u0647\u064F \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0648\u064E\u0647\u064F\u0648\u064E \u0639\u064E\u0644\u064E\u0649 \u0643\u064F\u0644\u0651\u0650 \u0634\u064E\u064A\u0652\u0621\u064D \u0642\u064E\u062F\u0650\u064A\u0631\u064C\u060C \u0631\u064E\u0628\u0651\u0650 \u0623\u064E\u0633\u0652\u0623\u064E\u0644\u064F\u0643\u064E \u062E\u064E\u064A\u0652\u0631\u064E \u0645\u064E\u0627 \u0641\u0650\u064A \u0647\u064E\u0630\u064E\u0627 \u0627\u0644\u0652\u064A\u064E\u0648\u0652\u0645\u0650 \u0648\u064E\u062E\u064E\u064A\u0631\u064E \u0645\u064E\u0627 \u0628\u064E\u0639\u0652\u062F\u064E\u0647\u064F \u060C \u0648\u064E\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0651\u0650 \u0645\u064E\u0627 \u0641\u0650\u064A  \u0647\u064E\u0630\u064E\u0627 \u0627\u0644\u0652\u064A\u064E\u0648\u0652\u0645\u0650 \u0648\u064E\u0634\u064E\u0631\u0651\u0650 \u0645\u064E\u0627 \u0628\u064E\u0639\u0652\u062F\u064E\u0647\u064F\u060C \u0631\u064E\u0628\u0651\u0650 \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u064E \u0627\u0644\u0652\u0643\u064E\u0633\u064E\u0644\u0650 \u0648\u064E\u0633\u064F\u0648\u0621\u0650 \u0627\u0644\u0652\u0643\u0650\u0628\u064E\u0631\u0650\u060C \u0631\u064E\u0628\u0651\u0650 \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u0652 \u0639\u064E\u0630\u064E\u0627\u0628\u064D \u0641\u0650\u064A \u0627\u0644\u0646\u0651\u064E\u0627\u0631\u0650 \u0648\u064E\u0639\u064E\u0630\u064E\u0627\u0628\u064D \u0641\u0650\u064A \u0627\u0644\u0652\u0642\u064E\u0628\u0652\u0631\u0650",
          total: 1,
          night:
            "\u0623\u064E\u0645\u0652\u0633\u064E\u064A\u0652\u0646\u064E\u0627 \u0648\u064E\u0623\u064E\u0645\u0652\u0633\u064E\u0649 \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0644\u0650\u0644\u0651\u064E\u0647\u0650 \u060C \u0648\u064E\u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0644\u0650\u0644\u0651\u064E\u0647\u0650\u060C \u0644\u0627\u064E \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0644\u0627\u0651\u064E \u0627\u0644\u0644\u0651\u064E\u0647\u064F \u0648\u064E\u062D\u0652\u062F\u064E\u0647\u064F \u0644\u0627\u064E \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0647\u064F\u060C \u0644\u064E\u0647\u064F \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0648\u064E\u0644\u064E\u0647\u064F \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0648\u064E\u0647\u064F\u0648\u064E \u0639\u064E\u0644\u064E\u0649 \u0643\u064F\u0644\u0651\u0650 \u0634\u064E\u064A\u0652\u0621\u064D \u0642\u064E\u062F\u0650\u064A\u0631\u064C\u060C \u0631\u064E\u0628\u0651\u0650 \u0623\u064E\u0633\u0652\u0623\u064E\u0644\u064F\u0643\u064E \u062E\u064E\u064A\u0652\u0631\u064E \u0645\u064E\u0627 \u0641\u0650\u064A \u0647\u064E\u0630\u0650\u0647\u0650 \u0627\u0644\u0644\u064E\u0651\u064A\u0652\u0644\u064E\u0629\u0650 \u0648\u064E\u062E\u064E\u064A\u0631\u064E \u0645\u064E\u0627 \u0628\u064E\u0639\u0652\u062F\u064E\u0647\u064E\u0627 \u060C \u0648\u064E\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0651\u0650 \u0645\u064E\u0627 \u0641\u0650\u064A  \u0647\u064E\u0630\u0650\u0647\u0650 \u0627\u0644\u0644\u064E\u0651\u064A\u0652\u0644\u064E\u0629\u0650 \u0648\u064E\u0634\u064E\u0631\u0651\u0650 \u0645\u064E\u0627 \u0628\u064E\u0639\u0652\u062F\u064E\u0647\u064E\u0627\u060C \u0631\u064E\u0628\u0651\u0650 \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u064E \u0627\u0644\u0652\u0643\u064E\u0633\u064E\u0644\u0650 \u0648\u064E\u0633\u064F\u0648\u0621\u0650 \u0627\u0644\u0652\u0643\u0650\u0628\u064E\u0631\u0650\u060C \u0631\u064E\u0628\u0651\u0650 \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u0652 \u0639\u064E\u0630\u064E\u0627\u0628\u064D \u0641\u0650\u064A \u0627\u0644\u0646\u0651\u064E\u0627\u0631\u0650 \u0648\u064E\u0639\u064E\u0630\u064E\u0627\u0628\u064D \u0641\u0650\u064A \u0627\u0644\u0652\u0642\u064E\u0628\u0652\u0631\u0650",
        },
        {
          id: 78,
          key: "78",
          name: "Life, death and return to Allah",
          ar: "\u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0628\u0650\u0643\u064E \u0623\u064E\u0635\u0652\u0628\u064E\u062D\u0652\u0646\u064E\u0627\u060C \u0648\u064E\u0628\u0650\u0643\u064E \u0623\u064E\u0645\u0652\u0633\u064E\u064A\u0652\u0646\u064E\u0627 \u060C \u0648\u064E\u0628\u0650\u0643\u064E \u0646\u064E\u062D\u0652\u064A\u064E\u0627\u060C \u0648\u064E\u0628\u0650\u0643\u064E \u0646\u064E\u0645\u064F\u0648\u062A\u064F \u0648\u064E\u0625\u0650\u0644\u064E\u064A\u0652\u0643\u064E \u0627\u0644\u0646\u0651\u064F\u0634\u064F\u0648\u0631\u064F",
          total: 1,
          night:
            "\u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0628\u0650\u0643\u064E \u0623\u064E\u0645\u0652\u0633\u064E\u064A\u0652\u0646\u064E\u0627 \u0648\u064E\u0628\u0650\u0643\u064E \u0623\u064E\u0635\u0652\u0628\u064E\u062D\u0652\u0646\u064E\u0627 \u0648\u064E\u0628\u0650\u0643\u064E \u0646\u064E\u062D\u0652\u064A\u064E\u0627 \u0648\u064E\u0628\u0650\u0643\u064E \u0646\u064E\u0645\u064F\u0648\u062A\u064F \u0648\u064E\u0625\u0650\u0644\u064E\u064A\u0652\u0643\u064E \u0627\u0644\u0652\u0645\u064E\u0635\u0650\u064A\u0631\u064F.",
        },
        {
          id: 79,
          key: "79",
          name: "Sayyid al-Istighfar \xB7 Asking forgiveness",
          ar: "\u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0623\u064E\u0646\u0652\u062A\u064E \u0631\u064E\u0628\u0651\u0650\u064A \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u0627\u0651\u064E \u0623\u064E\u0646\u0652\u062A\u064E\u060C \u062E\u064E\u0644\u064E\u0642\u0652\u062A\u064E\u0646\u0650\u064A \u0648\u064E\u0623\u064E\u0646\u064E\u0627 \u0639\u064E\u0628\u0652\u062F\u064F\u0643\u064E\u060C \u0648\u064E\u0623\u064E\u0646\u064E\u0627 \u0639\u064E\u0644\u064E\u0649 \u0639\u064E\u0647\u0652\u062F\u0650\u0643\u064E \u0648\u064E\u0648\u064E\u0639\u0652\u062F\u0650\u0643\u064E \u0645\u064E\u0627 \u0627\u0633\u0652\u062A\u064E\u0637\u064E\u0639\u0652\u062A\u064F\u060C \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0651\u0650 \u0645\u064E\u0627 \u0635\u064E\u0646\u064E\u0639\u0652\u062A\u064F\u060C \u0623\u064E\u0628\u064F\u0648\u0621\u064F \u0644\u064E\u0643\u064E \u0628\u0650\u0646\u0650\u0639\u0652\u0645\u064E\u062A\u0650\u0643\u064E \u0639\u064E\u0644\u064E\u064A\u0651\u064E\u060C \u0648\u064E\u0623\u064E\u0628\u064F\u0648\u0621\u064F \u0628\u0650\u0630\u064E\u0646\u0652\u0628\u0650\u064A \u0641\u064E\u0627\u063A\u0652\u0641\u0650\u0631\u0652 \u0644\u0650\u064A \u0641\u064E\u0625\u0650\u0646\u0651\u064E\u0647\u064F \u0644\u0627\u064E \u064A\u064E\u063A\u0652\u0641\u0650\u0631\u064F \u0627\u0644\u0630\u0651\u064F\u0646\u0648\u0628\u064E \u0625\u0650\u0644\u0627\u0651\u064E \u0623\u064E\u0646\u0652\u062A\u064E",
          total: 1,
        },
        {
          id: 80,
          key: "80",
          name: "Bearing witness to faith",
          ar: "\u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0625\u0650\u0646\u0651\u0650\u064A \u0623\u064E\u0635\u0652\u0628\u064E\u062D\u0652\u062A\u064F \u0623\u064F\u0634\u0652\u0647\u0650\u062F\u064F\u0643\u064E\u060C \u0648\u064E\u0623\u064F\u0634\u0652\u0647\u0650\u062F\u064F \u062D\u064E\u0645\u064E\u0644\u064E\u0629\u064E \u0639\u064E\u0631\u0652\u0634\u0650\u0643\u064E\u060C \u0648\u064E\u0645\u064E\u0644\u0627\u064E\u0626\u0650\u0643\u064E\u062A\u0650\u0643\u064E\u060C \u0648\u064E\u062C\u064E\u0645\u0650\u064A\u0639\u064E \u062E\u064E\u0644\u0652\u0642\u0650\u0643\u064E\u060C \u0623\u064E\u0646\u0651\u064E\u0643\u064E \u0623\u064E\u0646\u0652\u062A\u064E \u0627\u0644\u0644\u0651\u064E\u0647\u064F \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u0627\u0651\u064E \u0623\u064E\u0646\u0652\u062A\u064E \u0648\u064E\u062D\u0652\u062F\u064E\u0643\u064E \u0644\u0627\u064E \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0643\u064E\u060C \u0648\u064E\u0623\u064E\u0646\u0651\u064E \u0645\u064F\u062D\u064E\u0645\u0651\u064E\u062F\u0627\u064B \u0639\u064E\u0628\u0652\u062F\u064F\u0643\u064E \u0648\u064E\u0631\u064E\u0633\u064F\u0648\u0644\u064F\u0643\u064E",
          total: 4,
          night:
            "\u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0625\u0650\u0646\u0651\u0650\u064A \u0623\u064E\u0645\u0652\u0633\u064E\u064A\u0652\u062A\u064F \u0623\u064F\u0634\u0652\u0647\u0650\u062F\u064F\u0643\u064E\u060C \u0648\u064E\u0623\u064F\u0634\u0652\u0647\u0650\u062F\u064F \u062D\u064E\u0645\u064E\u0644\u064E\u0629\u064E \u0639\u064E\u0631\u0652\u0634\u0650\u0643\u064E\u060C \u0648\u064E\u0645\u064E\u0644\u0627\u064E\u0626\u0650\u0643\u064E\u062A\u0650\u0643\u064E\u060C \u0648\u064E\u062C\u064E\u0645\u0650\u064A\u0639\u064E \u062E\u064E\u0644\u0652\u0642\u0650\u0643\u064E\u060C \u0623\u064E\u0646\u0651\u064E\u0643\u064E \u0623\u064E\u0646\u0652\u062A\u064E \u0627\u0644\u0644\u0651\u064E\u0647\u064F \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u0627\u0651\u064E \u0623\u064E\u0646\u0652\u062A\u064E \u0648\u064E\u062D\u0652\u062F\u064E\u0643\u064E \u0644\u0627\u064E \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0643\u064E\u060C \u0648\u064E\u0623\u064E\u0646\u0651\u064E \u0645\u064F\u062D\u064E\u0645\u0651\u064E\u062F\u0627\u064B \u0639\u064E\u0628\u0652\u062F\u064F\u0643\u064E \u0648\u064E\u0631\u064E\u0633\u064F\u0648\u0644\u064F\u0643\u064E",
        },
        {
          id: 81,
          key: "81",
          name: "Gratitude for every blessing",
          ar: "\u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0645\u064E\u0627 \u0623\u064E\u0635\u0652\u0628\u064E\u062D\u064E \u0628\u0650\u064A \u0645\u0650\u0646\u0652 \u0646\u0650\u0639\u0652\u0645\u064E\u0629\u064D \u0623\u064E\u0648\u0652 \u0628\u0650\u0623\u064E\u062D\u064E\u062F\u064D \u0645\u0650\u0646\u0652 \u062E\u064E\u0644\u0652\u0642\u0650\u0643\u064E \u0641\u064E\u0645\u0650\u0646\u0652\u0643\u064E \u0648\u064E\u062D\u0652\u062F\u064E\u0643\u064E \u0644\u0627\u064E \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0643\u064E\u060C \u0641\u064E\u0644\u064E\u0643\u064E \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0648\u064E\u0644\u064E\u0643\u064E \u0627\u0644\u0634\u0651\u064F\u0643\u0652\u0631\u064F",
          total: 1,
          night:
            "\u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0645\u064E\u0627 \u0623\u064E\u0645\u0652\u0633\u064E\u0649 \u0628\u0650\u064A \u0645\u0650\u0646\u0652 \u0646\u0650\u0639\u0652\u0645\u064E\u0629\u064D \u0623\u064E\u0648\u0652 \u0628\u0650\u0623\u064E\u062D\u064E\u062F\u064D \u0645\u0650\u0646\u0652 \u062E\u064E\u0644\u0652\u0642\u0650\u0643\u064E \u0641\u064E\u0645\u0650\u0646\u0652\u0643\u064E \u0648\u064E\u062D\u0652\u062F\u064E\u0643\u064E \u0644\u0627\u064E \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0643\u064E\u060C \u0641\u064E\u0644\u064E\u0643\u064E \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0648\u064E\u0644\u064E\u0643\u064E \u0627\u0644\u0634\u0651\u064F\u0643\u0652\u0631\u064F",
        },
        {
          id: 82,
          key: "82",
          name: "Health and protection",
          ar: "\u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0639\u064E\u0627\u0641\u0650\u0646\u0650\u064A \u0641\u0650\u064A \u0628\u064E\u062F\u064E\u0646\u0650\u064A\u060C \u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0639\u064E\u0627\u0641\u0650\u0646\u0650\u064A \u0641\u0650\u064A \u0633\u064E\u0645\u0652\u0639\u0650\u064A\u060C \u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0639\u064E\u0627\u0641\u0650\u0646\u0650\u064A \u0641\u0650\u064A \u0628\u064E\u0635\u064E\u0631\u0650\u064A\u060C \u0644\u0627\u064E \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u0627\u0651\u064E \u0623\u064E\u0646\u0652\u062A\u064E. \u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E  \u0625\u0650\u0646\u0651\u0650\u064A \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u064E \u0627\u0644\u0652\u0643\u064F\u0641\u0652\u0631\u0650\u060C \u0648\u064E\u0627\u0644\u0641\u064E\u0642\u0652\u0631\u0650\u060C \u0648\u064E\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u0652 \u0639\u064E\u0630\u064E\u0627\u0628\u0650 \u0627\u0644\u0642\u064E\u0628\u0652\u0631\u0650\u060C \u0644\u0627\u064E \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u0627\u0651\u064E \u0623\u064E\u0646\u0652\u062A\u064E",
          total: 3,
        },
        {
          id: 83,
          key: "83",
          name: "Reliance on Allah",
          ar: "\u062D\u064E\u0633\u0652\u0628\u0650\u064A\u064E \u0627\u0644\u0644\u0651\u064E\u0647\u064F \u0644\u0627\u064E \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u0627\u0651\u064E \u0647\u064F\u0648\u064E \u0639\u064E\u0644\u064E\u064A\u0647\u0650 \u062A\u064E\u0648\u064E\u0643\u0651\u064E\u0644\u062A\u064F \u0648\u064E\u0647\u064F\u0648\u064E \u0631\u064E\u0628\u0651\u064F \u0627\u0644\u0652\u0639\u064E\u0631\u0652\u0634\u0650 \u0627\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u0650",
          total: 7,
        },
        {
          id: 84,
          key: "84",
          name: "Well-being in this life and the next",
          ar: "\u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0625\u0650\u0646\u0651\u0650\u064A \u0623\u064E\u0633\u0652\u0623\u064E\u0644\u064F\u0643\u064E \u0627\u0644\u0652\u0639\u064E\u0641\u0652\u0648\u064E \u0648\u064E\u0627\u0644\u0652\u0639\u064E\u0627\u0641\u0650\u064A\u064E\u0629\u064E \u0641\u0650\u064A \u0627\u0644\u062F\u0651\u064F\u0646\u0652\u064A\u064E\u0627 \u0648\u064E\u0627\u0644\u0622\u062E\u0650\u0631\u064E\u0629\u0650\u060C \u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0625\u0650\u0646\u0651\u0650\u064A \u0623\u064E\u0633\u0652\u0623\u064E\u0644\u064F\u0643\u064E \u0627\u0644\u0652\u0639\u064E\u0641\u0652\u0648\u064E \u0648\u064E\u0627\u0644\u0652\u0639\u064E\u0627\u0641\u0650\u064A\u064E\u0629\u064E: \u0641\u0650\u064A \u062F\u0650\u064A\u0646\u0650\u064A \u0648\u064E\u062F\u064F\u0646\u0652\u064A\u064E\u0627\u064A\u064E \u0648\u064E\u0623\u064E\u0647\u0652\u0644\u0650\u064A\u060C \u0648\u064E\u0645\u064E\u0627\u0644\u0650\u064A\u060C \u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0627\u0633\u0652\u062A\u064F\u0631\u0652 \u0639\u064E\u0648\u0652\u0631\u064E\u0627\u062A\u0650\u064A\u060C \u0648\u064E\u0622\u0645\u0650\u0646\u0652 \u0631\u064E\u0648\u0652\u0639\u064E\u0627\u062A\u0650\u064A\u060C \u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0627\u062D\u0652\u0641\u064E\u0638\u0652\u0646\u0650\u064A \u0645\u0650\u0646\u0652 \u0628\u064E\u064A\u0646\u0650 \u064A\u064E\u062F\u064E\u064A\u0651\u064E\u060C \u0648\u064E\u0645\u0650\u0646\u0652 \u062E\u064E\u0644\u0652\u0641\u0650\u064A\u060C \u0648\u064E\u0639\u064E\u0646\u0652 \u064A\u064E\u0645\u0650\u064A\u0646\u0650\u064A\u060C \u0648\u064E\u0639\u064E\u0646\u0652 \u0634\u0650\u0645\u064E\u0627\u0644\u0650\u064A\u060C \u0648\u064E\u0645\u0650\u0646\u0652 \u0641\u064E\u0648\u0652\u0642\u0650\u064A\u060C \u0648\u064E\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0639\u064E\u0638\u064E\u0645\u064E\u062A\u0650\u0643\u064E \u0623\u064E\u0646\u0652 \u0623\u064F\u063A\u0652\u062A\u064E\u0627\u0644\u064E \u0645\u0650\u0646\u0652 \u062A\u064E\u062D\u0652\u062A\u0650\u064A",
          total: 1,
        },
        {
          id: 85,
          key: "85",
          name: "Protection from doing harm",
          ar: "\u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0639\u064E\u0627\u0644\u0650\u0645\u064E \u0627\u0644\u063A\u064E\u064A\u0652\u0628\u0650 \u0648\u064E\u0627\u0644\u0634\u0651\u064E\u0647\u064E\u0627\u062F\u064E\u0629\u0650 \u0641\u064E\u0627\u0637\u0650\u0631\u064E \u0627\u0644\u0633\u0651\u064E\u0645\u064E\u0648\u064E\u0627\u062A\u0650 \u0648\u064E\u0627\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u0650\u060C \u0631\u064E\u0628\u0651\u064E \u0643\u064F\u0644\u0651\u0650 \u0634\u064E\u064A\u0652\u0621\u064D \u0648\u064E\u0645\u064E\u0644\u0650\u064A\u0643\u064E\u0647\u064F\u060C \u0623\u064E\u0634\u0652\u0647\u064E\u062F\u064F \u0623\u064E\u0646\u0652 \u0644\u0627\u064E \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u0627\u0651\u064E \u0623\u064E\u0646\u0652\u062A\u064E\u060C \u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0651\u0650 \u0646\u064E\u0641\u0652\u0633\u0650\u064A\u060C \u0648\u064E\u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0651\u0650 \u0627\u0644\u0634\u0651\u064E\u064A\u0652\u0637\u0627\u0646\u0650 \u0648\u064E\u0634\u064E\u0631\u064E\u0643\u0650\u0647\u0650\u060C \u0648\u064E\u0623\u064E\u0646\u0652 \u0623\u064E\u0642\u0652\u062A\u064E\u0631\u0650\u0641\u064E \u0639\u064E\u0644\u064E\u0649  \u0646\u064E\u0641\u0652\u0633\u0650\u064A \u0633\u064F\u0648\u0621\u0627\u064B\u060C \u0623\u064E\u0648\u0652 \u0623\u064E\u062C\u064F\u0631\u0651\u064E\u0647\u064F \u0625\u0650\u0644\u064E\u0649 \u0645\u064F\u0633\u0652\u0644\u0650\u0645\u064D",
          total: 1,
        },
        {
          id: 86,
          key: "86",
          name: "Seeking safety in Allah\u2019s name",
          ar: "\u0628\u0650\u0633\u0652\u0645\u0650 \u0627\u0644\u0644\u0651\u064E\u0647\u0650 \u0627\u0644\u0651\u064E\u0630\u0650\u064A \u0644\u0627\u064E \u064A\u064E\u0636\u064F\u0631\u0651\u064F \u0645\u064E\u0639\u064E \u0627\u0633\u0652\u0645\u0650\u0647\u0650 \u0634\u064E\u064A\u0652\u0621\u064C \u0641\u0650\u064A \u0627\u0644\u0652\u0623\u064E\u0631\u0652\u0636\u0650 \u0648\u064E\u0644\u0627\u064E \u0641\u0650\u064A \u0627\u0644\u0633\u0651\u0645\u064E\u0627\u0621\u0650 \u0648\u064E\u0647\u064F\u0648\u064E \u0627\u0644\u0633\u0651\u064E\u0645\u0650\u064A\u0639\u064F \u0627\u0644\u0652\u0639\u064E\u0644\u0650\u064A\u0645\u064F",
          total: 3,
        },
        {
          id: 87,
          key: "87",
          name: "Contentment with faith",
          ar: "\u0631\u064E\u0636\u0650\u064A\u062A\u064F \u0628\u0650\u0627\u0644\u0644\u0651\u064E\u0647\u0650 \u0631\u064E\u0628\u0651\u064E\u0627\u064B\u060C \u0648\u064E\u0628\u0650\u0627\u0644\u0652\u0625\u0650\u0633\u0652\u0644\u0627\u064E\u0645\u0650 \u062F\u0650\u064A\u0646\u0627\u064B\u060C \u0648\u064E\u0628\u0650\u0645\u064F\u062D\u064E\u0645\u0651\u064E\u062F\u064D \u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645 \u0646\u064E\u0628\u0650\u064A\u0651\u0627\u064B",
          total: 3,
        },
        {
          id: 88,
          key: "88",
          name: "Asking the Ever-Living for help",
          ar: "\u064A\u064E\u0627 \u062D\u064E\u064A\u0651\u064F \u064A\u064E\u0627 \u0642\u064E\u064A\u0651\u064F\u0648\u0645\u064F \u0628\u0650\u0631\u064E\u062D\u0652\u0645\u064E\u062A\u0650\u0643\u064E \u0623\u064E\u0633\u0652\u062A\u064E\u063A\u064A\u062B\u064F \u0623\u064E\u0635\u0652\u0644\u0650\u062D\u0652 \u0644\u0650\u064A \u0634\u064E\u0623\u0652\u0646\u0650\u064A\u064E \u0643\u064F\u0644\u0651\u064E\u0647\u064F \u0648\u064E\u0644\u0627\u064E \u062A\u064E\u0643\u0650\u0644\u0652\u0646\u0650\u064A \u0625\u0650\u0644\u064E\u0649 \u0646\u064E\u0641\u0652\u0633\u0650\u064A \u0637\u064E\u0631\u0652\u0641\u064E\u0629\u064E \u0639\u064E\u064A\u0652\u0646\u064D",
          total: 1,
        },
        {
          id: 89,
          key: "89",
          name: "Blessings and guidance",
          ar: "\u0623\u064E\u0635\u0652\u0628\u064E\u062D\u0652\u0646\u064E\u0627 \u0648\u064E\u0623\u064E\u0635\u0652\u0628\u064E\u062D\u064E \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0644\u0650\u0644\u0651\u064E\u0647\u0650 \u0631\u064E\u0628\u0651\u0650 \u0627\u0644\u0652\u0639\u064E\u0627\u0644\u064E\u0645\u0650\u064A\u0646\u064E\u060C \u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0640\u0645\u0651\u064E \u0625\u0650\u0646\u0651\u0650\u064A \u0623\u064E\u0633\u0652\u0623\u064E\u0644\u064F\u0643\u064E \u062E\u064E\u064A\u0652\u0631\u064E \u0647\u064E\u0630\u064E\u0627 \u0627\u0644\u0652\u064A\u064E\u0648\u0652\u0645\u0650:\u0641\u064E\u062A\u0652\u062D\u064E\u0647\u064F\u060C \u0648\u064E\u0646\u064E\u0635\u0652\u0631\u064E\u0647\u064F\u060C \u0648\u064E\u0646\u0648\u0631\u064E\u0647\u064F\u060C \u0648\u064E\u0628\u064E\u0631\u064E\u0643\u064E\u062A\u064E\u0647\u064F\u060C \u0648\u064E\u0647\u064F\u062F\u064E\u0627\u0647\u064F\u060C \u0648\u064E\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0651\u0650 \u0645\u064E\u0627 \u0641\u0650\u064A\u0647\u0650 \u0648\u064E\u0634\u064E\u0631\u0651\u0650 \u0645\u064E\u0627 \u0628\u064E\u0639\u0652\u062F\u064E\u0647\u064F",
          total: 1,
          night:
            "\u0623\u064E\u0645\u0652\u0633\u064E\u064A\u0652\u0646\u064E\u0627 \u0648\u064E\u0623\u064E\u0645\u0652\u0633\u064E\u0649 \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0644\u0650\u0644\u064E\u0651\u0647\u0650 \u0631\u064E\u0628\u0650\u0651 \u0627\u0644\u0652\u0639\u064E\u0627\u0644\u064E\u0645\u0650\u064A\u0646\u064E\u060C \u0627\u0644\u0644\u064E\u0651\u0647\u064F\u0645\u064E\u0651 \u0625\u0650\u0646\u0650\u0651\u064A \u0623\u064E\u0633\u0652\u0623\u064E\u0644\u064F\u0643\u064E \u062E\u064E\u064A\u0652\u0631\u064E \u0647\u064E\u0630\u0650\u0647\u0650 \u0627\u0644\u0644\u064E\u0651\u064A\u0652\u0644\u064E\u0629\u0650\u060C \u0641\u064E\u062A\u0652\u062D\u064E\u0647\u064E\u0627 \u0648\u064E\u0646\u064E\u0635\u0652\u0631\u064E\u0647\u064E\u0627 \u0648\u064E\u0646\u064F\u0648\u0631\u064E\u0647\u064E\u0627 \u0648\u064E\u0628\u064E\u0631\u064E\u0643\u064E\u062A\u064E\u0647\u064E\u0627 \u0648\u064E\u0647\u064F\u062F\u064E\u0627\u0647\u064E\u0627\u060C \u0648\u064E\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0650\u0651 \u0645\u064E\u0627 \u0641\u0650\u064A\u0647\u064E\u0627 \u0648\u064E\u0634\u064E\u0631\u0650\u0651 \u0645\u064E\u0627 \u0628\u064E\u0639\u0652\u062F\u064E\u0647\u064E\u0627.",
        },
        {
          id: 90,
          key: "90",
          name: "The natural disposition of faith",
          ar: "\u0623\u064E\u0635\u0652\u0628\u064E\u062D\u0652\u0646\u0627 \u0639\u064E\u0644\u064E\u0649 \u0641\u0650\u0637\u0652\u0631\u064E\u0629\u0650 \u0627\u0644\u0652\u0625\u0650\u0633\u0652\u0644\u0627\u064E\u0645\u0650\u060C \u0648\u064E\u0639\u064E\u0644\u064E\u0649 \u0643\u064E\u0644\u0650\u0645\u064E\u0629\u0650 \u0627\u0644\u0652\u0625\u0650\u062E\u0652\u0644\u0627\u064E\u0635\u0650\u060C \u0648\u064E\u0639\u064E\u0644\u064E\u0649 \u062F\u0650\u064A\u0646\u0650 \u0646\u064E\u0628\u0650\u064A\u0651\u0650\u0646\u064E\u0627 \u0645\u064F\u062D\u064E\u0645\u0651\u064E\u062F\u064D \u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645\u060C \u0648\u064E\u0639\u064E\u0644\u064E\u0649 \u0645\u0650\u0644\u0651\u064E\u0629\u0650 \u0623\u064E\u0628\u0650\u064A\u0646\u064E\u0627 \u0625\u0650\u0628\u0652\u0631\u064E\u0627\u0647\u0650\u064A\u0645\u064E\u060C \u062D\u064E\u0646\u0650\u064A\u0641\u0627\u064B \u0645\u064F\u0633\u0652\u0644\u0650\u0645\u0627\u064B \u0648\u064E\u0645\u064E\u0627 \u0643\u064E\u0627\u0646\u064E \u0645\u0650\u0646\u064E \u0627\u0644\u0652\u0645\u064F\u0634\u0631\u0650\u0643\u0650\u064A\u0646\u064E",
          total: 1,
          night:
            "\u0623\u064E\u0645\u0652\u0633\u064E\u064A\u0652\u0646\u064E\u0627 \u0639\u064E\u0644\u064E\u0649 \u0641\u0650\u0637\u0652\u0631\u064E\u0629\u0650 \u0627\u0644\u0652\u0625\u0650\u0633\u0652\u0644\u0627\u064E\u0645\u0650\u060C \u0648\u064E\u0639\u064E\u0644\u064E\u0649 \u0643\u064E\u0644\u0650\u0645\u064E\u0629\u0650 \u0627\u0644\u0652\u0625\u0650\u062E\u0652\u0644\u0627\u064E\u0635\u0650\u060C \u0648\u064E\u0639\u064E\u0644\u064E\u0649 \u062F\u0650\u064A\u0646\u0650 \u0646\u064E\u0628\u0650\u064A\u0651\u0650\u0646\u064E\u0627 \u0645\u064F\u062D\u064E\u0645\u0651\u064E\u062F\u064D \u0635\u0644\u0649 \u0627\u0644\u0644\u0647 \u0639\u0644\u064A\u0647 \u0648\u0633\u0644\u0645\u060C \u0648\u064E\u0639\u064E\u0644\u064E\u0649 \u0645\u0650\u0644\u0651\u064E\u0629\u0650 \u0623\u064E\u0628\u0650\u064A\u0646\u064E\u0627 \u0625\u0650\u0628\u0652\u0631\u064E\u0627\u0647\u0650\u064A\u0645\u064E\u060C \u062D\u064E\u0646\u0650\u064A\u0641\u0627\u064B \u0645\u064F\u0633\u0652\u0644\u0650\u0645\u0627\u064B \u0648\u064E\u0645\u064E\u0627 \u0643\u064E\u0627\u0646\u064E \u0645\u0650\u0646\u064E \u0627\u0644\u0652\u0645\u064F\u0634\u0631\u0650\u0643\u0650\u064A\u0646\u064E",
        },
        {
          id: 91,
          key: "91",
          name: "Glory and praise",
          ar: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u0651\u064E\u0647\u0650 \u0648\u064E\u0628\u0650\u062D\u064E\u0645\u0652\u062F\u0650\u0647\u0650",
          total: 100,
        },
        {
          id: 92,
          key: "92",
          name: "Affirming Allah\u2019s oneness \xB7 Once if unable to do ten",
          ar: "\u0644\u0627\u064E \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u0627\u0651\u064E \u0627\u0644\u0644\u0651\u064E\u0647\u064F \u0648\u064E\u062D\u0652\u062F\u064E\u0647\u064F \u0644\u0627\u064E \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0647\u064F\u060C \u0644\u064E\u0647\u064F \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0648\u064E\u0644\u064E\u0647\u064F \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F\u060C \u0648\u064E\u0647\u064F\u0648\u064E \u0639\u064E\u0644\u064E\u0649 \u0643\u064F\u0644\u0651\u0650 \u0634\u064E\u064A\u0652\u0621\u064D \u0642\u064E\u062F\u0650\u064A\u0631\u064C",
          total: 10,
        },
        {
          id: 93,
          key: "93",
          name: "Affirming Allah\u2019s oneness \xB7 Morning",
          ar: "\u0644\u0627\u064E \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u0627\u0651\u064E \u0627\u0644\u0644\u0651\u064E\u0647\u064F\u060C \u0648\u064E\u062D\u0652\u062F\u064E\u0647\u064F \u0644\u0627\u064E \u0634\u064E\u0631\u0650\u064A\u0643\u064E \u0644\u064E\u0647\u064F\u060C \u0644\u064E\u0647\u064F \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u064F \u0648\u064E\u0644\u064E\u0647\u064F \u0627\u0644\u0652\u062D\u064E\u0645\u0652\u062F\u064F \u0648\u064E\u0647\u064F\u0648\u064E \u0639\u064E\u0644\u064E\u0649 \u0643\u064F\u0644\u0651\u0650 \u0634\u064E\u064A\u0652\u0621\u064D \u0642\u064E\u062F\u0650\u064A\u0631\u064C",
          total: 100,
          only: "am",
        },
        {
          id: 94,
          key: "94",
          name: "Praise beyond measure",
          ar: "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u0651\u064E\u0647\u0650 \u0648\u064E\u0628\u0650\u062D\u064E\u0645\u0652\u062F\u0650\u0647\u0650: \u0639\u064E\u062F\u064E\u062F\u064E \u062E\u064E\u0644\u0652\u0642\u0650\u0647\u0650\u060C \u0648\u064E\u0631\u0650\u0636\u064E\u0627 \u0646\u064E\u0641\u0652\u0633\u0650\u0647\u0650\u060C \u0648\u064E\u0632\u0650\u0646\u064E\u0629\u064E \u0639\u064E\u0631\u0652\u0634\u0650\u0647\u0650\u060C \u0648\u064E\u0645\u0650\u062F\u064E\u0627\u062F\u064E \u0643\u064E\u0644\u0650\u0645\u064E\u0627\u062A\u0650\u0647\u0650",
          total: 3,
          only: "am",
        },
        {
          id: 95,
          key: "95",
          name: "Beneficial knowledge after Fajr",
          ar: "\u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0625\u0650\u0646\u0651\u0650\u064A \u0623\u064E\u0633\u0652\u0623\u064E\u0644\u064F\u0643\u064E \u0639\u0650\u0644\u0652\u0645\u0627\u064B \u0646\u064E\u0627\u0641\u0650\u0639\u0627\u064B\u060C \u0648\u064E\u0631\u0650\u0632\u0652\u0642\u0627\u064B \u0637\u064E\u064A\u0651\u0650\u0628\u0627\u064B\u060C \u0648\u064E\u0639\u064E\u0645\u064E\u0644\u0627\u064B \u0645\u064F\u062A\u064E\u0642\u064E\u0628\u0651\u064E\u0644\u0627\u064B",
          total: 1,
          only: "am",
        },
        {
          id: 96,
          key: "96",
          name: "Repentance \xB7 Daily total",
          ar: "\u0623\u064E\u0633\u0652\u062A\u064E\u063A\u0652\u0641\u0650\u0631\u064F \u0627\u0644\u0644\u0651\u064E\u0647\u064E \u0648\u064E\u0623\u064E\u062A\u064F\u0648\u0628\u064F \u0625\u0650\u0644\u064E\u064A\u0652\u0647\u0650",
          total: 100,
        },
        {
          id: 97,
          key: "97",
          name: "Protection from harm",
          ar: "\u0623\u064E\u0639\u064F\u0648\u0630\u064F \u0628\u0650\u0643\u064E\u0644\u0650\u0645\u064E\u0627\u062A\u0650 \u0627\u0644\u0644\u0651\u064E\u0647\u0650 \u0627\u0644\u062A\u0651\u064E\u0627\u0645\u0651\u064E\u0627\u062A\u0650 \u0645\u0650\u0646\u0652 \u0634\u064E\u0631\u0651\u0650 \u0645\u064E\u0627 \u062E\u064E\u0644\u064E\u0642\u064E",
          total: 3,
          only: "pm",
        },
        {
          id: 98,
          key: "98",
          name: "Blessings upon the Prophet \uFDFA",
          ar: "\u0627\u0644\u0644\u0651\u064E\u0647\u064F\u0645\u0651\u064E \u0635\u064E\u0644\u0651\u0650 \u0648\u064E\u0633\u064E\u0644\u0651\u0650\u0645\u0652 \u0639\u064E\u0644\u064E\u0649 \u0646\u064E\u0628\u064E\u064A\u0651\u0650\u0646\u064E\u0627 \u0645\u064F\u062D\u064E\u0645\u0651\u064E\u062F\u064D",
          total: 10,
        },
      ];
    });
  var Jk,
    Wk = p(() => {
      Jk = [
        [
          "\u0627\u0644\u0631\u064E\u0651\u062D\u0652\u0645\u064E\u0646\u064F",
          "Ar Rahmaan",
          "The Beneficent",
          "His mercy reaches all creation.",
        ],
        [
          "\u0627\u0644\u0631\u064E\u0651\u062D\u0650\u064A\u0645\u064F",
          "Ar Raheem",
          "The Merciful",
          "His mercy is constant and enduring.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064E\u0644\u0650\u0643\u064F",
          "Al Malik",
          "The King / Eternal Lord",
          "All dominion belongs to Him.",
        ],
        [
          "\u0627\u0644\u0652\u0642\u064F\u062F\u064F\u0651\u0648\u0633\u064F",
          "Al Quddus",
          "The Purest",
          "He is free from every imperfection.",
        ],
        [
          "\u0627\u0644\u0633\u064E\u0651\u0644\u0627\u064E\u0645\u064F",
          "As Salaam",
          "The Source of Peace",
          "Peace and safety come from Him.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u0624\u0652\u0645\u0650\u0646\u064F",
          "Al Mu'min",
          "The inspirer of faith",
          "He grants security to those who seek refuge in Him.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u0647\u064E\u064A\u0652\u0645\u0650\u0646\u064F",
          "Al Muhaymin",
          "The Guardian",
          "He watches over all creation.",
        ],
        [
          "\u0627\u0644\u0652\u0639\u064E\u0632\u0650\u064A\u0632\u064F",
          "Al Azeez",
          "The Precious / The Most Mighty",
          "None can overcome His might.",
        ],
        [
          "\u0627\u0644\u0652\u062C\u064E\u0628\u064E\u0651\u0627\u0631\u064F",
          "Al Jabbaar",
          "The Compeller",
          "He restores what is broken and His will prevails.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u062A\u064E\u0643\u064E\u0628\u0650\u0651\u0631\u064F",
          "Al Mutakabbir",
          "The Greatest",
          "All greatness belongs to Him alone.",
        ],
        [
          "\u0627\u0644\u0652\u062E\u064E\u0627\u0644\u0650\u0642\u064F",
          "Al Khaaliq",
          "The Creator",
          "He brings all things into existence.",
        ],
        [
          "\u0627\u0644\u0652\u0628\u064E\u0627\u0631\u0650\u0626\u064F",
          "Al Baari",
          "The Maker of Order",
          "He brings creation into being in perfect order.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u0635\u064E\u0648\u0650\u0651\u0631\u064F",
          "Al Musawwir",
          "The Shaper of Beauty",
          "He gives each creation its own form.",
        ],
        [
          "\u0627\u0644\u0652\u063A\u064E\u0641\u064E\u0651\u0627\u0631\u064F",
          "Al Ghaffaar",
          "The Forgiving",
          "He forgives again and again.",
        ],
        [
          "\u0627\u0644\u0652\u0642\u064E\u0647\u064E\u0651\u0627\u0631\u064F",
          "Al Qahhaar",
          "The Subduer",
          "All things are subject to His power.",
        ],
        [
          "\u0627\u0644\u0652\u0648\u064E\u0647\u064E\u0651\u0627\u0628\u064F",
          "Al Wahhaab",
          "The Giver of All",
          "He gives freely without seeking anything in return.",
        ],
        [
          "\u0627\u0644\u0631\u064E\u0651\u0632\u064E\u0651\u0627\u0642\u064F",
          "Ar Razzaaq",
          "The Sustainer",
          "He provides for every living creature.",
        ],
        [
          "\u0627\u0644\u0652\u0641\u064E\u062A\u064E\u0651\u0627\u062D\u064F",
          "Al Fattaah",
          "The Opener",
          "He opens doors and resolves difficulties.",
        ],
        [
          "\u0627\u064E\u0644\u0652\u0639\u064E\u0644\u0650\u064A\u0652\u0645\u064F",
          "Al 'Aleem",
          "The Knower of all",
          "Nothing is beyond His knowledge.",
        ],
        [
          "\u0627\u0644\u0652\u0642\u064E\u0627\u0628\u0650\u0636\u064F",
          "Al Qaabid",
          "The Constrictor",
          "He can withhold or restrict provision in wisdom.",
        ],
        [
          "\u0627\u0644\u0652\u0628\u064E\u0627\u0633\u0650\u0637\u064F",
          "Al Baasit",
          "The Reliever",
          "He grants abundance and relief.",
        ],
        [
          "\u0627\u0644\u0652\u062E\u064E\u0627\u0641\u0650\u0636\u064F",
          "Al Khaafid",
          "The Abaser",
          "He lowers whom He wills.",
        ],
        [
          "\u0627\u0644\u0631\u064E\u0651\u0627\u0641\u0650\u0639\u064F",
          "Ar Raafi'",
          "The Exalter",
          "He raises people in rank.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u0639\u0650\u0632\u064F\u0651",
          "Al Mu'iz",
          "The Bestower of Honour",
          "True honor comes from Him.",
        ],
        [
          "\u0627\u0644\u0645\u064F\u0630\u0650\u0644\u064F\u0651",
          "Al Mudhil",
          "The Humiliator",
          "Worldly status cannot protect anyone from His judgment.",
        ],
        [
          "\u0627\u0644\u0633\u064E\u0651\u0645\u0650\u064A\u0639\u064F",
          "As Samee'",
          "The Hearer of all",
          "He hears every prayer, even a whisper.",
        ],
        [
          "\u0627\u0644\u0652\u0628\u064E\u0635\u0650\u064A\u0631\u064F",
          "Al Baseer",
          "The Seer of all",
          "Nothing escapes His sight.",
        ],
        [
          "\u0627\u0644\u0652\u062D\u064E\u0643\u064E\u0645\u064F",
          "Al Hakam",
          "The Judge",
          "His judgment settles every dispute.",
        ],
        [
          "\u0627\u0644\u0652\u0639\u064E\u062F\u0652\u0644\u064F",
          "Al 'Adl",
          "The Just",
          "He wrongs no one.",
        ],
        [
          "\u0627\u0644\u0644\u064E\u0651\u0637\u0650\u064A\u0641\u064F",
          "Al Lateef",
          "The Subtle One",
          "His kindness reaches us in ways we may never see.",
        ],
        [
          "\u0627\u0644\u0652\u062E\u064E\u0628\u0650\u064A\u0631\u064F",
          "Al Khabeer",
          "The All Aware",
          "He knows even our hidden intentions.",
        ],
        [
          "\u0627\u0644\u0652\u062D\u064E\u0644\u0650\u064A\u0645\u064F",
          "Al Haleem",
          "The Forbearing",
          "He gives us time to turn back after mistakes.",
        ],
        [
          "\u0627\u0644\u0652\u0639\u064E\u0638\u0650\u064A\u0645\u064F",
          "Al 'Azeem",
          "The Magnificent",
          "His greatness exceeds our comprehension.",
        ],
        [
          "\u0627\u0644\u0652\u063A\u064E\u0641\u064F\u0648\u0631\u064F",
          "Al Ghafoor",
          "The Great Forgiver",
          "His forgiveness encompasses great sins.",
        ],
        [
          "\u0627\u0644\u0634\u064E\u0651\u0643\u064F\u0648\u0631\u064F",
          "Ash Shakoor",
          "The Rewarder of Thankfulness",
          "He rewards even small acts of sincere goodness.",
        ],
        [
          "\u0627\u0644\u0652\u0639\u064E\u0644\u0650\u064A\u064F\u0651",
          "Al 'Aliyy",
          "The Highest",
          "He is above all creation.",
        ],
        [
          "\u0627\u0644\u0652\u0643\u064E\u0628\u0650\u064A\u0631\u064F",
          "Al Kabeer",
          "The Greatest",
          "His greatness has no equal.",
        ],
        [
          "\u0627\u0644\u0652\u062D\u064E\u0641\u0650\u064A\u0638\u064F",
          "Al Hafeez",
          "The Preserver",
          "He safeguards what He wills.",
        ],
        [
          "\u0627\u0644\u0645\u064F\u0642\u064A\u0650\u062A",
          "Al Muqeet",
          "The Nourisher",
          "Every creature depends on Him for sustenance.",
        ],
        [
          "\u0627\u0644\u0652\u062D\u0633\u0650\u064A\u0628\u064F",
          "Al Haseeb",
          "The Reckoner",
          "He is sufficient for us and takes account of our deeds.",
        ],
        [
          "\u0627\u0644\u0652\u062C\u064E\u0644\u0650\u064A\u0644\u064F",
          "Al Jaleel",
          "The Majestic",
          "All majesty belongs to Him.",
        ],
        [
          "\u0627\u0644\u0652\u0643\u064E\u0631\u0650\u064A\u0645\u064F",
          "Al Kareem",
          "The Generous",
          "His generosity exceeds what we deserve.",
        ],
        [
          "\u0627\u0644\u0631\u064E\u0651\u0642\u0650\u064A\u0628\u064F",
          "Ar Raqeeb",
          "The Watchful One",
          "He watches over us at all times.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u062C\u0650\u064A\u0628\u064F",
          "Al Mujeeb ",
          "The Responder to Prayer",
          "He responds to those who call upon Him.",
        ],
        [
          "\u0627\u0644\u0652\u0648\u064E\u0627\u0633\u0650\u0639\u064F",
          "Al Waasi'",
          "The All Comprehending",
          "His knowledge and generosity have no limits.",
        ],
        [
          "\u0627\u0644\u0652\u062D\u064E\u0643\u0650\u064A\u0645\u064F",
          "Al Hakeem",
          "The Perfectly Wise",
          "He puts everything in its proper place.",
        ],
        [
          "\u0627\u0644\u0652\u0648\u064E\u062F\u064F\u0648\u062F\u064F",
          "Al Wudood",
          "The Loving One",
          "He loves His servants and is worthy of love.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064E\u062C\u0650\u064A\u062F\u064F",
          "Al Majeed",
          "The Most Glorious One",
          "His glory is beyond measure.",
        ],
        [
          "\u0627\u0644\u0652\u0628\u064E\u0627\u0639\u0650\u062B\u064F",
          "Al Baa'ith",
          "The Resurrector",
          "He will raise the dead to life.",
        ],
        [
          "\u0627\u0644\u0634\u064E\u0651\u0647\u0650\u064A\u062F\u064F",
          "Ash Shaheed",
          "The Witness",
          "He witnesses every deed.",
        ],
        [
          "\u0627\u0644\u0652\u062D\u064E\u0642\u064F\u0651",
          "Al Haqq",
          "The Truth",
          "His existence and promises are true.",
        ],
        [
          "\u0627\u0644\u0652\u0648\u064E\u0643\u0650\u064A\u0644\u064F",
          "Al Wakeel",
          "The Trustee",
          "We can entrust our affairs to Him.",
        ],
        [
          "\u0627\u0644\u0652\u0642\u064E\u0648\u0650\u064A\u064F\u0651",
          "Al Qawiyy",
          "The Possessor of all strength",
          "His strength is without weakness.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064E\u062A\u0650\u064A\u0646\u064F",
          "Al Mateen",
          "The Forceful",
          "His power never diminishes.",
        ],
        [
          "\u0627\u0644\u0652\u0648\u064E\u0644\u0650\u064A\u064F\u0651",
          "Al Waliyy",
          "The Protector",
          "He protects and supports the believers.",
        ],
        [
          "\u0627\u0644\u0652\u062D\u064E\u0645\u0650\u064A\u062F\u064F",
          "Al Hameed",
          "The Praised",
          "He deserves praise in every circumstance.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u062D\u0652\u0635\u0650\u064A",
          "Al Muhsi",
          "The Appraiser",
          "He knows the exact measure of all things.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u0628\u0652\u062F\u0650\u0626\u064F",
          "Al Mubdi",
          "The Originator",
          "He originates creation.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u0639\u0650\u064A\u062F\u064F",
          "Al Mu'eed",
          "The Restorer",
          "He brings creation back after death.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u062D\u0652\u064A\u0650\u064A",
          "Al Muhiy",
          "The Giver of life",
          "He gives life to whom He wills.",
        ],
        [
          "\u0627\u064E\u0644\u0652\u0645\u064F\u0645\u0650\u064A\u062A\u064F",
          "Al Mumeet",
          "The Taker of life",
          "He determines the end of every life.",
        ],
        [
          "\u0627\u0644\u0652\u062D\u064E\u064A\u064F\u0651",
          "Al Haiyy",
          "The Ever Living",
          "His life has no beginning or end.",
        ],
        [
          "\u0627\u0644\u0652\u0642\u064E\u064A\u064F\u0651\u0648\u0645\u064F",
          "Al Qayyoom",
          "The Self Existing",
          "All things depend on Him for their continued existence.",
        ],
        [
          "\u0627\u0644\u0652\u0648\u064E\u0627\u062C\u0650\u062F\u064F",
          "Al Waajid",
          "The Finder",
          "He lacks nothing.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064E\u0627\u062C\u0650\u062F\u064F",
          "Al Maajid",
          "The Glorious",
          "His nobility and generosity are boundless.",
        ],
        [
          "\u0627\u0644\u0652\u0648\u0627\u062D\u0650\u062F\u064F",
          "Al Waahid",
          "The Only One",
          "He has no partner in His dominion.",
        ],
        [
          "\u0627\u064E\u0644\u0627\u064E\u062D\u064E\u062F\u064F",
          "Al Ahad",
          "The One",
          "Nothing resembles Him in His absolute oneness.",
        ],
        [
          "\u0627\u0644\u0635\u064E\u0651\u0645\u064E\u062F\u064F",
          "As Samad",
          "The Eternal Refuge",
          "All turn to Him in need and He needs no one.",
        ],
        [
          "\u0627\u0644\u0652\u0642\u064E\u0627\u062F\u0650\u0631\u064F",
          "Al Qaadir",
          "The Powerful",
          "He has power over all things.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u0642\u0652\u062A\u064E\u062F\u0650\u0631\u064F",
          "Al Muqtadir",
          "The Creator of all power",
          "He carries out what He wills.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u0642\u064E\u062F\u0650\u0651\u0645\u064F",
          "Al Muqaddim",
          "The Expediter",
          "He brings forward what He wills.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u0624\u064E\u062E\u0650\u0651\u0631\u064F",
          "Al Mu\u2019akhir",
          "The Delayer",
          "He delays matters in His wisdom.",
        ],
        [
          "\u0627\u0644\u0623\u0648\u064E\u0651\u0644\u064F",
          "Al Awwal",
          "The First",
          "Nothing came before Him.",
        ],
        [
          "\u0627\u0644\u0622\u062E\u0650\u0631\u064F",
          "Al Aakhir",
          "The Last",
          "Nothing comes after Him.",
        ],
        [
          "\u0627\u0644\u0638\u064E\u0651\u0627\u0647\u0650\u0631\u064F",
          "Az Zaahir",
          "The Manifest",
          "His signs are evident throughout creation.",
        ],
        [
          "\u0627\u0644\u0652\u0628\u064E\u0627\u0637\u0650\u0646\u064F",
          "Al Baatin",
          "The Hidden",
          "He knows what is concealed.",
        ],
        [
          "\u0627\u0644\u0652\u0648\u064E\u0627\u0644\u0650\u064A",
          "Al Waali",
          "The Governor",
          "He directs the affairs of creation.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u062A\u064E\u0639\u064E\u0627\u0644\u0650\u064A",
          "Al Muta\u2019ali",
          "The Supreme One",
          "He is above every limitation.",
        ],
        [
          "\u0627\u0644\u0652\u0628\u064E\u0631\u064F\u0651",
          "Al Barr",
          "The Doer of Good",
          "His goodness reaches His servants.",
        ],
        [
          "\u0627\u0644\u062A\u064E\u0651\u0648\u064E\u0627\u0628\u064F",
          "At Tawwaab",
          "The Guide to Repentance",
          "He welcomes those who return in repentance.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u0646\u0652\u062A\u064E\u0642\u0650\u0645\u064F",
          "Al Muntaqim",
          "The Avenger",
          "Injustice does not escape His judgment.",
        ],
        [
          "\u0627\u0644\u0639\u064E\u0641\u064F\u0648\u064F\u0651",
          "Al Afuww",
          "The Forgiver",
          "He erases sins and pardons faults.",
        ],
        [
          "\u0627\u0644\u0631\u064E\u0651\u0624\u064F\u0648\u0641\u064F",
          "Ar Ra\u2019oof",
          "The Clement",
          "He treats His servants with tender compassion.",
        ],
        [
          "\u0645\u064E\u0627\u0644\u0650\u0643\u064F \u0627\u0644\u0652\u0645\u064F\u0644\u0652\u0643\u0650",
          "Maalik Ul Mulk",
          "The Owner / Sovereign of All",
          "He grants and withdraws authority.",
        ],
        [
          "\u0630\u064F\u0648\u0627\u0644\u0652\u062C\u064E\u0644\u0627\u064E\u0644\u0650 \u0648\u064E\u0627\u0644\u0625\u0643\u0652\u0631\u064E\u0627\u0645\u0650",
          "Dhu Al Jalaali Wa Al Ikraam",
          "Possessor of Majesty and Bounty",
          "Majesty and generosity belong to Him.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u0642\u0652\u0633\u0650\u0637\u064F",
          "Al Muqsit",
          "The Equitable One",
          "He establishes justice with perfect fairness.",
        ],
        [
          "\u0627\u0644\u0652\u062C\u064E\u0627\u0645\u0650\u0639\u064F",
          "Al Jaami'",
          "The Gatherer",
          "He will gather everyone for judgment.",
        ],
        [
          "\u0627\u0644\u0652\u063A\u064E\u0646\u0650\u064A\u064F\u0651",
          "Al Ghaniyy",
          "The Rich One",
          "He needs nothing from His creation.",
        ],
        [
          "\u0627\u0644\u0652\u0645\u064F\u063A\u0652\u0646\u0650\u064A",
          "Al Mughni",
          "The Enricher",
          "He grants sufficiency to whom He wills.",
        ],
        [
          "\u0627\u064E\u0644\u0652\u0645\u064E\u0627\u0646\u0650\u0639\u064F",
          "Al Maani'",
          "The Preventer of harm",
          "He can withhold what would harm us.",
        ],
        [
          "\u0627\u0644\u0636\u064E\u0651\u0627\u0631\u064E\u0651",
          "Ad-Darr",
          "The Creator of the harmful",
          "No harm occurs outside His decree.",
        ],
        [
          "\u0627\u0644\u0646\u064E\u0651\u0627\u0641\u0650\u0639\u064F",
          "An Naafi\u2019",
          "The Bestower of Benefits",
          "Every benefit comes by His permission.",
        ],
        [
          "\u0627\u0644\u0646\u064F\u0651\u0648\u0631\u064F",
          "An Noor",
          "The Light",
          "He brings light and guidance.",
        ],
        [
          "\u0627\u0644\u0652\u0647\u064E\u0627\u062F\u0650\u064A",
          "Al Haadi",
          "The Guider",
          "He shows the way to those who seek guidance.",
        ],
        [
          "\u0627\u0644\u0652\u0628\u064E\u062F\u0650\u064A\u0639\u064F",
          "Al Badi'",
          "The Originator",
          "He creates without a prior example.",
        ],
        [
          "\u0627\u064E\u0644\u0652\u0628\u064E\u0627\u0642\u0650\u064A",
          "Al Baaqi",
          "The Everlasting One",
          "He remains when creation passes away.",
        ],
        [
          "\u0627\u0644\u0652\u0648\u064E\u0627\u0631\u0650\u062B\u064F",
          "Al Waarith",
          "The Inheritor",
          "All possessions ultimately return to Him.",
        ],
        [
          "\u0627\u0644\u0631\u064E\u0651\u0634\u0650\u064A\u062F\u064F",
          "Ar Rasheed",
          "The Most Righteous Guide",
          "He guides to sound judgment and right action.",
        ],
        [
          "\u0627\u0644\u0635\u064E\u0651\u0628\u064F\u0648\u0631\u064F",
          "As Saboor",
          "The Patient One",
          "He does not hasten punishment.",
        ],
      ];
    });
  var Pk,
    zk = p(() => {
      Pk = [
        `<p>If prayer time is near, go straight to \u201CLearn to pray.\u201D You can practice with someone at the masjid even if you haven\u2019t memorized the words yet.</p>
<details><summary>What should I learn first?</summary>
<p>Today, learn what the Shahada means. Check the next prayer time and find a clean place to pray. Ask someone to show you wudu and stand beside you in the prayer row.</p>
<p>This week, plan around the five daily prayers. Listen to Al-Fatihah one verse at a time. Repeat each line aloud, then ask a teacher to listen. Bring the words you find difficult to your next visit.</p>


<p>As questions come up, start with the ones that affect you today. If Ramadan is approaching, ask about fasting. If you\u2019re invited to a family dinner, start with the meal guide.</p>
</details>
<details><summary>Faith and the Shahada</summary>
<p>Muslims worship Allah alone and follow Muhammad \uFDFA as His messenger. The Shahada is a sincere declaration of that belief. If you are exploring Islam, ask questions and take time to understand what you\u2019re saying.</p>
<p>\u0623\u064E\u0634\u0652\u0647\u064E\u062F\u064F \u0623\u064E\u0646\u0652 \u0644\u064E\u0627 \u0625\u0650\u0644\u064E\u0647\u064E \u0625\u0650\u0644\u064E\u0651\u0627 \u0627\u0644\u0644\u064E\u0651\u0647\u064F \u0648\u064E\u0623\u064E\u0634\u0652\u0647\u064E\u062F\u064F \u0623\u064E\u0646\u064E\u0651 \u0645\u064F\u062D\u064E\u0645\u064E\u0651\u062F\u064B\u0627 \u0631\u064E\u0633\u064F\u0648\u0644\u064F \u0627\u0644\u0644\u064E\u0651\u0647\u0650</p>
<p>Ashhadu an la ilaha illa Allah, wa ashhadu anna Muhammadan rasul Allah.</p>
<p>I testify that none is worthy of worship except Allah and that Muhammad is the messenger of Allah.</p>
<p>The five pillars are the testimony of faith, daily prayer, obligatory charity (Zakat), fasting in Ramadan and pilgrimage to Makkah for those able to make it.</p></details><details><summary>What do Muslims believe?</summary>
<p>The five pillars describe acts of worship. The six articles of iman describe beliefs.</p>
<ol><li>Allah is one. Worship Him alone and speak to Him directly in your own words.</li>
<li>Angels are servants of Allah who carry out His commands.</li>
<li>Allah revealed scriptures to guide people, including the Quran, His final revelation.</li>
<li>Allah sent messengers, including Abraham, Moses, Jesus and Muhammad, the final prophet. Peace be upon them all.</li>
<li>On the Last Day, people will be raised and held accountable for their deeds.</li>
<li>Qadar means divine decree. Trust in Allah\u2019s knowledge and decree while taking responsibility for your choices.</li>
</ol>
</details>
<details><summary>How do I know what is required?</summary>
<p>A teacher may describe an action as obligatory, recommended, permissible, discouraged or forbidden. For example, the five daily prayers are obligatory. Additional voluntary prayers are a separate practice.</p>
<p>If two people give different advice, ask which part comes from the Quran or the Prophet\u2019s example, where scholars differ, and what is simply a family custom. A useful question is \u201CIf I leave this out, is my prayer still valid?\u201D</p>

</details>
<details><summary>Visit the mosque</summary>
<p>Find us behind the public library at 104 South Chestnut Street, Lumberton. Leave shoes outside the prayer hall, silence your phone and ask where to make wudu or join a row. If prayer is underway, follow the imam where you find him and ask afterward about missed units.</p>
<p>A good first request is \u201CI\u2019m new. Could someone show me wudu, practice Al-Fatihah with me and help me join the next prayer?\u201D</p>
<strong>Contact us \u2192</strong></details>`,
        `<p>Use the steps below during practice. Before joining a congregation, silence your phone and ask where to stand.</p>
<details><summary>Find your next prayer</summary>
<p>Athan announces the prayer time. Iqamah signals that the congregation is about to begin. Each prayer consists of units called rak\u2019ahs. These are the obligatory units.</p>
<ul><li>Fajr \xB7 dawn, before sunrise \xB7 2</li><li>Dhuhr \xB7 midday \xB7 4</li><li>Asr \xB7 afternoon \xB7 4</li><li>Maghrib \xB7 sunset \xB7 3</li><li>Isha \xB7 night \xB7 4</li></ul>
<p>Friday khutbah starts at 1 PM at our center. Listen quietly to the sermon, then follow the imam for two units of Jumu\u2019ah.</p><strong>See today\u2019s schedule \u2192</strong></details><details><summary>Make wudu before praying</summary>
<ol><li>Intend to purify yourself and say Bismillah.</li>
<li>Wash both hands to the wrists three times, including between the fingers.</li>
<li>Rinse your mouth and gently draw water into your nose and expel it, three times.</li>
<li>Wash your face from hairline to chin and ear to ear three times.</li>
<li>Wash each arm from fingertips through the elbow three times, right then left.</li>
<li>With wet hands, wipe your head once, front to back and back again. Wipe your ears.</li>
<li>Wash each foot through the ankle three times, right then left, including between the toes.</li></ol>
<p>Use water sparingly. Renew wudu after using the toilet or passing wind. Ask the imam about situations that require a full wash (ghusl) or when water is unavailable.</p>
<strong>Quran 5:6</strong> \xB7 <strong>Bukhari 159</strong></details><details><summary>Before the first takbir</summary>
<p>Check that the prayer time has begun. Make wudu if needed. Choose a clean spot, wear clean clothing that covers you for prayer, and face the Qibla, the direction of the Kaaba in Makkah. A prayer mat is optional.</p>
<p>Decide in your heart which prayer you are offering. If you are still learning the recitation, ask the imam what to say while you memorize Al-Fatihah.</p>

</details>
<details><summary>Practice a two-unit prayer</summary>
<p>Make wudu, wear clean clothing that covers you appropriately, stand in a clean place facing Makkah and intend the prayer. In congregation, follow the imam\u2019s movements without going ahead. This is one common way to learn. Some details vary.</p>
<ol><li>Raise your hands and say Allahu akbar (Allah is greatest). Rest your right hand over the left.</li>
<li>Standing, recite Al-Fatihah, then a short surah such as Al-Ikhlas. Use the practice buttons below.</li>
<li>Say Allahu akbar and bow with hands on knees. Say Subhana Rabbiyal-\u2018Azim three times (glory to my Lord, the Magnificent).</li>
<li>When praying alone, rise saying Sami\u2018 Allahu liman hamidah. Stand upright and say Rabbana wa lakal-hamd (our Lord, all praise is Yours).</li>
<li>Say Allahu akbar and prostrate with forehead, nose, palms, knees and toes on the ground. Say Subhana Rabbiyal-A\u2018la three times (glory to my Lord, the Most High).</li>
<li>Say Allahu akbar and sit. Say Rabbi-ghfir li (my Lord, forgive me). Say Allahu akbar and prostrate a second time. That completes one unit.</li>
<li>Say Allahu akbar, stand and repeat steps 2\u20136. Sit after the second prostration for the testimony below.</li></ol>
 
<h3>Seated testimony</h3>
<p>\u0627\u0644\u062A\u062D\u064A\u0627\u062A \u0644\u0644\u0647 \u0648\u0627\u0644\u0635\u0644\u0648\u0627\u062A \u0648\u0627\u0644\u0637\u064A\u0628\u0627\u062A\u060C \u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0643 \u0623\u064A\u0647\u0627 \u0627\u0644\u0646\u0628\u064A \u0648\u0631\u062D\u0645\u0629 \u0627\u0644\u0644\u0647 \u0648\u0628\u0631\u0643\u0627\u062A\u0647\u060C \u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064A\u0646\u0627 \u0648\u0639\u0644\u0649 \u0639\u0628\u0627\u062F \u0627\u0644\u0644\u0647 \u0627\u0644\u0635\u0627\u0644\u062D\u064A\u0646\u060C \u0623\u0634\u0647\u062F \u0623\u0646 \u0644\u0627 \u0625\u0644\u0647 \u0625\u0644\u0627 \u0627\u0644\u0644\u0647 \u0648\u0623\u0634\u0647\u062F \u0623\u0646 \u0645\u062D\u0645\u062F\u064B\u0627 \u0639\u0628\u062F\u0647 \u0648\u0631\u0633\u0648\u0644\u0647.</p>
<p>At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu \u2018alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh. As-salamu \u2018alayna wa \u2018ala \u2018ibadillahis-salihin. Ashhadu an la ilaha illa Allah, wa ashhadu anna Muhammadan \u2018abduhu wa rasuluh.</p>
<p>For three or four units, stand after this first testimony. Complete the remaining units reciting Al-Fatihah, bowing and prostrating twice in each. Sit again for the testimony after the last unit.</p>
<h3>Final sitting and greeting</h3>
<p>\u0627\u0644\u0644\u0647\u0645 \u0635\u0644 \u0639\u0644\u0649 \u0645\u062D\u0645\u062F \u0648\u0639\u0644\u0649 \u0622\u0644 \u0645\u062D\u0645\u062F \u0643\u0645\u0627 \u0635\u0644\u064A\u062A \u0639\u0644\u0649 \u0625\u0628\u0631\u0627\u0647\u064A\u0645 \u0648\u0639\u0644\u0649 \u0622\u0644 \u0625\u0628\u0631\u0627\u0647\u064A\u0645 \u0625\u0646\u0643 \u062D\u0645\u064A\u062F \u0645\u062C\u064A\u062F\u060C \u0627\u0644\u0644\u0647\u0645 \u0628\u0627\u0631\u0643 \u0639\u0644\u0649 \u0645\u062D\u0645\u062F \u0648\u0639\u0644\u0649 \u0622\u0644 \u0645\u062D\u0645\u062F \u0643\u0645\u0627 \u0628\u0627\u0631\u0643\u062A \u0639\u0644\u0649 \u0625\u0628\u0631\u0627\u0647\u064A\u0645 \u0648\u0639\u0644\u0649 \u0622\u0644 \u0625\u0628\u0631\u0627\u0647\u064A\u0645 \u0625\u0646\u0643 \u062D\u0645\u064A\u062F \u0645\u062C\u064A\u062F.</p>
<p>Allahumma salli \u2018ala Muhammad wa \u2018ala ali Muhammad, kama sallayta \u2018ala Ibrahim wa \u2018ala ali Ibrahim, innaka Hamidun Majid. Allahumma barik \u2018ala Muhammad wa \u2018ala ali Muhammad, kama barakta \u2018ala Ibrahim wa \u2018ala ali Ibrahim, innaka Hamidun Majid.</p>
<p>Turn your head to the right, then left, saying As-salamu \u2018alaykum wa rahmatullah to each side (peace and Allah\u2019s mercy be upon you).</p>
<strong>Bukhari 757</strong> \xB7 <strong>831</strong> \xB7 <strong>3370</strong></details><details><summary>After prayer</summary>
<p>Take a quiet moment to ask Allah for forgiveness. You can say Astaghfirullah three times. Then ask someone to watch you practice one rak\u2019ah and give you one thing to work on.</p>
<p>Before leaving, check the next prayer time. If work or school makes it difficult, ask the Sheikh how to plan for your situation.</p>
<strong>Prayer schedule \u2192</strong></details>
`,
        `<details><summary>Family meals and halal food</summary>
<p>You can share familiar meals with your family. Ask what went into the dish, including the broth or cooking fat. Avoid pork and intoxicants. If you\u2019re unsure about meat, ask how it was sourced or bring a dish you\u2019re comfortable sharing.</p>
<p>Try saying \u201CI\u2019m looking forward to dinner. Could we set aside some rice before adding the meat broth? I\u2019ll bring a lentil dish for everyone.\u201D</p>
</details>
<details><summary>Family, clothing and community</summary>
<p>Keep showing kindness to parents and relatives who do not share your faith. You can decline a religious activity respectfully and still offer to help with the meal or arrange another visit.</p>
<p>For your first visit, choose loose, opaque clothing and ask a host about prayer attire. You can keep your own cultural style. If someone pressures you into a commitment, take time to ask a trusted teacher privately.</p>
<strong>Quran 31:15</strong></details>
<details><summary>A first Ramadan</summary>
<p>Check the dates with the masjid. Plan a meal before dawn called suhoor. The fast begins at Fajr, earlier than sunrise. During the fast, abstain from food, drink and marital intimacy until sunset. Break your fast at Maghrib with iftar.</p>
<p>Choose one habit to practice alongside the fast, such as holding back a hurtful reply. Ask the imam about travel or other circumstances that affect fasting.</p>

</details>
<details><summary>Zakat, voluntary giving and Hajj</summary>
<p>Zakat is obligatory giving when its conditions are met. Sadaqah is voluntary. If you are unsure whether Zakat applies, ask about the kind of wealth you own, the threshold and how long you have held it.</p>
<p>Hajj is the pilgrimage to Makkah, required once in a lifetime for Muslims who are able. Before making travel plans, learn about the rites with a teacher.</p>
</details>
<details><summary>What if I make a mistake?</summary>
<p>Tawbah means returning to Allah. Stop the wrong action, feel sincere regret, ask Allah to forgive you and resolve to avoid repeating it. If someone else\u2019s rights were affected, take steps to put things right.</p>
<p>If you borrowed something and kept it too long, return it, apologize and agree on a clearer return date next time. If making amends is complicated, ask for private guidance.</p>

</details>
`,
        `<h3>Words you\u2019ll hear at the masjid</h3>
<dl><dt>Imam \xB7 \u0625\u0645\u0627\u0645</dt><dd>The person leading the prayer.</dd>
<dt>Salah \xB7 \u0635\u0644\u0627\u0629</dt><dd>Ritual prayer with prescribed words and movements.</dd>
<dt>Du\u2019a \xB7 \u062F\u0639\u0627\u0621</dt><dd>Asking Allah directly for what you need.</dd>
<dt>Wudu \xB7 \u0648\u0636\u0648\u0621</dt><dd>Washing for ritual purity before prayer.</dd>
<dt>Athan \xB7 \u0623\u0630\u0627\u0646</dt><dd>The call announcing prayer time.</dd>
<dt>Iqamah \xB7 \u0625\u0642\u0627\u0645\u0629</dt><dd>The call just before the congregation starts praying.</dd>
<dt>Rak\u2019ah \xB7 \u0631\u0643\u0639\u0629</dt><dd>A unit of prayer including bowing and two prostrations.</dd>
<dt>Sunnah \xB7 \u0633\u0646\u0651\u0629</dt><dd>The example of the Prophet \uFDFA. In some contexts it also means a recommended practice.</dd>
<dt>Surah \xB7 \u0633\u0648\u0631\u0629</dt><dd>A chapter of the Quran. An ayah is a verse within it.</dd>
<dt>Tafseer \xB7 \u062A\u0641\u0633\u064A\u0631</dt><dd>An explanation of the meaning of the Quran.</dd>
</dl><h3>Further reading in English</h3>
<div><strong>Fahd Salem Bahammam \xB7 The New Muslim Guide</strong><small>PDF \xB7 Read about parents on page 219 and character on page 226.</small>
</div><div><strong>The New Muslim Guide online</strong><small>Browse the five categories of actions and how to ask about Islamic rulings.</small>
</div><div><strong>Muslim Converts \xB7 New Muslim Guide</strong><small>Lessons 2\u20139 cover learning priorities, prayer, food and Ramadan.</small>
</div><div><strong>Anwar Wright \xB7 A Comprehensive Guide for the New Muslim</strong><small>PDF \xB7 Chapters 7, 21, 34 and 37 cover belief, preparing for prayer, repentance and terminology.</small>
</div>`,
      ];
    });
  var iV,
    Xk = p(() => {
      iV = [
        ["Bukhari 5027", "Learn the Quran and share what you learn."],
        [
          "Bukhari 6018",
          "Speak kindly, honor your guests and care for your neighbors.",
        ],
        ["Muslim 1005", "Every good deed is a form of charity."],
        ["Bukhari 13", "Wish for others the good you wish for yourself."],
        [
          "Bukhari 69",
          "Make things easier for people and give them good news.",
        ],
        ["Muslim 2588", "Giving in charity does not diminish wealth."],
        ["Bukhari 1", "Consider your intention before you act."],
      ];
    });
  var R7 = Eo(() => {
    uV();
    var u = B(T()),
      o3 = B(w4());

    tV();
    jk();
    Lk();
    Wk();
    zk();
    Xk();
    tV();
    const lexicon = {
        Fajr: "\u0627\u0644\u0641\u062c\u0631",
        Sunrise: "\u0627\u0644\u0634\u0631\u0648\u0642",
        Dhuhr: "\u0627\u0644\u0638\u0647\u0631",
        Asr: "\u0627\u0644\u0639\u0635\u0631",
        Maghrib: "\u0627\u0644\u0645\u063a\u0631\u0628",
        Isha: "\u0627\u0644\u0639\u0634\u0627\u0621",
        "The end of Fajr time":
          "\u0646\u0647\u0627\u064a\u0629 \u0648\u0642\u062a \u0627\u0644\u0641\u062c\u0631",
        "4 obligatory":
          "\u0623\u0631\u0628\u0639 \u0631\u0643\u0639\u0627\u062a \u0641\u0631\u0636",
        "Morning Adhkar":
          "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062d",
        "After prayer":
          "\u0628\u0639\u062f \u0627\u0644\u0635\u0644\u0627\u0629",
        "Evening Adhkar":
          "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0645\u0633\u0627\u0621",
        Events: "\u0627\u0644\u0641\u0639\u0627\u0644\u064a\u0627\u062a",
        "Weekend school":
          "\u0645\u062f\u0631\u0633\u0629 \u0646\u0647\u0627\u064a\u0629 \u0627\u0644\u0623\u0633\u0628\u0648\u0639",
        Suggestions:
          "\u0627\u0644\u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a",
        "Ask the Sheikh":
          "\u0627\u0633\u0623\u0644 \u0627\u0644\u0634\u064a\u062e",
        Quran: "\u0627\u0644\u0642\u0631\u0622\u0646",
        Qibla: "\u0627\u0644\u0642\u0628\u0644\u0629",
        "Morning & evening Adhkar":
          "\u0623\u0630\u0643\u0627\u0631 \u0627\u0644\u0635\u0628\u0627\u062d \u0648\u0627\u0644\u0645\u0633\u0627\u0621",
        "99 Names of Allah":
          "\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0644\u0647 \u0627\u0644\u062d\u0633\u0646\u0649",
        Tasbeeh: "\u0627\u0644\u062a\u0633\u0628\u064a\u062d",
        "New Muslim guide":
          "\u062f\u0644\u064a\u0644 \u0627\u0644\u0645\u0633\u0644\u0645 \u0627\u0644\u062c\u062f\u064a\u062f",
        Memorization: "\u0627\u0644\u062d\u0641\u0638",
        Quiz: "\u0627\u062e\u062a\u0628\u0631 \u0645\u0639\u0644\u0648\u0645\u0627\u062a\u0643",
        "Zakat estimate":
          "\u062a\u0642\u062f\u064a\u0631 \u0627\u0644\u0632\u0643\u0627\u0629",
        "Parent portal":
          "\u0628\u0648\u0627\u0628\u0629 \u0623\u0648\u0644\u064a\u0627\u0621 \u0627\u0644\u0623\u0645\u0648\u0631",
        "Reading settings":
          "\u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0627\u0644\u0642\u0631\u0627\u0621\u0629",
        "Islamic tools":
          "\u0627\u0644\u0623\u062f\u0648\u0627\u062a \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064a\u0629",
        Community: "\u0627\u0644\u0645\u062c\u062a\u0645\u0639",
        "Prayer times":
          "\u0645\u0648\u0627\u0642\u064a\u062a \u0627\u0644\u0635\u0644\u0627\u0629",
        Reminders: "\u0627\u0644\u062a\u0646\u0628\u064a\u0647\u0627\u062a",
        Profile: "\u0645\u0644\u0641\u064a",
        Contact: "\u0627\u0644\u062a\u0648\u0627\u0635\u0644",
        "Prayer & worship":
          "\u0627\u0644\u0635\u0644\u0627\u0629 \u0648\u0627\u0644\u0639\u0628\u0627\u062f\u0629",
        "Daily congregational prayers follow the iqamah times on the timetable. Friday khutbah begins at 1:00 PM. Eid al-Fitr and Eid al-Adha prayers begin at 8:00 AM.":
          "\u062a\u0642\u0627\u0645 \u0627\u0644\u0635\u0644\u0648\u0627\u062a \u062d\u0633\u0628 \u0623\u0648\u0642\u0627\u062a \u0627\u0644\u0625\u0642\u0627\u0645\u0629 \u0641\u064a \u0627\u0644\u062c\u062f\u0648\u0644. \u062a\u0628\u062f\u0623 \u062e\u0637\u0628\u0629 \u0627\u0644\u062c\u0645\u0639\u0629 \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0648\u0627\u062d\u062f\u0629 \u0638\u0647\u0631\u064b\u0627\u060c \u0648\u0635\u0644\u0627\u0629 \u0627\u0644\u0639\u064a\u062f\u064a\u0646 \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u062b\u0627\u0645\u0646\u0629 \u0635\u0628\u0627\u062d\u064b\u0627.",
        "Quran, Arabic and Islamic studies on Saturdays and Sundays. Tuition is $100 per month, payable through Donate or in cash at the center.":
          "\u062f\u0631\u0648\u0633 \u0627\u0644\u0642\u0631\u0622\u0646 \u0648\u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0648\u0627\u0644\u062f\u0631\u0627\u0633\u0627\u062a \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064a\u0629 \u064a\u0648\u0645\u064a \u0627\u0644\u0633\u0628\u062a \u0648\u0627\u0644\u0623\u062d\u062f. \u0627\u0644\u0631\u0633\u0648\u0645 \u0661\u0660\u0660 \u062f\u0648\u0644\u0627\u0631 \u0634\u0647\u0631\u064a\u064b\u0627\u060c \u062a\u064f\u062f\u0641\u0639 \u0639\u0628\u0631 \u0632\u0631 \u0627\u0644\u062a\u0628\u0631\u0639 \u0623\u0648 \u0646\u0642\u062f\u064b\u0627 \u0641\u064a \u0627\u0644\u0645\u0631\u0643\u0632.",
        "Guidance & outreach":
          "\u0627\u0644\u0625\u0631\u0634\u0627\u062f \u0648\u0627\u0644\u062f\u0639\u0648\u0629",
        "Walk in whenever you like. Maghrib and Isha are the best times to meet the sheikh. No appointment is needed.":
          "\u0645\u0631\u062d\u0628\u064b\u0627 \u0628\u0643 \u0641\u064a \u0623\u064a \u0648\u0642\u062a \u062f\u0648\u0646 \u0645\u0648\u0639\u062f. \u0623\u0641\u0636\u0644 \u0648\u0642\u062a \u0644\u0644\u0642\u0627\u0621 \u0627\u0644\u0634\u064a\u062e \u0639\u0646\u062f \u0635\u0644\u0627\u062a\u064a \u0627\u0644\u0645\u063a\u0631\u0628 \u0648\u0627\u0644\u0639\u0634\u0627\u0621.",
        "Weddings & events":
          "\u0627\u0644\u0632\u0648\u0627\u062c \u0648\u0627\u0644\u0645\u0646\u0627\u0633\u0628\u0627\u062a",
        "For a nikah or family gathering, contact the center with your preferred date and guest count to discuss space and arrangements.":
          "\u0644\u0639\u0642\u062f \u0627\u0644\u0646\u0643\u0627\u062d \u0623\u0648 \u0625\u0642\u0627\u0645\u0629 \u0645\u0646\u0627\u0633\u0628\u0629 \u0639\u0627\u0626\u0644\u064a\u0629\u060c \u062a\u0648\u0627\u0635\u0644 \u0645\u0639 \u0627\u0644\u0645\u0631\u0643\u0632 \u0648\u062d\u062f\u062f \u0627\u0644\u062a\u0627\u0631\u064a\u062e \u0648\u0639\u062f\u062f \u0627\u0644\u0636\u064a\u0648\u0641 \u0644\u0645\u0646\u0627\u0642\u0634\u0629 \u0627\u0644\u062a\u0631\u062a\u064a\u0628\u0627\u062a.",
        "Funeral services":
          "\u062e\u062f\u0645\u0627\u062a \u0627\u0644\u062c\u0646\u0627\u0626\u0632",
        "The center has a funeral room and coordinates with Muhajreen Cemetery. Call to confirm arrangements, prayer time and location.":
          "\u064a\u0636\u0645 \u0627\u0644\u0645\u0631\u0643\u0632 \u063a\u0631\u0641\u0629 \u0644\u0644\u062c\u0646\u0627\u0626\u0632 \u0648\u064a\u0646\u0633\u0642 \u0645\u0639 \u0645\u0642\u0628\u0631\u0629 \u0627\u0644\u0645\u0647\u0627\u062c\u0631\u064a\u0646. \u0627\u062a\u0635\u0644 \u0644\u0644\u062a\u0623\u0643\u062f \u0645\u0646 \u0627\u0644\u062a\u0631\u062a\u064a\u0628\u0627\u062a \u0648\u0648\u0642\u062a \u0627\u0644\u0635\u0644\u0627\u0629 \u0648\u0645\u0643\u0627\u0646\u0647\u0627.",
        "Recreation Center":
          "\u0645\u0631\u0643\u0632 \u0627\u0644\u062a\u0631\u0641\u064a\u0647",
        "Children are welcome to play between Maghrib and Isha. No appointment or registration is needed.":
          "\u064a\u0645\u0643\u0646 \u0644\u0644\u0623\u0637\u0641\u0627\u0644 \u0627\u0644\u0644\u0639\u0628 \u0628\u064a\u0646 \u0627\u0644\u0645\u063a\u0631\u0628 \u0648\u0627\u0644\u0639\u0634\u0627\u0621 \u062f\u0648\u0646 \u0645\u0648\u0639\u062f \u0623\u0648 \u062a\u0633\u062c\u064a\u0644.",
        "Compass unavailable. Use the manual bearing.":
          "\u0627\u0644\u0628\u0648\u0635\u0644\u0629 \u063a\u064a\u0631 \u0645\u062a\u0627\u062d\u0629. \u0627\u0633\u062a\u062e\u062f\u0645 \u0627\u0644\u0627\u062a\u062c\u0627\u0647 \u0627\u0644\u064a\u062f\u0648\u064a.",
        "Motion permission denied. Use the manual bearing.":
          "\u0644\u0645 \u064a\u064f\u0633\u0645\u062d \u0628\u0627\u0644\u062d\u0631\u0643\u0629. \u0627\u0633\u062a\u062e\u062f\u0645 \u0627\u0644\u0627\u062a\u062c\u0627\u0647 \u0627\u0644\u064a\u062f\u0648\u064a.",
        "Waiting for a compass reading. Keep your phone flat.":
          "\u0628\u0627\u0646\u062a\u0638\u0627\u0631 \u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0628\u0648\u0635\u0644\u0629. \u0636\u0639 \u0627\u0644\u0647\u0627\u062a\u0641 \u0623\u0641\u0642\u064a\u064b\u0627.",
        "Use the manual bearing on this device.":
          "\u0627\u0633\u062a\u062e\u062f\u0645 \u0627\u0644\u0627\u062a\u062c\u0627\u0647 \u0627\u0644\u064a\u062f\u0648\u064a \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062c\u0647\u0627\u0632.",
        "No compass reading. Use the manual bearing.":
          "\u0644\u0627 \u062a\u062a\u0648\u0641\u0631 \u0642\u0631\u0627\u0621\u0629 \u0644\u0644\u0628\u0648\u0635\u0644\u0629. \u0627\u0633\u062a\u062e\u062f\u0645 \u0627\u0644\u0627\u062a\u062c\u0627\u0647 \u0627\u0644\u064a\u062f\u0648\u064a.",
        "Facing the Qibla":
          "\u0623\u0646\u062a \u0628\u0627\u062a\u062c\u0627\u0647 \u0627\u0644\u0642\u0628\u0644\u0629",
        Turn: "\u0627\u0646\u062d\u0631\u0641",
        "Approximate compass direction":
          "\u0627\u062a\u062c\u0627\u0647 \u0627\u0644\u0628\u0648\u0635\u0644\u0629 \u0627\u0644\u062a\u0642\u0631\u064a\u0628\u064a",
        "Stop compass":
          "\u0625\u064a\u0642\u0627\u0641 \u0627\u0644\u0628\u0648\u0635\u0644\u0629",
        "Enable compass":
          "\u062a\u0641\u0639\u064a\u0644 \u0627\u0644\u0628\u0648\u0635\u0644\u0629",
        Home: "\u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629",
        "School registration":
          "\u0627\u0644\u062a\u0633\u062c\u064a\u0644 \u0641\u064a \u0627\u0644\u0645\u062f\u0631\u0633\u0629",
        "Friday khutbah":
          "\u062e\u0637\u0628\u0629 \u0627\u0644\u062c\u0645\u0639\u0629",
        "Saturday & Sunday":
          "\u0627\u0644\u0633\u0628\u062a \u0648\u0627\u0644\u0623\u062d\u062f",
        "Between Maghrib and Isha":
          "\u0628\u064a\u0646 \u0627\u0644\u0645\u063a\u0631\u0628 \u0648\u0627\u0644\u0639\u0634\u0627\u0621",
        "Islamic Center":
          "\u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064a",
        Lumberton: "\u0644\u0648\u0645\u0628\u0631\u062a\u0648\u0646",
        "104 South Chestnut Street, Lumberton, NC":
          "\u0661\u0660\u0664 \u0634\u0627\u0631\u0639 \u0633\u0627\u0648\u062b \u062a\u0634\u0633\u062a\u0646\u064e\u062a\u060c \u0644\u0648\u0645\u0628\u0631\u062a\u0648\u0646\u060c \u0643\u0627\u0631\u0648\u0644\u0627\u064a\u0646\u0627 \u0627\u0644\u0634\u0645\u0627\u0644\u064a\u0629",
        Directions: "\u0627\u0644\u0627\u062a\u062c\u0627\u0647\u0627\u062a",
        "Prayer hall at the Islamic Center of Lumberton":
          "\u0645\u0635\u0644\u0649 \u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064a \u0641\u064a \u0644\u0648\u0645\u0628\u0631\u062a\u0648\u0646",
        Photo: "\u0635\u0648\u0631\u0629",
        "Toggle slideshow":
          "\u062a\u0634\u063a\u064a\u0644 \u0627\u0644\u0635\u0648\u0631 \u0623\u0648 \u0625\u064a\u0642\u0627\u0641\u0647\u0627",
        "Previous day":
          "\u0627\u0644\u064a\u0648\u0645 \u0627\u0644\u0633\u0627\u0628\u0642",
        "Next day":
          "\u0627\u0644\u064a\u0648\u0645 \u0627\u0644\u062a\u0627\u0644\u064a",
        Iqamah: "\u0627\u0644\u0625\u0642\u0627\u0645\u0629",
        "End of Fajr":
          "\u0646\u0647\u0627\u064a\u0629 \u0648\u0642\u062a \u0627\u0644\u0641\u062c\u0631",
        "Masjid display":"شاشة المسجد",
        "Prayer reminders":
          "\u062a\u0646\u0628\u064a\u0647\u0627\u062a \u0627\u0644\u0635\u0644\u0627\u0629",
        "At the masjid": "\u0641\u064a \u0627\u0644\u0645\u0633\u062c\u062f",
        "Contact us": "\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627",
        Menu: "\u0627\u0644\u0642\u0627\u0626\u0645\u0629",
        "All tools":
          "\u062c\u0645\u064a\u0639 \u0627\u0644\u0623\u062f\u0648\u0627\u062a",
        "Play or pause":
          "\u062a\u0634\u063a\u064a\u0644 \u0623\u0648 \u0625\u064a\u0642\u0627\u0641 \u0645\u0624\u0642\u062a",
        "Next verse":
          "\u0627\u0644\u0622\u064a\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629",
        "Close player":
          "\u0625\u063a\u0644\u0627\u0642 \u0627\u0644\u0645\u0634\u063a\u0644",
        "Begin by asking for Allah\u2019s help. Both names speak of His mercy.":
          "\u0646\u0628\u062f\u0623 \u0645\u0633\u062a\u0639\u064a\u0646\u064a\u0646 \u0628\u0627\u0644\u0644\u0647 \u0645\u0633\u062a\u062d\u0636\u0631\u064a\u0646 \u0631\u062d\u0645\u062a\u0647.",
        "Praise belongs to the One who sustains every part of creation.":
          "\u0627\u0644\u062d\u0645\u062f \u0644\u0644\u0647 \u0631\u0628 \u0627\u0644\u062e\u0644\u0642 \u0623\u062c\u0645\u0639\u064a\u0646.",
        "The mention of mercy follows the description of Allah as Lord.":
          "\u062a\u0630\u0643\u064a\u0631 \u0628\u0631\u062d\u0645\u0629 \u0627\u0644\u0644\u0647 \u0628\u0639\u062f \u0630\u0643\u0631 \u0631\u0628\u0648\u0628\u064a\u062a\u0647.",
        "The Day of Judgment is a reminder of accountability.":
          "\u062a\u0630\u0643\u064a\u0631 \u0628\u064a\u0648\u0645 \u0627\u0644\u062d\u0633\u0627\u0628.",
        "Worship and asking for help are brought together in a direct address to Allah.":
          "\u0646\u062c\u0645\u0639 \u0628\u064a\u0646 \u0625\u0641\u0631\u0627\u062f \u0627\u0644\u0644\u0647 \u0628\u0627\u0644\u0639\u0628\u0627\u062f\u0629 \u0648\u0627\u0644\u0627\u0633\u062a\u0639\u0627\u0646\u0629 \u0628\u0647.",
        "This is a request for guidance and for steadfastness on the right path.":
          "\u0646\u0633\u0623\u0644 \u0627\u0644\u0644\u0647 \u0627\u0644\u0647\u062f\u0627\u064a\u0629 \u0648\u0627\u0644\u062b\u0628\u0627\u062a \u0639\u0644\u0649 \u0627\u0644\u062d\u0642.",
        "The closing verse describes the path by the people who follow it.":
          "\u0648\u0635\u0641 \u0627\u0644\u0637\u0631\u064a\u0642 \u0628\u0630\u0643\u0631 \u0645\u0646 \u0623\u0646\u0639\u0645 \u0627\u0644\u0644\u0647 \u0639\u0644\u064a\u0647\u0645.",
        "Al-Fatihah": "\u0627\u0644\u0641\u0627\u062a\u062d\u0629",
        Alafasy: "\u0627\u0644\u0639\u0641\u0627\u0633\u064a",
        "Arabic size":
          "\u062d\u062c\u0645 \u0627\u0644\u062e\u0637 \u0627\u0644\u0639\u0631\u0628\u064a",
        Speed: "\u0627\u0644\u0633\u0631\u0639\u0629",
        Translation:
          "\u0627\u0644\u062a\u0631\u062c\u0645\u0629 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629",
        Tafseer: "\u0627\u0644\u062a\u0641\u0633\u064a\u0631",
        "Repeat ayah":
          "\u062a\u0643\u0631\u0627\u0631 \u0627\u0644\u0622\u064a\u0629",
        Saved: "\u0645\u062d\u0641\u0648\u0638\u0629",
        Save: "\u062d\u0641\u0638",
        TRANSLATION:
          "\u0627\u0644\u062a\u0631\u062c\u0645\u0629 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629",
        REFLECTION: "\u062a\u062f\u0628\u0631",
        On: "\u0645\u0641\u0639\u0651\u0644",
        Off: "\u0645\u062a\u0648\u0642\u0641",
        "Center services":
          "\u062e\u062f\u0645\u0627\u062a \u0627\u0644\u0645\u0631\u0643\u0632",
        "Select a service to see details here.":
          "\u0627\u062e\u062a\u0631 \u062e\u062f\u0645\u0629 \u0644\u0639\u0631\u0636 \u062a\u0641\u0627\u0635\u064a\u0644\u0647\u0627 \u0647\u0646\u0627.",
        "Every Friday at 1:00 PM":
          "\u0643\u0644 \u062c\u0645\u0639\u0629 \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0648\u0627\u062d\u062f\u0629 \u0638\u0647\u0631\u064b\u0627",
        "Join the congregation for the sermon and Jumuah prayer.":
          "\u0627\u0646\u0636\u0645 \u0625\u0644\u064a\u0646\u0627 \u0644\u062d\u0636\u0648\u0631 \u0627\u0644\u062e\u0637\u0628\u0629 \u0648\u0635\u0644\u0627\u0629 \u0627\u0644\u062c\u0645\u0639\u0629.",
        "Quran, Arabic and Islamic studies.":
          "\u0627\u0644\u0642\u0631\u0622\u0646 \u0648\u0627\u0644\u0644\u063a\u0629 \u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0648\u0627\u0644\u062f\u0631\u0627\u0633\u0627\u062a \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064a\u0629.",
        "Children can drop in to play. No advance registration required.":
          "\u064a\u0645\u0643\u0646 \u0644\u0644\u0623\u0637\u0641\u0627\u0644 \u0627\u0644\u062d\u0636\u0648\u0631 \u0644\u0644\u0639\u0628 \u062f\u0648\u0646 \u062a\u0633\u062c\u064a\u0644 \u0645\u0633\u0628\u0642.",
        Morning: "\u0627\u0644\u0635\u0628\u0627\u062d",
        Evening: "\u0627\u0644\u0645\u0633\u0627\u0621",
        Complete: "\u0627\u0643\u062a\u0645\u0644",
        Count: "\u0639\u062f\u0651",
        Reset: "\u0625\u0639\u0627\u062f\u0629 \u0636\u0628\u0637",
        "Search by name or meaning":
          "\u0627\u0628\u062d\u062b \u0628\u0627\u0644\u0627\u0633\u0645 \u0623\u0648 \u0627\u0644\u0645\u0639\u0646\u0649",
        "Search names":
          "\u0627\u0628\u062d\u062b \u0641\u064a \u0627\u0644\u0623\u0633\u0645\u0627\u0621",
        "Tap once for each remembrance.":
          "\u0627\u0636\u063a\u0637 \u0645\u0631\u0629 \u0644\u0643\u0644 \u062a\u0633\u0628\u064a\u062d\u0629.",
        "sets of 33 completed":
          "\u0645\u062c\u0645\u0648\u0639\u0627\u062a \u0645\u0643\u062a\u0645\u0644\u0629 \u0645\u0646 \u0663\u0663 \u062a\u0633\u0628\u064a\u062d\u0629",
        "Start here": "\u0627\u0628\u062f\u0623 \u0647\u0646\u0627",
        "Learn to pray":
          "\u062a\u0639\u0644\u0645 \u0627\u0644\u0635\u0644\u0627\u0629",
        "Daily life":
          "\u0627\u0644\u062d\u064a\u0627\u0629 \u0627\u0644\u064a\u0648\u0645\u064a\u0629",
        "Words & books":
          "\u0645\u0635\u0637\u0644\u062d\u0627\u062a \u0648\u0643\u062a\u0628",
        "Eligible amount in dollars":
          "\u0627\u0644\u0645\u0628\u0644\u063a \u0627\u0644\u062e\u0627\u0636\u0639 \u0644\u0644\u0632\u0643\u0627\u0629 \u0628\u0627\u0644\u062f\u0648\u0644\u0627\u0631",
        "Simple 2.5% calculation only. Check eligibility with the sheikh.":
          "\u062d\u0633\u0627\u0628 \u0645\u0628\u0633\u0637 \u0628\u0646\u0633\u0628\u0629 \u0662\u066b\u0665\u066a \u0641\u0642\u0637. \u0627\u0633\u0623\u0644 \u0627\u0644\u0634\u064a\u062e \u0639\u0646 \u0634\u0631\u0648\u0637 \u0648\u062c\u0648\u0628 \u0627\u0644\u0632\u0643\u0627\u0629.",
        "On iPhone, use Share in Safari and select Add to Home Screen on the published website.":
          "\u0639\u0644\u0649 \u0622\u064a\u0641\u0648\u0646\u060c \u0627\u0641\u062a\u062d \u0627\u0644\u0645\u0648\u0642\u0639 \u0627\u0644\u0645\u0646\u0634\u0648\u0631 \u0641\u064a \u0633\u0641\u0627\u0631\u064a \u0648\u0627\u0636\u063a\u0637 \u0639\u0644\u0649 \u0645\u0634\u0627\u0631\u0643\u0629 \u062b\u0645 \u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629.",
        "Visit the center":
          "\u0632\u064a\u0627\u0631\u0629 \u0627\u0644\u0645\u0631\u0643\u0632",
        "Come by any time. The sheikh is usually available around Maghrib and Isha.":
          "\u0645\u0631\u062d\u0628\u064b\u0627 \u0628\u0643 \u0641\u064a \u0623\u064a \u0648\u0642\u062a. \u064a\u062a\u0648\u0627\u062c\u062f \u0627\u0644\u0634\u064a\u062e \u0639\u0627\u062f\u0629\u064b \u0639\u0646\u062f \u0635\u0644\u0627\u062a\u064a \u0627\u0644\u0645\u063a\u0631\u0628 \u0648\u0627\u0644\u0639\u0634\u0627\u0621.",
        "Draft a question":
          "\u0627\u0643\u062a\u0628 \u0633\u0624\u0627\u0644\u0643",
        "Private preview draft. Nothing is sent.":
          "\u0645\u0633\u0648\u062f\u0629 \u0644\u0644\u0645\u0639\u0627\u064a\u0646\u0629 \u0641\u0642\u0637. \u0644\u0646 \u064a\u064f\u0631\u0633\u0644 \u0634\u064a\u0621.",
        "Enrollment records will require a secure sign-in. No student records are loaded in this preview.":
          "\u0633\u064a\u062a\u0637\u0644\u0628 \u0639\u0631\u0636 \u0633\u062c\u0644\u0627\u062a \u0627\u0644\u062a\u0633\u062c\u064a\u0644 \u062f\u062e\u0648\u0644\u064b\u0627 \u0622\u0645\u0646\u064b\u0627. \u0644\u0627 \u062a\u0648\u062c\u062f \u0633\u062c\u0644\u0627\u062a \u0637\u0644\u0627\u0628 \u0641\u064a \u0647\u0630\u0647 \u0627\u0644\u0645\u0639\u0627\u064a\u0646\u0629.",
        "A parent or guardian completes this form. Enrollment is confirmed by the center.":
          "\u064a\u0645\u0644\u0623 \u0648\u0644\u064a \u0627\u0644\u0623\u0645\u0631 \u0647\u0630\u0647 \u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0631\u0629 \u0648\u064a\u0624\u0643\u062f \u0627\u0644\u0645\u0631\u0643\u0632 \u0627\u0644\u062a\u0633\u062c\u064a\u0644.",
        "Parent or guardian":
          "\u0627\u0633\u0645 \u0648\u0644\u064a \u0627\u0644\u0623\u0645\u0631",
        Email:
          "\u0627\u0644\u0628\u0631\u064a\u062f \u0627\u0644\u0625\u0644\u0643\u062a\u0631\u0648\u0646\u064a",
        Phone: "\u0627\u0644\u0647\u0627\u062a\u0641",
        "Student names and ages":
          "\u0623\u0633\u0645\u0627\u0621 \u0627\u0644\u0637\u0644\u0627\u0628 \u0648\u0623\u0639\u0645\u0627\u0631\u0647\u0645",
        "Registration preview":
          "\u0645\u0639\u0627\u064a\u0646\u0629 \u0627\u0644\u062a\u0633\u062c\u064a\u0644",
        "Your device": "\u062c\u0647\u0627\u0632\u0643",
        "Preview preferences stay in this browser. In the planned version an optional account could sync bookmarks, reminders and event registrations.":
          "\u062a\u064f\u062d\u0641\u0638 \u0627\u0644\u062a\u0641\u0636\u064a\u0644\u0627\u062a \u0641\u064a \u0647\u0630\u0627 \u0627\u0644\u0645\u062a\u0635\u0641\u062d. \u0642\u062f \u064a\u062a\u064a\u062d \u0627\u0644\u062d\u0633\u0627\u0628 \u0627\u0644\u0627\u062e\u062a\u064a\u0627\u0631\u064a \u0644\u0627\u062d\u0642\u064b\u0627 \u0645\u0632\u0627\u0645\u0646\u0629 \u0627\u0644\u0639\u0644\u0627\u0645\u0627\u062a \u0648\u0627\u0644\u062a\u0646\u0628\u064a\u0647\u0627\u062a \u0648\u0627\u0644\u062a\u0633\u062c\u064a\u0644\u0627\u062a.",
        Today: "\u0627\u0644\u064a\u0648\u0645",
        "This week":
          "\u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639",
        "Try selecting prayers. These preview switches stay on this device and send no alerts.":
          "\u0627\u062e\u062a\u0631 \u0627\u0644\u0635\u0644\u0648\u0627\u062a \u0644\u0644\u062a\u062c\u0631\u0628\u0629. \u062a\u064f\u062d\u0641\u0638 \u0647\u0630\u0647 \u0627\u0644\u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0639\u0644\u0649 \u062c\u0647\u0627\u0632\u0643 \u0648\u0644\u0627 \u062a\u064f\u0631\u0633\u0644 \u062a\u0646\u0628\u064a\u0647\u0627\u062a.",
        "of 7 verses marked for this practice session":
          "\u0645\u0646 \u0667 \u0622\u064a\u0627\u062a \u0641\u064a \u062c\u0644\u0633\u0629 \u0627\u0644\u062d\u0641\u0638",
        "Mark one": "\u062a\u0633\u062c\u064a\u0644 \u0622\u064a\u0629",
        "Bookmark at verse":
          "\u0639\u0644\u0627\u0645\u0629 \u0639\u0646\u062f \u0627\u0644\u0622\u064a\u0629",
        "Start practicing":
          "\u0627\u0628\u062f\u0623 \u0627\u0644\u062d\u0641\u0638",
        "Which prayer begins at sunset?":
          "\u0623\u064a \u0635\u0644\u0627\u0629 \u064a\u0628\u062f\u0623 \u0648\u0642\u062a\u0647\u0627 \u0639\u0646\u062f \u063a\u0631\u0648\u0628 \u0627\u0644\u0634\u0645\u0633\u061f",
        "Correct. Maghrib begins at sunset.":
          "\u0635\u062d\u064a\u062d. \u064a\u062f\u062e\u0644 \u0648\u0642\u062a \u0627\u0644\u0645\u063a\u0631\u0628 \u0639\u0646\u062f \u063a\u0631\u0648\u0628 \u0627\u0644\u0634\u0645\u0633.",
        "Try again. Look for the sunset icon on the timetable.":
          "\u062d\u0627\u0648\u0644 \u0645\u062c\u062f\u062f\u064b\u0627. \u0627\u0628\u062d\u062b \u0639\u0646 \u0631\u0645\u0632 \u0627\u0644\u063a\u0631\u0648\u0628 \u0641\u064a \u0627\u0644\u062c\u062f\u0648\u0644.",
        "Share an idea":
          "\u0634\u0627\u0631\u0643\u0646\u0627 \u0641\u0643\u0631\u062a\u0643",
        "Try the planned anonymous form. Nothing is submitted or stored in this preview.":
          "\u062c\u0631\u0651\u0628 \u0646\u0645\u0648\u0630\u062c \u0627\u0644\u0627\u0642\u062a\u0631\u0627\u062d\u0627\u062a \u0627\u0644\u0645\u062c\u0647\u0648\u0644. \u0644\u0646 \u062a\u064f\u0631\u0633\u0644 \u0623\u0648 \u062a\u064f\u062d\u0641\u0638 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a.",
        "What would you like to see at the center?":
          "\u0645\u0627\u0630\u0627 \u062a\u0648\u062f \u0623\u0646 \u062a\u0631\u0649 \u0641\u064a \u0627\u0644\u0645\u0631\u0643\u0632\u061f",
        "OF LUMBERTON":
          "\u0641\u064a \u0644\u0648\u0645\u0628\u0631\u062a\u0648\u0646",
        "Back to": "\u0639\u0648\u062f\u0629 \u0625\u0644\u0649",
        More: "\u0627\u0644\u0645\u0632\u064a\u062f",
        Tools: "\u0627\u0644\u0623\u062f\u0648\u0627\u062a",
        "Change theme":
          "\u062a\u063a\u064a\u064a\u0631 \u0627\u0644\u0645\u0638\u0647\u0631",
        Donate: "\u062a\u0628\u0631\u0639",
        Close: "\u0625\u063a\u0644\u0627\u0642",
        Next: "\u0627\u0644\u062a\u0627\u0644\u064a",
        "Sample preference only":
          "\u0625\u0639\u062f\u0627\u062f \u062a\u062c\u0631\u064a\u0628\u064a \u0641\u0642\u0637",
        Prayer: "\u0627\u0644\u0635\u0644\u0627\u0629",
        of: "\u0641\u064a",
        athan: "\u0627\u0644\u0623\u0630\u0627\u0646",
        iqamah: "\u0627\u0644\u0625\u0642\u0627\u0645\u0629",
        sunrise: "\u0627\u0644\u0634\u0631\u0648\u0642",
        Athan: "\u0627\u0644\u0623\u0630\u0627\u0646",
        in: "\u0628\u0639\u062f",
        alerts: "\u062a\u0646\u0628\u064a\u0647\u0627\u062a",
        "Manual view \u00b7 North is up":
          "\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u064a\u062f\u0648\u064a \u00b7 \u0627\u0644\u0634\u0645\u0627\u0644 \u0644\u0644\u0623\u0639\u0644\u0649",
        "Lumberton, NC \u00b7":
          "\u0644\u0648\u0645\u0628\u0631\u062a\u0648\u0646 \u00b7",
        "Al-Fatihah \u00b7":
          "\u0627\u0644\u0641\u0627\u062a\u062d\u0629 \u00b7",
        "Daily reflection \u00b7":
          "\u062d\u062f\u064a\u062b \u0627\u0644\u064a\u0648\u0645 \u00b7",
        "Text size \u00b7":
          "\u062d\u062c\u0645 \u0627\u0644\u062e\u0637 \u00b7",
        "Reduce motion \u00b7":
          "\u062a\u0642\u0644\u064a\u0644 \u0627\u0644\u062d\u0631\u0643\u0629 \u00b7",
        "Open reader \u00b7":
          "\u0627\u0641\u062a\u062d \u0627\u0644\u0645\u0635\u062d\u0641 \u00b7",
        "2 Sunnah before \u00b7 2 obligatory":
          "\u0631\u0643\u0639\u062a\u0627\u0646 \u0633\u0646\u0629 \u062b\u0645 \u0631\u0643\u0639\u062a\u0627\u0646 \u0641\u0631\u0636",
        "4 obligatory \u00b7 4 Sunnah before and 2 after":
          "\u0664 \u0641\u0631\u0636 \u00b7 \u0664 \u0633\u0646\u0629 \u0642\u0628\u0644 \u0627\u0644\u0641\u0631\u0636 \u0648\u0631\u0643\u0639\u062a\u0627\u0646 \u0628\u0639\u062f\u0647",
        "3 obligatory \u00b7 2 Sunnah after":
          "\u0663 \u0641\u0631\u0636 \u00b7 \u0631\u0643\u0639\u062a\u0627\u0646 \u0633\u0646\u0629 \u0628\u0639\u062f\u0647\u0627",
        "4 obligatory \u00b7 2 Sunnah after":
          "\u0664 \u0641\u0631\u0636 \u00b7 \u0631\u0643\u0639\u062a\u0627\u0646 \u0633\u0646\u0629 \u0628\u0639\u062f\u0647\u0627",
        "Every Friday \u00b7 1:00 PM":
          "\u0643\u0644 \u062c\u0645\u0639\u0629 \u00b7 \u0661:\u0660\u0660 \u0638\u0647\u0631\u064b\u0627",
        "Preview \u00b7 Lumberton time (ET)":
          "\u0645\u0639\u0627\u064a\u0646\u0629 \u00b7 \u0628\u062a\u0648\u0642\u064a\u062a \u0644\u0648\u0645\u0628\u0631\u062a\u0648\u0646",
        "Design preview \u00b7 Sample clock":
          "\u0645\u0639\u0627\u064a\u0646\u0629 \u0627\u0644\u062a\u0635\u0645\u064a\u0645 \u00b7 \u0633\u0627\u0639\u0629 \u062a\u062c\u0631\u064a\u0628\u064a\u0629",
        "Reading sample \u00b7 7 ayahs \u00b7 Translation by Muhammad Asad":
          "\u0646\u0645\u0648\u0630\u062c \u0644\u0644\u062a\u0644\u0627\u0648\u0629 \u00b7 \u0667 \u0622\u064a\u0627\u062a \u00b7 \u0627\u0644\u062a\u0631\u062c\u0645\u0629 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629 \u0644\u0645\u062d\u0645\u062f \u0623\u0633\u062f",
        "Quran, Arabic and Islamic studies \u00b7 $100 per month. Pay through the Donate button or in cash at the center.":
          "\u0627\u0644\u0642\u0631\u0622\u0646 \u0648\u0627\u0644\u0639\u0631\u0628\u064a\u0629 \u0648\u0627\u0644\u062f\u0631\u0627\u0633\u0627\u062a \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064a\u0629 \u00b7 \u0661\u0660\u0660 \u062f\u0648\u0644\u0627\u0631 \u0634\u0647\u0631\u064a\u064b\u0627. \u0627\u062f\u0641\u0639 \u0639\u0628\u0631 \u0632\u0631 \u0627\u0644\u062a\u0628\u0631\u0639 \u0623\u0648 \u0646\u0642\u062f\u064b\u0627 \u0641\u064a \u0627\u0644\u0645\u0631\u0643\u0632.",
        "Preview only \u00b7 Please use example data. Nothing is sent or saved.":
          "\u0644\u0644\u0645\u0639\u0627\u064a\u0646\u0629 \u0641\u0642\u0637 \u00b7 \u0627\u0633\u062a\u0639\u0645\u0644 \u0628\u064a\u0627\u0646\u0627\u062a \u062a\u062c\u0631\u064a\u0628\u064a\u0629. \u0644\u0646 \u062a\u064f\u062d\u0641\u0638 \u0623\u0648 \u062a\u064f\u0631\u0633\u0644 \u0627\u0644\u0628\u064a\u0627\u0646\u0627\u062a.",
        "Subhan Allahi wa bihamdihi \u00b7 Glory and praise be to Allah.":
          "\u062a\u0646\u0632\u064a\u0647 \u0627\u0644\u0644\u0647 \u0648\u062d\u0645\u062f\u0647",
        "Ayat al-Kursi \u00b7 Quran 2:255":
          "\u0622\u064a\u0629 \u0627\u0644\u0643\u0631\u0633\u064a",
        "Al-Ikhlas": "\u0627\u0644\u0625\u062e\u0644\u0627\u0635",
        "Al-Falaq": "\u0627\u0644\u0641\u0644\u0642",
        "An-Nas": "\u0627\u0644\u0646\u0627\u0633",
        "Ask for the good of the hours ahead":
          "\u0633\u0624\u0627\u0644 \u0627\u0644\u0644\u0647 \u062e\u064a\u0631 \u0627\u0644\u064a\u0648\u0645 \u0623\u0648 \u0627\u0644\u0644\u064a\u0644\u0629",
        "Life, death and return to Allah":
          "\u0627\u0644\u062d\u064a\u0627\u0629 \u0648\u0627\u0644\u0645\u0648\u062a \u0648\u0627\u0644\u0646\u0634\u0648\u0631",
        "Sayyid al-Istighfar \u00b7 Asking forgiveness":
          "\u0633\u064a\u062f \u0627\u0644\u0627\u0633\u062a\u063a\u0641\u0627\u0631",
        "Bearing witness to faith":
          "\u0627\u0644\u0625\u0634\u0647\u0627\u062f \u0639\u0644\u0649 \u0627\u0644\u062a\u0648\u062d\u064a\u062f",
        "Gratitude for every blessing":
          "\u0634\u0643\u0631 \u0627\u0644\u0646\u0639\u0645",
        "Health and protection":
          "\u0627\u0644\u0639\u0627\u0641\u064a\u0629 \u0648\u0627\u0644\u062d\u0641\u0638",
        "Reliance on Allah":
          "\u0627\u0644\u062a\u0648\u0643\u0644 \u0639\u0644\u0649 \u0627\u0644\u0644\u0647",
        "Well-being in this life and the next":
          "\u0627\u0644\u0639\u0627\u0641\u064a\u0629 \u0641\u064a \u0627\u0644\u062f\u0646\u064a\u0627 \u0648\u0627\u0644\u0622\u062e\u0631\u0629",
        "Protection from doing harm":
          "\u0627\u0644\u0627\u0633\u062a\u0639\u0627\u0630\u0629 \u0645\u0646 \u0627\u0644\u0634\u0631",
        "Seeking safety in Allah\u2019s name":
          "\u0627\u0644\u062d\u0641\u0638 \u0628\u0627\u0633\u0645 \u0627\u0644\u0644\u0647",
        "Contentment with faith":
          "\u0627\u0644\u0631\u0636\u0627 \u0628\u0627\u0644\u0644\u0647",
        "Asking the Ever-Living for help":
          "\u062f\u0639\u0627\u0621 \u0627\u0644\u062d\u064a \u0627\u0644\u0642\u064a\u0648\u0645",
        "Blessings and guidance":
          "\u0627\u0644\u0628\u0631\u0643\u0629 \u0648\u0627\u0644\u0647\u062f\u0627\u064a\u0629",
        "The natural disposition of faith":
          "\u0627\u0644\u0641\u0637\u0631\u0629",
        "Glory and praise":
          "\u0627\u0644\u062a\u0633\u0628\u064a\u062d \u0648\u0627\u0644\u062a\u062d\u0645\u064a\u062f",
        "Affirming Allah\u2019s oneness \u00b7 Once if unable to do ten":
          "\u0627\u0644\u062a\u0647\u0644\u064a\u0644",
        "Affirming Allah\u2019s oneness \u00b7 Morning":
          "\u062a\u0647\u0644\u064a\u0644 \u0627\u0644\u0635\u0628\u0627\u062d",
        "Praise beyond measure":
          "\u0627\u0644\u062a\u0633\u0628\u064a\u062d \u0639\u062f\u062f \u0627\u0644\u062e\u0644\u0642",
        "Beneficial knowledge after Fajr":
          "\u0637\u0644\u0628 \u0627\u0644\u0639\u0644\u0645 \u0627\u0644\u0646\u0627\u0641\u0639 \u0628\u0639\u062f \u0627\u0644\u0641\u062c\u0631",
        "Repentance \u00b7 Daily total":
          "\u0627\u0644\u0627\u0633\u062a\u063a\u0641\u0627\u0631 \u0627\u0644\u064a\u0648\u0645\u064a",
        "Protection from harm":
          "\u0627\u0644\u062a\u0639\u0648\u0630 \u0645\u0646 \u0627\u0644\u0623\u0630\u0649",
        "Blessings upon the Prophet \ufdfa":
          "\u0627\u0644\u0635\u0644\u0627\u0629 \u0639\u0644\u0649 \u0627\u0644\u0646\u0628\u064a \ufdfa",
      },
      arGuide = [
        "<p>\u0625\u0630\u0627 \u0627\u0642\u062a\u0631\u0628 \u0645\u0648\u0639\u062f \u0627\u0644\u0635\u0644\u0627\u0629\u060c \u0627\u0646\u062a\u0642\u0644 \u0625\u0644\u0649 \u00ab\u062a\u0639\u0644\u0651\u0645 \u0627\u0644\u0635\u0644\u0627\u0629\u00bb. \u064a\u0645\u0643\u0646\u0643 \u0627\u0644\u062a\u062f\u0631\u0628 \u0645\u0639 \u0623\u062d\u062f \u0627\u0644\u0645\u0635\u0644\u064a\u0646 \u062d\u062a\u0649 \u0644\u0648 \u0644\u0645 \u062a\u062d\u0641\u0638 \u0627\u0644\u0623\u0630\u0643\u0627\u0631 \u0628\u0639\u062f.</p>\n<details><summary>\u0628\u0645\u0627\u0630\u0627 \u0623\u0628\u062f\u0623\u061f</summary>\n<p>\u0627\u0644\u064a\u0648\u0645\u060c \u062a\u0639\u0631\u0651\u0641 \u0639\u0644\u0649 \u0645\u0639\u0646\u0649 \u0627\u0644\u0634\u0647\u0627\u062f\u0629\u060c \u0648\u062a\u062d\u0642\u0642 \u0645\u0646 \u0648\u0642\u062a \u0627\u0644\u0635\u0644\u0627\u0629 \u0627\u0644\u0642\u0627\u062f\u0645\u0629 \u0648\u0627\u0628\u062d\u062b \u0639\u0646 \u0645\u0643\u0627\u0646 \u0637\u0627\u0647\u0631 \u0644\u0644\u0635\u0644\u0627\u0629. \u0627\u0637\u0644\u0628 \u0645\u0646 \u0623\u062d\u062f \u0627\u0644\u0645\u0635\u0644\u064a\u0646 \u0623\u0646 \u064a\u0631\u064a\u0643 \u0643\u064a\u0641 \u062a\u062a\u0648\u0636\u0623 \u0648\u064a\u0642\u0641 \u0628\u062c\u0627\u0646\u0628\u0643 \u0641\u064a \u0627\u0644\u0635\u0641.</p>\n<p>\u0647\u0630\u0627 \u0627\u0644\u0623\u0633\u0628\u0648\u0639\u060c \u0631\u062a\u0651\u0628 \u064a\u0648\u0645\u0643 \u062d\u0648\u0644 \u0627\u0644\u0635\u0644\u0648\u0627\u062a \u0627\u0644\u062e\u0645\u0633. \u0627\u0633\u062a\u0645\u0639 \u0625\u0644\u0649 \u0627\u0644\u0641\u0627\u062a\u062d\u0629 \u0622\u064a\u0629 \u0622\u064a\u0629 \u0648\u0643\u0631\u0651\u0631 \u0643\u0644 \u0622\u064a\u0629 \u0628\u0635\u0648\u062a \u0645\u0633\u0645\u0648\u0639. \u0627\u0637\u0644\u0628 \u0645\u0646 \u0645\u0639\u0644\u0651\u0645 \u0623\u0646 \u064a\u0633\u062a\u0645\u0639 \u0625\u0644\u064a\u0643 \u0648\u0627\u0633\u0623\u0644\u0647 \u0641\u064a \u0632\u064a\u0627\u0631\u062a\u0643 \u0627\u0644\u0642\u0627\u062f\u0645\u0629 \u0639\u0645\u0627 \u064a\u0635\u0639\u0628 \u0639\u0644\u064a\u0643 \u0646\u0637\u0642\u0647.</p>\n\n\n<p>\u0627\u0628\u062f\u0623 \u0628\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u062a\u064a \u062a\u0645\u0633\u0651 \u064a\u0648\u0645\u0643. \u0625\u0646 \u0627\u0642\u062a\u0631\u0628 \u0631\u0645\u0636\u0627\u0646 \u0641\u0627\u0633\u0623\u0644 \u0639\u0646 \u0627\u0644\u0635\u064a\u0627\u0645\u060c \u0648\u0625\u0646 \u062f\u064f\u0639\u064a\u062a \u0625\u0644\u0649 \u0639\u0634\u0627\u0621 \u0639\u0627\u0626\u0644\u064a \u0641\u0627\u0642\u0631\u0623 \u0639\u0646 \u0627\u0644\u0637\u0639\u0627\u0645 \u0641\u064a \u0642\u0633\u0645 \u0627\u0644\u062d\u064a\u0627\u0629 \u0627\u0644\u064a\u0648\u0645\u064a\u0629.</p>\n</details>\n<details><summary>\u0627\u0644\u0625\u064a\u0645\u0627\u0646 \u0648\u0627\u0644\u0634\u0647\u0627\u062f\u0629</summary>\n<p>\u0646\u0639\u0628\u062f \u0627\u0644\u0644\u0647 \u0648\u062d\u062f\u0647 \u0648\u0646\u0624\u0645\u0646 \u0623\u0646 \u0645\u062d\u0645\u062f\u064b\u0627 \ufdfa \u0631\u0633\u0648\u0644 \u0627\u0644\u0644\u0647. \u0627\u0644\u0634\u0647\u0627\u062f\u0629 \u0625\u0642\u0631\u0627\u0631 \u0635\u0627\u062f\u0642 \u0628\u0647\u0630\u0627 \u0627\u0644\u0625\u064a\u0645\u0627\u0646. \u064a\u0645\u0643\u0646\u0643 \u0623\u0646 \u062a\u0633\u0623\u0644 \u0627\u0644\u0634\u064a\u062e \u0639\u0646 \u0645\u0639\u0646\u0627\u0647\u0627 \u0642\u0628\u0644 \u0623\u0646 \u062a\u0642\u0648\u0644\u0647\u0627.</p>\n<p>\u0623\u064e\u0634\u0652\u0647\u064e\u062f\u064f \u0623\u064e\u0646\u0652 \u0644\u064e\u0627 \u0625\u0650\u0644\u064e\u0647\u064e \u0625\u0650\u0644\u064e\u0651\u0627 \u0627\u0644\u0644\u064e\u0651\u0647\u064f \u0648\u064e\u0623\u064e\u0634\u0652\u0647\u064e\u062f\u064f \u0623\u064e\u0646\u064e\u0651 \u0645\u064f\u062d\u064e\u0645\u064e\u0651\u062f\u064b\u0627 \u0631\u064e\u0633\u064f\u0648\u0644\u064f \u0627\u0644\u0644\u064e\u0651\u0647\u0650</p>\n<p>Ashhadu an la ilaha illa Allah, wa ashhadu anna Muhammadan rasul Allah.</p>\n<p>\u0623\u0634\u0647\u062f \u0623\u0646 \u0644\u0627 \u0625\u0644\u0647 \u0625\u0644\u0627 \u0627\u0644\u0644\u0647 \u0648\u0623\u0634\u0647\u062f \u0623\u0646 \u0645\u062d\u0645\u062f\u064b\u0627 \u0631\u0633\u0648\u0644 \u0627\u0644\u0644\u0647.</p>\n<p>\u0623\u0631\u0643\u0627\u0646 \u0627\u0644\u0625\u0633\u0644\u0627\u0645 \u062e\u0645\u0633\u0629: \u0627\u0644\u0634\u0647\u0627\u062f\u062a\u0627\u0646\u060c \u0648\u0627\u0644\u0635\u0644\u0627\u0629\u060c \u0648\u0627\u0644\u0632\u0643\u0627\u0629\u060c \u0648\u0635\u0648\u0645 \u0631\u0645\u0636\u0627\u0646\u060c \u0648\u062d\u062c \u0627\u0644\u0628\u064a\u062a \u0644\u0645\u0646 \u0627\u0633\u062a\u0637\u0627\u0639.</p></details><details><summary>\u0628\u0645\u0627\u0630\u0627 \u064a\u0624\u0645\u0646 \u0627\u0644\u0645\u0633\u0644\u0645\u0648\u0646\u061f</summary>\n<p>\u062a\u0628\u064a\u0651\u0646 \u0623\u0631\u0643\u0627\u0646 \u0627\u0644\u0625\u0633\u0644\u0627\u0645 \u0627\u0644\u062e\u0645\u0633\u0629 \u0623\u0639\u0645\u0627\u0644 \u0627\u0644\u0639\u0628\u0627\u062f\u0629\u060c \u0648\u062a\u0628\u064a\u0651\u0646 \u0623\u0631\u0643\u0627\u0646 \u0627\u0644\u0625\u064a\u0645\u0627\u0646 \u0627\u0644\u0633\u062a\u0629 \u0645\u0627 \u0646\u0624\u0645\u0646 \u0628\u0647.</p>\n<ol><li>\u0627\u0644\u0644\u0647 \u0648\u0627\u062d\u062f \u0646\u0639\u0628\u062f\u0647 \u0648\u062d\u062f\u0647 \u0648\u0646\u062f\u0639\u0648\u0647 \u0645\u0628\u0627\u0634\u0631\u0629.</li>\n<li>\u0627\u0644\u0645\u0644\u0627\u0626\u0643\u0629 \u0639\u0628\u0627\u062f \u0644\u0644\u0647 \u064a\u0646\u0641\u0651\u0630\u0648\u0646 \u0623\u0648\u0627\u0645\u0631\u0647.</li>\n<li>\u0623\u0646\u0632\u0644 \u0627\u0644\u0644\u0647 \u0627\u0644\u0643\u062a\u0628 \u0644\u0647\u062f\u0627\u064a\u0629 \u0627\u0644\u0646\u0627\u0633\u060c \u0648\u062e\u0627\u062a\u0645\u0647\u0627 \u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u0643\u0631\u064a\u0645.</li>\n<li>\u0623\u0631\u0633\u0644 \u0627\u0644\u0644\u0647 \u0631\u0633\u0644\u064b\u0627 \u0645\u0646\u0647\u0645 \u0625\u0628\u0631\u0627\u0647\u064a\u0645 \u0648\u0645\u0648\u0633\u0649 \u0648\u0639\u064a\u0633\u0649 \u0648\u0645\u062d\u0645\u062f \u062e\u0627\u062a\u0645 \u0627\u0644\u0646\u0628\u064a\u064a\u0646\u060c \u0639\u0644\u064a\u0647\u0645 \u0627\u0644\u0635\u0644\u0627\u0629 \u0648\u0627\u0644\u0633\u0644\u0627\u0645.</li>\n<li>\u064a\u0628\u0639\u062b \u0627\u0644\u0644\u0647 \u0627\u0644\u0646\u0627\u0633 \u064a\u0648\u0645 \u0627\u0644\u0642\u064a\u0627\u0645\u0629 \u0648\u064a\u062d\u0627\u0633\u0628\u0647\u0645 \u0639\u0644\u0649 \u0623\u0639\u0645\u0627\u0644\u0647\u0645.</li>\n<li>\u0627\u0644\u0642\u062f\u0631 \u0647\u0648 \u062a\u0642\u062f\u064a\u0631 \u0627\u0644\u0644\u0647 \u0644\u0644\u0623\u0645\u0648\u0631. \u0646\u0624\u0645\u0646 \u0628\u0639\u0644\u0645 \u0627\u0644\u0644\u0647 \u0648\u0642\u062f\u0631\u0647 \u0648\u0646\u062a\u062d\u0645\u0644 \u0645\u0633\u0624\u0648\u0644\u064a\u0629 \u0627\u062e\u062a\u064a\u0627\u0631\u0627\u062a\u0646\u0627.</li>\n</ol>\n</details>\n<details><summary>\u0643\u064a\u0641 \u0623\u0639\u0631\u0641 \u0645\u0627 \u064a\u062c\u0628 \u0639\u0644\u064a\u0651\u061f</summary>\n<p>\u0642\u062f \u064a\u0635\u0641 \u0627\u0644\u0645\u0639\u0644\u0651\u0645 \u0627\u0644\u0641\u0639\u0644 \u0628\u0623\u0646\u0647 \u0648\u0627\u062c\u0628 \u0623\u0648 \u0645\u0633\u062a\u062d\u0628 \u0623\u0648 \u0645\u0628\u0627\u062d \u0623\u0648 \u0645\u0643\u0631\u0648\u0647 \u0623\u0648 \u0645\u062d\u0631\u0651\u0645. \u0641\u0627\u0644\u0635\u0644\u0648\u0627\u062a \u0627\u0644\u062e\u0645\u0633 \u0648\u0627\u062c\u0628\u0629\u060c \u0648\u0647\u0646\u0627\u0643 \u0635\u0644\u0648\u0627\u062a \u0623\u062e\u0631\u0649 \u064a\u062a\u0637\u0648\u0651\u0639 \u0628\u0647\u0627 \u0627\u0644\u0645\u0633\u0644\u0645.</p>\n<p>\u0625\u0630\u0627 \u0627\u062e\u062a\u0644\u0641\u062a \u0627\u0644\u0646\u0635\u0627\u0626\u062d\u060c \u0641\u0627\u0633\u0623\u0644 \u0639\u0645\u0651\u0627 \u062b\u0628\u062a \u0641\u064a \u0627\u0644\u0642\u0631\u0622\u0646 \u0623\u0648 \u0627\u0644\u0633\u0646\u0629\u060c \u0648\u0645\u0627 \u0627\u062e\u062a\u0644\u0641 \u0641\u064a\u0647 \u0627\u0644\u0639\u0644\u0645\u0627\u0621\u060c \u0648\u0645\u0627 \u0647\u0648 \u0639\u0627\u062f\u0629 \u0639\u0627\u0626\u0644\u064a\u0629. \u0648\u0645\u0646 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0645\u0641\u064a\u062f\u0629 \u00ab\u0647\u0644 \u062a\u0635\u062d\u0651 \u0635\u0644\u0627\u062a\u064a \u0625\u0646 \u062a\u0631\u0643\u062a \u0647\u0630\u0627 \u0627\u0644\u0641\u0639\u0644\u061f\u00bb</p>\n\n</details>\n<details><summary>\u0632\u064a\u0627\u0631\u0629 \u0627\u0644\u0645\u0633\u062c\u062f</summary>\n<p>\u0639\u0646\u0648\u0627\u0646\u0646\u0627 \u0661\u0660\u0664 \u0633\u0627\u0648\u062b \u062a\u0634\u0633\u062a\u0646\u064e\u062a\u060c \u0644\u0648\u0645\u0628\u0631\u062a\u0648\u0646 \u062e\u0644\u0641 \u0627\u0644\u0645\u0643\u062a\u0628\u0629 \u0627\u0644\u0639\u0627\u0645\u0629. \u0627\u062e\u0644\u0639 \u062d\u0630\u0627\u0621\u0643 \u0639\u0646\u062f \u0645\u062f\u062e\u0644 \u0627\u0644\u0645\u0635\u0644\u0649 \u0648\u0623\u063a\u0644\u0642 \u0635\u0648\u062a \u0647\u0627\u062a\u0641\u0643 \u0648\u0627\u0633\u0623\u0644 \u0639\u0646 \u0645\u0643\u0627\u0646 \u0627\u0644\u0648\u0636\u0648\u0621 \u0648\u0627\u0644\u0635\u0641\u0648\u0641.</p>\n<p>\u0627\u0637\u0644\u0628 \u0645\u0646 \u0623\u062d\u062f \u0627\u0644\u0645\u0635\u0644\u064a\u0646 \u062a\u0639\u0644\u064a\u0645\u0643 \u0627\u0644\u0648\u0636\u0648\u0621 \u0648\u0642\u0631\u0627\u0621\u0629 \u0627\u0644\u0641\u0627\u062a\u062d\u0629 \u0648\u0627\u0644\u0635\u0644\u0627\u0629 \u0645\u0639\u0643.</p>\n<strong>\u062a\u0648\u0627\u0635\u0644 \u0645\u0639\u0646\u0627</strong></details>",
        "<p>\u0627\u0633\u062a\u062e\u062f\u0645 \u0627\u0644\u062e\u0637\u0648\u0627\u062a \u0627\u0644\u062a\u0627\u0644\u064a\u0629 \u0644\u0644\u062a\u062f\u0631\u0651\u0628. \u0642\u0628\u0644 \u0627\u0644\u0627\u0646\u0636\u0645\u0627\u0645 \u0625\u0644\u0649 \u0627\u0644\u062c\u0645\u0627\u0639\u0629\u060c \u0636\u0639 \u0647\u0627\u062a\u0641\u0643 \u0639\u0644\u0649 \u0627\u0644\u0635\u0627\u0645\u062a \u0648\u0627\u0633\u0623\u0644 \u0623\u064a\u0646 \u062a\u0642\u0641.</p>\n<details><summary>\u0627\u0644\u0635\u0644\u0648\u0627\u062a \u0627\u0644\u062e\u0645\u0633</summary>\n<p>\u0627\u0644\u0623\u0630\u0627\u0646 \u0625\u0639\u0644\u0627\u0646 \u062f\u062e\u0648\u0644 \u0627\u0644\u0648\u0642\u062a \u0648\u0627\u0644\u0625\u0642\u0627\u0645\u0629 \u0628\u062f\u0627\u064a\u0629 \u0635\u0644\u0627\u0629 \u0627\u0644\u062c\u0645\u0627\u0639\u0629. \u0627\u0644\u0631\u0643\u0639\u0629 \u0648\u062d\u062f\u0629 \u0645\u0646 \u0627\u0644\u0635\u0644\u0627\u0629. \u0647\u0630\u0647 \u0623\u0639\u062f\u0627\u062f \u0631\u0643\u0639\u0627\u062a \u0627\u0644\u0641\u0631\u0636.</p>\n<ul><li>\u0627\u0644\u0641\u062c\u0631 \u0642\u0628\u0644 \u0627\u0644\u0634\u0631\u0648\u0642 \u00b7 \u0631\u0643\u0639\u062a\u0627\u0646</li><li>\u0627\u0644\u0638\u0647\u0631 \u00b7 \u0623\u0631\u0628\u0639 \u0631\u0643\u0639\u0627\u062a</li><li>\u0627\u0644\u0639\u0635\u0631 \u00b7 \u0623\u0631\u0628\u0639 \u0631\u0643\u0639\u0627\u062a</li><li>\u0627\u0644\u0645\u063a\u0631\u0628 \u00b7 \u062b\u0644\u0627\u062b \u0631\u0643\u0639\u0627\u062a</li><li>\u0627\u0644\u0639\u0634\u0627\u0621 \u00b7 \u0623\u0631\u0628\u0639 \u0631\u0643\u0639\u0627\u062a</li></ul>\n<p>\u062a\u0628\u062f\u0623 \u062e\u0637\u0628\u0629 \u0627\u0644\u062c\u0645\u0639\u0629 \u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0648\u0627\u062d\u062f\u0629 \u0638\u0647\u0631\u064b\u0627 \u0648\u062a\u0644\u064a\u0647\u0627 \u0631\u0643\u0639\u062a\u0627 \u0627\u0644\u062c\u0645\u0639\u0629.</p><strong>\u0645\u0648\u0627\u0642\u064a\u062a \u0627\u0644\u0635\u0644\u0627\u0629</strong></details><details><summary>\u0627\u0644\u0648\u0636\u0648\u0621 \u062e\u0637\u0648\u0629 \u0628\u062e\u0637\u0648\u0629</summary>\n<ol><li>\u0627\u0646\u0648\u0650 \u0627\u0644\u0637\u0647\u0627\u0631\u0629 \u0641\u064a \u0642\u0644\u0628\u0643 \u0648\u0642\u0644 \u0628\u0633\u0645 \u0627\u0644\u0644\u0647.</li>\n<li>\u0627\u063a\u0633\u0644 \u0643\u0641\u064a\u0643 \u0625\u0644\u0649 \u0627\u0644\u0631\u0633\u063a\u064a\u0646 \u062b\u0644\u0627\u062b\u064b\u0627 \u0648\u0628\u064a\u0646 \u0627\u0644\u0623\u0635\u0627\u0628\u0639.</li>\n<li>\u062a\u0645\u0636\u0645\u0636 \u0648\u0627\u0633\u062a\u0646\u0634\u0642 \u0627\u0644\u0645\u0627\u0621 \u0628\u0631\u0641\u0642 \u062b\u0645 \u0627\u0633\u062a\u0646\u062b\u0631 \u062b\u0644\u0627\u062b \u0645\u0631\u0627\u062a.</li>\n<li>\u0627\u063a\u0633\u0644 \u0648\u062c\u0647\u0643 \u0645\u0646 \u0645\u0646\u0628\u062a \u0627\u0644\u0634\u0639\u0631 \u0625\u0644\u0649 \u0627\u0644\u0630\u0642\u0646 \u0648\u0645\u0646 \u0627\u0644\u0623\u0630\u0646 \u0625\u0644\u0649 \u0627\u0644\u0623\u0630\u0646 \u062b\u0644\u0627\u062b\u064b\u0627.</li>\n<li>\u0627\u063a\u0633\u0644 \u064a\u062f\u064a\u0643 \u0625\u0644\u0649 \u0627\u0644\u0645\u0631\u0641\u0642\u064a\u0646 \u0628\u062f\u0621\u064b\u0627 \u0628\u0627\u0644\u064a\u0645\u064a\u0646 \u062b\u0645 \u0627\u0644\u064a\u0633\u0627\u0631 \u062b\u0644\u0627\u062b\u064b\u0627.</li>\n<li>\u0627\u0645\u0633\u062d \u0631\u0623\u0633\u0643 \u0645\u0631\u0629 \u0628\u064a\u062f\u064a\u0646 \u0645\u0628\u0644\u0644\u062a\u064a\u0646 \u0648\u0627\u0645\u0633\u062d \u0623\u0630\u0646\u064a\u0643.</li>\n<li>\u0627\u063a\u0633\u0644 \u0627\u0644\u0642\u062f\u0645\u064a\u0646 \u0625\u0644\u0649 \u0627\u0644\u0643\u0639\u0628\u064a\u0646 \u0648\u0628\u064a\u0646 \u0627\u0644\u0623\u0635\u0627\u0628\u0639 \u062b\u0644\u0627\u062b\u064b\u0627 \u0628\u062f\u0621\u064b\u0627 \u0628\u0627\u0644\u064a\u0645\u064a\u0646.</li></ol>\n<p>\u062c\u062f\u062f \u0627\u0644\u0648\u0636\u0648\u0621 \u0628\u0639\u062f \u0642\u0636\u0627\u0621 \u0627\u0644\u062d\u0627\u062c\u0629 \u0623\u0648 \u062e\u0631\u0648\u062c \u0627\u0644\u0631\u064a\u062d. \u0627\u0633\u0623\u0644 \u0627\u0644\u0634\u064a\u062e \u0639\u0646 \u0627\u0644\u063a\u0633\u0644 \u0648\u0627\u0644\u062a\u064a\u0645\u0645 \u0625\u0630\u0627 \u0627\u062d\u062a\u062c\u062a.</p>\n<strong>Quran 5:6</strong> \u00b7 <strong>Bukhari 159</strong></details><details><summary>\u0642\u0628\u0644 \u062a\u0643\u0628\u064a\u0631\u0629 \u0627\u0644\u0625\u062d\u0631\u0627\u0645</summary>\n<p>\u062a\u0623\u0643\u062f \u0645\u0646 \u062f\u062e\u0648\u0644 \u0648\u0642\u062a \u0627\u0644\u0635\u0644\u0627\u0629\u060c \u0648\u062a\u0648\u0636\u0623 \u0625\u0646 \u0627\u062d\u062a\u062c\u062a \u0625\u0644\u0649 \u0630\u0644\u0643. \u0627\u062e\u062a\u0631 \u0645\u0643\u0627\u0646\u064b\u0627 \u0637\u0627\u0647\u0631\u064b\u0627\u060c \u0648\u0627\u0644\u0628\u0633 \u062b\u064a\u0627\u0628\u064b\u0627 \u0637\u0627\u0647\u0631\u0629 \u062a\u0633\u062a\u0631 \u0627\u0644\u0639\u0648\u0631\u0629\u060c \u0648\u0627\u0633\u062a\u0642\u0628\u0644 \u0627\u0644\u0642\u0628\u0644\u0629\u060c \u0623\u064a \u062c\u0647\u0629 \u0627\u0644\u0643\u0639\u0628\u0629 \u0641\u064a \u0645\u0643\u0629. \u0648\u0644\u0627 \u064a\u0634\u062a\u0631\u0637 \u0648\u062c\u0648\u062f \u0633\u062c\u0627\u062f\u0629 \u0635\u0644\u0627\u0629.</p>\n<p>\u0627\u0646\u0648\u0650 \u0628\u0642\u0644\u0628\u0643 \u0627\u0644\u0635\u0644\u0627\u0629 \u0627\u0644\u062a\u064a \u0633\u062a\u0624\u062f\u064a\u0647\u0627. \u0625\u0646 \u0643\u0646\u062a \u0644\u0627 \u062a\u0632\u0627\u0644 \u062a\u062a\u0639\u0644\u0645 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0641\u0627\u0633\u0623\u0644 \u0627\u0644\u0625\u0645\u0627\u0645 \u0639\u0645\u0651\u0627 \u062a\u0642\u0648\u0644\u0647 \u0631\u064a\u062b\u0645\u0627 \u062a\u062d\u0641\u0638 \u0627\u0644\u0641\u0627\u062a\u062d\u0629.</p>\n\n</details>\n<details><summary>\u0627\u0644\u0635\u0644\u0627\u0629 \u0628\u0627\u0644\u062a\u0641\u0635\u064a\u0644</summary>\n<p>\u062a\u0637\u0647\u0651\u0631 \u0648\u0627\u0644\u0628\u0633 \u0644\u0628\u0627\u0633\u064b\u0627 \u0633\u0627\u062a\u0631\u064b\u0627 \u0648\u0627\u062e\u062a\u0631 \u0645\u0643\u0627\u0646\u064b\u0627 \u0637\u0627\u0647\u0631\u064b\u0627 \u0648\u0627\u0633\u062a\u0642\u0628\u0644 \u0627\u0644\u0642\u0628\u0644\u0629 \u0648\u0627\u0646\u0648\u0650 \u0627\u0644\u0635\u0644\u0627\u0629. \u0627\u062a\u0628\u0639 \u0627\u0644\u0625\u0645\u0627\u0645 \u0641\u064a \u0627\u0644\u062c\u0645\u0627\u0639\u0629 \u0648\u0644\u0627 \u062a\u0633\u0628\u0642\u0647.</p>\n<ol><li>\u0627\u0631\u0641\u0639 \u064a\u062f\u064a\u0643 \u0648\u0643\u0628\u0651\u0631: \u0627\u0644\u0644\u0647 \u0623\u0643\u0628\u0631\u060c \u062b\u0645 \u0636\u0639 \u0627\u0644\u064a\u0645\u0646\u0649 \u0639\u0644\u0649 \u0627\u0644\u064a\u0633\u0631\u0649.</li>\n<li>\u0627\u0642\u0631\u0623 \u0627\u0644\u0641\u0627\u062a\u062d\u0629 \u062b\u0645 \u0633\u0648\u0631\u0629 \u0642\u0635\u064a\u0631\u0629 \u0645\u062b\u0644 \u0627\u0644\u0625\u062e\u0644\u0627\u0635.</li>\n<li>\u0643\u0628\u0651\u0631 \u0648\u0627\u0631\u0643\u0639 \u0648\u0636\u0639 \u064a\u062f\u064a\u0643 \u0639\u0644\u0649 \u0631\u0643\u0628\u062a\u064a\u0643 \u0648\u0642\u0644 \u0633\u0628\u062d\u0627\u0646 \u0631\u0628\u064a \u0627\u0644\u0639\u0638\u064a\u0645 \u062b\u0644\u0627\u062b\u064b\u0627.</li>\n<li>\u0627\u0631\u0641\u0639 \u0645\u0646 \u0627\u0644\u0631\u0643\u0648\u0639 \u0642\u0627\u0626\u0644\u064b\u0627 \u0633\u0645\u0639 \u0627\u0644\u0644\u0647 \u0644\u0645\u0646 \u062d\u0645\u062f\u0647 \u0625\u0646 \u0643\u0646\u062a \u0645\u0646\u0641\u0631\u062f\u064b\u0627\u060c \u062b\u0645 \u0631\u0628\u0646\u0627 \u0648\u0644\u0643 \u0627\u0644\u062d\u0645\u062f.</li>\n<li>\u0643\u0628\u0651\u0631 \u0648\u0627\u0633\u062c\u062f \u0639\u0644\u0649 \u0627\u0644\u062c\u0628\u0647\u0629 \u0648\u0627\u0644\u0623\u0646\u0641 \u0648\u0627\u0644\u0643\u0641\u064a\u0646 \u0648\u0627\u0644\u0631\u0643\u0628\u062a\u064a\u0646 \u0648\u0623\u0637\u0631\u0627\u0641 \u0627\u0644\u0642\u062f\u0645\u064a\u0646. \u0642\u0644 \u0633\u0628\u062d\u0627\u0646 \u0631\u0628\u064a \u0627\u0644\u0623\u0639\u0644\u0649 \u062b\u0644\u0627\u062b\u064b\u0627.</li>\n<li>\u0643\u0628\u0651\u0631 \u0648\u0627\u062c\u0644\u0633 \u0648\u0642\u0644 \u0631\u0628 \u0627\u063a\u0641\u0631 \u0644\u064a. \u062b\u0645 \u0643\u0628\u0651\u0631 \u0648\u0627\u0633\u062c\u062f \u0645\u0631\u0629 \u062b\u0627\u0646\u064a\u0629. \u062a\u0645\u062a \u0627\u0644\u0631\u0643\u0639\u0629 \u0627\u0644\u0623\u0648\u0644\u0649.</li>\n<li>\u0643\u0628\u0651\u0631 \u0648\u0642\u0645 \u0644\u0644\u0631\u0643\u0639\u0629 \u0627\u0644\u062b\u0627\u0646\u064a\u0629 \u0648\u0643\u0631\u0631 \u0627\u0644\u0642\u0631\u0627\u0621\u0629 \u0648\u0627\u0644\u0631\u0643\u0648\u0639 \u0648\u0627\u0644\u0633\u062c\u062f\u062a\u064a\u0646 \u062b\u0645 \u0627\u062c\u0644\u0633 \u0644\u0644\u062a\u0634\u0647\u062f.</li></ol>\n \n<h3>\u0627\u0644\u062a\u0634\u0647\u062f</h3>\n<p>\u0627\u0644\u062a\u062d\u064a\u0627\u062a \u0644\u0644\u0647 \u0648\u0627\u0644\u0635\u0644\u0648\u0627\u062a \u0648\u0627\u0644\u0637\u064a\u0628\u0627\u062a\u060c \u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064a\u0643 \u0623\u064a\u0647\u0627 \u0627\u0644\u0646\u0628\u064a \u0648\u0631\u062d\u0645\u0629 \u0627\u0644\u0644\u0647 \u0648\u0628\u0631\u0643\u0627\u062a\u0647\u060c \u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064a\u0646\u0627 \u0648\u0639\u0644\u0649 \u0639\u0628\u0627\u062f \u0627\u0644\u0644\u0647 \u0627\u0644\u0635\u0627\u0644\u062d\u064a\u0646\u060c \u0623\u0634\u0647\u062f \u0623\u0646 \u0644\u0627 \u0625\u0644\u0647 \u0625\u0644\u0627 \u0627\u0644\u0644\u0647 \u0648\u0623\u0634\u0647\u062f \u0623\u0646 \u0645\u062d\u0645\u062f\u064b\u0627 \u0639\u0628\u062f\u0647 \u0648\u0631\u0633\u0648\u0644\u0647.</p>\n<p>At-tahiyyatu lillahi was-salawatu wat-tayyibat. As-salamu \u2018alayka ayyuhan-nabiyyu wa rahmatullahi wa barakatuh. As-salamu \u2018alayna wa \u2018ala \u2018ibadillahis-salihin. Ashhadu an la ilaha illa Allah, wa ashhadu anna Muhammadan \u2018abduhu wa rasuluh.</p>\n<p>\u0641\u064a \u0627\u0644\u0635\u0644\u0627\u0629 \u0627\u0644\u062b\u0644\u0627\u062b\u064a\u0629 \u0623\u0648 \u0627\u0644\u0631\u0628\u0627\u0639\u064a\u0629 \u0642\u0645 \u0628\u0639\u062f \u0627\u0644\u062a\u0634\u0647\u062f \u0627\u0644\u0623\u0648\u0644 \u0648\u0623\u062a\u0645 \u0628\u0642\u064a\u0629 \u0627\u0644\u0631\u0643\u0639\u0627\u062a \u0628\u0627\u0644\u0641\u0627\u062a\u062d\u0629 \u062b\u0645 \u0627\u062c\u0644\u0633 \u0644\u0644\u062a\u0634\u0647\u062f \u0627\u0644\u0623\u062e\u064a\u0631.</p>\n<h3>\u0627\u0644\u0635\u0644\u0627\u0629 \u0627\u0644\u0625\u0628\u0631\u0627\u0647\u064a\u0645\u064a\u0629 \u0648\u0627\u0644\u062a\u0633\u0644\u064a\u0645</h3>\n<p>\u0627\u0644\u0644\u0647\u0645 \u0635\u0644 \u0639\u0644\u0649 \u0645\u062d\u0645\u062f \u0648\u0639\u0644\u0649 \u0622\u0644 \u0645\u062d\u0645\u062f \u0643\u0645\u0627 \u0635\u0644\u064a\u062a \u0639\u0644\u0649 \u0625\u0628\u0631\u0627\u0647\u064a\u0645 \u0648\u0639\u0644\u0649 \u0622\u0644 \u0625\u0628\u0631\u0627\u0647\u064a\u0645 \u0625\u0646\u0643 \u062d\u0645\u064a\u062f \u0645\u062c\u064a\u062f\u060c \u0627\u0644\u0644\u0647\u0645 \u0628\u0627\u0631\u0643 \u0639\u0644\u0649 \u0645\u062d\u0645\u062f \u0648\u0639\u0644\u0649 \u0622\u0644 \u0645\u062d\u0645\u062f \u0643\u0645\u0627 \u0628\u0627\u0631\u0643\u062a \u0639\u0644\u0649 \u0625\u0628\u0631\u0627\u0647\u064a\u0645 \u0648\u0639\u0644\u0649 \u0622\u0644 \u0625\u0628\u0631\u0627\u0647\u064a\u0645 \u0625\u0646\u0643 \u062d\u0645\u064a\u062f \u0645\u062c\u064a\u062f.</p>\n<p>Allahumma salli \u2018ala Muhammad wa \u2018ala ali Muhammad, kama sallayta \u2018ala Ibrahim wa \u2018ala ali Ibrahim, innaka Hamidun Majid. Allahumma barik \u2018ala Muhammad wa \u2018ala ali Muhammad, kama barakta \u2018ala Ibrahim wa \u2018ala ali Ibrahim, innaka Hamidun Majid.</p>\n<p>\u0633\u0644\u0651\u0645 \u0639\u0646 \u0627\u0644\u064a\u0645\u064a\u0646 \u062b\u0645 \u0627\u0644\u064a\u0633\u0627\u0631 \u0642\u0627\u0626\u0644\u064b\u0627 \u0627\u0644\u0633\u0644\u0627\u0645 \u0639\u0644\u064a\u0643\u0645 \u0648\u0631\u062d\u0645\u0629 \u0627\u0644\u0644\u0647.</p>\n<strong>Bukhari 757</strong> \u00b7 <strong>831</strong> \u00b7 <strong>3370</strong></details><details><summary>\u0628\u0639\u062f \u0627\u0644\u0635\u0644\u0627\u0629</summary>\n<p>\u0627\u0633\u062a\u063a\u0641\u0631 \u0627\u0644\u0644\u0647 \u0628\u0639\u062f \u0627\u0644\u0635\u0644\u0627\u0629\u060c \u0648\u064a\u0645\u0643\u0646\u0643 \u0642\u0648\u0644 \u00ab\u0623\u0633\u062a\u063a\u0641\u0631 \u0627\u0644\u0644\u0647\u00bb \u062b\u0644\u0627\u062b \u0645\u0631\u0627\u062a. \u062b\u0645 \u0627\u0637\u0644\u0628 \u0645\u0646 \u0623\u062d\u062f \u0627\u0644\u0645\u0635\u0644\u064a\u0646 \u0623\u0646 \u064a\u0634\u0627\u0647\u062f\u0643 \u0648\u0623\u0646\u062a \u062a\u062a\u062f\u0631\u0651\u0628 \u0639\u0644\u0649 \u0631\u0643\u0639\u0629 \u0648\u064a\u0639\u0644\u0651\u0645\u0643 \u0634\u064a\u0626\u064b\u0627 \u0648\u0627\u062d\u062f\u064b\u0627 \u0644\u062a\u062d\u0633\u064a\u0646\u0647\u0627.</p>\n<p>\u0642\u0628\u0644 \u0623\u0646 \u062a\u063a\u0627\u062f\u0631\u060c \u062a\u062d\u0642\u0651\u0642 \u0645\u0646 \u0645\u0648\u0639\u062f \u0627\u0644\u0635\u0644\u0627\u0629 \u0627\u0644\u062a\u0627\u0644\u064a\u0629. \u0648\u0625\u0630\u0627 \u0648\u0627\u062c\u0647\u062a\u0643 \u0635\u0639\u0648\u0628\u0629 \u0628\u0633\u0628\u0628 \u0627\u0644\u0639\u0645\u0644 \u0623\u0648 \u0627\u0644\u062f\u0631\u0627\u0633\u0629 \u0641\u0627\u0633\u0623\u0644 \u0627\u0644\u0634\u064a\u062e \u0639\u0646 \u062d\u0627\u0644\u062a\u0643.</p>\n<strong>\u0645\u0648\u0627\u0642\u064a\u062a \u0627\u0644\u0635\u0644\u0627\u0629</strong></details>\n",
        "<details><summary>\u0627\u0644\u0637\u0639\u0627\u0645 \u0627\u0644\u062d\u0644\u0627\u0644 \u0645\u0639 \u0627\u0644\u0639\u0627\u0626\u0644\u0629</summary>\n<p>\u064a\u0645\u0643\u0646\u0643 \u0645\u0634\u0627\u0631\u0643\u0629 \u0623\u0647\u0644\u0643 \u0627\u0644\u0648\u062c\u0628\u0627\u062a \u0627\u0644\u0645\u0623\u0644\u0648\u0641\u0629. \u0627\u0633\u0623\u0644 \u0639\u0646 \u0627\u0644\u0645\u0643\u0648\u0651\u0646\u0627\u062a \u0628\u0645\u0627 \u0641\u064a\u0647\u0627 \u0627\u0644\u0645\u0631\u0642 \u0648\u0627\u0644\u062f\u0647\u0648\u0646. \u062a\u062c\u0646\u0651\u0628 \u0644\u062d\u0645 \u0627\u0644\u062e\u0646\u0632\u064a\u0631 \u0648\u0627\u0644\u0645\u0633\u0643\u0631\u0627\u062a. \u0625\u0646 \u0644\u0645 \u062a\u0639\u0631\u0641 \u0645\u0635\u062f\u0631 \u0627\u0644\u0644\u062d\u0645 \u0641\u0627\u0633\u0623\u0644 \u0639\u0646\u0647 \u0623\u0648 \u0623\u062d\u0636\u0631 \u0637\u0628\u0642\u064b\u0627 \u064a\u0646\u0627\u0633\u0628\u0643 \u0648\u064a\u0643\u0641\u064a \u0644\u0644\u0645\u0634\u0627\u0631\u0643\u0629.</p>\n<p>\u064a\u0645\u0643\u0646\u0643 \u0623\u0646 \u062a\u0642\u0648\u0644 \u00ab\u0623\u062a\u0637\u0644\u0651\u0639 \u0644\u0644\u0639\u0634\u0627\u0621 \u0645\u0639\u0643\u0645. \u0647\u0644 \u064a\u0645\u0643\u0646 \u0623\u0646 \u0646\u062a\u0631\u0643 \u0628\u0639\u0636 \u0627\u0644\u0623\u0631\u0632 \u062c\u0627\u0646\u0628\u064b\u0627 \u0642\u0628\u0644 \u0625\u0636\u0627\u0641\u0629 \u0645\u0631\u0642 \u0627\u0644\u0644\u062d\u0645\u061f \u0633\u0623\u062d\u0636\u0631 \u0637\u0628\u0642 \u0639\u062f\u0633 \u0644\u0644\u062c\u0645\u064a\u0639\u00bb.</p>\n</details>\n<details><summary>\u0627\u0644\u0623\u0647\u0644 \u0648\u0627\u0644\u0644\u0628\u0627\u0633 \u0648\u0627\u0644\u0645\u062c\u062a\u0645\u0639</summary>\n<p>\u0623\u062d\u0633\u0646 \u0625\u0644\u0649 \u0648\u0627\u0644\u062f\u064a\u0643 \u0648\u0623\u0642\u0627\u0631\u0628\u0643 \u0648\u0644\u0648 \u0627\u062e\u062a\u0644\u0641 \u0627\u0644\u062f\u064a\u0646. \u064a\u0645\u0643\u0646\u0643 \u0627\u0644\u0627\u0639\u062a\u0630\u0627\u0631 \u0628\u0623\u062f\u0628 \u0639\u0646 \u0645\u0634\u0627\u0631\u0643\u0629 \u062f\u064a\u0646\u064a\u0629 \u0645\u0639 \u0639\u0631\u0636 \u0627\u0644\u0645\u0633\u0627\u0639\u062f\u0629 \u0641\u064a \u0625\u0639\u062f\u0627\u062f \u0627\u0644\u0637\u0639\u0627\u0645 \u0623\u0648 \u062a\u0631\u062a\u064a\u0628 \u0632\u064a\u0627\u0631\u0629 \u0623\u062e\u0631\u0649.</p>\n<p>\u0627\u062e\u062a\u0631 \u0644\u0632\u064a\u0627\u0631\u062a\u0643 \u0627\u0644\u0623\u0648\u0644\u0649 \u0645\u0644\u0627\u0628\u0633 \u0641\u0636\u0641\u0627\u0636\u0629 \u063a\u064a\u0631 \u0634\u0641\u0627\u0641\u0629\u060c \u0648\u0627\u0633\u0623\u0644 \u0639\u0646 \u0644\u0628\u0627\u0633 \u0627\u0644\u0635\u0644\u0627\u0629. \u064a\u0645\u0643\u0646\u0643 \u0627\u0644\u0627\u062d\u062a\u0641\u0627\u0638 \u0628\u0637\u0631\u0627\u0632 \u0644\u0628\u0627\u0633\u0643 \u0627\u0644\u0645\u0639\u062a\u0627\u062f. \u0625\u0646 \u0636\u063a\u0637 \u0639\u0644\u064a\u0643 \u0623\u062d\u062f \u0644\u0627\u062a\u062e\u0627\u0630 \u0642\u0631\u0627\u0631 \u0641\u062e\u0630 \u0648\u0642\u062a\u0643 \u0648\u0627\u0633\u062a\u0634\u0631 \u0645\u0639\u0644\u0651\u0645\u064b\u0627 \u0645\u0648\u062b\u0648\u0642\u064b\u0627 \u0639\u0644\u0649 \u0627\u0646\u0641\u0631\u0627\u062f.</p>\n<strong>Quran 31:15</strong></details>\n<details><summary>\u0631\u0645\u0636\u0627\u0646 \u0627\u0644\u0623\u0648\u0644</summary>\n<p>\u062a\u0623\u0643\u062f \u0645\u0646 \u0627\u0644\u062a\u0648\u0627\u0631\u064a\u062e \u0645\u0639 \u0627\u0644\u0645\u0633\u062c\u062f. \u062a\u0646\u0627\u0648\u0644 \u0627\u0644\u0633\u062d\u0648\u0631 \u0642\u0628\u0644 \u0627\u0644\u0641\u062c\u0631\u060c \u0641\u0627\u0644\u0635\u064a\u0627\u0645 \u064a\u0628\u062f\u0623 \u0639\u0646\u062f \u0627\u0644\u0641\u062c\u0631 \u0642\u0628\u0644 \u0627\u0644\u0634\u0631\u0648\u0642. \u0627\u0645\u062a\u0646\u0639 \u0639\u0646 \u0627\u0644\u0637\u0639\u0627\u0645 \u0648\u0627\u0644\u0634\u0631\u0627\u0628 \u0648\u0627\u0644\u062c\u0645\u0627\u0639 \u062d\u062a\u0649 \u063a\u0631\u0648\u0628 \u0627\u0644\u0634\u0645\u0633\u060c \u0648\u0623\u0641\u0637\u0631 \u0639\u0646\u062f \u0627\u0644\u0645\u063a\u0631\u0628.</p>\n<p>\u0627\u062e\u062a\u0631 \u062e\u064f\u0644\u064f\u0642\u064b\u0627 \u062a\u062a\u062f\u0631\u0651\u0628 \u0639\u0644\u064a\u0647 \u0645\u0639 \u0627\u0644\u0635\u064a\u0627\u0645\u060c \u0645\u062b\u0644 \u0643\u0641\u0651 \u0627\u0644\u0644\u0633\u0627\u0646 \u0639\u0646 \u0627\u0644\u0631\u062f\u0651 \u0627\u0644\u062c\u0627\u0631\u062d. \u0627\u0633\u0623\u0644 \u0627\u0644\u0625\u0645\u0627\u0645 \u0639\u0646 \u0627\u0644\u0633\u0641\u0631 \u0623\u0648 \u0627\u0644\u0638\u0631\u0648\u0641 \u0627\u0644\u0623\u062e\u0631\u0649 \u0627\u0644\u062a\u064a \u062a\u0624\u062b\u0631 \u0641\u064a \u0627\u0644\u0635\u064a\u0627\u0645.</p>\n\n</details>\n<details><summary>\u0627\u0644\u0632\u0643\u0627\u0629 \u0648\u0627\u0644\u0635\u062f\u0642\u0629 \u0648\u0627\u0644\u062d\u062c</summary>\n<p>\u062a\u062c\u0628 \u0627\u0644\u0632\u0643\u0627\u0629 \u0639\u0646\u062f \u062a\u062d\u0642\u0642 \u0634\u0631\u0648\u0637\u0647\u0627\u060c \u0623\u0645\u0627 \u0627\u0644\u0635\u062f\u0642\u0629 \u0641\u062a\u0637\u0648\u0651\u0639. \u0625\u0646 \u0644\u0645 \u062a\u0639\u0631\u0641 \u0647\u0644 \u062a\u062c\u0628 \u0639\u0644\u064a\u0643 \u0627\u0644\u0632\u0643\u0627\u0629 \u0641\u0627\u0633\u0623\u0644 \u0639\u0646 \u0646\u0648\u0639 \u0627\u0644\u0645\u0627\u0644 \u0627\u0644\u0630\u064a \u062a\u0645\u0644\u0643\u0647 \u0648\u0627\u0644\u0646\u0635\u0627\u0628 \u0648\u0645\u062f\u0629 \u0645\u0644\u0643\u0643 \u0644\u0647.</p>\n<p>\u0627\u0644\u062d\u062c \u0642\u0635\u062f \u0645\u0643\u0629 \u0644\u0623\u062f\u0627\u0621 \u0627\u0644\u0645\u0646\u0627\u0633\u0643\u060c \u0648\u0647\u0648 \u0648\u0627\u062c\u0628 \u0645\u0631\u0629 \u0641\u064a \u0627\u0644\u0639\u0645\u0631 \u0639\u0644\u0649 \u0627\u0644\u0645\u0633\u062a\u0637\u064a\u0639. \u062a\u0639\u0644\u0651\u0645 \u0627\u0644\u0645\u0646\u0627\u0633\u0643 \u0645\u0639 \u0645\u0639\u0644\u0651\u0645 \u0642\u0628\u0644 \u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u0633\u0641\u0631.</p>\n</details>\n<details><summary>\u0645\u0627\u0630\u0627 \u0623\u0641\u0639\u0644 \u0625\u0646 \u0623\u062e\u0637\u0623\u062a\u061f</summary>\n<p>\u0627\u0644\u062a\u0648\u0628\u0629 \u0631\u062c\u0648\u0639 \u0625\u0644\u0649 \u0627\u0644\u0644\u0647. \u0623\u0642\u0644\u0639 \u0639\u0646 \u0627\u0644\u0630\u0646\u0628\u060c \u0648\u0627\u0646\u062f\u0645 \u0639\u0644\u064a\u0647\u060c \u0648\u0627\u0633\u062a\u063a\u0641\u0631 \u0627\u0644\u0644\u0647 \u0648\u0627\u0639\u0632\u0645 \u0639\u0644\u0649 \u0639\u062f\u0645 \u0627\u0644\u0639\u0648\u062f\u0629 \u0625\u0644\u064a\u0647. \u0648\u0625\u0646 \u062a\u0639\u0644\u0651\u0642 \u0627\u0644\u0623\u0645\u0631 \u0628\u062d\u0642 \u0634\u062e\u0635 \u0622\u062e\u0631 \u0641\u0627\u0633\u0639\u064e \u0625\u0644\u0649 \u0631\u062f\u0651 \u0627\u0644\u062d\u0642.</p>\n<p>\u0625\u0646 \u062a\u0623\u062e\u0631\u062a \u0641\u064a \u0631\u062f\u0651 \u0634\u064a\u0621 \u0627\u0633\u062a\u0639\u0631\u062a\u0647\u060c \u0641\u0623\u0639\u062f\u0647 \u0648\u0627\u0639\u062a\u0630\u0631 \u0648\u0627\u062a\u0641\u0642 \u0641\u064a \u0627\u0644\u0645\u0631\u0629 \u0627\u0644\u0642\u0627\u062f\u0645\u0629 \u0639\u0644\u0649 \u0645\u0648\u0639\u062f \u0648\u0627\u0636\u062d \u0644\u0625\u0639\u0627\u062f\u062a\u0647. \u0648\u0625\u0646 \u062a\u0639\u0642\u0651\u062f \u0627\u0644\u0623\u0645\u0631 \u0641\u0627\u0637\u0644\u0628 \u0627\u0644\u0645\u0634\u0648\u0631\u0629 \u0639\u0644\u0649 \u0627\u0646\u0641\u0631\u0627\u062f.</p>\n\n</details>\n",
        "<h3>\u0643\u0644\u0645\u0627\u062a \u062a\u0633\u0645\u0639\u0647\u0627 \u0641\u064a \u0627\u0644\u0645\u0633\u062c\u062f</h3>\n<dl><dt>Imam \u00b7 \u0625\u0645\u0627\u0645</dt><dd>\u0645\u0646 \u064a\u0624\u0645\u0651 \u0627\u0644\u0646\u0627\u0633 \u0641\u064a \u0627\u0644\u0635\u0644\u0627\u0629.</dd>\n<dt>Salah \u00b7 \u0635\u0644\u0627\u0629</dt><dd>\u0639\u0628\u0627\u062f\u0629 \u0628\u0623\u0642\u0648\u0627\u0644 \u0648\u0623\u0641\u0639\u0627\u0644 \u0645\u062e\u0635\u0648\u0635\u0629.</dd>\n<dt>Du\u2019a \u00b7 \u062f\u0639\u0627\u0621</dt><dd>\u0623\u0646 \u062a\u0633\u0623\u0644 \u0627\u0644\u0644\u0647 \u062d\u0627\u062c\u062a\u0643 \u0645\u0628\u0627\u0634\u0631\u0629.</dd>\n<dt>Wudu \u00b7 \u0648\u0636\u0648\u0621</dt><dd>\u0637\u0647\u0627\u0631\u0629 \u0645\u062e\u0635\u0648\u0635\u0629 \u0627\u0633\u062a\u0639\u062f\u0627\u062f\u064b\u0627 \u0644\u0644\u0635\u0644\u0627\u0629.</dd>\n<dt>Athan \u00b7 \u0623\u0630\u0627\u0646</dt><dd>\u0646\u062f\u0627\u0621 \u062f\u062e\u0648\u0644 \u0648\u0642\u062a \u0627\u0644\u0635\u0644\u0627\u0629.</dd>\n<dt>Iqamah \u00b7 \u0625\u0642\u0627\u0645\u0629</dt><dd>\u0646\u062f\u0627\u0621 \u0627\u0644\u0628\u062f\u0621 \u0628\u0635\u0644\u0627\u0629 \u0627\u0644\u062c\u0645\u0627\u0639\u0629.</dd>\n<dt>Rak\u2019ah \u00b7 \u0631\u0643\u0639\u0629</dt><dd>\u0648\u062d\u062f\u0629 \u0645\u0646 \u0627\u0644\u0635\u0644\u0627\u0629 \u0641\u064a\u0647\u0627 \u0631\u0643\u0648\u0639 \u0648\u0633\u062c\u062f\u062a\u0627\u0646.</dd>\n<dt>Sunnah \u00b7 \u0633\u0646\u0651\u0629</dt><dd>\u0647\u062f\u064a \u0627\u0644\u0646\u0628\u064a \ufdfa\u060c \u0648\u0642\u062f \u062a\u064f\u0637\u0644\u0642 \u0641\u064a \u0628\u0639\u0636 \u0627\u0644\u0633\u064a\u0627\u0642\u0627\u062a \u0639\u0644\u0649 \u0627\u0644\u0639\u0645\u0644 \u0627\u0644\u0645\u0633\u062a\u062d\u0628.</dd>\n<dt>Surah \u00b7 \u0633\u0648\u0631\u0629</dt><dd>\u062c\u0632\u0621 \u0645\u0646 \u0627\u0644\u0642\u0631\u0622\u0646 \u064a\u0636\u0645 \u0639\u062f\u062f\u064b\u0627 \u0645\u0646 \u0627\u0644\u0622\u064a\u0627\u062a.</dd>\n<dt>Tafseer \u00b7 \u062a\u0641\u0633\u064a\u0631</dt><dd>\u0628\u064a\u0627\u0646 \u0645\u0639\u0627\u0646\u064a \u0627\u0644\u0642\u0631\u0622\u0646 \u0627\u0644\u0643\u0631\u064a\u0645.</dd>\n</dl><h3>\u0644\u0644\u0645\u0637\u0627\u0644\u0639\u0629 \u0628\u0627\u0644\u0644\u063a\u0629 \u0627\u0644\u0625\u0646\u062c\u0644\u064a\u0632\u064a\u0629</h3>\n<div><strong>Fahd Salem Bahammam \u00b7 The New Muslim Guide</strong><small>\u0643\u062a\u0627\u0628 \u00b7 \u0628\u0631\u0651 \u0627\u0644\u0648\u0627\u0644\u062f\u064a\u0646 \u0635 \u0662\u0661\u0669 \u0648\u0627\u0644\u0623\u062e\u0644\u0627\u0642 \u0635 \u0662\u0662\u0666.</small>\n</div><div><strong>The New Muslim Guide online</strong><small>\u0627\u0642\u0631\u0623 \u0639\u0646 \u0627\u0644\u0623\u062d\u0643\u0627\u0645 \u0627\u0644\u062e\u0645\u0633\u0629 \u0648\u0643\u064a\u0641\u064a\u0629 \u0627\u0644\u0633\u0624\u0627\u0644 \u0639\u0646 \u0627\u0644\u062d\u0643\u0645 \u0627\u0644\u0634\u0631\u0639\u064a.</small>\n</div><div><strong>Muslim Converts \u00b7 New Muslim Guide</strong><small>\u0627\u0644\u062f\u0631\u0648\u0633 \u0645\u0646 \u0662 \u0625\u0644\u0649 \u0669 \u0639\u0646 \u0623\u0648\u0644\u0648\u064a\u0627\u062a \u0627\u0644\u062a\u0639\u0644\u0651\u0645 \u0648\u0627\u0644\u0635\u0644\u0627\u0629 \u0648\u0627\u0644\u0637\u0639\u0627\u0645 \u0648\u0631\u0645\u0636\u0627\u0646.</small>\n</div><div><strong>Anwar Wright \u00b7 A Comprehensive Guide for the New Muslim</strong><small>\u0643\u062a\u0627\u0628 \u00b7 \u0627\u0644\u0641\u0635\u0648\u0644 \u0667 \u0648\u0662\u0661 \u0648\u0663\u0664 \u0648\u0663\u0667 \u0639\u0646 \u0627\u0644\u0625\u064a\u0645\u0627\u0646 \u0648\u0627\u0644\u0627\u0633\u062a\u0639\u062f\u0627\u062f \u0644\u0644\u0635\u0644\u0627\u0629 \u0648\u0627\u0644\u062a\u0648\u0628\u0629 \u0648\u0627\u0644\u0645\u0635\u0637\u0644\u062d\u0627\u062a.</small>\n</div>",
      ];
    let rtlMode = false;
    function trL(s) {
      if (!rtlMode || typeof s !== "string") return s;
      const k = s.trim();
      if (Object.hasOwn(lexicon, k)) return s.replace(k, lexicon[k]);
      if (k.startsWith("Back to ")) return "عودة إلى " + trL(k.slice(8));
      return s
        .replace(/^Photo /, "صورة ")
        .replace(/^Iqamah /, "الإقامة ")
        .replace(/^Bookmark at verse /, "علامة عند الآية ")
        .replace("° from true north", "° من الشمال الحقيقي")
        .replace("Turn ", "انحرف ")
        .replace("right", "يمينًا")
        .replace("left", "يسارًا")
        .replace("Bukhari", "البخاري")
        .replace("Muslim ", "مسلم ")
        .replace(" · ET", " · بتوقيت لومبرتون");
    }
    function uiEl(tag, props, ...children) {
 children=children.map(x=>x==='Memorization'?(rtlMode?'الحفظ والمراجعة':'Hifz & Revision'):x);

      if (rtlMode) {
        if (props)
          for (const key of ["aria-label", "alt", "placeholder"])
            if (props[key]) props = { ...props, [key]: trL(props[key]) };
        children = children.map(trL);
      }
      return u.default.createElement(tag, props, ...children);
    }
    const links6 = {
      "Prayer times": [
        ["Prayer times", "Daily athan and iqamah", "الأذان والإقامة لكل يوم"],
        [
          "Monthly timetable",
          "Compare, print or save the month",
          "عرض الشهر وطباعته وتنزيله",
          "Events",
        ],
        ["Masjid display","Full-screen prayer board","شاشة مواقيت الصلاة","Prayer times"],
        ["Reminders", "Choose which prayers to follow", "اختر تنبيهات الصلاة"],
        ["Qibla", "Find the direction of Makkah", "تحديد اتجاه مكة"],
      ],
      "Islamic tools": [
        [
          "Quran",
          "Read, listen and explore tafseer",
          "التلاوة والاستماع والتفسير",
        ],
        [
          "Morning & evening Adhkar",
          "Follow each remembrance",
          "أذكارك مع عداد للتكرار",
        ],
        [
          "99 Names of Allah",
          "Browse the beautiful names",
          "تصفّح الأسماء الحسنى",
        ],
        ["Tasbeeh", "Count your dhikr", "عدّ التسبيحات"],
        [
          "New Muslim guide",
          "Learn the basics step by step",
          "تعلّم الأساسيات خطوة بخطوة",
        ],
        ["Memorization", "Learn, recite and review", "احفظ وسمّع وراجع"],
      ],
      Community: [
        [
          "Events",
          "See what’s happening this week",
          "تعرّف على فعاليات الأسبوع",
        ],
        [
          "Weekend school",
          "Classes, tuition and registration",
          "الدروس والرسوم والتسجيل",
        ],
        [
          "Center services",
          "Explore all six services",
          "تصفّح خدمات المركز الست",
          "Community",
        ],
        [
          "Ask the Sheikh",
          "Plan a visit or draft a question",
          "خطط لزيارة أو اكتب سؤالك",
        ],
        ["Suggestions", "Share ideas for the center", "اقترح أفكارًا للمركز"],
        ["Contact", "Phone, email and address", "الهاتف والبريد والعنوان"],
      ],
      Menu: [
        ["Islamic tools", "Open the full collection", "جميع الأدوات الإسلامية"],
        [
          "Community",
          "Activities and center services",
          "الفعاليات وخدمات المركز",
        ],
        ["Qibla", "Find the direction of Makkah", "تحديد اتجاه مكة"],
        ["Quran", "Read and listen", "القراءة والاستماع"],
        [
          "Prayer times",
          "Daily and monthly schedules",
          "المواقيت اليومية والشهرية",
        ],
        ["Reminders", "Prayer notification settings", "إعدادات التنبيهات"],
        ["Profile", "Bookmarks and preferences", "العلامات والتفضيلات"],
        ["Contact", "Get in touch with the center", "تواصل مع المركز"],
        ["Reading settings", "Text size and motion", "حجم النص والحركة"],
      ],
    };
    function Nav6({ go, current, monthly }) {
      const el = uiEl,
        [active, set] = u.useState(""),
        [fixed, pin] = u.useState(false),
        root = u.useRef(null),
        timer = u.useRef(null);
      const cancel = () => clearTimeout(timer.current);
      const close = () => {
        cancel();
        set("");
        pin(false);
      };
      const enter = (name) => {
        cancel();
        if (active !== name) {
          pin(false);
          set(name);
        }
      };
      const id = (n) =>
        n === "Menu" ? "moreLinks" : "drop-" + n.replaceAll(" ", "-");
      const trigger = (n) =>
        root.current?.querySelector('[aria-controls="' + id(n) + '"]');
      const leave = () => {
        if (!fixed) timer.current = setTimeout(close, 200);
      };
      u.useEffect(() => {
        close();
      }, [current]);
      u.useEffect(() => {
        if (!active) return;
        const away = (e) => {
          if (!root.current?.contains(e.target)) close();
        };
        const esc = (e) => {
          if (e.key === "Escape") {
            e.stopPropagation();
            close();
            trigger(active)?.focus({ preventScroll: true });
          }
        };
        document.addEventListener("pointerdown", away, true);
        document.addEventListener("focusin", away, true);
        document.addEventListener("keydown", esc, true);
        window.addEventListener("scroll", close, { passive: true });
        window.addEventListener("resize", close);
        return () => {
          cancel();
          document.removeEventListener("pointerdown", away, true);
          document.removeEventListener("focusin", away, true);
          document.removeEventListener("keydown", esc, true);
          window.removeEventListener("scroll", close);
          window.removeEventListener("resize", close);
        };
      }, [active]);
      function launch(name) {
        close();
        if(name==="Masjid display")return window.iclDisplay();
        if (name === "Monthly timetable") {
          monthly(true);
          go("Prayer times");
        } else if (name === "Center services") {
          go("Community");
        } else go(name);
        if (["Monthly timetable", "Center services"].includes(name))
          requestAnimationFrame(() =>
            requestAnimationFrame(() =>
              document
                .querySelector(
                  name === "Center services" ? ".services" : ".monthToggle",
                )
                ?.scrollIntoView({
                  block: "start",
                  behavior: matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "instant"
                    : "smooth",
                }),
            ),
          );
      }
      return el(
        "nav",
        {
          ref: root,
          "aria-label": rtlMode ? "التنقل الرئيسي" : "Main navigation",
          onPointerLeave: leave,
          onPointerEnter: cancel,
        },
        ...[
          "Home",
          "Prayer times",
          "Quran",
          "Education",
          "Services",
          "Islamic tools",
          "Community",
          "Menu",
        ].map((name) => {
          const label =
              name==="Education"?(rtlMode?"التعليم":"Education"):name==="Services"?(rtlMode?"الخدمات":"Services"):name === "Menu"
                ? "More"
                : name === "Islamic tools"
                  ? "Tools"
                  : name,
            items = links6[name],
            open = active === name;
          if (!items)
            return el(
              "button",
              {
                key: name,
                onPointerEnter: close,
                onClick: () => launch(name),
                className: current === name ? "selected" : "", "aria-current":current===name?"page":undefined,
              },
              label,
            );
          return el(
            "div",
            {
              key: name,
              className: "moreWrap",
              onPointerEnter: (e) => {
                if (e.pointerType === "mouse") enter(name);
              },
            },
            el(
              "button",
              {
                className:
                  "moreTrigger " + (current === name ? "selected" : ""),
                "aria-expanded": open,
                "aria-controls": id(name),
                onClick: () => {
                  cancel();
                  if (open && fixed) close();
                  else {
                    set(name);
                    pin(true);
                  }
                },
                onKeyDown: (e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    enter(name);
                    pin(true);
                    requestAnimationFrame(() =>
                      document
                        .getElementById(id(name))
                        ?.querySelector("button")
                        ?.focus(),
                    );
                  }
                },
              },
              label,
              el(vu, null),
            ),
            el(
              "div",
              {
                id: id(name),
                className: "moreLinks",
                hidden: !open,
                onPointerEnter: cancel,
                onKeyDown: (e) => {
                  if (["ArrowDown", "ArrowUp"].includes(e.key)) {
                    e.preventDefault();
                    const buttons = Array.from(
                      e.currentTarget.querySelectorAll("button"),
                    );
                    buttons[
                      (buttons.indexOf(e.target) +
                        (e.key === "ArrowDown" ? 1 : -1) +
                        buttons.length) %
                        buttons.length
                    ].focus();
                  }
                },
              },
              ...items.map(([n, en, ar, icon]) =>
                el(
                  "button",
                  { key: n, onClick: () => launch(n) },
                  el("i", null, el(Qc, { name: icon || n, size: 23 })),
                  el(
                    "span",
                    null,
                    el(
                      "b",
                      null,
                      n === "Monthly timetable" && rtlMode
                        ? "الجدول الشهري"
                        : n,
                    ),
                    el("small", null, rtlMode ? ar : en),
                  ),
                ),
              ),
              el(
                "button",
                { className: "moreAll", onClick: () => launch(name) },
                {
                  Menu: rtlMode ? "عرض القائمة كاملة" : "View full menu",
                  Community: rtlMode ? "صفحة المجتمع" : "View community",
                  "Islamic tools": rtlMode ? "جميع الأدوات" : "View all tools",
                  "Prayer times": rtlMode
                    ? "عرض مواقيت الصلاة"
                    : "View prayer times",
                }[name],
                el(Sc, null),
              ),
            ),
          );
        }),
      );
    }
    function bilingual() {
      const el = u.default.createElement;
      const local = new Intl.DateTimeFormat("sv-SE", {
        timeZone: "America/New_York",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(new Date());
      const j = Math.floor(Date.parse(local + "T00:00:00Z") / 864e5) % 7;
      const [cite, meaning] = iV[j];
      const arabic = [
        "تعلّم القرآن وعلّمه لغيرك.",
        "قل خيرًا وأكرم ضيفك وأحسن إلى جارك.",
        "كل معروف صدقة.",
        "أحب لأخيك ما تحب لنفسك.",
        "يسّر على الناس وبشّرهم.",
        "الصدقة لا تنقص المال.",
        "استحضر النية قبل العمل.",
      ][j];
      return el(
        "article",
        { className: "reflection5" },
        el(
          "div",
          null,
          el("b", { lang: "en", dir: "ltr" }, "Daily reflection"),
          el("b", { lang: "ar", dir: "rtl" }, "تأمل اليوم"),
        ),
        el("p", { lang: "ar", dir: "rtl" }, arabic),
        el("p", { lang: "en", dir: "ltr" }, meaning),
        el(
          "small",
          { dir: "ltr" },
          cite,
          "  ·  ",
          el(
            "bdi",
            { dir: "rtl" },
            cite.replace("Bukhari", "البخاري").replace("Muslim", "مسلم"),
          ),
        ),
      );
    }
    function monthView(day, select, open, toggle, reduce, twelve, setTwelve) {
      const el = uiEl,
        ar = rtlMode,
        choose = (j) => {
          select(j);
          document
            .getElementById("prayers")
            .scrollIntoView({ behavior: reduce ? "instant" : "smooth" });
        };
      const {keys,months,clock:formatTime,label}=window.ICL;
 const fmt16=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hour:'numeric',minute:'2-digit',hour12:true})
 window.iclTime12=twelve
 const clock=v=>twelve?fmt16.format(v.time*1000):formatTime(v.time), key=keys[day].slice(0,7), pos=months.indexOf(key);
 const move=k=>select(keys.indexOf(k+'-01'));
 
 const legend = (name, kind) =>
        el("span", { className: kind }, el("i", { "aria-hidden": true }), name);
      const row = (j) => {
        const data = AV.slice(11 * j, 11 * j + 11);
        return el(
          "tr",
          {
            key: j,
            className: j === day ? "chosen" : new Date(keys[j]+"T12:00Z").getUTCDay()===5 ? "friday" : "",
            onClick: () => choose(j),
          },
          el(
            "th",
            { scope: "row" },
            el(
              "button",
              {
                "aria-pressed": j === day,
                "aria-label": rV(data[0].time * 1000, {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                }),
              },
Number(keys[j].slice(-2)),el('small',null,rV(data[0].time*1000,{weekday:'short'}))
  )),
          ...yc.map((name) => {
            const [a, b] = data.filter((v) => v.prayer === name);
            const line = (v, label, style) =>
              el(
                "span",
                { className: style, dir: "ltr" },
                el("span", { className: "sr5" }, label, " "),
                clock(v),
              );
            return el(
              "td",
              { key: name },
              line(a, b ? "Athan" : "Sunrise", "athan5"),
              b
                ? line(b, "Iqamah", "iq5")
                : el("span", { className: "rise5", "aria-hidden": true }, "—"),
            );
          }),
        );
      };
      return el(
        u.default.Fragment,
        null,
        el(
          "button",
          {
            className: "monthToggle",
            "aria-expanded": open,
            onClick: () => toggle(!open),
          },
          el(i6, { size: 22 }),
          ar ? "الجدول الشهري" : "Monthly timetable",
          el("span", null, label(key,ar)),
          open ? "−" : "+",
        ),
        open &&
          el(
            "section",
            { className: "monthPanel" },
            el('div',{className:'turnMonth'},
 el('button',{disabled:pos===0,onClick:()=>move(months[pos-1])},ar?'السابق':'Previous'),
 el('select',{'aria-label':ar?'الشهر':'Month',value:key,onChange:e=>move(e.target.value)},months.map(k=>el('option',{value:k,key:k},label(k,ar)))),
 el('button',{disabled:pos===months.length-1,onClick:()=>move(months[pos+1])},ar?'التالي':'Next')),
 el('button',{className:'time16',onClick:()=>{try{localStorage.setItem('icl.clock16',twelve?'24':'12')}catch{};setTwelve(!twelve)}},ar?(twelve?'عرض ٢٤ ساعة':'عرض ١٢ ساعة'):(twelve?'Use 24-hour time':'Use 12-hour time')),
 scheduleActions(ar,key),
            el(
              "div",
              { className: "monthKey" },
              legend("Athan", "athan5"),
              legend("Iqamah", "iq5"),
              el(
                "button",
                { onClick: () => choose(null) },
                ar ? "العودة إلى اليوم" : "Return to today",
              ),
            ),
            el(
              "p",
              null,
              ar
                ? "توقيت لومبرتون · الأذان فوق الإقامة. قد تكون أوقات الإقامة المقبلة تقديرية."
                : "Lumberton time · Athan above iqamah. Future iqamah times may be estimates.",
            ),
            el(
              "div",{className:"table33",role:"region",tabIndex:0,"aria-label":ar?"جدول الشهر":"Monthly timetable"},el("table",
              {
                "aria-label": ar
                  ? "مواقيت الأذان والإقامة"
                  : "Athan and Iqamah times",
              },
              el(
                "thead",
                null,
                el(
                  "tr",
                  null,
                  el("th", { scope: "col" }, ar ? "التاريخ" : "Date"),
                  ...yc.map((n) => el("th", { scope: "col", key: n }, n)),
                ),
              ),
              el(
                "tbody",
                null,
                ...keys.flatMap((k,j)=>k.startsWith(key)?[row(j)]:[]),
              )),
            ),
            el(
              "small",
              null,
              ar
? "أذان بلس · الإقامة حسب إرشادات المركز. قد تتغير المواعيد." : "Athan+ · Iqamah follows center guidelines. Times may change.",
            ),
          ),
      );
    }
    function pageIntro(name) {
      const book = [
        "Quran",
        "Memorization",
        "New Muslim guide",
        "Quiz",
        "Weekend school",
        "School registration",
        "Parent portal",
      ].includes(name);
      const mosque = [
        "Community",
        "Events",
        "Contact",
        "Ask the Sheikh",
        "Suggestions",
      ].includes(name);
      const el = uiEl;
      return el(
        "section",
        { className: "banner" },
        el("div", { className: "pattern" }),
        el("h1", { tabIndex: -1 }, name),
        el(
          "svg",
          {
            className: "scene",
            "aria-hidden": true,
            viewBox: "0 0 260 140",
            fill: "none",
            stroke: "currentColor",
            strokeLinejoin: "round",
            strokeLinecap: "round",
            strokeWidth: 1.7,
          },
          el("path", {
            opacity: 0.48,
            d: "M3 140V88Q3 63 30 50Q57 63 57 88V140M197 140V67Q197 45 226 30Q255 45 255 67V140M10 140V88Q10 67 30 58Q50 67 50 88V140M204 140V67Q204 49 226 38Q248 49 248 67V140",
          }),
          el("path", {
            d: "M49 140V86C49 41 110 36 130 9C150 36 211 41 211 86V140",
            fill: "var(--wash)",
          }),
          el("path", {
            d: "M56 140V86C56 46 111 43 130 18C149 43 204 46 204 86V140",
            strokeDasharray: "2 4",
          }),
          el("path", {
            className: "glimmer",
            d: "M80 9v22m-8-11h16M171 26v12m-6-6h12M237 10v8m-4-4h8",
          }),
          el("path", {
            d: book
              ? "M130 75Q106 61 83 65V110Q110 107 130 120Q150 107 177 110V65Q154 61 130 75V120M76 72V117L130 126L184 117V72M94 78L117 83M94 89L117 94M143 83L166 78M143 94L166 89M130 39l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z"
              : mosque
                ? "M76 137V76L83 64L90 76V137M170 137V76L177 64L184 76V137M74 83H92M168 83H186M98 137V95H162V137M100 95C87 74 124 66 130 53C136 66 173 74 160 95M119 137V118Q130 97 141 118V137M130 53V44M76 126H90M170 126H184M130 33a6 6 0 1 0 7 8Q129 42 130 33"
                : "M130 42a42 42 0 1 1-.01 0M130 52L139 75L162 84L139 93L130 116L121 93L98 84L121 75ZM130 52L130 84L139 75ZM130 80a4 4 0 1 1-.01 0",
          }),
        ),
      );
    }
    var E7 = "America/New_York",
      rV = (a, e) =>
        new Intl.DateTimeFormat(rtlMode ? "ar-EG" : "en-US", {
          timeZone: E7,
          ...e,
        }).format(a),
      nV = (a) => rV(a.time * 1e3, { hour: "numeric", minute: "2-digit" }),
      yc = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"],
      S7 = [
        "\u0627\u0644\u0641\u062C\u0631",
        "\u0627\u0644\u0634\u0631\u0648\u0642",
        "\u0627\u0644\u0638\u0647\u0631",
        "\u0627\u0644\u0639\u0635\u0631",
        "\u0627\u0644\u0645\u063A\u0631\u0628",
        "\u0627\u0644\u0639\u0634\u0627\u0621",
      ],
      q7 = [
        "2 Sunnah before \xB7 2 obligatory",
        "The end of Fajr time",
        "4 obligatory \xB7 4 Sunnah before and 2 after",
        "4 obligatory",
        "3 obligatory \xB7 2 Sunnah after",
        "4 obligatory \xB7 2 Sunnah after",
      ],
      C7 = ["#7a74b0", "#d5952d", "#388cb4", "#cb862b", "#ca6944", "#575d9f"],
      M7 = [
        "Morning Adhkar",
        "Morning Adhkar",
        "After prayer",
        "Evening Adhkar",
        "Evening Adhkar",
        "After prayer",
      ],
      Qp = AV.filter((a) => a.kind !== "sunrise"),
      y7 = Date.now(),
      _k = Date.now(),
      Q7 = ["Events", "Weekend school", "Suggestions", "Ask the Sheikh"],
      U7 = [
        "Quran",
        "Qibla",
        "Morning & evening Adhkar",
        "99 Names of Allah",
        "Tasbeeh",
        "New Muslim guide",
        "Memorization",
        "Quiz",
        "Zakat estimate",
        "Ask the Sheikh",
        "Parent portal",
        "Reading settings",
      ],
      B7 = [
        "Islamic tools",
        "Community",
        "Qibla",
        "Quran",
        "Prayer times",
        "Reminders",
        "Profile",
        "Contact",
        "Reading settings",
      ],
      T7 = [
        [
          "Prayer & worship",
          "Daily congregational prayers follow the iqamah times on the timetable. Friday khutbah begins at 1:00 PM. Eid al-Fitr and Eid al-Adha prayers begin at 8:00 AM.",
          "Prayer times",
        ],
        [
          "Weekend school",
          "Quran, Arabic and Islamic studies on Saturdays and Sundays. Tuition is $100 per month, payable through Donate or in cash at the center.",
          "Weekend school",
        ],
        [
          "Guidance & outreach",
          "Walk in whenever you like. Maghrib and Isha are the best times to meet the sheikh. No appointment is needed.",
          "Ask the Sheikh",
        ],
        [
          "Weddings & events",
          "For a nikah or family gathering, contact the center with your preferred date and guest count to discuss space and arrangements.",
          "Contact",
        ],
        [
          "Funeral services",
          "The center has a funeral room and coordinates with Muhajreen Cemetery. Call to confirm arrangements, prayer time and location.",
          "Contact",
        ],
        [
          "Recreation Center",
          "Children are welcome to play between Maghrib and Isha. No appointment or registration is needed.",
          "",
        ],
      ];
    function D7() {
      let [a, e] = (0, u.useState)(null),
        [t, o] = (0, u.useState)("Manual view \xB7 North is up"),
        [A, i] = (0, u.useState)(!1),
        n = Math.PI / 180,
        r = 34.616731 * n,
        s = 21.4225 * n,
        l = (39.8262 + 79.008271) * n,
        m =
          Math.atan2(
            Math.sin(l),
            Math.cos(r) * Math.tan(s) - Math.sin(r) * Math.cos(l),
          ) / n,
        f = ((m - (a ?? 0) + 540) % 360) - 180,
        c = a != null && Math.abs(f) < 5;
      async function h() {
        try {
          if (!window.DeviceOrientationEvent) {
            o("Compass unavailable. Use the manual bearing.");
            return;
          }
          if (
            DeviceOrientationEvent.requestPermission &&
            (await DeviceOrientationEvent.requestPermission()) !== "granted"
          ) {
            o("Motion permission denied. Use the manual bearing.");
            return;
          }
          (i(!0), o("Waiting for a compass reading. Keep your phone flat."));
        } catch {
          o("Use the manual bearing on this device.");
        }
      }
      return (
        (0, u.useEffect)(() => {
          if (!A) return;
          let S = (I) => {
              let g = Number.isFinite(I.webkitCompassHeading)
                ? I.webkitCompassHeading
                : I.absolute && Number.isFinite(I.alpha)
                  ? 360 - I.alpha
                  : null;
              g != null &&
                e((g + (screen.orientation?.angle || 0) + 360) % 360);
            },
            E = setTimeout(
              () => o("No compass reading. Use the manual bearing."),
              5e3,
            ),
            V =
              "ondeviceorientationabsolute" in window
                ? "deviceorientationabsolute"
                : "deviceorientation";
          return (
            window.addEventListener(V, S),
            () => {
              (clearTimeout(E), window.removeEventListener(V, S));
            }
          );
        }, [A]),
        uiEl(
          "article",
          { className: "text-center" },
          uiEl(
            "div",
            {
              className: "bearing",
              style: c ? { background: "#007347", color: "white" } : {},
            },
            uiEl(F6, {
              size: 100,
              weight: "duotone",
              style: { transform: "rotate(" + (f - 45) + "deg)" },
            }),
          ),
          uiEl(
            "h2",
            null,
            c
              ? "Facing the Qibla"
              : a === null
                ? m.toFixed(1) + "\xB0 from true north"
                : "Turn " +
                  Math.round(Math.abs(f)) +
                  "\xB0 " +
                  (f > 0 ? "right" : "left"),
          ),
          uiEl(
            "p",
            null,
            "Lumberton, NC \xB7 ",
            a === null ? t : "Approximate compass direction",
          ),
          uiEl(
            "button",
            {
              className: "action",
              onClick: () =>
                A ? (i(!1), e(null), o("Manual view \xB7 North is up")) : h(),
            },
            A ? "Stop compass" : "Enable compass",
          ),
        )
      );
    }
    function Qc({ name: a, size: e = 23 }) {
      if (["Home", "Prayer times", "Quran", "Qibla"].includes(a))
        return uiEl(
          "svg",
          {
            viewBox: "0 0 40 40",
            width: e,
            height: e,
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.9",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          },
          a === "Quran"
            ? uiEl("path", {
                d: "M20 12Q13 6 3 8V30Q12 28 20 34Q28 28 37 30V8Q26 6 20 12V34M8 14L15 16M8 19L15 21M25 16L32 14M25 21L32 19",
              })
            : a === "Qibla"
              ? uiEl(
                  u.default.Fragment,
                  null,
                  uiEl("circle", { cx: "20", cy: "20", r: "17" }),
                  uiEl("path", {
                    d: "M29 10L23 23L10 30L17 17Z M17 17L23 23M20 3V6M20 34V37",
                  }),
                )
              : uiEl("path", {
                  d: "M3 35V16L6 11L9 16V35M31 35V16L34 11L37 16V35M2 35H38M10 23H30C34 14 24 12 20 6C16 12 6 14 10 23ZM15 35V30Q20 22 25 30V35M20 6V3M3 20H9M31 20H37",
                }),
        );
      let t =
        {
          Menu: $u,
          "Recreation Center": qp,
          Community: qp,
          "Islamic tools": v6,
          "Morning & evening Adhkar": z6,
          "New Muslim guide": a6,
          "99 Names of Allah": q6,
          "Zakat estimate": o6,
          "Parent portal": L6,
          "School registration": Ap,
          "Ask the Sheikh": h6,
          "Reading settings": X6,
          Tasbeeh: y6,
          Reminders: qc,
          Events: i6,
          Suggestions: p6,
          Memorization: Gu,
          Quiz: G6,
          "Weekend school": Ap,
          Profile: $6,
          Contact: ep,
        }[a] || Sc;
      return uiEl(t, { size: e, weight: "duotone" });
    }
    function $k({ i: a }) {
      return uiEl(
        "svg",
        {
          viewBox: "0 0 76 42",
          style: { color: C7[a] },
          fill: "none",
          stroke: "currentColor",
          strokeWidth: "1.7",
          strokeLinecap: "round",
          strokeLinejoin: "round",
        },
        a === 0 || a === 5
          ? uiEl(
              u.default.Fragment,
              null,
              uiEl("path", {
                d: "M37 5a14 14 0 1 0 15 19A15 15 0 0 1 37 5Z",
                fill: "currentColor",
                fillOpacity: ".15",
              }),
              uiEl("path", {
                d: "M49 4V12M45 8H53M60 17H64M62 15V19M18 14H22M20 12V16",
              }),
            )
          : uiEl(
              "g",
              { transform: "translate(38 " + [0, 30, 19, 23, 31][a] + ")" },
              uiEl("circle", {
                r: "10",
                fill: "currentColor",
                fillOpacity: ".18",
              }),
              Array.from({ length: 12 }, (e, t) =>
                uiEl("path", {
                  key: t,
                  d: "M0 -14V-18",
                  transform: "rotate(" + t * 30 + ")",
                }),
              ),
            ),
        uiEl("path", {
          fill: "var(--tile)",
          stroke: "none",
          d: "M1 31H75V43H1Z",
        }),
        uiEl("path", { d: "M8 31H68M17 36H29M35 36H55M27 41H42" }),
        [1, 4].includes(a) &&
          uiEl("path", {
            d: a === 1 ? "M38 13V3M34 7L38 3L42 7" : "M38 3V13M34 9L38 13L42 9",
          }),
      );
    }
    var a3 = () => matchMedia("(prefers-reduced-motion: reduce)").matches,
      e3 = (a) => {
        try {
          return JSON.parse(localStorage.getItem("preview." + a)) || {};
        } catch {
          return {};
        }
      },
      t3 = (a, e) => {
        try {
          localStorage.setItem("preview." + a, JSON.stringify(e));
        } catch {}
      };
    function deviceLocale() {
      const list = navigator.languages?.length
        ? navigator.languages
        : [navigator.language];
      for (const name of list) {
        const code = (name || "").split(/[-_]/)[0].toLowerCase();
        if (code === "ar" || code === "en") return code;
      }
      return "en";
    }
    function storedChoice() {
      const v = e3("locale-v4");
      return v === "en" || v === "ar" ? v : "auto";
    }
    function scheduleActions(ar,key) {
      const el = u.default.createElement;
      function symbol(path) {
        return el(
          "svg",
          {
            width: 18,
            height: 18,
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: 1.75,
            strokeLinejoin: "round",
            strokeLinecap: "round",
            "aria-hidden": true,
          },
          el("path", { d: path }),
        );
      }
      return el(
        "div",
        { className: "outputBar" },
        el(
          "div",
          null,
          el("b", null, ar ? "الجدول الكامل للطباعة" : "Full timetable"),
          el(
            "small",
            null,
            ar
              ? "الأذان والإقامة · العربية والإنجليزية · صفحة واحدة"
              : "Athan & Iqamah · English and Arabic · One page",
          ),
        ),
        el(
          "div",
          null,
          el(
            "button",
            { type: "button", onClick: () => window.ICL.output(key,false) },
            symbol("M6 9V3H18V9M6 17H3V9H21V17H18M6 14H18V21H6ZM17 11.5H18"),
            ar ? "طباعة" : "Print",
          ),
          el(
            "button", {type:"button",onClick:()=>window.ICL.output(key,true)},
            symbol("M12 3V16M6 10L12 16L18 10M3 16V21H21V16"),
            ar ? "تنزيل PDF" : "Download PDF",
          ),
        ),
      );
    }
    function languageChooser(
      ref,
      locale,
      choose,
      device,
      face,
      setFace,
      sz,
      setSz,
      leading,
      setLeading,
    ) {
      const el = u.default.createElement,
        ar = rtlMode,
        tx = (a, b) => (ar ? b : a);
      const row = (heading, values, selected, onPick) =>
        el(
          "fieldset",
          null,
          el("legend", null, heading),
          el(
            "div",
            { className: "pickRow" },
            ...values.map(([id, label]) =>
              el(
                "button",
                {
                  type: "button",
                  "aria-pressed": id === selected,
                  onClick: () => onPick(id),
                },
                label,
              ),
            ),
          ),
        );
      function range(title, min, max, step, v, change, suffix) {
        return el(
          "label",
          { className: "rangeLine" },
          el("span", null, title),
          el("output", { dir: "ltr" }, v + suffix),
          el("input", {
            type: "range",
            "aria-label": title,
            min,
            max,
            step,
            value: v,
            onChange: (e) => change(Number(e.target.value)),
          }),
        );
      }
      return el(
        "dialog",
        {
          className: "localeBox",
          ref,
          "aria-labelledby": "locHead",
          onClick: (e) => {
            if (e.target === ref.current) ref.current.close();
          },
        },
        el(
          "div",
          { className: "locPad" },
          el(
            "div",
            { className: "locTop" },
            el("h2", { id: "locHead" }, tx("Language & type", "اللغة والخط")),
            el(
              "button",
              {
                className: "round",
                "aria-label": tx("Close", "إغلاق"),
                onClick: () => ref.current.close(),
              },
              "×",
            ),
          ),
          row(
            tx("Site language", "لغة الموقع"),
            [
              ["auto", tx("Automatic", "تلقائي")],
              ["en", "English"],
              ["ar", "العربية"],
            ],
            locale,
            choose,
          ),
          el(
            "small",
            null,
            locale === "auto"
              ? tx("Following your browser · ", "حسب لغة المتصفح · ") +
                  (device === "ar" ? "العربية" : "English")
              : tx(
                  "Saved on this device. Choose Automatic to follow your browser.",
                  "يُحفظ اختيارك على هذا الجهاز. اختر تلقائي لمتابعة لغة المتصفح.",
                ),
          ),
          row(
            tx("Arabic typeface", "الخط العربي"),
            [
              ["classic", tx("Amiri · أميري", "أميري")],
              ["simple", tx("Simple · مبسّط", "مبسّط")],
            ],
            face,
            setFace,
          ),
          el(
            "div",
            {
              className: "typeSample",
              dir: "rtl",
              lang: "ar",
              style: { fontSize: sz, lineHeight: leading },
            },
            "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
          ),
          range(
            tx("Arabic reading size", "حجم النص العربي"),
            24,
            52,
            2,
            sz,
            setSz,
            " px",
          ),
          range(
            tx("Line spacing", "تباعد السطور"),
            1.4,
            2.4,
            0.1,
            leading,
            setLeading,
            "×",
          ),
          el(
            "small",
            null,
            tx(
              "Reading size applies to Quran and Adhkar.",
              "يسري حجم القراءة على القرآن والأذكار.",
            ),
          ),
          el(
            "div",
            { className: "locFoot" },
            el(
              "button",
              {
                onClick: () => {
                  setFace("classic");
                  setSz(32);
                  setLeading(1.7);
                },
              },
              tx("Reset type", "إعادة ضبط الخط"),
            ),
            el(
              "button",
              { className: "action", onClick: () => ref.current.close() },
              tx("Done", "تم"),
            ),
          ),
        ),
      );
    }

    function ReminderPanel({ar}){
 const ref=u.useRef(null);
 u.useLayoutEffect(()=>{
 const block=document.getElementById('preferences');
 ref.current.append(block);block.open=true;
 block.querySelectorAll('[data-ar]').forEach(x=>{x.dataset.en??=x.textContent;x.textContent=ar?x.dataset.ar:x.dataset.en});
 return ()=>document.getElementById('parking').append(block);
 },[ar]);
 return uiEl('div',{ref,className:'notices'});
}
let hifzJump=null,readerJump=null;
function Hifz9({ar}){
 const host=u.useRef(null);
 u.useEffect(()=>window.open37(host.current,'hifz',ar,node=>{const jump=hifzJump;hifzJump=null;return window.mountHifz(node,ar,jump)}),[ar]);
 return uiEl('div',{className:'hz',ref:host});
}
function Tasbih11({ar}){
 const ref=u.useRef(null);
 u.useEffect(()=>window.open37(ref.current,'tasbih',ar,node=>window.mountTasbih(node,ar)),[ar]);
 return uiEl('div',{className:'t11',ref});
}
function sky19(index,now,night){
 const row=window.ICL_DAYS[window.ICL.keys[index]]
 if(!row)return {}
 const [f,,s,d,,a,,m,,i]=row
 const colors=night?['#0b1c32','#263451','#604337','#123946','#1f4445','#563641','#0b1c32']:['#dce3f4','#eadff1','#ffe1b4','#d9f0e9','#f7eac8','#ffd7bd','#dce3f4']
 const times=[f-2400,f,s,d,a,m,i],t=now/1000
 let k=times.findIndex(v=>v>t)
 if(k<1)return {'--sky19':colors[0]}
 let mix=Math.round(100*(times[k]-t)/(times[k]-times[k-1]))
 return {'--sky19':'color-mix(in srgb, '+colors[k-1]+' '+mix+'%, '+colors[k]+')'}
}
const meta19={"names": [["Al-Faatiha", "سُورَةُ ٱلْفَاتِحَةِ"], ["Al-Baqara", "سُورَةُ البَقَرَةِ"], ["Aal-i-Imraan", "سُورَةُ آلِ عِمۡرَانَ"], ["An-Nisaa", "سُورَةُ النِّسَاءِ"], ["Al-Maaida", "سُورَةُ المَائـِدَةِ"], ["Al-An'aam", "سُورَةُ الأَنۡعَامِ"], ["Al-A'raaf", "سُورَةُ الأَعۡرَافِ"], ["Al-Anfaal", "سُورَةُ الأَنفَالِ"], ["At-Tawba", "سُورَةُ التَّوۡبَةِ"], ["Yunus", "سُورَةُ يُونُسَ"], ["Hud", "سُورَةُ هُودٍ"], ["Yusuf", "سُورَةُ يُوسُفَ"], ["Ar-Ra'd", "سُورَةُ الرَّعۡدِ"], ["Ibrahim", "سُورَةُ إِبۡرَاهِيمَ"], ["Al-Hijr", "سُورَةُ الحِجۡرِ"], ["An-Nahl", "سُورَةُ النَّحۡلِ"], ["Al-Israa", "سُورَةُ الإِسۡرَاءِ"], ["Al-Kahf", "سُورَةُ الكَهۡفِ"], ["Maryam", "سُورَةُ مَرۡيَمَ"], ["Taa-Haa", "سُورَةُ طه"], ["Al-Anbiyaa", "سُورَةُ الأَنبِيَاءِ"], ["Al-Hajj", "سُورَةُ الحَجِّ"], ["Al-Muminoon", "سُورَةُ المُؤۡمِنُونَ"], ["An-Noor", "سُورَةُ النُّورِ"], ["Al-Furqaan", "سُورَةُ الفُرۡقَانِ"], ["Ash-Shu'araa", "سُورَةُ الشُّعَرَاءِ"], ["An-Naml", "سُورَةُ النَّمۡلِ"], ["Al-Qasas", "سُورَةُ القَصَصِ"], ["Al-Ankaboot", "سُورَةُ العَنكَبُوتِ"], ["Ar-Room", "سُورَةُ الرُّومِ"], ["Luqman", "سُورَةُ لُقۡمَانَ"], ["As-Sajda", "سُورَةُ السَّجۡدَةِ"], ["Al-Ahzaab", "سُورَةُ الأَحۡزَابِ"], ["Saba", "سُورَةُ سَبَإٍ"], ["Faatir", "سُورَةُ فَاطِرٍ"], ["Yaseen", "سُورَةُ يسٓ"], ["As-Saaffaat", "سُورَةُ الصَّافَّاتِ"], ["Saad", "سُورَةُ صٓ"], ["Az-Zumar", "سُورَةُ الزُّمَرِ"], ["Ghafir", "سُورَةُ غَافِرٍ"], ["Fussilat", "سُورَةُ فُصِّلَتۡ"], ["Ash-Shura", "سُورَةُ الشُّورَىٰ"], ["Az-Zukhruf", "سُورَةُ الزُّخۡرُفِ"], ["Ad-Dukhaan", "سُورَةُ الدُّخَانِ"], ["Al-Jaathiya", "سُورَةُ الجَاثِيَةِ"], ["Al-Ahqaf", "سُورَةُ الأَحۡقَافِ"], ["Muhammad", "سُورَةُ مُحَمَّدٍ"], ["Al-Fath", "سُورَةُ الفَتۡحِ"], ["Al-Hujuraat", "سُورَةُ الحُجُرَاتِ"], ["Qaaf", "سُورَةُ قٓ"], ["Adh-Dhaariyat", "سُورَةُ الذَّارِيَاتِ"], ["At-Tur", "سُورَةُ الطُّورِ"], ["An-Najm", "سُورَةُ النَّجۡمِ"], ["Al-Qamar", "سُورَةُ القَمَرِ"], ["Ar-Rahmaan", "سُورَةُ الرَّحۡمَٰن"], ["Al-Waaqia", "سُورَةُ الوَاقِعَةِ"], ["Al-Hadid", "سُورَةُ الحَدِيدِ"], ["Al-Mujaadila", "سُورَةُ المُجَادلَةِ"], ["Al-Hashr", "سُورَةُ الحَشۡرِ"], ["Al-Mumtahana", "سُورَةُ المُمۡتَحنَةِ"], ["As-Saff", "سُورَةُ الصَّفِّ"], ["Al-Jumu'a", "سُورَةُ الجُمُعَةِ"], ["Al-Munaafiqoon", "سُورَةُ المُنَافِقُونَ"], ["At-Taghaabun", "سُورَةُ التَّغَابُنِ"], ["At-Talaaq", "سُورَةُ الطَّلَاقِ"], ["At-Tahrim", "سُورَةُ التَّحۡرِيمِ"], ["Al-Mulk", "سُورَةُ المُلۡكِ"], ["Al-Qalam", "سُورَةُ القَلَمِ"], ["Al-Haaqqa", "سُورَةُ الحَاقَّةِ"], ["Al-Ma'aarij", "سُورَةُ المَعَارِجِ"], ["Nooh", "سُورَةُ نُوحٍ"], ["Al-Jinn", "سُورَةُ الجِنِّ"], ["Al-Muzzammil", "سُورَةُ المُزَّمِّلِ"], ["Al-Muddaththir", "سُورَةُ المُدَّثِّرِ"], ["Al-Qiyaama", "سُورَةُ القِيَامَةِ"], ["Al-Insaan", "سُورَةُ الإِنسَانِ"], ["Al-Mursalaat", "سُورَةُ المُرۡسَلَاتِ"], ["An-Naba", "سُورَةُ النَّبَإِ"], ["An-Naazi'aat", "سُورَةُ النَّازِعَاتِ"], ["Abasa", "سُورَةُ عَبَسَ"], ["At-Takwir", "سُورَةُ التَّكۡوِيرِ"], ["Al-Infitaar", "سُورَةُ الانفِطَارِ"], ["Al-Mutaffifin", "سُورَةُ المُطَفِّفِينَ"], ["Al-Inshiqaaq", "سُورَةُ الانشِقَاقِ"], ["Al-Burooj", "سُورَةُ البُرُوجِ"], ["At-Taariq", "سُورَةُ الطَّارِقِ"], ["Al-A'laa", "سُورَةُ الأَعۡلَىٰ"], ["Al-Ghaashiya", "سُورَةُ الغَاشِيَةِ"], ["Al-Fajr", "سُورَةُ الفَجۡرِ"], ["Al-Balad", "سُورَةُ البَلَدِ"], ["Ash-Shams", "سُورَةُ الشَّمۡسِ"], ["Al-Lail", "سُورَةُ اللَّيۡلِ"], ["Ad-Dhuhaa", "سُورَةُ الضُّحَىٰ"], ["Ash-Sharh", "سُورَةُ الشَّرۡحِ"], ["At-Tin", "سُورَةُ التِّينِ"], ["Al-Alaq", "سُورَةُ العَلَقِ"], ["Al-Qadr", "سُورَةُ القَدۡرِ"], ["Al-Bayyina", "سُورَةُ البَيِّنَةِ"], ["Az-Zalzala", "سُورَةُ الزَّلۡزَلَةِ"], ["Al-Aadiyaat", "سُورَةُ العَادِيَاتِ"], ["Al-Qaari'a", "سُورَةُ القَارِعَةِ"], ["At-Takaathur", "سُورَةُ التَّكَاثُرِ"], ["Al-Asr", "سُورَةُ العَصۡرِ"], ["Al-Humaza", "سُورَةُ الهُمَزَةِ"], ["Al-Fil", "سُورَةُ الفِيلِ"], ["Quraish", "سُورَةُ قُرَيۡشٍ"], ["Al-Maa'un", "سُورَةُ المَاعُونِ"], ["Al-Kawthar", "سُورَةُ الكَوۡثَرِ"], ["Al-Kaafiroon", "سُورَةُ الكَافِرُونَ"], ["An-Nasr", "سُورَةُ النَّصۡرِ"], ["Al-Masad", "سُورَةُ المَسَدِ"], ["Al-Ikhlaas", "سُورَةُ الإِخۡلَاصِ"], ["Al-Falaq", "سُورَةُ الفَلَقِ"], ["An-Naas", "سُورَةُ النَّاسِ"]], "pages": [0, 7, 12, 23, 31, 36, 44, 55, 64, 68, 76, 83, 90, 95, 100, 108, 112, 119, 126, 133, 141, 148, 152, 160, 170, 176, 183, 188, 193, 197, 203, 209, 217, 222, 226, 231, 237, 240, 244, 252, 255, 259, 263, 266, 271, 276, 281, 288, 289, 293, 302, 308, 315, 322, 330, 338, 345, 354, 363, 370, 376, 384, 393, 401, 408, 414, 425, 433, 441, 446, 450, 458, 466, 473, 479, 487, 493, 499, 504, 507, 512, 516, 519, 526, 530, 537, 544, 552, 558, 567, 572, 579, 584, 587, 594, 598, 606, 614, 620, 627, 633, 640, 647, 655, 663, 668, 671, 674, 678, 682, 686, 692, 700, 705, 710, 714, 719, 726, 733, 739, 745, 751, 758, 764, 772, 777, 782, 789, 797, 807, 816, 824, 833, 841, 848, 857, 862, 870, 879, 883, 890, 899, 907, 913, 920, 926, 931, 935, 940, 946, 954, 965, 976, 984, 991, 997, 1005, 1011, 1021, 1027, 1035, 1041, 1049, 1058, 1074, 1084, 1091, 1097, 1103, 1109, 1113, 1117, 1124, 1132, 1141, 1149, 1160, 1168, 1176, 1185, 1193, 1200, 1205, 1212, 1221, 1229, 1235, 1241, 1248, 1255, 1261, 1266, 1271, 1275, 1282, 1289, 1296, 1303, 1307, 1314, 1321, 1328, 1334, 1341, 1346, 1352, 1357, 1364, 1370, 1378, 1384, 1389, 1397, 1406, 1417, 1425, 1434, 1442, 1452, 1461, 1470, 1478, 1485, 1492, 1501, 1510, 1518, 1526, 1535, 1544, 1554, 1561, 1570, 1581, 1590, 1600, 1610, 1618, 1626, 1633, 1639, 1648, 1659, 1665, 1674, 1682, 1691, 1699, 1707, 1712, 1720, 1725, 1735, 1741, 1749, 1755, 1760, 1768, 1774, 1783, 1792, 1802, 1817, 1833, 1853, 1872, 1892, 1907, 1915, 1927, 1935, 1943, 1955, 1965, 1973, 1980, 1988, 1994, 2003, 2011, 2019, 2029, 2036, 2046, 2056, 2067, 2078, 2087, 2095, 2104, 2115, 2125, 2133, 2144, 2155, 2160, 2167, 2174, 2185, 2193, 2201, 2214, 2223, 2237, 2250, 2261, 2275, 2288, 2301, 2314, 2326, 2345, 2360, 2385, 2399, 2412, 2424, 2435, 2446, 2461, 2473, 2483, 2493, 2507, 2518, 2527, 2540, 2555, 2564, 2573, 2584, 2595, 2600, 2610, 2618, 2625, 2633, 2641, 2650, 2659, 2667, 2673, 2690, 2700, 2715, 2732, 2747, 2762, 2777, 2791, 2801, 2811, 2818, 2822, 2827, 2834, 2844, 2849, 2852, 2857, 2866, 2875, 2887, 2898, 2910, 2922, 2932, 2951, 2971, 2992, 3015, 3043, 3068, 3091, 3115, 3138, 3159, 3172, 3181, 3194, 3203, 3214, 3222, 3235, 3247, 3257, 3265, 3273, 3280, 3287, 3295, 3302, 3311, 3322, 3329, 3336, 3346, 3354, 3363, 3370, 3378, 3385, 3392, 3403, 3414, 3424, 3433, 3441, 3450, 3459, 3469, 3480, 3488, 3497, 3503, 3514, 3523, 3533, 3539, 3548, 3555, 3563, 3568, 3576, 3583, 3587, 3595, 3606, 3613, 3620, 3628, 3637, 3645, 3654, 3663, 3671, 3678, 3690, 3698, 3704, 3717, 3732, 3745, 3759, 3775, 3788, 3812, 3839, 3864, 3890, 3914, 3941, 3970, 3986, 3996, 4012, 4031, 4053, 4063, 4068, 4079, 4089, 4098, 4105, 4114, 4125, 4132, 4140, 4149, 4158, 4166, 4173, 4182, 4191, 4199, 4210, 4218, 4229, 4238, 4247, 4256, 4264, 4272, 4282, 4287, 4294, 4303, 4316, 4323, 4335, 4347, 4358, 4372, 4385, 4398, 4414, 4432, 4453, 4473, 4486, 4495, 4505, 4515, 4524, 4530, 4538, 4545, 4556, 4564, 4574, 4583, 4592, 4598, 4606, 4611, 4616, 4623, 4630, 4645, 4665, 4681, 4705, 4726, 4749, 4766, 4784, 4810, 4828, 4852, 4873, 4895, 4917, 4941, 4968, 4995, 5029, 5055, 5078, 5086, 5093, 5099, 5104, 5110, 5115, 5125, 5129, 5135, 5142, 5150, 5155, 5161, 5168, 5177, 5185, 5192, 5199, 5208, 5217, 5222, 5229, 5236, 5241, 5253, 5267, 5286, 5313, 5331, 5357, 5385, 5414, 5429, 5447, 5460, 5475, 5494, 5512, 5542, 5570, 5596, 5616, 5641, 5672, 5702, 5727, 5758, 5800, 5829, 5854, 5882, 5909, 5931, 5963, 5993, 6016, 6043, 6072, 6098, 6125, 6137, 6155, 6176, 6193, 6207, 6221], "starts": [0, 7, 293, 493, 669, 789, 954, 1160, 1235, 1364, 1473, 1596, 1707, 1750, 1802, 1901, 2029, 2140, 2250, 2348, 2483, 2595, 2673, 2791, 2855, 2932, 3159, 3252, 3340, 3409, 3469, 3503, 3533, 3606, 3660, 3705, 3788, 3970, 4058, 4133, 4218, 4272, 4325, 4414, 4473, 4510, 4545, 4583, 4612, 4630, 4675, 4735, 4784, 4846, 4901, 4979, 5075, 5104, 5126, 5150, 5163, 5177, 5188, 5199, 5217, 5229, 5241, 5271, 5323, 5375, 5419, 5447, 5475, 5495, 5551, 5591, 5622, 5672, 5712, 5758, 5800, 5829, 5848, 5884, 5909, 5931, 5948, 5967, 5993, 6023, 6043, 6058, 6079, 6090, 6098, 6106, 6125, 6130, 6138, 6146, 6157, 6168, 6176, 6179, 6188, 6193, 6197, 6204, 6207, 6213, 6216, 6221, 6225, 6230]}
function Resume19({ar,go}){
 const E=u.default.createElement
 let id=-1
 try{const raw=localStorage.getItem('icl.q16.last');if(raw!==null)id=Number(raw)}catch{}
 if(!Number.isInteger(id)||id<0||id>6235)return null
 const n=meta19.starts.filter(x=>x<=id).length,a=id-meta19.starts[n-1]+1,p=meta19.pages.filter(x=>x<=id).length
 return E('button',{className:'resume19 shell',onClick:()=>{window.resume19=true;go('Quran')}},
 E(Qc,{name:'Quran',size:32}),E('span',null,E('small',null,ar?'متابعة القراءة':'Continue reading'),E('strong',null,meta19.names[n-1][ar?1:0])),
 E('span',{className:'ref19'},ar?'الآية '+a+' · صفحة '+p:'Ayah '+a+' · Page '+p),E('span',{'aria-hidden':true},ar?'←':'→'))
}
function Footer19({ar,go}){
 const E=u.default.createElement,dialog=u.useRef(),tr=(a,b)=>ar?b:a
 const [offer,setOffer]=u.useState(window.install19)
 u.useEffect(()=>{const update=()=>setOffer(window.install19);window.addEventListener('installready19',update);return()=>window.removeEventListener('installready19',update)},[])
 return E('footer',{className:'shell footer19'},
 E('div',null,E('strong',null,tr('Islamic Center of Lumberton','المركز الإسلامي في لومبرتون')),E('a',{href:'https://maps.google.com/?q=104+S+Chestnut+St+Lumberton+NC',target:'_blank',rel:'noopener'},'104 South Chestnut Street, Lumberton, NC'),E('a',{href:('tel:'+(window.icl22.settings.site?.phone||`+19108023212`)),dir:'ltr'},(''+(window.icl22.settings.site?.phone||`(910) 802-3212`))),E('a',{href:('mailto:'+(window.icl22.settings.site?.email||`islamiclumberton@gmail.com`))},(''+(window.icl22.settings.site?.email||`islamiclumberton@gmail.com`)))),
 E('div',null,E('strong',null,tr('Visit & connect','تواصل معنا')),
 ...[['Contact','Contact us','اتصل بنا'],['School registration','Weekend school','مدرسة نهاية الأسبوع'],['Ask the Sheikh','Ask the Sheikh','اسأل الشيخ']].map(([k,en,arabic])=>E('button',{key:k,onClick:()=>go(k)},tr(en,arabic)))),
 E('div',null,E('strong',null,tr('Quick links','روابط سريعة')),
 E('button',{onClick:()=>go('Masjid display')},tr('Masjid display','شاشة المسجد')),
 E('button',{onClick:()=>go('Reminders')},tr('Prayer alerts','تنبيهات الصلاة')),
 E('button',{className:'install19',onClick:()=>dialog.current.showModal()},tr('Add to home screen','إضافة للشاشة الرئيسية'))),
 E('dialog',{ref:dialog,className:'help19',onKeyDown:e=>e.stopPropagation()},
 E('h2',null,tr('Keep the center one tap away','المركز بنقرة واحدة')),
 offer&&E('button',{className:'action',onClick:async()=>{await offer.prompt();window.install19=null;setOffer(null)}},tr('Install','تثبيت')),
 E('p',null,tr('iPhone or iPad · Open in Safari, tap Share, choose Add to Home Screen, then Add. Turn on Open as Web App if shown.','آيفون أو آيباد · افتح الموقع في سفاري، اختر مشاركة ثم إضافة إلى الشاشة الرئيسية ثم إضافة.')),
 E('p',null,tr('Android · Open the Chrome menu and select Add to Home screen or Install app.','أندرويد · افتح قائمة كروم ثم اختر إضافة إلى الشاشة الرئيسية أو تثبيت التطبيق.')),
 E('p',null,tr('Computer · Look for the install icon in the address bar, or bookmark the site.','الكمبيوتر · اختر رمز التثبيت في شريط العنوان أو أضف الموقع إلى المفضلة.')),
 E('button',{className:'action',onClick:()=>dialog.current.close()},tr('Done','تم'))))
}
function Dock19({ar,route,go}){
 const [board,setBoard]=u.useState(false)
 u.useEffect(()=>{
  const target=document.getElementById('prayers')
  if(route!=='Home'||!target){setBoard(false);return}
  if(!window.IntersectionObserver)return
  let io
  const observe=()=>{
   io?.disconnect()
   io=new IntersectionObserver(([entry])=>setBoard(entry.isIntersecting),{rootMargin:'-'+Math.floor(innerHeight*.33)+'px 0px -'+Math.floor(innerHeight*.54)+'px 0px'})
   io.observe(target)
  }
  observe();addEventListener('resize',observe)
  return()=>{io.disconnect();removeEventListener('resize',observe)}
 },[route])
 let active=route==='Home'?(board?'Prayer times':'Home'):route==='Quran'?'Quran':route==='Islamic tools'||links6['Islamic tools']?.some(row=>row[0]===route)?'Islamic tools':'Menu'
 return u.default.createElement('div',{className:'bottom dock19',role:'navigation','aria-label':ar?'التنقل السريع':'Quick navigation'},
 ...[['Home','Home','الرئيسية'],['Prayer times','Prayers','الصلاة'],['Quran','Quran','القرآن'],['Islamic tools','Tools','الأدوات'],['Menu','More','المزيد']].map(([k,en,arabic])=>u.default.createElement('button',{key:k,onClick:()=>go(k),'aria-current':active===k?'page':undefined,className:active===k?'selected':''},k==='Prayer times'?u.default.createElement('svg',{width:22,height:22,viewBox:'0 0 24 24',stroke:'currentColor',fill:'none',strokeWidth:1.6,strokeLinecap:'round'},u.default.createElement('circle',{cx:12,cy:12,r:9}),u.default.createElement('path',{d:'M12 6v6l4 2'})):uiEl(Qc,{name:k,size:22}),ar?arabic:en)))
}

function Quran16({ar,dark,go}){
 const host=u.useRef(null)
 u.useEffect(()=>window.open37(host.current,"reader",ar,node=>{const jump=readerJump;readerJump=null
 return window.mountLumberReader(node,ar,dark,(route,target)=>{if(target)hifzJump=readerJump=target;go(route)},jump)}),[ar])
 return uiEl('div',{ref:host})
}
function Extra30({ar,place,go}){
 const ref=u.useRef(null)
 u.useEffect(()=>window.mount30(ref.current,ar,place,go),[ar,place])
 return uiEl('section',{ref,className:'shell panel30','aria-label':ar?'خدمات سريعة':'Quick access'})
}
function Board16({ar}){
 const host=u.useRef(null)
 u.useEffect(()=>window.notice16(host.current,ar),[ar])
 return uiEl('div',{ref:host})
}
function Box22({ar,category='contact'}){
 const ref=u.useRef(null)
 u.useLayoutEffect(()=>{
 const d=document.createElement('details'),label=document.createElement('summary')
 label.textContent=ar?'تواصل مع المركز':'Contact the center';d.className='in22';d.open=category!=='contact'
 d.append(label,window.icl22.form(category,ar));ref.current.replaceChildren(d)
 },[ar,category])
 return uiEl('div',{ref,className:'shell'})
}
function toolPage(name,ar,dark,back,go){
 if(window.icl22.settings.site?.inbox==='On'&&['Suggestions','Ask the Sheikh'].includes(name))return uiEl(Box22,{ar,category:name==='Suggestions'?'suggestion':'question'})
 if(name==='Quran')return uiEl(Quran16,{ar,dark,go})
 if(name==='Tasbeeh')return uiEl(Tasbih11,{ar});

 if(name==='Memorization')return uiEl(Hifz9,{ar});

 const sections={'School registration':'school','Contact':'contact','Events':'community'};
 const dialogs={Quran:'reader',Qibla:'compass','Morning & evening Adhkar':'dhikr','99 Names of Allah':'names','New Muslim guide':'intro','Ask the Sheikh':'ask','Parent portal':'accounts','Zakat estimate':'zakat'};
 if(name==='Reminders')return uiEl(u.Fragment,null,uiEl(Extra30,{ar,place:'alerts',go}),uiEl(ReminderPanel,{ar}));
 if(name==='Suggestions')return uiEl('a',{className:'item',href:'mailto:islamiclumberton@gmail.com?subject=Community%20suggestion'},ar?'إرسال اقتراح بالبريد الإلكتروني':'Email a suggestion to the center');
 if(name==='Profile')return uiEl('p',null,ar?'تُحفظ تفضيلات هذا الجهاز محليًا.':'Your reading and language preferences are saved on this device.');
 const id=sections[name]||dialogs[name];if(!id)return null;
 const showTool=e=>{
 const frame=e.currentTarget,doc=frame.contentDocument;
 if(!doc?.getElementById(id)||doc.documentElement.dataset.embedded==='ready')return;
 if(ar!== (doc.documentElement.lang==='ar'))doc.getElementById('lang').click();
 doc.documentElement.classList.toggle('dark',dark);
 const style=doc.createElement('style');
 style.textContent='html,body{background:transparent!important;margin:0!important;scroll-behavior:auto!important}body>*:not(main,dialog,script),main>*:not(#'+id+'){display:none!important}main{display:block!important}#'+id+'{margin:0 auto!important;padding:1rem!important;width:100%!important;max-width:none!important;box-sizing:border-box}dialog#'+id+'{height:100%;max-height:100%;border:0;box-shadow:none;inset:0}dialog#'+id+'::backdrop{background:transparent}';
 style.textContent+='dialog:is(#compass,#dhikr,#names,#zakat,#intro)>h2:first-of-type{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}dialog:is(#compass,#dhikr,#names,#zakat,#intro) :is(button,summary,select){min-height:48px;font-size:16px;line-height:1.4}#compass p:empty{display:none}#compass p{line-height:1.6}#dhikr .actions{gap:12px}#dhikr #jump-dhikr{max-width:100%;margin-block:14px}#dhikr #phrases{line-height:1.8}';
 doc.head.append(style);
if(id==="community") doc.addEventListener("click",event=>{
const link=event.target.closest("a[href]");
const hash=link?.getAttribute("href");
if(hash!=="#school" && hash!=="#recreation") return;
event.preventDefault();
event.stopPropagation();
go(hash==="#school"?"Weekend school":"Recreation Center");
},true);

 if(dialogs[name]){
 const modal=doc.getElementById(id);
 if(id==='reader'){
  doc.defaultView.practiceAyah=(n,a)=>{
 if(!frame.isConnected)return;
 hifzJump=readerJump=[n,a];go('Memorization');
 };
 const root=document.querySelector('.root');
  const size=root?.style.getPropertyValue('--readingPx')||'32px';
  style.textContent+='#verses [lang=ar]{font-size:'+size+'!important;line-height:'+getComputedStyle(document.documentElement).getPropertyValue('--readingLead')+'!important}';
 }
 if(id==='reader'&&readerJump&&doc.defaultView.openChapter){
 const saved=readerJump;readerJump=null;doc.defaultView.openChapter(...saved);
 }else doc.querySelector('[data-popup="'+id+'"]').click();
 modal.addEventListener('close',()=>{if(frame.isConnected&&!doc.querySelector('dialog[open]'))back()});
 }else{
 const section=doc.getElementById(id);
 const obs33=new ResizeObserver(()=>requestAnimationFrame(()=>{
  if(!frame.isConnected){obs33.disconnect();return}
  const height=Math.max(360,section.scrollHeight+40)+'px'
  if(frame.style.height!==height)frame.style.height=height
 }));obs33.observe(section);
 }

 doc.documentElement.dataset.embedded='ready';
 frame.dataset.ready='true';
 };
 return uiEl('iframe',{key:id+ar,title:trL(name),className:'iclTool',src:'center.html?v=22&tool='+id,allow:'geolocation; accelerometer; gyroscope; magnetometer',onLoad:showTool,ref:frame=>{
 if(frame?.contentDocument?.documentElement?.dataset.embedded==='ready')frame.contentDocument.documentElement.classList.toggle('dark',dark);if(frame && !frame._iclReady){
  frame._iclReady=true;
  frame.addEventListener('icl-ready',showTool)
 }
 }});
}
const e20=u.default.createElement
function night20(stamp){
 const row=window.ICL_DAYS[window.ICL.keys[window.ICL.today()]]
 const n=stamp/1000
 return row?n<row[2]||n>=row[9]:matchMedia('(prefers-color-scheme: dark)').matches
}
function Info20({ar,go,time,count}){
 const el=e20,tr=(en,a)=>ar?a:en
 const date=new Intl.DateTimeFormat(ar?'ar':'en-US',{timeZone:'America/New_York',calendar:'islamic-umalqura',day:'numeric',month:'long',year:'numeric'}).format(new Date())
 return el('div',{className:'info20',role:'region','aria-label':ar?'معلومات المركز':'Center information'},el('div',{className:'shell'},
  el('a',{href:'https://maps.google.com/?q=104+S+Chestnut+St+Lumberton+NC',target:'_blank',rel:'noopener'},tr('Lumberton, NC','لومبرتون')),
  el('span',null,date),time.time>0&&el('button',{onClick:()=>go('Prayer times')},ar?trL(time.prayer)+' · '+trL(time.kind):time.prayer+' '+time.kind,el('b',{dir:'ltr'},count)),
  el('a',{href:('tel:'+(window.icl22.settings.site?.phone||`+19108023212`)),dir:'ltr'},(''+(window.icl22.settings.site?.phone||`(910) 802-3212`))),
  el('a',{href:'https://www.facebook.com/IslamicCenterofLumberton',target:'_blank',rel:'noopener'},'Facebook'),
  el('a',{href:'https://wa.me/19108023212',target:'_blank',rel:'noopener'},'WhatsApp')))
}
function photo37(src){
 return src.replace('.webp','-640.webp')+' 640w, '+src.replace('.webp','-1024.webp')+' 1024w, '+src+' '+(src.includes('minbar')?1125:1510)+'w'
}
function Hero20({ar,go,A,i,n,r,t,sky}){
 const el=e20,tr=(en,a)=>ar?a:en,clip=u.useRef(null),wrap=u.useRef(null)
 const [other37,allow37]=u.useState(false)
 u.useEffect(()=>{
  if(t||!n||navigator.connection?.saveData)return
  const timer=setTimeout(()=>allow37(true),4200)
  return ()=>clearTimeout(timer)
 },[t,n])
 const [src,setSrc]=u.useState(''),[playing,setPlaying]=u.useState(false)
 u.useEffect(()=>{
  if(t||navigator.connection?.saveData)return
  let dead=false
  fetch('hub/v8/hero20.json').then(v=>v.json()).then(({video})=>{
   if(!dead&&/^[-a-z0-9_]+\.mp4$/i.test(video))setSrc('hub/v8/assets/'+video)
  }).catch(()=>{})
  return ()=>{dead=true}
 },[t])
 u.useEffect(()=>{
  const video=clip.current
  if(!video||!window.IntersectionObserver)return
  const obs=new IntersectionObserver(([entry])=>{
   if(n&&!t&&entry.isIntersecting)video.play().catch(()=>setPlaying(false))
   else video.pause()
  })
  obs.observe(video);return()=>obs.disconnect()
 },[src,n,t])
 return el('section',{ref:wrap,className:'hero mast20 '+(n&&!t?'moving20':''),style:sky},
  el('div',{className:'arch visual20','aria-hidden':true},
   el('div',{className:'window'},oV.map((src,j)=>el('img',{key:src,...(other37||j===A?{src:window.icl22.images[j]||src,srcSet:window.icl22.images[j]?undefined:photo37(src),sizes:'100vw'}:{}),alt:'',decoding:j===A?'auto':'async',className:j===A?'show':'',fetchPriority:j===A?'high':'low'}))),
   src&&!t&&el('video',{ref:clip,src,muted:true,playsInline:true,loop:true,preload:'none',onPlaying:()=>setPlaying(true),onError:()=>{setSrc('');setPlaying(false)},style:{opacity:playing?1:0}})),
  el('div',{className:'welcome20'},
   el('div',{className:'script20',dir:'rtl',lang:'ar'},'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'),
   el('h1',null,tr('Islamic Center','المركز الإسلامي'),el('em',null,tr('of Lumberton','في لومبرتون'))),
   el('p',null,(ar?window.icl22.settings.site?.arabic:window.icl22.settings.site?.intro)||tr('Prayer and community in Lumberton, NC.','مكان للصلاة والتعلّم واللقاء في لومبرتون، كارولاينا الشمالية.')),
   el('div',{className:'actions20'},el('button',{onClick:()=>go('Prayer times')},tr('Prayer times','مواقيت الصلاة')),el('button',{onClick:()=>document.getElementById('explore20').scrollIntoView({behavior:t?'instant':'smooth'})},tr('Explore the center','اكتشف المركز')))),
  el('div',{className:'slideshow'},!playing&&oV.map((src,j)=>el('button',{key:j,'aria-label':tr('Photo ','صورة ')+(j+1),'aria-pressed':j===A,onClick:()=>{r(false);i(j)}})),
   !t&&el('button',{'aria-label':n?tr('Pause slideshow','إيقاف الصور'):tr('Play slideshow','تشغيل الصور'),onClick:()=>r(!n)},n?el('span',{className:'pause37','aria-hidden':true}):'▶')),
  el('svg',{className:'wave20',viewBox:'0 0 1440 70',preserveAspectRatio:'none','aria-hidden':true},el('path',{fill:'var(--bg)',d:'M0 12 Q360 84 720 42 T1440 12 V70 H0Z'})))
}
function Center20({ar,go}){
 const el=e20,tr=(en,a)=>ar?a:en,ref=u.useRef(null)
 const [map,setMap]=u.useState(false)
 const cards=[
 ['Weekend school','مدرسة نهاية الأسبوع','Quran, Arabic and Islamic studies on Saturdays and Sundays. Tuition is $100 per month.','القرآن والعربية والدراسات الإسلامية يومي السبت والأحد. الرسوم ١٠٠ دولار شهريًا.','School registration','Register','التسجيل'],
 ['Recreation Center','مركز الترفيه','Children can drop in to play between Maghrib and Isha. No registration or call is needed.','يمكن للأطفال اللعب بين المغرب والعشاء دون تسجيل أو اتصال مسبق.','Recreation Center','Recreation details','التفاصيل'],
 ['Islamic guidance','الإرشاد الإسلامي','Visit anytime. The Sheikh is most often available around Maghrib and Isha.','يمكنك زيارتنا في أي وقت. غالبًا ما يتواجد الشيخ عند المغرب والعشاء.','Ask the Sheikh','Ask the Sheikh','اسأل الشيخ'],
 ['New Muslims','المسلمون الجدد','Explore the basics of faith, purification and prayer at your own pace.','تعرّف على أساسيات الإيمان والطهارة والصلاة خطوة بخطوة.','New Muslim guide','Open the guide','افتح الدليل'],
 ['Community events','فعاليات المجتمع','Find weekly gatherings, Friday prayer and activities for families.','تعرّف على اللقاءات الأسبوعية وصلاة الجمعة وأنشطة العائلات.','Events','View events','عرض الفعاليات'],
 ['Islamic tools','الأدوات الإسلامية','Quran, Qibla and daily adhkar.','اقرأ القرآن وحدد القبلة وتابع أذكار الصباح والمساء.','Islamic tools','Explore tools','جميع الأدوات']]
 const action=(route,title)=>el('button',{className:'link20',onClick:()=>go(route)},title,ar?' ←':' →')
 return el('div',{className:'shell center20',ref,id:'explore20'},
 el('section',{className:'about20'},el('img',{src:'hub/v8/assets/front-hall.webp',srcSet:photo37(oV[2]),sizes:'(max-width: 780px) 100vw, 520px',alt:tr('Prayer hall in Lumberton','مصلى المركز في لومبرتون'),loading:'lazy'}),
 el('div',null,el('h2',null,tr('Welcome to our masjid','مرحبًا بكم في مسجدنا')),el('p',null,tr('Visiting for the first time?','سنساعدك في زيارتك الأولى.')),action('Contact',tr('Plan your visit','خطط لزيارتك')))),
 el('section',{id:'services20'},el('h2',null,tr('Programs & services','البرامج والخدمات')),
 el('div',{className:'cards20'},cards.map(([en,a,desc,ad,route,cta,ac],j)=>el('details',{key:en},el('summary',null,el('i',null,el(Qc,{name:route,size:25})),el('span',null,tr(en,a)),el('b',{'aria-hidden':true},'+')),el('p',null,tr(desc,ad)),action(route,tr(cta,ac)))))),
 el('section',{className:'academy20',id:'education20'},el('div',null,el('h2',null,tr('Weekend school','مدرسة نهاية الأسبوع')),el('p',null,tr('Quran • Arabic • Islamic studies','القرآن الكريم • اللغة العربية • الدراسات الإسلامية')),action('School registration',tr('Register a student','تسجيل طالب')),action('Parent portal',tr('Parent portal','بوابة أولياء الأمور'))),
 el('div',null,el('strong',null,tr('Saturdays & Sundays','السبت والأحد')),el('p',null,tr('$100 per month · Pay through the donation page or in cash at the center.','١٠٠ دولار شهريًا · الدفع عبر صفحة التبرع أو نقدًا في المركز.')),el('details',null,el('summary',null,tr('How do I enroll my child?','كيف أسجّل طفلي؟')),el('p',null,tr('A parent or guardian submits the registration form. The center will follow up to confirm enrollment.','يُرسل ولي الأمر نموذج التسجيل وسيتواصل المركز لتأكيد التسجيل.'))))),
 el('section',{className:'visit20'},el('div',null,el('small',null,tr('Come visit','تفضل بزيارتنا')),el('h2',null,tr('Find the masjid','موقع المسجد')),el('p',{dir:'ltr'},'104 South Chestnut Street, Lumberton, NC'),
 el('a',{href:'https://maps.google.com/?q=104+S+Chestnut+St+Lumberton+NC',target:'_blank',rel:'noopener'},'Google Maps ↗'),el('a',{href:'https://maps.apple.com/?q=104+S+Chestnut+St+Lumberton+NC',target:'_blank',rel:'noopener'},'Apple Maps ↗'),action('Contact',tr('Contact us','تواصل معنا'))),
 map?el('iframe',{src:'https://maps.google.com/maps?q=104+S+Chestnut+St+Lumberton+NC&output=embed',title:tr('Masjid location','موقع المسجد'),loading:'lazy',referrerPolicy:'no-referrer'}):el('button',{className:'loadMap20',onClick:()=>setMap(true)},el(T6,{size:32}),tr('Load interactive Google map','عرض خريطة جوجل التفاعلية'))))
}

function k7() {
      const [update22,tick22]=u.useState(0);
      u.useEffect(()=>{const fn=()=>tick22(x=>x+1);window.addEventListener('icl-settings22',fn);return()=>window.removeEventListener('icl-settings22',fn)},[]);
 const [scrolled20,setScroll20]=u.useState(false)
 u.useLayoutEffect(()=>{const f=()=>setScroll20(scrollY>34);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[])
 
      let [choice4, pick4] = u.useState(storedChoice),
        [current4, device4] = u.useState(deviceLocale),
        box4 = u.useRef(null),
        [face4, setFace4] = u.useState(() =>
          e3("readingFace") === "simple" ? "simple" : "classic",
        ),
        [lead4, setLead4] = u.useState(() => Number(e3("readingLead")) || 1.7),
        arabicLang = (choice4 === "auto" ? current4 : choice4) === "ar",
        [monthOpen, setMonthOpen] = u.useState(false),
 [twelve,setTwelve]=u.useState(()=>{try{return localStorage.getItem('icl.clock16')!=='24'}catch{return true}});
      rtlMode = arabicLang;
      u.useLayoutEffect(() => {
        document.documentElement.dir = rtlMode ? "rtl" : "ltr";
        document.documentElement.lang = rtlMode ? "ar" : "en";
        document.title = rtlMode
          ? "المركز الإسلامي في لومبرتون"
          : "Islamic Center of Lumberton";
      }, [arabicLang]);
      u.useEffect(() => {
        const listen = () => device4(deviceLocale());
        window.addEventListener("languagechange", listen);
        return () => window.removeEventListener("languagechange", listen);
      }, []);
      u.useLayoutEffect(() => {
        t3("locale-v4", choice4);
        t3("readingFace", face4);
        t3("readingLead", lead4);
        document.documentElement.style.setProperty(
          "--readingFace",
          face4 === "classic" ? "Amiri,serif" : "Arial,Tahoma,sans-serif",
        );
        document.documentElement.style.setProperty("--readingLead", lead4);
      }, [choice4, face4, lead4]);
      let [manual20, e] = u.useState(null),
        [t, o] = (0, u.useState)(a3),
        [A, i] = (0, u.useState)(1),
        [n, r] = (0, u.useState)(!a3()),
        [s, l] = (0, u.useState)(!1),
        [m, f] = (0, u.useState)(_k),a=manual20??night20(m),
        [picked, h] = u.useState(null),
 todayIndex=window.ICL.today(),
 c=picked??Math.max(0,todayIndex),
        [S, E] = (0, u.useState)(() => e3("alerts")),
        [V, I] = (0, u.useState)(() => ({
          size: 32,
          rate: 1,
          repeat: !1,
          translation: !0,
          tafsir: !0,
          ...e3("reader"),
        })),
        [g, d] = (0, u.useState)(!1),
        [q, M] = (0, u.useState)(0),
        [k, C] = (0, u.useState)(!1),
        [y, R] = (0, u.useState)(""),
        [D, z] = (0, u.useState)(0),
        H = (0, u.useRef)(null),
        $ = (0, u.useRef)(new Map()),
        [fa, Gt] = (0, u.useState)({ list: ["Home"], id: 0 }),
        bt = (0, u.useRef)(0),
        Ta = fa.list.at(-1),
        ia = fa.list.at(-2) || "Home",
        [dt, ut] = (0, u.useState)(""),
        [sa, Za] = (0, u.useState)(0),
        [Pa, Ut] = (0, u.useState)("am"),
        [Ca, K] = (0, u.useState)({}),
        [x, G] = (0, u.useState)(""),
        [Y, Sa] = (0, u.useState)(0),
        [O, La] = (0, u.useState)(""),
        [tt, wa] = (0, u.useState)(1),
        [ta, ba] = (0, u.useState)(""),
        [Xa, He] = (0, u.useState)(""),
        xe = yc.indexOf(Ta),
        Vt = xe >= 0,
        Ye = Vt || Ta === "Home",
        pt = () => $.current.set(fa.id, window.scrollY);
      (u.default.useLayoutEffect(() => {
        ((history.scrollRestoration = "manual"),
          history.replaceState({ list: ["Home"], id: 0 }, ""));
      }, []),
        u.default.useLayoutEffect(() => {
          let Q = $.current.get(fa.id) ?? 0;
          if(fa.back&&Q>0){
            const id36=fa.id,until36=performance.now()+1800
            const ctrl36=new AbortController()
            const cancel36=()=>ctrl36.abort()
            for(const ev36 of ['touchstart','wheel','pointerdown','keydown'])window.addEventListener(ev36,cancel36,{signal:ctrl36.signal,passive:true,once:true})
            const again36=()=>{
              if(ctrl36.signal.aborted||performance.now()>until36||history.state?.id!==id36)return cancel36()
              if(Math.abs(window.scrollY-Q)>1)window.scrollTo({top:Q,behavior:'instant'})
              if(performance.now()<until36)setTimeout(again36,140);else cancel36()
            }
            requestAnimationFrame(again36)
          }
          (l(!1),
            Vt
              ? window.scrollTo({
                  top: $.current.get(fa.id) ?? window.scrollY,
                  behavior: "instant",
                })
              : ((fa.id!==0||Q>0||fa.back)&&window.scrollTo({ top: Q, behavior: "instant" }),
                fa.anchor &&
                  !$.current.has(fa.id) &&
                  document
                    .getElementById("prayers")
                    ?.scrollIntoView({ behavior: t ? "instant" : "smooth" }),
                (fa.id!==0||fa.back)&&document
                  .querySelector("main h1")
                  ?.focus({ preventScroll: !0 })));
          let N = (Ma) => {
              Ma.state?.list &&
                (pt(), Gt({ ...Ma.state, back: Ma.state.id < fa.id }));
            },
            P = (Ma) => {
              Ma.key === "Escape" && !document.querySelector("dialog[open]") &&
                !box4.current?.open &&
                Ta !== "Home" &&
                xa();
            };
          return (
            window.addEventListener("popstate", N),
            window.addEventListener("keydown", P),
            () => {
              (window.removeEventListener("popstate", N),
                window.removeEventListener("keydown", P));
            }
          );
        }, [fa]),
        u.default.useLayoutEffect(() => {
          if (Vt)
            return (
              (document.body.style.overflow = "hidden"),
              () => {
                document.body.style.overflow = "";
              }
            );
        }, [Vt]),
        (0, u.useEffect)(() => {
          if(!Ye||Vt)return
          let last=Math.max(0,scrollY),travel=0,frame=0
          const measure=()=>{
            frame=0
            const y=Math.max(0,scrollY),delta=y-last
            last=y;travel=delta*travel<0?delta:travel+delta
            if(y<72||travel < -32){l(false);travel=0}
            else if(y>145&&travel>54){l(true);travel=0}
          }
          const scroll=()=>{if(!frame)frame=requestAnimationFrame(measure)}
          window.addEventListener("scroll",scroll,{passive:true})
          return()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",scroll)}
        }, [fa, t]));
      window.goto19=ra;
      u.useEffect(()=>{window.icl22.hit(Ta==='Home'?'Home':/school/i.test(Ta)?'School':/Quran|Mushaf|Memoriz/i.test(Ta)?'Quran':/prayer|timetable/i.test(Ta)?'Prayers':/Community|events|services/i.test(Ta)?'Community':/Tools|Qibla|Tasbih|Adhkar/i.test(Ta)?'Tools':'Other')},[fa.id]);
      function ra(Q) {
        if(Q==="Prayer times"&&Ta==="Home")window.icl22.hit("Prayers");
        if(Q==="Masjid display")return window.iclDisplay();
        if(['Education','Services'].includes(Q)){
         if(Ta!=='Home')ra('Home')
         requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById(Q==='Services'?'services20':'education20')?.scrollIntoView({block:'start',behavior:t?'instant':'smooth'})))
         return
        }
        let N = Q === "Prayer times";
        if (Q === Ta || (N && Ta === "Home")) {
          N
            ? document
                .getElementById("prayers")
                ?.scrollIntoView({ behavior: t ? "instant" : "smooth" })
            : window.scrollTo({ top: 0, behavior: t ? "instant" : "smooth" });
          return;
        }
        pt();
        let P = {
          list: Q === "Home" || N ? ["Home"] : [...fa.list, Q],
          id: ++bt.current,
          anchor: N,
        };
        (history.pushState(P, ""), Gt(P));
      }
      function xa() {
        fa.list.length > 1 && history.back();
      }
      ((0, u.useEffect)(() => {
        let Q = setInterval(() => f(Date.now()), 1e3);
        return () => clearInterval(Q);
      }, []),
        (0, u.useEffect)(() => {
          if (n && Ta === "Home" && !t) {
            let visible=true
            const hero=document.querySelector(".mast20")
            const watch=window.IntersectionObserver&&new IntersectionObserver(([e])=>{visible=e.isIntersecting})
            if(hero&&watch)watch.observe(hero)
            const Q=setInterval(()=>{if(!document.hidden&&visible)i(N=>(N+1)%3)},8500)
            return ()=>{clearInterval(Q);watch?.disconnect()}
          }
        }, [n, Ta, t]),
        (0, u.useEffect)(() => {
          (t3("reader", V), (H.current.playbackRate = V.rate));
        }, [V, q]),
        (0, u.useEffect)(() => {
          t3("alerts", S);
        }, [S]));
      let Ge = (Q, N) => I({ ...V, [Q]: N }),
        Bt = (Q) => {
          let N = H.current;
          (M(Q),
            C(!0),
            (Q !== q || !N.src || N.ended) && (N.src = vk[Q]),
            (N.playbackRate = V.rate),
            N.play().catch(() => d(!1)));
        },
        wA = () => (g ? H.current.pause() : Bt(q)),
        Ha = Qp.find((Q) => Q.time * 1e3 > m && Q.time*1e3-m < 86400000) || {time:0,prayer:"",kind:""},
        nA = Math.max(0, Math.ceil(Ha.time - m / 1e3)),
        Up = yc.indexOf(Ha.prayer),
        Z = Math.max(
          0,
          1 -
            nA /
              Math.max(1, Ha.time - (Qp[Qp.indexOf(Ha) - 1]?.time || Ha.time)),
        ),
        b = [Math.floor(nA / 3600), Math.floor(nA / 60) % 60, nA % 60]
          .map((Q) => String(Q).padStart(2, "0"))
          .join(":"),
        la = AV.slice(11 * c, 11 * (c + 1)),
        ma = (Q) => la.filter((N) => N.prayer === yc[Q]),
        be = rV(la[0].time * 1e3, {
          weekday: "long",
          month: "long",
          day: "numeric",
        }),
        Oa = (Q) =>
          uiEl(
            "div",
            { className: "grid gap-3 sm:grid-cols-2" },
            Q.map((N) =>
              uiEl(
                "button",
                { key: N, className: "item", onClick: () => ra(N) },
                uiEl(Qc, { name: N, size: 29 }),
                N,
                uiEl(Cc, { className: "ml-auto" }),
              ),
            ),
          ),
        Tt = (Q, N) =>
          uiEl(
            "a",
            {
              className: "action",
              href: N,
              target: "_blank",
              rel: "noreferrer",
            },
            Q,
            uiEl(Nu, null),
          ),
        Ot = uiEl(
          "div",
          { className: "ann" },
          [
            ["Friday khutbah", (rtlMode?'الجمعة · ':'Friday · ')+window.icl22.nextFriday(), "Events"],
            ["Weekend school", "Saturday & Sunday", "Weekend school"],
            ["Recreation Center", "Between Maghrib and Isha", "Recreation Center"],
          ].map(([Q, N, P], Ma) =>
            uiEl(
              "button",
              { key: Q, onClick: () => ra(P) },
              uiEl(Qc, {
                name: ["Prayer times", "Weekend school", "Community"][Ma],
                size: 32,
              }),
              uiEl("span", null, uiEl("b", null, Q), uiEl("small", null, N)),
              uiEl(Nu, { className: "ml-auto" }),
            ),
          ),
        ),
        Vo = uiEl(
          "main",
          {id:"home37"},
          uiEl(Hero20,{ar:rtlMode,go:ra,A,i,n,r,t,sky:sky19(todayIndex,m,a)}),
          uiEl(
            "section",
            { id: "prayers", className: "shell board" },
            uiEl(
              "div",
              { className: "boardtop" },
              uiEl(
                "div",
                { className: "date" },
                uiEl(
                  "button",
                  {
                    "aria-label": "Previous day",
                    disabled: !c,
                    onClick: () => h(c - 1),
                  },
                  uiEl(s6, null),
                ),
                uiEl(
                  "button",
                  { onClick: () => h(null) },
                  uiEl("b", null, be),
                  uiEl(
                    "small",
                    null,
rV(la[0].time*1000,{calendar:'islamic-umalqura',month:'long',day:'numeric',year:'numeric'}),
                  ),
                ),
                uiEl(
                  "button",
                  {
                    "aria-label": "Next day",
                    disabled: c === window.ICL.keys.length-1,
                    onClick: () => h(c + 1),
                  },
                  uiEl(Cc, null),
                ),
              ),
              uiEl(
                "div",
                { className: "up"+(c===todayIndex&&Ha.time&&Ha.time>la[10].time?" tomorrow19":"") },
                c === todayIndex && !Ha.time ? (rtlMode?"لا تتوفر مواقيت قادمة":"Next time unavailable") : c === todayIndex && Ha.time > 0
                  ? uiEl(
                      u.default.Fragment,
                      null,
                      uiEl("span", { className: "pulse" }),Ha.time>la[10].time?(rtlMode?"غداً · ":"Tomorrow · "):null,
                      rtlMode
                        ? (Ha.kind==="athan"?"أذان ":"إقامة ") + trL(Ha.prayer)
                        : Ha.prayer + " " + Ha.kind,
                      rtlMode?" بعد ":" in ",
                      uiEl("b", { dir: "ltr" }, b),
                    )
                  : uiEl(
                      "button",
                      { onClick: () => h(null) },
                      rtlMode ? "العودة إلى اليوم" : "Return to today",
                    ),
              ),
            ),
            uiEl(
              "div",
              { className: "grid grid-cols-3 md:grid-cols-6 tiles" },
              yc.map((Q, N) => {
                let [P, Ma] = ma(N),
                  KA = Ha.prayer === Q && ma(N).includes(Ha);
                return uiEl(
                  "button",
                  {
                    key: Q,
                    className: "tile " + (KA ? "active " : "")+(c===todayIndex&&N!==1&&P.time*1000<=m&&(!la.find(x=>x.time>P.time&&x.kind!=="iqamah")||la.find(x=>x.time>P.time&&x.kind!=="iqamah").time*1000>m)?"now33":""),
                    "aria-current":KA?"step":undefined,
                    onClick: () => ra(Q),
                  },
                  KA ? uiEl("b", {className:"next40"}, rtlMode?(Ha.kind==="iqamah"?"الإقامة التالية":"الأذان التالي"):(Ha.kind==="iqamah"?"Next iqamah":"Next athan")) : uiEl($k, { i: N }),
                  uiEl("strong", null, Q),
                  uiEl("span", null, nV(P)),
                  uiEl("small", null, Ma ? "Iqamah " + nV(Ma) : "End of Fajr"),
                  KA &&
                    uiEl(
                      u.default.Fragment,
                      null,
                      uiEl("span", { className: "pin" }),
                      uiEl(
                        "i",
                        { className: "track" },
                        uiEl("i", { style: { width: Z * 100 + "%" } }),
                      ),
                    ),
                );
              }),
            ),
            uiEl(
              "div",
              { className: "footline" },
              uiEl("span", null, rtlMode?"توقيت لومبرتون":"Lumberton time (ET)"),
              uiEl(
                "button",
                { onClick: () => ra("Reminders") },
                uiEl(qc, null),
                "Prayer reminders",
              ),
            ),
            uiEl("button",{className:"tvLaunch",onClick:()=>window.iclDisplay()},rtlMode?"شاشة المسجد":"Masjid display"),
            u.useMemo(()=>monthView(c,h,monthOpen,setMonthOpen,t,twelve,setTwelve),[c,monthOpen,t,arabicLang,twelve,update22]),
          ),
                    uiEl(Extra30,{ar:rtlMode,place:'home',go:ra}),
uiEl('div',{className:'shell notice19'},uiEl(Board16,{ar:rtlMode})),
          uiEl(Resume19,{ar:rtlMode,go:ra}),
          uiEl(
            "section",
            {
              className: "shell news",
            },
            uiEl(
              "div",
              { className: "flex justify-between items-center" },
              uiEl("h2", null, "At the masjid"),
              uiEl(
                "button",
                { onClick: () => ra("Community") },
                "Community ",
                uiEl(Sc, null),
              ),
            ),
            Ot,
            uiEl('div',{className:'iclQuick'},uiEl('a',{href:'https://givebutter.com/NfHi5l',rel:'noopener',target:'_blank'},rtlMode?'تبرع للمسجد':'Donate to the masjid'),uiEl('button',{onClick:()=>ra('Services')},rtlMode?'الخدمات':'Services')),
          ),
          uiEl(Center20,{ar:rtlMode,go:ra}),
          window.icl22.settings.site?.inbox==='On'&&uiEl(Box22,{ar:rtlMode}),uiEl(Footer19,{ar:rtlMode,go:ra}),
        ),
        NA =
          k &&
          uiEl(
            "div",
            { className: "player" },
            uiEl(
              "button",
              { onClick: wA, "aria-label": "Play or pause" },
              g ? uiEl(Mc, { weight: "fill" }) : uiEl(us, { weight: "fill" }),
            ),
            uiEl(
              "button",
              { onClick: () => ra("Quran") },
              "Al-Fatihah \xB7 ",
              q + 1,
              " / 7",
            ),
            uiEl(
              "button",
              { "aria-label": "Next verse", onClick: () => Bt((q + 1) % 7) },
              uiEl(Cc, null),
            ),
            uiEl(
              "button",
              {
                "aria-label": "Close player",
                onClick: () => {
                  (H.current.pause(), C(!1));
                },
              },
              uiEl(Mp, null),
            ),
          ),
        ps = [
          "Begin by asking for Allah\u2019s help. Both names speak of His mercy.",
          "Praise belongs to the One who sustains every part of creation.",
          "The mention of mercy follows the description of Allah as Lord.",
          "The Day of Judgment is a reminder of accountability.",
          "Worship and asking for help are brought together in a direct address to Allah.",
          "This is a request for guidance and for steadfastness on the right path.",
          "The closing verse describes the path by the people who follow it.",
        ],
        Bp = (Q, N) =>
          uiEl(
            "label",
            { className: "check" },
            uiEl("input", {
              type: "checkbox",
              checked: !!V[N],
              onChange: () => Ge(N, !V[N]),
            }),
            Q,
          ),
        A3 = uiEl(
          u.default.Fragment,
          null,
          uiEl(
            "div",
            { className: "flex flex-wrap gap-4 items-center" },
            uiEl("h2", null, "Al-Fatihah"),
            uiEl(
              "button",
              { className: "action", onClick: wA },
              g ? uiEl(Mc, null) : uiEl(us, null),
              " Alafasy",
            ),
          ),
          uiEl(
            "p",
            null,
            "Reading sample \xB7 7 ayahs \xB7 Translation by Muhammad Asad",
          ),
          uiEl(
            "div",
            { className: "options" },
            uiEl(
              "label",
              null,
              "Arabic size ",
              uiEl("input", {
                type: "range",
                min: "24",
                max: "52",
                value: V.size,
                onChange: (Q) => Ge("size", +Q.target.value),
              }),
            ),
            uiEl(
              "select",
              {
                "aria-label": "Speed",
                value: V.rate,
                onChange: (Q) => Ge("rate", +Q.target.value),
              },
              [0.75, 1, 1.25, 1.5].map((Q) =>
                uiEl("option", { key: Q, value: Q }, Q, "\xD7"),
              ),
            ),
            Bp("Translation", "translation"),
            Bp("Tafseer", "tafsir"),
            Bp("Repeat ayah", "repeat"),
          ),
          Zk.map(([Q, N], P) =>
            uiEl(
              "article",
              { className: "verse " + (q === P ? "current" : ""), key: P },
              uiEl(
                "div",
                { className: "flex justify-between" },
                uiEl(
                  "button",
                  { onClick: () => Bt(P) },
                  uiEl(us, null),
                  "1:",
                  P + 1,
                ),
                uiEl(
                  "button",
                  {
                    onClick: () => Ge("mark", V.mark === P + 1 ? null : P + 1),
                  },
                  uiEl(Gu, { weight: V.mark === P + 1 ? "fill" : "regular" }),
                  " ",
                  V.mark === P + 1 ? "Saved" : "Save",
                ),
              ),
              uiEl(
                "p",
                { dir: "rtl", lang: "ar", style: { fontSize: V.size } },
                Q,
              ),
              uiEl(
                "div",
                {
                  className:
                    "grid gap-4 " +
                    (V.translation && V.tafsir ? "sm:grid-cols-2" : ""),
                },
                V.translation &&
                  uiEl("div", null, uiEl("small", null, "TRANSLATION"), N),
                V.tafsir &&
                  uiEl(
                    "div",
                    null,
                    uiEl("small", null, "REFLECTION"),
                    ps[P],
                    " ",
                    uiEl(
                      "details",
                      null,
                      uiEl(
                        "summary",
                        null,
                        "\u0627\u0644\u062A\u0641\u0633\u064A\u0631 \u0627\u0644\u0645\u064A\u0633\u0631 \xB7 Arabic Tafseer",
                      ),
                      uiEl(
                        "p",
                        {
                          dir: "rtl",
                          lang: "ar",
                          style: {
                            fontSize: Math.max(21, V.size * 0.75),
                            whiteSpace: "pre-line",
                          },
                        },
                        pV[P].text,
                      ),
                    ),
                  ),
              ),
            ),
          ),
        ),
        sV = (Q) =>
          uiEl(
            "button",
            {
              className: "item",
              key: Q,
              "aria-pressed": !!S[Q],
              onClick: () => E({ ...S, [Q]: !S[Q] }),
            },
            uiEl(qc, null),
            Q,
            " alerts",
            uiEl("span", { className: "ml-auto" }, S[Q] ? "On" : "Off"),
          ),
        i3 = {
          Menu: uiEl(u.default.Fragment, null, Oa(B7)),
          Community: uiEl(
            u.default.Fragment,
            null,
            Oa(Q7),
            uiEl(
              "section",
              { className: "services" },
              uiEl("h2", null, "Center services"),

              T7.map(([Q, N, P], Ma) =>
                uiEl(
                  "div",
                  { key: Q },
                  uiEl(
                    "button",
                    {
                      "aria-expanded": dt === Q,
                      onClick: () => ut(dt === Q ? "" : Q),
                    },
                    uiEl(Qc, {
                      name: [
                        "Prayer times",
                        "Weekend school",
                        "Ask the Sheikh",
                        "Events",
                        "Community",
                        "Recreation Center",
                      ][Ma],
                      size: 26,
                    }),
                    Q,
                    uiEl(vu, { className: "ml-auto" }),
                  ),
                  dt === Q &&
                    uiEl(
                      "div",
                      { className: "expand" },
                      uiEl("p", null, N),
                      P &&
                        uiEl(
                          "button",
                          { className: "action", onClick: () => ra(P) },
                          P,
                          uiEl(Sc, null),
                        ),
                    ),
                ),
              ),
            ),
          ),
          
"Recreation Center":uiEl("article",null,
uiEl("h2",null,"Between Maghrib and Isha"),
uiEl("p",null,"Children are welcome to play between Maghrib and Isha. No appointment or registration is needed."),
Oa(["Prayer times","Contact"])),
Events: uiEl(
            "div",
            { className: "list" },
            [
              [
                "Friday khutbah",
                (rtlMode?'الجمعة · ':'Friday · ')+window.icl22.nextFriday(),
                "Join the congregation for the sermon and Jumuah prayer.",
              ],
              [
                "Weekend school",
                "Saturday & Sunday",
                "Quran, Arabic and Islamic studies.",
              ],
              [
                "Recreation Center",
                "Between Maghrib and Isha",
                "Children can drop in to play. No advance registration required.",
              ],
            ].map(([Q, N, P], Ma) =>
              uiEl(
                "article",
                { key: Q },
                uiEl("small", null, N),
                uiEl("h2", null, Q),
                uiEl("p", null, P),
                Ma === 1 && Oa(["Weekend school"]),
              ),
            ),
          ),
          "Islamic tools": uiEl(u.default.Fragment, null, bilingual(), Oa(U7)),
          "Morning & evening Adhkar": uiEl(
            u.default.Fragment,
            null,
            uiEl(
              "div",
              { className: "choices" },
              ["Morning", "Evening"].map((Q, N) =>
                uiEl(
                  "button",
                  {
                    key: Q,
                    "aria-pressed": Pa === (N ? "pm" : "am"),
                    onClick: () => Ut(N ? "pm" : "am"),
                  },
                  Q,
                ),
              ),
            ),
            uiEl(
              "div",
              { className: "list" },
              Hk.filter((Q) => !Q.only || Q.only === Pa).map((Q) => {
                let N = Pa + Q.key,
                  P = Ca[N] || 0;
                return uiEl(
                  "article",
                  { key: N },
                  uiEl("b", null, Q.name),
                  uiEl(
                    "p",
                    { lang: "ar", dir: "rtl" },
                    Pa === "pm" && Q.night ? Q.night : Q.ar,
                  ),
                  uiEl(
                    "div",
                    { className: "flex gap-4" },
                    uiEl(
                      "button",
                      {
                        className: "action",
                        disabled: P >= Q.total,
                        onClick: () => K({ ...Ca, [N]: P + 1 }),
                      },
                      P === Q.total ? "Complete" : "Count",
                      " \xB7 ",
                      P,
                      " / ",
                      Q.total,
                    ),
                    uiEl(
                      "button",
                      { onClick: () => K({ ...Ca, [N]: 0 }) },
                      "Reset",
                    ),
                  ),
                );
              }),
            ),
          ),
          "99 Names of Allah": uiEl(
            u.default.Fragment,
            null,
            uiEl("input", {
              className: "entry",
              placeholder: "Search by name or meaning",
              "aria-label": "Search names",
              value: O,
              onChange: (Q) => La(Q.target.value),
            }),
            uiEl(
              "div",
              { className: "grid gap-3 sm:grid-cols-2" },
              Jk.map(
                ([Q, N, P, Ma], KA) =>
                  [Q, N, P, Ma]
                    .join(" ")
                    .toLowerCase()
                    .includes(O.trim().toLowerCase()) &&
                  uiEl(
                    "article",
                    { key: Q + KA },
                    uiEl("small", null, KA + 1, " \xB7 ", N),
                    uiEl("div", { lang: "ar", dir: "rtl" }, Q),
                    !rtlMode && uiEl("b", null, P),
                    !rtlMode && uiEl("p", null, Ma),
                  ),
              ),
            ),
          ),
          "New Muslim guide": uiEl(
            u.default.Fragment,
            null,
            uiEl(
              "div",
              { className: "choices" },
              [
                "Start here",
                "Learn to pray",
                "Daily life",
                "Words & books",
              ].map((Q, N) =>
                uiEl(
                  "button",
                  { key: Q, "aria-pressed": Y === N, onClick: () => Sa(N) },
                  Q,
                ),
              ),
            ),
            uiEl("article", {
              className: "guide",
              key: Y,
              dangerouslySetInnerHTML: { __html: (rtlMode ? arGuide : Pk)[Y] },
            }),
            Oa(["Quran", "Qibla", "Ask the Sheikh"]),
          ),
          "Zakat estimate": uiEl(
            "article",
            null,
            uiEl(
              "label",
              null,
              "Eligible amount in dollars",
              uiEl("input", {
                type: "number",
                min: "0",
                className: "entry",
                value: x,
                onChange: (Q) => G(Q.target.value),
              }),
            ),
            uiEl(
              "h2",
              null,
              x !== "" && +x >= 0 ? "$" + (+x * 0.025).toFixed(2) : "\u2014",
            ),
            uiEl(
              "p",
              null,
              "Simple 2.5% calculation only. Check eligibility with the sheikh.",
            ),
          ),
          "Reading settings": uiEl(
            "article",
            null,
            uiEl(Extra30,{ar:rtlMode,place:'settings',go:ra}),
            uiEl("label",{className:"pref29"},rtlMode?"تلاشي النص عند التمرير":"Scroll fades · this device",
               uiEl("select",{defaultValue:"auto"},
                 uiEl("option",{value:"auto"},rtlMode?"حسب الجهاز":"Automatic · follow Reduce motion"),
                 uiEl("option",{value:"on"},rtlMode?"تشغيل التلاشي":"Always fade text and cards"),
                 uiEl("option",{value:"off"},rtlMode?"إيقاف":"Off")),
               uiEl("small",{"aria-live":"polite"})),
             uiEl(
              "label",
              null,
              "Text size \xB7 ",
              Math.round(tt * 100),
              "% ",
              uiEl("input", {
                type: "range",
                min: "1",
                max: "1.3",
                step: ".05",
                value: tt,
                onChange: (Q) => wa(+Q.target.value),
              }),
            ),
            uiEl(
              "button",
              {
                className: "item mt-4",
                onClick: () => {
                  (o(!t), r(!1));
                },
              },
              uiEl(O6, null),
              "Reduce motion \xB7 ",
              t ? "On" : "Off",
            ),
            uiEl(
              "p",
              null,
              "On iPhone, use Share in Safari and select Add to Home Screen on the published website.",
            ),
          ),
          "Ask the Sheikh": uiEl(
            "article",
            null,
            uiEl("h2", null, "Visit the center"),
            uiEl(
              "p",
              null,
              "Come by any time. The sheikh is usually available around Maghrib and Isha.",
            ),
            uiEl(
              "label",
              null,
              "Draft a question",
              uiEl("textarea", {
                className: "entry",
                value: Xa,
                onChange: (Q) => He(Q.target.value),
                rows: 4,
              }),
            ),
            uiEl("small", null, "Private preview draft. Nothing is sent."),
            Oa(["Contact"]),
          ),
          "Parent portal": uiEl(
            "article",
            null,
            uiEl(
              "p",
              null,
              rtlMode?"سجلات الطلاب غير متاحة في المعاينة.":"Student records are unavailable in this preview.",
            ),
            Oa(["School registration", "Contact"]),
          ),
          "Weekend school": uiEl(
            "article",
            null,
            uiEl("h2", null, "Saturday & Sunday"),
            uiEl(
              "p",
              null,
              "Quran, Arabic and Islamic studies \xB7 $100 per month. Pay through the Donate button or in cash at the center.",
            ),
            Oa(["School registration", "Parent portal"]),
          ),
          "School registration": uiEl(
            "article",
            null,
            uiEl(
              "small",
              null,
              "Preview only \xB7 Please use example data. Nothing is sent or saved.",
            ),
            uiEl(
              "p",
              null,
              "A parent or guardian completes this form. Enrollment is confirmed by the center.",
            ),
            [
              "Parent or guardian",
              "Email",
              "Phone",
              "Student names and ages",
            ].map((Q) =>
              uiEl(
                "label",
                { key: Q },
                Q,
                uiEl("input", { autoComplete: "off", className: "entry" }),
              ),
            ),
            uiEl(
              "button",
              { className: "action", disabled: !0 },
              "Registration preview",
            ),
          ),
          Qibla: uiEl(D7, null),
          Quran: A3,
          Profile: uiEl(
            u.default.Fragment,
            null,
            uiEl("h2", null, "Your device"),
            uiEl(
              "p",
              null,
              "Preview preferences stay in this browser. In the planned version an optional account could sync bookmarks, reminders and event registrations.",
            ),
            Oa(["Reminders", "Memorization"]),
          ),
          Reminders: uiEl(
            u.default.Fragment,
            null,
            uiEl(
              "p",
              null,
              "Try selecting prayers. These preview switches stay on this device and send no alerts.",
            ),
            yc.filter((Q) => Q !== "Sunrise").map(sV),
          ),
          Quiz: uiEl(
            u.default.Fragment,
            null,
            uiEl("h2", null, "Which prayer begins at sunset?"),
            ["Asr", "Maghrib", "Isha"].map((Q) =>
              uiEl(
                "button",
                { key: Q, className: "item", onClick: () => R(Q) },
                Q,
                y === Q && uiEl(Pu, null),
              ),
            ),
            uiEl(
              "p",
              null,
              y
                ? y === "Maghrib"
                  ? "Correct. Maghrib begins at sunset."
                  : "Try again. Look for the sunset icon on the timetable."
                : "",
            ),
          ),
          Suggestions: uiEl(
            u.default.Fragment,
            null,
            uiEl("h2", null, "Share an idea"),
            uiEl(
              "p",
              null,
              "Try the planned anonymous form. Nothing is submitted or stored in this preview.",
            ),
            uiEl("textarea", {
              value: ta,
              onChange: (Q) => ba(Q.target.value),
              rows: 4,
              placeholder: "What would you like to see at the center?",
            }),
          ),
          Contact: uiEl(
            u.default.Fragment,
            null,
            uiEl("p", null, "104 South Chestnut Street, Lumberton, NC"),
            uiEl(
              "a",
              { className: "item", href: ('tel:'+(window.icl22.settings.site?.phone||`+19108023212`)) },
              uiEl(K6, null),
              (''+(window.icl22.settings.site?.phone||`(910) 802-3212`)),
            ),
            uiEl(
              "a",
              { className: "item", href: ('mailto:'+(window.icl22.settings.site?.email||`islamiclumberton@gmail.com`)) },
              uiEl(ep, null),
              (''+(window.icl22.settings.site?.email||`islamiclumberton@gmail.com`)),
            ),
          ),
        };
      return uiEl(
        u.Fragment,
        null,
        uiEl(
          "div",
          {
            'data-color':window.icl22.settings.site?.accent,style: { "--zoom": tt, "--readingPx": V.size + "px" },
            className:
              "root " +
              (a ? "night " : "") +
              (t ? "still " : "") +
              (k ? "loaded" : ""),
          },
          languageChooser(
            box4,
            choice4,
            pick4,
            current4,
            face4,
            setFace4,
            V.size,
            (n) => Ge("size", n),
            lead4,
            setLead4,
          ),
          uiEl("audio", {
            ref: H,
            onPlay: () => d(!0),
            onPause: () => d(!1),
            onEnded: () => {
              V.repeat ? Bt(q) : q < 6 ? Bt(q + 1) : d(!1);
            },
          }),
          Ye&&uiEl(Info20,{ar:rtlMode,go:ra,time:Ha,count:b}),
          uiEl("header",{className:"nav20 "+(Ye&&!scrolled20?"clear20":"solid20")},
            Ye
              ? uiEl(
                  "button",
                  { className: "brand", onClick: () => ra("Home") },
                  uiEl(Qc, { name: "Home", size: 41 }),
                  uiEl(
                    "span",
                    null,
                    "Islamic Center",
                    uiEl("small", null, "OF LUMBERTON"),
                  ),
                )
              : uiEl(
                  "button",
                  {
                    className: "return",
                    onClick: xa,
                    "aria-label": "Back to " + ia,
                  },
                  uiEl(zd, { size: 20 }),
                  uiEl("span", null, ia),
                ),
            uiEl(Nav6, { go: ra, current: Ta, monthly: setMonthOpen }),
            uiEl(
              "div",
              { className: "flex items-center gap-3" },
              uiEl(
                "button",
                {
                  className: "language",
                  "aria-haspopup": "dialog",
                  onClick: () => box4.current.showModal(),
                },
                rtlMode ? "English" : "العربية",
              ),
              uiEl(
                "button",
                {
                  className: "round",
                  "aria-label": "Change theme",
                  onClick: () => e(manual20===null?!a:null),title:manual20===null?(rtlMode?"تغيير المظهر":"Change theme"):(rtlMode?"المظهر التلقائي":"Return to automatic theme"),
                },
                a ? uiEl(W6, null) : uiEl(k6, null),
              ),
              uiEl(
                "a",
                {
                  className: "donate",
                  href: "https://givebutter.com/NfHi5l",
                  target: "_blank",
                  rel: "noreferrer",
                },
                uiEl(U6, { weight: "duotone" }),
                "Donate",
              ),
            ),
          ),
          Ye
            ? Vo
            : uiEl(
                "main",
                {
                  className: "panel",
                  "data-static24": /Quran|Mushaf|Memoriz|Hifz|Tafsir|Prayer|Timetable|Athan|Masjid TV/i.test(Ta)?'':undefined,
                  key: Ta,
                  "data-enter38": fa.back ? "back" : "forward",
                },
                ["Memorization","Tasbeeh","Quran"].includes(Ta)?null:pageIntro(Ta),
                toolPage(Ta,rtlMode,a,xa,ra) ?? i3[Ta],
              ),
          Vt &&
            uiEl(
              "div",
              { className: "veil", onClick: xa },
              uiEl(
                "section",
                {
                  role: "dialog",
                  "aria-label": Ta,
                  "aria-modal": "true",
                  onClick: (Q) => Q.stopPropagation(),
                  className: "sheet",
                },
                uiEl(
                  "button",
                  {
                    className: "round float-right",
                    onClick: xa,
                    autoFocus: !0,
                    "aria-label": "Close",
                  },
                  uiEl(Mp, null),
                ),
                uiEl($k, { i: xe }),
                uiEl("h2", null, Ta, " ", uiEl("span", { lang: "ar" }, S7[xe])),
                uiEl("p", null, be, " \xB7 ET"),
                uiEl(
                  "div",
                  { className: "flex gap-4" },
                  ma(xe).map((Q) =>
                    uiEl(
                      "article",
                      { key: Q.kind },
                      uiEl("small", null, Q.kind),
                      uiEl("b", null, nV(Q)),
                    ),
                  ),
                ),
                ma(xe).includes(Ha) &&
                  uiEl("p", null, "Next ", Ha.kind, " in ", b),
                uiEl("p", null, q7[xe]),
                xe !== 1 &&
                  uiEl(
                    u.default.Fragment,
                    null,
                    sV(Ta),
                    uiEl("small", null, "Sample preference only"),
                  ),
                uiEl(
                  "details",
                  null,
                  uiEl("summary", null, M7[xe]),
                  uiEl(
                    "p",
                    { lang: "ar" },
                    "\u0633\u064F\u0628\u0652\u062D\u064E\u0627\u0646\u064E \u0627\u0644\u0644\u064E\u0651\u0647\u0650 \u0648\u064E\u0628\u0650\u062D\u064E\u0645\u0652\u062F\u0650\u0647\u0650",
                  ),
                  uiEl(
                    "p",
                    null,
                    "Subhan Allahi wa bihamdihi \xB7 Glory and praise be to Allah.",
                  ),
                  uiEl(
                    "button",
                    { className: "action", onClick: () => ra("Islamic tools") },
                    "Islamic tools",
                  ),
                ),
              ),
            ),
          NA,
          uiEl(Dock19,{ar:rtlMode,route:Ta,go:ra}),
        ),
      );
    }
    (0, o3.createRoot)(document.querySelector("#app")).render(window.ICL.today()<0 ? uiEl("a",{href:"center.html#prayers"},"Open the current center timetable · مواقيت الصلاة") : uiEl(k7, null));
  });
  R7();
})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
