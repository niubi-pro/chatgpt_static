//# allFunctionsCalledOnLoad
export const __rspack_esm_ids=[577284];export const __webpack_modules__={mgD1:(function(e,t,n){n.d(t,{a:()=>ee,b:()=>ea,c:()=>eo,d:()=>et,e:()=>en});var a=n.zO("dQTW",8),r=n.zO("vuOj",2),o=n.zO("vCna",8),i=n.zO("jowf",8),s=n.zO("fBfN",8),l=n.zO("uRK7",8),c=n.zO("zqwW",8),d=n.zO("YnDv",8),u=n.zO("AofQ",8),f=n.zO("dwWZ",8),p=n.zO("EtyP",8),h=n.zO("cnfP",8),g=n.zO("Uv5D",8),m=n.zO("cjjb",8),b=n.zO("VRVb",8),v=n.zO("UpwO",8),y=n.zO("OXlC",8),x=n.zO("Dqq2",8),w=n.zO("kX7n",8),k=n.zO("pjEY",8),_=n.zO("ZeqT",8),S=n.zO("H1qC",8),C=n.zO("idUV",8),I=n.zO("oHL4",8),A=n.zO("a8HB",8),P=n.zO("jxqT",8),E=n.zO("nrNz",8),L=n.zO("k5J3",8),O=n.zO("zdwA",8),j=n.zO("Wfxl",8),R=n.zO("WIx7",8),M=n.zO("iNFQ",8),T=n.zO("OUXJ",8),N=n.zO("z6Pa",8),z=n("zhYL"),D=n("Kkz8"),U=n("tB0X");n("kXtA");var F=n("fo2r"),B=n("PsLZ"),H=n("AEI8"),q=n("nZES"),$=n("jTOm"),V=n("RTzU"),W=n("TgHr"),G=n.p+"assets/favicon-48x48.7d42b2e65f.png",K=n.p+"assets/favicon-180x180.9e0103ce69.png",Z=n.p+"assets/favicon-dark.cdf009c235.svg",J=n.p+"assets/favicon-light.2e21f504de.svg",X=n.p+"assets/favicon.6a33781f61.svg",Y=`(() => {
  const script = document.currentScript;
  if (!(script instanceof HTMLScriptElement)) {
    return;
  }

  window.__codexPageRouteDownloads = new Promise((resolve) => {
    const entry = document.head.querySelector(
      'link[rel="modulepreload"][data-router-module-entry]',
    );
    const moduleNonce = entry instanceof HTMLLinkElement ? entry.nonce : "";
    const lite = document.documentElement.dataset.pageStartup === "lite";
    const streamed = script.hasAttribute("data-page-streamed-downloads");
    const small = script.hasAttribute("data-page-small-loader");
    if (small) {
      const retryText =
        script.dataset.pageLiteRetry ??
        "Something went wrong. Try again to continue";
      // Router's module script reports dependency errors even when the small
      // loader never runs. Ignore unrelated preloads and never reload an edit.
      document.addEventListener(
        "error",
        function onError(event) {
          const marker = event.target;
          if (
            !(marker instanceof HTMLScriptElement) ||
            !marker.hasAttribute("data-page-lite-entry")
          ) {
            return;
          }
          document.removeEventListener("error", onError, true);
          const retry = document.createElement("a");
          retry.href = location.pathname + "?editor=1" + location.hash;
          retry.className = "underline";
          retry.textContent = retryText;
          const notice = document.createElement("div");
          notice.setAttribute("role", "alert");
          notice.className =
            "fixed inset-x-0 top-0 z-50 bg-primary p-3 text-center";
          notice.append(retry);
          document.body.prepend(notice);
        },
        true,
      );
    }
    const waitForReveal =
      streamed || script.hasAttribute("data-page-reveal-before-downloads");
    /** @type {string[]} */
    let queue = [];
    let unloaded = 0;
    /** @type {"waiting" | "painting" | "released"} */
    let phase = "waiting";
    /** @type {MutationObserver | undefined} */
    let observer;
    /** @type {number | undefined} */
    let timer;

    /** @param {Window["__codexPageRouteRelease"]} [reason] */
    function release(reason = "fallback") {
      if (phase === "released") {
        return;
      }
      phase = "released";
      resolve();
      window.clearTimeout(timer);
      observer?.disconnect();
      if (streamed) {
        delete window.__codexReleaseCachedRoutes;
        window.__codexPageRouteRelease = reason;
        performance.mark?.("page.startup.routes_released");
      }
      preloadRemaining();
    }

    function preloadRemaining() {
      const catalog = document.getElementById("page-catalog");
      // Let the small loader import on demand when Page text can paint.
      const text =
        small &&
        !waitForReveal &&
        document.querySelector('[elementtiming="codex-page-ssr-content"]');
      if (lite || catalog || text) {
        catalog?.removeAttribute("media");
        return;
      }
      for (const href of queue) {
        document.head.append(moduleHint(href));
      }
    }

    /** @param {string} href */
    function moduleHint(href) {
      const link = document.createElement("link");
      link.rel = "modulepreload";
      link.nonce = moduleNonce;
      link.href = href;
      return link;
    }

    function preloadNext() {
      const href = queue[0];
      if (phase !== "waiting" || !href) {
        return;
      }
      queue.shift();
      const link = moduleHint(href);
      link.fetchPriority = "low";
      link.onload = () => {
        if (!lite && !cached(link)) {
          return;
        }
        if (
          --unloaded === 0 &&
          !document.querySelector("[data-page-ssr-snapshot]")
        ) {
          return release("warm");
        }
        preloadNext();
      };
      document.head.append(link);
    }

    /** @param {Element | null} link */
    function cached(link) {
      const hit =
        link instanceof HTMLLinkElement &&
        performance.getEntriesByName?.(link.href, "resource")[0];
      return hit && "deliveryType" in hit && hit.deliveryType === "cache";
    }

    /** @param {Element} preview */
    function afterPreview(preview) {
      // Cached modules can stall the first frame even before React reveals the Page.
      if (
        phase !== "waiting" ||
        (waitForReveal && preview.closest("[hidden]"))
      ) {
        return;
      }
      if (document.hidden || !window.requestAnimationFrame) {
        release("preview");
        return;
      }
      phase = "painting";
      if (lite) {
        // Tasks posted from the first frame can beat its presentation.
        window.requestAnimationFrame(() =>
          window.requestAnimationFrame(() => afterText(3)),
        );
        return;
      }
      // Resume in a task after rAF. Its callbacks run before paint.
      window.requestAnimationFrame(() =>
        window.setTimeout(() => release("preview"), 0),
      );
    }

    /** @param {number} remaining */
    function afterText(remaining) {
      if (phase === "released") {
        return;
      }
      const paint = window.__codexPageSsrPaint;
      // The native text observer may report a frame later. Empty pages,
      // non-text blocks, and browsers without Element Timing still advance.
      if (
        remaining > 0 &&
        paint?.pending &&
        !paint.timings &&
        !document.hidden
      ) {
        window.requestAnimationFrame(() => afterText(remaining - 1));
      } else {
        release("preview");
      }
    }

    function check() {
      const preview = document.querySelector("[data-page-ssr-snapshot]");
      if (
        preview &&
        !preview.matches("[data-page-ssr-slide], [data-page-ssr-native]")
      ) {
        afterPreview(preview);
        return;
      }
      // A React fallback still has a pending read. An absent boundary doesn't.
      if (
        preview ||
        document.querySelector('script[data-page-ssr-stage="empty"]') ||
        (document.getElementById("client-bootstrap") &&
          !document.querySelector('script[data-page-ssr-stage="start"]'))
      ) {
        release();
      }
    }

    try {
      const { pageRouteDownloads = "[]" } = script.dataset;
      // A missing hint must not promote the inline nonce or delay hydration.
      queue = moduleNonce ? JSON.parse(pageRouteDownloads) : [];
      unloaded = queue.length;
      if (streamed) {
        window.__codexReleaseCachedRoutes = () => release("warm");
        timer = window.setTimeout(() => release("deadline"), 700);
      } else {
        // Native imports and RUM share large scripts. If the stream stalls,
        // let them start after the usual Page read (3 s) and render (0.5 s).
        const cacheCheckMs = 250;
        timer = window.setTimeout(() => {
          if (document.readyState !== "loading") {
            return release();
          }
          timer = window.setTimeout(resolve, 3500 - cacheCheckMs);
          document.addEventListener("readystatechange", () => release(), {
            once: true,
          });
          // Router hints the manifest first. Readers may leave before the
          // app loads, so follow each cache hit with just one public module.
          if (cached(document.head.querySelector("link[rel=modulepreload]"))) {
            preloadNext();
          }
        }, cacheCheckMs);
      }
      observer = new MutationObserver(check);
      observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
      });
      check();
      if (lite) {
        preloadNext();
        preloadNext();
      }
    } catch {
      release();
    }
  });
})();
`,Q=n("n6t0");let ee=z.mb(Q.a),et={hasHebrewCatalog:Object.hasOwn(d.a.a,"../locales/he.json")},en=e=>{let{location:t}=e;return[{title:(0,m.a.h)(t.pathname)?g.a.a:"ChatGPT"}]};function ea(e){var t,n,r,o;let g,m,b,v,y,Q,ee,et,en,ea,eo,ei,el,ec,ed,eu,ef,ep,eh,eg,em,eb,ev,ey,ex,ew,ek,e_,eS,eC,eI,eA,eP,eE,eL,eO,ej,eR,eM,eT,eN,ez,eD,eU,eF,eB,eH=(0,U.c)(157),{children:eq}=e,e$=F.y(L.a.a).value,{pathname:eV}=z._(),{pageRouteDownloads:eW,streamPageRoutes:eG}=e$,eK="lite"===e$.pageStartupArm,[eZ]=(0,B.useState)(p.a.b),eJ=(0,T.a.a)();eH[0]!==e$.themeAccountId||eH[1]!==e$.themeUserId||eH[2]!==eV?(g=null!=e$.themeUserId&&null!=e$.themeAccountId&&/^\/checkout\/(?:openai_llc|openai_ie)\/cs_[A-Za-z0-9_]+\/?$/.test(eV)&&(0,_.a.d)("1883649599")?.value.checkout_loading_perf_enabled===!0,eH[0]=e$.themeAccountId,eH[1]=e$.themeUserId,eH[2]=eV,eH[3]=g):g=eH[3];let eX=g;eH[4]!==eV?(m=(0,A.a.b)(eV),eH[4]=eV,eH[5]=m):m=eH[5];let eY=m;if(eH[6]!==e$.locale||eH[7]!==e$.smallPageLoader||eH[8]!==eK){let e=(0,E.a.a)(e$.locale);b=e$.smallPageLoader,v=e?(t=e.locale,n=eK,r=b,{catalog:n?void 0:d.a.a[`../locales/${t}.json`],labels:r?(0,u.a.d)(t)?.messages:void 0}):{},eH[6]=e$.locale,eH[7]=e$.smallPageLoader,eH[8]=eK,eH[9]=b,eH[10]=v}else b=eH[9],v=eH[10];let{catalog:eQ,labels:e0}=v;eH[11]!==eV?(o=eV,y=/^\/data-export\/download\/?$/i.test(o)?P.a.a:/^\/email\/continue\/?$/.test(o)?O.a.a:/^\/email\/setup\/?$/.test(o)?j.a.a:null,eH[11]=eV,eH[12]=y):y=eH[12];let e1=y,e2=/^\/login\/workspace\/[^/]+\/?$/.test(eV),e5="origin";null!=e1||eY||e2?e5="no-referrer":I.a.a.some(e=>{let{id:t}=e;return eV===`/${t}`})&&(e5="same-origin");let e8=(0,C.a.a)(),e4=(0,l.a.a)("(prefers-color-scheme: dark)"),e3=X;e8&&(e3=e4?Z:J),eH[13]!==eq||eH[14]!==eZ?(Q=eZ?(0,D.jsx)(h.a.a,{children:eq}):eq,eH[13]=eq,eH[14]=eZ,eH[15]=Q):Q=eH[15];let e6=Q;eH[16]!==e$.revealBeforePageDownloads||eH[17]!==e$.scriptNonce||eH[18]!==e0||eH[19]!==eW||eH[20]!==b||eH[21]!==eG?(ee=eW&&(0,D.jsx)("script",{nonce:e$.scriptNonce,"data-page-route-downloads":eW,"data-page-small-loader":b||void 0,"data-page-lite-retry":e0?.["errorRecovery.retryDescription"],"data-page-reveal-before-downloads":e$.revealBeforePageDownloads||void 0,"data-page-streamed-downloads":eG||void 0,dangerouslySetInnerHTML:{__html:Y}}),eH[16]=e$.revealBeforePageDownloads,eH[17]=e$.scriptNonce,eH[18]=e0,eH[19]=eW,eH[20]=b,eH[21]=eG,eH[22]=ee):ee=eH[22];let e7=ee,e9=e$.themeClassName??"chatgpt-theme",te=e$.locale;eH[23]!==e$.locale?(et=(0,c.a.a)(e$.locale),eH[23]=e$.locale,eH[24]=et):et=eH[24];let tt=e$.prerendered||void 0,tn=e$.pageStartupArm,ta=e$.slidesSsrArm,tr=e$.sheetsSsrArm,to=e$.pageCheckpointHtml?.mode,ti=e$.pageCheckpointHtml?.arm,ts="dark"===e$.appearanceTheme?"dark":"light",tl=e$.themePreset??"codex",tc=e$.appearanceTheme,td=e$.themeAccountId,tu=e$.themeUserId,tf=e$.isIos,tp=e$.release,th=e$.clientRevision;eH[25]===Symbol.for("react.memo_cache_sentinel")?(en=(0,i.a.a)()||void 0,ea=(0,f.a.a)(),eH[25]=en,eH[26]=ea):(en=eH[25],ea=eH[26]);let tg=e$.basename,tm=e$.deployment,tb=e$.webDeployment,tv=e$.codexBackendApiUrl,ty=e$.pageLoadId,tx=e$.jsProfilingEnabled||void 0,tw=e$.preservePagePreview||void 0;eH[27]!==e5?(eo=(0,D.jsx)("meta",{name:"referrer",content:e5}),eH[27]=e5,eH[28]=eo):eo=eH[28],eH[29]!==e$.scriptNonce||eH[30]!==e1?(ei=null!=e1?(0,D.jsx)("script",{nonce:e$.scriptNonce,dangerouslySetInnerHTML:{__html:e1}}):null,eH[29]=e$.scriptNonce,eH[30]=e1,eH[31]=ei):ei=eH[31],eH[32]!==e$.scriptNonce||eH[33]!==eY?(el=eY?(0,D.jsx)("script",{nonce:e$.scriptNonce,dangerouslySetInnerHTML:{__html:A.a.a}}):null,eH[32]=e$.scriptNonce,eH[33]=eY,eH[34]=el):el=eH[34],eH[35]!==e$.scriptNonce?(ec=(0,D.jsx)("meta",{property:"csp-nonce",nonce:e$.scriptNonce}),eH[35]=e$.scriptNonce,eH[36]=ec):ec=eH[36],eH[37]===Symbol.for("react.memo_cache_sentinel")?(ed=(0,D.jsx)("meta",{charSet:"UTF-8"}),eH[37]=ed):ed=eH[37],eH[38]!==e$.scriptNonce||eH[39]!==e$.themeAccountId?(eu=null!=e$.themeAccountId&&!H.getClientBootstrap().isBrowserSideChat&&(0,D.jsx)("script",{nonce:e$.scriptNonce,suppressHydrationWarning:!0,children:x.a.d}),eH[38]=e$.scriptNonce,eH[39]=e$.themeAccountId,eH[40]=eu):eu=eH[40];let tk=eG&&e7;eH[41]!==e$.isIos?(ef=(0,N.a.a)(e$.isIos),eH[41]=e$.isIos,eH[42]=ef):ef=eH[42],eH[43]!==ef?(ep=(0,D.jsx)("meta",{name:"viewport",content:ef}),eH[43]=ef,eH[44]=ep):ep=eH[44],eH[45]===Symbol.for("react.memo_cache_sentinel")?(eh=(0,D.jsx)(z.j,{}),eH[45]=eh):eh=eH[45],eH[46]!==e$.cspOriginConstrainedScriptNonce||eH[47]!==eX?(eg=eX?(0,D.jsx)("link",{rel:"preload",as:"script",href:s.a.a,nonce:H.getClientBootstrap({optional:!0})?.cspOriginConstrainedScriptNonce}):null,eH[46]=e$.cspOriginConstrainedScriptNonce,eH[47]=eX,eH[48]=eg):eg=eH[48],eH[49]!==eQ||eH[50]!==eW?(em=eQ&&(0,D.jsx)("link",{id:"page-catalog",rel:"preload",as:"fetch",href:eQ,media:void 0,crossOrigin:"anonymous",fetchPriority:"low"}),eH[49]=eQ,eH[50]=eW,eH[51]=em):em=eH[51],eH[52]===Symbol.for("react.memo_cache_sentinel")?(eb=(0,D.jsx)("style",{children:"@layer properties, theme, base, components, utilities;"}),eH[52]=eb):eb=eH[52],eH[53]!==e$.scriptNonce?(ev=(0,D.jsx)(z.h,{nonce:e$.scriptNonce}),eH[53]=e$.scriptNonce,eH[54]=ev):ev=eH[54];let t_=!eG&&e7;eH[55]!==e$.appThemesCss?(ey=e$.appThemesCss??(0,M.a.a)(),eH[55]=e$.appThemesCss,eH[56]=ey):ey=eH[56],eH[57]!==ey?(ex=(0,D.jsx)("style",{"data-codex-app-themes":"",children:ey}),eH[57]=ey,eH[58]=ex):ex=eH[58],eH[59]!==e$.scriptNonce?(ew=(0,D.jsx)("script",{nonce:e$.scriptNonce,suppressHydrationWarning:!0,children:V.a}),eH[59]=e$.scriptNonce,eH[60]=ew):ew=eH[60];let tS=e3;eH[61]!==tS?(ek=(0,D.jsx)("link",{rel:"icon",href:tS,type:"image/svg+xml"}),eH[61]=tS,eH[62]=ek):ek=eH[62],null!==eH[63]?(e_=(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)("link",{rel:"icon",href:G,type:"image/png",sizes:"48x48"}),(0,D.jsx)("link",{rel:"apple-touch-icon",href:K,sizes:"180x180"})]}),eH[63]=null,eH[64]=e_):e_=eH[64],eH[65]!==eo||eH[66]!==ei||eH[67]!==el||eH[68]!==ec||eH[69]!==eu||eH[70]!==tk||eH[71]!==ep||eH[72]!==eg||eH[73]!==em||eH[74]!==ev||eH[75]!==t_||eH[76]!==ex||eH[77]!==ew||eH[78]!==ek||eH[79]!==e_?(eS=(0,D.jsxs)("head",{ref:$.b,children:[eo,ei,el,ec,ed,eu,tk,ep,eh,eg,em,eb,ev,t_,ex,ew,ek,e_]}),eH[65]=eo,eH[66]=ei,eH[67]=el,eH[68]=ec,eH[69]=eu,eH[70]=tk,eH[71]=ep,eH[72]=eg,eH[73]=em,eH[74]=ev,eH[75]=t_,eH[76]=ex,eH[77]=ew,eH[78]=ek,eH[79]=e_,eH[80]=eS):eS=eH[80],eH[81]===Symbol.for("react.memo_cache_sentinel")?(eC=H.getClientBootstrap().isBrowserSideChat||void 0,eH[81]=eC):eC=eH[81];let tC=e$.mobileWebHandoffEnabled??void 0;eH[82]!==e$.mobileWebHandoffEnabled?(eI=e$.mobileWebHandoffEnabled?H.getClientBootstrap().auth.provider:void 0,eH[82]=e$.mobileWebHandoffEnabled,eH[83]=eI):eI=eH[83],eH[84]===Symbol.for("react.memo_cache_sentinel")?(eA=(0,D.jsx)("span",{"data-radix-focus-start":"",style:{display:"contents"}}),eH[84]=eA):eA=eH[84],eH[85]!==e$.scriptNonce||eH[86]!==e$.sheetsSsrArm||eH[87]!==eV?(eP=eV.startsWith("/space/")?(0,D.jsx)("script",{nonce:e$.scriptNonce,dangerouslySetInnerHTML:{__html:"on"===e$.sheetsSsrArm?q.b:q.a}}):null,eH[85]=e$.scriptNonce,eH[86]=e$.sheetsSsrArm,eH[87]=eV,eH[88]=eP):eP=eH[88],eH[89]===Symbol.for("react.memo_cache_sentinel")?(eE={__html:a.a.a},eH[89]=eE):eE=eH[89],eH[90]!==e$.scriptNonce?(eL=(0,D.jsx)("script",{nonce:e$.scriptNonce,dangerouslySetInnerHTML:eE}),eH[90]=e$.scriptNonce,eH[91]=eL):eL=eH[91],eH[92]!==e$.scriptNonce||eH[93]!==eV?(eO="/invite"===eV||"/invite/"===eV?(0,D.jsx)("script",{nonce:e$.scriptNonce,dangerouslySetInnerHTML:{__html:k.a.a}}):null,eH[92]=e$.scriptNonce,eH[93]=eV,eH[94]=eO):eO=eH[94],eH[95]!==e$.mobileWebHandoffEnabled||eH[96]!==e$.scriptNonce?(ej=null==e$.mobileWebHandoffEnabled?null:(0,D.jsx)("script",{nonce:e$.scriptNonce,dangerouslySetInnerHTML:{__html:w.a.a}}),eH[95]=e$.mobileWebHandoffEnabled,eH[96]=e$.scriptNonce,eH[97]=ej):ej=eH[97],eH[98]!==eJ||eH[99]!==e$.scriptNonce?(eR=eJ&&(0,D.jsx)("script",{nonce:e$.scriptNonce,suppressHydrationWarning:!0,children:R.a.c}),eH[98]=eJ,eH[99]=e$.scriptNonce,eH[100]=eR):eR=eH[100],eH[101]!==e6||eH[102]!==e$.prerendered?(eM=e$.prerendered?(0,D.jsx)(B.Suspense,{fallback:null,children:(0,D.jsx)(er,{children:e6})}):e6,eH[101]=e6,eH[102]=e$.prerendered,eH[103]=eM):eM=eH[103],eH[104]!==eM?(eT=(0,D.jsx)("div",{id:"root",children:eM}),eH[104]=eM,eH[105]=eT):eT=eH[105],eH[106]!==e$.scriptNonce||eH[107]!==eT?(eN=(0,D.jsx)(S.a.a,{value:e$.scriptNonce,children:eT}),eH[106]=e$.scriptNonce,eH[107]=eT,eH[108]=eN):eN=eH[108],eH[109]!==e$.clientBootstrapJson?(ez={__html:e$.clientBootstrapJson},eH[109]=e$.clientBootstrapJson,eH[110]=ez):ez=eH[110],eH[111]!==e$.scriptNonce||eH[112]!==ez?(eD=(0,D.jsx)("script",{id:"client-bootstrap",nonce:e$.scriptNonce,type:"application/json",dangerouslySetInnerHTML:ez}),eH[111]=e$.scriptNonce,eH[112]=ez,eH[113]=eD):eD=eH[113];let tI=null!=eW;return eH[114]!==e$.deferDirectPage||eH[115]!==e$.scriptNonce||eH[116]!==b||eH[117]!==tI?(eU=(0,D.jsx)(W.a,{nonce:e$.scriptNonce,deferDirectPage:e$.deferDirectPage,small:b,deferPageRoutes:tI}),eH[114]=e$.deferDirectPage,eH[115]=e$.scriptNonce,eH[116]=b,eH[117]=tI,eH[118]=eU):eU=eH[118],eH[119]!==tC||eH[120]!==eI||eH[121]!==eP||eH[122]!==eL||eH[123]!==eO||eH[124]!==ej||eH[125]!==eR||eH[126]!==eN||eH[127]!==eD||eH[128]!==eU?(eF=(0,D.jsxs)("body",{ref:es,"data-browser-side-chat":eC,"data-mobile-web-handoff-enabled":tC,"data-mobile-web-handoff-provider":eI,children:[eA,eP,eL,eO,ej,eR,eN,eD,eU]}),eH[119]=tC,eH[120]=eI,eH[121]=eP,eH[122]=eL,eH[123]=eO,eH[124]=ej,eH[125]=eR,eH[126]=eN,eH[127]=eD,eH[128]=eU,eH[129]=eF):eF=eH[129],eH[130]!==e$.appearanceTheme||eH[131]!==e$.basename||eH[132]!==e$.clientRevision||eH[133]!==e$.codexBackendApiUrl||eH[134]!==e$.deployment||eH[135]!==e$.isIos||eH[136]!==e$.locale||eH[137]!==e$.pageLoadId||eH[138]!==e$.pageStartupArm||eH[139]!==e$.release||eH[140]!==e$.sheetsSsrArm||eH[141]!==e$.slidesSsrArm||eH[142]!==e$.themeAccountId||eH[143]!==e$.themeUserId||eH[144]!==e$.webDeployment||eH[145]!==tt||eH[146]!==to||eH[147]!==ti||eH[148]!==ts||eH[149]!==tl||eH[150]!==tx||eH[151]!==tw||eH[152]!==eS||eH[153]!==e9||eH[154]!==eF||eH[155]!==et?(eB=(0,D.jsxs)("html",{className:e9,lang:te,dir:et,"data-prerendered":tt,"data-page-startup":tn,"data-slides-ssr-arm":ta,"data-sheets-ssr-arm":tr,"data-page-checkpoint-html-mode":to,"data-page-checkpoint-html-arm":ti,"data-theme":ts,"data-appearance-preset":tl,"data-appearance-mode":tc,"data-theme-account-id":td,"data-theme-user-id":tu,"data-ios":tf,"data-build":tp,"data-client-build-revision":th,"data-icon-sprite-url":en,"data-codex-cli-version":ea,"data-router-basename":tg,"data-deployment":tm,"data-web-deployment":tb,"data-codex-backend-api-url":tv,"data-page-load-id":ty,"data-jsp":tx,"data-page-ssr-preserve-preview":tw,"data-codex-window-type":"browser","data-window-type":"browser","data-codex-pricing-overlay-ready":"1",suppressHydrationWarning:!0,children:[eS,eF]}),eH[130]=e$.appearanceTheme,eH[131]=e$.basename,eH[132]=e$.clientRevision,eH[133]=e$.codexBackendApiUrl,eH[134]=e$.deployment,eH[135]=e$.isIos,eH[136]=e$.locale,eH[137]=e$.pageLoadId,eH[138]=e$.pageStartupArm,eH[139]=e$.release,eH[140]=e$.sheetsSsrArm,eH[141]=e$.slidesSsrArm,eH[142]=e$.themeAccountId,eH[143]=e$.themeUserId,eH[144]=e$.webDeployment,eH[145]=tt,eH[146]=to,eH[147]=ti,eH[148]=ts,eH[149]=tl,eH[150]=tx,eH[151]=tw,eH[152]=eS,eH[153]=e9,eH[154]=eF,eH[155]=et,eH[156]=eB):eB=eH[156],eB}function er(e){let{children:t}=e;return(0,B.use)((0,r.a.browser)()),t}var eo=z.lb(function(){let e,t,n,a,r,i,s=(0,U.c)(12),{key:l}=z._(),c=z.ab();s[0]!==c?(e=c.some(ei),s[0]=c,s[1]=e):e=s[1];let d=e,u=(0,B.useContext)(o.a.b),f=(0,B.useContext)(z.c)?.router;return s[2]!==f?(t=()=>f&&(0,v.a.e)(f,void 0,!0),n=[f],s[2]=f,s[3]=t,s[4]=n):(t=s[3],n=s[4]),(0,B.useLayoutEffect)(t,n),s[5]!==u?(a=()=>{u?.getInput()},s[5]=u,s[6]=a):a=s[6],s[7]!==u||s[8]!==l?(r=[u,l],s[7]=u,s[8]=l,s[9]=r):r=s[9],(0,B.useLayoutEffect)(a,r),s[10]!==d?(i=(0,D.jsx)(y.a.RouterOwnsNavigationDispatchContext,{value:!0,children:d?(0,D.jsx)(z.n,{}):(0,D.jsx)(b.a.i,{children:(0,D.jsx)(z.n,{})})}),s[10]=d,s[11]=i):i=s[11],i});function ei(e){let{handle:t}=e;return"object"==typeof t&&null!=t&&"providesRouteInteraction"in t&&!0===t.providesRouteInteraction}function es(e){if(null==e)return;let t=window.visualViewport,n=()=>{e.toggleAttribute("data-contain-pane-overscroll",(t?.scale??1)<=1)};return n(),t?.addEventListener("resize",n),()=>t?.removeEventListener("resize",n)}}),Lmfn:(function(){}),BpVu:(function(e,t){t.a={ghostSecondaryPillBackground:"mV3Y7oR5",accent:"uZ0SiiuW",conversationAccent:"UvCyDGDc",accentSubtle:"jm2vVC2d",limitedOutline:"_z1HTx9C",surfaceTint:"pscqPof_"}}),OYha:(function(e,t,n){let a;function r(){i("app")}function o(){i("shared_page_viewer")}function i(e){try{a?.(e)}catch{}}function s(e,t){let n=n=>{/^\/spaces?(?:\/|$)/u.test(t()??"")&&(e.count("codex_pages","app_recovery_screen",{surface:n}),e.flush?.({keepalive:!0}))};return a=n,()=>{a===n&&(a=void 0)}}n.d(t,{a:()=>s,b:()=>o,c:()=>r})}),RTzU:(function(e,t,n){n.d(t,{a:()=>o});var a=n.zO("pN1V",8),r=`// Resolve OS appearance before styles paint without a blocking network request.
// Hydration preserves this seed until AppearanceProvider takes over.
/** @param {string} browserThemeCacheKey */
// oxlint-disable-next-line no-unused-vars -- The raw source is called by browser-theme-bootstrap.ts when constructing the inline script.
function initializeBrowserTheme(browserThemeCacheKey) {
  const root = document.documentElement;
  const preference = root.dataset.appearanceMode;
  if (preference === "light" || preference === "dark") {
    root.dataset.theme = preference;
  } else {
    root.dataset.theme = window.matchMedia("(prefers-color-scheme: dark)")
      .matches
      ? "dark"
      : "light";
  }
  let highContrast = window.matchMedia("(prefers-contrast: more)").matches;

  try {
    const themes = JSON.parse(
      window.localStorage.getItem(browserThemeCacheKey),
    );
    const mode = themes?.[root.dataset.theme];
    if (
      typeof themes?.css === "string" &&
      (typeof mode === "boolean" ||
        (typeof mode?.preset === "string" &&
          typeof mode.chatGpt === "boolean")) &&
      // The origin-wide cache may belong to a different user or workspace.
      themes.accountId === (root.dataset.themeAccountId ?? null) &&
      themes.userId === (root.dataset.themeUserId ?? null)
    ) {
      if (typeof themes.contrastPreference === "boolean") {
        highContrast = themes.contrastPreference;
      }
      document.querySelector("style[data-codex-app-themes]").textContent =
        root.dataset.theme === themes.variant
          ? themes.css
          : (themes.alternateCss ?? themes.css);
      if (typeof mode !== "boolean") {
        root.dataset.appearancePreset = mode.preset;
        if (typeof mode.accent === "string") {
          root.dataset.accent = mode.accent;
        }
      }
      root.classList.toggle(
        "chatgpt-theme",
        typeof mode === "boolean" ? mode : mode.chatGpt === true,
      );
    }
  } catch {
    // Unavailable storage or an invalid cache leaves the default palette intact.
  }
  root.dataset.contrast = highContrast ? "high" : "normal";
}
`;let o=`(() => {${r}
initializeBrowserTheme(${JSON.stringify(a.a.a)});})();`}),jxqT:(function(e,t,n){let a=`
(() => {
  const query = location.hash.slice(1);
  const resume = new URLSearchParams(location.search).get("resume");
  history.replaceState(history.state, "", location.pathname);
  if (query) {
    window.__dataExportQuery = query;
  } else if (resume && /^[0-9a-f-]{36}$/.test(resume)) {
    try {
      const key = "data-export:" + resume;
      const saved = sessionStorage.getItem(key);
      sessionStorage.removeItem(key);
      if (saved) window.__dataExportQuery = saved;
    } catch {
      // Ask the user to reopen the email when tab storage is unavailable.
    }
  }
})();
`;function r(e){let t="/data-export/download";try{let n=crypto.randomUUID();sessionStorage.setItem(`data-export:${n}`,e),t+=`?resume=${n}`}catch{}window.location.assign(`/auth/login_with?${new URLSearchParams({callback_path:t})}`)}n.d(t,{a:()=>a,b:()=>r})}),TgHr:(function(e,t,n){n.d(t,{a:()=>c});var a=n.zO("OUXJ",8),r=n("Kkz8"),o=n("tB0X"),i=n("PsLZ"),s=n("zhYL"),l=n.p+"assets/page-lite-4a7de550923ee85f.js";function c(e){let t,n,c,f,p,h,g,m,b,v,y,x,w,k=(0,o.c)(59),{nonce:_,deferPageRoutes:S,deferDirectPage:C,small:I}=e,A=(0,i.useContext)(s.d),P=(0,i.useContext)(s.f),E=(0,a.a.a)();if(E&&A){let e,t,n,a,o;return k[0]===Symbol.for("react.memo_cache_sentinel")?(e=[],k[0]=e):e=k[0],k[1]!==A?(t={...A,matches:e},k[1]=A,k[2]=t):t=k[2],k[3]!==E?(n=JSON.stringify(E),k[3]=E,k[4]=n):n=k[4],k[5]!==_||k[6]!==n?(a=(0,r.jsx)(s.u,{nonce:_,"data-deferred-home-routes":n}),k[5]=_,k[6]=n,k[7]=a):a=k[7],k[8]!==t||k[9]!==a?(o=(0,r.jsx)(s.d.Provider,{value:t,children:a}),k[8]=t,k[9]=a,k[10]=o):o=k[10],o}if(!P||!(C||S)||!A?.matches.some(u)){let e;return k[11]!==_?(e=(0,r.jsx)(s.u,{nonce:_}),k[11]=_,k[12]=e):e=k[12],e}k[13]!==C||k[14]!==I||k[15]!==A.matches?(t=C||I?[]:A.matches.slice(0,1),n=JSON.stringify(A.matches.slice(t.length).map(d)),k[13]=C,k[14]=I,k[15]=A.matches,k[16]=t,k[17]=n):(t=k[16],n=k[17]);let L=n;k[18]!==C||k[19]!==L?(c=C?{"data-deferred-direct-page-routes":L}:{"data-deferred-page-routes":L},k[18]=C,k[19]=L,k[20]=c):c=k[20];let O=c;if(!I){let e,n,a;return k[21]!==t||k[22]!==A?(e={...A,matches:t},k[21]=t,k[22]=A,k[23]=e):e=k[23],k[24]!==_||k[25]!==O?(n=(0,r.jsx)(s.u,{nonce:_,...O}),k[24]=_,k[25]=O,k[26]=n):n=k[26],k[27]!==e||k[28]!==n?(a=(0,r.jsx)(s.d.Provider,{value:e,children:n}),k[27]=e,k[28]=n,k[29]=a):a=k[29],a}let{manifest:j}=P;return k[30]!==j.externalModuleEntries?(f=j.externalModuleEntries&&{"[]":l},k[30]=j.externalModuleEntries,k[31]=f):f=k[31],k[32]===Symbol.for("react.memo_cache_sentinel")?(p={module:l,imports:[]},k[32]=p):p=k[32],k[33]!==j||k[34]!==f?(h={...j,externalModuleEntries:f,url:l,entry:p},k[33]=j,k[34]=f,k[35]=h):h=k[35],k[36]!==P||k[37]!==h?(g={...P,manifest:h},k[36]=P,k[37]=h,k[38]=g):g=k[38],k[39]===Symbol.for("react.memo_cache_sentinel")?(m=[],k[39]=m):m=k[39],k[40]!==A?(b={...A,matches:m},k[40]=A,k[41]=b):b=k[41],k[42]!==C||k[43]!==P.externalModuleNonce||k[44]!==j.url||k[45]!==_?(v=!C&&(0,r.jsx)("link",{rel:"modulepreload",nonce:P.externalModuleNonce??_,href:j.url}),k[42]=C,k[43]=P.externalModuleNonce,k[44]=j.url,k[45]=_,k[46]=v):v=k[46],k[47]!==j.entry.module||k[48]!==j.url||k[49]!==_||k[50]!==O?(y=(0,r.jsx)(s.u,{nonce:_,"data-page-lite-entry":j.entry.module,"data-page-lite-manifest":j.url,...O}),k[47]=j.entry.module,k[48]=j.url,k[49]=_,k[50]=O,k[51]=y):y=k[51],k[52]!==y||k[53]!==b||k[54]!==v?(x=(0,r.jsxs)(s.d.Provider,{value:b,children:[v,y]}),k[52]=y,k[53]=b,k[54]=v,k[55]=x):x=k[55],k[56]!==x||k[57]!==g?(w=(0,r.jsx)(s.f,{value:g,children:x}),k[56]=x,k[57]=g,k[58]=w):w=k[58],w}function d(e){let{route:t}=e;return t.id}function u(e){let{route:t}=e;return"space-page.route"===t.id}}),zdwA:(function(e,t,n){let a=`
(() => {
  const envelope = new URLSearchParams(location.hash.slice(1)).get("email_handoff");
  history.replaceState(history.state, "", location.pathname);
  if (envelope && envelope.length <= 6000) {
    window.__emailContinuationEnvelope = envelope;
  }
})();
`;n.d(t,{a:()=>a})}),Wfxl:(function(e,t,n){let a=`
(() => {
  const key = "finserv-email-setup";
  const token = location.hash.slice(1);
  history.replaceState(history.state, "", location.pathname + location.search);
  try {
    if (/^[A-Za-z0-9_-]{1,512}\\.[A-Za-z0-9_-]{43}$/.test(token)) {
      sessionStorage.setItem(key, JSON.stringify({token, expires: Date.now() + 1800000}));
    } else if (token) {
      sessionStorage.removeItem(key);
      return;
    }
    const saved = JSON.parse(sessionStorage.getItem(key) || "null");
    if (saved && saved.expires > Date.now() && typeof saved.token === "string") {
      window.__finservEmailSetupToken = saved.token;
      if (typeof saved.workspaceId === "string") {
        window.__finservEmailSetupWorkspace = saved.workspaceId;
      }
    } else {
      sessionStorage.removeItem(key);
    }
  } catch {
    if (/^[A-Za-z0-9_-]{1,512}\\.[A-Za-z0-9_-]{43}$/.test(token)) {
      window.__finservEmailSetupToken = token;
    }
  }
})();
`;function r(e){let t="finserv-email-setup",n=JSON.parse(sessionStorage.getItem(t)??"null");n?.token===window.__finservEmailSetupToken&&n?.token&&sessionStorage.setItem(t,JSON.stringify({...n,workspaceId:e}))}function o(){delete window.__finservEmailSetupToken,delete window.__finservEmailSetupWorkspace;try{sessionStorage.removeItem("finserv-email-setup")}catch{}}n.d(t,{a:()=>a,b:()=>o,c:()=>r})}),WIx7:(function(e,t,n){function a(){let e=window.__codexHomeAction;e?.pending?e.hydrated=!0:e?.stop()}function r(e,t){let n={"data-initial-home-action":e},a=window.__codexHomeAction;return a?{...n,ref(n){if(!n)return;n.removeAttribute("data-initial-home-action");let r=a.pending;if(r?.action!==e)return;let o=requestAnimationFrame(()=>{a.pending===r&&n.getClientRects().length&&(a.pending=void 0,a.hydrated&&a.stop(),r.url!==location.href||n.disabled||"true"===n.getAttribute("aria-disabled")||t(r.method))});return()=>cancelAnimationFrame(o)}}:n}n.d(t,{a:()=>a,b:()=>r,c:()=>""})}),n6t0:(function(e,t,n){var a=n("Kkz8"),r=n("tB0X"),o=n("PsLZ"),i=n("zhYL"),s=n.zO("Z142",8),l=n.zO("KyZE",8);n.d(t,{},{a:function(){let e,t,n,c=(0,r.c)(4),d=i.hb();return c[0]!==d?(e=()=>(0,s.a.b)(d),t=[d],c[0]=d,c[1]=e,c[2]=t):(e=c[1],t=c[2]),(0,o.useLayoutEffect)(e,t),c[3]===Symbol.for("react.memo_cache_sentinel")?(n=(0,a.jsx)(l.a.b,{}),c[3]=n):n=c[3],n}})}),iNFQ:(function(e,t,n){var a=n.zO("SYfu",6),r=n.zO("G6dJ",8),o=n.zO("k2as",8);let i=(0,a.a)(function(){return(0,o.a.c)({light:(0,r.a.e)((0,r.a.d)(void 0,"light"),"light",void 0,!0),dark:(0,r.a.e)((0,r.a.d)(void 0,"dark"),"dark",void 0,!0)})});n.d(t,{a:()=>i})}),OUXJ:(function(e,t,n){var a=n("tB0X"),r=n("PsLZ"),o=n("zhYL");function i(){let e,t,n=(0,a.c)(4),i=(0,r.useContext)(o.d),l=(0,r.useContext)(o.f);n[0]!==i?(e=()=>{if(null==i)return null;let{pathname:e,search:t,key:n}=i.location;return null!=window.document.querySelector("script[data-deferred-home-routes]")?n:null},n[0]=i,n[1]=e):e=n[1];let[c]=(0,r.useState)(e);return null==i||i.location.key!==c||null==l||"object"==typeof l.manifest.sri||i.matches.some(e=>{let{route:t}=e,n=l.manifest.routes[t.id];return null==n||!n.module.startsWith("/")||n.module.startsWith("//")||null!=n.clientActionModule||null!=n.clientLoaderModule||null!=n.clientMiddlewareModule||null!=n.hydrateFallbackModule})?null:(n[2]!==i.matches?(t=i.matches.map(s),n[2]=i.matches,n[3]=t):t=n[3],t)}function s(e){let{route:t}=e;return t.id}n.d(t,{a:()=>i})}),z6Pa:(function(e,t,n){function a(e){return`width=device-width, initial-scale=1${e?", maximum-scale=1":""}, viewport-fit=cover, interactive-widget=resizes-content`}n.d(t,{a:()=>a})}),kVyw:(function(e,t,n){var a=n.zO("FV4Q",8),r=n.zO("u9ya",8),o=n("BpVu");let i="border-transparent browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop:not-disabled:not-aria-disabled:active:bg-secondary-ghost-active data-[state=open]:bg-secondary-ghost-hover",s={limited:"relative border-transparent text-tertiary browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop:not-disabled:not-aria-disabled:active:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",activity:"border-transparent bg-activity-control text-activity-control not-disabled:not-aria-disabled:hover:bg-activity-control-hover not-disabled:not-aria-disabled:hover:text-activity-control-active not-disabled:not-aria-disabled:data-[native-hovered=true]:bg-activity-control-hover not-disabled:not-aria-disabled:data-[native-hovered=true]:text-activity-control-active aria-pressed:bg-activity-control-hover aria-pressed:text-activity-control-active",activityStop:"border-transparent bg-activity-control text-activity-control not-disabled:not-aria-disabled:hover:bg-activity-stop-hover not-disabled:not-aria-disabled:hover:text-activity-control-active not-disabled:not-aria-disabled:data-[native-hovered=true]:bg-activity-stop-hover not-disabled:not-aria-disabled:data-[native-hovered=true]:text-activity-control-active",accent:(0,a.a.b)(o.a.accent,"border-transparent"),accentAction:(0,a.a.b)("border-transparent bg-(--color-background-accent-action) text-(color:--color-text-accent-action)","not-disabled:not-aria-disabled:hover:bg-(--color-background-accent-action-hover) data-[state=open]:bg-(--color-background-accent-action-hover)","not-disabled:not-aria-disabled:active:bg-(--color-background-accent-action-active)"),accentInverse:(0,a.a.b)(o.a.accent,"border-transparent"),accentSubtle:(0,a.a.b)(o.a.accentSubtle,"border-transparent"),conversationAccentSubtle:(0,a.a.b)(o.a.accentSubtle,o.a.conversationAccent,"border-transparent"),headerUpgrade:"border-transparent bg-transparent text-text-header-upgrade not-disabled:not-aria-disabled:hover:bg-background-header-upgrade-hover focus-visible:bg-background-header-upgrade-hover data-[state=open]:bg-background-header-upgrade-hover",upgrade:"border-transparent bg-[light-dark(var(--blue-a25),--alpha(var(--blue-100)/15%))] text-[color:light-dark(var(--blue-500),var(--blue-50))] not-disabled:not-aria-disabled:hover:bg-[light-dark(--alpha(var(--blue-400)/9%),--alpha(var(--blue-100)/20%))] data-[state=open]:bg-[light-dark(--alpha(var(--blue-400)/9%),--alpha(var(--blue-100)/20%))]",upgradeAccent:"border-transparent bg-[light-dark(--alpha(var(--blue-400)/9%),--alpha(var(--blue-100)/15%))] text-[color:light-dark(var(--chatgpt-blue-400),var(--chatgpt-blue-200))] not-disabled:not-aria-disabled:hover:bg-[light-dark(var(--blue-a50),--alpha(var(--blue-100)/20%))] data-[state=open]:bg-[light-dark(var(--blue-a50),--alpha(var(--blue-100)/20%))]",composerPrimary:"bg-composer-primary browser:not-disabled:not-aria-disabled:hover:bg-background-composer-primary/90 desktop:not-disabled:not-aria-disabled:active:bg-background-composer-primary/90 data-[state=open]:bg-background-composer-primary/90 text-composer-primary border-transparent",composerSecondary:"text-default bg-text/5 browser:not-disabled:not-aria-disabled:hover:bg-text/10 desktop:not-disabled:not-aria-disabled:active:bg-text/10 data-[state=open]:bg-text/10 border-transparent",composerSurface:"border-transparent bg-(--color-background-primary-soft)/90 text-default shadow-(--elevation-composer) dark:bg-surface-elevated dark:shadow-(--elevation-composer-dark) not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover light:[:where(:root[data-codex-os=win32].electron-opaque)_&]:bg-(--color-background-primary-soft) forced-colors:shadow-none forced-colors:outline forced-colors:outline-[CanvasText]",cardAction:"border-subtle bg-surface-card text-default not-disabled:not-aria-disabled:active:opacity-80",danger:"bg-danger-soft-alpha not-disabled:not-aria-disabled:hover:bg-danger-soft-alpha-hover text-danger-soft-alpha border-transparent",dangerSolid:"bg-danger-solid not-disabled:not-aria-disabled:hover:bg-danger-solid/90 text-danger-solid border-transparent",dangerOutline:"border-danger bg-transparent text-danger not-disabled:not-aria-disabled:bordered-feedback:bg-(--color-background-danger-solid)/10",ghost:(0,a.a.b)("text-tertiary",i),disclosure:"border-transparent bg-transparent text-tertiary",blockAction:"text-tertiary desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop-or-browser:not-disabled:not-aria-disabled:hover:text-default data-[state=open]:bg-secondary-ghost-hover border-transparent",ghostAccent:"text-accent desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-background-accent-ghost-hover data-[state=open]:bg-background-accent-ghost-hover border-transparent",ghostSubtle:"text-default desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-background-neutral-soft-alpha data-[state=open]:bg-background-neutral-soft-alpha border-0",ghostAccentSubtle:"text-accent desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-background-accent-soft-alpha data-[state=open]:bg-background-accent-soft-alpha border-0",ghostOutline:"border-transparent text-tertiary not-disabled:not-aria-disabled:hover:border-default not-disabled:not-aria-disabled:hover:bg-surface not-disabled:not-aria-disabled:hover:text-default not-disabled:not-aria-disabled:hover:shadow-sm data-[state=open]:border-default data-[state=open]:bg-surface data-[state=open]:text-default data-[state=open]:shadow-sm",ghostSecondary:(0,a.a.b)("text-secondary",i),ghostSecondaryPillBackground:o.a.ghostSecondaryPillBackground,ghostDanger:"border-transparent text-default desktop-or-browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop-or-browser:not-disabled:not-aria-disabled:hover:text-danger focus-visible:bg-secondary-ghost-hover focus-visible:text-danger",outlineActive:"border-default bg-text/10 not-disabled:not-aria-disabled:bordered-feedback:bg-text/15 data-[state=open]:bg-text/15 border",ghostActive:(0,a.a.b)("text-default aria-pressed:bg-secondary-ghost-hover",i),toolbar:(0,a.a.b)("text-(--color-text-toolbar-action)",i),ghostMuted:"not-disabled:not-aria-disabled:hover:bg-transparent data-[state=open]:bg-transparent desktop-or-browser:not-disabled:not-aria-disabled:hover:text-default border-transparent",ghostUserMessage:"text-user-message not-disabled:not-aria-disabled:hover:bg-transparent data-[state=open]:bg-transparent border-transparent",ghostTertiary:"text-tertiary not-disabled:not-aria-disabled:hover:bg-transparent data-[state=open]:bg-transparent desktop-or-browser:not-disabled:not-aria-disabled:hover:text-default border-transparent",mediaSolid:"border-transparent bg-media-foreground text-media-background not-disabled:not-aria-disabled:hover:bg-media-foreground/90 data-[state=open]:bg-media-foreground/90",mediaSubtle:"border-media-foreground/20 bg-media-control-background text-media-foreground not-disabled:not-aria-disabled:bordered-feedback:bg-media-control-hover data-[state=open]:bg-media-control-hover",mediaOverlay:"border-transparent bg-media-control-background text-media-foreground not-disabled:not-aria-disabled:hover:bg-media-control-hover focus:bg-media-control-hover data-[state=open]:bg-media-control-hover",mediaTranslucent:"border-transparent bg-media-background/20 text-media-foreground backdrop-blur-md backdrop-brightness-75 not-disabled:not-aria-disabled:hover:bg-media-background/30 focus-visible:bg-media-background/30 data-[state=open]:bg-media-background/30",imageSurface:"border-transparent bg-surface text-default not-disabled:not-aria-disabled:hover:bg-surface focus-visible:bg-surface data-[state=open]:bg-surface",outline:"border-default bg-background-neutral-soft-alpha not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border",field:"border-default bg-primary-soft text-default not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",mapSurface:"relative isolate border-transparent bg-surface text-default ring-1 ring-border after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-[inherit] not-disabled:not-aria-disabled:bordered-feedback:after:bg-secondary-ghost-hover data-[state=open]:after:bg-secondary-ghost-hover not-disabled:not-aria-disabled:aria-pressed:bordered-feedback:after:bg-current/10 aria-pressed:bg-primary-solid aria-pressed:text-primary-solid",outlineSurface:"border-default bg-surface not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border",outlineSurfaceRaised:(0,a.a.b)(o.a.surfaceTint,"border-default bg-surface text-default shadow-sm border-hairline"),outlineCard:"border-button-outline bg-surface-card text-button-outline not-disabled:not-aria-disabled:bordered-feedback:bg-button-outline-hover data-[state=open]:bg-button-outline-hover not-disabled:not-aria-disabled:active:opacity-80",conversationFollowup:"border-default bg-surface text-default shadow-sm not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover border",conversationPill:"border-subtle bg-surface-card text-default shadow-card not-disabled:not-aria-disabled:bordered-feedback:border-transparent not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover data-[state=open]:border-transparent data-[state=open]:bg-secondary-ghost-hover dark:border-default dark:shadow-none",selectTrigger:"border-default bg-surface not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover data-[state=open]:bg-surface-elevated-secondary data-[state=open]:rounded-t-2xl data-[state=open]:rounded-b-none data-[state=open]:border-b-transparent border",outlineGhost:"border-default bg-transparent text-default browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop:not-disabled:not-aria-disabled:active:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",outlineGhostInset:"border-transparent bg-transparent text-default inset-ring-1 inset-ring-(--color-border) browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop:not-disabled:not-aria-disabled:active:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",outlineGhostMuted:"border-default bg-transparent text-tertiary browser:not-disabled:not-aria-disabled:hover:bg-secondary-ghost-hover desktop:not-disabled:not-aria-disabled:active:bg-secondary-ghost-hover data-[state=open]:bg-secondary-ghost-hover",outlineSubtle:"border-subtle bg-transparent text-secondary not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-soft data-[state=open]:bg-secondary-soft",surveyCard:"border-subtle bg-transparent text-default not-disabled:not-aria-disabled:not-aria-pressed:bordered-feedback:bg-secondary-soft aria-pressed:bg-secondary-ghost-hover",selectionTile:"relative border-default bg-surface text-default not-disabled:not-aria-disabled:bordered-feedback:bg-secondary-ghost-hover after:pointer-events-none after:absolute after:-inset-px after:rounded-[inherit] after:[corner-shape:inherit] aria-pressed:border-text aria-pressed:after:inset-ring-2 aria-pressed:after:inset-ring-text",primary:"border-default bg-primary-solid not-disabled:not-aria-disabled:bordered-feedback:bg-primary-solid-hover data-[state=open]:bg-primary-solid-hover text-primary-solid",solidNeutral:"border-default bg-neutral-solid not-disabled:not-aria-disabled:bordered-feedback:bg-text/80 data-[state=open]:bg-text/80 text-neutral-solid",chatgptPrimary:"border-transparent bg-primary-solid bg-clip-padding text-primary-solid not-disabled:not-aria-disabled:hover:bg-primary-solid-hover focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-text",shareDestination:"border-transparent bg-transparent text-secondary not-disabled:not-aria-disabled:hover:bg-transparent [&>.share-destination-icon]:bg-text/5 [&>.share-destination-icon]:text-default not-disabled:not-aria-disabled:hover:[&>.share-destination-icon]:bg-text/10 not-disabled:not-aria-disabled:active:[&>.share-destination-icon]:bg-text/10",secondary:"text-default bg-text/5 not-disabled:not-aria-disabled:hover:bg-text/10 data-[state=open]:bg-text/10 border-transparent",secondarySurface:(0,a.a.b)(o.a.surfaceTint,"border-default bg-surface text-default"),elevatedSurface:(0,a.a.b)(o.a.surfaceTint,"border-default bg-surface-elevated text-default"),tertiarySurface:"border-transparent bg-surface-tertiary text-default not-disabled:not-aria-disabled:hover:bg-surface-elevated data-[state=open]:bg-surface-elevated",tinted:"bg-current/10 not-disabled:not-aria-disabled:hover:bg-current/15 data-[state=open]:bg-current/15 border-transparent",choiceSelected:"border-transparent bg-neutral-solid bg-clip-padding text-neutral-solid not-disabled:not-aria-disabled:hover:bg-neutral-solid-hover focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-text",segmentedSelected:"text-default bg-segmented-selected not-disabled:not-aria-disabled:hover:bg-segmented-selected-hover data-[state=open]:bg-segmented-selected-hover border-transparent",segmentedInsetSelected:"border-transparent bg-surface text-default shadow-sm not-disabled:not-aria-disabled:hover:bg-surface not-disabled:not-aria-disabled:active:bg-surface data-[state=open]:bg-surface",segmentedFormSelected:"border-transparent bg-transparent text-default forced-colors:z-20 forced-colors:outline forced-colors:outline-[Highlight]",segmentedFormUnselected:"border-transparent bg-transparent text-secondary not-disabled:not-aria-disabled:hover:text-default data-[state=open]:text-default",segmentedFieldSelected:"border-transparent bg-surface text-default inset-ring-1 inset-ring-(--color-border) not-disabled:not-aria-disabled:hover:bg-surface not-disabled:not-aria-disabled:active:bg-surface data-[state=open]:bg-surface dark:border-default dark:bg-surface-elevated-secondary dark:bg-clip-padding dark:inset-ring-0 dark:not-disabled:not-aria-disabled:hover:bg-surface-elevated-secondary dark:not-disabled:not-aria-disabled:active:bg-surface-elevated-secondary dark:data-[state=open]:bg-surface-elevated-secondary"},l={catalogAction:"h-9 shrink-0 px-3.75 py-0 text-sm leading-none font-medium",catalogBack:"h-7 shrink-0 gap-1.5 px-2.25 py-0 text-sm leading-none font-medium",onboardingAction:"h-11.5 justify-center px-4 py-2 text-onboarding-body leading-4 font-medium",activityOption:"px-4 py-2 text-[14px] leading-4 font-medium",auth:"min-h-13 justify-center gap-2 px-5 py-3 text-base leading-6 font-medium",authUpsell:"min-h-11 justify-center gap-1.5 px-4 py-2 text-form-body font-medium",giftCard:"h-12 justify-center px-6 text-base leading-[26px] font-medium",compact:"h-6 px-2 py-0 text-xs leading-4",cardAction:"h-7 min-h-7 shrink-0 justify-center px-3 py-0 text-sm leading-5 font-medium pointer-coarse:min-h-10",composer:"h-token-button-composer px-(--padding-button-composer-inline,calc(var(--spacing)*2)) py-0 text-(length:--text-button-composer,var(--text-sm)) leading-(--line-height-button-composer,18px)",composerDictation:"h-(--spacing-token-button-composer) shrink-0 gap-0 border-0 p-0",composerWithBadge:"h-token-button-composer ps-2 pe-[calc((var(--spacing-token-button-composer)-var(--spacing)*5)/2-1px)] py-0 text-sm leading-[18px]",composerAuxiliary:"h-token-button-composer px-2 py-0 text-sm leading-[18px]",composerPermissions:"h-token-button-composer min-w-token-button-composer justify-center px-1.5 py-0 text-sm leading-[18px]",composerSm:"h-token-button-composer-sm px-1.5 py-0 text-sm leading-[18px]",composerSmLabel:"h-token-button-composer-sm px-2.5 py-0 text-sm leading-[18px]",default:"px-2 py-0.5 text-sm leading-[18px]",secondaryAction:"min-h-8.5 shrink-0 justify-center px-3 py-0 text-control-label",actionSm:"min-h-7 shrink-0 justify-center px-2.5 py-0 text-xs leading-4 font-medium pointer-coarse:min-h-10",sidebarOffer:"min-h-9 shrink-0 justify-center px-4 py-0 text-xs leading-5 font-medium pointer-coarse:min-h-10",dialog:"min-h-9 px-3 text-sm font-medium",dialogAction:"min-h-9 shrink-0 px-4 text-sm font-medium",formAction:"min-h-10.5 shrink-0 justify-center px-4 py-2 text-sm leading-5 font-medium",entityAction:"min-h-9 shrink-0 justify-center px-5 text-sm font-medium",businessProfileAction:"min-h-9 shrink-0 justify-center px-5 py-0 text-entity-action",responsiveDialogAction:"min-h-12 w-full shrink-0 justify-center px-6 py-3 text-base leading-6 font-medium sm:min-h-9 sm:w-auto sm:px-4 sm:py-0 sm:text-sm sm:leading-normal",modalPrimary:"min-h-12 justify-center border-0 px-6 py-3 text-[17px] leading-6 font-medium tracking-[-0.44px]",pageAction:"h-8 shrink-0 px-4 py-0 text-sm font-medium browser:h-9",formDisclosure:"min-h-12 justify-start gap-1 border-0 px-3.5 py-0 text-form-body font-normal motion-safe:transition-[min-height] motion-safe:duration-relaxed motion-safe:ease-enter-snappy aria-expanded:min-h-10.5",formValue:"min-h-10 gap-2 border-0 px-0 py-0 text-form-body font-normal",entityRowAction:"min-h-9 shrink-0 justify-center gap-1.5 px-3 py-0 text-onboarding-body font-medium",recoveryAction:"min-h-9 shrink-0 justify-center px-3 text-sm leading-5 font-medium",panelAction:"min-h-12 shrink-0 justify-center px-8 text-sm leading-5 font-medium",detailAction:"min-h-10 justify-center px-4 text-base font-medium",setupAction:"min-h-11 justify-center px-5 text-sm font-medium",beaconAction:"min-h-11 justify-center px-4 text-sm font-medium",responsiveBeaconAction:"min-h-14 justify-center px-5 text-base font-semibold sm:min-h-11 sm:px-4 sm:text-sm sm:font-medium",takeoverHeroAction:"min-h-11 justify-center px-4 text-document leading-5 font-medium",expressiveBeaconAction:"min-h-9 justify-center px-5 text-document leading-5 font-medium",promotionalAction:"min-h-11.5 justify-center border-0 px-4 py-3.25 text-onboarding-body font-medium",promotionalLink:"min-h-9 justify-center border-0 px-0 py-2 text-onboarding-body font-semibold tracking-announcement-body underline decoration-from-font [text-underline-position:from-font]",workNux:"min-h-11 min-w-29 justify-center px-6 text-sm font-medium",workPopover:"min-h-8 justify-center px-3 text-sm font-normal",beaconCarousel:"h-9 min-w-30 justify-center px-4 text-sm font-medium",conversationFollowup:"h-10 shrink-0 px-4 py-0 text-sm leading-5",conversationFollowupStacked:"min-h-10 w-fit max-w-full shrink-0 justify-start px-4 py-2 text-start text-sm leading-5 [overflow-wrap:anywhere]",suggestedQuestion:"min-h-11 max-w-full gap-2 px-4 py-2 text-onboarding-body font-normal",conversationPill:"min-h-12 gap-1.5 px-4 py-3 text-base leading-5.5 font-medium",conversationPillAction:"min-h-9 px-3 py-0 text-base leading-5.5 font-medium",actionChip:"min-h-9 gap-1.5 border-0 py-2 ps-4 pe-2.5 text-[14px] leading-5 font-normal tracking-[-0.14px]",actionChipWithIcon:"min-h-11 gap-2 border-0 py-2 ps-2 pe-7 text-[14px] leading-5 font-normal tracking-[-0.14px] has-[>svg:last-child]:pe-2",paginationDot:"h-6 w-3.5 shrink-0 justify-center border-0 p-0",paginationSegment:"h-6 w-6 min-w-0 max-w-6 shrink justify-center border-0 p-0",dialogGhost:"min-h-9 gap-1.5 px-3 text-sm leading-5",messageChip:"min-h-(--height-token-message) gap-1.5 px-3 text-sm leading-5",avatarGroup:"h-full border-0 px-1 text-sm leading-5",avatarGroupAction:"h-full border-0 ps-0 pe-3 text-sm leading-5",entityHeader:"size-9 shrink-0 justify-center border-0 p-0 pointer-coarse:min-h-10 pointer-coarse:min-w-10",dragHandle:"h-7 w-6 shrink-0 justify-center p-0",formatToolbar:"h-7 border-0 px-1.5 py-0 text-sm leading-5",formatToolbarIcon:"size-7 shrink-0 justify-center border-0 p-0",field:"h-8 min-w-0 px-2 py-0 text-sm leading-4.5",fieldControl:"h-full w-8 shrink-0 justify-center border-0 p-0",fieldSegment:"h-8 min-w-0 justify-center border-0 px-2 py-0 text-sm leading-4.5 dark:border",icon:"electron:p-1 button-icon flex items-center justify-center p-0.5",iconCircle:"flex size-8 items-center justify-center p-0",iconCircleLg:"flex size-9 items-center justify-center p-0",iconTouch:"flex size-11 shrink-0 items-center justify-center p-0",iconCircleSm:"flex size-5 items-center justify-center p-0",iconLarge:"flex size-16 items-center justify-center p-0",iconMd:"flex size-5 items-center justify-center p-0.5 [&>svg]:icon-2xs",iconSm:"flex h-4 w-4 items-center justify-center p-0.5 [&>svg]:icon-2xs",imageToolbar:"h-9 gap-1.5 border-0 px-2 py-0 text-sm leading-5",imageAction:"h-9 justify-center border-0 px-3 py-0 text-sm leading-4.5 font-medium",imageActionIcon:"size-7 justify-center border-0 p-1",floatingAction:"h-14 justify-center overflow-clip border-0 px-6 py-0 text-sm leading-5 font-medium shadow-widget-inline",inline:"border-0 p-0",inputIcon:"size-9 justify-center border-0 p-0",inputSegment:"h-full w-10 shrink-0 justify-center border-e-border p-0",inputSelect:"h-full min-w-28 shrink-0 gap-2 border-0 px-3 text-sm",inputControl:"h-10 shrink-0 px-4 py-0 text-sm leading-5",formField:"h-9.5 min-w-0 px-3 py-2 text-sm leading-5 font-normal aria-invalid:border-text-danger aria-invalid:ring-2 aria-invalid:ring-text-danger/20",large:"px-5 py-2 text-base leading-[18px]",medium:"px-4 py-1.5 text-base leading-[18px]",menuRow:"h-7 px-2 py-0 text-xs leading-4",settingsSelect:"h-9 px-2 py-1 text-sm leading-none",settingsOption:"min-h-9 gap-2 px-2 py-2 text-sm leading-5",settingsAction:"h-7 px-2 py-0 text-base leading-5",shareDestination:"min-w-20 flex-col gap-3 border-0 p-0 text-xs max-sm:min-w-0",surveyOption:"gap-3 border-0 p-4 text-base leading-6 font-normal",surveyCard:"gap-3 p-4 text-sm leading-5 font-normal",selectionTile:"h-16 min-w-0 flex-col justify-center px-2 py-2 text-xs leading-4 font-normal",imageTile:"relative h-16 min-w-0 w-full justify-center overflow-hidden p-0",tabStripAction:"h-[calc(var(--spacing-token-button-composer)+6px)] px-2 py-0 text-base leading-[18px]",toolbar:"button-toolbar py-0 text-sm leading-[18px]",toolbarLabel:"button-toolbar py-0 text-sm leading-[18px]",conversationTitle:"h-(--spacing-token-button-composer) gap-1.5 border-0 px-conversation-title-inline py-0 text-conversation-title leading-5 font-[510]",headerUpsell:"h-8.5 px-3 py-0 text-sm leading-5 font-medium pointer-coarse:h-10"},c=new Set(["auth","authUpsell","conversationFollowupStacked","selectionTile","settingsOption","surveyCard","surveyOption"]),d="aspect-square shrink-0 items-center justify-center !px-0",u=new Set(["default","compact"]),f=new Set(["inputSegment","fieldControl"]),p=new Set(["chatgptPrimary","choiceSelected"]),h=new Set(["ghost","ghostActive","toolbar"]),g=new Set(["actionChip","actionChipWithIcon","authUpsell","composerDictation","conversationPill","entityRowAction","headerUpsell","settingsOption","suggestedQuestion","surveyCard"]),m={full:"rounded-full",messageBubble:"rounded-[var(--message-bubble-radius,var(--radius-full))]",extraLarge:"rounded-2xl",large:"rounded-lg",small:"rounded-md"};function b(e){let{uniform:t=!1,uniformAtMobile:n=!1,unstyled:o=!1,allowShrink:i=!1,color:b="primary",contentLayout:v="default",radius:y="default",size:x="default",focusRing:w,disabledAppearance:k="dimmed",className:_,sizingLabels:S}=e,C=u.has(x),I="surface"!==w&&"native"!==w,A=t?m.full:(0,a.a.b)(r.a.a[x],{"[[data-settings-panel]_&]:rounded-button-toolbar":C,"browser:max-md:rounded-full":n});return(0,a.a.b)("no-drag cursor-interaction items-center select-none disabled:cursor-default aria-disabled:cursor-default","surface"===w&&"focus:outline-none focus-visible:bg-secondary-ghost-hover forced-colors:focus-visible:bg-[Highlight] forced-colors:focus-visible:text-[HighlightText] forced-colors:focus-visible:forced-color-adjust-none",{"focus-visible:outline-auto":"native"===w,"focus:outline-hidden":I&&!p.has(b)},"dimmed"===k&&("cardAction"===b?"disabled:opacity-50 aria-disabled:opacity-50":"disabled:opacity-40 aria-disabled:opacity-40"),"none"!==w&&I&&"focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",c.has(x)?"whitespace-normal":"whitespace-nowrap","balanced"===v?"grid grid-cols-[1fr_auto_1fr]":"flex",!o&&["border",{"gap-1":!g.has(x),"gap-0.75":"headerUpsell"===x},"default"===y?A:m[y],s["segmentedInsetSelected"===b&&"fieldSegment"===x?"segmentedFieldSelected":b],h.has(b)&&"[[data-control-group]_&]:not-disabled:not-aria-disabled:active:bg-secondary-ghost-active",l[x],C&&"[[data-settings-panel]_&]:button-toolbar [[data-settings-panel]_&]:py-0 [[data-settings-panel]_&]:text-sm [[data-settings-panel]_&]:leading-[18px]","entityHeader"===x&&"ghostActive"===b&&"desktop-or-browser:group-data-[transparent=true]/entity-header:not-disabled:not-aria-disabled:hover:bg-surface group-data-[transparent=true]/entity-header:focus-visible:bg-surface group-data-[transparent=true]/entity-header:data-[state=open]:bg-surface","dropdown"===v&&"pe-1"],{"focus-visible:ring-inset":"fieldSegment"===x||"inset"===w||null==w&&f.has(x),"min-w-0":i,"min-w-0 max-w-full":null!=S,[d]:t,"browser:max-md:aspect-square browser:max-md:shrink-0 browser:max-md:justify-center browser:max-md:!px-0":n},_)}n.d(t,{a:()=>d,b:()=>b})}),u9ya:(function(e,t,n){let a={catalogAction:"rounded-full",catalogBack:"rounded-lg",onboardingAction:"rounded-full",activityOption:"rounded-full",auth:"rounded-full",authUpsell:"rounded-full",giftCard:"rounded-full",compact:"rounded-button-action",cardAction:"rounded-full",default:"rounded-full",secondaryAction:"rounded-full",actionSm:"rounded-full",sidebarOffer:"rounded-full",dialog:"rounded-full",dialogAction:"rounded-full",formAction:"rounded-full",entityAction:"rounded-full",businessProfileAction:"rounded-full",responsiveDialogAction:"rounded-full",modalPrimary:"rounded-full",pageAction:"rounded-full",formDisclosure:"rounded-xl",formValue:"rounded-md",recoveryAction:"rounded-full",panelAction:"rounded-full",detailAction:"rounded-full",setupAction:"rounded-full",beaconAction:"rounded-full",responsiveBeaconAction:"rounded-full",expressiveBeaconAction:"rounded-full",takeoverHeroAction:"rounded-full",promotionalAction:"rounded-full",promotionalLink:"rounded-full",workNux:"rounded-full",workPopover:"rounded-full",beaconCarousel:"rounded-full",conversationFollowup:"rounded-full",conversationFollowupStacked:"rounded-full",suggestedQuestion:"rounded-full",conversationPill:"rounded-full",conversationPillAction:"rounded-full",actionChip:"rounded-full",actionChipWithIcon:"rounded-full",paginationDot:"rounded-full",paginationSegment:"rounded-full",dialogGhost:"rounded-button-action",messageChip:"rounded-button-action",avatarGroup:"rounded-full",avatarGroupAction:"rounded-full",entityHeader:"rounded-full",entityRowAction:"rounded-full",dragHandle:"rounded-lg",formatToolbar:"rounded-md",formatToolbarIcon:"rounded-full",field:"rounded-lg",fieldControl:"rounded-none",fieldSegment:"rounded-lg",icon:"rounded-full",iconCircle:"rounded-full",iconCircleLg:"rounded-full",iconTouch:"rounded-full",iconCircleSm:"rounded-full",iconLarge:"rounded-2xl",iconMd:"rounded-full",iconSm:"rounded-full",inputSegment:"rounded-none",inputSelect:"rounded-none",inputControl:"rounded-xl",formField:"rounded-lg",imageToolbar:"rounded-full",imageAction:"rounded-lg",imageActionIcon:"rounded-full",floatingAction:"rounded-full",inline:"rounded-none",inputIcon:"rounded-s-lg rounded-e-none",large:"rounded-full",medium:"rounded-button-action",menuRow:"rounded-lg",settingsSelect:"rounded-md",settingsOption:"rounded-lg",settingsAction:"rounded-button-action",composer:"rounded-full",composerDictation:"rounded-full",composerWithBadge:"rounded-full",composerAuxiliary:"rounded-full",composerPermissions:"rounded-full",composerSm:"rounded-full",composerSmLabel:"rounded-full",shareDestination:"rounded-full",surveyOption:"rounded-lg",surveyCard:"rounded-xl",selectionTile:"rounded-xl",imageTile:"rounded-xl",tabStripAction:"rounded-lg",toolbar:"rounded-button-toolbar",toolbarLabel:"rounded-lg",conversationTitle:"rounded-[8px]",headerUpsell:"rounded-lg"};n.d(t,{a:()=>a})}),K5ox:(function(e,t,n){var a=n("Kkz8"),r=n("tB0X"),o=n.zO("FV4Q",8),i=n("PsLZ"),s=n("zhYL"),l=n.zO("kVyw",8),c=n.zO("HMfb",8),d=n("BpVu");function u(e){let t,n=(0,r.c)(2);return n[0]!==e?(t=(0,a.jsx)(p,{...e}),n[0]=e,n[1]=t):t=n[1],t}function f(e){let t,n=(0,r.c)(26);if(null!=e.to){let t,r,o,i,l,c,d,u,f,h,g,m;return n[0]!==e?({to:f,state:u,replace:d,relative:l,reloadDocument:c,preventScrollReset:i,viewTransition:h,discover:r,prefetch:o,...t}=e,n[0]=e,n[1]=t,n[2]=r,n[3]=o,n[4]=i,n[5]=l,n[6]=c,n[7]=d,n[8]=u,n[9]=f,n[10]=h):(t=n[1],r=n[2],o=n[3],i=n[4],l=n[5],c=n[6],d=n[7],u=n[8],f=n[9],h=n[10]),n[11]!==r||n[12]!==o||n[13]!==i||n[14]!==l||n[15]!==c||n[16]!==d||n[17]!==u||n[18]!==f||n[19]!==h?(g=e=>(0,a.jsx)(s.g,{...e,to:f,state:u,replace:d,relative:l,reloadDocument:c,preventScrollReset:i,viewTransition:h,discover:r,prefetch:o}),n[11]=r,n[12]=o,n[13]=i,n[14]=l,n[15]=c,n[16]=d,n[17]=u,n[18]=f,n[19]=h,n[20]=g):g=n[20],n[21]!==t||n[22]!==g?(m=(0,a.jsx)(p,{...t,as:"a",renderLink:g}),n[21]=t,n[22]=g,n[23]=m):m=n[23],m}return n[24]!==e?(t=(0,a.jsx)(p,{...e,as:"a"}),n[24]=e,n[25]=t):t=n[25],t}function p(e){let t,n,s,u,f,p,h,g,m,b,v,y,x,w,k,_,S,C,I,A,P,E,L=(0,r.c)(67);L[0]!==e?({uniform:w,uniformAtMobile:k,unstyled:_,allowShrink:t,color:m,contentLayout:b,radius:h,size:v,focusRing:f,disabled:y,disabledAppearance:u,className:s,children:n,sizingLabels:g,loading:x,...p}=e,L[0]=e,L[1]=t,L[2]=n,L[3]=s,L[4]=u,L[5]=f,L[6]=p,L[7]=h,L[8]=g,L[9]=m,L[10]=b,L[11]=v,L[12]=y,L[13]=x,L[14]=w,L[15]=k,L[16]=_):(t=L[1],n=L[2],s=L[3],u=L[4],f=L[5],p=L[6],h=L[7],g=L[8],m=L[9],b=L[10],v=L[11],y=L[12],x=L[13],w=L[14],k=L[15],_=L[16]);let O=void 0===m?"primary":m,j=void 0===b?"default":b,R=void 0===v?"default":v,M=void 0!==y&&y,T=void 0!==x&&x;if(L[17]!==t||L[18]!==n||L[19]!==s||L[20]!==O||L[21]!==j||L[22]!==M||L[23]!==u||L[24]!==f||L[25]!==T||L[26]!==p||L[27]!==h||L[28]!==R||L[29]!==g||L[30]!==w||L[31]!==k||L[32]!==_){I=Symbol.for("react.early_return_sentinel");e:{let e,r,m,b;S=(0,l.a.b)({color:O,contentLayout:j,focusRing:f,radius:h,size:R,disabledAppearance:u,className:s,uniform:w,uniformAtMobile:k,unstyled:_,allowShrink:t,sizingLabels:g});let v="imageActionIcon"===R||"floatingAction"===R?"icon":"icon-xxs";L[36]!==v?(e=(0,a.jsx)(c.a.a,{className:v}),L[36]=v,L[37]=e):e=L[37];let y=e;L[38]!==O||L[39]!==_?(r=_||"limited"!==O?null:(0,a.jsx)("svg",{className:d.a.limitedOutline,"aria-hidden":!0,focusable:"false",children:(0,a.jsx)("rect",{x:"0.5",y:"0.5",width:"calc(100% - 1px)",height:"calc(100% - 1px)",rx:"calc(var(--spacing-token-button-composer) / 2 - 0.5px)",fill:"none",stroke:"currentColor",strokeWidth:"1",strokeDasharray:"2 2"})}),L[38]=O,L[39]=_,L[40]=r):r=L[40];let x=T&&y,A=T&&"icon"===R?null:n;L[41]!==x||L[42]!==A||L[43]!==r?(m=(0,a.jsxs)(a.Fragment,{children:[r,x,A]}),L[41]=x,L[42]=A,L[43]=r,L[44]=m):m=L[44];let P=m;if(L[45]!==g||L[46]!==y||L[47]!==P?(b=null==g?P:(0,a.jsxs)("span",{className:"grid min-w-0 text-center whitespace-normal",children:[i.Children.map(g,e=>(0,a.jsxs)("span",{className:"invisible col-start-1 row-start-1 flex min-w-0 items-center justify-center gap-1","aria-hidden":!0,children:[y,(0,a.jsx)("span",{className:"min-w-0 break-words",children:e})]})),(0,a.jsx)("span",{className:"col-start-1 row-start-1 flex min-w-0 items-center justify-center gap-1",children:P})]}),L[45]=g,L[46]=y,L[47]=P,L[48]=b):b=L[48],C=b,"a"===p.as){let e,t,n,{as:r,renderLink:i,href:s,onClick:l,onAuxClick:c,onKeyDown:d,tabIndex:u,...f}=p,h=M||T;L[49]!==h||L[50]!==l?(e=e=>{h?e.preventDefault():l?.(e)},L[49]=h,L[50]=l,L[51]=e):e=L[51],L[52]!==h||L[53]!==c?(t=e=>{h?e.preventDefault():c?.(e)},L[52]=h,L[53]=c,L[54]=t):t=L[54],L[55]!==h||L[56]!==d?(n=e=>{h?("Enter"===e.key||" "===e.key)&&e.preventDefault():d?.(e)},L[55]=h,L[56]=d,L[57]=n):n=L[57];let g={...f,className:(0,o.a.b)(S,"button-link"),href:h?void 0:s,role:h?"link":f.role,"aria-disabled":h||f["aria-disabled"],tabIndex:h?-1:u,children:C,onClick:e,onAuxClick:t,onKeyDown:n};I=null==i||h?(0,a.jsx)("a",{...g,children:C}):i(g);break e}}L[17]=t,L[18]=n,L[19]=s,L[20]=O,L[21]=j,L[22]=M,L[23]=u,L[24]=f,L[25]=T,L[26]=p,L[27]=h,L[28]=R,L[29]=g,L[30]=w,L[31]=k,L[32]=_,L[33]=S,L[34]=C,L[35]=I}else S=L[33],C=L[34],I=L[35];if(I!==Symbol.for("react.early_return_sentinel"))return I;if(L[58]!==p){let{as:e,type:t,...n}=p;P=t,A=n,L[58]=p,L[59]=A,L[60]=P}else A=L[59],P=L[60];let N=P??"button",z=M||T;return L[61]!==S||L[62]!==C||L[63]!==A||L[64]!==N||L[65]!==z?(E=(0,a.jsx)("button",{type:N,className:S,disabled:z,...A,children:C}),L[61]=S,L[62]=C,L[63]=A,L[64]=N,L[65]=z,L[66]=E):E=L[66],E}n("Lmfn"),n.d(t,{a:()=>u,b:()=>f})}),HH3u:(function(e,t,n){let a=new WeakMap,r="--decorative-animation-play-state";function o(e,t){let n;if(null==e)return;if("u"<typeof IntersectionObserver)return void t?.(!0);let o=e.ownerDocument,i=a.get(o);null==i&&(n=new Map,i={observer:new IntersectionObserver(e=>{for(let t of e)n.get(t.target)?.(t.isIntersecting)}),targets:n},a.set(o,i));let s=n=>{n?e.style.removeProperty(r):e.style.setProperty(r,"paused"),t?.(n)};return s(!1),i.targets.set(e,s),i.observer.observe(e),()=>{i.targets.delete(e),i.observer.unobserve(e),e.style.removeProperty(r),0===i.targets.size&&(i.observer.disconnect(),a.delete(o))}}n.d(t,{a:()=>o})}),OPJv:(function(e,t,n){n.d(t,{a:()=>""})}),jowf:(function(e,t,n){var a=n.zO("OPJv",8);function r(){return"u"<typeof document?a.a.a:document.documentElement?.dataset.iconSpriteUrl??""}function o(e){return e}function i(e){return"kind"in e&&"inline"===e.kind?e.preset:e}n.d(t,{a:()=>r,b:()=>o,c:()=>i})}),dyTn:(function(e,t,n){var a=n("Kkz8"),r=n("tB0X"),o=n.zO("gxSb",6),i=n("PsLZ"),s=n.zO("uCbs",8);function l(e){let t,n,l,{fallback:c=null,suspendToParent:d=!1,errorFallback:u=null,propagateLoadError:f=!1}=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};function p(){return null==t&&(t=Promise.resolve().then(e).then(e=>(n=e,e)).catch(e=>{throw t=void 0,e})),t}function h(){return null==n?p().then(()=>void 0):void 0}let g=(0,i.lazy)(async()=>{await l;try{return{default:await p()}}catch(e){if(f)throw e;return(0,s.a.b)(e instanceof Error?e:Error("Failed to load lazy component",{cause:e}),{tags:{operation:"lazy-component-load"}}),{default:function(t){return"function"==typeof u?u(t,e):u}}}});function m(){return n??g}return Object.assign(function(e){let t,n,o=(0,r.c)(6),[s]=(0,i.useState)(m);o[0]!==s||o[1]!==e?(t=(0,a.jsx)(s,{...e}),o[0]=s,o[1]=e,o[2]=t):t=o[2];let l=t;return o[3]!==l||o[4]!==e?(n=d?l:(0,a.jsx)(i.Suspense,{fallback:"function"==typeof c?c(e):c,children:l}),o[3]=l,o[4]=e,o[5]=n):n=o[5],n},{isLoaded:()=>null!=n,preload:h,prefetch:(0,o.a)(()=>l=Promise.resolve(h()).catch(()=>void 0))})}n.d(t,{a:()=>l})}),HMfb:(function(e,t,n){var a=n("Kkz8"),r=n("tB0X"),o=n.zO("FV4Q",8),i=n("y7gX"),s=n.zO("HH3u",8);function l(e){let t,n,s,l=(0,r.c)(11),{as:u,Icon:f,iconAriaHidden:p,className:h,containerClassName:g,animateWhileUnfocused:m}=e,b=void 0===u?"div":u,v=f??i.a,y=void 0!==m&&m?c:d;return l[0]!==g?(t=(0,o.a.b)("inline-flex h-fit w-fit items-center justify-center leading-none contain-layout contain-paint contain-style motion-safe:animate-spin",g),l[0]=g,l[1]=t):t=l[1],l[2]!==v||l[3]!==h||l[4]!==p?(n=(0,a.jsx)(v,{className:h,"aria-hidden":p}),l[2]=v,l[3]=h,l[4]=p,l[5]=n):n=l[5],l[6]!==b||l[7]!==y||l[8]!==t||l[9]!==n?(s=(0,a.jsx)(b,{ref:y,"data-loading-indicator":"",className:t,children:n}),l[6]=b,l[7]=y,l[8]=t,l[9]=n,l[10]=s):s=l[10],s}function c(e){return d(e,!0)}function d(e){let t=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(null==e)return;let n=e.ownerDocument,a=!1,r=()=>a&&e.isConnected&&!n.hidden,o=()=>{t&&(e.style.animationPlayState=r()?"running":"paused"),r()&&queueMicrotask(()=>{if(!r())return;let t=e.getAnimations().find(e=>e instanceof CSSAnimation&&"spin"===e.animationName);t?.playState==="running"&&t.ready.then(()=>{r()&&!t.pending&&"running"===t.playState&&(t.startTime=0)},()=>{})})},i=t=>{t.target===e&&"spin"===t.animationName&&o()},l=(0,s.a.a)(e,e=>{a=e,o()});return n.addEventListener("visibilitychange",o),e.addEventListener("animationstart",i),()=>{a=!1,l?.(),t&&e.style.removeProperty("animation-play-state"),n.removeEventListener("visibilitychange",o),e.removeEventListener("animationstart",i)}}n.d(t,{a:()=>l})}),YhR1:(function(e,t,n){var a=n("Kkz8"),r=n.zO("FV4Q",8),o=n("PsLZ"),i=n.zO("Zvb5",8),s=(n.zO("isVH",8),n("F2qa"));function l(e){let{title:t=(0,a.jsx)(i.a.c,{id:"appServerCrash.recoveryTitle",defaultMessage:"ChatGPT hit a snag"}),description:n=(0,a.jsx)("p",{className:"text-base text-secondary",children:(0,a.jsx)(i.a.c,{id:"errorRecovery.retryDescription",defaultMessage:"Something went wrong. Try again to continue"})}),actions:l,compact:c=!1,embedded:d=!1,illustration:u=s,details:f,onRecoveryMount:p}=e;(0,o.useLayoutEffect)(()=>{p?.()},[p,!1]);let h=c?{heading:"h2",padding:"p-4",artwork:"size-20",gap:"gap-1",title:"text-base",action:"pt-2"}:{heading:"h1",padding:"p-6",artwork:"size-40 -translate-x-2",gap:"gap-3",title:"text-xl",action:"pt-4"},g=h.heading,m=d?{title:"text-balance",description:"text-center"}:{background:"bg-surface-recovery",height:"min-h-full",spacer:"flex-1 basis-0",description:"text-start"};return(0,a.jsx)("div",{className:(0,r.a.b)("flex size-full overflow-auto",m.background),children:(0,a.jsxs)("div",{className:(0,r.a.b)("m-auto flex w-full max-w-4xl flex-col items-center gap-2 text-center",m.height,h.padding),children:[(0,a.jsx)("div",{className:(0,r.a.b)("flex items-end",m.spacer),children:(0,a.jsx)("img",{className:(0,r.a.b)("object-contain select-none",h.artwork),src:u,alt:"",draggable:!1})}),(0,a.jsxs)("div",{className:(0,r.a.b)("flex max-w-md shrink-0 flex-col select-none",h.gap),role:"alert",children:[(0,a.jsx)(g,{className:(0,r.a.b)("font-semibold text-default",m.title,h.title),children:t}),(0,a.jsx)("div",{className:(0,r.a.b)("flex flex-col gap-3",m.description),children:n})]}),(0,a.jsxs)("div",{className:(0,r.a.b)("flex flex-col items-center gap-6",m.spacer),children:[(0,a.jsx)("div",{className:(0,r.a.b)("flex flex-wrap items-center justify-center gap-3",h.action),children:l}),f]})]})})}n.d(t,{a:()=>l})}),KyZE:(function(e,t,n){var a=n("Kkz8"),r=n("tB0X"),o=n("PsLZ"),i=n.zO("Zvb5",8),s=n.zO("OYha",8),l=n.zO("AofQ",8),c=n.zO("Sejq",8),d=n.zO("K5ox",8),u=n.zO("YhR1",8),f=n.zO("A1wN",8);function p(e){let t,n,o,c=(0,r.c)(7),{appHostDisconnected:d}=e,f=void 0!==d&&d;return c[0]!==f?(t=f?(0,a.jsx)("p",{className:"text-base text-secondary",children:(0,a.jsx)(i.a.c,{id:"errorRecovery.appHostDisconnected",defaultMessage:"This window lost its connection to the desktop app. Reload the window to reconnect."})}):void 0,c[0]=f,c[1]=t):t=c[1],c[2]!==f?(n=(0,a.jsx)(g,{appHostDisconnected:f}),c[2]=f,c[3]=n):n=c[3],c[4]!==t||c[5]!==n?(o=(0,a.jsx)(i.a.h,{defaultLocale:l.a.a,locale:l.a.a,onError:h,children:(0,a.jsx)(u.a.a,{onRecoveryMount:s.a.c,description:t,actions:n})}),c[4]=t,c[5]=n,c[6]=o):o=c[6],o}function h(){}function g(e){let t,n,s,l,u,p=(0,r.c)(10),{appHostDisconnected:h}=e,g=void 0!==h&&h,[m,b]=(0,o.useState)(!1);return p[0]!==g?(t=()=>{b(!0),c.a.a.info(g?"desktop_recovery.reload_requested":"root_error_boundary.retry");let e=new URL(f.a.b.getCurrentUrl());if(!g&&"https:"===e.protocol){e.searchParams.set(f.a.a,Date.now().toString()),f.a.b.replace(e.toString());return}f.a.b.reload()},n=g?(0,a.jsx)(i.a.c,{id:"errorRecovery.reloadWindow",defaultMessage:"Reload window"}):(0,a.jsx)(i.a.c,{id:"codex.errorBoundary.goHome",defaultMessage:"Try again"}),p[0]=g,p[1]=t,p[2]=n):(t=p[1],n=p[2]),p[3]!==m||p[4]!==t||p[5]!==n?(s=(0,a.jsx)(d.a.a,{size:"large",loading:m,onClick:t,children:n}),p[3]=m,p[4]=t,p[5]=n,p[6]=s):s=p[6],p[7]===Symbol.for("react.memo_cache_sentinel")?(l=!1,p[7]=l):l=p[7],p[8]!==s?(u=(0,a.jsxs)(a.Fragment,{children:[s,l]}),p[8]=s,p[9]=u):u=p[9],u}n.d(t,{a:()=>g,b:()=>p})}),CIIB:(function(e,t,n){let a="enable_fast_owner_onboarding";function r(e){return e?.value?.[a]===!0}n.d(t,{a:()=>r,b:()=>"1598823078",c:()=>a})}),fBfN:(function(e,t,n){var a=n.zO("vuOj",2),r=n("AEI8"),o=n.zO("ziZP",8);let i="https://js.stripe.com/basil/stripe.js";function s(e){(0,o.a.d)(e,"1883649599",{disableExposureLog:!0}).get("checkout_loading_perf_enabled",!1)&&(0,a.a.preload)(i,{as:"script",nonce:r.c()})}n.d(t,{a:()=>i,b:()=>s})}),uRK7:(function(e,t,n){var a=n("tB0X"),r=n("PsLZ");function o(e){var t;let n,o,s=(0,a.c)(2);s[0]!==e?(n=null!=(t=e)&&"u">typeof window&&"function"==typeof window.matchMedia?window.matchMedia(t):null,o={getSnapshot:()=>n?.matches===!0,subscribe:e=>null==n?()=>{}:"function"==typeof n.addEventListener?(n.addEventListener("change",e),()=>n.removeEventListener("change",e)):(n.addListener(e),()=>n.removeListener(e))},s[0]=e,s[1]=o):o=s[1];let l=o;return(0,r.useSyncExternalStore)(l.subscribe,l.getSnapshot,i)}function i(){return!1}n.d(t,{a:()=>o})}),zqwW:(function(e,t,n){function a(e){let t=new Intl.Locale(e);return"rtl"===(t.getTextInfo?.().direction??t.textInfo?.direction)?"rtl":"ltr"}n.d(t,{a:()=>a})}),nxxV:(function(e,t,n){var a=n("Kkz8"),r=n("tB0X"),o=n("PsLZ"),i=n.zO("Xdsm",8);function s(e){let t,n,i,s=()=>(null==t&&(t=Promise.resolve().then(e).then(e=>(n=e,{default:e})).catch(e=>{throw t=void 0,e})),t),l=(0,o.lazy)(s);function c(){return n??l}return Object.assign(function(e){let t,n=(0,r.c)(3),[i]=(0,o.useState)(c);return n[0]!==i||n[1]!==e?(t=(0,a.jsx)(i,{...e}),n[0]=i,n[1]=e,n[2]=t):t=n[2],t},{isLoaded:()=>null!=n,prefetch:()=>(null==i&&(i=s().then(()=>void 0).catch(e=>{throw i=void 0,e})),i)})}function l(e){return Object.assign(function(t){let n,o=(0,r.c)(2);return o[0]!==t?(n=(0,a.jsx)(i.a.a,{target:e,fallback:null,children:(0,a.jsx)(e,{...t})}),o[0]=t,o[1]=n):n=o[1],n},{isLoaded:e.isLoaded,preload:e.preload,prefetch:e.prefetch})}n.d(t,{a:()=>l,b:()=>s})}),Xdsm:(function(e,t,n){var a=n("Kkz8"),r=n("tB0X"),o=n("PsLZ");function i(e){let t,n,i=(0,r.c)(7),{target:s,fallback:l,children:c}=e,d=s.isLoaded(),u=(0,o.useDeferredValue)(s,d?void 0:null),f=d||u===s,p=f?null:l,h=f?"visible":"hidden";return i[0]!==c||i[1]!==h?(t=(0,a.jsx)(o.Activity,{mode:h,children:c}),i[0]=c,i[1]=h,i[2]=t):t=i[2],i[3]!==l||i[4]!==p||i[5]!==t?(n=(0,a.jsxs)(o.Suspense,{fallback:l,children:[p,t]}),i[3]=l,i[4]=p,i[5]=t,i[6]=n):n=i[6],n}n.d(t,{a:()=>i})}),dhWi:(function(e,t,n){let a=(0,n.zO("Zvb5",8).a.l)({meetings:{id:"libraryNext.filters.meetings",defaultMessage:"Meetings"},pages:{id:"libraryNext.filters.pages",defaultMessage:"Pages"},uploaded:{id:"libraryNext.filters.uploaded",defaultMessage:"Uploaded"},generated:{id:"libraryNext.filters.generated",defaultMessage:"Generated"},images:{id:"libraryNext.filters.images",defaultMessage:"Images"},documents:{id:"libraryNext.filters.documents",defaultMessage:"Documents"},spreadsheets:{id:"libraryNext.filters.spreadsheets",defaultMessage:"Spreadsheets"},presentations:{id:"libraryNext.filters.presentations",defaultMessage:"Presentations"},pdfs:{id:"libraryNext.filters.pdfs",defaultMessage:"PDFs"}});n.d(t,{a:()=>a})}),dwWZ:(function(e,t,n){function a(){let e=document.documentElement.dataset.codexCliVersion;if(null==e)throw Error("Missing Codex CLI version in browser document");return e}n.d(t,{a:()=>a})}),dQTW:(function(e,t,n){let a="oai-epic-launch-changed",r=`
(() => {
  const key = "oai-epic-native-launch";
  let launch = null;
  try { launch = JSON.parse(sessionStorage.getItem(key) || "null"); } catch {}
  function save() {
    try {
      if (launch) sessionStorage.setItem(key, JSON.stringify(launch));
      else sessionStorage.removeItem(key);
    } catch { launch = null; }
  }
  function capture() {
    const fragment = window.location.hash;
    if (!fragment) return;
    window.history.replaceState(window.history.state, "", "/epic/launch");
    const params = new URLSearchParams(fragment.slice(1));
    const snapshot = params.get("snapshot");
    const workspace = params.get("workspace_id");
    launch = Array.from(params).length === (workspace ? 2 : 1) && (!workspace || /^[A-Za-z0-9_-]{1,128}$/.test(workspace)) && snapshot &&
      /^[A-Za-z0-9_-]{80,16384}={0,2}$/.test(snapshot)
      ? { snapshot, workspace, id: crypto.randomUUID(), messageId: null, draftId: null } : null;
    save();
  }
  if (window.location.pathname === "/epic/launch") capture();
  function pending() {
    return launch && !launch.draftId && new URLSearchParams(window.location.search).get("epic_launch") === launch.id
      ? launch.snapshot : null;
  }
  window.__oaiEpicNativeLaunch = {
    get: () => launch?.snapshot ?? null,
    workspace: () => launch?.workspace ?? null,
    destination: () => launch ? "/?surface=work&epic_launch=" + launch.id : "/epic/launch",
    pending,
    ownsMessage: (messageId) => launch?.messageId === messageId,
    metadata: (messageId, draftId) => {
      if (!launch) return;
      if (draftId != null) {
        if (launch.draftId ? launch.draftId !== draftId : !pending()) return;
        launch.draftId = draftId;
      } else if (launch.messageId !== messageId) return;
      const changed = launch.messageId !== messageId;
      launch.messageId = messageId;
      save();
      if (changed) window.dispatchEvent(new Event("${a}"));
      return launch ? { epic_launch_snapshot: launch.snapshot } : undefined;
    },
    claimAttachmentNotification: (expected) => {
      if (!launch || launch.snapshot !== expected || launch.attachmentNotified) return false;
      launch.attachmentNotified = true;
      save();
      return true;
    },
    clear: (expected) => {
      if (launch?.snapshot === expected || launch?.messageId === expected) {
        launch = null;
        save();
        window.dispatchEvent(new Event("${a}"));
      }
    }
  };
  window.addEventListener("hashchange", () => {
    if (window.location.pathname !== "/epic/launch" || !window.location.hash) return;
    capture();
    window.dispatchEvent(new Event("${a}"));
  });
})();
`;n.d(t,{a:()=>r,b:()=>a,c:()=>"/epic/launch"})}),EtyP:(function(e,t,n){var a=n("PsLZ"),r=n("AEI8"),o=n.zO("CIIB",8),i=n.zO("ZeqT",8);function s(){try{var e;let t=(0,i.a.d)(o.a.b);if(!t||"id_type"in t&&"userID"!==t.id_type||!(0,o.a.a)(t))return;let n=r.getClientBootstrap({optional:!0}),a=n?.session?.user?.id,s=n?.session?.account;if(a&&s?.id&&(e=s,"workspace"!==e.structure?["free","plus","pro","go"].includes(e.planType??""):"team"===e.planType&&!e.isFedrampCompliantWorkspace&&(e.computeResidency??"no_constraint")==="no_constraint"&&(e.residencyRegion??"no_constraint")==="no_constraint")&&n.statsigPayload.user.userID===a)return{userId:a,accountId:s.id,business:"workspace"===s.structure}}catch{return}}let l=(0,a.createContext)(null);n.d(t,{a:()=>l,b:()=>s})}),cnfP:(function(e,t,n){var a=n("Kkz8"),r=n("tB0X"),o=n("PsLZ"),i=n.zO("EtyP",8);function s(e){let t,n,s,l=(0,r.c)(7),{children:c}=e,[d,u]=(0,o.useState)();l[0]===Symbol.for("react.memo_cache_sentinel")?(t=(e,t)=>{let n=void 0!==t&&t,a={page:e,alongsideBuyer:n};if(u(a),n)return()=>u(e=>e===a?void 0:e)},l[0]=t):t=l[0];let f=t;l[1]!==c||l[2]!==d?(n=(!d||d.alongsideBuyer)&&(0,a.jsx)(i.a.a,{value:f,children:c}),l[1]=c,l[2]=d,l[3]=n):n=l[3];let p=d?.page;return l[4]!==n||l[5]!==p?(s=(0,a.jsxs)(a.Fragment,{children:[n,p]}),l[4]=n,l[5]=p,l[6]=s):s=l[6],s}n.d(t,{a:()=>s})}),nZES:(function(e,t,n){n.d(t,{a:()=>i,b:()=>s});var a=`// Classic inline script: install before the streamed Page content can paint.
(() => {
  if (window.__codexPageSsrPaint) {
    return;
  }
  document.documentElement.dataset.pageSsrStyleMode = pageStyleMode();

  function hasPreviewStyles() {
    const css = document.head.querySelector("[data-react-router-critical-css]");
    // This script runs after blocking CSS. A failed request can leave an empty sheet.
    try {
      return !(css instanceof HTMLLinkElement) || !!css.sheet?.cssRules.length;
    } catch {
      // Browsers hide the rules of a loaded cross-origin stylesheet.
      return true;
    }
  }

  function pageStyleMode() {
    /** @type {NodeListOf<HTMLLinkElement>} */
    const links = document.head.querySelectorAll("link[data-page-ssr-style]");
    if (links.length && hasPreviewStyles()) {
      return "critical";
    }
    for (const link of links) {
      link.media = link.dataset.pageSsrStyleMedia ?? "all";
      if (link.hasAttribute("data-page-lite-style")) {
        link.removeAttribute("disabled");
      }
    }
    // Restoring media alone can expose the streamed body before the CSS arrives.
    /** @type {Set<EventTarget | null>} */
    const pending = new Set(
      [...links].filter((link) => !link.sheet && !link.disabled),
    );
    if (pending.size) {
      document.body.style.display = "none";
      const events = new AbortController();
      /** @param {Event} event */
      function settle(event) {
        pending.delete(event.target);
        // A sheet may have failed before the script ran. Never wait past load.
        if (!pending.size || event.currentTarget === window) {
          events.abort();
          document.body.style.removeProperty("display");
        }
      }
      const options = { capture: true, signal: events.signal };
      document.head.addEventListener("load", settle, options);
      document.head.addEventListener("error", settle, options);
      window.addEventListener("load", settle, { signal: events.signal });
    }
    return "standard";
  }

  /** @type {number | null} */
  let earliest = null;
  let sheet = false;
  /** @type {string | undefined} */
  let sheetRevision;
  /** @type {number | undefined} */
  let callbackMs;
  const arm = document.documentElement.dataset.pageStartup;
  const directPage =
    arm === "control" ||
    arm === "deferred" ||
    arm === "lite" ||
    arm === "lite_fallback" ||
    arm === "lite_control";
  let sawEntry = false;
  /** @type {"unsupported" | "hidden_at_start" | "observer_error" | "rejected" | undefined} */
  let nativeMiss;
  /** @type {NonNullable<import("./early-paint").PageSsrPaint["coverage"]>["native_rejection_reason"]} */
  let rejection;
  /** @type {WeakRef<Element> | undefined} */
  let previewRoot;
  let insertedAt = 0;
  /** @type {{late_native_render_ms: number, late_native_callback_ms: number} | undefined} */
  let late;
  /** @type {NonNullable<import("./early-paint").PageSsrPaint["coverage"]>["frame_result"]} */
  let frameResult;
  let onlyBodyBlocks = false;
  /** @type {IntersectionObserver | undefined} */
  let frames;
  /** @type {number | undefined} */
  let frameMs;
  let cutoff = Infinity;
  let finished = false;
  /** @type {PerformanceObserver | undefined} */
  let observer;
  /** @type {number | undefined} */
  let timeout;
  /** @type {number | undefined} */
  let drainTimeout;
  /** @type {(value: number | null) => void} */
  let resolveResult = () => {};
  /** @type {Promise<number | null>} */
  const result = new Promise((resolve) => {
    resolveResult = resolve;
  });

  const bodySelector = '[elementtiming="codex-page-ssr-content"]';

  /** @param {Element} root @param {DOMRectReadOnly} [clip] */
  function hasBodyText(root, clip) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    // Inspect only the start of the preview, even for a long or mixed Page.
    for (let i = 0; i < 128; i++) {
      const node = walker.nextNode();
      if (!node) {
        return false;
      }
      const parent = node.parentElement;
      const start = node.nodeValue?.search(/\\S/) ?? -1;
      if (
        start < 0 ||
        !parent?.closest(bodySelector) ||
        (root.matches(bodySelector) && parent.closest(bodySelector) !== root) ||
        parent.closest('[role="status"]')
      ) {
        continue;
      }
      if (!clip || intersectsText(parent, node, start, clip)) {
        return true;
      }
    }
    // An exhausted scan cannot confirm early paint or rule out later text.
    // Preserve the post-hydration opportunity when the result is unknown.
    return walker.nextNode() == null ? false : undefined;
  }

  // A block can intersect the viewport while only its loading label is visible.
  /** @param {Element} parent @param {Node} node @param {number} start @param {DOMRectReadOnly} clip */
  function intersectsText(parent, node, start, clip) {
    if (
      !parent.checkVisibility?.({
        checkOpacity: true,
        checkVisibilityCSS: true,
      })
    ) {
      return false;
    }
    const range = document.createRange();
    range.setStart(node, start);
    range.setEnd(node, start + 1);
    const rect = range.getBoundingClientRect();
    return (
      Math.max(rect.left, clip.left) < Math.min(rect.right, clip.right) &&
      Math.max(rect.top, clip.top) < Math.min(rect.bottom, clip.bottom)
    );
  }

  /** @param {Element} preview */
  function observePreview(preview) {
    if (
      finished ||
      cutoff !== Infinity ||
      preview.hasAttribute("data-page-ssr-slide")
    ) {
      return;
    }
    if (!preview.isConnected) {
      frameResult = "detached";
      return;
    }
    // Element Timing can lose its element after the editor replaces the preview.
    // The renderer marks only nonempty blocks. Retain one bit of evidence when
    // none of those blocks can report a placeholder. Never retain the DOM.
    insertedAt = performance.now();
    if (
      observer &&
      typeof WeakRef === "function" &&
      preview.querySelector(bodySelector)
    ) {
      previewRoot = new WeakRef(preview);
    }
    onlyBodyBlocks =
      !!previewRoot &&
      !preview.querySelector(
        \`$\{bodySelector} [role="status"], [role="status"] $\{bodySelector}, $\{bodySelector}[role="status"]\`,
      );
    if (typeof IntersectionObserver === "undefined") {
      frameResult = "unavailable";
      return;
    }
    // One sample after insertion. Entry time belongs to a rendering update,
    // even if JS delays delivery. It is not a browser-reported paint.
    try {
      frames = new IntersectionObserver((entries) => {
        frames?.disconnect();
        frames = undefined;
        if (finished) {
          return;
        }
        if (document.visibilityState !== "visible" || !preview.isConnected) {
          frameResult = preview.isConnected ? "hidden" : "detached";
          return;
        }
        const entry = entries.find(
          ({ isIntersecting, time, target, intersectionRect }) =>
            isIntersecting &&
            time < cutoff &&
            intersectionRect.width > 0 &&
            intersectionRect.height > 0 &&
            preview.contains(target) &&
            hasBodyText(target, intersectionRect),
        );
        frameResult = entry ? "intersected" : "unconfirmed";
        if (entry) {
          // A rendering update in progress can have started before insertion.
          frameMs = Math.max(insertedAt, entry.time);
          // Leave the native collector's drain and hydration yield unchanged.
          if (!observer) {
            finish();
          }
        }
      });
      // Observe the text blocks themselves so scroll containers clip each sample.
      const blocks = preview.querySelectorAll(bodySelector);
      frameResult = blocks.length ? "pending" : "no_tag";
      for (let i = 0; i < Math.min(blocks.length, 16); i++) {
        frames.observe(blocks[i]);
      }
    } catch {
      frameResult = "unavailable";
      frames?.disconnect();
      frames = undefined;
    }
  }

  /** @typedef {PerformanceEntry & { element?: Element | null, renderTime?: number, identifier?: string, intersectionRect?: { width: number, height: number } }} PaintEntry */

  /** @param {PaintEntry} entry @returns {number | NonNullable<typeof rejection>} */
  function visibleRenderTime(entry) {
    const time = entry.renderTime;
    if (time == null || !Number.isFinite(time) || time <= 0) {
      return "invalid_render";
    }
    if (time >= cutoff) {
      return "after_cutoff";
    }
    const rect = entry.intersectionRect;
    if (
      !rect ||
      !Number.isFinite(rect.width) ||
      !Number.isFinite(rect.height) ||
      rect.width <= 0 ||
      rect.height <= 0
    ) {
      return "empty_rect";
    }
    return time;
  }

  /** @param {NonNullable<typeof rejection>} reason */
  function reject(reason) {
    if (!finished) {
      nativeMiss = "rejected";
      rejection = rejection ?? reason;
    }
  }

  /** @param {PaintEntry} entry @param {number} time */
  function authoredPreview(entry, time) {
    if (entry.element) {
      return hasBodyText(entry.element);
    }
    return (
      onlyBodyBlocks && !previewRoot?.deref()?.isConnected && time >= insertedAt
    );
  }

  /** @param {PaintEntry} entry */
  function pageRenderTime(entry) {
    if (entry.identifier !== "codex-page-ssr-content") {
      return;
    }
    if (
      previewRoot &&
      entry.element &&
      !previewRoot.deref()?.contains(entry.element)
    ) {
      return;
    }
    const time = visibleRenderTime(entry);
    if (typeof time !== "number") {
      reject(time);
      return;
    }
    if (directPage && !authoredPreview(entry, time)) {
      sawEntry = true;
      reject(entry.element ? "no_body_text" : "missing_element");
      return;
    }
    return time;
  }

  /** @param {Array<PaintEntry>} entries @param {number} deliveredAt */
  function collectLate(entries, deliveredAt) {
    for (const entry of entries) {
      const time = pageRenderTime(entry);
      if (time != null && (!late || time < late.late_native_render_ms)) {
        late = {
          late_native_render_ms: time,
          late_native_callback_ms: deliveredAt,
        };
      }
    }
    if (late) {
      disconnect();
    }
  }

  /** @param {Array<PaintEntry>} entries @param {number} [deliveredAt] */
  function collect(entries, deliveredAt) {
    if (finished) {
      if (
        observer &&
        deliveredAt != null &&
        document.visibilityState === "visible"
      ) {
        collectLate(entries, deliveredAt);
      }
      return;
    }
    for (const entry of entries) {
      if (earliest != null && (entry.renderTime ?? Infinity) >= earliest) {
        continue;
      }
      const isSheet = entry.identifier === "codex-sheet-ssr-content";
      const time = isSheet ? visibleRenderTime(entry) : pageRenderTime(entry);
      if (typeof time !== "number") {
        continue;
      }
      sawEntry = true;
      earliest = time;
      sheet = isSheet;
      // Hydration can detach the grid before the saved read settles. Keep only
      // the revision of a visible cell, never the cell or its contents.
      sheetRevision = isSheet
        ? (entry.element
            ?.closest("[data-sheet-ssr-grid]")
            ?.getAttribute("data-sheet-ssr-grid") ?? undefined)
        : undefined;
      // takeRecords() observes an entry without a callback delivery.
      callbackMs = deliveredAt;
      startDrain();
    }
  }

  function startDrain() {
    if (!finished && drainTimeout === undefined) {
      // Delivery can lag paint. Later signals must not extend this window.
      drainTimeout = window.setTimeout(() => finish(true), 100);
    }
  }

  function drain() {
    try {
      if (observer) {
        collect(observer.takeRecords());
      }
    } catch {
      nativeMiss = "observer_error";
    }
  }

  function finish(allowLate = false) {
    if (finished) {
      disconnect();
      return earliest != null && earliest < cutoff ? earliest : null;
    }
    drain();
    finished = true;
    if (frameResult === "pending") {
      frameResult = "ended";
    }
    frames?.disconnect();
    frames = undefined;
    window.clearTimeout(timeout);
    window.clearTimeout(drainTimeout);
    const value = earliest != null && earliest < cutoff ? earliest : null;
    resolveResult(value);
    // Only the initial text preview can report a missed pre-cutoff paint.
    // Keep the promise, frame estimate and primary timing frozen.
    if (
      allowLate &&
      value == null &&
      previewRoot &&
      observer &&
      cutoff !== Infinity &&
      document.visibilityState === "visible"
    ) {
      timeout = window.setTimeout(disconnect, 1000);
    } else {
      disconnect();
    }
    return value;
  }

  function disconnect() {
    try {
      observer?.disconnect();
    } catch {
      // Still release the collector's timers, listeners and result.
    }
    observer = undefined;
    window.clearTimeout(timeout);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    window.removeEventListener("pagehide", onPageHide);
  }

  function onPageHide() {
    cutoff = Math.min(cutoff, performance.now());
    finish();
  }

  function onVisibilityChange() {
    if (document.visibilityState === "hidden") {
      onPageHide();
    }
  }

  window.__codexPageSsrPaint = {
    result,
    get coverage() {
      /** @type {NonNullable<import("./early-paint").PageSsrPaint["coverage"]>["native_result"]} */
      let native_result = nativeMiss ?? "no_entry";
      if (earliest != null && earliest < cutoff) {
        native_result = "native";
      } else if (!finished && observer) {
        native_result = "pending";
      }
      return {
        native_result,
        ...(native_result === "rejected" && {
          native_rejection_reason: rejection,
        }),
        ...late,
        frame_result:
          frameMs !== undefined && frameMs >= cutoff
            ? "unconfirmed"
            : frameResult,
      };
    },
    get sheet() {
      return sheet;
    },
    get sheetRevision() {
      return earliest != null && earliest < cutoff ? sheetRevision : undefined;
    },
    get timings() {
      return earliest != null && earliest < cutoff
        ? { native_render_ms: earliest, native_callback_ms: callbackMs }
        : undefined;
    },
    ...(directPage && { observePreview, hasBodyText }),
    get frameMs() {
      return frameMs !== undefined && frameMs < cutoff ? frameMs : undefined;
    },
    get pending() {
      return !finished && !!observer && !sawEntry;
    },
    finish() {
      cutoff = Math.min(cutoff, performance.now());
      return finish();
    },
    /** @param {number} atMs */
    seal(atMs) {
      // Match the owner's epoch clock after a fallback's relative-time round trip.
      if (
        finished ||
        !Number.isFinite(atMs) ||
        atMs < 0 ||
        performance.timeOrigin + atMs >
          performance.timeOrigin + performance.now()
      ) {
        return;
      }
      cutoff = Math.min(cutoff, atMs);
      if (!sheet && earliest != null && earliest >= cutoff) {
        reject("after_cutoff");
      }
      // React's ref cleanup is the last chance to verify mixed text and
      // placeholder blocks before Chromium clears their element references.
      if (previewRoot) {
        drain();
      }
      startDrain();
    },
  };

  function start() {
    try {
      if (document.visibilityState === "hidden") {
        nativeMiss = "hidden_at_start";
        finish();
        return;
      }
      if (
        typeof PerformanceObserver !== "undefined" &&
        PerformanceObserver.supportedEntryTypes?.includes("element")
      ) {
        observer = new PerformanceObserver((list) => {
          const deliveredAt = performance.now();
          collect(list.getEntries(), deliveredAt);
        });
        observer.observe({ type: "element", buffered: true });
      } else {
        nativeMiss = "unsupported";
        if (!directPage || typeof IntersectionObserver === "undefined") {
          finish();
          return;
        }
      }
      document.addEventListener("visibilitychange", onVisibilityChange);
      window.addEventListener("pagehide", onPageHide);
      timeout = window.setTimeout(finish, 60_000);
    } catch {
      nativeMiss = "observer_error";
      finish();
    }
  }
  start();
})();
`,r=`// Inlined as raw JavaScript before streamed markup arrives, alongside early-paint-init.js.
// Waiting for the React bundle would delay the first visible cells.
(() => {
  const tag = "codex-sheet-grid";
  if (customElements.get(tag)) {
    return;
  }

  // The Sheet grid and browser entry can arrive in either order.
  /** @type {(resume?: () => void) => void} */
  let signalGrid = () => {};
  /** @type {Promise<void> | undefined} */
  let loadingFont;
  window.__codexInitialSheetGrid = new Promise((resolve) => {
    signalGrid = resolve;
  });

  // Hydration may replace the cover. Keep its one live table only for a
  // replacement in the same scroller with identical source and revision.
  /** @typedef {NonNullable<ReturnType<typeof project>> & {expiry?: number}} SheetGrid */
  /** @type {WeakMap<Element, SheetGrid>} */
  const removed = new WeakMap();
  // Keep the inert source intact so a second mount can reuse the table.
  /** @type {WeakMap<Element, {height: number; lineHeight: number}>} */
  const labels = new WeakMap();

  customElements.define(
    tag,
    class extends HTMLElement {
      /** @type {(() => void) | undefined} */
      cleanup;

      async connectedCallback() {
        const template = this.previousElementSibling;
        if (!(template instanceof HTMLTemplateElement)) {
          return;
        }
        const source = template.content.querySelector("table");
        const viewport = this.closest("[data-page-ssr-scroll]");
        if (
          !viewport ||
          source?.localName !== "table" ||
          !this.parentElement?.dataset.sheetSsrGrid
        ) {
          return;
        }
        const revision = this.parentElement.dataset.sheetSsrGrid;
        source.toggleAttribute(
          "data-editing-toolbar",
          !!this.closest("[data-editing-toolbar]"),
        );
        // Reattach the measured table before probing fonts. Startup gets
        // only one signal, so a second font request could wait forever.
        const previous = removed.get(viewport);
        if (previous) {
          clearTimeout(previous.expiry);
          removed.delete(viewport);
          if (
            previous.revision === revision &&
            previous.source.isEqualNode(source)
          ) {
            this.mountGrid(template, viewport, previous);
            return;
          }
        }
        const layoutFonts = wrappedCellFonts(source);
        if (!layoutFonts) {
          return;
        }
        // The editor loads Carlito even on platforms without it installed.
        // A fallback line break would change every click below this row.
        if (needsCarlito(layoutFonts)) {
          loadingFont =
            loadingFont ?? new Promise((resolve) => signalGrid(resolve));
          await loadingFont;
          if (
            !this.canResume(template, viewport, revision) ||
            missingTypeface("16px Carlito")
          ) {
            return;
          }
        }
        // Warm the editor independently. Only the preview needs to wait for
        // its bundled faces before measuring and painting the first cells.
        const styles = cellStyles(source);
        const fonts = loadCellFonts(
          source,
          viewport,
          this.parentElement,
          layoutFonts,
          styles,
        );
        if (fonts) {
          signalGrid();
          await fonts;
          if (!this.canResume(template, viewport, revision)) {
            return;
          }
        }
        const grid = project(source, revision, styles);
        if (!grid) {
          return;
        }
        signalGrid();
        this.mountGrid(template, viewport, grid);
      }
      /** @param {HTMLTemplateElement} template @param {Element} viewport @param {SheetGrid} grid */
      mountGrid(template, viewport, grid) {
        const tabs = template.content.querySelector("ul[data-sheet-tabs]");
        this.replaceChildren(grid.table);
        if (grid.connectors) {
          this.style.position = "relative";
          this.append(grid.connectors);
        }
        if (tabs) {
          this.append(document.importNode(tabs, true));
        }
        this.style.display = "block";
        this.style.width = grid.width + "px";
        this.style.minHeight = grid.height + "px";
        const fit = () => {
          // A React stream segment is hidden until inserted into the live cover.
          if (!viewport.clientWidth || !viewport.clientHeight) {
            return;
          }
          const region = this.parentElement;
          const bars = region.previousElementSibling?.offsetHeight ?? 0;
          const status = region.nextElementSibling?.offsetHeight ?? 0;
          const footer = tabs ? this.lastElementChild : null;
          if (footer) {
            footer.style.width = viewport.clientWidth + "px";
          }
          grid.fit(
            viewport.clientWidth + viewport.scrollLeft,
            viewport.clientHeight + viewport.scrollTop - bars - status,
          );
        };
        const observer = new ResizeObserver(fit);
        observer.observe(viewport);
        viewport.addEventListener("scroll", fit, { passive: true });
        fit();
        this.cleanup = () => {
          observer.disconnect();
          viewport.removeEventListener("scroll", fit);
          // React can remove and restore the cover in separate commits.
          if (!viewport.isConnected) {
            return;
          }
          removed.set(viewport, grid);
          grid.expiry = setTimeout(() => {
            if (removed.get(viewport) === grid) {
              removed.delete(viewport);
            }
          }, 500);
        };
      }
      /** @param {HTMLTemplateElement} template @param {Element} viewport @param {string} revision */
      canResume(template, viewport, revision) {
        return (
          this.isConnected &&
          !this.cleanup &&
          this.previousElementSibling === template &&
          this.parentElement?.dataset.sheetSsrGrid === revision &&
          this.closest("[data-page-ssr-scroll]") === viewport
        );
      }
      disconnectedCallback() {
        this.cleanup?.();
        this.cleanup = undefined;
      }
    },
  );

  /** @param {HTMLTableRowElement} row @param {boolean} editing */
  function rowHeight(row, editing) {
    return editing && row.dataset.editorHeight
      ? Number(row.dataset.editorHeight)
      : parseFloat(row.style.height);
  }

  /** @param {HTMLTableElement} source */
  function wrappedCellFonts(source) {
    /** @type {Set<string>} */
    const layoutFonts = new Set();
    for (const cell of source.querySelectorAll("td[data-m]")) {
      try {
        layoutFonts.add(
          parseLabelMetrics(cell.getAttribute("data-m") ?? "")[0],
        );
      } catch {
        return;
      }
    }
    return layoutFonts;
  }

  /** @param {Set<string>} fonts */
  function needsCarlito(fonts) {
    return (
      fonts.size > 0 &&
      missingTypeface("16px Carlito") &&
      [...fonts].some((font) => missingTypeface(font.split(",")[0]))
    );
  }

  /** @param {HTMLTableElement} source */
  function cellStyles(source) {
    /** @type {Map<string, HTMLTableCellElement>} */
    const styles = new Map();
    for (const cell of source.querySelectorAll("td[data-s][style]")) {
      if (cell instanceof HTMLTableCellElement && cell.dataset.s != null) {
        styles.set(cell.dataset.s, cell);
      }
    }
    return styles;
  }

  /** @param {HTMLTableElement} source @param {Element} viewport @param {HTMLElement} region @param {Set<string>} fonts @param {Map<string, HTMLTableCellElement>} styles */
  function loadCellFonts(source, viewport, region, fonts, styles) {
    if (!document.fonts?.load) {
      return;
    }
    if (source.dataset.sheetFont) {
      fonts.add(source.dataset.sheetFont);
    }
    // Only wait for display fonts in the first viewport. The template can
    // arrive in a hidden stream segment, before the scroller has a size.
    const bottom =
      (viewport.clientHeight || window.innerHeight) +
      viewport.scrollTop -
      (region.previousElementSibling?.offsetHeight ?? 0) -
      (region.nextElementSibling?.offsetHeight ?? 0);
    const right =
      (viewport.clientWidth || window.innerWidth) + viewport.scrollLeft;
    const widths = columnWidths(
      Array.from(source.querySelectorAll("col")),
      columnScale(source),
    );
    // A style definition can be offscreen even when another cell uses it here.
    const editing = source.hasAttribute("data-editing-toolbar");
    let top = 20;
    for (const row of source.tBodies[0].rows) {
      if (top >= bottom) {
        break;
      }
      top += rowHeight(row, editing);
      collectRowFonts(row, right, widths, fonts, styles);
    }
    return loadFonts(fonts);
  }

  /** @param {HTMLTableRowElement} row @param {number} right @param {number[]} widths @param {Set<string>} fonts @param {Map<string, HTMLTableCellElement>} styles */
  function collectRowFonts(row, right, widths, fonts, styles) {
    let left = 0;
    let column = 0;
    for (const cell of row.cells) {
      if (left >= right) {
        break;
      }
      const style =
        cell.dataset.s == null ? cell.style : styles.get(cell.dataset.s)?.style;
      if (style?.fontFamily && cell.textContent?.trim()) {
        fonts.add(
          [style.fontStyle, style.fontWeight, "16px", style.fontFamily]
            .join(" ")
            .trim(),
        );
      }
      for (let i = 0; i < cell.colSpan; i++) {
        left += widths[column++];
      }
    }
  }

  /** @param {Set<string>} fonts */
  function loadFonts(fonts) {
    // FontFaceSet.load requests every face in a stack. When the requested
    // family is bundled, the editor can load its own fallbacks later.
    /** @type {Set<string>} */
    const pending = new Set();
    for (const font of fonts) {
      const primary = font.split(",")[0];
      if (!document.fonts.check(primary)) {
        pending.add(primary);
      } else if (
        primary !== font &&
        !document.fonts.check(font) &&
        missingTypeface(primary)
      ) {
        pending.add(font);
      }
    }
    if (pending.size) {
      return Promise.allSettled(
        Array.from(pending, (font) => document.fonts.load(font)),
      );
    }
  }

  // FontFaceSet.check also returns true for a missing system font.
  // Two different generic fallbacks reveal when neither probe is using
  // the requested family. Only server-approved font stacks reach canvas.
  /** @param {OffscreenCanvasRenderingContext2D} ctx @param {string} prefix */
  function hasTypeface(ctx, prefix) {
    const sample = "01Wim8";
    ctx.font = prefix + "monospace";
    const mono = ctx.measureText(sample).width;
    ctx.font = prefix + "serif";
    return ctx.measureText(sample).width === mono;
  }

  /** @param {string} font */
  function missingTypeface(font) {
    if (!document.fonts) {
      return false;
    }
    try {
      const ctx = new OffscreenCanvas(1, 1).getContext("2d");
      return !!ctx && !hasTypeface(ctx, font + ", ");
    } catch {
      return false;
    }
  }

  // Match Granola's whole-pixel width of the widest digit. The server has
  // no browser fonts. A single measurement per table avoids drift across
  // columns without waiting for fonts or starting the editor.
  /** @param {HTMLTableElement} source */
  function columnScale(source) {
    const unit = Number(source.dataset.sheetUnit);
    const font = source.dataset.sheetFont;
    if (!font || !unit) {
      return 1;
    }
    try {
      const ctx = new OffscreenCanvas(1, 1).getContext("2d");
      if (!ctx) {
        return 1;
      }
      const fallback = font.indexOf("Carlito,");
      if (fallback >= 0 && !hasTypeface(ctx, font.slice(0, fallback))) {
        // Use the width of the editor's bundled Carlito until that face
        // loads. A platform fallback can be a whole pixel wider per digit.
        return 1;
      }
      ctx.font = font;
      let widest = 0;
      for (const digit of "0123456789") {
        widest = Math.max(widest, ctx.measureText(digit).width);
      }
      return widest > 0 ? Math.ceil(widest) / unit : 1;
    } catch {
      // Canvas measurement may be disabled. Keep the worker's estimate.
      return 1;
    }
  }

  /** @param {HTMLTableColElement[]} columns @param {number} scale @param {boolean} [snap] */
  function columnWidths(columns, scale, snap = true) {
    let total = 0;
    let edge = 0;
    return columns.map((column, index) => {
      const width = parseFloat(column.style.width);
      if (index === 0) {
        return width; // The row numbers have a fixed gutter.
      }
      total = column.dataset.edge ? Number(column.dataset.edge) : total + width;
      const next = snap ? Math.round(total * scale) : total * scale;
      const size = next - edge;
      edge = next;
      return size;
    });
  }

  /** @param {OffscreenCanvasRenderingContext2D} context @param {string} part */
  function glyphAdvances(context, part) {
    // Match Granola's glyph advances including kerning across each
    // adjacent pair. Splitting a long word must not discard that spacing.
    const letters = /^[ -~]+$/.test(part)
      ? Array.from(part)
      : Array.from(new Intl.Segmenter().segment(part), (item) => item.segment);
    const advances = new Float32Array(letters.length + 1);
    let total = 0,
      previousWidth = 0;
    for (const [i, char] of letters.entries()) {
      const size = context.measureText(char).width;
      const delta = i
        ? context.measureText(letters[i - 1] + char).width -
          (previousWidth + size)
        : 0;
      total += size + (Math.abs(delta) < 0.01 ? 0 : delta);
      advances[i + 1] = total;
      previousWidth = size;
    }
    return advances;
  }

  /** @param {OffscreenCanvasRenderingContext2D} context @param {string} text @param {number} width */
  function wrappedLines(context, text, width) {
    if (/[\\t\\f]|__docxBreak:rendered__/.test(text)) {
      return Infinity;
    }
    let count = 1,
      used = 0;
    for (const part of text.split(/(\\r\\n|[\\r\\n]|[^\\S\\r\\n]+)/)) {
      if (!part) {
        continue;
      }
      if (/^[\\r\\n]/.test(part)) {
        count++;
        used = 0;
        continue;
      }
      const advances = glyphAdvances(context, part);
      const remaining = width - used;
      if (remaining <= 0 || startsNewLine(part, used, advances, remaining)) {
        count++;
        used = 0;
      }
      // A separator may finish the preceding line while any room remains.
      for (let j = 0; j + 1 < advances.length; j++) {
        const size = advances[j + 1] - advances[j];
        if (j > 0 && used + size > width) {
          count++;
          used = 0;
        }
        used += size;
      }
    }
    return count;
  }

  /** @param {string} part @param {number} used @param {Float32Array} advances @param {number} remaining */
  function startsNewLine(part, used, advances, remaining) {
    return used > 0 && part.trim() && advances[advances.length - 1] > remaining;
  }

  /** @param {OffscreenCanvasRenderingContext2D} context @param {number[]} widths @param {HTMLTableRowElement} row @param {number} initialHeight */
  function captionHeight(context, widths, row, initialHeight) {
    let height = initialHeight;
    for (const cell of row.querySelectorAll("td[data-caption]")) {
      const width = widths[Number(cell.getAttribute("data-caption"))];
      const available = width - (width >= 66 ? 31 : 10);
      const slot = available - (available >= 39 ? 26 : 6);
      if (slot < 13) {
        continue;
      }
      context.font = "13px system-ui";
      const lines = wrappedLines(context, cell.textContent ?? "", slot);
      height = Math.max(height, 2 * (lines * 16 + 4));
      if (height > 1024) {
        return Infinity;
      }
    }
    return height;
  }

  /** @typedef {[string, number, number]} LabelMetrics */
  /** @param {string} value @returns {LabelMetrics} */
  function parseLabelMetrics(value) {
    const values = /** @type {unknown} */ (JSON.parse(value));
    if (
      !Array.isArray(values) ||
      typeof values[0] !== "string" ||
      typeof values[1] !== "number" ||
      typeof values[2] !== "number"
    ) {
      throw new Error("Invalid sheet label metrics");
    }
    return [values[0], values[1], values[2]];
  }

  /** @param {OffscreenCanvasRenderingContext2D} context @param {number[]} widths @param {HTMLTableCellElement} cell @param {number} rowHeight @param {Map<string, LabelMetrics>} metrics */
  function labelHeight(context, widths, cell, rowHeight, metrics) {
    const key = cell.dataset.w;
    if (key == null) {
      return rowHeight;
    }
    if (cell.dataset.m) {
      metrics.set(key, parseLabelMetrics(cell.dataset.m));
    }
    const record = metrics.get(key);
    if (!record) {
      return Infinity;
    }
    const [font, lineHeight, padding] = record;
    context.font = font;
    let width = 0;
    const start = Number(cell.dataset.c);
    for (let c = start; c < start + cell.colSpan; c++) {
      width += widths[c];
    }
    if (![width, lineHeight, padding].every(Number.isFinite)) {
      return Infinity;
    }
    const samples = cell.dataset.fit?.split("|") ?? [cell.textContent ?? ""];
    const available = Math.max(1, width - 2 * padding);
    const lines = Math.max(
      ...samples.map((label) => wrappedLines(context, label, available)),
    );
    const height = lines * lineHeight;
    // A formula sample bounds possible heights. Only saved text can grow a row.
    const grow = cell.hasAttribute("data-grow") && cell.dataset.fit == null;
    if (height > rowHeight + 0.5 && (!grow || height > 1024)) {
      return Infinity;
    }
    // The editor measures wrapped text for auto-height, but paints the chip
    // itself on a single line, even in a tall row.
    if (grow && lines > 1 && !cell.hasAttribute("data-chip")) {
      labels.set(cell, { height, lineHeight });
    }
    if (height > rowHeight + 0.5) {
      return height;
    }
    return rowHeight;
  }

  // Do not expose hit targets when the browser cannot verify a wrapped label.
  /** @param {number[]} widths @param {HTMLTableRowElement[]} rows @param {number[]} heights @param {boolean} editing */
  function fitLabels(widths, rows, heights, editing) {
    try {
      const context = new OffscreenCanvas(1, 1).getContext("2d");
      if (!context) {
        return false;
      }
      /** @type {Map<string, LabelMetrics>} */
      const metrics = new Map();
      for (const [r, row] of rows.entries()) {
        let height = heights[r];
        if (editing) {
          height = captionHeight(context, widths, row, height);
        }
        for (const cell of row.cells) {
          height = labelHeight(context, widths, cell, height, metrics);
        }
        if (!Number.isFinite(height) || height > 1024) {
          return false;
        }
        heights[r] = height;
      }
      return true;
    } catch {
      return false;
    }
  }

  // The server sends numeric anchors and allowlisted stroke colors only.
  // Use the same scaled edges as the cells. Never parse workbook markup.
  /** @param {string} value @param {number[]} widths @param {number[]} heights */
  function drawConnectors(value, widths, heights) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.style.cssText =
      "position:absolute;top:0;left:0;pointer-events:none;overflow:hidden";
    svg.setAttribute("aria-hidden", "true");
    /** @param {number[]} sizes @param {number} start */
    function edges(sizes, start) {
      const offsets = [start];
      let current = start;
      for (const size of sizes) {
        current += size;
        offsets.push(current);
      }
      return offsets;
    }
    const xs = edges(widths.slice(1), 40),
      ys = edges(heights, 20);
    svg.setAttribute("width", String(xs[xs.length - 1]));
    svg.setAttribute("height", String(ys[ys.length - 1]));
    /** @type {{ from: number[], to: number[], ink: string, flip: boolean, width: number }[]} */
    const connectors = JSON.parse(value);
    for (const { from, to, ink, flip, width } of connectors) {
      if (from[0] >= xs.length - 1 || from[1] >= ys.length - 1) {
        continue;
      }
      if (
        to[0] >= xs.length ||
        to[1] >= ys.length ||
        !/^(?:#[\\da-f]{6}|rgba\\(\\d+,\\d+,\\d+,[.\\d]+\\))$/i.test(ink)
      ) {
        return;
      }
      const line = document.createElementNS(ns, "line");
      // Match Granola's one-pixel minimum even when a saved offset
      // reaches into the next row or column after font substitution.
      const left = xs[from[0]] + from[2],
        top = ys[from[1]] + from[3];
      const right = Math.max(left + 1, xs[to[0]] + to[2]);
      const bottom = Math.max(top + 1, ys[to[1]] + to[3]);
      line.setAttribute("x1", String(left));
      line.setAttribute("x2", String(right));
      line.setAttribute("y1", String(flip ? bottom : top));
      line.setAttribute("y2", String(flip ? top : bottom));
      line.setAttribute("stroke", ink);
      line.setAttribute("stroke-width", String(width));
      svg.append(line);
    }
    return svg;
  }

  // Source cells are in an inert template, escaped and byte-limited by the
  // snapshot worker. Attach only whole rows/columns intersecting the view.
  /** @param {HTMLTableElement} source @param {string} revision @param {Map<string, HTMLTableCellElement>} styles */
  function project(source, revision, styles) {
    const table = document.importNode(source, false);
    const cols = table.appendChild(document.createElement("colgroup"));
    const head = table.createTHead().insertRow();
    const body = table.createTBody();
    const columns = Array.from(source.querySelectorAll("col"));
    const scale = columnScale(source);
    const widths = columnWidths(columns, scale);
    const rows = Array.from(source.tBodies[0].rows);
    // Include the right edge of every merged heading on the first fit.
    const minColumns = Number(source.dataset.sheetMinColumns ?? 2);
    const editing = source.hasAttribute("data-editing-toolbar");
    const heights = rows.map((row) => rowHeight(row, editing));
    // The editor measures text before rounding column edges for paint.
    if (
      source.querySelector("td[data-w],td[data-caption]") &&
      !fitLabels(columnWidths(columns, scale, false), rows, heights, editing)
    ) {
      return;
    }
    let connectors;
    if (source.dataset.sheetLines) {
      try {
        connectors = drawConnectors(source.dataset.sheetLines, widths, heights);
        if (!connectors) {
          return;
        }
      } catch {
        return;
      }
    }
    /** @type {HTMLTableCellElement[]} */
    const numbers = [];
    let width = 0;
    let height = 20; // Column headers.
    let count = 0;
    let visible = 0;
    let minRows = 1;
    return {
      source,
      revision,
      table,
      connectors,
      width: widths.reduce((sum, size) => sum + size, 0),
      height: heights.reduce((sum, size) => sum + size, height),
      /** @param {number} right @param {number} bottom */
      fit(right, bottom) {
        const from = count;
        while (
          count < columns.length &&
          (width < right || count < minColumns)
        ) {
          const col = document.importNode(columns[count], false);
          col.style.width = widths[count] + "px";
          width += widths[count];
          cols.append(col);
          head.append(source.tHead.rows[0].cells[count].cloneNode(true));
          count++;
        }
        if (count !== from) {
          table.style.width = width + "px";
          for (let r = 0; r < visible; r++) {
            appendCells(
              body.rows[r],
              rows[r],
              from,
              count,
              numbers,
              styles,
              widths,
            );
          }
        }
        while (
          visible < rows.length &&
          (height < bottom || visible < minRows)
        ) {
          const row = document.importNode(rows[visible], false);
          if (heights[visible] !== parseFloat(row.style.height)) {
            row.style.height = heights[visible] + "px";
          }
          appendCells(row, rows[visible], 0, count, numbers, styles, widths);
          // Mount all rows in a merge together so its text stays in place.
          minRows = Math.max(minRows, Number(row.dataset.sheetThrough ?? 0));
          body.append(row);
          height += heights[visible++];
        }
        // Batch measurements after mounting. A clipped sign or digit changes the value.
        const overflow = numbers.filter(
          (cell) => cell.scrollWidth > cell.clientWidth,
        );
        numbers.length = 0;
        // Give a complete number a chance to fit before masking it. Never
        // truncate a sign or a digit. Batch writes before the second read.
        const sizes = overflow.map(
          (cell) =>
            Math.floor(
              (10 *
                (parseFloat(cell.style.fontSize) || 13) *
                (cell.clientWidth - 5)) /
                (cell.scrollWidth - 4),
            ) / 10,
        );
        overflow.forEach((cell, index) => {
          if (sizes[index] >= 8) {
            cell.style.fontSize = Math.max(sizes[index], 10) + "px";
            if (sizes[index] < 10) {
              cell.style.letterSpacing = "-0.55px";
            }
          }
        });
        const clipped = overflow.filter(
          (cell) => cell.scrollWidth > cell.clientWidth,
        );
        for (const cell of clipped) {
          cell.removeAttribute("elementtiming");
          cell.textContent = "###";
        }
      },
    };
  }
  /** @param {HTMLTableRowElement} row @param {HTMLTableRowElement} original @param {number} from @param {number} end @param {HTMLTableCellElement[]} numbers @param {Map<string, HTMLTableCellElement>} styles @param {number[]} widths */
  function appendCells(row, original, from, end, numbers, styles, widths) {
    for (let c = from; c < end && row.cells.length < original.cells.length;) {
      const source = original.cells[row.cells.length];
      const cell = document.importNode(source, true);
      const label = labels.get(source);
      if (label) {
        const content = document.createElement("div");
        content.textContent = cell.textContent;
        content.style.whiteSpace = "pre-wrap";
        content.style.overflowWrap = "anywhere";
        content.style.overflow = "hidden";
        content.style.maxHeight = label.height - 1 + "px";
        content.style.lineHeight = label.lineHeight + "px";
        cell.replaceChildren(content);
      }
      if (cell.hasAttribute("data-p")) {
        cell.setAttribute("data-sheet-pending", "");
        cell.setAttribute("aria-hidden", "true");
        cell.style.visibility = "hidden";
      }
      const style =
        cell.dataset.s == null
          ? undefined
          : styles.get(cell.dataset.s)?.getAttribute("style");
      if (style) {
        cell.setAttribute("style", style);
      }
      if (cell.dataset.spill) {
        const [start, stop] = cell.dataset.spill.split(":").map(Number);
        const extra = widths.slice(start, stop).reduce((a, b) => a + b, 0);
        const content = document.createElement("div");
        content.textContent = cell.textContent;
        content.style.maxWidth = "calc(100% + " + extra + "px)";
        cell.replaceChildren(content);
      }
      // Only mounted cells need timing markers. Keep them out of the byte budget.
      if (
        c > 0 &&
        !cell.hasAttribute("data-sheet-pending") &&
        cell.textContent?.trim()
      ) {
        cell.setAttribute("elementtiming", "codex-sheet-ssr-content");
      }
      if (cell.hasAttribute("data-numeric")) {
        numbers.push(cell);
      }
      row.append(cell);
      c += cell.colSpan;
    }
  }
})();
`,o=`// Include the paint collector's Window declaration in this classic inline script.
/** @import {} from "./early-paint" */
(() => {
  if (window.__codexPageSsrStream) {
    return;
  }

  /** @type {string | undefined} */
  let key;
  /** @type {HTMLElement | null | undefined} */
  let owner;
  /** @type {Element | undefined} */
  let target;
  /** @type {Element | null | undefined} */
  let preview;
  /** @type {MutationObserver | undefined} */
  let observer;
  /** @type {number | undefined} */
  let timeout;
  /** @type {import("../../metrics/browser-ssr-preview").PreviewOutcome | undefined} */
  let outcome;
  /** @type {import("../../metrics/browser-ssr-preview").StreamArtifactClass | undefined} */
  let artifactClass;
  /** @type {number | undefined} */
  let fragmentParsedMs;
  /** @type {number | undefined} */
  let outcomeObservedMs;
  let excludeTimings = false;
  let reported = false;
  /** @type {((outcome: import("../../metrics/browser-ssr-preview").PreviewOutcome, artifact: import("../../metrics/browser-ssr-preview").StreamArtifactClass) => void) | undefined} */
  let report;

  /** @param {MutationRecord[]} records */
  function collect(records) {
    if (!preview || !owner?.isConnected) {
      return;
    }
    for (const record of records) {
      if (record.target === owner && [...record.addedNodes].includes(preview)) {
        finish(owner.closest("[hidden]") ? "unknown" : "inserted");
        return;
      }
    }
  }

  /** @param {import("../../metrics/browser-ssr-preview").PreviewOutcome} value */
  function finish(value) {
    if (outcome || key === undefined) {
      return;
    }
    outcome = value;
    outcomeObservedMs = performance.now();
    if (preview && (value === "inserted" || value === "already_in_shell")) {
      window.__codexPageSsrPaint?.observePreview?.(preview);
    }
    observer?.disconnect();
    observer = undefined;
    owner = undefined;
    target = undefined;
    preview = undefined;
    publish();
  }

  function publish() {
    if (!outcome || !artifactClass) {
      return;
    }
    window.clearTimeout(timeout);
    window.removeEventListener("pagehide", end, true);
    if (!reported && report) {
      reported = true;
      report(outcome, artifactClass);
    }
  }

  function end() {
    if (observer) {
      collect(observer.takeRecords());
    }
    artifactClass = artifactClass ?? "unknown";
    finish("unknown");
    publish();
  }

  window.__codexPageSsrStream = {
    get timings() {
      // Empty and interrupted attempts can settle without a fragment.
      if (
        excludeTimings ||
        artifactClass === "non_page" ||
        (fragmentParsedMs === undefined && !outcome)
      ) {
        return undefined;
      }
      return {
        artifact_class: artifactClass ?? "unknown",
        outcome,
        outcome_observed_ms: outcomeObservedMs,
        fragment_parsed_ms: fragmentParsedMs,
        insertion_observed_ms:
          outcome === "inserted" ? outcomeObservedMs : undefined,
        shell_observed_ms:
          outcome === "already_in_shell" ? outcomeObservedMs : undefined,
      };
    },
    subscribe(callback) {
      report = callback;
      publish();
    },
    classify(value) {
      if (artifactClass != null || reported) {
        return;
      }
      artifactClass = value;
      if (value === "non_page") {
        finish("unknown");
      }
      publish();
    },
    mark(script) {
      if (!script || outcome) {
        return;
      }
      const markerKey = script.dataset.pageSsrBoundary;
      const stage = script.dataset.pageSsrStage;
      if (stage === "start" && key === undefined) {
        key = markerKey;
        owner = script.parentElement;
        timeout = window.setTimeout(end, 60_000);
        // Settle before the existing CES transport's normal-phase exit flush.
        window.addEventListener("pagehide", end, true);
        if (artifactClass === "non_page") {
          finish("unknown");
        }
        return;
      }
      if (key === undefined || markerKey !== key) {
        return;
      }
      if (stage === "empty") {
        return finish(
          owner?.isConnected && !owner.closest("[hidden]")
            ? "no_preview"
            : "unknown",
        );
      }
      if (stage === "fallback") {
        const candidate = script.previousElementSibling;
        // Discover this boundary's actual template. React IDs are not a contract.
        if (
          script.parentElement !== owner ||
          candidate?.tagName !== "TEMPLATE" ||
          !candidate.id ||
          document.getElementById(candidate.id) !== candidate
        ) {
          excludeTimings = true;
          return finish("unknown");
        }
        target = candidate;
        return;
      }
      if (stage !== "preview" || preview) {
        return;
      }
      preview = script.previousElementSibling;
      if (!preview?.hasAttribute("data-page-ssr-snapshot")) {
        excludeTimings = true;
        return finish("unknown");
      }
      artifactClass = "page";
      const text = !preview.matches(
        "[data-page-ssr-native], [data-page-ssr-slide]",
      );
      if (text) {
        fragmentParsedMs = performance.now();
      } else {
        excludeTimings = true;
      }
      // An outer stream may still discard a connected, hidden subtree.
      if (!owner?.isConnected || owner.closest("[hidden]")) {
        return finish("unknown");
      }
      if (!target) {
        return finish(
          script.parentElement === owner ? "already_in_shell" : "unknown",
        );
      }
      const current = document.getElementById(target.id);
      if (current !== target || target.parentElement !== owner) {
        return finish(current ? "unknown" : "arrived_missing_placeholder");
      }
      if (text && revealTextPreview(script.parentElement, target)) {
        return finish("inserted");
      }
      try {
        observer = new MutationObserver(collect);
        observer.observe(owner, { childList: true });
      } catch {
        finish("unknown");
      }
    },
  };

  /** @param {HTMLElement | null} segment @param {Element} placeholder */
  function revealTextPreview(segment, placeholder) {
    if (
      !segment?.matches("body > div[id][hidden]") ||
      segment.childNodes.length !== 2 ||
      !document.head.querySelector('link[data-page-ssr-style="paint-priority"]')
    ) {
      return false;
    }
    // The priority link loses its marker before hydration. Until then, show
    // the preview and its script in their own fallback. React will unwrap
    // the same segment on its batched reveal without a second copy of the Page.
    placeholder.after(segment);
    segment.hidden = false;
    segment.style.display = "contents";
    return true;
  }
})();
`;let i=`${o}
${a}`,s=`${i}
${r}`}),SHVZ:(function(e,t,n){var a=n.zO("nxxV",8),r=n.zO("HVsU",8);let o=(0,a.a.b)(async()=>{(0,r.a.d)("editor_import_started");let{PageEditorContent:e}=await Promise.all([n.e(680612),n.e(878089),n.e(403331),n.e(577284),n.e(736201),n.e(593424),n.e(602065),n.e(344106),n.e(505159),n.e(412512),n.e(405789),n.e(264022),n.e(425075),n.e(903884),n.e(518617),n.e(569553),n.e(528251),n.e(16696),n.e(536328),n.e(786722),n.e(562061),n.e(688089),n.e(886701),n.e(414749),n.e(929323),n.e(373265),n.e(502058),n.e(528687),n.e(353412),n.e(208463),n.e(577904),n.e(276722),n.e(341408),n.e(128956),n.e(140987),n.e(150862),n.e(943252),n.e(374470),n.e(298839),n.e(642409),n.e(813452),n.e(416836),n.e(539928),n.e(186143),n.e(105671),n.e(957388),n.e(561417),n.e(514341),n.e(171168),n.e(82647),n.e(820901),n.e(470814),n.e(664715),n.e(933966),n.e(777748),n.e(657712),n.e(481019),n.e(674790),n.e(267530),n.e(668336),n.e(389557),n.e(72412),n.e(900015),n.e(202321),n.e(717686),n.e(441902),n.e(41191),n.e(505288),n.e(911723),n.e(160449),n.e(175095)]).then(()=>n("Papm"));return(0,r.a.d)("editor_import_completed"),e}),i=(0,a.a.b)(async()=>(await Promise.all([n.e(680612),n.e(878089),n.e(403331),n.e(577284),n.e(736201),n.e(593424),n.e(602065),n.e(344106),n.e(505159),n.e(412512),n.e(405789),n.e(264022),n.e(425075),n.e(903884),n.e(518617),n.e(569553),n.e(528251),n.e(16696),n.e(536328),n.e(786722),n.e(562061),n.e(688089),n.e(886701),n.e(414749),n.e(929323),n.e(373265),n.e(502058),n.e(528687),n.e(353412),n.e(208463),n.e(577904),n.e(276722),n.e(341408),n.e(140987),n.e(943252),n.e(374470),n.e(576259),n.e(298839),n.e(642409),n.e(416836),n.e(13824),n.e(186143),n.e(105671),n.e(957388),n.e(561417),n.e(514341),n.e(171168),n.e(82647),n.e(38015),n.e(820901),n.e(664715),n.e(933966),n.e(777748),n.e(657712),n.e(634626),n.e(322148),n.e(481019),n.e(674790),n.e(761224),n.e(638311),n.e(686650)]).then(()=>n("RU9T"))).SitePage);function s(){o.prefetch().catch(()=>void 0)}function l(){Promise.all([Promise.all([n.e(680612),n.e(878089),n.e(403331),n.e(577284),n.e(736201),n.e(593424),n.e(602065),n.e(344106),n.e(505159),n.e(412512),n.e(405789),n.e(264022),n.e(425075),n.e(903884),n.e(518617),n.e(569553),n.e(418851),n.e(109308),n.e(399565),n.e(257798),n.e(528251),n.e(16696),n.e(536328),n.e(476710),n.e(651348),n.e(786722),n.e(562061),n.e(688089),n.e(886701),n.e(414749),n.e(929323),n.e(373265),n.e(404092),n.e(445917),n.e(502058),n.e(528687),n.e(540227),n.e(822680),n.e(353412),n.e(960130),n.e(208463),n.e(577904),n.e(276722),n.e(341408),n.e(140987),n.e(180031),n.e(943252),n.e(374470),n.e(576259),n.e(706627),n.e(298839),n.e(760771),n.e(358382),n.e(202265),n.e(642409),n.e(690706),n.e(416836),n.e(13824),n.e(426729),n.e(768489),n.e(186143),n.e(105671),n.e(957388),n.e(561417),n.e(514341),n.e(171168),n.e(82647),n.e(38015),n.e(820901),n.e(664715),n.e(986425),n.e(933966),n.e(938078),n.e(825094),n.e(777748),n.e(657712),n.e(634626),n.e(322148),n.e(481019),n.e(674790),n.e(267530),n.e(668336),n.e(761224),n.e(389557),n.e(638311),n.e(202321),n.e(441902),n.e(41191),n.e(505288),n.e(74678),n.e(39641)]).then(()=>n("nKDK")),Promise.all([n.e(680612),n.e(878089),n.e(403331),n.e(577284),n.e(736201),n.e(593424),n.e(602065),n.e(344106),n.e(505159),n.e(412512),n.e(405789),n.e(264022),n.e(425075),n.e(903884),n.e(518617),n.e(569553),n.e(16696),n.e(536328),n.e(786722),n.e(562061),n.e(688089),n.e(886701),n.e(414749),n.e(929323),n.e(373265),n.e(502058),n.e(528687),n.e(353412),n.e(208463),n.e(577904),n.e(276722),n.e(341408),n.e(140987),n.e(943252),n.e(374470),n.e(576259),n.e(298839),n.e(642409),n.e(416836),n.e(13824),n.e(105671),n.e(957388),n.e(561417),n.e(514341),n.e(171168),n.e(82647),n.e(38015),n.e(820901),n.e(664715),n.e(933966),n.e(777748),n.e(657712),n.e(634626),n.e(322148),n.e(481019),n.e(674790),n.e(761224),n.e(638311),n.e(250863)]).then(()=>n("CKUQ")).then(e=>{let{LazyPageArtifactEditor:t}=e;return t.prefetch()}),Promise.all([n.e(680612),n.e(878089),n.e(403331),n.e(577284),n.e(736201),n.e(593424),n.e(602065),n.e(344106),n.e(505159),n.e(412512),n.e(405789),n.e(264022),n.e(425075),n.e(903884),n.e(518617),n.e(569553),n.e(886701),n.e(128956),n.e(150862),n.e(82647),n.e(389557),n.e(900015),n.e(318868),n.e(981625),n.e(777643)]).then(()=>n("kaUd")),Promise.all([n.e(878089),n.e(577284),n.e(593424),n.e(602065),n.e(344106),n.e(505159),n.e(412512),n.e(405789),n.e(264022),n.e(425075),n.e(903884),n.e(518617),n.e(886701)]).then(()=>n("CG1L")).then(e=>{let{VisualizationDirectiveRenderer:t}=e;return t.prefetch()}),null!=window.electronBridge?Promise.all([Promise.all([n.e(680612),n.e(878089),n.e(403331),n.e(577284),n.e(736201),n.e(593424),n.e(602065),n.e(344106),n.e(505159),n.e(412512),n.e(405789),n.e(264022),n.e(425075),n.e(903884),n.e(518617),n.e(569553),n.e(886701),n.e(128956),n.e(150862),n.e(82647),n.e(389557),n.e(900015),n.e(318868),n.e(981625),n.e(858065)]).then(()=>n("W74U")),Promise.all([n.e(878089),n.e(403331),n.e(577284),n.e(736201),n.e(593424),n.e(602065),n.e(344106),n.e(505159),n.e(412512),n.e(405789),n.e(264022),n.e(425075),n.e(903884),n.e(518617),n.e(418851),n.e(109308),n.e(399565),n.e(257798),n.e(886701)]).then(()=>n("UbX4")).then(e=>{let{SharedVisualizationFramesGate:t}=e;return t.prefetch()})]):void 0]).catch(()=>void 0)}n.d(t,{a:()=>o,b:()=>i,c:()=>l,d:()=>s})}),zH1x:(function(e,t,n){class a extends Error{reason;constructor(e,t){super(`page_generation_${e}`,t),this.reason=e,this.name="PageGenerationError"}}class r extends a{conversationId;constructor(e){super("not-sent"),this.conversationId=e}}class o extends Error{constructor(){super("page_generation_task_uncertain"),this.name="PageGenerationTaskUncertainError"}}class i extends a{constructor(){super("changed")}}n.d(t,{a:()=>i,b:()=>a,c:()=>o,d:()=>r})}),Uv5D:(function(e,t,n){var a=n.zO("Zvb5",8),r=n.zO("dhWi",8);let o=(0,a.a.k)({id:"space.list.title",defaultMessage:"Space"}),i=(0,a.a.l)({search:{id:"space.directory.search",defaultMessage:"Search spaces"},noMatches:{id:"space.directory.noMatches",defaultMessage:"No matching spaces"}}),s={...(0,a.a.l)({pages:{id:"space.list.pagesTab",defaultMessage:"Pages"},presentations:{id:"space.home.slidesTitle",defaultMessage:"Slides"},spreadsheets:{id:"space.home.artifactTabs.sheets",defaultMessage:"Sheets"},sites:{id:"codex.space.sites.title",defaultMessage:"Sites"}}),images:r.a.a.images};n.d(t,{a:()=>"ChatGPT Space",b:()=>o,c:()=>i,d:()=>s})}),JHm9:(function(e,t,n){var a=n.zO("FHPz",8),r=n.zO("zH1x",8),o=n.zO("bXoo",8),i=n.zO("Nm3o",8),s=n.zO("WNtU",8);let l=null;function c(){if("u"<typeof window)return null;let e=new URLSearchParams(window.location.search),t=e.get("native_session"),n=/^\/mobile-page\/([^/]+)$/.exec(window.location.pathname)?.[1];if("1"!==e.get("mobile_embed")||null==t||null==n||n!==o.a.j&&!a.a.a.test(n))return null;if(null!=l&&(l.pageId!==n||l.hostSessionId!==t)&&(l.close(),l=null),null==l){let e=(0,s.a.a)(window);if(null==e)return null;let a=new i.a.a(n,t,e,n===o.a.j?null:window.location.hash.slice(1)||null);l=a,window.addEventListener("pagehide",()=>{a.close(),l===a&&(l=null)},{once:!0})}return"closed"===l.getSnapshot().status?null:l}function d(){let e=c(),t=e?.getSnapshot(),n=e?.getAuth();return null!=e&&t?.status==="connected"&&null!=n?{...t.connection.context,...n,pageId:e.pageId,hostSessionId:e.hostSessionId}:null}function u(e,t){return e.subscribeMessages(e=>{"resume"===e.type&&t()})}function f(e,t){let n,a=c();if(a?.getPageVisit(e)==null)return()=>{};let r=document.createElement("canvas");r.width=r.height=1;let o=r.getContext("2d"),i=()=>{if(null==o)return;o.clearRect(0,0,1,1),o.fillStyle=getComputedStyle(document.documentElement).backgroundColor,o.fillRect(0,0,1,1),o.fillStyle=getComputedStyle(document.body).backgroundColor,o.fillRect(0,0,1,1);let[r,i,s,l]=o.getImageData(0,0,1,1).data;if(255!==l)return;let c=65536*r+256*i+s;c!==n&&(n=c,a.publishPage(e,t,{type:"appearance",backgroundRgb:c}))},s=new MutationObserver(i),l={attributes:!0,attributeFilter:["class","style","data-theme","data-mobile-page-platform"]};s.observe(document.documentElement,l),s.observe(document.body,l);let d=u(a,()=>{n=void 0,i()});return i(),()=>{s.disconnect(),d()}}async function p(e,t,n,a){if(e.getPageVisit(t)!==n||!e.supports("nativePagePrompt")||!e.getNavigation().composerAvailable)throw new r.a.b("unavailable");let{outcome:i}=await e.request("startPrompt",o.a.m,{prompt:a},void 0,n);if("draftConflict"===i)throw new r.a.a;if("handled"!==i)throw new r.a.b("not-sent")}async function h(e,t,n){if(null!=e&&("connected"!==e.getSnapshot().status||null==n||!e.getNavigation().active||n!==e.getNavigation().visitId))return"cancelled";if(null==e||!e.supports("file"===t.kind?"files":"navigation"))return"unsupported";try{return(await e.request("open",o.a.h,{target:t},6e4,n)).outcome}catch{return"closed"===e.getSnapshot().status?"cancelled":"error"}}n.d(t,{a:()=>d,b:()=>c,c:()=>h,d:()=>p,e:()=>f,f:()=>u})}),bXoo:(function(e,t,n){var a=n.zO("FHPz",8),r=n("ALXX");let o=["loading","readableContent","pageNavigation","spaceNavigation","navigation","files","pageControls","pageTopScrollInset","pageBottomScrollInset","flushLocalEdits","nativeDashboardData","nativeSheetZoom","nativeCanvasZoom","nativeSlidePresentation","composerContext","sheetsComposerContext","sheetsComposerSelectionEvents","sheetsComposerRanges","nativePageComposer","nativePagePrompt","nativePageSelectionMenu","nativePageAndroidCommentSelectionMenu","nativePageAndroidCommentSheet","nativePageSelectionAskInChat","nativePageSelectionQuote","nativePageImageSelectionMenu","imagePreviewVisibility","nativePageTitleSymbolPicker","nativePageCommentSheet","nativePageCommentTarget","pagePeopleHistory","nativePageCommentPeople","nativePageCommentDirectory","nativePageCommentTasks","nativePageCommentReceipts","nativePageCommentActions","nativePageCommentMenu","commentLinkReferences","nativePageBlockMenu","nativePageInsertMenu","nativePageInsertMenuAllowlist","nativePageDictation","nativePageSketch","nativePageSketchRecovery","nativePageSketchUpload","appearance"],i=r.object({accountId:r.string().min(1),accountUserId:r.string().min(1),userId:r.string().min(1),appVersion:r.string().min(1),openingStartedMs:r.number().positive().optional(),canPrepareEditor:r.boolean().optional(),hasSelectedPreview:r.boolean().optional(),pageOpenOperationId:r.uuid().optional().catch(void 0),theme:r.enum(["light","dark"]),locale:r.string().min(1),bottomOverlayInset:r.number().nonnegative().default(0)}),s=r.object({protocolVersion:r.literal(1),type:r.string(),pageId:r.string(),hostSessionId:r.string(),requestId:r.string().optional(),attachmentId:r.string().optional(),visitId:r.string().optional()}).loose(),l=r.object({attachmentId:r.string().optional(),visitId:r.string().min(1),requestId:r.string().min(1).max(256),threadId:r.string().min(1).max(256),messageId:r.string().min(1).max(256).optional()}),c=r.object({pageId:r.string().regex(a.a.a),blockId:r.string().nullable().default(null),key:r.string().min(1)}),d=r.object({pageId:c.shape.pageId,attachmentId:r.string().min(1).max(128),visitId:r.string().min(1).max(128)}).extend({cancelled:r.literal(!0).optional()});function u(e,t){return e?.pageId===t.pageId&&e.visitId===t.visitId&&e.attachmentId===t.attachmentId}let f=r.object({history:r.array(c).min(1).max(100),visitId:r.string().min(1)}),p=r.object({type:r.literal("connected"),platform:r.enum(["android","ios"]),capabilities:r.array(r.string()),context:i,attachmentId:r.string().optional(),navigation:f.optional()});function h(e){return"android"===e.platform&&e.capabilities.includes("readableContent")&&e.capabilities.includes("pageNavigation")&&!!e.attachmentId&&null!=e.navigation}let g=r.object({type:r.literal("session"),accountId:r.string().min(1),userId:r.string().min(1)}),m=r.object({type:r.literal("result"),outcome:r.enum(["handled","unsupported","error","cancelled"])}),b=r.discriminatedUnion("outcome",[m.extend({outcome:r.literal("handled"),actionId:r.string().min(1)}),m.extend({outcome:r.enum(["cancelled","unsupported","error"])})]),v=m.extend({outcome:m.shape.outcome.or(r.literal("draftConflict"))});n.d(t,{a:()=>b,b:()=>l,c:()=>g,d:()=>o,e:()=>p,f:()=>i,g:()=>s,h:()=>m,i:()=>1,j:()=>"prewarm",k:()=>d,l:()=>c,m:()=>v,n:()=>u,o:()=>h})}),Nm3o:(function(e,t,n){var a=n.zO("iNUb",8),r=n.zO("bXoo",8);class o{pageId;hostSessionId;transport;preview=null;freshRootSelection=!0;retainedEditorIds=[];registerRetainedEditors(e){return this.retainedEditorIds=e,()=>{this.retainedEditorIds=[]}}canPreviewVisit(e){return this.freshRootSelection&&"connected"===this.snapshot.status&&this.snapshot.connection.navigation?.visitId===e}selectionHint=null;get pendingSelection(){return this.selectionHint}snapshot={status:"connecting"};listeners=(0,a.a.a)();messages=new Set;incoming=new Map;completed=new Set;viewedOperations=new Set;pending=new Map;unsubscribe;connection=null;authentication=null;auth=null;takeSettings;opening;generation=new AbortController;attachmentId;prewarmAttachments=null;navigation;pendingCommentTarget;commentSaveRecoveries=new Map;constructor(e,t,n,a=null){this.pageId=e,this.hostSessionId=t,this.transport=n,this.navigation={composerAvailable:!1,history:e===r.a.j?[]:[{pageId:e,blockId:a,key:crypto.randomUUID()}],visitId:crypto.randomUUID(),active:e!==r.a.j},this.unsubscribe=n.subscribe(this.receive)}getSnapshot=()=>this.snapshot;getNavigation=()=>this.navigation;clearCommentTarget(){null!=this.navigation.commentTarget&&(this.navigation={...this.navigation,commentTarget:void 0},this.notify())}applyCommentTarget(){let e=this.pendingCommentTarget,t="connected"===this.snapshot.status&&this.navigation.active;if(null==e||!t)return!1;this.pendingCommentTarget=void 0;let{attachmentId:n,visitId:a,...r}=e;return!!(this.supports("nativePageCommentTarget")&&n===this.attachmentId&&a===this.navigation.visitId&&!this.completed.has(r.requestId))&&(this.rememberRequest(r.requestId),this.navigation={...this.navigation,commentTarget:r},!0)}openCommentThread(e){let t=r.a.b.safeParse(e);t.success&&(this.pendingCommentTarget=t.data,this.applyCommentTarget()&&this.notify())}publishPrewarmReady(){this.pageId===r.a.j&&null==this.prewarmAttachments&&"connected"===this.snapshot.status&&null!=this.auth&&(this.prewarmAttachments=new Set,this.publish({type:"lifecycle",status:"prewarmReady"}))}publishPrewarmFailure(){this.pageId===r.a.j&&null==this.prewarmAttachments&&"ios"===this.transport.platform&&this.publish({type:"lifecycle",status:"prewarmFailed"})}getPageVisit(e){return this.navigation.active&&this.navigation.history.at(-1)?.pageId===e?this.navigation.visitId:void 0}getPageViewOperation(e){if(e===r.a.j||"ios"===this.transport.platform&&this.pageId!==r.a.j&&e!==this.pageId)return;let t=this.snapshot,n=this.getPageVisit(e);if("connected"!==t.status||null==n||null==this.auth)return"pending";if(("android"===this.transport.platform||this.pageId===r.a.j)&&(e!==(t.connection.navigation?.history[0]?.pageId??this.pageId)||1!==this.navigation.history.length))return;let a=t.connection.context.pageOpenOperationId;if(null==a)return;let o=this.generation;return{id:a,claim:()=>!(this.generation!==o||this.getPageVisit(e)!==n||this.viewedOperations.has(a))&&(this.viewedOperations.add(a),!0)}}openPage(e,t,n){if(!this.supports("pageNavigation"))return!1;if(!this.navigation.active||n!==this.navigation.visitId)return!0;let a=r.a.l.safeParse({pageId:e,blockId:t,key:crypto.randomUUID()});return!!a.success&&100!==this.navigation.history.length&&(this.changeNavigation([...this.navigation.history,a.data]),!0)}recoverComment(e,t,n){let a={type:"commentSaveUnconfirmed",submittedCommentBody:n};this.pageId!==e||e===r.a.j||"ios"!==this.transport.platform&&("connected"!==this.snapshot.status||this.supports("pageNavigation")||this.getPageVisit(e)!==t)?this.publishPage(e,t,a):this.publish(a)}publishPage(e,t,n,a){return null!=t&&this.getPageVisit(e)===t&&this.preview?.allowsLifecycle(e,t,n)!==!1&&this.publish({...n,visitId:t},a)}captureCommentSaveRecovery(e,t,n){let a=this.navigation.history[0]?.key;return()=>{"android"!==this.transport.platform?this.recoverComment(e,n,t):this.navigation.history[0]?.key===a&&this.recoverCommentSave(e,t)}}recoverCommentSave(e,t){if("closed"===this.snapshot.status)return;let n={type:"commentSaveUnconfirmed",submittedCommentBody:t};e===this.pageId&&("android"!==this.transport.platform||this.navigation.active)?this.publish(n):"android"!==this.transport.platform||this.publishPage(e,this.getPageVisit(e),n)||this.commentSaveRecoveries.set(e,[...this.commentSaveRecoveries.get(e)??[],t])}changeNavigation(e){for(let e of this.incoming.values())e.abort();for(let e of this.pending.values())null!=e.visitId&&e.abort();this.navigation={history:e,visitId:crypto.randomUUID(),active:!0,composerAvailable:!1},"connected"===this.snapshot.status&&(this.snapshot={status:"connected",connection:{...this.snapshot.connection,context:{...this.snapshot.connection.context,bottomOverlayInset:0}}}),this.publish({type:"navigation",history:e,visitId:this.navigation.visitId}),this.notify(),this.replay("navigation")}replay(e){for(let t of this.messages)t({protocolVersion:r.a.i,type:"resume",reason:e,pageId:this.pageId,hostSessionId:this.hostSessionId,visitId:this.navigation.visitId});let t=this.navigation.history.at(-1)?.pageId;if(null!=t){let e=this.commentSaveRecoveries.get(t)??[];for(let n of(this.commentSaveRecoveries.delete(t),e))this.recoverCommentSave(t,n)}}subscribe=this.listeners.subscribe;subscribeMessages(e){return this.messages.add(e),()=>{this.messages.delete(e)}}rememberRequest(e){if(this.completed.add(e),this.completed.size>100){let e=this.completed.values().next().value;null!=e&&this.completed.delete(e)}}acceptCommands(e,t,n,a){let r=arguments.length>4&&void 0!==arguments[4]?arguments[4]:this.pageId,o=!0,i=new Set,s=this.subscribeMessages(s=>{if(s.type!==e||null==s.requestId||s.sessionId!==t)return;let l=this.getPageVisit(r),c=s.requestId;if(this.completed.has(c)||this.incoming.has(c))return;let d=e=>{this.publishPage(r,l,{type:"result",requestId:c,sessionId:t,..."string"==typeof e?{outcome:e}:e})};if(null==l||this.supports("pageNavigation")&&s.visitId!==l||this.incoming.size>=16)return void d("cancelled");let u=n.safeParse(s);if(!u.success)return void d("unsupported");let f=new AbortController;this.incoming.set(c,f),this.rememberRequest(c);let p=!1,h=e=>{p||(p=!0,clearTimeout(g),this.incoming.delete(c),i.delete(c),d(e))},g=setTimeout(()=>f.abort(),6e4);f.signal.addEventListener("abort",()=>h("cancelled"),{once:!0});try{let e=a(u.data,f.signal);"string"==typeof e||"outcome"in e?h(e):(o?i.add(c):f.abort(),e.then(h,()=>h("error")))}catch{h("error")}});return()=>{for(let e of(o=!1,s(),i))this.incoming.get(e)?.abort()}}supports(e){return"connected"===this.snapshot.status&&this.snapshot.connection.capabilities.includes(e)}getAuth(){return this.auth}connect(){if(null!=this.connection)return this.connection;let e=this.generation,t=this.attachmentId,a="android"===this.transport.platform,o=(e,t)=>{switch(e){case"nativePageAndroidCommentSelectionMenu":case"nativePageSelectionQuote":case"nativePageAndroidCommentSheet":return a;case"nativeCanvasZoom":case"nativePageAndroidSelectionMenu":return!1;case"nativeSlidePresentation":case"flushLocalEdits":case"pageTopScrollInset":case"nativeSheetZoom":case"nativePageCommentSheet":case"pagePeopleHistory":return!a;case"nativePageCommentTarget":case"nativePageCommentPeople":case"nativePageCommentDirectory":case"nativePageCommentTasks":case"nativePageCommentReceipts":case"nativePageCommentActions":if(!a||null==t)return!0;var n=e,r=t;if(!(r.includes("nativePageAndroidCommentSheet")&&r.includes("nativePageComposer")&&r.includes("pageNavigation")))return!1;switch(n){case"nativePageCommentDirectory":return r.includes("nativePageCommentPeople");case"nativePageCommentReceipts":return r.includes("nativePageCommentTasks");case"nativePageCommentActions":return r.includes("nativePageCommentMenu");default:return!0}default:return!0}};return this.connection=this.request("connect",a?r.a.e:r.a.e.extend({context:r.a.f.extend({bottomOverlayInset:r.a.f.shape.bottomOverlayInset.catch(0)})}),{capabilities:[...r.a.d,"documentCollaborators",..."ios"===this.transport.platform&&this.pageId===r.a.j?["selectionPrefetch"]:[]].filter(e=>o(e))},5e3).then(async a=>{if(e!==this.generation||a.platform!==this.transport.platform||"closed"===this.snapshot.status)throw Error("Native host connection is unavailable");if(this.pageId===r.a.j&&(!a.capabilities.includes("pageNavigation")||a.attachmentId!==t||(null==t?null!=a.navigation:null==a.navigation)))throw Error("Native Page shell connection is unavailable");let i="connecting"===this.snapshot.status?this.snapshot.previousConnection:null;if(null!=i&&(i.context.accountId!==a.context.accountId||i.context.userId!==a.context.userId||i.context.accountUserId!==a.context.accountUserId))throw Error("Native host identity changed");if(this.pageId===r.a.j&&null!=a.navigation){let t=this.preview?.selectionPrefetch.beforeCookieCheck(a),{checkBrowserPagePrewarmSession:r}=await Promise.all([n.e(878089),n.e(403331)]).then(()=>n("gSJh")),o=await r(a.context,e.signal);if(e!==this.generation)throw Error("Native host attachment changed");if(!o)throw this.publish({type:"lifecycle",status:"failed",visitId:a.navigation.visitId}),Error("Prewarmed Page authentication changed");t?.()}let s=a.capabilities.includes("sheetsComposerContext")&&a.capabilities.includes("sheetsComposerSelectionEvents");a.capabilities=a.capabilities.filter(e=>o(e,a.capabilities)&&("sheetsComposerRanges"!==e||s));let l=a.navigation?.history[0];return this.freshRootSelection=this.freshRootSelection&&("ios"===a.platform||(0,r.a.o)(a))&&(null==i||a.attachmentId===t)&&a.navigation?.history.length===1&&null!=l&&l.key!==i?.navigation?.history[0]?.key&&(!a.capabilities.includes("selectionPrefetch")||!this.retainedEditorIds.includes(l.pageId)),this.attachmentId=a.attachmentId,this.pageId!==r.a.j&&a.capabilities.includes("pageNavigation")&&null!=a.navigation&&(this.navigation.history[0]?.key!==a.navigation.history[0]?.key&&this.commentSaveRecoveries.clear(),this.navigation={...a.navigation,active:this.navigation.active,composerAvailable:!1}),this.snapshot={status:"connected",connection:a},this.applyCommentTarget(),this.notify(),a}).catch(t=>{throw e===this.generation&&this.close(),t}),this.connection}authenticate(){let e=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(null!=this.authentication)return this.authentication;if(!e&&null!=this.auth)return Promise.resolve(this.auth);let t=this.generation;return this.authentication=this.connect().then(async n=>{let{context:a}=n;if(t!==this.generation)throw Error("Native host attachment changed");let o=await this.request("session",r.a.c,{force:e});if(t!==this.generation)throw Error("Native host attachment changed");if(o.accountId!==a.accountId||o.userId!==a.userId)throw this.close(),Error("Native host identity changed");return this.auth=o,this.notify(),o}).finally(()=>{t===this.generation&&(this.authentication=null)}),this.authentication}request(e,t){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},a=arguments.length>3&&void 0!==arguments[3]?arguments[3]:15e3,r=arguments.length>4?arguments[4]:void 0,o=arguments.length>5?arguments[5]:void 0;if("closed"===this.snapshot.status||!this.navigation.active&&"connect"!==e&&"session"!==e||o?.aborted||this.pending.size>=16)return Promise.reject(Error("Native host request is unavailable"));let i=crypto.randomUUID();return new Promise((s,l)=>{let c=()=>{null!=f&&clearTimeout(f),o?.removeEventListener("abort",u),this.pending.delete(i)},d=()=>{c(),l(Error("Native host request was cancelled"))},u=()=>{d();try{this.publish({type:"cancel",requestId:i})}catch{}},f=null==a?void 0:setTimeout(u,a);o?.addEventListener("abort",u,{once:!0}),this.pending.set(i,{visitId:r,abort:u,cancel:d,receive:e=>{let n=t.safeParse(e);if(!n.success){"result"===e.type&&d();return}c(),s(n.data)}});try{this.publish({...n,type:e,requestId:i,visitId:r})}catch{d()}})}publish(e,t){if("closed"===this.snapshot.status)return!1;let n=JSON.stringify({...e,protocolVersion:r.a.i,pageId:this.pageId,hostSessionId:this.hostSessionId,attachmentId:this.attachmentId});return(null==t||!(n.length>t))&&(this.transport.send(n),!0)}close(){if("closed"!==this.snapshot.status){for(let e of(this.invalidateAttachment(),this.incoming.values()))e.abort();for(let e of this.pending.values())e.abort();this.selectionHint=null,this.snapshot={status:"closed"},this.navigation={...this.navigation,active:!1,composerAvailable:!1},this.pending.clear(),this.commentSaveRecoveries.clear(),this.auth=null,this.unsubscribe(),this.messages.clear(),this.notify()}}invalidateAttachment(){this.pendingCommentTarget=void 0;let e=this.generation;this.generation=new AbortController,e.abort()}notify(){this.listeners.emit()}idlePreviewConnection(e){return"ios"!==this.transport.platform||this.pageId!==r.a.j||"connected"!==this.snapshot.status||!this.supports("selectionPrefetch")||this.navigation.active||e.attachmentId!==this.attachmentId||e.visitId!==this.snapshot.connection.navigation?.visitId?null:this.snapshot.connection}prepareSelection(e){let t=this.idlePreviewConnection(e);if(null==t)return;let n=r.a.k.safeParse(e.selection);if(!n.success)return;let{cancelled:a,...o}=n.data;a?(0,r.a.n)(this.selectionHint,o)&&(this.selectionHint=null,this.preview?.selectionPrefetch.clear()):o.pageId===this.navigation.history[0]?.pageId||this.retainedEditorIds.includes(o.pageId)||this.prewarmAttachments?.has(o.attachmentId)||(0,r.a.n)(this.selectionHint,o)||(this.selectionHint=o,this.preview?.selectionPrefetch.prepare(o,t.context))}receive=e=>{let t;if("closed"===this.snapshot.status||e.length>1048576)return;try{t=JSON.parse(e)}catch{return}let n=r.a.g.safeParse(t);if(!n.success)return;let a=n.data;if(a.pageId!==this.pageId||a.hostSessionId!==this.hostSessionId)return;if("prepareSelection"===a.type)return void this.prepareSelection(a);if("cancel"===a.type){null!=a.requestId&&this.incoming.get(a.requestId)?.abort();return}if("resume"===a.type){if(this.pageId===r.a.j){let e=a.attachmentId;if(null==this.prewarmAttachments||null==e||0===e.length||this.prewarmAttachments.has(e))return;this.prewarmAttachments.add(e),this.selectionHint?.attachmentId!==e&&(this.selectionHint=null,this.preview?.selectionPrefetch.clear())}let e="connected"===this.snapshot.status?this.snapshot.connection:this.snapshot.previousConnection,t=this.auth;for(let e of(this.invalidateAttachment(),this.auth=null,this.authentication=null,this.incoming.values()))e.abort();for(let e of this.pending.values())e.cancel();this.freshRootSelection=!0,this.attachmentId=a.attachmentId,this.navigation={...this.navigation,commentTarget:void 0,active:!1,composerAvailable:!1},this.connection=null,this.snapshot={status:"connecting",previousConnection:e},this.notify();let n=this.generation;this.connect().then(async e=>{if(n!==this.generation)throw Error("Native host attachment changed");if(null!=t?this.auth=t:await this.authenticate(),n!==this.generation)return;let a=this.pageId===r.a.j?e.navigation:this.navigation;null==a?this.close():(this.navigation={...a,active:!0,composerAvailable:this.navigation.composerAvailable},this.applyCommentTarget(),this.notify(),this.selectionHint=null,this.preview?.selectionPrefetch.clear(),this.replay("reattachment"))}).catch(()=>{});return}if(null!=this.attachmentId&&a.attachmentId!==this.attachmentId)return;if("openCommentThread"===a.type)return void this.openCommentThread(a);if("hostViewport"===a.type){if("connected"!==this.snapshot.status||!this.supports("pageBottomScrollInset")||this.supports("pageNavigation")&&a.visitId!==this.navigation.visitId)return;let e=r.a.f.shape.bottomOverlayInset.unwrap().safeParse(a.bottomOverlayInset);e.success&&e.data!==this.snapshot.connection.context.bottomOverlayInset&&(this.snapshot={status:"connected",connection:{...this.snapshot.connection,context:{...this.snapshot.connection.context,bottomOverlayInset:e.data}}},this.notify());return}if("composerAvailability"===a.type){let e=this.pageId!==r.a.j||this.navigation.active||"connected"!==this.snapshot.status?this.navigation.visitId:this.snapshot.connection.navigation?.visitId;this.supports("nativePageComposer")&&(!this.supports("pageNavigation")||a.visitId===e)&&"boolean"==typeof a.available&&a.available!==this.navigation.composerAvailable&&(this.navigation={...this.navigation,composerAvailable:a.available},this.notify());return}if("hostAppearance"===a.type&&"connected"===this.snapshot.status){let e=r.a.f.shape.theme.safeParse(a.theme);e.success&&e.data!==this.snapshot.connection.context.theme&&(this.snapshot={status:"connected",connection:{...this.snapshot.connection,context:{...this.snapshot.connection.context,theme:e.data}}},this.notify());return}"suspend"===a.type&&(this.freshRootSelection=!1);let o=this.pageId===r.a.j&&null!=this.attachmentId&&!this.navigation.active;if("suspend"===a.type&&(o||this.supports("pageNavigation"))){for(let e of(o&&this.invalidateAttachment(),this.selectionHint=null,this.preview?.selectionPrefetch.clear(),this.incoming.values()))e.abort();for(let e of this.pending.values())e.cancel();this.navigation={...this.navigation,active:!1,composerAvailable:!1},this.notify();return}if("back"===a.type&&this.supports("pageNavigation")&&null!=a.requestId){if(this.completed.has(a.requestId))return;this.rememberRequest(a.requestId);let e=this.navigation.active&&a.visitId===this.navigation.visitId&&this.navigation.history.length>1;e&&this.changeNavigation(this.navigation.history.slice(0,-1)),this.publish({type:"result",requestId:a.requestId,outcome:e?"handled":"cancelled"});return}if(null!=a.requestId&&this.pending.get(a.requestId)?.receive(a),"connected"===this.snapshot.status)for(let e of this.messages)e(a)}}function i(e){return"ios"===e.transport.platform&&e.pageId!==r.a.j&&null==e.takeSettings&&e.supports("sheetsComposerContext")&&!e.supports("nativePageComposer")}n.d(t,{a:()=>o,b:()=>i})}),WNtU:(function(e,t,n){function a(e){let t=e.PageNative;if(null!=t)return{platform:"android",send:e=>t.postMessage(e),subscribe(e){let n=t=>e(t.data);return t.onmessage=n,()=>{t.onmessage===n&&(t.onmessage=null)}}};let n=e.webkit?.messageHandlers?.PageNative;return null==n?null:{platform:"ios",send:e=>n.postMessage(e),subscribe:t=>(e.receivePageNativeMessage=t,()=>{e.receivePageNativeMessage===t&&delete e.receivePageNativeMessage})}}n.d(t,{a:()=>a})}),VRVb:(function(e,t,n){var a,r=n("Kkz8"),o=n("tB0X"),i=n.zO("fLln",8),s=n("PsLZ"),l=n("zhYL"),c=n.zO("YbMn",8),d=n.zO("hwsx",8),u=n.zO("iaH8",8),f=n.zO("OXlC",8),p=n.zO("KM5q",8);let h=e=>d.a.a?.subscribe(e)??(()=>{}),g=()=>null,m=()=>d.a.a?.getSnapshot()??null,b=(0,s.createContext)(null),v=c.a.b?function(e){let t,n,a,c,f,p=(0,o.c)(14),{children:v,fallback:y}=e,{pathname:x,key:w}=l._(),k=(0,s.useSyncExternalStore)(h,m,g),_=k?.pathname===x&&k.locationKey===w?k:null;p[0]!==w||p[1]!==x?(t=()=>{d.a.a?.commit(x,w,(0,u.a.a)(x))},n=[x,w],p[0]=w,p[1]=x,p[2]=t,p[3]=n):(t=p[2],n=p[3]),(0,s.useLayoutEffect)(t,n);let S=(0,i.a.f)(),C=S?.interactionId?null:_,I=C?d.a.a?.tracer:void 0,A=C?.id;return p[4]!==v||p[5]!==y?(a=(0,r.jsx)(i.a.a,{name:"page",children:(0,r.jsx)(i.a.e,{name:"application",fallback:y,children:v})}),p[4]=v,p[5]=y,p[6]=a):a=p[6],p[7]!==_||p[8]!==a?(c=(0,r.jsx)(b.Provider,{value:_,children:a}),p[7]=_,p[8]=a,p[9]=c):c=p[9],p[10]!==I||p[11]!==A||p[12]!==c?(f=(0,r.jsx)(i.a.d,{tracer:I,interactionId:A,children:c}),p[10]=I,p[11]=A,p[12]=c,p[13]=f):f=p[13],f}:s.Suspense;function y(e){let t,n,a,l=(0,o.c)(9),{children:c,primary:u}=e,f=(0,s.useContext)(b),p=u?f?.composerId:null,h=p?d.a.a?.tracer:void 0,g=u?f:null;return l[0]!==c?(t=(0,r.jsx)(i.a.a,{name:"composer",children:c}),l[0]=c,l[1]=t):t=l[1],l[2]!==g||l[3]!==t?(n=(0,r.jsx)(b.Provider,{value:g,children:t}),l[2]=g,l[3]=t,l[4]=n):n=l[4],l[5]!==p||l[6]!==h||l[7]!==n?(a=(0,r.jsx)(i.a.d,{tracer:h,interactionId:p,children:n}),l[5]=p,l[6]=h,l[7]=n,l[8]=a):a=l[8],a}function x(e){let t,n,a=(0,o.c)(8),{element:r,editable:l}=e,c=(0,i.a.f)();return a[0]!==l||a[1]!==r||a[2]!==c?.interactionId?(t=()=>{let e=c?.interactionId;if(!e||!l||!d.a.a?.tracer.isActive(e))return;let t=!0,n=null,a=d.a.a.tracer.subscribe(t=>{let{kind:a,interaction:r}=t;"interaction-ended"===a&&r.id===e&&n?.disconnect()}),o=()=>!!t&&!!d.a.a?.tracer.isActive(e)&&!!r.isConnected&&"true"===r.getAttribute("contenteditable")&&null==r.closest("[inert], [hidden]")&&(n?.disconnect(),d.a.a.composerReady(e),!0);return queueMicrotask(()=>{if(!(!t||!d.a.a?.tracer.isActive(e)||o())){n=new MutationObserver(o);for(let e=r;null!=e;e=e.parentElement)n.observe(e,{attributes:!0,attributeFilter:["inert","hidden","contenteditable"]})}}),()=>{t=!1,n?.disconnect(),a()}},a[0]=l,a[1]=r,a[2]=c?.interactionId,a[3]=t):t=a[3],a[4]!==l||a[5]!==r||a[6]!==c?(n=[c,r,l],a[4]=l,a[5]=r,a[6]=c,a[7]=n):n=a[7],(0,s.useLayoutEffect)(t,n),null}function w(e){let t,n,a=(0,o.c)(5),{ready:r,failed:i}=e,l=(0,s.useContext)(b)?.id;return a[0]!==i||a[1]!==l||a[2]!==r?(t=()=>{l&&(i?d.a.a?.end(l,"failed","route_error"):r&&d.a.a?.contentReady(l))},n=[l,r,i],a[0]=i,a[1]=l,a[2]=r,a[3]=t,a[4]=n):(t=a[3],n=a[4]),(0,s.useLayoutEffect)(t,n),null}function k(e){let t,n,a=(0,o.c)(6),{region:r,ready:i,failed:l}=e,c=void 0!==l&&l,u=(0,s.useContext)(b)?.id;return a[0]!==c||a[1]!==u||a[2]!==i||a[3]!==r?(t=()=>{u&&i&&d.a.a?.regionReady(u,r,c)},n=[u,r,i,c],a[0]=c,a[1]=u,a[2]=i,a[3]=r,a[4]=t,a[5]=n):(t=a[4],n=a[5]),(0,s.useLayoutEffect)(t,n),null}let _=i.a.c;function S(e){let t,n,a,l,c=(0,o.c)(9),{destinationKey:d,children:u}=e;c[0]!==d?(t=()=>(0,p.a.b)(d),c[0]=d,c[1]=t):t=c[1];let h=t,m=(0,s.useContext)(f.a.RouteInteractionContext),b=(0,s.useSyncExternalStore)(p.a.g,h,g),v=b?.locationKey==null||m?.id===b.id?b:null;c[2]!==v?(n=()=>v?.commit(),a=[v],c[2]=v,c[3]=n,c[4]=a):(n=c[3],a=c[4]),(0,s.useLayoutEffect)(n,a);let y=v?.tracer,x=null==d?null:v?.id;return c[5]!==u||c[6]!==y||c[7]!==x?(l=(0,r.jsx)(i.a.d,{tracer:y,interactionId:x,children:u}),c[5]=u,c[6]=y,c[7]=x,c[8]=l):l=c[8],l}function C(e){let t,n,a=(0,o.c)(3);return a[0]===Symbol.for("react.memo_cache_sentinel")?(t=(0,r.jsx)(i.a.b,{name:"route redirect"}),a[0]=t):t=a[0],a[1]!==e?(n=(0,r.jsxs)(r.Fragment,{children:[t,(0,r.jsx)(l.l,{...e})]}),a[1]=e,a[2]=n):n=a[2],n}function I(e){let t,c,d,u,h,m=(0,o.c)(12),{children:b}=e,{pathname:v,key:y}=l._();m[0]!==v?(t=()=>(0,p.a.c)(v),m[0]=v,m[1]=t):t=m[1];let x=(0,s.useSyncExternalStore)(p.a.g,t,g),w=x?.locationKey==null||x.locationKey===y?x:null,k=(0,s.useContext)((a||(a=n.z("OXlC",8))).RouteInteractionContext)?.id,_=w?.commitAtRoute&&w.id!==k?w:null;m[2]!==_?(c=()=>_?.commit(),d=[_],m[2]=_,m[3]=c,m[4]=d):(c=m[3],d=m[4]),(0,s.useLayoutEffect)(c,d);let S=_?.tracer,C=_?.id;return m[5]!==b||m[6]!==S||m[7]!==C?(u=(0,r.jsx)(i.a.d,{tracer:S,interactionId:C,children:b}),m[5]=b,m[6]=S,m[7]=C,m[8]=u):u=m[8],m[9]!==w||m[10]!==u?(h=(0,r.jsx)(f.a.RouteInteractionContext.Provider,{value:w,children:u}),m[9]=w,m[10]=u,m[11]=h):h=m[11],h}n.d(t,{a:()=>y,b:()=>x,c:()=>w,d:()=>_,e:()=>k,f:()=>v,g:()=>C,h:()=>S,i:()=>I})}),OXlC:(function(e,t,n){n.r(t);var a=n.zO("fLln",8),r=n("PsLZ");let o=n.zO("YbMn",8).a.b?a.a.f:()=>null,i=(0,r.createContext)(null),s=(0,r.createContext)(!1);n.d(t,{RouteInteractionContext:()=>i,RouterOwnsNavigationDispatchContext:()=>s,useInteractionTraceScope:()=>o})}),jTOm:(function(e,t,n){let a;var r=n.zO("yEvQ",8);n.d(t,{a:()=>a},{b:function(){a=(0,r.a.b)()}})}),nXqX:(function(e,t,n){var a=n.zO("Sejq",8);function r(e){null!=e&&Promise.resolve(e).catch(e=>{a.a.a.warning("Desktop action failed",{safe:{},sensitive:{error:e}})})}n.d(t,{a:()=>r})}),Dqq2:(function(e,t,n){var a=n.zO("mXys",8);let r=`window.__codexSidebarLayout=(${(function(e,t){let n=(e,t)=>{let n=t.querySelector("[data-initial-dot-name]");n&&"string"==typeof e&&e.trim()&&(n.textContent="dot"===e.trim()?"Dot":e),t.hidden=!1};return new Promise(a=>{let r=setTimeout(()=>a(void 0),250),o=o=>{let i,s,l;clearTimeout(r);let c=e=>{if(o&&Object.hasOwn(o,e))return o[e];try{return JSON.parse(localStorage.getItem("codex:persisted-atom:"+e)??"null")}catch{return}},d=(e,t)=>null!=e&&"object"==typeof e?Reflect.get(e,t):void 0,{themeAccountId:u,themeUserId:f}=document.documentElement.dataset;if(u&&f){let e=JSON.stringify([u,f]);i=d(c("sidebar-customization-snapshots-v2"),e),s=d(c("sidebar-shortcut-overflow-v2"),e),l=c("cloud-aeon-profiles-v1:"+e)}let p=null!=l&&"object"==typeof l?Object.values(l).find(e=>{let t=d(e,"profile");return"available"===d(e,"status")&&!0===d(t,"is_primary")&&"personal"===d(t,"scope")&&"active"===d(t,"status")}):void 0,h=d(i,"pinOverrides");if(null==i&&u){let e=c("inline-sidebar-customization-state-by-account-id-v2");2===d(e,"version")&&(h=d(d(e,"visibilityByAccountId"),u))}let g=d(c("sidebar-custom-sections-v3"),u??""),m=d(g,"sectionOrder"),b=["pinned","chats","threads"],v=e=>"boolean"==typeof e?e:void 0,y=v(c("projectless-sidebar-chats-first-v1")),x=c("sidebar-visible-recents-sections"),w=v(d(d(x,"projects"),"chatgpt")),k=v(d(d(x,"projects"),"codex")),_=c("sidebar-collapsed-sections-v1"),S=v(d(_,"pinned")),C=u?d(c("chatgpt-sidebar-state-v2"),u):void 0,I=e=>Array.isArray(e)?e.length:void 0,A=I(d(C,"pinnedConversations")),P=I(d(C,"pinnedProjects")),E=(A??0)+(P??0);a({showPrimaryDot:null==p?void 0:n.bind(null,d(d(p,"profile"),"display_name")),...e(h,s,t),order:Array.isArray(m)?m.filter(e=>"string"==typeof e&&b.includes(e)):[],recentsFirst:y,list:"list"===c("chatgpt-work-flat-project-sidebar-mode-v2"),pinned:!1!==d(x,"pinned"),pinnedCollapsed:S??0===E,pinnedRows:E>0||null!=A&&null!=P?E:void 0,projects:w,codexProjects:k??"list"!==d(c("flat-project-sidebar-preferences-v1"),"mode"),chatsCollapsed:!0===d(_,"chats"),projectsCollapsed:!0===d(_,"threads")})};try{let e=indexedDB.open("codex-browser-host");e.onupgradeneeded=()=>{e.onerror=null,e.transaction?.abort(),o()},e.onblocked=e.onerror=()=>o(),e.onsuccess=()=>{let t=e.result;try{let e=t.transaction("records").objectStore("records").get("codex.browser.persistedAtomState");e.onsuccess=()=>o(e.result),e.onerror=()=>o()}catch{o()}finally{t.close()}}}catch{o()}})}).toString()})(${a.a.b.toString()},${a.a.a});`,o=`(${(async function(e,t){let n=await t;if(null!=n){if(n.hiddenShortcuts.includes("builtin:orbit")){e.hidden=!0;return}e.hasAttribute("data-reserve-dot")&&(e.hidden=!1),n.showPrimaryDot?.(e)}}).toString()})(document.currentScript.parentElement, window.__codexSidebarLayout);`,i=`(${(async function(e,t){if(!t)return;e.style.visibility="hidden";let n=await t;if(e.style.visibility="",!n)return;let a="true"===e.dataset.supportsSectionPreferences,r="codex"===e.dataset.sidebarMode?n.codexProjects:(a?n.projects:void 0)??!n.list;if(e.hasAttribute("data-saved-layout"))return void e.querySelector('[data-section="threads"]')?.toggleAttribute("hidden",!r);let o=n.recentsFirst??"true"===e.dataset.recentsFirst,i=[...n.order.includes("pinned")?[]:["pinned"],...n.order,...o?["chats","threads"]:["threads","chats"]];for(let t of e.querySelectorAll("[data-section]")){let o=t.dataset.section;if(o){if(t.style.order=String(i.indexOf(o)),"pinned"===o){let{pinnedRows:r}=n;if("codex"===e.dataset.sidebarMode||!r||a&&!1===n.pinned)continue;t.hidden=!1,t.toggleAttribute("open",!n.pinnedCollapsed),t.dataset.appActionSidebarSectionCollapsed=String(n.pinnedCollapsed),t.querySelector("summary")?.addEventListener("click",()=>{t.dataset.toggled="",t.dataset.appActionSidebarSectionCollapsed=String(t.hasAttribute("open"))}),t.querySelectorAll("[data-pin-row]").forEach((e,t)=>{e.hidden=t>=r});continue}t.hidden="threads"===o&&!r,t.toggleAttribute("data-collapsed","chats"===o&&n.chatsCollapsed||"threads"===o&&n.projectsCollapsed)}}}).toString()})(document.currentScript.parentElement, window.__codexSidebarLayout);`,s=`(${(async function(e,t){if(!e||!t)return;let n="[data-initial-shortcuts] ~ ";e.insertRule(n+"* { visibility: hidden }");let{hiddenShortcuts:a,explicitShortcuts:r}=await t??{hiddenShortcuts:[],explicitShortcuts:[]};for(let t of(e.deleteRule(0),r?["[data-sidebar-destination]"+r.map(e=>`:not([data-sidebar-destination="${e}"])`).join("")]:a.map(e=>`[data-sidebar-destination="${e}"]`)))e.insertRule(`${n}${t}, ${n}:has(> ${t}) { display: none }`)}).toString()})(document.currentScript.previousElementSibling.sheet, window.__codexSidebarLayout);`;n.d(t,{a:()=>o,b:()=>i,c:()=>s,d:()=>r})}),mXys:(function(e,t,n){function a(e,t,n){let a=e=>null!=e&&"object"==typeof e,r=a(e)?e:{},o=Object.keys(r),i=/^builtin:[a-z0-9-]{1,40}$/,s=o.filter(e=>i.test(e)&&!1===Reflect.get(r,e));if(a(t)){let e=Reflect.get(t,"pinOverrides"),n=Reflect.get(t,"ids");if(a(e)&&Array.isArray(n)&&Object.keys(e).length===o.length&&o.every(t=>Reflect.get(e,t)===Reflect.get(r,t))){for(let e of n)"string"==typeof e&&i.test(e)&&null==Reflect.get(r,e)&&s.push(e);return{hiddenShortcuts:s}}}let l=o.filter(e=>"builtin:orbit"!==e&&!0===Reflect.get(r,e));return{hiddenShortcuts:s,explicitShortcuts:l.length>=n?l.filter(e=>i.test(e)):void 0}}n.d(t,{a:()=>8,b:()=>a})}),isVH:(function(e,t,n){let a;function r(e){return e.state?.restoredDesktopRoute===!0&&e.pathname.startsWith("/c/")}function o(){}n.zO("LYbY",8),n.zO("nXqX",8);function i(){return!1}n.d(t,{a:()=>a,b:()=>i,c:()=>r,d:()=>o})}),ziZP:(function(e,t,n){var a=n("tB0X"),r=n.zO("pPqP",6),o=n("fo2r"),i=n("PsLZ"),s=n.zO("eAgH",8),l=n.zO("UxBY",8);let c=(0,i.createContext)(!1);function d(){return p().isLoading}function u(e,t){let n,r=(0,a.c)(3),i=t?.disableExposureLog?l.a.a:s.a.e;return w("string"==typeof e),r[0]!==e||r[1]!==i?(n="boolean"==typeof e?e:{cache:"signal",resolve:(t,n)=>i.resolve(t,n,e),scope:i.scope},r[0]=e,r[1]=i,r[2]=n):n=r[2],o.z(n)}function f(e){return w(),o.x(s.a.h,e)}function p(){return w(),(0,r.a.useStatsigClient)()}function h(){return w(),(0,r.a.useStatsigUser)().user}function g(){return p().client}function m(e,t){let n,r=(0,a.c)(4),{getDynamicConfig:o}=p();return r[0]!==e||r[1]!==o||r[2]!==t?(n=o(e,t),r[0]=e,r[1]=o,r[2]=t,r[3]=n):n=r[3],n}function b(e,t,n){return e.getExperiment(t,n)}function v(e,t){let n,r=(0,a.c)(8),{client:o,getLayer:i}=p();return r[4]!==o||r[5]!==e||r[6]!==t?(n=y(o,e,t),r[4]=o,r[5]=e,r[6]=t,r[7]=n):n=r[7],n}function y(e,t,n){return e.getLayer(t,n)}function x(e,t){return e.checkGate(t)}function w(e){(0,i.useContext)(c)}n.d(t,{a:()=>c,b:()=>x,c:()=>b,d:()=>y,e:()=>m,f:()=>u,g:()=>f,h:()=>p,i:()=>g,j:()=>v,k:()=>d,l:()=>h})}),k2as:(function(e,t,n){function a(e,t){null==t?delete e.dataset.accent:e.dataset.accent=t}function r(e,t){let n=null==t?"":`:root[data-contrast="high"], :root[data-contrast="high"] [data-theme] {${i(t)}}`;return`@layer theme {${["light","dark"].map(t=>{let n=i(e[t]);return`${"light"===t?':root:not([data-theme]), [data-theme=""], [data-theme="light"]':'[data-theme="dark"]'} {${n}}`}).join(`
`)}${n}}`}function o(e,t,n){let a=r(t,n),o=e.head.querySelector("style[data-codex-app-themes]");return null==o&&((o=e.createElement("style")).dataset.codexAppThemes="",e.head.append(o)),o.textContent!==a&&(o.textContent=a),a}function i(e){return Object.entries(e).map(e=>{let[t,n]=e;return`${t}:${n};`}).join(`
`)}n.d(t,{a:()=>o,b:()=>a,c:()=>r})}),G6dJ:(function(e,t,n){var a=n.zO("u91B",8),r=n.zO("Vqhh",8),o=n.zO("GNeG",8),i=n.zO("SMzt",8),s=n.zO("h9ZU",8),l=n.zO("k2as",8),c=n.zO("pN1V",8),d=n("Wgqj"),u=n.zO("J2Hc",8),f=n("lf1q");let p={"--app-color-text-foreground-tertiary":"var(--color-text-secondary)","--app-color-text-button-tertiary":"var(--color-text-secondary)","--app-color-icon-tertiary":"var(--app-color-icon-secondary)","--color-border-button-outline":"var(--gray-fixed-400)","--app-color-border-focus":"var(--app-color-text-foreground)","--color-ring":"var(--app-color-text-foreground)"};function h(e,t,n,a){return(0,s.a.b)(e,t,"browser",a,null==n?void 0:(0,r.a.b)(n,t).accent)}function g(e,t){let n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"codex",a=arguments.length>3?arguments[3]:void 0;return(0,s.a.c)(e,t,"browser",n,null==a?void 0:(0,r.a.b)(a,t).accent)}function m(e,t,n){let i=!(arguments.length>3)||void 0===arguments[3]||arguments[3],s=arguments.length>4&&void 0!==arguments[4]?arguments[4]:n;arguments.length>5&&arguments[5];let l=void e.accentSource,c="chatgpt"===e.accentSource?(0,r.a.b)(n??"default",t,i):null,u=(0,r.a.e)(n??"default")||"blue"===n,f=null==c?e:{...e,accent:c.accent},p=(0,o.a.a)(f,t),g=x(e,t),m={...p.variables,"--sidebar-upgrade-glass-ink":null!=c&&u?"var(--color-text-chat-accent-blue)":"color-mix(in srgb, var(--codex-theme-accent-color) 46%, var(--white))","--app-color-text-secondary":"initial","--app-color-text-primary-solid":"initial","--app-color-background-card":"initial","--app-color-ads-background-secondary":"initial","--app-color-ads-background-secondary-press":"initial","--app-color-ads-border-medium":"initial","--app-color-ads-text-primary":"initial",...g?d.b(t):{},"--color-image-generation-accent":"var(--color-accent)","--color-image-generation-text":"var(--color-text-accent)","--color-image-generation-foreground":"var(--color-text-on-accent)"},v=m["--app-color-background-primary-inverse"]??e.surface,y=(0,r.a.a)({theme:f,preset:h(void 0,t,void 0,e.presetId),variant:t,surface:v,selected:s,effectiveAccountAccent:null==c?void 0:n??"default",contentSurface:g?e.surface:p.surfaceUnder,defaultAccent:void 0});if(Object.assign(m,y.variables),m["--message-background-luminance"]=null==y.variables["--link-primary-text-color"]?"initial":String(b(v)),(null==c||y.personalized)&&(m["--color-unread"]="var(--color-accent)"),y.personalized||null!=l?(m["--color-button-accent"]="var(--color-background-accent-solid)",m["--color-button-accent-hover"]="var(--color-background-accent-solid-hover)",m["--color-button-accent-active"]="var(--color-background-accent-solid-active)",m["--color-token-on-accent"]="var(--color-text-accent-solid)",m["--legacy-accent-link"]="initial"):y.editedSurface&&(m["--legacy-accent-link"]="var(--color-text-accent)"),null!=l){var w,k;let e,t,n;return{...m,...(w=l,k=i,e=`var(--color-chat-accent-${w})`,t=`var(--color-text-chat-accent-${w})`,n=`var(--color-text-on-chat-accent-${w}, var(--color-text-on-chat-accent))`,{...a.a.a,...(0,a.a.f)(e),"--codex-base-accent":e,"--color-accent":e,"--color-text-on-accent":n,"--color-background-accent-solid":e,"--color-background-accent-solid-hover":"var(--mobile-accent-action-hover)","--color-background-accent-solid-active":"var(--mobile-accent-action-active)","--color-text-accent-solid":n,"--color-text-accent":t,"--color-text-accent-hover":"var(--mobile-accent-text-hover)","--color-text-accent-soft":t,"--color-ring-accent":t,"--color-border-accent-outline":t,"--link-primary-text-color":t,"--link-primary-text-color-hover":"var(--mobile-accent-text-hover)","--app-color-background-accent":"var(--color-background-accent-soft-alpha)","--app-color-background-accent-hover":"var(--color-background-accent-soft-alpha-hover)","--app-color-background-accent-active":"var(--color-background-accent-soft-alpha-active)","--app-color-border-focus":t,"--app-color-icon-accent":t,"--app-color-text-accent":t,"--color-background-composer-primary":e,"--color-text-composer-primary":n,"--color-background-text-selection":"var(--color-background-accent-soft-alpha-active)","--color-background-attribution-highlight":"var(--color-background-accent-soft-alpha-hover)","--sidebar-upgrade-glass-ink":t,"--upgrade-promotion-foreground":t,"--user-message-background-luminance":"initial",...k&&{"--color-background-user-message":"var(--color-background-accent-soft-alpha)","--color-text-user-message":t}})}}let _=c?.userMessageBackground??p.accentBackground;return m["--user-message-background-luminance"]=String(b(_,e.surface,1)),{...m,"--color-background-composer-primary":c?.submitBackground??e.accent,"--color-text-composer-primary":c?.submitText??"var(--color-text-on-accent)","--color-background-user-message":_,"--color-text-user-message":c?.userMessageText??e.ink,"--color-background-text-selection":c?.selection??p.accentBackgroundActive,"--color-background-attribution-highlight":c?.attributionHighlight??p.accentBackgroundActive,...null==c?{}:{"--app-color-background-accent":c.soft,"--app-color-background-accent-active":c.soft,"--app-color-background-accent-hover":c.soft,"--app-color-border-focus":c.accent,"--app-color-icon-accent":c.text,"--app-color-text-accent":c.text,"--upgrade-promotion-foreground":"light"===t&&u?"var(--codex-theme-accent-color)":"var(--codex-theme-accent-text)"}}}function b(e){let t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:e,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,a=e=>[Number.parseInt(e.slice(1,3),16),Number.parseInt(e.slice(3,5),16),Number.parseInt(e.slice(5,7),16)],r=/^rgb\((\d+) (\d+) (\d+) \/ (\d+)%\)$/.exec(e),[i,s,l]=r?[Number(r[1]),Number(r[2]),Number(r[3])]:a(e),c=Math.round((r?Number(r[4])/100:n)*255)/255;if(1===c)return(0,o.a.b)({red:i,green:s,blue:l});let[d,u,f]=a(t),p=(e,t)=>Math.round(t+c*(e-t));return(0,o.a.b)({red:p(i,d),green:p(s,u),blue:p(l,f)})}function v(e,t){if("chatgpt"===e.accentSource&&null!=t&&"default"!==t)return(0,i.a.j)(t)}function y(e,t,n,a){let r=!(arguments.length>4)||void 0===arguments[4]||arguments[4],{selectedChatGptAccent:o=a,mobileColor:i,preserveAccent:s=!1,cacheBrowserTheme:d=!0,wallpaperTint:f=!1,highContrast:h=!1,contrastPreference:b}=arguments.length>5&&void 0!==arguments[5]?arguments[5]:{},y=e.documentElement;y.dataset.theme=n;let w=i??a;s||(0,l.a.b)(y,v(t[n],w)),y.dataset.accentSource=t[n].accentSource??"custom";let k=t[n].presetId??"codex";y.dataset.appearancePreset=k;let _=x(t[n],n);function S(e){function n(n){let s=t[n],l=m((s.presetId??"codex")===e?s:g(void 0,n,e,a),n,a,r,o,i);return f&&"codex"===e&&(0,u.a.a)(l,n),h&&"system"!==b&&Object.assign(l,p),l}return{light:n("light"),dark:n("dark")}}y.classList.toggle("chatgpt-theme",_);let C=S(k),I="system"===b?p:void 0,A=(0,l.a.a)(e,C,I);return d&&function(){try{let a=t["light"===n?"dark":"light"].presetId??"codex";e.defaultView?.localStorage.setItem(c.a.a,JSON.stringify({accountId:y.dataset.themeAccountId??null,userId:y.dataset.themeUserId??null,contrastPreference:b??"system",css:A,accountAccent:o??null,alternateCss:a===k?void 0:(0,l.a.c)(S(a),I),variant:n,light:{accent:v(t.light,w),preset:t.light.presetId??"codex",chatGpt:x(t.light,"light")},dark:{accent:v(t.dark,w),preset:t.dark.presetId??"codex",chatGpt:x(t.dark,"dark")}}))}catch{}}(),h&&null!=I&&(Object.assign(C.light,I),Object.assign(C.dark,I)),C}function x(e,t){let n=d.a[t];return e.contrast===n.contrast&&e.ink===n.ink&&e.surface===n.surface}new WeakMap,n.d(t,{a:()=>f.a,b:()=>f.b,c:()=>y,d:()=>h,e:()=>m,f:()=>g,g:()=>v})}),pN1V:(function(e,t,n){var a=n.zO("NEWv",8),r=n.zO("SMzt",8),o=n.zO("k2as",8);let i="codex.browser.appThemes.v1";function s(){if("u">typeof document){let e=d(document)?.contrastPreference;return"boolean"==typeof e?e:"system"}let e=globalThis.document?.documentElement.dataset.startupContrast;return"high"===e||"normal"===e?"high"===e:"system"}function l(e,t){let n=e.documentElement;if(n.dataset.theme===t)return;n.dataset.theme=t;let a=d(e),i=a?.[t],s=e.querySelector("style[data-codex-app-themes]");if(null==s||"string"!=typeof a?.css||"boolean"!=typeof i&&("string"!=typeof i?.preset||"boolean"!=typeof i.chatGpt))return;let l=a.variant!==t&&"string"==typeof a.alternateCss?a.alternateCss:a.css;s.textContent!==l&&(s.textContent=l),"boolean"!=typeof i&&(n.dataset.appearancePreset=i.preset),(0,o.a.b)(n,"boolean"==typeof i?void 0:r.a.a.find(e=>e===i.accent)),n.classList.toggle("chatgpt-theme","boolean"==typeof i?i:i.chatGpt)}function c(e,t){if("u"<typeof document||null==t)return null;let{dataset:n}=document.documentElement;if(n.themeAccountId!==e||n.themeUserId!==t)return null;let r=d(document);if(null==r)return null;if(void 0!==r.accountAccent)return a.a.b.find(e=>e===r.accountAccent)??null;let o=document.querySelector("style[data-codex-app-themes]")?.textContent;return null!=o&&(o===r.css||o===r.alternateCss)?void 0:null}function d(e){let{dataset:t}=e.documentElement;try{let n=e.defaultView?.localStorage.getItem(i),a=null==n?null:JSON.parse(n);return a?.accountId===(t.themeAccountId??null)&&a.userId===(t.themeUserId??null)?a:null}catch{return null}}n.d(t,{a:()=>i,b:()=>l,c:()=>c,d:()=>s})}),Wgqj:(function(e,t,n){var a=n.zO("m8yg",8),r=n("m8yg");function o(e){let t=(t,n)=>"dark"===e?n:t,n=a.a.a[e],r=t("#5d5d5d","#cdcdcd"),o=t("#8f8f8f","#afafaf"),i=t(n.ink,"#ffffff"),s=t("#ffffff","#303030"),l=t("#ffffff","#1b1b1b"),c=t("#f3f3f3","#303030"),d=t("#0000000d","#ffffff1a"),u=t("#0000001a","#ffffff0d"),f=t("#0000001a","#ffffff26"),p=t("#00000026","#ffffff33"),h=t("rgb(0 0 0 / 15%)","rgb(255 255 255 / 15%)"),g=t("#0000000d","#ffffff0d"),m=t("#ffffff","#0d0d0d");return{"--app-color-text-secondary":r,"--app-color-text-primary-solid":m,"--app-color-background-application-menu":l,"--app-color-background-button-primary":n.ink,"--app-color-background-button-primary-active":t("#000000e5","#ffffffe5"),"--app-color-background-button-primary-hover":t("#000000cc","#ffffffcc"),"--app-color-background-button-primary-inactive":n.ink,"--app-color-background-button-secondary":c,"--app-color-background-button-secondary-active":u,"--app-color-background-button-secondary-hover":d,"--app-color-background-button-secondary-inactive":"transparent","--app-color-background-button-tertiary":"transparent","--app-color-background-button-tertiary-active":u,"--app-color-background-button-tertiary-hover":d,"--color-background-callout-surface":t("#f3f3f3","#414141"),"--color-background-security-recommendation":"#f6f6f6","--app-color-ads-background-secondary":t("#e8e8e8","#303030"),"--app-color-ads-background-secondary-press":t("rgb(0 0 0 / 5%)","rgb(255 255 255 / 5%)"),"--app-color-ads-border-medium":h,"--app-color-ads-text-primary":t("#0d0d0d","#ffffff"),"--app-color-background-control":s,"--color-background-control-opaque":s,"--color-background-composer-action-bar":c,"--app-color-background-editor-opaque":t("#f9f9f9","#212121"),"--app-color-background-elevated-primary":l,"--app-color-background-elevated-primary-opaque":l,"--app-color-background-elevated-secondary":c,"--app-color-background-elevated-secondary-opaque":c,"--app-color-background-elevated-tertiary-opaque":t(c,"#212121"),"--color-background-mode-toggle-track":t("rgb(13 13 13 / 3%)","#131313"),"--color-background-mode-toggle-selected":l,"--color-background-panel":n.surface,"--app-color-background-surface":n.surface,"--app-color-background-card":t("#ffffff","#212121"),"--app-color-background-surface-under":n.surface,"--app-color-border":f,"--app-color-border-application-menu-separator":f,"--app-color-border-heavy":p,"--app-color-border-light":g,"--color-border-button-outline":h,"--color-background-button-outline-hover":t("#f9f9f9","#2f2f2f"),"--color-text-button-outline":i,"--color-border-mode-toggle-selected":t(f,"transparent"),"--app-color-foreground-application-menu":n.ink,"--app-color-icon-primary":n.ink,"--app-color-icon-secondary":r,"--app-color-icon-tertiary":o,"--app-color-simple-scrim":"#00000080","--app-color-text-button-primary":m,"--app-color-text-button-secondary":n.ink,"--app-color-text-button-tertiary":o,"--app-color-text-foreground":n.ink,"--app-color-text-foreground-secondary":r,"--app-color-text-foreground-tertiary":o,"--color-text-mode-toggle-inactive":r,"--color-text-mode-toggle-primary":i,"--shadow-mode-toggle-selected":t("0 1px 6px 0 rgb(0 0 0 / 5%)","none")}}n.d(t,{a:()=>r.a,b:()=>o})}),J2Hc:(function(e,t,n){let a={850:"#dcdcdc",950:"var(--gray-fixed-75)",975:"var(--gray-fixed-50)"};function r(e,t){let n="dark"===t?4:2.5;e["--wallpaper-tint-enabled"]="true",e["--wallpaper-chrome-fill"]=o(e["light"===t?"--app-color-background-surface-under":"--app-color-background-editor-opaque"]);let r=o(e["--app-color-background-surface"]);for(let t of(e["--app-shell-sidebar-docked-background"]=`color-mix(in srgb, ${r} 50%, transparent)`,e["--wallpaper-sidebar-text"]=o("var(--app-color-text-foreground)"),"initial"===e["--app-color-text-secondary"]&&(e["--app-color-text-secondary"]=`color-mix(in srgb, ${e["--app-color-text-foreground"]} 65%, transparent)`),["--app-color-text-secondary","--app-color-text-foreground-secondary","--app-color-text-foreground-tertiary"]))e[t]=o(e[t]);for(let[t,n]of Object.entries(e))(/^--app-color-background-(editor|elevated|control|surface-under|button-tertiary)/.test(t)||"--color-background-composer-action-bar"===t||"--color-background-callout-surface"===t||"--app-color-background-surface"===t||"--color-background-panel"===t||"--color-background-control-opaque"===t)&&(e[t]=o(n));for(let n of[0,25,50,75,100,150,200,250,300,350,400,450,500,550,600,650,700,750,800,850,900,925,950,975,1e3]){let r=`var(--gray-fixed-${n})`;"dark"===t&&(r=a[n]??`var(--gray-fixed-${1e3-n})`),e[`--gray-${n}`]=o(r)}function o(e){return`color-mix(in oklab, ${e}, oklab(from var(--wallpaper-average-color, ${e}) none a b / none) ${n}%)`}}n.d(t,{a:()=>r})}),H1qC:(function(e,t,n){let a=(0,n("PsLZ").createContext)(void 0);n.d(t,{a:()=>a})}),idUV:(function(e,t,n){var a=n("PsLZ");let r=()=>()=>{},o=()=>!0,i=()=>!1;function s(){return(0,a.useSyncExternalStore)(r,o,i)}n.d(t,{a:()=>s})}),F2qa:(function(e,t,n){e.exports=n.p+"assets/fallen-pet.6711e7a4c7.avif"}),y7gX:(function(e,t,n){var a=n("Kkz8");n("PsLZ"),t.a=e=>(0,a.jsxs)("svg",{width:24,height:24,viewBox:"0 0 24 24",fill:"none",xmlns:"http://www.w3.org/2000/svg",...e,children:[(0,a.jsx)("path",{opacity:.3,d:"M18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12ZM20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12Z",fill:"currentColor"}),(0,a.jsx)("path",{d:"M12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12H6C6 15.3137 8.68629 18 12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6V4Z",fill:"currentColor"})]})}),fLln:(function(e,t,n){var a=n("Kkz8"),r=n("PsLZ");let o=(0,r.createContext)(null),i="u"<typeof window?r.useEffect:r.useLayoutEffect;function s(e){let{tracer:t,interactionId:n,children:i}=e,s=l(),c=(0,r.useMemo)(()=>t?{tracer:t,interactionId:n??null,sectionPath:[]}:s&&void 0!==n?{...s,interactionId:n,sectionPath:[]}:s,[t,n,s]);return(0,a.jsx)(o.Provider,{value:c,children:i})}function l(){return(0,r.useContext)(o)}function c(e){let{name:t,children:n}=e,i=l(),s=(0,r.useMemo)(()=>i?{...i,sectionPath:[...i.sectionPath,t]}:null,[i,t]);return(0,a.jsx)(o.Provider,{value:s,children:n})}function d(e){return!function(e){let{active:t=!0,name:n,description:a,startTime:o,metadata:s}=e,c=l(),d=(0,r.useRef)(s),u=(0,r.useRef)(null);i(()=>{d.current=s},[s]),i(()=>{if(!t||!c?.interactionId||!c.tracer.isActive(c.interactionId))return;let{tracer:e,interactionId:r,sectionPath:i}=c,s=e.addHold(r,{name:n,description:a,startTime:o,metadata:d.current,sectionPath:i});return u.current={tracer:e,interactionId:r,holdId:s},()=>{u.current=null,e.releaseHold(r,s)}},[c,t,n,a,o]),i(()=>{let e=u.current;e&&s&&e.tracer.isActive(e.interactionId)&&e.tracer.addMetadata(e,s)},[s])}(e),null}function u(e){let{name:t,description:n,fallback:o,children:i}=e;return(0,a.jsx)(r.Suspense,{fallback:(0,a.jsxs)(a.Fragment,{children:[(0,a.jsx)(d,{name:t,description:n}),o]}),children:i})}function f(e){let{name:t,active:n}=e,a=l(),o=(0,r.useRef)(null);return i(()=>{let e=a?.interactionId;if(!e)return;if((o.current?.id!==e||o.current.tracer!==a.tracer)&&(o.current={tracer:a.tracer,id:e,settled:!1}),!n){o.current.settled=!0;return}if(o.current.settled||!a.tracer.isActive(e))return;let r=a.tracer.addHold(e,{name:t,sectionPath:a.sectionPath});return()=>{a.tracer.releaseHold(e,r)}},[a,t,n]),null}n.d(t,{a:()=>c,b:()=>d,c:()=>f,d:()=>s,e:()=>u,f:()=>l})}),iXf8:(function(e,t,n){let a={dark:{accent:"#339cff",contrast:60,fonts:{code:null,ui:null},ink:"#ffffff",opaqueWindows:!1,semanticColors:{diffAdded:"#00cf99",diffRemoved:"#ff3547",skill:"#ad7bf9"},surface:"#181818"},light:{accent:"#339cff",contrast:45,fonts:{code:null,ui:null},ink:"#1a1c1f",opaqueWindows:!1,semanticColors:{diffAdded:"#00a56e",diffRemoved:"#e9002e",skill:"#924ff7"},surface:"#ffffff"}};n.d(t,{a:()=>a})}),u91B:(function(e,t,n){var a=n("F8bn"),r=n("UDOE"),o=n("GNeG");let i="#000000",s="#ffffff";function l(e,t,n){return r.b(r.a(r.d(e),r.d(t),n))}function c(e,t){let n=o.b(r.d(e))+.05,a=o.b("string"==typeof t?r.d(t):t)+.05;return Math.max(n,a)/Math.min(n,a)}function d(e,t){return Math.abs(a.a(r.d(e),"string"==typeof t?r.d(t):t))}function u(e){return d(i,e)>d(s,e)?i:s}function f(e,t){if(t&&c(t,e)>=4.5)return t;let n=u(e);return c(n,e)>=4.5?n:n===i?s:i}let p=[.25,.4,.55,.75,1],h=[.5,.65,.75,.9,1];function g(e){return m(e,[e.surface],e.link)}function m(e,t,n){let{accent:a,surface:r,foreground:o,ring:u}=e,f=e=>Math.min(...t.map(t=>c(e,t))),g=e=>Math.min(...t.map(t=>d(e,t))),m=n?.foreground??a,b=p.map(e=>l(m,i,e)),v=h.map(e=>l(m,s,e)),y=[m,...g(i)>g(s)?[...b,...v]:[...v,...b],...o?[o]:[]].filter(e=>f(e)>=4.5),x=n&&f(n.foreground)>=4.5?n.foreground:y.find(e=>g(e)>=60)??y.reduce((e,t)=>g(t)>g(e)?t:e),w=y.slice(y.indexOf(x)+1).find(e=>e!==x)??y.find(e=>e!==x),k=n?.hover&&f(n.hover)>=4.5?n.hover:w??x,_=u??a;return{"--color-text-accent":x,"--color-text-accent-hover":k,"--color-ring-accent":c(_,r)>=3?_:x}}function b(e){let{accent:t,surface:n}=e,a=(e,t)=>r.a(r.d(n),r.d(e),t),o=e=>[n,...[.1,.17,.25].map(t=>a(e,t))],l=[t,i].find(e=>c(e,n)>=1.1&&[i,s].some(t=>o(e).every(e=>c(t,e)>=4.5)))??s,d=m(e,o(l)),u=d["--color-text-accent"];return{...d,"--color-text-accent-soft":u,"--color-border-accent-outline":c(n,a(t,.45))>=3?v(t,45):u,...y(l),...e.link&&{...g(e),...x(u,d["--color-text-accent-hover"])}}}function v(e,t){return`color-mix(in srgb, ${e} ${t}%, transparent)`}function y(e){return{"--color-background-accent-soft-alpha":v(e,10),"--color-background-accent-soft-alpha-hover":v(e,17),"--color-background-accent-soft-alpha-active":v(e,25)}}function x(e,t){return{"--color-border-accent-outline-hover":e,"--color-text-accent-ghost":e,"--color-text-accent-ghost-hover":t,"--color-text-accent-outline":e,"--color-text-accent-outline-hover":t}}let w={...x("var(--color-text-accent)","var(--color-text-accent-hover)"),"--color-background-accent-ghost-hover":"var(--color-background-accent-soft-alpha-hover)","--color-background-accent-ghost-active":"var(--color-background-accent-soft-alpha-active)","--color-background-accent-outline-hover":"var(--color-background-accent-soft-alpha-hover)","--color-background-accent-outline-active":"var(--color-background-accent-soft-alpha-active)","--color-background-accent-soft-alt":"var(--color-background-accent-soft-alpha)","--color-border-accent-soft-alt":"var(--color-border-accent-outline)","--color-text-accent-soft-alt":"var(--color-text-accent-soft)","--checkbox-checked-background-color":"var(--color-background-accent-solid)","--checkbox-checked-mark-color":"var(--color-text-accent-solid)","--switch-track-color-checked":"var(--color-background-accent-solid)","--switch-thumb-color-checked":"var(--color-text-accent-solid)","--switch-track-color-checked-disabled":"color-mix(in srgb, var(--switch-track-color-checked) 50%, transparent)"};function k(e){return{"--color-accent":e.accent,"--color-text-on-accent":f(e.accent),...function(e,t){let n=t?.background??e,a=t?f(n,t.foreground):u(e),p=o.b(r.d(a))<=o.b(r.d(n))?s:i,h=n;for(let e=1;4.5>c(a,h);e++)h=l(n,p,e/100);let g=3>d(h,p);g&&4.5>c(a,l(h,a,.24))&&(a=f(h));let m=g?a:p,b=l(n,m,.12),v=b!==h&&c(a,b)>=4.5?n:h,y=l(v,m,.12),x=l(v,m,.24);if(t?.hover&&t.hover.toLowerCase()!==h.toLowerCase()&&c(a,t.hover)>=4.5){let e=t.hover.toLowerCase(),n=[l(e,m,.12),x,l(e,h,.5),y].find(t=>t!==e&&t!==h.toLowerCase()&&c(a,t)>=4.5);n&&(y=e,x=n)}return{"--color-background-accent-solid":h,"--color-background-accent-solid-hover":y,"--color-background-accent-solid-active":x,"--color-text-accent-solid":a}}(e.accent,e.solid),...w,...b(e)}}function _(){return{"--color-accent":"var(--blue-400)","--color-text-on-accent":"var(--black)","--color-background-accent-solid":"var(--color-background-neutral-solid)","--color-background-accent-solid-hover":"light-dark(var(--gray-700), var(--gray-900))","--color-background-accent-solid-active":"light-dark(var(--gray-600), var(--gray-850))","--color-text-accent-solid":"var(--color-text-neutral-solid)","--color-background-accent-soft-alpha":"var(--color-background-neutral-soft-alpha)","--color-background-accent-soft-alpha-hover":"var(--color-background-secondary-soft-alpha-hover)","--color-background-accent-soft-alpha-active":"var(--color-background-secondary-soft-alpha-active)","--color-background-accent-soft-alt":"var(--alpha-05)","--color-border-accent-soft-alt":"var(--alpha-06)","--color-text-accent-soft":"var(--color-text-emphasis)","--color-text-accent-soft-alt":"var(--color-text-emphasis)","--color-background-accent-outline-hover":"var(--color-background-secondary-outline-hover)","--color-background-accent-outline-active":"var(--color-background-secondary-outline-active)","--color-border-accent-outline":"var(--color-border-secondary-outline)","--color-border-accent-outline-hover":"var(--color-border-secondary-outline-hover)","--color-text-accent-outline":"var(--color-text-emphasis)","--color-text-accent-outline-hover":"var(--color-text-emphasis)","--color-background-accent-ghost-hover":"var(--color-background-secondary-ghost-hover)","--color-background-accent-ghost-active":"var(--color-background-secondary-ghost-active)","--color-text-accent-ghost":"var(--color-text)","--color-text-accent-ghost-hover":"var(--color-text)","--color-text-accent":"light-dark(var(--blue-500), var(--blue-300))","--color-text-accent-hover":"light-dark(var(--blue-800), var(--blue-400))","--color-ring-accent":"light-dark(var(--blue-500), var(--blue-400))","--checkbox-checked-background-color":"var(--gray-900)","--checkbox-checked-mark-color":"var(--gray-0)","--switch-track-color-checked":"var(--blue-400)","--switch-thumb-color-checked":"var(--switch-thumb-color)","--switch-track-color-checked-disabled":"color-mix(in srgb, var(--switch-track-color-checked) 50%, transparent)"}}n.d(t,{a:()=>w,b:()=>k,c:()=>g,d:()=>b,e:()=>_,f:()=>y})}),F8bn:(function(e,t,n){function a(e){let t=(e.red/255)**2.4*.2126729+(e.green/255)**2.4*.7151522+(e.blue/255)**2.4*.072175;return t>=.022?t:t+(.022-t)**1.414}n.d(t,{},{a:function(e,t){let n=a(e),r=a(t);if(5e-4>Math.abs(r-n))return 0;let o=r>n?(r**.56-n**.57)*1.14:(r**.65-n**.62)*1.14;return .1>Math.abs(o)?0:(o>0?o-.027:o+.027)*100}})}),Vqhh:(function(e,t,n){n.d(t,{a:()=>k,b:()=>w,c:()=>_,d:()=>S,e:()=>x});var a=n.zO("NEWv",8),r=n.zO("u91B",8),o=a.a,i=r.a;let s={light:{surface:"#f5f5f5",foreground:"#0d0d0d"},dark:{surface:"#0e0e0e",foreground:"#fcfcfc"}};function l(e){let t=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,n=t(Number.parseInt(e.slice(1,3),16)/255),a=t(Number.parseInt(e.slice(3,5),16)/255),r=t(Number.parseInt(e.slice(5,7),16)/255),o=Math.cbrt(.4122214708*n+.5363325363*a+.0514459929*r),i=Math.cbrt(.2119034982*n+.6806995451*a+.1073969566*r),s=Math.cbrt(.0883024619*n+.2817188376*a+.6299787005*r);return{l:.2104542553*o+.793617785*i-.0040720468*s,a:1.9779984951*o-2.428592205*i+.4505937099*s,b:.0259040371*o+.7827717662*i-.808675766*s}}let c=[["info","blue"],["danger","red"],["success","green"],["warning","orange"],["caution","yellow"],["discovery","purple"]];var d=n("UDOE");let u={blue:{25:"#f6fafe",50:"#e8f3fe",200:"#63a8f8",300:"#539af8",400:"#3a83f7",500:"#2c67c5",600:"#1f4e94",700:"#173e76",800:"#133463",900:"#0c274a"},green:{25:"#effaf3",50:"#def3e5",200:"#83d197",300:"#6bc67f",400:"#53b559",500:"#48a04c",600:"#3a843f",700:"#2c6732",800:"#1f4e25",900:"#14361a"},yellow:{25:"#fefbee",50:"#fdf6dc",200:"#f9dc78",300:"#f8d45d",400:"#f6c543",500:"#d9a337",600:"#b8802b",700:"#95611f",800:"#734615",900:"#51300c"},pink:{25:"#fef8fb",50:"#fdedf4",200:"#f8a6c8",300:"#f68ebc",400:"#f077af",500:"#cf6194",600:"#ab4f7a",700:"#873e60",800:"#663049",900:"#462132"},orange:{25:"#fdf5f1",50:"#fbe8db",200:"#f1a275",300:"#ef8b57",400:"#ee7c37",500:"#d25e28",600:"#ac4f23",700:"#87401d",800:"#653218",900:"#45240d"},purple:{25:"#f8f5fd",50:"#ede5fc",200:"#b897f4",300:"#a67df2",400:"#8952ee",500:"#7849d1",600:"#643cae",700:"#4e2f88",800:"#3b2366",900:"#291947"}},{blue:f,green:p,yellow:h,pink:g,orange:m,purple:b}=u,v={blue:[f[500],f[600],f[700],"#ffffff"],green:[p[600],p[700],p[800],"#ffffff"],yellow:[h[400],h[300],h[200],"#000000"],pink:[g[600],g[700],g[800],"#ffffff"],orange:[m[600],m[700],m[800],"#ffffff"],purple:[b[400],b[500],b[600],"#ffffff"]},y={...v,yellow:[h[500],h[400],h[300],"#000000"],purple:[b[500],b[600],b[700],"#ffffff"]};function x(e){return"default"===e||"black"===e}function w(e,t){let n=!(arguments.length>2)||void 0===arguments[2]||arguments[2],a="dark"===t,r=x(e),o=u[r?"blue":e],i=500;"yellow"===e?i=a?400:600:a&&("pink"===e||"orange"===e)&&(i=400);let s=`${o[300]}59`;a&&(s=r?`${o[200]}66`:`${o[400]}${"yellow"===e?"80":"99"}`);let l=o[a?700:50],c=o[a?25:900];(r||!n)&&(l=a?"rgb(50 50 50 / 85%)":"rgb(233 233 233 / 50%)",c=a?"#ffffff":"#0d0d0d");let d="blue"===e||a&&"pink"!==e?500:400;return{accent:o["purple"===e?300:400],text:o[i],soft:o[a?800:50],submitBackground:r?a?"#ffffff":"#000000":o[d],submitText:r&&a?"#000000":"#ffffff",userMessageBackground:l,userMessageText:c,selection:s,attributionHighlight:r?a?"#734615":"#fcefbe":s}}function k(e){let{theme:t,variant:n}=e,a=e.effectiveAccountAccent??S(t.accent,"blue"),r=null==a||x(a)?"blue":a,o=function(e){let{theme:t,preset:n,selected:a}=e,r="chatgpt"===t.accentSource,o=r&&null!=a&&!x(a)?a:void 0,s="custom"===n.accentSource,l=t.surface!==n.surface||t.ink!==n.ink||t.contrast!==n.contrast,c={accent:t.accent,surface:e.surface,foreground:t.ink};if(!r&&(t.accent.toLowerCase()!==n.accent.toLowerCase()||!s&&"custom"===t.accentSource))return{variables:i.b(c),personalized:!0,editedSurface:l};let d=null!=o||s&&!r,f=l||null!=o&&s,p={};return null!=o?p=function(e,t){let n=!(arguments.length>2)||void 0===arguments[2]||arguments[2];if(x(e))return{};let a="dark"===t,r=w(e,t),{accent:o}=r,s=u[e],l="purple"===e?500:"blue"===e?600:700,c="purple"===e?600:"blue"===e?700:800,d=s[a?200:l],[f,p,h,g]=(a?y:v)[e];return{"--color-accent":o,"--color-text-on-accent":"#000000","--color-background-accent-solid":f,"--color-background-accent-solid-hover":p,"--color-background-accent-solid-active":h,"--color-text-accent-solid":g,"--color-text-accent":d,"--color-text-accent-hover":s[a?50:c],"--color-text-accent-soft":a||"purple"!==e?d:s[600],"--color-ring-accent":a||"blue"===e?o:d,"--color-border-accent-outline":d,...i.f(o),...i.a,...n&&{"--link-primary-text-color":r.text,"--link-primary-text-color-hover":r.text}}}(o,e.variant,!f):d||(s&&(p=i.e()),null!=e.defaultAccent&&(p["--color-accent"]=e.defaultAccent)),f&&Object.assign(p,d?i.d(c):i.c(c)),{variables:p,personalized:d,editedSurface:l}}(e);return Object.assign(o.variables,function(e,t,n){let a=s[n];if(e.toLowerCase()===a.surface&&t.toLowerCase()===a.foreground)return{"--content-chromatic-channels":"l a b","--content-neutral-channels":"l a b"};let r=l(e),o=l(t),i=l(a.surface),c=l(a.foreground),d=`clamp(0, (l - ${i.l.toFixed(8)}) / ${(c.l-i.l).toFixed(8)}, 1)`,u=e=>{let t=r[e]-i[e],n=o[e]-c[e];return`${(.12*t).toFixed(8)} + ${d} * ${(.12*(n-t)).toFixed(8)}`},f=`clamp(0, l + clamp(-0.015, ${u("l")}, 0.015), 1)`,p=Math.min(1.03,Math.max(.97,1+.1*(Math.abs(o.l-r.l)-Math.abs(c.l-i.l)))).toFixed(8),h=u("a"),g=u("b"),m=`min(1, 0.01 / max(hypot((${h}), (${g})), 0.00000001))`;return{"--content-chromatic-channels":`${f} calc(a * ${p}) calc(b * ${p})`,"--content-neutral-channels":`${f} calc(a * ${p} + (${h}) * ${m}) calc(b * ${p} + (${g}) * ${m})`}}(e.contentSurface,t.ink,n),{"--color-chart-sequential-1":`var(--${r}-${"light"===n?75:800})`,"--color-chart-sequential-2":`var(--${r}-${"light"===n?200:600})`,"--color-chart-sequential-3":`var(--${r}-400)`,"--color-chart-sequential-4":`var(--${r}-${"light"===n?600:200})`}),o.editedSurface&&t.palette&&Object.assign(o.variables,function(e,t){let{appearance:n,surface:a,foreground:r,palette:o}=e,i={};if(null==o)return i;let s=d.d(a);if("custom-surface-text"===t&&d.f(n,s))return i;let l=d.d(r);for(let[e,a]of c){let r=o[a];if(null==r)continue;let c=d.d(r);"palette"===t&&Object.assign(i,d.c(e,a,c,n)),i[`--color-text-${e}`]=d.e(e,a,c,n,s,l)}return i}({appearance:n,surface:e.surface,foreground:t.ink,palette:t.palette},"custom-surface-text")),o}function _(e,t){return w(e,t).submitBackground}function S(e,t){let n=e.trim();if(!/^#[0-9a-fA-F]{6}$/.test(n))return null;let a=C(n),r=(a[0]+a[1]+a[2])/3,i=I(a,[r,r,r]),s=null,l=1/0;for(let e of o.b){let n="default"===e?t:e,r=x(n),o=i;if(!r){o=1/0;let e=null;for(let t of Object.values(u[n])){let n=C(t);null!=e&&(o=Math.min(o,function(e,t,n){let a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]],r=Math.min(1,Math.max(0,((e[0]-t[0])*a[0]+(e[1]-t[1])*a[1]+(e[2]-t[2])*a[2])/(a[0]**2+a[1]**2+a[2]**2)));return I(e,[t[0]+r*a[0],t[1]+r*a[1],t[2]+r*a[2]])}(a,e,n))),e=n}}let c="default"===s&&"default"!==e;(o<l||o===l&&c)&&(s=e,l=o)}return s}function C(e){return[Number.parseInt(e.slice(1,3),16),Number.parseInt(e.slice(3,5),16),Number.parseInt(e.slice(5,7),16)]}function I(e,t){return(e[0]-t[0])**2+(e[1]-t[1])**2+(e[2]-t[2])**2}}),UDOE:(function(e,t,n){var a=n("F8bn");let r={red:0,green:0,blue:0},o={red:255,green:255,blue:255},i=[25,50,75,100,200,300,400,500,600,700,800,900,950,1e3],s={info:[500,200,600,300],danger:[700,500,600,400],success:[700,400,600,400],warning:[700,500,700,400],caution:[700,500,800,400],discovery:[700,500,600,200]},l={info:400,danger:500,warning:500,caution:600,discovery:400};function c(e,t){return t<400?h(e,o,(400-t)/400):h(e,r,(t-400)/625)}function d(e){let{red:t,green:n,blue:a}=e;return"#"+[t,n,a].map(e=>Math.round(e).toString(16).padStart(2,"0")).join("")}function u(e,t,n){return"number"==typeof e?`var(--${t}-${e})`:"ink"===e?d(n):`var(--${e})`}function f(e,t,n,s,l,d){let u=l?i.filter(e=>e<=n).reverse():i.filter(e=>e>=n),f=n,p=-1;for(let n of[...u,"ink","black","white"]){let i="number"==typeof n?c(e,n):({ink:t,black:r,white:o})[n],l=Math.min(...(d?[...s,h(c(e,75),i,.1168)]:s).map(e=>Math.abs(a.a(i,e))));if(l>=60)return n;l>p&&(f=n,p=l)}return f}let p={light:{red:239,green:241,blue:199},dark:{red:52,green:53,blue:65}};function h(e,t,n){return{red:e.red+(t.red-e.red)*n,green:e.green+(t.green-e.green)*n,blue:e.blue+(t.blue-e.blue)*n}}n.d(t,{},{a:h,b:d,c:function(e,t,n,p){let g={};for(let e of i)g[`--${t}-${e}`]=d(c(n,e));let m=e=>`var(--${t}-${e})`;function b(e){let t=c(n,e),i=Math.abs(a.a(r,t))>Math.abs(a.a(o,t)),s=i?Math.min(t.red,t.green,t.blue)>223:32>Math.max(t.red,t.green,t.blue),l=e+(i?-200:200),u=s?h(t,i?r:o,.12):c(n,l);return{text:i?"var(--black)":"var(--white)",active:s?d(u):m(l),hover:d(h(t,u,.5))}}let v=`--color-background-${e}`,y=`--color-text-${e}`,x=b("success"===e?500:l[e]),w="success"===e?b(600):x,k=e=>x[e]===w[e]?x[e]:`light-dark(${x[e]}, ${w[e]})`;g[`${y}-solid`]=k("text"),g[`${v}-solid-active`]=k("active"),g[`${v}-solid-hover`]=k("hover");let _=c(n,75),S=f(n,r,s[e]["dark"===p?3:2],[c(n,50),_],!1,!0),C="number"==typeof S?c(n,S):"white"===S?o:r,I=h(_,C,.04);for(let e of(g[`${y}-soft`]=u(S,t,r),g[`${v}-soft-hover`]=d(I),g[`${v}-soft-active`]=d(h(I,C,.08)),g[`${v}-soft-alpha-active`]=`color-mix(in srgb, ${m(400)} 25%, transparent)`,g[`${v}-soft-alpha-hover`]=`color-mix(in srgb, var(--${t}-a50), var(${v}-soft-alpha-active))`,["outline","ghost"]))g[`${v}-${e}-active`]=`var(${v}-soft-alpha-active)`,g[`${y}-${e}`]=`var(${y})`,g[`${y}-${e}-hover`]=`var(${y})`;return g[`${y}-soft-alpha`]=`var(${y})`,g[`${y}-surface`]=`var(${y})`,g},d:function(e){if(!/^#[\da-f]{6}$/i.test(e))throw TypeError("Semantic palette colors must be opaque #rrggbb values");return{red:Number.parseInt(e.slice(1,3),16),green:Number.parseInt(e.slice(3,5),16),blue:Number.parseInt(e.slice(5,7),16)}},e:function(e,t,n,a,r,o){let i="dark"===a;return u(f(n,o,s[e][+!!i],[r,h(r,n,.25)],i,!1),t,o)},f:function(e,t){let n=p[e];return"light"===e?t.red>=n.red&&t.green>=n.green&&t.blue>=n.blue:t.red<=n.red&&t.green<=n.green&&t.blue<=n.blue}})}),GNeG:(function(e,t,n){var a=n("iXf8");let r={blue:0,green:0,red:0},o={blue:255,green:255,red:255},i={dark:a.a.dark.contrast,light:a.a.light.contrast},s={dark:.16,light:.04},l={dark:.0015,light:.0012},c={dark:.03,light:.18},d={dark:.03,light:.008};function u(e,t){var n,u,m,v,y,k,_,S,C,I,A,P,E;let L,O,j,R,M,T,N,z,D,U,F,B,H,q,$,V,W,G,K,Z,J,X,Y=(n=e,u=t,T=(m=n.contrast,O=(L=i[u])/100,j=m/100+(m-L)/60*.7,m<=L?j:O+(j-O)*2),N=f(n.surface),z=f(n.ink),D=f(n.accent),U="light"===u?g(N,o,.12):g(N,z,.07),F=(v=n,y=N,k=z,R=i[_=u],M=s[_]+(v.contrast-R)*l[_],"light"===_?h(y,k,M):h(y,r,M)),{accent:D,contrast:T,editorBackground:U,ink:z,surface:N,surfaceUnder:F,theme:n,variant:u}),Q="light"===t?(B=.04+.02*(S=Y).contrast,H=g(S.surface,o,.09+.04*S.contrast),q=g(S.surface,o,.08+.08*S.contrast),$=g(S.surface,o,.16+.12*S.contrast),{accentBackground:h(S.surface,S.accent,.11+.04*S.contrast),accentBackgroundActive:h(S.surface,S.accent,.13+.05*S.contrast),accentBackgroundHover:h(S.surface,S.accent,.12+.045*S.contrast),border:p(S.ink,.06+.04*S.contrast),borderFocus:S.theme.accent,borderHeavy:p(S.ink,.09+.06*S.contrast),borderLight:p(S.ink,.04+.02*S.contrast),buttonPrimaryBackground:S.theme.ink,buttonPrimaryBackgroundActive:p(S.ink,.1+.12*S.contrast),buttonPrimaryBackgroundHover:p(S.ink,.05+.06*S.contrast),buttonPrimaryBackgroundInactive:p(S.ink,.18+.14*S.contrast),buttonSecondaryBackground:p(S.ink,B),buttonSecondaryBackgroundActive:p(S.ink,.03+.02*S.contrast),buttonSecondaryBackgroundHover:p(S.ink,.04+.03*S.contrast),buttonSecondaryBackgroundInactive:p(S.ink,.01+.02*S.contrast),buttonTertiaryBackground:p(S.ink,0),buttonTertiaryBackgroundActive:p(S.ink,.16+.08*S.contrast),buttonTertiaryBackgroundHover:p(S.ink,.08+.04*S.contrast),controlBackground:p(H,.96),controlBackgroundOpaque:w(H),elevatedPrimary:p($,.96),elevatedPrimaryOpaque:w($),elevatedSecondary:p(q,.96),elevatedSecondaryOpaque:w(q),elevatedTertiaryOpaque:h(q,S.ink,B),iconAccent:S.theme.accent,iconPrimary:S.theme.ink,iconSecondary:p(S.ink,.65+.1*S.contrast),iconTertiary:p(S.ink,.45+.1*S.contrast),simpleScrim:p(r,.08+.04*S.contrast),textAccent:S.theme.accent,textButtonPrimary:S.theme.surface,textButtonSecondary:S.theme.ink,textButtonTertiary:p(S.ink,.45+.1*S.contrast),textForeground:S.theme.ink,textForegroundSecondary:p(S.ink,.65+.1*S.contrast),textForegroundTertiary:p(S.ink,.45+.1*S.contrast)}):(W=g((C=Y).surface,C.ink,.06+.05*C.contrast),G=g(C.accent,o,.3+.15*C.contrast),K=g(C.surface,r,.38+.12*C.contrast),Z=g(C.surface,C.ink,.08+.08*C.contrast),{accentBackground:h(r,C.accent,.2+.08*C.contrast),accentBackgroundActive:h(r,C.accent,.22+.12*C.contrast),accentBackgroundHover:h(r,C.accent,.21+.1*C.contrast),border:p(C.ink,.06+.04*C.contrast),borderFocus:p(G,.7+.1*C.contrast),borderHeavy:p(C.ink,.12+.06*C.contrast),borderLight:p(C.ink,.03+.02*C.contrast),buttonPrimaryBackground:w(K),buttonPrimaryBackgroundActive:p(C.ink,.07+.05*C.contrast),buttonPrimaryBackgroundHover:p(C.ink,.04+.03*C.contrast),buttonPrimaryBackgroundInactive:p(C.ink,.02+.02*C.contrast),buttonSecondaryBackground:p(C.ink,.04+.02*C.contrast),buttonSecondaryBackgroundActive:p(C.ink,.09+.05*C.contrast),buttonSecondaryBackgroundHover:p(C.ink,.06+.03*C.contrast),buttonSecondaryBackgroundInactive:p(C.ink,.02+.03*C.contrast),buttonTertiaryBackground:p(C.ink,.02+.015*C.contrast),buttonTertiaryBackgroundActive:p(C.ink,.07+.05*C.contrast),buttonTertiaryBackgroundHover:p(C.ink,.05+.03*C.contrast),controlBackground:p(W,.96),controlBackgroundOpaque:w(W),elevatedPrimary:p(Z,.96),elevatedPrimaryOpaque:w(Z),elevatedSecondary:p(C.ink,.02+.02*C.contrast),elevatedSecondaryOpaque:h(C.surface,C.ink,.04+.05*C.contrast),elevatedTertiaryOpaque:w(C.editorBackground),iconAccent:w(G),iconPrimary:p(C.ink,.82+.14*C.contrast),iconSecondary:p(C.ink,.65+.1*C.contrast),iconTertiary:p(C.ink,.45+.1*C.contrast),simpleScrim:p(C.ink,.08+.04*C.contrast),textAccent:w(G),textButtonPrimary:w(K),textButtonSecondary:h(C.ink,C.surface,.7+.1*C.contrast),textButtonTertiary:p(C.ink,.45+.1*C.contrast),textForeground:(I=C.theme,V=a.a.dark,I.accent===V.accent&&I.contrast===V.contrast&&I.fonts.code===V.fonts.code&&null==I.fonts.codeFace&&I.fonts.ui===V.fonts.ui&&null==I.fonts.uiFace&&null==I.fonts.content&&null==I.fonts.contentFace&&I.ink===V.ink&&I.opaqueWindows===V.opaqueWindows&&I.semanticColors.diffAdded===V.semanticColors.diffAdded&&I.semanticColors.diffRemoved===V.semanticColors.diffRemoved&&I.surface===V.surface)?"var(--gray-fixed-150)":C.theme.ink,textForegroundSecondary:p(C.ink,.65+.1*C.contrast),textForegroundTertiary:p(C.ink,.42+.13*C.contrast)});return{variables:(A=Y,P=Q,J=g(A.surface,A.ink,.02+.02*A.contrast),{"--color-background-composer-primary":"var(--color-background-primary-solid)","--color-text-composer-primary":"var(--color-text-primary-solid)","--color-background-user-message":"color-mix(in oklab, var(--color-text) 5%, transparent)","--color-text-user-message":"var(--color-text)","--color-background-text-selection":"var(--app-color-background-accent-active)","--color-background-attribution-highlight":"var(--app-color-background-accent-active)","--codex-base-accent":A.theme.accent,"--codex-base-contrast":String(A.theme.contrast),"--codex-base-ink":A.theme.ink,"--codex-base-surface":A.theme.surface,"--app-color-background-accent":P.accentBackground,"--app-color-background-accent-active":P.accentBackgroundActive,"--app-color-background-accent-hover":P.accentBackgroundHover,"--app-color-background-application-menu":x(J),"--app-color-background-button-primary":P.buttonPrimaryBackground,"--app-color-background-button-primary-active":P.buttonPrimaryBackgroundActive,"--app-color-background-button-primary-hover":P.buttonPrimaryBackgroundHover,"--app-color-background-button-primary-inactive":P.buttonPrimaryBackgroundInactive,"--app-color-background-button-secondary":P.buttonSecondaryBackground,"--app-color-background-button-secondary-active":P.buttonSecondaryBackgroundActive,"--app-color-background-button-secondary-hover":P.buttonSecondaryBackgroundHover,"--app-color-background-button-secondary-inactive":P.buttonSecondaryBackgroundInactive,"--app-color-background-button-tertiary":P.buttonTertiaryBackground,"--app-color-background-button-tertiary-active":P.buttonTertiaryBackgroundActive,"--app-color-background-button-tertiary-hover":P.buttonTertiaryBackgroundHover,"--color-background-callout-surface":P.elevatedPrimary,"--app-color-background-control":P.controlBackground,"--color-background-control-opaque":P.controlBackgroundOpaque,"--color-background-composer-action-bar":"light"===A.variant?A.surfaceUnder:P.elevatedSecondaryOpaque,"--app-color-background-editor-opaque":w(A.editorBackground),"--app-color-background-elevated-primary":P.elevatedPrimary,"--app-color-background-elevated-primary-opaque":P.elevatedPrimaryOpaque,"--app-color-background-elevated-secondary":P.elevatedSecondary,"--app-color-background-elevated-secondary-opaque":P.elevatedSecondaryOpaque,"--app-color-background-elevated-tertiary-opaque":P.elevatedTertiaryOpaque,"--color-background-mode-toggle-track":"light"===A.variant?A.surfaceUnder:P.buttonTertiaryBackgroundHover,"--color-background-mode-toggle-selected":"dark"===A.variant?P.controlBackgroundOpaque:`color-mix(in oklab, ${P.controlBackground} 90%, transparent)`,"--color-background-panel":(X="light"===(E=A).variant?o:E.ink,h(E.surface,X,c[E.variant]+E.contrast*d[E.variant])),"--app-color-background-surface":A.theme.surface,"--app-color-background-surface-under":A.surfaceUnder,"--app-color-border":P.border,"--app-color-border-application-menu-separator":"dark"===A.variant?h(J,A.ink,.28):P.borderHeavy,"--app-color-border-focus":P.borderFocus,"--app-color-border-heavy":P.borderHeavy,"--app-color-border-light":P.borderLight,"--color-border-mode-toggle-selected":P.border,"--app-color-decoration-added":A.theme.semanticColors.diffAdded,"--app-color-decoration-deleted":A.theme.semanticColors.diffRemoved,"--app-color-editor-added":p(f(A.theme.semanticColors.diffAdded),"light"===A.variant?.15:.23),"--app-color-editor-deleted":p(f(A.theme.semanticColors.diffRemoved),"light"===A.variant?.15:.23),"--app-color-icon-accent":P.iconAccent,"--app-color-icon-primary":P.iconPrimary,"--app-color-icon-secondary":P.iconSecondary,"--app-color-icon-tertiary":P.iconTertiary,"--app-color-simple-scrim":P.simpleScrim,"--app-color-text-accent":P.textAccent,"--app-color-text-on-accent":w(b(A.accent)),"--app-color-text-button-primary":P.textButtonPrimary,"--app-color-text-button-secondary":P.textButtonSecondary,"--app-color-text-button-tertiary":P.textButtonTertiary,"--app-color-foreground-application-menu":"dark"===A.variant?h(J,A.ink,.875):P.textForeground,"--app-color-text-foreground":P.textForeground,"--app-color-text-foreground-secondary":P.textForegroundSecondary,"--app-color-text-foreground-tertiary":P.textForegroundTertiary,"--color-text-mode-toggle-inactive":`color-mix(in oklab, ${P.textForeground} 80%, transparent)`,"--shadow-mode-toggle-selected":"var(--shadow-md)"}),surfaceUnder:Y.surfaceUnder,accentBackground:Q.accentBackground,accentBackgroundActive:Q.accentBackgroundActive,onAccentForeground:w(b(Y.accent))}}function f(e){let t=e.slice(1);return{blue:Number.parseInt(t.slice(4,6),16),green:Number.parseInt(t.slice(2,4),16),red:Number.parseInt(t.slice(0,2),16)}}function p(e,t){return`rgba(${e.red}, ${e.green}, ${e.blue}, ${Math.min(1,Math.max(0,t)).toFixed(3).replace(/0+$/,"").replace(/\.$/,"")})`}function h(e,t,n){return x(g(e,t,n))}function g(e,t,n){let a=Math.min(1,Math.max(0,n));return{blue:m(e.blue,t.blue,a),green:m(e.green,t.green,a),red:m(e.red,t.red,a)}}function m(e,t,n){return Math.round(e+(t-e)*n)}function b(e){if(e.blue>e.red&&e.blue>e.green){let t=e.blue-Math.min(e.red,e.green),n=((e.red-e.green)/t+4)*60;if(t/e.blue>=.8&&n>=205&&n<=212||t/e.blue>=.6&&n>=218&&n<=233&&.21>=v(e))return o}return v(e)>.179?r:o}function v(e){return .2126*y(e.red)+.7152*y(e.green)+.0722*y(e.blue)}function y(e){let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4}function x(e){return`#${k(e.red)}${k(e.green)}${k(e.blue)}`}function w(e){return`rgb(${e.red}, ${e.green}, ${e.blue})`}function k(e){return e.toString(16).padStart(2,"0")}n.d(t,{a:()=>u,b:()=>v})}),yyKN:(function(e,t,n){n.d(t,{a:()=>r,b:()=>o});var a=JSON.parse('{"absolutely":{"light":{"accent":"#cc7d5e","ink":"#2d2d2b","semanticColors":{"diffAdded":"#00c853","diffRemoved":"#ff5f38"},"surface":"#f9f9f7"},"dark":{"accent":"#cc7d5e","ink":"#f9f9f7","semanticColors":{"diffAdded":"#00c853","diffRemoved":"#ff5f38"},"surface":"#2d2d2b"}},"ayu":{"dark":{"accent":"#e6b450","ink":"#bfbdb6","semanticColors":{"diffAdded":"#70bf56","diffRemoved":"#f26d78"},"surface":"#10141c"}},"catppuccin":{"light":{"accent":"#8839ef","ink":"#4c4f69","semanticColors":{"diffAdded":"#40a02b","diffRemoved":"#d20f39"},"surface":"#eff1f5","palette":{"blue":"#1e66f5","green":"#40a02b","orange":"#fe640b","purple":"#8839ef","red":"#d20f39","yellow":"#df8e1d"}},"dark":{"accent":"#cba6f7","ink":"#cdd6f4","semanticColors":{"diffAdded":"#a6e3a1","diffRemoved":"#f38ba8"},"surface":"#1e1e2e","palette":{"blue":"#89b4fa","green":"#a6e3a1","orange":"#fab387","purple":"#cba6f7","red":"#f38ba8","yellow":"#f9e2af"}}},"codex":{},"dracula":{"dark":{"accent":"#ff79c6","ink":"#f8f8f2","semanticColors":{"diffAdded":"#50fa7b","diffRemoved":"#ff5555"},"surface":"#282a36"}},"everforest":{"light":{"accent":"#93b259","ink":"#5c6a72","semanticColors":{"diffAdded":"#8da101","diffRemoved":"#f85552"},"surface":"#fdf6e3","palette":{"blue":"#3a94c5","green":"#8da101","orange":"#f57d26","purple":"#df69ba","red":"#f85552","yellow":"#dfa000"}},"dark":{"accent":"#a7c080","ink":"#d3c6aa","semanticColors":{"diffAdded":"#a7c080","diffRemoved":"#e67e80"},"surface":"#2d353b","palette":{"blue":"#7fbbb3","green":"#a7c080","orange":"#e69875","purple":"#d699b6","red":"#e67e80","yellow":"#dbbc7f"}}},"github":{"light":{"accent":"#0969da","ink":"#1f2328","semanticColors":{"diffAdded":"#1a7f37","diffRemoved":"#cf222e"},"surface":"#ffffff"},"dark":{"accent":"#1f6feb","ink":"#e6edf3","semanticColors":{"diffAdded":"#3fb950","diffRemoved":"#f85149"},"surface":"#0d1117"}},"gruvbox":{"light":{"accent":"#458588","ink":"#3c3836","semanticColors":{"diffAdded":"#3c3836","diffRemoved":"#cc241d"},"surface":"#fbf1c7"},"dark":{"accent":"#458588","ink":"#ebdbb2","semanticColors":{"diffAdded":"#ebdbb2","diffRemoved":"#cc241d"},"surface":"#282828"}},"linear":{"light":{"accent":"#5e6ad2","ink":"#1b1b1b","semanticColors":{"diffAdded":"#52a450","diffRemoved":"#c94446"},"surface":"#fcfcfd","fonts":{"ui":"Inter"},"opaqueWindows":true},"dark":{"accent":"#606acc","ink":"#e3e4e6","semanticColors":{"diffAdded":"#69c967","diffRemoved":"#ff7e78"},"surface":"#0f0f11","fonts":{"ui":"Inter"},"opaqueWindows":true}},"lobster":{"dark":{"accent":"#ff5c5c","ink":"#e4e4e7","semanticColors":{"diffAdded":"#22c55e","diffRemoved":"#ff5c5c"},"surface":"#111827","fonts":{"ui":"Satoshi"}}},"material":{"dark":{"accent":"#80cbc4","ink":"#eeffff","semanticColors":{"diffAdded":"#c3e88d","diffRemoved":"#f07178"},"surface":"#212121"}},"matrix":{"dark":{"accent":"#1eff5a","ink":"#b8ffca","semanticColors":{"diffAdded":"#1eff5a","diffRemoved":"#fa423e"},"surface":"#040805","fonts":{"code":null,"ui":"ui-monospace, \\"SFMono-Regular\\", \\"SF Mono\\", Menlo, Consolas, \\"Liberation Mono\\", monospace"},"opaqueWindows":true}},"monokai":{"dark":{"accent":"#99947c","ink":"#f8f8f2","semanticColors":{"diffAdded":"#86b42b","diffRemoved":"#c4265e"},"surface":"#272822"}},"night-owl":{"dark":{"accent":"#44596b","ink":"#d6deeb","semanticColors":{"diffAdded":"#c5e478","diffRemoved":"#ef5350"},"surface":"#011627"}},"nord":{"dark":{"accent":"#88c0d0","ink":"#d8dee9","semanticColors":{"diffAdded":"#a3be8c","diffRemoved":"#bf616a"},"surface":"#2e3440","palette":{"blue":"#81a1c1","green":"#a3be8c","orange":"#d08770","purple":"#b48ead","red":"#bf616a","yellow":"#ebcb8b"}}},"notion":{"light":{"accent":"#3183d8","ink":"#37352f","semanticColors":{"diffAdded":"#008000","diffRemoved":"#a31515"},"surface":"#ffffff","fonts":{"code":null,"ui":null},"opaqueWindows":true},"dark":{"accent":"#3183d8","ink":"#d9d9d8","semanticColors":{"diffAdded":"#4ec9b0","diffRemoved":"#fa423e"},"surface":"#191919","fonts":{"code":null,"ui":null},"opaqueWindows":true}},"og":{"dark":{"accent":"#10a37f","ink":"#d1d5db","semanticColors":{"diffAdded":"#65c99a","diffRemoved":"#f28b82"},"surface":"#343541","fonts":{"code":null,"content":"Arial, sans-serif","ui":"Arial, sans-serif"},"opaqueWindows":true}},"one":{"light":{"accent":"#526fff","ink":"#383a42","semanticColors":{"diffAdded":"#3bba54","diffRemoved":"#e45649"},"surface":"#fafafa"},"dark":{"accent":"#4d78cc","ink":"#abb2bf","semanticColors":{"diffAdded":"#8cc265","diffRemoved":"#e05561"},"surface":"#282c34"}},"oscurange":{"dark":{"accent":"#f9b98c","ink":"#e6e6e6","semanticColors":{"diffAdded":"#40c977","diffRemoved":"#fa423e"},"surface":"#0b0b0f"}},"pierre":{"light":{"accent":"#009fff","ink":"#0a0a0a","semanticColors":{"diffAdded":"#18a46c","diffRemoved":"#d52c36"},"surface":"#ffffff"},"dark":{"accent":"#009fff","ink":"#fafafa","semanticColors":{"diffAdded":"#07c480","diffRemoved":"#ff2e3f"},"surface":"#0a0a0a"}},"pierre-protanopia-deuteranopia":{"light":{"accent":"#009fff","ink":"#0a0a0a","semanticColors":{"diffAdded":"#216cab","diffRemoved":"#ac6023"},"surface":"#ffffff"},"dark":{"accent":"#009fff","ink":"#fafafa","semanticColors":{"diffAdded":"#97c4ff","diffRemoved":"#fe8c2c"},"surface":"#0a0a0a"}},"pierre-tritanopia":{"light":{"accent":"#009fff","ink":"#0a0a0a","semanticColors":{"diffAdded":"#1e858e","diffRemoved":"#d5512f"},"surface":"#ffffff"},"dark":{"accent":"#009fff","ink":"#fafafa","semanticColors":{"diffAdded":"#92dde4","diffRemoved":"#ff855e"},"surface":"#0a0a0a"}},"proof":{"light":{"accent":"#3d755d","ink":"#2f312d","semanticColors":{"diffAdded":"#3d755d","diffRemoved":"#ba2623"},"surface":"#f5f3ed","fonts":{"code":null,"ui":null},"opaqueWindows":false}},"raycast":{"light":{"accent":"#ff6363","ink":"#030303","semanticColors":{"diffAdded":"#006b4f","diffRemoved":"#b12424"},"surface":"#ffffff","fonts":{"code":"\\"Jetbrains Mono\\"","ui":"Inter"},"opaqueWindows":false},"dark":{"accent":"#ff6363","ink":"#fefefe","semanticColors":{"diffAdded":"#59d499","diffRemoved":"#ff6363"},"surface":"#101010","fonts":{"code":"\\"Jetbrains Mono\\"","ui":"Inter"},"opaqueWindows":false}},"rose-pine":{"light":{"accent":"#d7827e","ink":"#575279","semanticColors":{"diffAdded":"#56949f","diffRemoved":"#797593"},"surface":"#faf4ed","palette":{"blue":"#56949f","green":"#286983","orange":"#d7827e","purple":"#907aa9","red":"#b4637a","yellow":"#ea9d34"}},"dark":{"accent":"#ea9a97","ink":"#e0def4","semanticColors":{"diffAdded":"#9ccfd8","diffRemoved":"#908caa"},"surface":"#232136","palette":{"blue":"#9ccfd8","green":"#3e8fb0","orange":"#ea9a97","purple":"#c4a7e7","red":"#eb6f92","yellow":"#f6c177"}}},"sentry":{"dark":{"accent":"#7055f6","ink":"#e6dff9","semanticColors":{"diffAdded":"#8ee6d7","diffRemoved":"#fa423e"},"surface":"#2d2935","fonts":{"code":null,"ui":null}}},"solarized":{"light":{"accent":"#b58900","ink":"#657b83","semanticColors":{"diffAdded":"#859900","diffRemoved":"#dc322f"},"surface":"#fdf6e3"},"dark":{"accent":"#d30102","ink":"#839496","semanticColors":{"diffAdded":"#859900","diffRemoved":"#dc322f"},"surface":"#002b36"}},"temple":{"dark":{"accent":"#e4f222","ink":"#c7e6da","semanticColors":{"diffAdded":"#40c977","diffRemoved":"#fa423e"},"surface":"#02120c"}},"tokyo-night":{"dark":{"accent":"#3d59a1","ink":"#a9b1d6","semanticColors":{"diffAdded":"#449dab","diffRemoved":"#914c54"},"surface":"#1a1b26","palette":{"blue":"#7aa2f7","green":"#41a6b5","orange":"#ff9e64","purple":"#9d7cd8","red":"#f7768e","yellow":"#e0af68"}}},"vercel":{"light":{"accent":"#006aff","ink":"#171717","semanticColors":{"diffAdded":"#28A948","diffRemoved":"#EB001D"},"surface":"#ffffff","contrast":40,"fonts":{"code":"\\"Geist Mono\\", ui-monospace, \\"SFMono-Regular\\"","ui":"Geist, Inter"},"opaqueWindows":true},"dark":{"accent":"#006efe","ink":"#ededed","semanticColors":{"diffAdded":"#00AD3A","diffRemoved":"#F13342"},"surface":"#000000","contrast":50,"fonts":{"code":"\\"Geist Mono\\", ui-monospace, \\"SFMono-Regular\\"","ui":"Geist, Inter"},"opaqueWindows":true}},"vscode-plus":{"light":{"accent":"#007acc","ink":"#000000","semanticColors":{"diffAdded":"#008000","diffRemoved":"#ee0000"},"surface":"#ffffff"},"dark":{"accent":"#007acc","ink":"#d4d4d4","semanticColors":{"diffAdded":"#369432","diffRemoved":"#f44747"},"surface":"#1e1e1e"}},"xcode":{"light":{"accent":"#0e0eff","ink":"#000000","semanticColors":{"diffAdded":"#00a240","diffRemoved":"#c41a16"},"surface":"#ffffff","fonts":{"code":"\\"SFMono-Regular\\""}},"dark":{"accent":"#5482ff","ink":"#ffffff","semanticColors":{"diffAdded":"#67b7a4","diffRemoved":"#fc6a5d"},"surface":"#1f1f24","fonts":{"code":"\\"SFMono-Medium\\""}}}}');function r(e,t){return a[e]?.[t]}function o(e,t){let n=a[e];return(n?.[t]??n?.["light"===t?"dark":"light"])?.palette}}),NEWv:(function(e,t,n){let a=["default","blue","green","yellow","pink","orange","purple","black"],r={blue:"var(--brand-blue-400)",green:"var(--brand-green-400)",yellow:"var(--brand-yellow-400)",pink:"var(--brand-pink-400)",orange:"var(--brand-orange-400)",purple:"var(--brand-purple-400)",black:"var(--black)"};n.d(t,{a:()=>r,b:()=>a})}),oHL4:(function(e,t,n){let a=[{id:"office/excel",editor:"excel"},{id:"office/powerpoint",editor:"powerpoint"},{id:"office/word",editor:"word"}];n.d(t,{a:()=>a})}),FHPz:(function(e,t,n){let a=/(?:page|doc|slide|sheet|canvas)_[0-9a-f]{32}/u,r=RegExp(`^${a.source}$`,"u");function o(e){return/^page_[A-Za-z0-9_-]+$/u.test(e)||r.test(e)}let i=`(?:page_[A-Za-z0-9][A-Za-z0-9_-]{0,122}|${a.source})`;n.d(t,{a:()=>r,b:()=>i,c:()=>o})}),lf1q:(function(e,t,n){var a=n("iXf8"),r=n("m8yg");let o=["code","content","ui"];function i(e,t,n,i){var s,c,d,u;let f="browser"===n?r.a[t]:a.a[t],p=e??{},h={accent:l(p.accent,f.accent),accentSource:p.accentSource??(("browser"===n||"electron"===n)&&(null==e||p.contrast===f.contrast&&p.ink===f.ink&&p.surface===f.surface&&p.accent===f.accent)?"chatgpt":void 0),contrast:(s=p.contrast,c=f.contrast,null==s||Number.isNaN(s)?c:Math.min(100,Math.max(0,Math.round(s)))),fonts:function(e){let t={code:null,ui:null};if(null==e)return t;for(let n of o){let a=e[n];if(null==a)continue;let r=a.trim()||null;t[n]=r;let o=`${n}Face`;null!=r&&null!=e[o]&&(t[o]=e[o])}return t}(p.fonts),ink:l(p.ink,f.ink),opaqueWindows:p.opaqueWindows??f.opaqueWindows,semanticColors:(d=p.semanticColors??{},u=f.semanticColors,{diffAdded:l(d.diffAdded,u.diffAdded),diffRemoved:l(d.diffRemoved,u.diffRemoved),skill:l(d.skill,u.skill)}),surface:l(p.surface,f.surface)};return"chatgpt"===h.accentSource&&("browser"===n||"electron"===n&&null!=i)?{...h,accent:i??r.a[t].accent}:h}function s(e,t){let n=e.fonts;if(null!=t.fonts)for(let e of(n={...n,...t.fonts},o)){let a=`${e}Face`;void 0!==t.fonts[e]&&void 0===t.fonts[a]&&delete n[a]}return{...e,...t,accentSource:t.accentSource??(null==t.accent?e.accentSource:"custom"),fonts:n,semanticColors:{...e.semanticColors,...t.semanticColors}}}function l(e,t){if(null==e)return t;let n=e.trim();return/^#[0-9a-fA-F]{6}$/.test(n)?n.toLowerCase():t}n.d(t,{a:()=>100,b:()=>0,c:()=>i,d:()=>s})}),h9ZU:(function(e,t,n){var a=n("iXf8"),r=n("yyKN"),o=n("lf1q");function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"codex",t=arguments.length>1?arguments[1]:void 0,n=arguments.length>2?arguments[2]:void 0,i=r.a(e,t);if(null==i){let{accent:e,accentSource:a,ink:r,semanticColors:i,surface:s}=o.c(void 0,t,n);return{accent:e,accentSource:a,ink:r,semanticColors:i,surface:s}}let{palette:s,...l}=i;return{...l,accentSource:"custom",semanticColors:{...a.a[t].semanticColors,...l.semanticColors}}}function s(e,t,n){let a=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"codex",i=arguments.length>4?arguments[4]:void 0,s=null==e?r.a(a,t):void 0;return o.c(e??(s&&{accent:s.accent,accentSource:"custom",contrast:s.contrast,ink:s.ink,semanticColors:s.semanticColors,surface:s.surface}),t,n,i)}function l(e,t,n){let o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"codex",i=arguments.length>4?arguments[4]:void 0,l=r.a(o,t)?.contrast??a.a[t].contrast;return{...s(null==e?void 0:{...e,contrast:l},t,n,o,i),presetId:o,palette:r.b(o,t)}}n.d(t,{a:()=>i,b:()=>s,c:()=>l})}),m8yg:(function(e,t,n){var a=n("iXf8");let r={light:{accent:"#3a83f7",accentSource:"chatgpt",contrast:45,fonts:{code:null,ui:null},ink:"#0d0d0d",opaqueWindows:!0,semanticColors:a.a.light.semanticColors,surface:"#fcfcfc"},dark:{accent:"#3a83f7",accentSource:"chatgpt",contrast:60,fonts:{code:null,ui:null},ink:"#ededed",opaqueWindows:!0,semanticColors:a.a.dark.semanticColors,surface:"#000000"}};n.d(t,{a:()=>r})}),LY9y:(function(e,t,n){t._resolveDeltasResponse=void 0;let a=n("tmLm");function r(e,t){null==e||e.forEach(e=>{delete t[e]})}t._resolveDeltasResponse=function(e,t){var n,o,i;let s=(0,a._typedJsonParse)(t,"checksum","DeltasEvaluationResponse");if(!s)return{hadBadDeltaChecksum:!0};let l=(r((i=(n=e,o=s,Object.assign(Object.assign(Object.assign({},n),o),{feature_gates:Object.assign(Object.assign({},n.feature_gates),o.feature_gates),layer_configs:Object.assign(Object.assign({},n.layer_configs),o.layer_configs),dynamic_configs:Object.assign(Object.assign({},n.dynamic_configs),o.dynamic_configs)}))).deleted_gates,i.feature_gates),delete i.deleted_gates,r(i.deleted_configs,i.dynamic_configs),delete i.deleted_configs,r(i.deleted_layers,i.layer_configs),delete i.deleted_layers,i),c=(0,a._DJB2Object)({feature_gates:l.feature_gates,dynamic_configs:l.dynamic_configs,layer_configs:l.layer_configs},2);return c!==s.checksumV2?{hadBadDeltaChecksum:!0,badChecksum:c,badMergedConfigs:l,badFullResponse:s.deltas_full_response}:JSON.stringify(l)}}),CpkA:(function(e,t,n){let a=n("tmLm"),r=n("lOTL"),o=n("pSmm");function i(e){return{feature_gates:new Set(e.feature_gates),dynamic_configs:new Set([...e.dynamic_configs,...e.experiments]),layer_configs:new Set(e.layer_configs)}}function s(){return{feature_gates:new Map,dynamic_configs:new Map,layer_configs:new Map}}function l(e,t,n,a,r,o){let i=d(t);e.forEach(e=>{if(u(i,e))return;let t=a(e);n.set(e,{result:t,details:t?r:o})})}function c(e,t){let n=d(t);e.forEach((t,a)=>{u(n,a)&&e.delete(a)})}function d(e){let t=new Set(e);return e.forEach(e=>t.add((0,a._DJB2)(e))),t}function u(e,t){return e.has(t)||e.has((0,a._DJB2)(t))}t.default=class{constructor(e,t,n=!1){this._sdkKey=e,this._options=t,this._liveValuesEnabled=n,this._valuesForExternalUse=null,this._values=null,this._source="Uninitialized",this._lcut=0,this._receivedAt=0,this._bootstrapMetadata=null,this._warnings=new Set,this._liveState=null}reset(){this._values=null,this._valuesForExternalUse=null,this._source="Loading",this._lcut=0,this._receivedAt=0,this._loadedAt=void 0,this._bootstrapMetadata=null,this._warnings.clear(),this._resetLiveValues()}finalize(){this._values||(this._source="NoValues")}getValues(){return this._valuesForExternalUse}setValues(e,t,n){var i,s;if(!e)return!1;let l=(0,a._typedJsonParse)(e.data,"has_updates","EvaluationResponse");if(null==l)return!1;if(this._source=e.source,(null==l?void 0:l.has_updates)!==!0||(null!=(i=l.time)?i:0)<this._lcut)return!0;this._valuesForExternalUse=(0,a._typedJsonParse)(e.data,"has_updates","EvaluationResponse"),this._lcut=l.time,this._receivedAt=e.receivedAt;let c=null!=n?n:Date.now();if(this._loadedAt=c,"init-v2"===l.response_format)this._values=new o.V2InitializeContainer(l),this._resetLiveValues();else{this._values=new r.V1InitializeContainer(l);let n=this._liveState;((null==n?void 0:n.cursor)==null||l.time>=n.lcut)&&this._seedLiveValues(l,e,t,c)}return this._bootstrapMetadata=this._extractBootstrapMetadata(e.source,l),e.source&&l.user&&this._setWarningState(t,l),a.SDKFlags.setFlags(this._sdkKey,null!=(s=l.sdk_flags)?s:{}),!0}getWarnings(){if(0!==this._warnings.size)return Array.from(this._warnings)}getGate(e){let t=this._liveState;if(t&&this._isLiveName(t.entityNames.feature_gates,e)){let n=t.values.getGate(e);return this._getLiveDetailedStoreResult(n,t)}let n=t?this._getRetainedLiveValue(t.retainedValues.feature_gates,e):void 0;if(n)return this._getRetainedLiveDetailedStoreResult(n);let a=this._values?this._values.getGate(e):null;return this._getDetailedStoreResult(a)}getConfig(e){let t=this._liveState;if(t&&this._isLiveName(t.entityNames.dynamic_configs,e)){let n=t.values.getConfig(e);return this._getLiveDetailedStoreResult(n,t)}let n=t?this._getRetainedLiveValue(t.retainedValues.dynamic_configs,e):void 0;if(n)return this._getRetainedLiveDetailedStoreResult(n);let a=this._values?this._values.getConfig(e):null;return this._getDetailedStoreResult(a)}getConfigList(){var e,t,n,a;let r=this._liveState;if(!r)return null!=(t=null==(e=this._values)?void 0:e.getConfigList())?t:[];let o=r.entityNames.dynamic_configs,i=new Set(r.retainedValues.dynamic_configs.keys()),s=d(o),l=d(i),c=null!=(a=null==(n=this._values)?void 0:n.getConfigList().filter(e=>!u(s,e)&&!u(l,e)))?a:[],f=r.values.getConfigList().filter(e=>o.has(e));return[...new Set([...c,...f,...i])]}getLayer(e){let t=this._liveState;if(t&&this._isLiveName(t.entityNames.layer_configs,e)){let n=t.values.getLayer(e);return this._getLiveDetailedStoreResult(n,t)}let n=t?this._getRetainedLiveValue(t.retainedValues.layer_configs,e):void 0;if(n)return this._getRetainedLiveDetailedStoreResult(n);let a=this._values?this._values.getLayer(e):null;return this._getDetailedStoreResult(a)}getParamStore(e){let t=this._values?this._values.getParamStore(e):null;return this._getDetailedStoreResult(t)}getSource(){return this._source}getExposureMapping(){var e;return null==(e=this._values)?void 0:e.getExposureMapping()}getLiveCursor(){let e=this._liveState;return(null==e?void 0:e.cursor)==null?{}:Object.assign({sinceTime:e.lcut,previousDerivedFields:e.cursor.previousDerivedFields},null==e.cursor.fullChecksum?{}:{fullChecksum:e.cursor.fullChecksum})}advanceLiveCursor(e){let t=this._liveState;return(null==t?void 0:t.cursor)!=null&&!!Number.isFinite(e)&&!(e<t.lcut)&&(t.lcut=e,!0)}setLiveValues(e,t){var n,a;if(!this._liveValuesEnabled)return!1;let o=this._liveState;if((null==o?void 0:o.cursor)!=null&&e.time<o.lcut)return!1;let l=i(e.live_entity_names),d=(null==o?void 0:o.cursor)!=null?this._retainDroppedLiveValues(o,l):s();return n=d,a=l,c(n.feature_gates,a.feature_gates),c(n.dynamic_configs,a.dynamic_configs),c(n.layer_configs,a.layer_configs),this._liveState={values:new r.V1InitializeContainer(e),entityNames:l,retainedValues:d,source:"Network",lcut:e.time,receivedAt:t,loadedAt:t,cursor:{previousDerivedFields:e.derived_fields,fullChecksum:e.full_checksum}},!0}_extractBootstrapMetadata(e,t){if("Bootstrap"!==e)return null;let n={};return t.user&&(n.user=t.user),t.sdkInfo&&(n.generatorSDKInfo=t.sdkInfo),n.lcut=t.time,n}_getDetailedStoreResult(e){return{result:e,details:this._getDetails(null==e)}}_getLiveDetailedStoreResult(e,t){return{result:e,details:this._getLiveDetails(null==e,t)}}_getRetainedLiveDetailedStoreResult(e){let t=Object.assign({},e.details);return t.warnings&&(t.warnings=[...t.warnings]),{result:e.result,details:t}}_retainDroppedLiveValues(e,t){var n;let a={feature_gates:new Map((n=e.retainedValues).feature_gates),dynamic_configs:new Map(n.dynamic_configs),layer_configs:new Map(n.layer_configs)},r=this._getLiveDetails(!1,e),o=this._getLiveDetails(!0,e);return l(e.entityNames.feature_gates,t.feature_gates,a.feature_gates,t=>e.values.getGate(t),r,o),l(e.entityNames.dynamic_configs,t.dynamic_configs,a.dynamic_configs,t=>e.values.getConfig(t),r,o),l(e.entityNames.layer_configs,t.layer_configs,a.layer_configs,t=>e.values.getLayer(t),r,o),a}_getRetainedLiveValue(e,t){var n;return null!=(n=e.get(t))?n:e.get((0,a._DJB2)(t))}_seedLiveValues(e,t,n,o){if(!this._liveValuesEnabled||!0!==e.has_updates||!("live_entity_names"in e)||null==e.live_entity_names)return void this._resetLiveValues();let l=null!=t.fullUserHash&&t.fullUserHash===(0,a._getFullUserHash)(n);this._liveState={values:new r.V1InitializeContainer(e),entityNames:i(e.live_entity_names),retainedValues:s(),source:t.source,lcut:e.time,receivedAt:t.receivedAt,loadedAt:o,cursor:l?{previousDerivedFields:e.derived_fields}:null}}_resetLiveValues(){this._liveState=null}_isLiveName(e,t){return e.has(t)||e.has((0,a._DJB2)(t))}_setWarningState(e,t){var n,r,o;let i=a.StableID.get(this._sdkKey);if((null==(n=e.customIDs)?void 0:n.stableID)!==i&&((null==(r=e.customIDs)?void 0:r.stableID)||i))return void this._warnings.add("StableIDMismatch");if("user"in t){let n=t.user,r=Object.assign(Object.assign({},e),{analyticsOnlyMetadata:void 0,privateAttributes:void 0});(null==(o=this._options)?void 0:o.disableStableID)&&(r=Object.assign(Object.assign({},r),{customIDs:Object.assign(Object.assign({},r.customIDs),{stableID:void 0})}),n=Object.assign(Object.assign({},n),{customIDs:Object.assign(Object.assign({},n.customIDs),{stableID:void 0})})),(0,a._getFullUserHash)(r)!==(0,a._getFullUserHash)(n)&&this._warnings.add("PartialUserMatch")}}getCurrentSourceDetails(){if("Uninitialized"===this._source||"NoValues"===this._source)return{reason:this._source};let e={reason:this._source,lcut:this._lcut,receivedAt:this._receivedAt};return null!=this._loadedAt&&(e.loadedAt=this._loadedAt),this._warnings.size>0&&(e.warnings=Array.from(this._warnings)),e}_getDetails(e){var t,n;let a=this.getCurrentSourceDetails(),r=a.reason,o=null!=(t=a.warnings)?t:[];"Bootstrap"===this._source&&o.length>0&&(r+=o[0]),"Uninitialized"!==r&&"NoValues"!==r&&(r=`${r}:${e?"Unrecognized":"Recognized"}`);let i="Bootstrap"===this._source&&null!=(n=this._bootstrapMetadata)?n:void 0;return i&&(a.bootstrapMetadata=i),Object.assign(Object.assign({},a),{reason:r})}_getLiveDetails(e,t){if("Uninitialized"===t.source||"NoValues"===t.source)return{reason:t.source};let n={reason:t.source,lcut:t.lcut,receivedAt:t.receivedAt,loadedAt:t.loadedAt},a=Array.from(this._warnings);a.length>0&&(n.warnings=a);let r=n.reason;return"Bootstrap"===t.source&&a.length>0&&(r+=a[0]),n.reason=`${r}:${e?"Unrecognized":"Recognized"}`,"Bootstrap"===t.source&&this._bootstrapMetadata&&(n.bootstrapMetadata=this._bootstrapMetadata),n}}}),dRjU:(function(e,t,n){var a=this&&this.__awaiter||function(e,t,n,a){return new(n||(n=Promise))(function(r,o){function i(e){try{l(a.next(e))}catch(e){o(e)}}function s(e){try{l(a.throw(e))}catch(e){o(e)}}function l(e){var t;e.done?r(e.value):((t=e.value)instanceof n?t:new n(function(e){e(t)})).then(i,s)}l((a=a.apply(e,t||[])).next())})};Object.defineProperty(t,"__esModule",{value:!0});let r=n("tmLm"),o=n("LY9y");class i extends r.NetworkCore{constructor(e,t){super(e,t);let n=null==e?void 0:e.networkConfig;this._option=e,this._initializeUrlConfig=new r.UrlConfiguration(r.Endpoint._initialize,null==n?void 0:n.initializeUrl,null==n?void 0:n.api,null==n?void 0:n.initializeFallbackUrls)}fetchEvaluations(e,t,n,o,i,s){return a(this,void 0,void 0,function*(){var a,l,c,d,u,f;let p=t?(0,r._typedJsonParse)(t,"has_updates","InitializeResponse"):null,h={user:o,hash:null!=(c=null==(l=null==(a=this._option)?void 0:a.networkConfig)?void 0:l.initializeHashAlgorithm)?c:"djb2",deltasResponseRequested:!1,full_checksum:null};if(null==p?void 0:p.has_updates){let e=(null==p?void 0:p.hash_used)!==(null!=(f=null==(u=null==(d=this._option)?void 0:d.networkConfig)?void 0:u.initializeHashAlgorithm)?f:"djb2");h=Object.assign(Object.assign({},h),{sinceTime:i&&!e?p.time:0,previousDerivedFields:"derived_fields"in p&&i?p.derived_fields:{},deltasResponseRequested:!0,full_checksum:p.full_checksum,partialUserMatchSinceTime:e?0:p.time})}return this._fetchEvaluations(e,p,h,n,this._getInitializeDeadline(r.Endpoint._initialize),s)})}fetchLiveEvaluations(e,t,n,o,i,s){return a(this,void 0,void 0,function*(){var a,l,c,d;let u=Object.assign({responseMode:"live_overlay",user:t,hash:null!=(c=null==(l=null==(a=this._option)?void 0:a.networkConfig)?void 0:l.initializeHashAlgorithm)?c:"djb2",sinceTime:n,previousDerivedFields:o},null==s?{}:{full_checksum:s}),f=yield this.post({sdkKey:e,urlConfig:this._initializeUrlConfig,data:u,retries:2,isStatsigEncodable:!0,priority:i,skipInitTracking:!0});if((null==f?void 0:f.code)===204){let e=function(e){if(null==e||""===e.trim())return null;let t=Number(e);return Number.isFinite(t)&&t>=0?t:null}(null==(d=f.headers)?void 0:d.get("x-statsig-live-overlay-lcut"));return null==e?{hasUpdates:!1}:{hasUpdates:!1,lcut:e}}if((null==f?void 0:f.code)!==200||null==f.body)return null;let p=(0,r._typedJsonParse)(f.body,"response_mode","LiveOverlayResponse");return(null==p?void 0:p.response_mode)!=="live_overlay"?null:{hasUpdates:!0,values:p}})}_fetchEvaluations(e,t,n,r,i,s){return a(this,void 0,void 0,function*(){var a,l;let c=yield this._post({sdkKey:e,urlConfig:this._initializeUrlConfig,data:n,retries:2,isStatsigEncodable:!0,priority:r,_diagnosticsMarkers:s},i);if((null==c?void 0:c.code)===204)return'{"has_updates": false}';if((null==c?void 0:c.code)!==200)return null!=(a=null==c?void 0:c.body)?a:null;if((null==t?void 0:t.has_updates)!==!0||(null==(l=c.body)?void 0:l.includes('"is_delta":true'))!==!0||!0!==n.deltasResponseRequested)return c.body;let d=(0,o._resolveDeltasResponse)(t,c.body);return"string"==typeof d?d:this._fetchEvaluations(e,t,Object.assign(Object.assign(Object.assign({},n),d),{deltasResponseRequested:!1}),r,i,s)})}}t.default=i}),qvOI:(function(e,t,n){t._makeParamStoreGetter=void 0;let a=n("tmLm"),r={disableExposureLog:!0};function o(e){return null==e||!1===e.disableExposureLog}function i(e,t){return null!=t&&!(0,a._isTypeMatch)(e,t)}t._makeParamStoreGetter=function(e,t,n){return(s,l)=>{if(null==t)return l;let c=t[s];if(null==c||null!=l&&(0,a._typeOf)(l)!==c.param_type)return l;switch(c.ref_type){case"static":return c.value;case"gate":return e.getFeatureGate(c.gate_name,o(n)?void 0:r).value?c.pass_value:c.fail_value;case"dynamic_config":let d;return i(d=e.getDynamicConfig(c.config_name,o(n)?void 0:r).get(c.param_name),l)?l:d;case"experiment":let u;return i(u=e.getExperiment(c.experiment_name,o(n)?void 0:r).get(c.param_name),l)?l:u;case"layer":let f;return i(f=e.getLayer(c.layer_name,o(n)?void 0:r).get(c.param_name),l)?l:f;default:return l}}}}),moTL:(function(e,t,n){var a=this&&this.__awaiter||function(e,t,n,a){return new(n||(n=Promise))(function(r,o){function i(e){try{l(a.next(e))}catch(e){o(e)}}function s(e){try{l(a.throw(e))}catch(e){o(e)}}function l(e){var t;e.done?r(e.value):((t=e.value)instanceof n?t:new n(function(e){e(t)})).then(i,s)}l((a=a.apply(e,t||[])).next())})};Object.defineProperty(t,"__esModule",{value:!0});let r=n("tmLm"),o=n("CpkA"),i=n("dRjU"),s=n("qvOI"),l=n("yMEm");class c extends r.StatsigClientBase{static instance(e){let t=(0,r._getStatsigGlobal)().instance(e);return t instanceof c?t:(r.Log.warn((0,r._isServerEnv)()?"StatsigClient.instance is not supported in server environments":"Unable to find StatsigClient instance"),new c(null!=e?e:"",{}))}constructor(e,t,n=null){var a,s;r.SDKType._setClientType(e,"javascript-client");let c=new i.default(n,e=>{this.$emt(e)});for(let i of(super(e,null!=(a=null==n?void 0:n.dataAdapter)?a:new l.StatsigEvaluationsDataAdapter,c,n),this._possibleFirstTouchMetadata={},this._liveValuesAutoRefreshTimer=null,this.getFeatureGate=this._memoize(r.MemoPrefix._gate,this._getFeatureGateImpl.bind(this)),this.getDynamicConfig=this._memoize(r.MemoPrefix._dynamicConfig,this._getDynamicConfigImpl.bind(this)),this.getExperiment=this._memoize(r.MemoPrefix._experiment,this._getExperimentImpl.bind(this)),this.getConfigList=this._memoize(r.MemoPrefix._configList,this._getConfigListImpl.bind(this)),this.getLayer=this._memoize(r.MemoPrefix._layer,this._getLayerImpl.bind(this)),this.getParameterStore=this._memoize(r.MemoPrefix._paramStore,this._getParameterStoreImpl.bind(this)),this._liveValuesAutoRefreshIntervalMs=(null==n?void 0:n.enableLiveValuesAutoRefresh)===!0?6e5:void 0,this._store=new o.default(e,null!=n?n:null,null!=this._liveValuesAutoRefreshIntervalMs),this._network=c,this._usesDefaultDataAdapter=(null==n?void 0:n.dataAdapter)==null,this._user=this._configureUser(t,n),this._sdkInstanceID=(0,r.getUUID)(),this._contextHandle=new r.PrecomputedEvaluationsContextHandle(e,()=>this._options,()=>this._errorBoundary,()=>this._store.getValues(),()=>this._user,()=>this._sdkInstanceID),null!=(s=null==n?void 0:n.plugins)?s:[]))i.bind(this)}initializeSync(e){var t;if("Uninitialized"!==this.loadingStatus)return(0,r.createUpdateDetails)(!0,this._store.getSource(),-1,null,null,["MultipleInitializations",...null!=(t=this._store.getWarnings())?t:[]]);this._logger.start();let n=this.updateUserSync(this._user,e);return this._startLiveValuesAutoRefresh(),n}initializeAsync(e){return a(this,void 0,void 0,function*(){if(this._initializePromise)return this._initializePromise;let t=this._initializeAsyncImpl(e).then(e=>this._getInitializeResult(e,this._store.getSource()));this._initializePromise=t;let n=yield t;return this._initializePromise===t&&this._startLiveValuesAutoRefresh(),n})}updateUserSync(e,t){let n,a=performance.now();try{n=this._updateUserSyncImpl(e,t,a)}catch(t){let e=t instanceof Error?t:Error(String(t));n=this._createErrorUpdateDetails(e,a)}return this._getInitializeResult(n,this._store.getSource())}_updateUserSyncImpl(e,t,n){var a;let o=[...null!=(a=this._store.getWarnings())?a:[]];this._resetForUser(e);let i=this.dataAdapter.getDataSync(this._user);null==i&&o.push("NoCachedValues"),this._store.setValues(i,this._user),this._finalizeUpdate(i);let s=null==t?void 0:t.disableBackgroundCacheRefresh;return!0===s||null==s&&(null==i?void 0:i.source)==="Bootstrap"||this._runPostUpdate(null!=i?i:null,this._user),(0,r.createUpdateDetails)(!0,this._store.getSource(),performance.now()-n,this._errorBoundary.getLastSeenErrorAndReset(),this._network.getLastUsedInitUrlAndReset(),o)}updateUserAsync(e,t){return a(this,void 0,void 0,function*(){let n,a=performance.now();try{n=yield this._updateUserAsyncImpl(e,t,"update_user")}catch(t){let e=t instanceof Error?t:Error(String(t));n=this._createErrorUpdateDetails(e,a)}return this._getInitializeResult(n,this._store.getSource())})}refreshValuesAsync(e){return a(this,void 0,void 0,function*(){let t,n=performance.now();try{t=yield this._refreshValuesAsyncImpl(e)}catch(a){let e=a instanceof Error?a:Error(String(a));t=this._createErrorUpdateDetails(e,n)}return this._getInitializeResult(t,this._store.getSource())})}_updateUserAsyncImpl(e,t,n){return a(this,void 0,void 0,function*(){this._resetForUser(e);let a=this._user,o=[];r.Diagnostics._markInitOverallStart(o,n);let i=this.dataAdapter.getDataSync(a);return this._store.setValues(i,this._user),this._setStatus("Loading",i),i=yield this.dataAdapter.getDataAsync(i,a,this._getDataOptions(t,o)),this._completeNetworkUpdate(i,a,o,n)})}_refreshValuesAsyncImpl(e){return a(this,void 0,void 0,function*(){let t="refresh_values",n=this._user,a=[];r.Diagnostics._markInitOverallStart(a,t);let o=this.dataAdapter.getDataSync(n),i=yield this.dataAdapter.getDataAsync(o,n,this._getDataOptions(e,a));return this._completeNetworkUpdate(i,n,a,t)})}_completeNetworkUpdate(e,t,n,a){let o=!0===this._options.legacyInitializeResult;if(t!==this._user)return r.Diagnostics._enqueueInitOutcome(t,this._logger,a,{reason:"superseded",returnedSuccess:!o},n),(0,r.createUpdateDetails)(!1,this._store.getSource(),-1,o?Error("refresh_values"===a?"User changed during refresh":"User changed during update"):null,this._network.getLastUsedInitUrlAndReset(),o?void 0:["Superseded"]);let i=!1;null!=e&&(r.Diagnostics._markInitProcessStart(n,a),i=this._store.setValues(e,this._user,e.receivedAt),r.Diagnostics._markInitProcessEnd(n,{success:i},a)),this._finalizeUpdate(e),i||(this._errorBoundary.attachErrorIfNoneExists(r.UPDATE_DETAIL_ERROR_MESSAGES.NO_NETWORK_DATA),"refresh_values"!==a&&this.$emt({name:"initialization_failure"})),r.Diagnostics._markInitOverallEnd(n,i,this._store.getCurrentSourceDetails(),a,i||!o);let s=r.Diagnostics._enqueueDiagnosticsEvent(t,this._logger,n,this._options,a);return this._createNetworkUpdateDetails(i,s)}getContext(){let e=(0,r._cloneObject)("StatsigUser",this._user);return null==e&&(r.Log.error("Failed to clone user"),e={}),{sdkKey:this._sdkKey,options:this._options,values:this._store.getValues(),user:e,errorBoundary:this._errorBoundary,session:r.StatsigSession.get(this._sdkKey),stableID:r.StableID.get(this._sdkKey),sdkInstanceID:this._sdkInstanceID}}getContextHandle(){return this._contextHandle}checkGate(e,t){return this.getFeatureGate(e,t).value}logEvent(e,t,n){let a="string"==typeof e?{eventName:e,value:t,metadata:n}:e;this.$emt({name:"log_event_called",event:a}),this._logger.enqueue(Object.assign(Object.assign({},a),{user:this._user,time:Date.now()}))}logEventForUser(e,t){this.$emt({name:"log_event_called",event:e}),this._logger.enqueue(Object.assign(Object.assign({},e),{user:(0,r._normalizeUser)(t,this._options),time:Date.now()}))}updateUserWithAnalyticsOnlyMetadata(e){this._user=this._configureUser(Object.assign(Object.assign({},this._user),{analyticsOnlyMetadata:e}),this._options)}_primeReadyRipcord(){this.$on("error",()=>{"Loading"===this.loadingStatus&&this._finalizeUpdate(null)})}_initializeAsyncImpl(e){return a(this,void 0,void 0,function*(){let t=performance.now();r.Storage.isReady()||(yield r.Storage.isReadyResolver()),this._logger.start();try{return yield this._updateUserAsyncImpl(this._user,e,"initialize")}catch(n){let e=n instanceof Error?n:Error(String(n));return this._createErrorUpdateDetails(e,t)}})}_createNetworkUpdateDetails(e,t){let n=!e&&!0!==this._options.legacyInitializeResult,a=this._store.getWarnings(),o=this._errorBoundary.getLastSeenErrorAndReset();return(0,r.createUpdateDetails)(e,this._store.getSource(),t,n?null:o,this._network.getLastUsedInitUrlAndReset(),n?[...null!=a?a:[],"NoNetworkValues"]:a)}_createErrorUpdateDetails(e,t){var n;return(0,r.createUpdateDetails)(!1,this._store.getSource(),performance.now()-t,e,null,[...null!=(n=this._store.getWarnings())?n:[]])}_finalizeUpdate(e){this._store.finalize(),this._setStatus("Ready",e)}_getDataOptions(e,t){return this._usesDefaultDataAdapter?Object.assign(Object.assign({},e),{_diagnosticsMarkers:t}):e}_runPostUpdate(e,t){this.dataAdapter.getDataAsync(e,t,{priority:"low"}).catch(e=>{r.Log.error("An error occurred after update.",e)})}_refreshLiveValuesAsyncImpl(){return a(this,void 0,void 0,function*(){let e=this._user,t=this._store.getValues(),n=this._store.getLiveCursor(),a=yield this._network.fetchLiveEvaluations(this._sdkKey,e,n.sinceTime,n.previousDerivedFields,"low",n.fullChecksum);if(e===this._user&&t===this._store.getValues()&&"Ready"===this.loadingStatus&&null!=a){if(!0!==a.hasUpdates){null!=a.lcut&&this._store.advanceLiveCursor(a.lcut);return}this._store.setLiveValues(a.values,Date.now())&&this._setStatus("Ready",null)}})}_startLiveValuesAutoRefresh(){let e=this._getLiveValuesAutoRefreshIntervalMs();if(null==e||"Uninitialized"===this.loadingStatus||null!=this._liveValuesAutoRefreshTimer)return;let t=!1;this._liveValuesAutoRefreshTimer=setInterval(()=>{var e;let n=null==(e=(0,r._getStatsigGlobal)().instances)?void 0:e[this._sdkKey];!(0,r._isServerEnv)()&&n instanceof c&&n!==this&&"Ready"===n.loadingStatus?this._stopLiveValuesAutoRefresh():"Ready"!==this.loadingStatus||t||(t=!0,this._refreshLiveValuesAsyncImpl().catch(e=>{r.Log.error("An error occurred during live values refresh.",e)}).finally(()=>{t=!1}))},e)}_getLiveValuesAutoRefreshIntervalMs(){var e;if(null==this._liveValuesAutoRefreshIntervalMs)return;let t=this._store.getValues(),n=null==(e=null==t?void 0:t.sdk_configs)?void 0:e.live_values_auto_refresh_interval_seconds;return"number"!=typeof n||!Number.isFinite(n)||n<=0?6e5:1e3*n}_stopLiveValuesAutoRefresh(){null!=this._liveValuesAutoRefreshTimer&&(clearInterval(this._liveValuesAutoRefreshTimer),this._liveValuesAutoRefreshTimer=null)}_resetForUser(e){this._logger.reset(),this._store.reset(),this._user=this._configureUser(e,this._options)}shutdown(){let e=Object.create(null,{shutdown:{get:()=>super.shutdown}});return a(this,void 0,void 0,function*(){this._stopLiveValuesAutoRefresh(),yield e.shutdown.call(this)})}_configureUser(e,t){var n,a,o;let i=(0,r._normalizeUser)(e,t),s=null==(n=i.customIDs)?void 0:n.stableID;if(s){let e=null==(o=(a=this.storageProvider).isReadyResolver)?void 0:o.call(a);e?e.then(()=>r.StableID.setOverride(s,this._sdkKey),()=>r.StableID.setOverride(s,this._sdkKey)):r.StableID.setOverride(s,this._sdkKey)}return Object.keys(this._possibleFirstTouchMetadata).length>0&&(i.analyticsOnlyMetadata=Object.assign(Object.assign({},i.analyticsOnlyMetadata),this._possibleFirstTouchMetadata)),i}_getFeatureGateImpl(e,t){var n,a;let{result:o,details:i}=this._store.getGate(e);this._checkUserHasIdForEvaluation(null==o?void 0:o.id_type,e,"Gate"),this._checkInitializationStatus(i.reason);let s=(0,r._makeFeatureGate)(e,i,o),l=null==(a=null==(n=this.overrideAdapter)?void 0:n.getGateOverride)?void 0:a.call(n,s,this._user,t),c=null!=l?l:s;return this._enqueueExposure(e,(0,r._createGateExposure)(this._user,c,this._store.getExposureMapping()),t),this.$emt({name:"gate_evaluation",gate:c}),c}_getDynamicConfigImpl(e,t){var n,a;let{result:o,details:i}=this._store.getConfig(e);this._checkUserHasIdForEvaluation(null==o?void 0:o.id_type,e,"Dynamic config"),this._checkInitializationStatus(i.reason);let s=(0,r._makeDynamicConfig)(e,i,o),l=null==(a=null==(n=this.overrideAdapter)?void 0:n.getDynamicConfigOverride)?void 0:a.call(n,s,this._user,t),c=null!=l?l:s;return this._enqueueExposure(e,(0,r._createConfigExposure)(this._user,c,this._store.getExposureMapping()),t),this.$emt({name:"dynamic_config_evaluation",dynamicConfig:c}),c}_getExperimentImpl(e,t){var n,a,o,i;let{result:s,details:l}=this._store.getConfig(e);this._checkUserHasIdForEvaluation(null==s?void 0:s.id_type,e,"Experiment"),this._checkInitializationStatus(l.reason);let c=(0,r._makeExperiment)(e,l,s);null!=c.__evaluation&&(c.__evaluation.secondary_exposures=(0,r._mapExposures)(null!=(a=null==(n=c.__evaluation)?void 0:n.secondary_exposures)?a:[],this._store.getExposureMapping()));let d=null==(i=null==(o=this.overrideAdapter)?void 0:o.getExperimentOverride)?void 0:i.call(o,c,this._user,t),u=null!=d?d:c;return this._enqueueExposure(e,(0,r._createConfigExposure)(this._user,u,this._store.getExposureMapping()),t),this.$emt({name:"experiment_evaluation",experiment:u}),u}_getConfigListImpl(){return this._store.getConfigList()}_getLayerImpl(e,t){var n,a,o;let{result:i,details:s}=this._store.getLayer(e),l=(0,r._makeLayer)(e,s,i),c=null==(a=null==(n=this.overrideAdapter)?void 0:n.getLayerOverride)?void 0:a.call(n,l,this._user,t);(null==t?void 0:t.disableExposureLog)&&this._logger.incrementNonExposureCount(e);let d=(0,r._mergeOverride)(l,c,null!=(o=null==c?void 0:c.__value)?o:l.__value,n=>{null!=t&&t.disableExposureLog||this._enqueueExposure(e,(0,r._createLayerParameterExposure)(this._user,d,n,this._store.getExposureMapping()),t)});return this.$emt({name:"layer_evaluation",layer:d}),d}_getParameterStoreImpl(e,t){var n,a;let{result:r,details:o}=this._store.getParamStore(e);this._logger.incrementNonExposureCount(e);let i={name:e,details:o,__configuration:r,get:(0,s._makeParamStoreGetter)(this,r,t)},l=null==(a=null==(n=this.overrideAdapter)?void 0:n.getParamStoreOverride)?void 0:a.call(n,i,t);return null!=l&&(i.__configuration=l.config,i.details=l.details,i.get=(0,s._makeParamStoreGetter)(this,l.config,t)),i}_checkUserHasIdForEvaluation(e,t,n){e&&((0,r._getUnitIDFromUser)(this._user,e)||r.Log.warn(`The user does not have the required id_type "${e}" for ${n} "${t}"`))}_checkInitializationStatus(e){("Uninitialized"===e||e.startsWith("Loading"))&&r.Log.warn(`SDK initialization has not completed. Reason: ${e}`)}}t.default=c}),yMEm:(function(e,t,n){var a=this&&this.__awaiter||function(e,t,n,a){return new(n||(n=Promise))(function(r,o){function i(e){try{l(a.next(e))}catch(e){o(e)}}function s(e){try{l(a.throw(e))}catch(e){o(e)}}function l(e){var t;e.done?r(e.value):((t=e.value)instanceof n?t:new n(function(e){e(t)})).then(i,s)}l((a=a.apply(e,t||[])).next())})};Object.defineProperty(t,"__esModule",{value:!0}),t.StatsigEvaluationsDataAdapter=void 0;let r=n("tmLm"),o=n("dRjU");class i extends r.DataAdapterCore{constructor(){super("EvaluationsDataAdapter","evaluations"),this._network=null,this._options=null}attach(e,t,n){super.attach(e,t,n),null!==n&&n instanceof o.default?this._network=n:this._network=new o.default(null!=t?t:{})}getDataAsync(e,t,n){return this._getDataAsyncImpl(e,(0,r._normalizeUser)(t,this._options),n)}prefetchData(e,t){return this._prefetchDataImpl(e,t)}setData(e){let t=(0,r._typedJsonParse)(e,"has_updates","data");t&&"user"in t?super.setData(e,t.user):r.Log.error("StatsigUser not found. You may be using an older server SDK version. Please upgrade your SDK or use setDataLegacy.")}setDataLegacy(e,t){super.setData(e,t)}_fetchFromNetwork(e,t,n,r){return a(this,void 0,void 0,function*(){var a;let o=yield null==(a=this._network)?void 0:a.fetchEvaluations(this._getSdkKey(),e,null==n?void 0:n.priority,t,r,null==n?void 0:n._diagnosticsMarkers);return null!=o?o:null})}_getCacheKey(e){var t;let n=(0,r._getStorageKey)(this._getSdkKey(),e,null==(t=this._options)?void 0:t.customUserCacheKeyFunc);return`${r.DataAdapterCachePrefix}.${this._cacheSuffix}.${n}`}_isCachedResultValidFor204(e,t){return null!=e.fullUserHash&&e.fullUserHash===(0,r._getFullUserHash)(t)}}t.StatsigEvaluationsDataAdapter=i}),lOTL:(function(e,t,n){t.V1InitializeContainer=void 0;let a=n("tmLm");t.V1InitializeContainer=class{constructor(e){this._values=e}getGate(e){return this._getResultFromLookup(this._values.feature_gates,e)}getConfig(e){return this._getResultFromLookup(this._values.dynamic_configs,e)}getLayer(e){return this._getResultFromLookup(this._values.layer_configs,e)}getParamStore(e){return this._getResultFromLookup(this._values.param_stores,e)}getConfigList(){return Object.keys(this._values.dynamic_configs)}getExposureMapping(){return this._values.exposures}_getResultFromLookup(e,t){var n,r;return e&&null!=(r=null!=(n=e[t])?n:e[(0,a._DJB2)(t)])?r:null}}}),pSmm:(function(e,t,n){t.V2InitializeContainer=void 0;let a=n("tmLm");function r(e){return null==e?void 0:String(e)}t.V2InitializeContainer=class{constructor(e){this._values=e}getGate(e){var t,n,a;let o=this._getResultFromLookup(this._values.feature_gates,e);return o?{name:e,value:!0===o.v,rule_id:null!=(t=o.r)?t:"default",secondary_exposures:null!=(n=o.s)?n:[],id_type:null!=(a=o.i)?a:"",version:r(o.version)}:null}getConfig(e){var t,n,a,o;let i=this._getResultFromLookup(this._values.dynamic_configs,e);return i?{name:e,value:null!=(t=this._values.values[i.v])?t:{},rule_id:i.r,secondary_exposures:null!=(n=i.s)?n:[],id_type:null!=(a=i.i)?a:"",is_user_in_experiment:!0===i.ue,passed:!0===i.p,group_name:null!=(o=i.gn)?o:void 0,is_experiment_active:!0===i.ea,group:i.r,is_device_based:"stableID"===i.i,version:r(i.version)}:null}getLayer(e){var t,n,a,o,i,s;let l=this._getResultFromLookup(this._values.layer_configs,e);return l?{name:e,value:null!=(t=this._values.values[l.v])?t:{},rule_id:l.r,secondary_exposures:null!=(n=l.s)?n:[],is_user_in_experiment:!0===l.ue,group_name:null!=(a=l.gn)?a:void 0,is_experiment_active:!0===l.ea,group:l.r,is_device_based:"stableID"===l.i,allocated_experiment_name:null!=(o=l.ae)?o:"",explicit_parameters:null!=(i=l.ep)?i:[],undelegated_secondary_exposures:null!=(s=l.us)?s:[],parameter_rule_ids:l.pr,version:r(l.version)}:null}getParamStore(e){return this._getResultFromLookup(this._values.param_stores,e)}getConfigList(){return Object.keys(this._values.dynamic_configs)}getExposureMapping(){return this._values.exposures}_getResultFromLookup(e,t){var n,r;return e&&null!=(r=null!=(n=e[t])?n:e[(0,a._DJB2)(t)])?r:null}}}),aqLD:(function(e,t,n){var a=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var r=Object.getOwnPropertyDescriptor(t,n);(!r||("get"in r?!t.__esModule:r.writable||r.configurable))&&(r={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,r)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__exportStar||function(e,t){for(var n in e)"default"===n||Object.prototype.hasOwnProperty.call(t,n)||a(t,e,n)};Object.defineProperty(t,"__esModule",{value:!0}),t.StatsigClient=void 0;let o=n("tmLm"),i=n("moTL");t.StatsigClient=i.default,r(n("tmLm"),t),t.default=Object.assign((0,o._getStatsigGlobal)(),{StatsigClient:i.default})}),wZqY:(function(e,t,n){t.isNoopClient=t.NoopEvaluationsClient=void 0;let a=n("tmLm"),r={success:!0,error:null,warnings:["NoClient"],duration:0,source:"Uninitialized",sourceUrl:null},o=()=>{},i=()=>r,s=()=>Promise.resolve(),l=()=>Promise.resolve(r),c={reason:"Error:NoClient"},d=e=>(...t)=>{let n="string"==typeof t[0]?t[0]:t[1];switch(e){case"gate":return(0,a._makeFeatureGate)(n,c,null);case"config":return(0,a._makeDynamicConfig)(n,c,null);case"layer":return(0,a._makeLayer)(n,c,null);case"param_store":return{name:n}}},u={sdkKey:"",options:{},values:null,user:{userID:""},errorBoundary:{},session:{data:{sessionID:"",startTime:0,lastUpdate:0},sdkKey:"",lastPersistedAt:0,storageKey:""},stableID:"",storageProvider:a.Storage,sdkInstanceID:""},f=new a.PrecomputedEvaluationsContextHandle("",()=>({}),()=>({}),()=>null,()=>({userID:""}),()=>"");t.NoopEvaluationsClient={isNoop:!0,loadingStatus:"Uninitialized",initializeSync:i,initializeAsync:l,shutdown:s,flush:s,updateRuntimeOptions:o,updateUserSync:i,updateUserAsync:l,refreshValuesAsync:l,getContext:()=>Object.assign({},u),getContextHandle:()=>f,checkGate:()=>!1,getFeatureGate:d("gate"),getDynamicConfig:d("config"),getExperiment:d("config"),getLayer:d("layer"),getParameterStore:d("param_store"),logEvent:o,logEventForUser:o,on:o,off:o,$on:o,$emt:o,dataAdapter:{attach:o,getDataSync:()=>null,getDataAsync:()=>Promise.resolve(null),setData:o,setDataLegacy:o,prefetchData:s}},t.isNoopClient=function(e){return"isNoop"in e}}),tzIp:(function(e,t,n){let a=n("PsLZ"),r=n("wZqY");t.default=(0,a.createContext)({renderVersion:0,client:r.NoopEvaluationsClient,isLoading:!0})}),aoyR:(function(e,t,n){t.StatsigProvider=void 0;let a=n("Kkz8"),r=n("tmLm"),o=n("PsLZ"),i=n("tzIp"),s=n("Xdy9");function l(e){let[t,n]=(0,o.useState)(0),r=(0,s.useClientAsyncInit)(e.sdkKey,e.user,e.options).client,[l,c]=(0,o.useState)(!u(r));d(r,n,c);let f=(0,o.useMemo)(()=>({renderVersion:t,client:r,isLoading:l}),[t,r,l]);return(0,a.jsx)(i.default.Provider,{value:f,children:null!=e.loadingComponent&&f.isLoading?e.loadingComponent:e.children})}function c(e){let[t,n]=(0,o.useState)(0),r=e.client,[s,l]=(0,o.useState)(!u(r));d(r,n,l);let c=(0,o.useMemo)(()=>({renderVersion:t,client:r,isLoading:s}),[t,r,s]);return(0,a.jsx)(i.default.Provider,{value:c,children:null!=e.loadingComponent&&c.isLoading?e.loadingComponent:e.children})}function d(e,t,n){(0,o.useEffect)(()=>{let a=()=>{t(e=>e+1),n(!u(e))};return r.SDKType._setBindingType("react"),e.$on("values_updated",a),()=>{e.flush().catch(e=>r.Log.error("An error occurred during flush",e)),e.off("values_updated",a)}},[e,t])}function u(e){return"isNoop"in e||"Ready"===e.loadingStatus}t.StatsigProvider=function(e){return"client"in e?(("sdkKey"in e||"user"in e)&&r.Log.warn("Both client and configuration props (sdkKey, user) were provided to StatsigProvider. The client prop will be used and the configuration props will be ignored."),(0,a.jsx)(c,Object.assign({},e))):(0,a.jsx)(l,Object.assign({},e))}}),pPqP:(function(e,t,n){var a=this&&this.__createBinding||(Object.create?function(e,t,n,a){void 0===a&&(a=n);var r=Object.getOwnPropertyDescriptor(t,n);(!r||("get"in r?!t.__esModule:r.writable||r.configurable))&&(r={enumerable:!0,get:function(){return t[n]}}),Object.defineProperty(e,a,r)}:function(e,t,n,a){void 0===a&&(a=n),e[a]=t[n]}),r=this&&this.__exportStar||function(e,t){for(var n in e)"default"===n||Object.prototype.hasOwnProperty.call(t,n)||a(t,e,n)};Object.defineProperty(t,"__esModule",{value:!0}),t.useStatsigUser=t.useStatsigInternalClientFactoryBootstrap=t.useStatsigInternalClientFactoryAsync=t.useStatsigClient=t.useParameterStore=t.useLayer=t.useGateValue=t.useFeatureGate=t.useExperiment=t.useDynamicConfig=t.useClientBootstrapInit=t.useClientAsyncInit=t.StatsigProvider=t.StatsigContext=void 0;let o=n("tmLm"),i=n("tzIp");t.StatsigContext=i.default;let s=n("aoyR");Object.defineProperty(t,"StatsigProvider",{enumerable:!0,get:function(){return s.StatsigProvider}});let l=n("Xdy9");Object.defineProperty(t,"useClientAsyncInit",{enumerable:!0,get:function(){return l.useClientAsyncInit}});let c=n("Dd56");Object.defineProperty(t,"useClientBootstrapInit",{enumerable:!0,get:function(){return c.useClientBootstrapInit}});let d=n("Fqmt");t.useDynamicConfig=d.default;let u=n("Qx7Y");t.useExperiment=u.default;let f=n("i4po");t.useFeatureGate=f.default;let p=n("IYW1");t.useGateValue=p.default;let h=n("hPIg");t.useLayer=h.default;let g=n("Lfzl");t.useParameterStore=g.default;let m=n("chAo");Object.defineProperty(t,"useStatsigClient",{enumerable:!0,get:function(){return m.useStatsigClient}});let b=n("tl73");Object.defineProperty(t,"useStatsigInternalClientFactoryAsync",{enumerable:!0,get:function(){return b.useStatsigInternalClientFactoryAsync}});let v=n("bspc");Object.defineProperty(t,"useStatsigInternalClientFactoryBootstrap",{enumerable:!0,get:function(){return v.useStatsigInternalClientFactoryBootstrap}});let y=n("dkbF");Object.defineProperty(t,"useStatsigUser",{enumerable:!0,get:function(){return y.useStatsigUser}}),r(n("aqLD"),t),Object.assign((0,o._getStatsigGlobal)(),{StatsigContext:i.default,StatsigProvider:s.StatsigProvider,useClientAsyncInit:l.useClientAsyncInit,useClientBootstrapInit:c.useClientBootstrapInit,useDynamicConfig:d.default,useExperiment:u.default,useFeatureGate:f.default,useGateValue:p.default,useLayer:h.default,useParameterStore:g.default,useStatsigClient:m.useStatsigClient,useStatsigInternalClientFactoryAsync:b.useStatsigInternalClientFactoryAsync,useStatsigInternalClientFactoryBootstrap:v.useStatsigInternalClientFactoryBootstrap,useStatsigUser:y.useStatsigUser})}),Xdy9:(function(e,t,n){t.useClientAsyncInit=void 0;let a=n("aqLD"),r=n("tl73");t.useClientAsyncInit=function(e,t,n=null){return(0,r.useStatsigInternalClientFactoryAsync)(e=>new a.StatsigClient(e.sdkKey,e.initialUser,e.statsigOptions),{sdkKey:e,initialUser:t,statsigOptions:n})}}),Dd56:(function(e,t,n){t.useClientBootstrapInit=void 0;let a=n("aqLD"),r=n("bspc");t.useClientBootstrapInit=function(e,t,n,o=null,i){return(0,r.useStatsigInternalClientFactoryBootstrap)(e=>new a.StatsigClient(e.sdkKey,e.initialUser,e.statsigOptions),{sdkKey:e,initialUser:t,initialValues:n,statsigOptions:o,useLegacyFormat:i})}}),Fqmt:(function(e,t,n){let a=n("tmLm"),r=n("PsLZ"),o=n("wZqY"),i=n("tzIp");t.default=function(e,t){let{client:n,renderVersion:s}=(0,r.useContext)(i.default);return(0,r.useMemo)(()=>(0,o.isNoopClient)(n)?(a.Log.warn(`useDynamicConfig hook failed to find a valid StatsigClient for dynamic config '${e}'.`),o.NoopEvaluationsClient.getDynamicConfig(e,t)):n.getDynamicConfig(e,t),[e,n,s,...t?Object.values(t):[]])}}),Qx7Y:(function(e,t,n){let a=n("tmLm"),r=n("PsLZ"),o=n("wZqY"),i=n("tzIp");t.default=function(e,t){let{client:n,renderVersion:s}=(0,r.useContext)(i.default);return(0,r.useMemo)(()=>(0,o.isNoopClient)(n)?(a.Log.warn(`useExperiment hook failed to find a valid Statsig client for experiment '${e}'.`),o.NoopEvaluationsClient.getExperiment(e,t)):n.getExperiment(e,t),[e,n,s,...t?Object.values(t):[]])}}),i4po:(function(e,t,n){let a=n("tmLm"),r=n("PsLZ"),o=n("wZqY"),i=n("tzIp");t.default=function(e,t){let{client:n,renderVersion:s}=(0,r.useContext)(i.default);return(0,r.useMemo)(()=>(0,o.isNoopClient)(n)?(a.Log.warn(`useFeatureGate hook failed to find a valid StatsigClient for gate '${e}'.`),o.NoopEvaluationsClient.getFeatureGate(e,t)):n.getFeatureGate(e,t),[e,n,s,...t?Object.values(t):[]])}}),IYW1:(function(e,t,n){let a=n("tmLm"),r=n("PsLZ"),o=n("wZqY"),i=n("tzIp");t.default=function(e,t){let{client:n,renderVersion:s}=(0,r.useContext)(i.default);return(0,r.useMemo)(()=>(0,o.isNoopClient)(n)?(a.Log.warn(`useGateValue hook failed to find a valid StatsigClient for gate '${e}'.`),o.NoopEvaluationsClient.checkGate(e,t)):n.checkGate(e,t),[e,n,s,...t?Object.values(t):[]])}}),hPIg:(function(e,t,n){let a=n("tmLm"),r=n("PsLZ"),o=n("wZqY"),i=n("tzIp");t.default=function(e,t){let{client:n,renderVersion:s}=(0,r.useContext)(i.default);return(0,r.useMemo)(()=>(0,o.isNoopClient)(n)?(a.Log.warn(`useLayer hook failed to find a valid Statsig client for layer '${e}'.`),o.NoopEvaluationsClient.getLayer(e,t)):n.getLayer(e,t),[e,n,s,...t?Object.values(t):[]])}}),Lfzl:(function(e,t,n){let a=n("tmLm"),r=n("PsLZ"),o=n("wZqY"),i=n("tzIp");t.default=function(e,t){let{client:n,renderVersion:s}=(0,r.useContext)(i.default);return(0,r.useMemo)(()=>(0,o.isNoopClient)(n)?(a.Log.warn(`useParameterStore hook failed to find a valid StatsigClient for parameter store '${e}'.`),o.NoopEvaluationsClient.getParameterStore(e,t)):n.getParameterStore(e,t),[e,n,s,...t?Object.values(t):[]])}}),chAo:(function(e,t,n){t.useStatsigClient=void 0;let a=n("tmLm"),r=n("PsLZ"),o=n("wZqY"),i=n("tzIp");t.useStatsigClient=function(){let{client:e,renderVersion:t,isLoading:n}=(0,r.useContext)(i.default),s=(0,r.useMemo)(()=>(0,o.isNoopClient)(e)?(a.Log.warn("Attempting to retrieve a StatsigClient but none was set."),o.NoopEvaluationsClient):e,[e,t]),l=[s,t],c=(0,r.useCallback)((e,t)=>s.checkGate(e,t),l),d=(0,r.useCallback)((e,t)=>s.getFeatureGate(e,t),l),u=(0,r.useCallback)((e,t)=>s.getDynamicConfig(e,t),l),f=(0,r.useCallback)((e,t)=>s.getExperiment(e,t),l),p=(0,r.useCallback)((e,t)=>s.getLayer(e,t),l),h=(0,r.useCallback)((e,t)=>s.getParameterStore(e,t),l),g=(0,r.useCallback)((e,t,n)=>"string"==typeof e?s.logEvent(e,t,n):s.logEvent(e),l),m=(0,r.useCallback)((e,t)=>{s.logEventForUser(e,t)},l);return(0,r.useMemo)(()=>({client:s,checkGate:c,getFeatureGate:d,getDynamicConfig:u,getExperiment:f,getLayer:p,getParameterStore:h,logEvent:g,logEventForUser:m,isLoading:n}),[s,c,d,u,f,p,h,g,m,n])}}),tl73:(function(e,t,n){t.useStatsigInternalClientFactoryAsync=void 0;let a=n("tmLm"),r=n("PsLZ");t.useStatsigInternalClientFactoryAsync=function(e,t){let n=(0,r.useMemo)(()=>{var n;return null!=(n=(0,a._getInstance)(t.sdkKey))?n:e(t)},[]),[o,i]=(0,r.useState)("Ready"!==n.loadingStatus);return(0,r.useMemo)(()=>{"Ready"!==n.loadingStatus&&n.initializeAsync().catch(a.Log.error).finally(()=>i(!1))},[]),{client:n,isLoading:o}}}),bspc:(function(e,t,n){t.useStatsigInternalClientFactoryBootstrap=void 0;let a=n("tmLm"),r=n("PsLZ");t.useStatsigInternalClientFactoryBootstrap=function(e,t){let n=(0,r.useRef)((0,a._getInstance)(t.sdkKey));return(0,r.useMemo)(()=>{if(n.current)return n.current;let a=e(t);return n.current=a,t.useLegacyFormat?a.dataAdapter.setDataLegacy(t.initialValues,t.initialUser):a.dataAdapter.setData(t.initialValues),a.initializeSync(),a},[])}}),dkbF:(function(e,t,n){t.useStatsigUser=void 0;let a=n("PsLZ"),r=n("tzIp"),o=n("chAo");function i(e){return e.getContextHandle().user}t.useStatsigUser=function(){let{client:e}=(0,o.useStatsigClient)(),{renderVersion:t}=(0,a.useContext)(r.default);return{user:(0,a.useMemo)(()=>i(e),[e,t]),updateUserSync:(0,a.useCallback)(t=>("function"==typeof t&&(t=t(i(e))),e.updateUserSync(t)),[e]),updateUserAsync:(0,a.useCallback)(t=>("function"==typeof t&&(t=t(i(e))),e.updateUserAsync(t)),[e])}}}),yEvQ:(function(e,t,n){n.d(t,{a:()=>c,b:()=>d});var a=n.zO("rAQA",8).a;let r={popover:a.a.Unknown,interestInvokers:a.a.Unknown,anchorPositioning:a.a.Unknown};function o(e,t,n,o){let i;return async()=>{"u">typeof document&&(i??=(async function(){var t,i,s,l;let c=n();t=e,i=c,r[t]=i,c!==a.a.Native&&(await o(c),s=e,l=a.a.Polyfilled,r[s]=l)})().catch(n=>{var o,s;i=void 0,o=e,s=a.a.Unsupported,r[o]=s,console.warn("Could not enable "+t,n)}),await i)}}let i=o("popover","popovers",a.d,async e=>{if(e===a.a.Unsupported){let[e,t]=await Promise.all([n.e(903474).then(()=>n("LXQK")),n.e(173179).then(()=>n("OKWI"))]);e.install(),t.supplementSource()}else await n.e(173179).then(()=>n("OKWI"))}),s=o("anchorPositioning","anchor positioning",()=>{let e=a.b();return e!==a.a.Unsupported&&window.visualViewport&&function(e){let t,a=!1,r=1/0,o=0;function i(t){"focusout"===t.type?r=1/0:"resize"===t.type&&(o!==e.width&&(r=1/0),o=e.width,1===e.scale&&e.height+1<document.documentElement.clientHeight&&document.activeElement?.matches(":read-write")?(r=Math.min(r,e.height),document.addEventListener("focusout",i,!0)):r=1/0),a||(a=!0,requestAnimationFrame(s))}function s(){a=!1;let o=e.height+1<document.documentElement.clientHeight;if(o)document.addEventListener("toggle",i,!0);else if(document.removeEventListener("toggle",i,!0),document.removeEventListener("focusout",i,!0),!t)return;let l=e.offsetTop+Math.min(e.height,r);for(let r of document.querySelectorAll("[popover]:popover-open")){let o=r.getBoundingClientRect();for(let i of o.width||o.height?[r]:r.children)if(i instanceof HTMLElement){if(t){t(i,e,r,l);continue}if((i===r?o:i.getBoundingClientRect()).bottom>l+1&&getComputedStyle(i).getPropertyValue("position-try-fallbacks").includes("flip-block")){a=!0,n.e(226777).then(()=>n("ESON")).then(e=>{t=e.fitViewport,s()}).catch(e=>{a=!1,console.warn("Could not enable visual viewport placement",e)});return}}}o||(t=void 0)}e.addEventListener("resize",i),e.addEventListener("scroll",i),s()}(window.visualViewport),e},async e=>{let t=e===a.a.Partial?await n.e(226777).then(()=>n("ESON")):await n.e(121007).then(()=>n("kiqV"));await t.install(),t.register}),l=o("interestInvokers","interest invokers",a.c,async()=>{await n.e(869237).then(()=>n("uuCD"))}),c=r;async function d(){await Promise.all([async function(){if("u"<typeof document)return;let e=i();if(r.popover!==a.a.Native&&r.popover!==a.a.Polyfilled&&(await e,r.popover===a.a.Unsupported)){var t;return void(t=a.a.Unsupported,r.interestInvokers=t)}await l()}(),s()])}}),rAQA:(function(e,t,n){var a,r;function o(){if("u"<typeof document)return a.Unknown;if("function"!=typeof HTMLElement.prototype.showPopover)return a.Unsupported;let e=document.createElement("div");return e.setAttribute("popover","hint"),"hint"===e.popover&&"u">typeof ToggleEvent&&"source"in ToggleEvent.prototype?a.Native:a.Partial}function i(){return"u"<typeof document?a.Unknown:"interestForElement"in HTMLButtonElement.prototype?a.Native:a.Unsupported}function s(e,t){let n=e.getBoundingClientRect(),a=t.getBoundingClientRect();return n.width>0&&a.width>0&&1>Math.abs(a.left-n.left)&&1>Math.abs(a.top-n.bottom)}function l(){if("u"<typeof document)return a.Unknown;if(!globalThis.CSS?.supports("anchor-name","--anchor")||!CSS.supports("position-anchor","--anchor")||!CSS.supports("top","anchor(bottom)")||!CSS.supports("position-area","top center")||!CSS.supports("position-try-fallbacks","flip-block")||!CSS.supports("position-visibility","anchors-visible"))return a.Unsupported;let e=document.createElement("div");e.style.cssText="all:initial;position:fixed;inset:0;visibility:hidden;pointer-events:none";let t=e.attachShadow({mode:"closed"}),n=document.createElement("div");n.style.cssText="position:absolute;left:23px;top:31px;width:10px;height:10px;anchor-name:--absolute";let r=document.createElement("div");r.style.cssText="position:fixed;left:anchor(--absolute left);top:anchor(--absolute bottom);width:10px;height:10px";let o=document.createElement("div");o.style.cssText="width:10px;height:10px;anchor-name:--probe;transform:translate(17px,19px)";let i=document.createElement("div");i.style.cssText="position:fixed;position-anchor:--probe;position-area:bottom;width:10px;height:10px",t.append(n,r,o,i),document.documentElement.append(e);try{if(!s(n,r))return a.Unsupported;return s(o,i)?a.Native:a.Partial}finally{e.remove()}}(r=a||(a={}))[r.Unknown=0]="Unknown",r[r.Native=1]="Native",r[r.Polyfilled=2]="Polyfilled",r[r.Unsupported=3]="Unsupported",r[r.Partial=4]="Partial",n.d(t,{a:()=>a,b:()=>l,c:()=>i,d:()=>o})})};