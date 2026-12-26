// Built from src/app.jsx by tools/build.mjs. Do not edit: change src/app.jsx and run: npm --prefix tools run build
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  useState,
  useEffect,
  useRef,
  useMemo,
  useCallback
} = React;
function Ic(_ref) {
  let {
    n,
    size = 16,
    color = "currentColor",
    className,
    style
  } = _ref;
  const C = window.LucideReact && window.LucideReact[n];
  if (!C) return null;
  return React.createElement(C, {
    size: size,
    color: color,
    strokeWidth: 2,
    "aria-hidden": "true",
    focusable: "false",
    className: className,
    style: style
  });
}
const WORKER = "https://recruitment.sinusuresh.workers.dev";
const CAREERS_SITE = 'https://careers.hifiveholdings.ae';
const JOB_SLUG = window.hfJobSlugIn(location.pathname);
const SHARE_ORIGIN = /^(localhost|127\.)/.test(location.hostname) ? location.origin : CAREERS_SITE;
const jobPath = (slug, ar) => `/jobs/${encodeURIComponent(slug)}${ar ? '?lang=ar' : ''}`;
const CAME_WORDS = ['google', 'linkedin', 'whatsapp', 'facebook', 'instagram', 'indeed', 'email'];
function cameOnLanding() {
  const q = new URLSearchParams(location.search);
  const tag = String(q.get('src') || q.get('utm_source') || '').toLowerCase().trim();
  if (tag) return CAME_WORDS.find(w => tag.includes(w)) || (/^(fb|meta)/.test(tag) ? 'facebook' : /^ig/.test(tag) ? 'instagram' : tag === 'wa' ? 'whatsapp' : /mail/.test(tag) ? 'email' : 'other');
  let host = '';
  try {
    host = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : '';
  } catch (e) {}
  if (!host || host === location.hostname || /(^|\.)hifiveholdings\.(ae|app)$|hifive-careers\.pages\.dev$/.test(host)) return 'direct';
  if (/(^|\.)google\.|(^|\.)bing\.com$|duckduckgo\.com$|search\.yahoo\./.test(host)) return 'google';
  if (/linkedin\.com$|(^|\.)lnkd\.in$/.test(host)) return 'linkedin';
  if (/whatsapp\.(com|net)$|(^|\.)wa\.me$/.test(host)) return 'whatsapp';
  if (/facebook\.com$|(^|\.)fb\.(com|me)$/.test(host)) return 'facebook';
  if (/instagram\.com$/.test(host)) return 'instagram';
  if (/indeed\./.test(host)) return 'indeed';
  if (/mail\.|outlook\.|office\.com$/.test(host)) return 'email';
  return 'other';
}
function cameFromVisit() {
  try {
    let w = sessionStorage.getItem('hf-came');
    if (!w) {
      w = cameOnLanding();
      sessionStorage.setItem('hf-came', w);
    }
    return w;
  } catch (e) {
    return cameOnLanding();
  }
}
cameFromVisit();
const shareLink = (slug, ar, src) => `${SHARE_ORIGIN}/jobs/${encodeURIComponent(slug)}?${ar ? 'lang=ar&' : ''}src=${src}`;
const JD_BLOCK = 'p,div,ul,ol,br,h1,h2,h3,h4,h5,h6,table';
function tidyJd(html) {
  if (!html) return '';
  let src = String(html);
  if (!/<\w/.test(src)) src = src.replace(/\r?\n/g, '<br>').replace(/([a-z)][.;])(?=[A-Z][A-Za-z])/g, '$1<br>').replace(/([a-z)]:)(?=[A-Z])/g, '$1<br>');
  const box = document.createElement('template');
  box.innerHTML = src;
  const lines = [];
  let cur = null;
  const flush = () => {
    if (cur && cur.textContent.trim()) lines.push({
      el: cur
    });
    cur = null;
  };
  const walk = (node, bold) => {
    for (const n of [...node.childNodes]) {
      const tag = n.nodeType === 1 ? n.tagName : '';
      if (tag === 'BR') flush();else if (/^H[1-6]$/.test(tag)) {
        flush();
        if (n.textContent.trim()) lines.push({
          el: n,
          head: true
        });
      } else if (tag === 'UL' || tag === 'OL' || tag === 'TABLE') {
        flush();
        if (n.textContent.trim()) lines.push({
          el: n,
          keep: true
        });
      } else if (tag === 'P' || tag === 'DIV') {
        flush();
        walk(n, bold);
        flush();
      } else if (tag && n.querySelector(JD_BLOCK)) walk(n, bold || tag === 'B' || tag === 'STRONG');else {
        if (!cur) cur = document.createElement('span');
        const w = bold && n.textContent.trim() ? document.createElement('b') : null;
        if (w) w.append(n);
        cur.append(w || n);
      }
    }
  };
  walk(box.content, false);
  flush();
  const bullet = /^\s*(?:[•·▪●◦‣]\s*|[-–—*]\s+)/;
  const said = el => el.textContent.replace(/\s+/g, ' ').trim();
  const allBold = el => [...el.childNodes].every(n => !n.textContent.trim() || n.nodeType === 1 && (/^(B|STRONG)$/.test(n.tagName) || n.children.length > 0 && allBold(n)));
  const named = /^(?:(?:key|main|job|role|core|general|preferred|minimum)\s+)?(?:responsibilit|dut(?:y|ies)\b|requirement|qualification|education|experience$|skills|competenc|benefits|description$|summary$|purpose|overview$|about (?:us|the|you)|what (?:we|you)|why (?:join|work))/i;
  for (const l of lines) {
    if (l.keep || l.head) continue;
    const text = said(l.el);
    if (bullet.test(text)) {
      l.li = true;
      const tw = document.createTreeWalker(l.el, NodeFilter.SHOW_TEXT);
      let first = tw.nextNode();
      while (first && !first.data.trim()) first = tw.nextNode();
      if (first) first.data = first.data.replace(/^\s*[•·▪●◦‣\-–—*]\s*/, '');
    } else if (text.length <= 70 && (/:$/.test(text) || allBold(l.el) && !/[.]$/.test(text) || text.length <= 45 && !/[.:,]/.test(text) && named.test(text))) l.head = true;
  }
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].head) continue;
    let j = i + 1;
    while (j < lines.length && !lines[j].head && !lines[j].keep && !lines[j].li && said(lines[j].el).length <= 280) j++;
    if (j - i > 2 && (j === lines.length || lines[j].head)) for (let k = i + 1; k < j; k++) lines[k].li = true;
  }
  const out = document.createElement('div');
  let ul = null;
  for (const l of lines) {
    if (l.li) {
      if (!ul) {
        ul = document.createElement('ul');
        out.append(ul);
      }
      const li = document.createElement('li');
      li.append(...l.el.childNodes);
      ul.append(li);
      continue;
    }
    ul = null;
    if (l.keep) {
      out.append(l.el);
      continue;
    }
    const el = document.createElement(l.head ? 'h3' : 'p');
    if (l.head) el.textContent = said(l.el).replace(/\s*:$/, '');else el.append(...l.el.childNodes);
    out.append(el);
  }
  return out.innerHTML;
}
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {}
  const el = document.createElement('textarea');
  el.value = text;
  el.style.cssText = 'position:fixed;opacity:0;font-size:1rem';
  document.body.appendChild(el);
  el.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {}
  el.remove();
  return ok;
}
const TURNSTILE_SITEKEY = '0x4AAAAAAGg5cXqqyYrCM7SP';
let _cfWidget = null,
  _cfWaiting = null;
function cfStoredPass() {
  try {
    const p = sessionStorage.getItem('hf-cfpass') || '';
    return Number(p.split('.')[0]) > Date.now() + 30000 ? p : '';
  } catch {
    return '';
  }
}
function cfRemember(data) {
  try {
    if (data && data.cfPass) sessionStorage.setItem('hf-cfpass', data.cfPass);
    if (data && data.turnstile) sessionStorage.removeItem('hf-cfpass');
  } catch {}
}
async function cfProof() {
  if (!TURNSTILE_SITEKEY) return {};
  const pass = cfStoredPass();
  if (pass) return {
    pass
  };
  if (!window.turnstile && !document.getElementById('cf-ts')) {
    const sc = document.createElement('script');
    sc.id = 'cf-ts';
    sc.async = true;
    sc.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    document.head.appendChild(sc);
  }
  for (let i = 0; i < 100 && !window.turnstile; i++) await new Promise(r => setTimeout(r, 100));
  if (!window.turnstile) return {};
  let box = document.getElementById('cf-box');
  if (!box) {
    box = document.createElement('div');
    box.id = 'cf-box';
    box.style.cssText = 'position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99999';
    document.body.appendChild(box);
  }
  return new Promise(resolve => {
    const finish = v => {
      const w = _cfWaiting;
      _cfWaiting = null;
      if (w) {
        clearTimeout(w.t);
        w.resolve(v);
      }
    };
    _cfWaiting = {
      resolve,
      t: setTimeout(() => finish({}), 60000)
    };
    if (_cfWidget === null) {
      _cfWidget = window.turnstile.render(box, {
        sitekey: TURNSTILE_SITEKEY,
        action: 'turnstile-spin-v1',
        appearance: 'interaction-only',
        execution: 'execute',
        callback: token => finish({
          token
        }),
        'error-callback': () => finish({}),
        'expired-callback': () => {}
      });
    } else {
      window.turnstile.reset(_cfWidget);
    }
    window.turnstile.execute(_cfWidget);
  });
}
function cfAppend(fd, cf) {
  if (cf.token) fd.append('cf-turnstile-response', cf.token);
  if (cf.pass) fd.append('cfPass', cf.pass);
}
function cfQuery(cf) {
  return (cf.token ? `&cf=${encodeURIComponent(cf.token)}` : '') + (cf.pass ? `&cfPass=${encodeURIComponent(cf.pass)}` : '');
}
function Field(_ref2) {
  let {
    id,
    label,
    hint,
    err,
    children
  } = _ref2;
  return React.createElement("div", {
    className: 'hf-field' + (err ? ' hf-field--err' : '')
  }, React.createElement("label", {
    htmlFor: id,
    className: "hf-label"
  }, label), children, hint && !err && React.createElement("div", {
    id: id + '-hint',
    className: "hf-hint"
  }, hint), err && React.createElement("div", {
    id: id + '-err',
    className: "hf-err"
  }, React.createElement(Ic, {
    n: "CircleAlert",
    size: 14
  }), err));
}
const errProps = (id, err, hasHint) => ({
  'aria-invalid': err ? 'true' : undefined,
  'aria-describedby': err ? id + '-err' : hasHint ? id + '-hint' : undefined
});
const NATIONALITIES = ['Emirati', 'Indian', 'Pakistani', 'Bangladeshi', 'Sri Lankan', 'Nepali', 'Filipino', 'Indonesian', 'Egyptian', 'Jordanian', 'Syrian', 'Lebanese', 'Palestinian', 'Sudanese', 'Moroccan', 'Tunisian', 'Yemeni', 'Omani', 'Saudi', 'Iraqi', 'Iranian', 'Afghan', 'Ethiopian', 'Kenyan', 'Ugandan', 'Nigerian', 'Ghanaian', 'South African', 'Chinese', 'Russian', 'Ukrainian', 'Uzbek', 'Kazakh', 'British', 'American', 'Canadian', 'Australian', 'French', 'German', 'Italian', 'Spanish', 'Romanian', 'Turkish'];
const FAN_TURN = 12,
  FAN_REACH = 5;
const fanDist = (i, pos, n) => {
  let d = ((i - pos) % n + n) % n;
  if (d > n / 2) d -= n;
  return d;
};
function LifeFan(_ref3) {
  let {
    photos,
    t,
    rtl,
    onGone
  } = _ref3;
  const n = photos.length,
    way = rtl ? -1 : 1;
  const calm = useMemo(() => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches), []);
  const stage = useRef(null),
    pos = useRef(0),
    target = useRef(0),
    frame = useRef(0),
    drag = useRef(null);
  const [cw, setCw] = useState(300);
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(calm);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const [near, setNear] = useState(false);
  const now = active % n;
  const place = useCallback(() => {
    const full = Math.min(2, n / 2 - 0.5);
    [...(stage.current ? stage.current.children : [])].forEach((el, i) => {
      const d = fanDist(i, pos.current, n),
        a = Math.abs(d),
        o = a <= full ? 1 : Math.max(0, 1 - (a - full) * 2);
      el.style.transform = `rotate(${d * FAN_TURN * way}deg)`;
      el.style.opacity = o;
      el.style.visibility = o ? 'visible' : 'hidden';
      el.style.zIndex = Math.round(20 - a * 4);
    });
    setActive((Math.round(pos.current) % n + n) % n);
  }, [n, way]);
  const goTo = useCallback(to => {
    target.current = to;
    cancelAnimationFrame(frame.current);
    const from = pos.current,
      start = performance.now(),
      ms = calm ? 0 : 800;
    const run = at => {
      const k = ms ? Math.min(1, Math.max(0, (at - start) / ms)) : 1,
        e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      pos.current = from + (to - from) * e;
      place();
      if (k < 1) frame.current = requestAnimationFrame(run);
    };
    run(start);
  }, [place, calm]);
  useEffect(() => {
    const fit = () => {
      const w = stage.current ? stage.current.clientWidth : 0;
      if (w) setCw(Math.round(w < 700 ? Math.min(w * 0.74, 420) : Math.min(w * 0.3, 460)));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => {
      window.removeEventListener('resize', fit);
      cancelAnimationFrame(frame.current);
    };
  }, []);
  useEffect(() => {
    pos.current = target.current = Math.round(pos.current);
    place();
  }, [place]);
  useEffect(() => {
    if (!window.IntersectionObserver) {
      setNear(true);
      setSeen(true);
      return;
    }
    const a = new IntersectionObserver(l => {
      if (l[l.length - 1].isIntersecting) {
        setNear(true);
        a.disconnect();
      }
    }, {
      rootMargin: '600px 0px'
    });
    const b = new IntersectionObserver(l => setSeen(l[l.length - 1].isIntersecting), {
      threshold: 0.4
    });
    a.observe(stage.current);
    b.observe(stage.current);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, []);
  useEffect(() => {
    if (stopped || hold || !seen) return;
    const id = setTimeout(() => goTo(target.current + 1), 4000);
    return () => clearTimeout(id);
  }, [active, stopped, hold, seen, goTo]);
  const down = e => {
    if (e.button) return;
    cancelAnimationFrame(frame.current);
    setHold(true);
    drag.current = {
      x: e.clientX,
      p: pos.current,
      moved: false
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = e => {
    const d = drag.current;
    if (!d) return;
    const dx = (e.clientX - d.x) * way;
    if (Math.abs(dx) > 4) d.moved = true;
    pos.current = d.p - dx / (cw * FAN_REACH * Math.sin(FAN_TURN * Math.PI / 180));
    place();
  };
  const up = e => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    if (e.pointerType !== 'mouse') setHold(false);
    const dx = (e.clientX - d.x) * way;
    if (d.moved) {
      let to = Math.round(pos.current);
      if (to === Math.round(d.p) && Math.abs(dx) > 30) to += dx < 0 ? 1 : -1;
      goTo(to);
      return;
    }
    const hit = e.type === 'pointerup' && document.elementsFromPoint(e.clientX, e.clientY).find(x => x.dataset && x.dataset.fan !== undefined);
    goTo(hit ? target.current + Math.round(fanDist(Number(hit.dataset.fan), target.current, n)) : target.current);
  };
  const key = e => {
    const k = e.key === 'ArrowRight' ? way : e.key === 'ArrowLeft' ? -way : 0;
    if (k) {
      e.preventDefault();
      goTo(target.current + k);
    }
  };
  const p = photos[now] || photos[0];
  return React.createElement("div", {
    className: "hf-fan",
    role: "group",
    "aria-roledescription": t('carousel', 'معرض'),
    "aria-label": t('Photos', 'الصور'),
    style: {
      '--cw': `${cw}px`
    },
    onFocus: e => {
      let kb = true;
      try {
        kb = e.target.matches(':focus-visible');
      } catch {}
      if (kb) setHold(true);
    },
    onBlur: () => setHold(false)
  }, React.createElement("div", {
    className: "hf-fan__stage",
    ref: stage,
    tabIndex: 0,
    role: "group",
    "aria-label": t('Photos, use the arrow keys', 'الصور، استخدم مفاتيح الأسهم'),
    onKeyDown: key,
    onPointerEnter: e => e.pointerType === 'mouse' && setHold(true),
    onPointerLeave: () => setHold(false),
    onPointerDown: down,
    onPointerMove: move,
    onPointerUp: up,
    onPointerCancel: up
  }, photos.map((x, i) => React.createElement("div", {
    key: x.id,
    className: "hf-fan__card",
    "data-fan": i,
    "aria-hidden": i === now ? undefined : 'true'
  }, near && React.createElement("img", {
    src: `${WORKER}/life-photo/${encodeURIComponent(x.id)}`,
    alt: x.caption || x.business,
    draggable: false,
    decoding: "async",
    width: "1200",
    height: "800",
    onError: () => onGone(x.id)
  })))), React.createElement("div", {
    className: "hf-fan__row"
  }, React.createElement("button", {
    type: "button",
    className: "hf-fan__b",
    "aria-label": t('Previous photo', 'الصورة السابقة'),
    onClick: () => goTo(target.current - 1)
  }, React.createElement(Ic, {
    n: rtl ? 'ArrowRight' : 'ArrowLeft',
    size: 18
  })), React.createElement("div", {
    className: "hf-fan__words",
    "aria-live": stopped ? 'polite' : 'off'
  }, p.caption && React.createElement("b", {
    dir: "auto"
  }, p.caption), React.createElement("span", null, p.business)), React.createElement("button", {
    type: "button",
    className: "hf-fan__b is-next",
    "aria-label": t('Next photo', 'الصورة التالية'),
    onClick: () => goTo(target.current + 1)
  }, React.createElement(Ic, {
    n: rtl ? 'ArrowLeft' : 'ArrowRight',
    size: 18
  }))), React.createElement("div", {
    className: "hf-fan__foot"
  }, React.createElement("span", null, t(`${now + 1} of ${n}`, `${now + 1} من ${n}`)), !calm && React.createElement("button", {
    type: "button",
    onClick: () => {
      setHold(false);
      setStopped(s => !s);
    }
  }, React.createElement(Ic, {
    n: stopped ? 'Play' : 'Pause',
    size: 14
  }), stopped ? t('Play', 'تشغيل') : t('Pause', 'إيقاف'))));
}
function CareersPage() {
  const [lang, setLang] = useState(() => new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : 'en');
  const [positions, setPositions] = useState([]);
  const [bulkPosOpen, setBulkPosOpen] = useState(null);
  const [loading, setLoading] = useState(true);
  const [live, setLive] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [badLogos, setBadLogos] = useState({});
  const [copied, setCopied] = useState('');
  const [search, setSearch] = useState('');
  const [entity, setEntity] = useState('');
  const [place, setPlace] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const [statCount, setStatCount] = useState(0);
  const [modalPosition, setModalPosition] = useState('');
  const [modalEntity, setModalEntity] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [successRef, setSuccessRef] = useState('');
  const [formName, setFormName] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formNat, setFormNat] = useState('');
  const [formDob, setFormDob] = useState('');
  const [formSalary, setFormSalary] = useState('');
  const [formErrs, setFormErrs] = useState({});
  const clearErr = k => setFormErrs(e => e[k] || e.submit ? {
    ...e,
    [k]: '',
    submit: ''
  } : e);
  const [trackInput, setTrackInput] = useState('');
  const [trackName, setTrackName] = useState('');
  const [trackLoading, setTrackLoading] = useState(false);
  const [trackErr, setTrackErr] = useState('');
  const [trackResult, setTrackResult] = useState(null);
  const [trackNotFound, setTrackNotFound] = useState(false);
  const [bulkFiles, setBulkFiles] = useState([]);
  const [bulkUploading, setBulkUploading] = useState(false);
  const [bulkDone, setBulkDone] = useState(false);
  const [bulkProgress, setBulkProgress] = useState(0);
  const [bulkStatus, setBulkStatus] = useState('');
  const [bulkErr, setBulkErr] = useState('');
  const cvRef = useRef(null);
  const bulkInputRef = useRef(null);
  const ar = lang === 'ar';
  const dir = ar ? 'rtl' : 'ltr';
  const t = (en, a) => ar ? a : en;
  const LEGAL = 'https://hifive-id-portal.pages.dev/legal/';
  const noticeLink = React.createElement("a", {
    href: LEGAL + 'applicants',
    target: "_blank",
    rel: "noopener",
    style: {
      color: 'inherit',
      textDecoration: 'underline',
      textUnderlineOffset: '2px'
    }
  }, t('Privacy Notice for Job Applicants', 'إشعار الخصوصية للمتقدمين للوظائف (بالإنجليزية)'));
  const consentLine = ar ? React.createElement(React.Fragment, null, "\u0628\u062A\u0642\u062F\u064A\u0645 \u0633\u064A\u0631\u062A\u0643 \u0627\u0644\u0630\u0627\u062A\u064A\u0629 \u0641\u0625\u0646\u0643 \u062A\u0648\u0627\u0641\u0642 \u0639\u0644\u0649 \u0645\u0639\u0627\u0644\u062C\u0629 \u0647\u0627\u064A\u0641\u0627\u064A\u0641 \u0647\u0648\u0644\u062F\u064A\u0646\u062C\u0632 \u0644\u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0627\u0644\u0634\u062E\u0635\u064A\u0629 \u0644\u0623\u063A\u0631\u0627\u0636 \u0627\u0644\u062A\u0648\u0638\u064A\u0641\u060C \u0643\u0645\u0627 \u064A\u0648\u0636\u062D ", noticeLink, "\u060C \u0648\u0641\u0642\u0627\u064B \u0644\u0644\u0645\u0631\u0633\u0648\u0645 \u0628\u0642\u0627\u0646\u0648\u0646 \u0627\u062A\u062D\u0627\u062F\u064A \u0631\u0642\u0645 45 \u0644\u0633\u0646\u0629 2021 \u0628\u0634\u0623\u0646 \u062D\u0645\u0627\u064A\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0634\u062E\u0635\u064A\u0629.") : React.createElement(React.Fragment, null, "By submitting your CV you agree that HiFive Holdings processes your personal data for recruitment, as set out in our ", noticeLink, ", in line with UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection.");
  const careerMail = React.createElement("a", {
    href: "mailto:career@hifiveholdings.ae",
    dir: "ltr",
    style: {
      color: 'inherit',
      textDecoration: 'underline',
      textUnderlineOffset: '2px'
    }
  }, "career@hifiveholdings.ae");
  const keepLine = ar ? React.createElement(React.Fragment, null, "\u0646\u062D\u062A\u0641\u0638 \u0628\u0633\u064A\u0631\u062A\u0643 \u0627\u0644\u0630\u0627\u062A\u064A\u0629 \u0644\u0646\u0623\u062E\u0630\u0643 \u0641\u064A \u0627\u0644\u0627\u0639\u062A\u0628\u0627\u0631 \u0644\u0644\u0648\u0638\u0627\u0626\u0641 \u0627\u0644\u0642\u0627\u062F\u0645\u0629 \u0625\u0644\u0649 \u0623\u0646 \u062A\u0637\u0644\u0628 \u062D\u0630\u0641\u0647\u0627. \u0644\u0637\u0644\u0628 \u0627\u0644\u062D\u0630\u0641 \u0623\u0648 \u0627\u0644\u0627\u0637\u0644\u0627\u0639 \u0639\u0644\u0649 \u0628\u064A\u0627\u0646\u0627\u062A\u0643 \u0631\u0627\u0633\u0644 ", careerMail, ".") : React.createElement(React.Fragment, null, "We keep your CV to consider you for future openings until you ask us to delete it. To have it deleted or see what we hold, email ", careerMail, ".");
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);
  useEffect(() => {
    const ID = 'jobposting-ld';
    if (!JOB_SLUG || !live) return;
    const p = positions.find(x => x.slug === JOB_SLUG);
    const prev = document.getElementById(ID);
    if (!p || (p.headcount || p.count || 1) - (p.filled || 0) <= 0) {
      if (prev) prev.remove();
      return;
    }
    const place = String(p.branch || '').split(',')[0].split(/\s+-\s+/)[0].trim();
    const ld = {
      "@context": "https://schema.org",
      "@type": "JobPosting",
      "title": p.customPosition || p.position,
      "url": CAREERS_SITE + jobPath(p.slug),
      "description": p.jobDescription || `${p.customPosition || p.position} at ${p.entity}${place ? ', ' + place : ''}, part of HiFive Holdings, a healthcare and retail group in the UAE. Apply online with your CV.`,
      "datePosted": /^\d{4}-\d{2}-\d{2}$/.test(String(p.postedAt || '')) ? p.postedAt : new Date().toISOString().slice(0, 10),
      "employmentType": "FULL_TIME",
      "directApply": true,
      "hiringOrganization": {
        "@type": "Organization",
        "name": p.entity,
        "sameAs": CAREERS_SITE,
        ...(p.logo && p.logo.url ? {
          "logo": p.logo.url
        } : {})
      },
      "jobLocation": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": place || "Abu Dhabi",
          "addressCountry": "AE"
        }
      }
    };
    if (prev) prev.remove();
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.id = ID;
    s.textContent = JSON.stringify(ld);
    document.head.appendChild(s);
  }, [positions, live]);
  const [site, setSite] = useState({
    content: {},
    images: []
  });
  useEffect(() => {
    fetch(`${WORKER}/get-site-content`).then(r => r.json()).then(d => setSite({
      content: d.content || {},
      images: d.images || []
    })).catch(() => {});
  }, []);
  const c = (key, fallback) => {
    const row = site.content[key];
    if (!row) return fallback;
    const v = ar ? row.ar || row.en : row.en;
    return v && v.trim() ? v : fallback;
  };
  const shown = key => {
    var _site$content$key$en, _site$content$key;
    return ((_site$content$key$en = (_site$content$key = site.content[key]) === null || _site$content$key === void 0 ? void 0 : _site$content$key.en) !== null && _site$content$key$en !== void 0 ? _site$content$key$en : '1') !== '0';
  };
  const img = (key, fallback) => {
    const hit = site.images.find(i => i.key === key);
    return hit ? `${WORKER}/site-image/${encodeURIComponent(key)}?v=${encodeURIComponent(hit.updated_at)}` : fallback;
  };
  const L = {
    navSub: t('Healthcare & Retail Group', 'مجموعة الرعاية والتجزئة'),
    navPositions: t('Open Positions', 'الوظائف'),
    navTrack: t('Track Application', 'تتبع طلبك'),
    langLabel: ar ? 'English' : 'عربي',
    heroEyebrow: '',
    heroTitle1: c('hero.title', t('Build Your', 'ابنِ')),
    heroTitle2: c('hero.title2', t('Career', 'مسيرتك')),
    heroSub: c('hero.subtitle', t('Join a growing healthcare & retail group across Abu Dhabi, Dubai, Fujairah and beyond. We invest in people who care.', 'انضم إلى مجموعة متنامية في الرعاية الصحية والتجزئة عبر أبوظبي ودبي والفجيرة وما هو أبعد. نستثمر في من يهتمون.')),
    heroCtaPrimary: c('hero.cta', t('View Open Positions', 'عرض الوظائف')),
    heroCtaSecondary: t('Track My Application', 'تتبع طلبي'),
    uploadHint: t('Recommended: 1040 × 1280 px · PNG · portrait', 'يُفضّل: 1040 × 1280 بكسل · PNG · عمودي'),
    allEntities: t('All businesses', 'كل الجهات'),
    findBtn: t('Find Roles', 'ابحث'),
    searchPlaceholder: t('Search a role…', 'ابحث عن وظيفة…'),
    statCardTitle: t('Find The Right Place', 'اعثر على مكانك'),
    statCardDesc: t('We connect you with meaningful roles across our growing group.', 'نربطك بوظائف ذات معنى عبر مجموعتنا المتنامية.'),
    statTeam: c('stat.people.label', t('Professionals', 'محترفون')),
    featuredLabel: t('Featured Opening', 'وظيفة مميزة'),
    uaeFullTime: t('UAE · Full Time', 'الإمارات · دوام كامل'),
    applyWord: t('Apply Now', 'تقدم الآن'),
    entitiesLabel: t('Our Business Units', 'وحدات أعمالنا'),
    posTitle: c('positions.title', t('Open Positions', 'الوظائف المتاحة')),
    posSub: t('Live openings, updated in real time', 'وظائف شاغرة تُحدَّث في الوقت الفعلي'),
    loadingText: t('Loading positions…', 'جاري تحميل الوظائف…'),
    errorTitle: t('We can’t reach our job list right now', 'تعذر الوصول إلى قائمة الوظائف حالياً'),
    errorText: t('Please try again in a few minutes. You can still leave your CV and we will be in touch.', 'يرجى المحاولة مرة أخرى بعد دقائق. لا يزال بإمكانك ترك سيرتك الذاتية وسنتواصل معك.'),
    noneTitle: t('No openings right now', 'لا توجد وظائف شاغرة حالياً'),
    noneText: t('New roles open often. Leave your CV and we will contact you when one fits.', 'تُفتح وظائف جديدة باستمرار. اترك سيرتك الذاتية وسنتواصل معك عندما تتوفر وظيفة مناسبة.'),
    emptyTitle: t('No openings match your search', 'لا توجد وظائف تطابق بحثك'),
    emptyText: t('Try another word, business or place, or leave your CV for future roles.', 'جرّب كلمة أو جهة أخرى، أو اترك سيرتك الذاتية للوظائف القادمة.'),
    tryAgain: t('Try again', 'حاول مرة أخرى'),
    showAll: t('Show all openings', 'عرض كل الوظائف'),
    leaveCv: t('Leave your CV', 'اترك سيرتك الذاتية'),
    whyTitle: c('why.title', t('Why Join HiFive?', 'لماذا تنضم إلى هايفايف؟')),
    whySub: t('We grow together', 'ننمو معاً'),
    whyHealthcareLeader: t('Healthcare Leader', 'رائد الرعاية الصحية'),
    whyHealthcareDesc: t('CAP and ISO 15189 accredited laboratory and DOH-licensed clinics.', 'مختبر معتمد من CAP وISO 15189 وعيادات مرخصة من دائرة الصحة.'),
    why1Title: c('why.1.title', t('Healthcare Leader', 'رائد في الرعاية')),
    why1Desc: c('why.1.desc', t('ISO 15189:2022 accredited laboratory and DOH-licensed clinics.', 'مختبر معتمد وعيادات مرخصة من دائرة الصحة.')),
    why2Title: c('why.2.title', t('UAE-Wide Operations', 'عمليات في الإمارات')),
    why2Desc: c('why.2.desc', t('Branches across Abu Dhabi, Dubai, RAK and Fujairah.', 'فروع عبر أبوظبي ودبي ورأس الخيمة والفجيرة.')),
    why3Title: c('why.3.title', t('Growth Culture', 'ثقافة النمو')),
    why3Desc: c('why.3.desc', t('Training, certifications and clear career progression.', 'تدريب وشهادات ومسارات ترقٍّ واضحة.')),
    why4Title: c('why.4.title', t('Diverse Team', 'فريق متنوع')),
    why4Desc: c('why.4.desc', t('160+ professionals from 20+ nationalities.', 'أكثر من 160 محترفاً من أكثر من 20 جنسية.')),
    trackTitle: c('track.title', t('Track Your Application', 'تتبع طلبك')),
    trackSub: t('Enter the reference ID you received after submitting your CV to check your current status.', 'أدخل رقم المرجع الذي تلقيته بعد تقديم سيرتك الذاتية للتحقق من حالتك.'),
    trackBtn: t('Track', 'تتبع'),
    trackNotFound: t('No application found with this ID. Please check and try again.', 'لم يتم العثور على طلب بهذا الرقم. يرجى التحقق والمحاولة مرة أخرى.'),
    posWord: t('Position', 'الوظيفة'),
    entityWord: t('Entity', 'الجهة'),
    appliedOn: t('Applied On', 'تاريخ التقديم'),
    interviewDate: t('Interview Date', 'تاريخ المقابلة'),
    progressLabel: t('Application Progress', 'تقدم الطلب'),
    bulkTitle: t('Drop Your CV Directly', 'أرسل سيرتك مباشرة'),
    bulkSub: t('Upload one or multiple CVs — no account needed. Files are saved securely and HR is notified instantly.', 'ارفع سيرة ذاتية أو أكثر — بدون حساب. تُحفظ الملفات بأمان وتُخطر الموارد البشرية فوراً.'),
    dropTitle: t('Drop CVs here or click to browse', 'أسقط السير هنا أو انقر للتصفح'),
    dropHint: t('Word or PDF with selectable text · Multiple files supported', 'Word أو PDF بنص قابل للتحديد · ملفات متعددة'),
    scanNote: t('A scanned or photographed CV cannot be read by our system and is reviewed last — a Word file or a text PDF gets you reviewed sooner.', 'السيرة الذاتية الممسوحة ضوئياً أو المصوّرة لا يمكن لنظامنا قراءتها وتُراجع في النهاية — ملف Word أو PDF نصي يُراجع أسرع.'),
    scanWarn: t('This file looks like a scan or a photo — our system cannot read it. You can still send it.', 'يبدو أن هذا الملف ممسوح ضوئياً أو صورة — لا يمكن لنظامنا قراءته. يمكنك إرساله على أي حال.'),
    scanConfirm: t('This CV looks like a scan or a photo and cannot be read by our system. Send it anyway? (A Word file or a text PDF gets you reviewed sooner.)', 'يبدو أن هذه السيرة الذاتية ممسوحة ضوئياً أو صورة ولا يمكن لنظامنا قراءتها. هل تريد إرسالها على أي حال؟ (ملف Word أو PDF نصي يُراجع أسرع.)'),
    candidateName: t('Candidate name *', 'اسم المرشح *'),
    positionOptional: t('Position (optional)', 'الوظيفة (اختياري)'),
    uploadAll: t('Upload All CVs', 'رفع جميع السير'),
    addMore: t('+ Add More', '+ إضافة المزيد'),
    doneTitle: t('All CVs uploaded!', 'تم رفع جميع السير!'),
    doneSub: t('HR has been notified. You will be contacted if your profile matches.', 'تم إخطار الموارد البشرية. سنتواصل معك إذا تطابق ملفك.'),
    modalSubtitle: t('Submit your CV and basic details. Our HR team will reach out within 3–5 business days.', 'أرسل سيرتك وتفاصيلك الأساسية. سيتواصل فريقنا خلال 3-5 أيام عمل.'),
    fullName: t('Full Name *', 'الاسم الكامل *'),
    phone: t('Phone *', 'رقم الهاتف *'),
    email: t('Email *', 'البريد الإلكتروني *'),
    nationality: t('Nationality *', 'الجنسية *'),
    dob: t('Date of Birth *', 'تاريخ الميلاد *'),
    dobBad: t('Please check your date of birth.', 'يرجى التحقق من تاريخ الميلاد.'),
    needEach: t('Please fill in the name, position, nationality and date of birth for each CV.', 'يرجى إدخال الاسم والمسمى الوظيفي والجنسية وتاريخ الميلاد لكل سيرة ذاتية.'),
    expSalary: t('Expected Salary (AED) *', 'الراتب المتوقع (درهم) *'),
    cvLabel: t('CV (PDF/DOC) *', 'السيرة الذاتية *'),
    cancelBtn: t('Cancel', 'إلغاء'),
    successTitle: t('Application Submitted!', 'تم تقديم طلبك!'),
    refLabel: t('Your reference number:', 'رقم مرجعك:'),
    saveIdNote: t('Save this ID to track your application status above.', 'احفظ هذا الرقم لتتبع حالة طلبك أعلاه.'),
    closeBtn: t('Close', 'إغلاق'),
    footerNote: t('All positions subject to UAE Labour Law and visa eligibility.', 'جميع الوظائف خاضعة لقانون العمل الإماراتي وأهلية التأشيرة.')
  };
  const TEAM_PHOTOS = [img('team.1', '/team-photos/team-1.jpeg'), img('team.2', '/team-photos/team-2.jpeg'), img('team.3', '/team-photos/team-3.jpeg'), img('team.4', '/team-photos/team-4.jpeg'), img('team.5', '/team-photos/team-5.jpeg'), img('team.6', '')].filter(Boolean);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [photoFade, setPhotoFade] = useState(true);
  const [showBackTop, setShowBackTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowBackTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, {
      passive: true
    });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    const iv = setInterval(() => {
      setPhotoFade(false);
      setTimeout(() => {
        setPhotoIdx(i => (i + 1) % TEAM_PHOTOS.length);
        setPhotoFade(true);
      }, 400);
    }, 4000);
    return () => clearInterval(iv);
  }, []);
  const [masterPositions, setMasterPositions] = useState([]);
  useEffect(() => {
    fetch(`${WORKER}/get-config`).then(r => r.json()).then(d => {
      var _d$positions;
      if ((_d$positions = d.positions) !== null && _d$positions !== void 0 && _d$positions.length) setMasterPositions(d.positions);
    }).catch(() => {});
  }, []);
  const [newsItems, setNewsItems] = useState([]);
  useEffect(() => {
    fetch(`${WORKER}/get-news`).then(r => r.json()).then(d => {
      const cutoff = Date.now() - 90 * 24 * 3600 * 1000;
      const when = v => {
        const m = String(v || '').match(/^(\d{2})-(\d{2})-(\d{4})$/);
        return m ? Date.parse(`${m[3]}-${m[2]}-${m[1]}`) : Date.parse(v);
      };
      setNewsItems((d.posts || []).filter(p => when(p.date) >= cutoff));
    }).catch(() => {});
  }, []);
  const [lifePhotos, setLifePhotos] = useState([]);
  const [lifeOf, setLifeOf] = useState('');
  useEffect(() => {
    if (JOB_SLUG) return;
    fetch(`${WORKER}/life-photos`).then(r => r.ok ? r.json() : {}).then(d => setLifePhotos((d.photos || []).filter(p => p && p.id).map(p => ({
      ...p,
      business: normEntity(p.business)
    })))).catch(() => {});
  }, []);
  const lifePlaces = [...new Set(lifePhotos.map(p => p.business).filter(Boolean))];
  const lifeNow = lifePhotos.filter(p => !lifeOf || p.business === lifeOf);
  useEffect(() => {
    try {
      if (!sessionStorage.getItem('hf-visit')) {
        sessionStorage.setItem('hf-visit', '1');
        fetch(`${WORKER}/site-visit`, {
          method: 'POST',
          keepalive: true
        }).catch(() => {});
      }
    } catch (e) {}
  }, []);
  const rememberListPlace = () => {
    try {
      sessionStorage.setItem('hf-list-place', JSON.stringify({
        y: window.scrollY,
        at: Date.now()
      }));
    } catch (e) {}
  };
  useEffect(() => {
    if (loading || JOB_SLUG) return;
    try {
      const k = JSON.parse(sessionStorage.getItem('hf-list-place') || 'null');
      sessionStorage.removeItem('hf-list-place');
      if (k && Date.now() - k.at < 30 * 60 * 1000) requestAnimationFrame(() => window.scrollTo(0, k.y));
    } catch (e) {}
  }, [loading]);
  const loadPositions = useCallback(() => {
    setLoading(true);
    setLoadFailed(false);
    fetch(`${WORKER}/get-open-positions`).then(r => r.json()).then(d => {
      if (!d || !Array.isArray(d.positions)) throw new Error('no list');
      const arr = d.positions;
      const slugs = window.hfJobSlugs(arr);
      setPositions(arr.map((p, i) => ({
        ...p,
        slug: slugs[i],
        entity: normEntity(p.entity)
      })));
      setLive(true);
      setLoading(false);
    }).catch(() => {
      setPositions([]);
      setLive(false);
      setLoadFailed(true);
      setLoading(false);
    });
  }, []);
  useEffect(() => {
    loadPositions();
  }, [loadPositions]);
  useEffect(() => {
    const target = 160,
      dur = 1200,
      t0 = performance.now();
    let raf;
    const tick = now => {
      const k = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - k, 3);
      setStatCount(Math.round(target * eased));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const scrollToId = id => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - 80,
      behavior: 'smooth'
    });
  };
  const homePath = id => `/${ar ? '?lang=ar' : ''}${id ? '#' + id : ''}`;
  const goTo = id => {
    if (JOB_SLUG) location.href = homePath(id);else scrollToId(id);
  };
  useEffect(() => {
    if (loading || JOB_SLUG || !/^#[a-z]+$/.test(location.hash)) return;
    const h = setTimeout(() => scrollToId(location.hash.slice(1)), 150);
    return () => clearTimeout(h);
  }, [loading]);
  const fmtDate = val => {
    if (!val) return '';
    const s = String(val).trim();
    if (/^\d{2}-\d{2}-\d{4}$/.test(s)) return s;
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) {
      const [y, m, d] = s.split('T')[0].split('-');
      return `${d}-${m}-${y}`;
    }
    const n = parseFloat(s);
    if (!isNaN(n) && n > 1000) {
      const dt = new Date(new Date(1899, 11, 30).getTime() + n * 86400000);
      return `${String(dt.getDate()).padStart(2, '0')}-${String(dt.getMonth() + 1).padStart(2, '0')}-${dt.getFullYear()}`;
    }
    return s;
  };
  const ENTITY_NORM = {
    "accuracy plus medical laboratory": "Accuracy Plus Medical Laboratory",
    "herbal park ayurvedic health center": "Herbal Park",
    "herbal park ayurveda": "Herbal Park",
    "herbal park": "Herbal Park",
    "atomic drugstore": "Atomic Drugstore",
    "pine pharmacy": "Pine Pharmacies",
    "pine group of pharmacies": "Pine Pharmacies",
    "al jebal opticals": "Al Jebal Opticals",
    "al jebal group of opticals": "Al Jebal Opticals",
    "apml": "Accuracy Plus Medical Laboratory"
  };
  const tidyTitle = raw => String(raw || '').replace(/\s*-\s+|\s+-\s*/g, ' – ').replace(/\s{2,}/g, ' ').trim();
  const normEntity = raw => raw ? ENTITY_NORM[raw.trim().toLowerCase()] || raw : raw;
  const placesOf = p => {
    const l = String(p.branch || '').split(',').map(x => x.split(/\s+-\s+/)[0].trim()).filter(Boolean);
    return l.length ? l : ['UAE'];
  };
  const filteredPositions = useMemo(() => {
    const s = search.toLowerCase().trim();
    return positions.filter(p => {
      const pos = (p.customPosition || p.position || '').toLowerCase();
      return (!s || pos.includes(s)) && (!entity || p.entity === entity) && (!place || placesOf(p).includes(place));
    });
  }, [positions, search, entity, place]);
  const entityOptions = useMemo(() => [...new Set(positions.map(p => p.entity).filter(Boolean))].sort((a, b) => a.localeCompare(b)), [positions]);
  const placeOptions = useMemo(() => [...new Set(positions.flatMap(placesOf))].sort((a, b) => a === 'UAE' ? 1 : b === 'UAE' ? -1 : a.localeCompare(b)), [positions]);
  const posVM = p => {
    const filled = p.filled || 0;
    const total = p.headcount || p.count || 1;
    const pct = Math.min(100, Math.round(filled / total * 100));
    const isFull = pct >= 100;
    const isAlmost = pct >= 50 && pct < 100;
    const barColor = isFull ? '#c0392b' : isAlmost ? '#d98a14' : '#1e8449';
    const labelColor = isFull ? '#c0392b' : '#5b4a52';
    let meta = t('UAE · Full Time', 'الإمارات · دوام كامل');
    if (p.experienceRequired) meta += ` · ${p.experienceRequired}`;
    const upcoming = !!p.expectedJoining && String(p.expectedJoining).slice(0, 10) >= new Date().toISOString().slice(0, 10);
    const left = total - filled;
    const posted = /^\d{4}-\d{2}-\d{2}$/.test(String(p.postedAt || '')) ? p.postedAt : '';
    const ageDays = posted ? Math.floor((Date.now() - Date.parse(posted + 'T00:00:00+04:00')) / 86400000) : 99;
    return {
      posted,
      postedLine: posted ? `${t('Posted', 'نُشرت في')} ${fmtDate(posted)}` : '',
      isNew: !isFull && ageDays >= 0 && ageDays < 7,
      title: tidyTitle(p.customPosition || p.position),
      logo: p.logo && /^https:\/\/hifive-id\.sinusuresh\.workers\.dev\/logos\//.test(String(p.logo.url || '')) ? p.logo : /^hifive holdings$/i.test(String(p.entity || '').trim()) ? {
        url: 'https://hifive-id.sinusuresh.workers.dev/logos/HiFive%20Holdings/lockup',
        alt: 'HiFive Holdings'
      } : null,
      entityLine: p.entity + (p.branch ? ` · ${p.branch}` : ''),
      metaLine: meta,
      hasJoining: upcoming,
      joiningLine: upcoming ? `${t('Target joining', 'الالتحاق')}: ${fmtDate(p.expectedJoining)}` : '',
      pct,
      isFull,
      isOpen: !isFull,
      barColor,
      fillLabel: isFull ? t('Position Filled', 'تم شغل الوظيفة') : filled > 0 ? t(`${left} of ${total} openings available`, `${left} من ${total} وظائف متاحة`) : `${left} ${left === 1 ? t('opening available', 'وظيفة متاحة') : t('openings available', 'وظائف متاحة')}`,
      fillLabelStyle: {
        fontSize: '0.75rem',
        fontWeight: '700',
        color: labelColor
      },
      openShort: isFull ? t('Filled', 'مكتمل') : filled > 0 ? t(`${left} of ${total} open`, `${left} من ${total} متاحة`) : `${left} ${left === 1 ? t('opening', 'وظيفة شاغرة') : t('openings', 'وظائف شاغرة')}`,
      badgeText: isFull ? t('Filled', 'مكتمل') : t('Hiring Now', 'نوظف الآن'),
      badgeFull: isFull,
      locWord: p.branch || t('UAE', 'الإمارات'),
      applyText: isFull ? t('No vacancies', 'لا شواغر') : t('Apply', 'تقدم'),
      jd: p.jobDescription || '',
      slug: p.slug || '',
      href: p.slug ? jobPath(p.slug, ar) : '',
      posLabel: p.customPosition || p.position,
      onApply: () => scrollToId('cvdrop')
    };
  };
  const allVMs = useMemo(() => positions.map(posVM), [positions, lang]);
  const featured = useMemo(() => {
    const open = allVMs.find(v => v.isOpen) || allVMs[0] || {
      title: t('Multiple Openings', 'وظائف متعددة'),
      entityLine: 'HiFive Holdings',
      metaTag: t('Across 5 units', 'عبر 5 وحدات'),
      onApply: () => scrollToId('positions')
    };
    if (open) {
      open.metaTag = open.openShort || open.metaTag || t('Open now', 'متاح الآن');
    }
    return open;
  }, [allVMs, lang]);
  const [newsModal, setNewsModal] = useState(null);
  const newsDown = useRef(false);
  const [cvScan, setCvScan] = useState(false);
  const dobOk = v => {
    const y = Number(String(v || '').slice(0, 4)),
      now = new Date().getFullYear();
    return y >= now - 91 && y <= now - 14 && new Date(v) < new Date();
  };
  const onCvPicked = async () => {
    var _cvRef$current;
    return setCvScan(await looksScanned((_cvRef$current = cvRef.current) === null || _cvRef$current === void 0 || (_cvRef$current = _cvRef$current.files) === null || _cvRef$current === void 0 ? void 0 : _cvRef$current[0]));
  };
  const formProblems = cvFile => {
    const e = {};
    if (!/\p{L}.*\p{L}/u.test(formName.trim())) e.name = t('Please enter your full name.', 'يرجى إدخال اسمك الكامل.');
    const digits = formPhone.replace(/[\s()+\-.]/g, '');
    if (!digits) e.phone = t('Please enter your phone number.', 'يرجى إدخال رقم هاتفك.');else if (!/^\d{7,15}$/.test(digits)) e.phone = t('Please check the number: digits only, 7 to 15 of them, with the country code.', 'يرجى التحقق من الرقم: أرقام فقط، من 7 إلى 15 رقماً، مع رمز الدولة.');
    if (!formEmail.trim()) e.email = t('Please enter your email address.', 'يرجى إدخال بريدك الإلكتروني.');else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formEmail.trim())) e.email = t('Please check the email address, for example name@example.com.', 'يرجى التحقق من البريد الإلكتروني، مثل name@example.com.');
    if (!formNat.trim()) e.nat = t('Please enter your nationality.', 'يرجى إدخال جنسيتك.');
    if (!formDob) e.dob = t('Please enter your date of birth.', 'يرجى إدخال تاريخ ميلادك.');else if (!dobOk(formDob)) e.dob = L.dobBad;
    if (!cvFile) e.cv = t('Please attach your CV.', 'يرجى إرفاق سيرتك الذاتية.');else if (!/\.(pdf|docx?)$/i.test(cvFile.name || '')) e.cv = t('Please attach a PDF or Word file.', 'يرجى إرفاق ملف PDF أو Word.');else if (cvFile.size > 10 * 1024 * 1024) e.cv = t('This file is over 10 MB. Please attach a smaller one.', 'حجم الملف أكبر من 10 ميغابايت. يرجى إرفاق ملف أصغر.');
    return e;
  };
  const submitApplication = async () => {
    var _cvRef$current2;
    if (submitting) return;
    const cvFile = (_cvRef$current2 = cvRef.current) === null || _cvRef$current2 === void 0 || (_cvRef$current2 = _cvRef$current2.files) === null || _cvRef$current2 === void 0 ? void 0 : _cvRef$current2[0];
    const e = formProblems(cvFile);
    setFormErrs(e);
    const first = ['name', 'phone', 'email', 'nat', 'dob', 'cv'].find(k => e[k]);
    if (first) {
      const el = document.getElementById({
        name: 'ap-name',
        phone: 'ap-phone',
        email: 'ap-email',
        nat: 'ap-nat',
        dob: 'ap-dob',
        cv: 'ap-cv'
      }[first]);
      if (el) el.focus();
      return;
    }
    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append('name', formName.trim());
      fd.append('phone', formPhone.trim());
      fd.append('email', formEmail.trim());
      fd.append('nationality', formNat.trim());
      fd.append('dob', formDob);
      fd.append('expectedSalary', formSalary);
      fd.append('position', modalPosition);
      fd.append('entity', modalEntity);
      fd.append('source', 'Careers Page');
      fd.append('came', cameFromVisit());
      fd.append('file', cvFile);
      cfAppend(fd, await cfProof());
      const res = await fetch(`${WORKER}/upload-cv-public`, {
        method: 'POST',
        body: fd
      });
      const data = await res.json();
      cfRemember(data);
      if (!data.success) throw new Error(data.error || '');
      setSuccess(true);
      setSuccessRef(data.cvID || data.candidateID || '');
      if (JOB_SLUG) setTimeout(() => scrollToId('apply'), 60);
    } catch (err) {
      setFormErrs({
        submit: t('We could not send your application. Please check your connection and try again.', 'تعذر إرسال طلبك. يرجى التحقق من الاتصال والمحاولة مرة أخرى.') + (err && err.message ? ` (${err.message})` : '')
      });
    } finally {
      setSubmitting(false);
    }
  };
  const STATUS_STEPS = ['Active', 'Shortlisted', 'Ops Cleared', 'Mgmt Cleared', 'Offered', 'Accepted', 'Joined'];
  const statusLabel = s => {
    const en = {
      Active: 'Applied',
      Shortlisted: 'Shortlisted',
      'Ops Cleared': 'Ops Cleared',
      'Mgmt Cleared': 'Mgmt Cleared',
      Offered: 'Offer Extended',
      Accepted: 'Offer Accepted',
      Joined: 'Joined'
    };
    const ara = {
      Active: 'تم التقديم',
      Shortlisted: 'القائمة المختصرة',
      'Ops Cleared': 'اجتاز العمليات',
      'Mgmt Cleared': 'اجتاز الإدارة',
      Offered: 'تم إرسال العرض',
      Accepted: 'قبول العرض',
      Joined: 'التحق'
    };
    return (ar ? ara : en)[s] || s;
  };
  const statusBadgeStyle = status => {
    const m = {
      Active: {
        bg: 'rgba(43,108,176,.18)',
        color: '#cfe6ff'
      },
      Shortlisted: {
        bg: 'rgba(216,138,20,.22)',
        color: '#ffd9a0'
      },
      'Ops Cleared': {
        bg: 'rgba(110,11,42,.28)',
        color: '#ffc2cf'
      },
      'Mgmt Cleared': {
        bg: 'rgba(110,11,42,.38)',
        color: '#ffb0c4'
      },
      Offered: {
        bg: 'rgba(214,32,74,.24)',
        color: '#ffc2cf'
      },
      Accepted: {
        bg: 'rgba(47,111,237,.22)',
        color: '#bdd8ff'
      },
      Joined: {
        bg: 'rgba(30,132,73,.24)',
        color: '#b8f0cf'
      },
      Rejected: {
        bg: 'rgba(192,57,43,.24)',
        color: '#ffc2bb'
      },
      'Screened Out': {
        bg: 'rgba(120,60,20,.24)',
        color: '#f0c8a0'
      },
      'On Hold': {
        bg: 'rgba(108,52,131,.24)',
        color: '#e6c8f0'
      }
    };
    const {
      bg = 'rgba(255,255,255,.15)',
      color = '#fff'
    } = m[status] || {};
    return {
      fontSize: '0.7812rem',
      fontWeight: '700',
      padding: '6px 15px',
      borderRadius: '99px',
      background: bg,
      color
    };
  };
  const buildTimeline = status => {
    const cur = STATUS_STEPS.indexOf(status);
    const nodes = [];
    STATUS_STEPS.forEach((s, i) => {
      const done = i < cur,
        current = i === cur;
      const dotBg = done ? '#1e8449' : current ? 'linear-gradient(135deg,#d6204a,#6e0b2a)' : 'rgba(255,255,255,.14)';
      const dotColor = done || current ? '#fff' : 'rgba(255,255,255,.7)';
      nodes.push({
        isDot: true,
        isLine: false,
        dotText: done ? '✓' : String(i + 1),
        dotBg,
        dotColor,
        labelText: statusLabel(s),
        labelColor: current ? '#ffc2cf' : done ? 'rgba(255,255,255,.82)' : 'rgba(255,255,255,.66)',
        labelWeight: current ? '700' : '500'
      });
      if (i < STATUS_STEPS.length - 1) nodes.push({
        isDot: false,
        isLine: true,
        lineBg: done ? '#1e8449' : 'rgba(255,255,255,.14)'
      });
    });
    return nodes;
  };
  const dmy = iso => {
    const m = String(iso).match(/^(\d{4})-(\d{2})-(\d{2})/);
    return m ? `${m[3]}-${m[2]}-${m[1]}` : '—';
  };
  const onTrackKey = e => {
    if (e.key === 'Enter') doTrack();
  };
  const doTrack = async () => {
    const id = trackInput.trim().toUpperCase();
    setTrackErr('');
    setTrackResult(null);
    setTrackNotFound(false);
    if (!/^(REC|CVDB)-\d{4,}$/.test(id)) {
      setTrackErr(t('Please enter the reference you were given, for example CVDB-0123 or REC-0123', 'يرجى إدخال رقم المرجع الذي حصلت عليه، مثل CVDB-0123 أو REC-0123'));
      return;
    }
    if (!trackName.trim()) {
      setTrackErr(t('Please enter your first name', 'يرجى إدخال اسمك الأول'));
      return;
    }
    setTrackLoading(true);
    try {
      const cf = await cfProof();
      const r = await fetch(`${WORKER}/track-status?id=${id}&firstName=${encodeURIComponent(trackName.trim())}${cfQuery(cf)}`);
      const data = await r.json();
      cfRemember(data);
      if (data.turnstile) {
        setTrackErr(data.error);
        return;
      }
      if (!data.found) {
        setTrackNotFound(true);
        return;
      }
      setTrackResult(data);
    } catch (e) {
      setTrackErr(t('Error checking status. Please try again.', 'خطأ في التحقق من الحالة. يرجى المحاولة مرة أخرى.'));
    } finally {
      setTrackLoading(false);
    }
  };
  const guessName = fn => fn.replace(/\.(pdf|doc|docx|jpg|jpeg|png)$/i, '').replace(/[_\-.]+/g, ' ').replace(/\b(cv|resume|application)\b/gi, '').trim().split(/\s+/).map(w => w ? w[0].toUpperCase() + w.slice(1).toLowerCase() : '').join(' ').trim();
  const looksScanned = async f => {
    if (!f) return false;
    if (/^image\//.test(f.type || '') || /\.(jpe?g|png|webp|heic|heif)$/i.test(f.name || '')) return true;
    if (!/\.pdf$/i.test(f.name || '')) return false;
    try {
      const head = new Uint8Array(await f.slice(0, 2 * 1024 * 1024).arrayBuffer());
      let str = '';
      for (let i = 0; i < head.length; i += 0x8000) str += String.fromCharCode.apply(null, head.subarray(i, i + 0x8000));
      return str.indexOf('%PDF') === 0 && str.indexOf('/Font') < 0;
    } catch {
      return false;
    }
  };
  const addBulk = async fileList => {
    const files = Array.from(fileList);
    const flags = await Promise.all(files.map(looksScanned));
    const add = files.map((f, i) => ({
      file: f,
      fileName: f.name,
      name: guessName(f.name),
      position: '',
      status: 'idle',
      scan: flags[i]
    }));
    setBulkFiles(prev => [...prev, ...add]);
    setBulkDone(false);
  };
  const setBulkField = (i, k, v) => {
    setBulkErr('');
    setBulkFiles(prev => {
      const a = [...prev];
      a[i] = {
        ...a[i],
        [k]: v
      };
      return a;
    });
  };
  const removeBulk = i => setBulkFiles(prev => prev.filter((_, j) => j !== i));
  const uploadAllBulk = async () => {
    if (bulkUploading) return;
    const snapshot = [...bulkFiles];
    const pending = snapshot.filter(f => f.status === 'idle');
    if (!pending.length) return;
    const effPosOf = f => f.position === '__other__' ? (f.positionCustom || '').trim() : f.position || '';
    if (pending.some(f => !f.name.trim() || !effPosOf(f) || !(f.nationality || '').trim() || !dobOk(f.dob))) {
      setBulkErr(L.needEach);
      return;
    }
    setBulkErr('');
    if (pending.some(f => f.scan) && !confirm(L.scanConfirm)) return;
    setBulkUploading(true);
    setBulkProgress(0);
    setBulkStatus('');
    let done = 0;
    for (let i = 0; i < snapshot.length; i++) {
      if (snapshot[i].status !== 'idle') continue;
      const f = snapshot[i];
      const effPos = f.position === '__other__' ? (f.positionCustom || '').trim() : f.position || '';
      if (!f.name.trim() || !effPos) {
        setBulkField(i, 'status', 'error');
        continue;
      }
      setBulkField(i, 'status', 'loading');
      try {
        const fd = new FormData();
        fd.append('file', f.file);
        fd.append('name', f.name || 'Unknown');
        const finalPos = f.position === '__other__' ? (f.positionCustom || '').trim() || 'General Application' : f.position || 'General Application';
        fd.append('position', finalPos);
        fd.append('source', 'Careers Page CV Drop');
        fd.append('came', cameFromVisit());
        fd.append('facility', f.facility || 'HiFive Holdings');
        fd.append('nationality', (f.nationality || '').trim());
        fd.append('dob', f.dob || '');
        cfAppend(fd, await cfProof());
        const res = await fetch(`${WORKER}/upload-cv-public`, {
          method: 'POST',
          body: fd
        });
        const data = await res.json();
        cfRemember(data);
        if (!data.success) throw new Error(data.error || 'fail');
        setBulkField(i, 'status', 'done');
        done++;
      } catch {
        setBulkField(i, 'status', 'error');
      }
      setBulkProgress(Math.round(done / pending.length * 100));
      setBulkStatus(`${t('Uploaded', 'تم رفع')} ${done} ${t('of', 'من')} ${pending.length}…`);
    }
    setBulkUploading(false);
    setBulkFiles(prev => {
      if (prev.every(f => f.status === 'done') && prev.length) {
        setBulkDone(true);
        return [];
      }
      return prev;
    });
  };
  const job = JOB_SLUG && live ? positions.find(p => p.slug === JOB_SLUG) : null;
  const jobVM = job ? posVM(job) : null;
  const jobJd = useMemo(() => tidyJd(job && job.jobDescription), [job]);
  const copyJobLink = async slug => {
    const link = SHARE_ORIGIN + jobPath(slug, ar);
    if (!(await copyText(link))) {
      window.prompt(t('Copy this link:', 'انسخ هذا الرابط:'), link);
      return;
    }
    setCopied(slug);
    setTimeout(() => setCopied(x => x === slug ? '' : x), 2500);
  };
  useEffect(() => {
    if (!job) return;
    setModalPosition(window.hfJobTitle(job));
    setModalEntity(job.entity);
    document.title = `${window.hfJobTitle(job)} — ${job.entity} | HiFive Holdings Careers`;
  }, [job]);
  const [formInView, setFormInView] = useState(true);
  useEffect(() => {
    if (!job || !('IntersectionObserver' in window)) return;
    const els = [document.getElementById('apply'), document.querySelector('.jp-actions')].filter(Boolean);
    if (!els.length) return;
    const seen = new Map();
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => seen.set(e.target, e.isIntersecting));
      setFormInView([...seen.values()].some(Boolean));
    }, {
      threshold: 0.15
    });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [job]);
  const typed = !!JOB_SLUG && !success && !!(formName || formPhone || formEmail || formNat || formDob);
  useEffect(() => {
    if (!typed) return;
    const ask = e => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', ask);
    return () => window.removeEventListener('beforeunload', ask);
  }, [typed]);
  const applyForm = success ? React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '14px 0'
    }
  }, React.createElement("div", {
    style: {
      width: '64px',
      height: '64px',
      borderRadius: '50%',
      margin: '0 auto 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg,#1e8449,#14663a)',
      boxShadow: '0 12px 26px rgba(30,132,73,.34)'
    }
  }, React.createElement(Ic, {
    n: "Check",
    size: 30,
    color: "#fff"
  })), React.createElement("h3", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: '1.5rem',
      fontWeight: '600',
      color: '#23202b',
      marginBottom: '8px'
    }
  }, L.successTitle), React.createElement("p", {
    style: {
      fontSize: '0.875rem',
      color: '#3a3540',
      marginBottom: '6px'
    }
  }, t('Application received! Your reference number:', 'تم استلام طلبك! رقم مرجعك:')), React.createElement("div", {
    style: {
      margin: '10px auto 10px',
      maxWidth: '260px',
      padding: '16px',
      borderRadius: '14px',
      background: 'rgba(30,132,73,.12)',
      border: '1.5px solid rgba(30,132,73,.3)',
      color: '#1e8449',
      fontSize: '1.5rem',
      fontWeight: '900',
      letterSpacing: '.14em',
      textAlign: 'center'
    }
  }, successRef), React.createElement("p", {
    style: {
      fontSize: '0.7812rem',
      color: '#6b6670',
      marginBottom: '4px'
    }
  }, t('Screenshot this number.', 'خذ لقطة شاشة لهذا الرقم.')), React.createElement("p", {
    style: {
      fontSize: '0.7812rem',
      color: '#6b6670',
      marginBottom: '18px'
    }
  }, t('Use it in Track Your Application to check your status.', 'استخدمه في تتبع طلبك للتحقق من حالتك.')), React.createElement("button", {
    onClick: () => goTo('tracker'),
    style: {
      padding: '13px 30px',
      borderRadius: '14px',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.875rem',
      fontWeight: '700',
      color: '#fff',
      background: 'linear-gradient(135deg,#d6204a,#6e0b2a)'
    }
  }, JOB_SLUG ? L.navTrack : L.closeBtn)) : React.createElement("div", {
    className: "hf-form"
  }, React.createElement("h3", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: '1.4375rem',
      fontWeight: '600',
      color: '#23202b',
      lineHeight: '1.2'
    }
  }, JOB_SLUG ? t('Apply for this job', 'تقدم لهذه الوظيفة') : React.createElement(React.Fragment, null, t('Apply — ', 'تقدم لوظيفة — '), modalPosition)), React.createElement("p", {
    style: {
      fontSize: '0.8125rem',
      color: '#6b6670',
      margin: '8px 0 14px',
      lineHeight: '1.55'
    }
  }, L.modalSubtitle), React.createElement("form", {
    noValidate: true,
    onSubmit: e => {
      e.preventDefault();
      submitApplication();
    },
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '13px'
    }
  }, React.createElement(Field, {
    id: "ap-name",
    label: L.fullName,
    err: formErrs.name
  }, React.createElement("input", _extends({
    id: "ap-name",
    className: "hf-input",
    value: formName,
    onInput: e => {
      setFormName(e.target.value);
      clearErr('name');
    },
    placeholder: t('As on your passport', 'كما في جواز السفر'),
    autoComplete: "name",
    autoCapitalize: "words",
    enterKeyHint: "next"
  }, errProps('ap-name', formErrs.name)))), React.createElement(Field, {
    id: "ap-phone",
    label: L.phone,
    hint: t('With the country code, for example 971 50 123 4567', 'مع رمز الدولة، مثل 971 50 123 4567'),
    err: formErrs.phone
  }, React.createElement("input", _extends({
    id: "ap-phone",
    className: "hf-input",
    value: formPhone,
    onInput: e => {
      setFormPhone(e.target.value);
      clearErr('phone');
    },
    placeholder: "971 50 123 4567",
    type: "tel",
    inputMode: "tel",
    autoComplete: "tel",
    enterKeyHint: "next",
    dir: "ltr"
  }, errProps('ap-phone', formErrs.phone, true)))), React.createElement(Field, {
    id: "ap-email",
    label: L.email,
    err: formErrs.email
  }, React.createElement("input", _extends({
    id: "ap-email",
    className: "hf-input",
    value: formEmail,
    onInput: e => {
      setFormEmail(e.target.value);
      clearErr('email');
    },
    type: "email",
    inputMode: "email",
    autoComplete: "email",
    autoCapitalize: "off",
    spellCheck: "false",
    enterKeyHint: "next",
    dir: "ltr",
    placeholder: "name@example.com"
  }, errProps('ap-email', formErrs.email)))), React.createElement(Field, {
    id: "ap-nat",
    label: L.nationality,
    err: formErrs.nat
  }, React.createElement("input", _extends({
    id: "ap-nat",
    className: "hf-input",
    value: formNat,
    onInput: e => {
      setFormNat(e.target.value);
      clearErr('nat');
    },
    maxLength: "60",
    placeholder: t('For example, Indian', 'مثال: هندي'),
    list: "hf-nationalities",
    autoComplete: "off",
    enterKeyHint: "next"
  }, errProps('ap-nat', formErrs.nat)))), React.createElement(Field, {
    id: "ap-dob",
    label: L.dob,
    err: formErrs.dob
  }, React.createElement("input", _extends({
    id: "ap-dob",
    className: "hf-input",
    value: formDob,
    onChange: e => {
      setFormDob(e.target.value);
      clearErr('dob');
    },
    type: "date",
    autoComplete: "bday",
    max: new Date().toISOString().slice(0, 10)
  }, errProps('ap-dob', formErrs.dob)))), React.createElement(Field, {
    id: "ap-cv",
    label: L.cvLabel,
    hint: L.scanNote,
    err: formErrs.cv
  }, React.createElement("input", _extends({
    id: "ap-cv",
    className: "hf-input hf-input--file",
    ref: cvRef,
    type: "file",
    accept: ".pdf,.doc,.docx",
    onChange: () => {
      clearErr('cv');
      onCvPicked();
    }
  }, errProps('ap-cv', formErrs.cv, true))), cvScan && React.createElement("div", {
    className: "hf-note hf-note--warn"
  }, L.scanWarn)), React.createElement("datalist", {
    id: "hf-nationalities"
  }, NATIONALITIES.map(n => React.createElement("option", {
    key: n,
    value: n
  }))), React.createElement("p", {
    style: {
      marginTop: '5px',
      marginBottom: 0,
      fontSize: '0.7812rem',
      lineHeight: '1.6',
      color: '#5f5a63'
    }
  }, consentLine), React.createElement("p", {
    style: {
      margin: 0,
      fontSize: '0.7812rem',
      lineHeight: '1.6',
      color: '#5f5a63'
    }
  }, keepLine), formErrs.submit && React.createElement("div", {
    className: "hf-note hf-note--err",
    role: "alert"
  }, formErrs.submit), React.createElement("button", {
    type: "submit",
    disabled: submitting,
    "aria-busy": submitting,
    style: {
      padding: '14px',
      borderRadius: '13px',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.9375rem',
      fontWeight: '700',
      color: '#fff',
      background: 'linear-gradient(135deg,#d6204a,#6e0b2a)',
      boxShadow: '0 10px 22px rgba(110,11,42,.28)'
    }
  }, submitting ? t('Submitting…', 'جاري الإرسال…') : t('Submit application', 'تقديم الطلب'))));
  const jobPage = JOB_SLUG && React.createElement("div", {
    style: {
      maxWidth: '1240px',
      margin: '0 auto',
      padding: 'clamp(16px,2.4vw,30px) clamp(14px,3vw,40px) clamp(30px,4vw,56px)'
    }
  }, React.createElement("a", {
    href: homePath('positions'),
    className: "hf-job-link",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '7px',
      minHeight: '44px',
      marginBottom: '8px',
      fontSize: '0.8438rem',
      fontWeight: '600',
      color: '#7a4a55'
    }
  }, React.createElement(Ic, {
    n: "ArrowLeft",
    size: 15,
    className: "jp-flip"
  }), t('All open positions', 'جميع الوظائف المتاحة')), loading && React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '120px 20px',
      color: '#6f6a72',
      fontSize: '0.9062rem'
    }
  }, React.createElement("div", {
    style: {
      width: '34px',
      height: '34px',
      margin: '0 auto 14px',
      borderRadius: '50%',
      border: '3px solid rgba(180,18,58,.18)',
      borderTopColor: '#b4123a',
      animation: 'hf-spin .8s linear infinite'
    }
  }), t('Loading the job…', 'جاري تحميل الوظيفة…')), !loading && !job && React.createElement("section", {
    className: "jp-card",
    style: {
      textAlign: 'center',
      padding: 'clamp(40px,6vw,72px) clamp(20px,4vw,40px)'
    }
  }, React.createElement("h1", {
    className: "jp-h2",
    style: {
      fontSize: 'clamp(1.625rem,4vw,2.5rem)'
    }
  }, live ? t('This position is no longer open', 'هذه الوظيفة لم تعد متاحة') : t('We could not load this job', 'تعذر تحميل هذه الوظيفة')), React.createElement("p", {
    style: {
      maxWidth: '52ch',
      margin: '12px auto 24px',
      fontSize: '0.9375rem',
      lineHeight: '1.65',
      color: '#6b6670'
    }
  }, live ? t('It has been filled or closed. See what else is open, or leave your CV with us for later.', 'تم شغلها أو إغلاقها. اطلع على الوظائف الأخرى أو اترك سيرتك الذاتية لدينا.') : t('Please check your connection and try again.', 'يرجى التحقق من الاتصال والمحاولة مرة أخرى.')), React.createElement("div", {
    className: "jp-actions",
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '10px'
    }
  }, live ? React.createElement("a", {
    className: "jp-btn jp-btn--main",
    href: homePath('positions')
  }, L.heroCtaPrimary) : React.createElement("button", {
    className: "jp-btn jp-btn--main",
    onClick: () => location.reload()
  }, t('Try again', 'حاول مرة أخرى')), live && React.createElement("a", {
    className: "jp-btn",
    href: homePath('cvdrop')
  }, t('Leave your CV', 'اترك سيرتك الذاتية')))), job && React.createElement(React.Fragment, null, React.createElement("section", {
    style: {
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '34px',
      padding: 'clamp(24px,4.4vw,54px)',
      background: 'linear-gradient(152deg,#f4dce1 0%,#e9dcef 36%,#dfe7f4 66%,#f6ede3 100%)',
      boxShadow: '0 40px 90px -30px rgba(110,11,42,.32),0 8px 24px rgba(28,27,34,.06)'
    }
  }, React.createElement("div", {
    style: {
      position: 'absolute',
      top: '-60px',
      right: '8%',
      width: '340px',
      height: '340px',
      borderRadius: '50%',
      background: 'radial-gradient(circle,rgba(255,255,255,.55),transparent 60%)',
      filter: 'blur(10px)',
      pointerEvents: 'none'
    }
  }), React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: '-120px',
      left: '-40px',
      width: '360px',
      height: '360px',
      borderRadius: '50%',
      background: 'radial-gradient(circle,rgba(214,32,74,.14),transparent 62%)',
      filter: 'blur(14px)',
      pointerEvents: 'none'
    }
  }), React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, jobVM.logo && React.createElement("img", {
    className: "hf-pos-logo",
    src: jobVM.logo.url,
    alt: jobVM.logo.alt || '',
    width: "168",
    height: "56",
    decoding: "async",
    onError: e => {
      e.currentTarget.style.display = 'none';
    },
    style: {
      display: 'block',
      width: '168px',
      height: '56px',
      objectFit: 'contain',
      objectPosition: ar ? 'right center' : 'left center',
      marginBottom: '18px'
    }
  }), React.createElement("span", {
    style: {
      fontSize: '0.75rem',
      letterSpacing: ar ? 0 : '.1em',
      textTransform: 'uppercase',
      fontWeight: '700',
      color: '#b4123a'
    }
  }, job.entity), React.createElement("h1", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: 'clamp(2rem,5.2vw,3.625rem)',
      fontWeight: '600',
      letterSpacing: '-.02em',
      lineHeight: '1.08',
      color: '#23202b',
      marginTop: '8px',
      maxWidth: '20ch',
      textWrap: 'balance',
      overflowWrap: 'break-word'
    }
  }, jobVM.title), React.createElement("ul", {
    className: "jp-chips"
  }, React.createElement("li", null, React.createElement(Ic, {
    n: "MapPin",
    size: 15,
    color: "#b4123a"
  }), React.createElement("bdi", null, job.branch ? `${job.branch}, ${t('UAE', 'الإمارات')}` : t('UAE', 'الإمارات'))), React.createElement("li", null, React.createElement(Ic, {
    n: "Clock",
    size: 15,
    color: "#b4123a"
  }), t('Full time', 'دوام كامل')), job.experienceRequired && React.createElement("li", null, React.createElement(Ic, {
    n: "Briefcase",
    size: 15,
    color: "#b4123a"
  }), React.createElement("span", null, t('Experience', 'الخبرة'), ": ", React.createElement("bdi", null, job.experienceRequired))), React.createElement("li", null, React.createElement(Ic, {
    n: "Users",
    size: 15,
    color: "#b4123a"
  }), jobVM.fillLabel), jobVM.hasJoining && React.createElement("li", null, React.createElement(Ic, {
    n: "Calendar",
    size: 15,
    color: "#b4123a"
  }), jobVM.joiningLine), jobVM.posted && React.createElement("li", null, React.createElement(Ic, {
    n: "CalendarCheck",
    size: 15,
    color: "#b4123a"
  }), jobVM.postedLine, jobVM.isNew && React.createElement("span", {
    className: "hf-new",
    style: {
      marginInlineStart: '4px'
    }
  }, t('New', 'جديدة')))), React.createElement("div", {
    className: "jp-actions",
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px',
      marginTop: '26px'
    }
  }, jobVM.isOpen && React.createElement("button", {
    className: "jp-btn jp-btn--main",
    onClick: () => {
      const el = document.getElementById('ap-name');
      if (el) el.focus({
        preventScroll: true
      });
      scrollToId('apply');
    }
  }, L.applyWord, React.createElement(Ic, {
    n: "ArrowRight",
    size: 15,
    color: "#fff",
    className: "jp-flip"
  })), React.createElement("button", {
    className: "jp-btn",
    onClick: () => copyJobLink(job.slug)
  }, React.createElement(Ic, {
    n: copied === job.slug ? 'Check' : 'Link',
    size: 15
  }), copied === job.slug ? t('Link copied', 'تم نسخ الرابط') : t('Copy link', 'نسخ الرابط')), React.createElement("a", {
    className: "jp-btn",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": t('Share on WhatsApp', 'مشاركة عبر WhatsApp'),
    href: `https://wa.me/?text=${encodeURIComponent(`${jobVM.title} — ${job.entity}\n${shareLink(job.slug, ar, 'whatsapp')}`)}`
  }, React.createElement(Ic, {
    n: "MessageCircle",
    size: 15
  }), "WhatsApp"), React.createElement("a", {
    className: "jp-btn",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": t('Share on LinkedIn', 'مشاركة عبر LinkedIn'),
    href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareLink(job.slug, ar, 'linkedin'))}`
  }, React.createElement(Ic, {
    n: "Share2",
    size: 15
  }), "LinkedIn")), React.createElement("span", {
    className: "cr-sr",
    role: "status"
  }, copied === job.slug ? t('Link copied', 'تم نسخ الرابط') : ''))), React.createElement("div", {
    className: "jp-grid",
    style: {
      marginTop: '24px'
    }
  }, React.createElement("div", {
    className: "jp-col"
  }, React.createElement("section", {
    className: "jp-card"
  }, React.createElement("h2", {
    className: "jp-h2"
  }, t('About the job', 'عن الوظيفة')), jobVM.jd ? React.createElement("div", {
    className: "jp-jd",
    dir: "auto",
    dangerouslySetInnerHTML: {
      __html: jobJd
    }
  }) : React.createElement("div", {
    className: "jp-jd"
  }, React.createElement("p", null, t(`${job.entity}, part of HiFive Holdings, is hiring for this role${job.branch ? ` in ${job.branch}` : ''}. Send us your CV and our HR team will share the full details with you.`, `${job.entity}، ضمن مجموعة هايفايف هولدينجز، توظف لهذا المنصب. أرسل سيرتك الذاتية وسيشاركك فريق الموارد البشرية التفاصيل كاملة.`)))), React.createElement("section", {
    className: "jp-card"
  }, React.createElement("h2", {
    className: "jp-h2"
  }, t('What we offer', 'ما نقدمه')), React.createElement("ul", {
    className: "jp-offer"
  }, React.createElement("li", null, React.createElement("span", {
    className: "jp-offer__icon"
  }, React.createElement(Ic, {
    n: "IdCard",
    size: 18
  })), React.createElement("span", null, React.createElement("b", null, t('Staff card and offers', 'بطاقة الموظف والعروض')), t('A HiFive staff card, with staff offers across the group’s businesses.', 'بطاقة موظف هايفايف مع عروض للموظفين في شركات المجموعة.'))), React.createElement("li", null, React.createElement("span", {
    className: "jp-offer__icon"
  }, React.createElement(Ic, {
    n: "GraduationCap",
    size: 18
  })), React.createElement("span", null, React.createElement("b", null, t('Training', 'التدريب')), t('Courses and training on Learning Point, our own learning app.', 'دورات وتدريب على ليرننغ بوينت، تطبيق التعلم الخاص بنا.'))), React.createElement("li", null, React.createElement("span", {
    className: "jp-offer__icon"
  }, React.createElement(Ic, {
    n: "ShieldCheck",
    size: 18
  })), React.createElement("span", null, React.createElement("b", null, t('A UAE contract', 'عقد إماراتي')), t('Employment under UAE Labour Law, with a clear offer letter.', 'توظيف وفق قانون العمل الإماراتي، مع خطاب عرض واضح.'))), React.createElement("li", null, React.createElement("span", {
    className: "jp-offer__icon"
  }, React.createElement(Ic, {
    n: "TrendingUp",
    size: 18
  })), React.createElement("span", null, React.createElement("b", null, t('Room to grow', 'فرص للنمو')), t('A growing healthcare and retail group, with roles across the UAE.', 'مجموعة متنامية في الرعاية الصحية والتجزئة، بوظائف في أنحاء الإمارات.'))))), React.createElement("section", {
    className: "jp-card"
  }, React.createElement("h2", {
    className: "jp-h2"
  }, t('Where you will work', 'مكان العمل')), React.createElement("div", {
    className: "jp-where"
  }, jobVM.logo && !badLogos[jobVM.logo.url] && React.createElement("img", {
    className: "hf-pos-logo",
    src: jobVM.logo.url,
    alt: "",
    width: "120",
    height: "40",
    loading: "lazy",
    decoding: "async",
    onError: () => setBadLogos(b => ({
      ...b,
      [jobVM.logo.url]: true
    })),
    style: {
      display: 'block',
      width: '120px',
      height: '40px',
      objectFit: 'contain'
    }
  }), React.createElement("p", null, React.createElement("b", null, job.entity), React.createElement("br", null), React.createElement("bdi", null, job.branch ? `${job.branch}, ${t('United Arab Emirates', 'الإمارات العربية المتحدة')}` : t('United Arab Emirates', 'الإمارات العربية المتحدة')), React.createElement("br", null), t('Part of HiFive Holdings, a healthcare and retail group in the UAE.', 'جزء من هايفايف هولدينجز، مجموعة للرعاية الصحية والتجزئة في الإمارات.'))))), React.createElement("section", {
    id: "apply",
    className: "jp-card jp-form",
    "aria-label": L.applyWord
  }, jobVM.isOpen ? applyForm : React.createElement("p", {
    style: {
      fontSize: '0.9375rem',
      color: '#6b6670'
    }
  }, t('This position has been filled.', 'تم شغل هذه الوظيفة.')))), jobVM.isOpen && !success && React.createElement(React.Fragment, null, React.createElement("div", {
    className: "jp-sticky-space",
    "aria-hidden": "true"
  }), React.createElement("div", {
    className: 'jp-sticky' + (formInView ? ' jp-sticky--away' : '')
  }, React.createElement("button", {
    type: "button",
    className: "jp-btn jp-btn--main",
    tabIndex: formInView ? -1 : 0,
    onClick: () => {
      const el = document.getElementById('ap-name');
      if (el) el.focus({
        preventScroll: true
      });
      scrollToId('apply');
    }
  }, L.applyWord, React.createElement(Ic, {
    n: "ArrowRight",
    size: 15,
    color: "#fff"
  }))))), live && positions.some(p => p.slug && p.slug !== JOB_SLUG) && React.createElement("section", {
    style: {
      marginTop: 'clamp(36px,5vw,60px)'
    }
  }, React.createElement("h2", {
    className: "jp-h2"
  }, t('Other open positions', 'وظائف أخرى متاحة')), React.createElement("div", {
    className: "jp-more"
  }, positions.filter(p => p.slug && p.slug !== JOB_SLUG).map(p => [job && p.entity === job.entity ? 0 : 1, posVM(p)]).filter(x => x[1].isOpen).sort((a, b) => a[0] - b[0]).slice(0, 6).map(_ref4 => {
    let [, vm] = _ref4;
    return React.createElement("a", {
      key: vm.slug,
      href: vm.href
    }, React.createElement("span", {
      style: {
        fontSize: '0.75rem',
        letterSpacing: ar ? 0 : '.1em',
        textTransform: 'uppercase',
        fontWeight: '700',
        color: '#b4123a'
      }
    }, vm.entityLine), React.createElement("span", {
      style: {
        fontFamily: "'Playfair Display',serif",
        fontSize: '1.125rem',
        fontWeight: '600',
        color: '#23202b',
        lineHeight: '1.25'
      }
    }, vm.title), React.createElement("span", {
      style: {
        fontSize: '0.7812rem',
        color: '#6b6670',
        unicodeBidi: 'plaintext'
      }
    }, vm.metaLine));
  }))));
  const timelineNodes = trackResult ? buildTimeline(trackResult.status) : [];
  return React.createElement("div", {
    style: {
      position: 'relative',
      minHeight: '100vh',
      overflow: 'hidden',
      direction: dir
    }
  }, React.createElement("a", {
    href: "#maincontent",
    className: "hf-skip"
  }, t('Skip to content', 'تخطَّ إلى المحتوى')), React.createElement("div", {
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 0,
      pointerEvents: 'none',
      overflow: 'hidden'
    }
  }, React.createElement("div", {
    style: {
      position: 'absolute',
      top: '-120px',
      left: '-80px',
      width: '520px',
      height: '520px',
      borderRadius: '50%',
      background: 'radial-gradient(circle at 30% 30%,rgba(214,32,74,.22),transparent 65%)',
      filter: 'blur(20px)',
      animation: 'hf-drift 22s ease-in-out infinite'
    }
  }), React.createElement("div", {
    style: {
      position: 'absolute',
      top: '30%',
      right: '-140px',
      width: '560px',
      height: '560px',
      borderRadius: '50%',
      background: 'radial-gradient(circle at 50% 50%,rgba(120,11,42,.16),transparent 66%)',
      filter: 'blur(24px)',
      animation: 'hf-drift 28s ease-in-out infinite reverse'
    }
  }), React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: '-160px',
      left: '25%',
      width: '480px',
      height: '480px',
      borderRadius: '50%',
      background: 'radial-gradient(circle at 50% 50%,rgba(196,150,120,.18),transparent 66%)',
      filter: 'blur(22px)',
      animation: 'hf-drift 26s ease-in-out infinite'
    }
  })), React.createElement("div", {
    role: "main",
    id: "maincontent",
    style: {
      position: 'relative',
      zIndex: 2
    }
  }, React.createElement("nav", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 60,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '20px',
      padding: '14px clamp(16px,4vw,48px)',
      background: 'rgba(255,255,255,.62)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,255,255,.6)'
    }
  }, React.createElement("a", {
    href: homePath(),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      textDecoration: 'none'
    }
  }, React.createElement("img", {
    src: "https://hifive-id.sinusuresh.workers.dev/logos/HiFive%20Holdings/lockup",
    alt: "HiFive",
    onError: e => {
      if (e.target.src.indexOf('/logo.png') < 0) e.target.src = '/logo.png';
    },
    style: {
      height: '34px',
      width: 'auto',
      display: 'block'
    }
  }), React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      lineHeight: '1.1'
    }
  }, React.createElement("span", {
    "data-r": "navname",
    style: {
      fontWeight: '800',
      fontSize: '0.9375rem',
      letterSpacing: '-.01em',
      color: '#1c1b22'
    }
  }, "HiFive Holdings"), React.createElement("span", {
    "data-r": "navsub",
    style: {
      fontSize: '0.75rem',
      letterSpacing: '.16em',
      textTransform: 'uppercase',
      color: '#6f6a72',
      fontWeight: '600'
    }
  }, L.navSub))), React.createElement("div", {
    "data-r": "navbtns",
    "data-jobpage": JOB_SLUG ? '' : undefined,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    }
  }, React.createElement("button", {
    className: "hf-nav-btn",
    onClick: () => goTo('positions'),
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.8438rem',
      fontWeight: '600',
      color: '#4a4751',
      padding: '9px 14px',
      borderRadius: '99px',
      transition: 'all .2s'
    }
  }, L.navPositions), React.createElement("button", {
    className: "hf-nav-btn",
    onClick: () => goTo('about'),
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.8438rem',
      fontWeight: '600',
      color: '#4a4751',
      padding: '9px 14px',
      borderRadius: '99px',
      transition: 'all .2s'
    }
  }, t('About', 'من نحن')), newsItems.length > 0 && React.createElement("button", {
    className: "hf-nav-btn",
    onClick: () => goTo('blog'),
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.8438rem',
      fontWeight: '600',
      color: '#4a4751',
      padding: '9px 14px',
      borderRadius: '99px',
      transition: 'all .2s'
    }
  }, t('News & insights', 'أخبار ورؤى')), React.createElement("button", {
    className: "hf-nav-btn",
    onClick: () => goTo('tracker'),
    style: {
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.8438rem',
      fontWeight: '600',
      color: '#4a4751',
      padding: '9px 14px',
      borderRadius: '99px',
      transition: 'all .2s'
    }
  }, L.navTrack), React.createElement("button", {
    className: "hf-lang-btn",
    onClick: () => setLang(l => l === 'en' ? 'ar' : 'en'),
    style: {
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.8125rem',
      fontWeight: '700',
      color: '#fff',
      padding: '9px 18px',
      borderRadius: '99px',
      border: 'none',
      background: 'linear-gradient(135deg,#d6204a,#6e0b2a)',
      boxShadow: '0 6px 16px rgba(110,11,42,.28)',
      transition: 'transform .2s'
    }
  }, L.langLabel), !JOB_SLUG && React.createElement("button", {
    type: "button",
    className: "hf-menu-btn",
    "aria-expanded": menuOpen,
    "aria-controls": "hf-menu",
    "aria-label": menuOpen ? t('Close menu', 'إغلاق القائمة') : t('Menu', 'القائمة'),
    onClick: () => setMenuOpen(o => !o)
  }, React.createElement(Ic, {
    n: menuOpen ? 'X' : 'Menu',
    size: 20
  }))), menuOpen && !JOB_SLUG && React.createElement("div", {
    id: "hf-menu",
    className: "hf-menu-panel"
  }, [['positions', L.navPositions], ['about', t('About', 'من نحن')], ...(newsItems.length ? [['blog', t('News & insights', 'أخبار ورؤى')]] : []), ['tracker', L.navTrack]].map(_ref5 => {
    let [id, label] = _ref5;
    return React.createElement("button", {
      key: id,
      type: "button",
      onClick: () => {
        setMenuOpen(false);
        goTo(id);
      }
    }, label, React.createElement(Ic, {
      n: "ChevronRight",
      size: 16
    }));
  }))), jobPage, !JOB_SLUG && React.createElement(React.Fragment, null, React.createElement("section", {
    style: {
      padding: 'clamp(20px,3vw,40px) clamp(14px,3vw,40px) clamp(30px,4vw,56px)'
    }
  }, React.createElement("div", {
    style: {
      position: 'relative',
      maxWidth: '1240px',
      margin: '0 auto',
      borderRadius: '34px',
      overflow: 'hidden',
      background: 'linear-gradient(152deg,#f4dce1 0%,#e9dcef 36%,#dfe7f4 66%,#f6ede3 100%)',
      boxShadow: '0 40px 90px -30px rgba(110,11,42,.32),0 8px 24px rgba(28,27,34,.06)',
      minHeight: 'clamp(540px,62vw,620px)',
      animation: 'hf-blurin 1s cubic-bezier(.2,.7,.2,1) both'
    }
  }, React.createElement("div", {
    style: {
      position: 'absolute',
      top: '-60px',
      right: '8%',
      width: '340px',
      height: '340px',
      borderRadius: '50%',
      background: 'radial-gradient(circle,rgba(255,255,255,.55),transparent 60%)',
      filter: 'blur(10px)',
      pointerEvents: 'none'
    }
  }), React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: '-80px',
      left: '-40px',
      width: '360px',
      height: '360px',
      borderRadius: '50%',
      background: 'radial-gradient(circle,rgba(214,32,74,.16),transparent 62%)',
      filter: 'blur(14px)',
      pointerEvents: 'none'
    }
  }), React.createElement("div", {
    "data-r": "filterbar",
    style: {
      position: 'relative',
      zIndex: 5,
      margin: '24px clamp(24px,4vw,56px) 0',
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: '10px',
      animation: 'hf-up .8s cubic-bezier(.2,.7,.2,1) both',
      animationDelay: '.15s'
    }
  }, React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      padding: '11px 20px',
      borderRadius: '99px',
      background: '#fff',
      fontSize: '0.8438rem',
      fontWeight: '700',
      color: '#b4123a',
      boxShadow: '0 2px 8px rgba(110,11,42,.10)'
    }
  }, React.createElement("span", {
    style: {
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: '#d6204a',
      boxShadow: '0 0 0 4px rgba(214,32,74,.18)'
    }
  }), (() => {
    const op = filteredPositions.reduce((s, p) => s + Math.max(0, (p.headcount || 1) - (p.filled || 0)), 0);
    const un = new Set(filteredPositions.filter(p => (p.headcount || 1) - (p.filled || 0) > 0).map(p => p.entity)).size;
    const jobs = filteredPositions.filter(p => (p.headcount || 1) - (p.filled || 0) > 0).length;
    return loading ? t('Loading…', 'جاري التحميل…') : `${t('Now hiring', 'نوظف الآن')} · ${jobs} ${jobs === 1 ? t('job open', 'وظيفة متاحة') : t('jobs open', 'وظائف متاحة')}`;
  })())), React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 4,
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'stretch',
      gap: 'clamp(14px,2vw,28px)'
    }
  }, React.createElement("div", {
    style: {
      flex: '1 1 320px',
      minWidth: '280px',
      display: 'flex',
      flexDirection: 'column'
    }
  }, React.createElement("div", {
    "data-r": "hpad",
    style: {
      position: 'relative',
      zIndex: 4,
      paddingTop: 'clamp(28px,5vw,52px)',
      paddingBottom: '0',
      paddingInlineStart: 'clamp(24px,4vw,56px)',
      paddingInlineEnd: 'clamp(20px,4vw,56px)',
      maxWidth: '760px'
    }
  }, React.createElement("h1", {
    "data-r": "hero-h1",
    "aria-label": `${L.heroTitle1} ${L.heroTitle2}`,
    style: {
      fontFamily: "'Playfair Display',serif",
      fontWeight: '500',
      fontSize: 'clamp(2.75rem,7.2vw,5.75rem)',
      lineHeight: '.98',
      letterSpacing: '-.02em',
      color: '#23202b',
      animation: 'hf-blurin .9s cubic-bezier(.2,.7,.2,1) both',
      animationDelay: '.25s'
    }
  }, L.heroTitle1, React.createElement("br", null), React.createElement("span", {
    style: {
      background: 'linear-gradient(100deg,#d6204a,#6e0b2a 60%,#b4123a)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      fontStyle: 'italic',
      fontWeight: '600',
      display: 'block'
    }
  }, L.heroTitle2)), React.createElement("p", {
    style: {
      marginTop: '18px',
      maxWidth: '420px',
      fontSize: '0.9688rem',
      lineHeight: '1.6',
      color: '#5b5560',
      animation: 'hf-up .9s cubic-bezier(.2,.7,.2,1) both',
      animationDelay: '.4s'
    }
  }, L.heroSub), React.createElement("div", {
    style: {
      marginTop: '26px',
      display: 'flex',
      gap: '12px',
      flexWrap: 'wrap',
      animation: 'hf-up .9s cubic-bezier(.2,.7,.2,1) both',
      animationDelay: '.55s'
    }
  }, React.createElement("button", {
    className: "hf-cta-primary",
    onClick: () => scrollToId('positions'),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '9px',
      padding: '14px 26px',
      borderRadius: '99px',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.9062rem',
      fontWeight: '700',
      whiteSpace: 'nowrap',
      color: '#fff',
      background: 'linear-gradient(135deg,#d6204a,#6e0b2a)',
      boxShadow: '0 12px 26px rgba(110,11,42,.32)',
      transition: 'transform .2s,box-shadow .2s'
    }
  }, L.heroCtaPrimary, React.createElement(Ic, {
    n: "ArrowRight",
    size: 16,
    color: "#fff"
  })), React.createElement("button", {
    className: "hf-cta-secondary",
    onClick: () => scrollToId('tracker'),
    style: {
      padding: '14px 24px',
      borderRadius: '99px',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.9062rem',
      fontWeight: '600',
      color: '#23202b',
      background: 'rgba(255,255,255,.55)',
      backdropFilter: 'blur(10px)',
      WebkitBackdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,.8)',
      transition: 'all .2s'
    }
  }, L.heroCtaSecondary))), React.createElement("div", {
    "data-r": "cpad",
    style: {
      position: 'relative',
      zIndex: 4,
      display: 'flex',
      flexWrap: 'wrap',
      gap: '22px',
      paddingTop: 'clamp(26px,4vw,40px)',
      paddingBottom: 'clamp(22px,3vw,32px)',
      paddingInlineStart: 'clamp(24px,4vw,56px)',
      paddingInlineEnd: 'clamp(20px,4vw,56px)',
      alignItems: 'flex-end'
    }
  }, featured && React.createElement("a", {
    href: featured.href || '#positions',
    className: "hf-featured-card",
    onClick: e => {
      if (featured.href) rememberListPlace();else {
        e.preventDefault();
        featured.onApply && featured.onApply();
      }
    },
    "aria-label": `${L.featuredLabel}: ${featured.title}, ${featured.entityLine}`,
    style: {
      flex: '1.3',
      minWidth: '280px',
      maxWidth: '420px',
      padding: '22px 24px',
      borderRadius: '24px',
      background: 'rgba(255,255,255,.7)',
      backdropFilter: 'blur(22px)',
      WebkitBackdropFilter: 'blur(22px)',
      border: '1px solid rgba(255,255,255,.85)',
      boxShadow: '0 20px 50px rgba(110,11,42,.18)',
      animation: 'hf-up .9s cubic-bezier(.2,.7,.2,1) both,hf-float2 8s ease-in-out 1.6s infinite',
      animationDelay: '.8s'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '12px',
      marginBottom: '12px'
    }
  }, React.createElement("div", null, React.createElement("div", {
    style: {
      fontSize: '0.75rem',
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      fontWeight: '700',
      color: '#d6204a',
      marginBottom: '6px'
    }
  }, L.featuredLabel), React.createElement("div", {
    className: "hf-featured-card__title",
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: '1.3125rem',
      fontWeight: '600',
      color: '#23202b',
      lineHeight: '1.15'
    }
  }, featured.title), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '6px',
      marginTop: '6px',
      fontSize: '0.7812rem',
      color: '#6b6670'
    }
  }, React.createElement(Ic, {
    n: "MapPin",
    size: 13,
    color: "#b4123a"
  }), featured.entityLine))), React.createElement("div", {
    className: "hf-pos-card__meta"
  }, React.createElement("span", null, L.uaeFullTime), featured.metaTag && React.createElement("span", {
    className: "hf-pos-card__open",
    style: {
      color: '#5b4a52'
    }
  }, featured.metaTag)), React.createElement("div", {
    className: "hf-pos-card__foot"
  }, React.createElement("span", {
    className: "hf-pos-card__cta"
  }, React.createElement("span", {
    className: "hf-cta-click"
  }, t('Click to apply', 'انقر للتقديم')), React.createElement("span", {
    className: "hf-cta-tap"
  }, t('Tap to apply', 'اضغط للتقديم')), React.createElement(Ic, {
    n: "ArrowRight",
    size: 15
  })))))), React.createElement("div", {
    style: {
      flex: '0 1 360px',
      minWidth: '240px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      paddingTop: 'clamp(16px,2.4vw,26px)',
      paddingBottom: 'clamp(22px,3vw,32px)',
      paddingInlineStart: '0',
      paddingInlineEnd: 'clamp(18px,2.6vw,28px)',
      animation: 'hf-up .9s cubic-bezier(.2,.7,.2,1) both',
      animationDelay: '.7s'
    }
  }, React.createElement("div", {
    style: {
      position: 'relative',
      display: 'flex'
    }
  }, React.createElement("img", {
    src: img('hero', '/hero-people.webp'),
    alt: t('HiFive Holdings healthcare and retail team', 'فريق هايفايف هولدينجز للرعاية الصحية والتجزئة'),
    width: "1040",
    height: "1280",
    decoding: "async",
    fetchpriority: "high",
    onError: e => {
      if (!e.target.dataset.fb) {
        e.target.dataset.fb = '1';
        e.target.src = '/hero-people.jpg';
        return;
      }
      e.target.style.display = 'none';
      e.target.nextSibling.style.display = 'flex';
    },
    style: {
      display: 'block',
      width: '100%',
      height: '100%',
      minHeight: 'clamp(340px,40vw,500px)',
      objectFit: 'cover',
      borderRadius: '26px',
      border: '1px solid rgba(255,255,255,.7)',
      boxShadow: '0 22px 54px rgba(110,11,42,.18)'
    }
  }), React.createElement("div", {
    style: {
      display: 'none',
      width: '100%',
      minHeight: 'clamp(340px,40vw,500px)',
      borderRadius: '26px',
      border: '1px solid rgba(255,255,255,.7)',
      background: 'linear-gradient(135deg,rgba(110,11,42,.08),rgba(110,11,42,.18))',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: 12
    }
  }, React.createElement("img", {
    src: "https://hifive-id.sinusuresh.workers.dev/logos/HiFive%20Holdings/lockup",
    alt: "HiFive",
    onError: e => {
      if (e.target.src.indexOf('/logo.png') < 0) e.target.src = '/logo.png';
    },
    style: {
      height: 56,
      opacity: .5
    }
  }), React.createElement("div", {
    style: {
      fontSize: '0.8125rem',
      color: 'rgba(110,11,42,.4)',
      fontWeight: 600
    }
  }, "HiFive Holdings")), React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      borderRadius: '26px',
      pointerEvents: 'none',
      background: 'linear-gradient(to bottom,rgba(255,255,255,.09) 0%,transparent 28%,transparent 68%,rgba(110,11,42,.22) 100%)',
      boxShadow: 'inset 0 0 0 1.5px rgba(255,255,255,.78),inset 0 4px 28px rgba(255,255,255,.38),inset 0 -58px 84px -38px rgba(110,11,42,.34),0 0 0 1px rgba(255,255,255,.32),0 10px 40px rgba(110,11,42,.14)'
    }
  })))))), React.createElement("section", {
    id: "positions",
    style: {
      maxWidth: '1240px',
      margin: '0 auto',
      padding: 'clamp(40px,5vw,72px) clamp(16px,4vw,48px) clamp(30px,4vw,48px)',
      scrollMarginTop: '90px'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'flex-end',
      justifyContent: 'space-between',
      gap: '18px',
      marginBottom: '26px'
    }
  }, React.createElement("div", null, React.createElement("h2", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: 'clamp(1.75rem,4vw,2.75rem)',
      fontWeight: '600',
      letterSpacing: '-.02em',
      color: '#23202b',
      lineHeight: '1.05'
    }
  }, L.posTitle), React.createElement("p", {
    style: {
      marginTop: '8px',
      fontSize: '0.9062rem',
      color: '#6b6670'
    }
  }, L.posSub)), React.createElement("div", {
    className: "hf-filters",
    role: "search",
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '10px',
      alignItems: 'center'
    }
  }, React.createElement("div", {
    className: "hf-filter",
    style: {
      gap: '9px',
      padding: '0 16px',
      minWidth: '220px'
    }
  }, React.createElement(Ic, {
    n: "Search",
    size: 16,
    color: "#b08a90"
  }), React.createElement("input", {
    value: search,
    onInput: e => setSearch(e.target.value),
    "aria-label": t('Search positions', 'ابحث عن وظيفة'),
    placeholder: L.searchPlaceholder,
    type: "search",
    enterKeyHint: "search",
    style: {
      border: 'none',
      background: 'none',
      outline: 'none',
      fontFamily: 'inherit',
      fontSize: '0.875rem',
      color: '#1c1b22',
      flex: '1',
      minWidth: '120px',
      minHeight: '44px'
    }
  })), React.createElement("label", {
    className: "hf-filter"
  }, React.createElement(Ic, {
    n: "Building2",
    size: 15,
    color: "#b4123a"
  }), React.createElement("span", {
    className: "cr-sr"
  }, t('Business', 'الجهة')), React.createElement("select", {
    onChange: e => setEntity(e.target.value),
    value: entity
  }, React.createElement("option", {
    value: ""
  }, L.allEntities), entityOptions.map(e => React.createElement("option", {
    key: e,
    value: e
  }, e))), React.createElement(Ic, {
    n: "ChevronDown",
    size: 14,
    color: "#b4123a"
  })), placeOptions.length > 1 && React.createElement("label", {
    className: "hf-filter"
  }, React.createElement(Ic, {
    n: "MapPin",
    size: 15,
    color: "#b4123a"
  }), React.createElement("span", {
    className: "cr-sr"
  }, t('Place', 'المكان')), React.createElement("select", {
    onChange: e => setPlace(e.target.value),
    value: place
  }, React.createElement("option", {
    value: ""
  }, t('All places', 'كل الأماكن')), placeOptions.map(pl => React.createElement("option", {
    key: pl,
    value: pl
  }, pl === 'UAE' ? t('Across the UAE', 'في الإمارات') : pl))), React.createElement(Ic, {
    n: "ChevronDown",
    size: 14,
    color: "#b4123a"
  })))), loading && React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '60px 20px',
      color: '#6f6a72',
      fontSize: '0.9062rem'
    }
  }, React.createElement("div", {
    style: {
      width: '34px',
      height: '34px',
      margin: '0 auto 14px',
      borderRadius: '50%',
      border: '3px solid rgba(180,18,58,.18)',
      borderTopColor: '#b4123a',
      animation: 'hf-spin .8s linear infinite'
    }
  }), L.loadingText), !loading && filteredPositions.length === 0 && (() => {
    const kind = loadFailed ? 'error' : positions.length === 0 ? 'none' : 'filter';
    const title = kind === 'error' ? L.errorTitle : kind === 'none' ? L.noneTitle : L.emptyTitle;
    const text = kind === 'error' ? L.errorText : kind === 'none' ? L.noneText : L.emptyText;
    return React.createElement("div", {
      className: "hf-empty",
      role: kind === 'error' ? 'alert' : 'status'
    }, React.createElement("div", {
      className: "hf-empty__icon"
    }, React.createElement(Ic, {
      n: kind === 'error' ? 'WifiOff' : kind === 'none' ? 'Briefcase' : 'SearchX',
      size: 22,
      color: "#b4123a"
    })), React.createElement("h3", {
      className: "hf-empty__title"
    }, title), React.createElement("p", {
      className: "hf-empty__text"
    }, text), React.createElement("div", {
      className: "hf-empty__actions"
    }, kind === 'error' && React.createElement("button", {
      type: "button",
      className: "hf-empty__btn",
      onClick: loadPositions
    }, React.createElement(Ic, {
      n: "RefreshCw",
      size: 15,
      color: "currentColor"
    }), L.tryAgain), kind === 'filter' && React.createElement("button", {
      type: "button",
      className: "hf-empty__btn",
      onClick: () => {
        setSearch('');
        setEntity('');
        setPlace('');
      }
    }, L.showAll), React.createElement("a", {
      className: "hf-empty__btn hf-empty__btn--main",
      href: "#cvdrop"
    }, React.createElement(Ic, {
      n: "Upload",
      size: 15,
      color: "currentColor"
    }), L.leaveCv)));
  })(), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(310px,1fr))',
      gap: '18px'
    }
  }, filteredPositions.map((p, i) => {
    const vm = posVM(p);
    return (React.createElement("a", {
        key: i,
        href: vm.href || '#positions',
        onClick: e => {
          if (vm.href) {
            rememberListPlace();
          } else {
            e.preventDefault();
            if (vm.isOpen) vm.onApply();
          }
        },
        className: 'hf-pos-card' + (vm.isOpen ? ' hf-pos-card-open' : ' hf-pos-card--full'),
        "aria-label": `${vm.isNew ? t('New. ', 'جديدة. ') : ''}${vm.title}, ${vm.entityLine}. ${vm.fillLabel}. ${vm.isOpen ? t('Open to apply', 'افتح للتقديم') : ''}`
      }, React.createElement("div", {
        className: "hf-pos-card__top"
      }, vm.logo && !badLogos[vm.logo.url] ? React.createElement("img", {
        className: "hf-pos-logo",
        src: vm.logo.url,
        alt: vm.logo.alt || p.entity || '',
        width: "120",
        height: "40",
        loading: "lazy",
        decoding: "async",
        onError: () => setBadLogos(b => ({
          ...b,
          [vm.logo.url]: true
        })),
        style: {
          display: 'block',
          width: '120px',
          height: '40px',
          objectFit: 'contain',
          objectPosition: ar ? 'right center' : 'left center'
        }
      }) : React.createElement("span", {
        className: "hf-pos-card__place"
      }, p.entity), vm.isNew && React.createElement("span", {
        className: "hf-new"
      }, t('New', 'جديدة'))), React.createElement("h3", {
        className: "hf-pos-card__title"
      }, vm.title), React.createElement("div", {
        className: "hf-pos-card__meta"
      }, React.createElement("span", {
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '5px',
          unicodeBidi: 'plaintext'
        }
      }, React.createElement(Ic, {
        n: "MapPin",
        size: 12,
        color: "#b4123a"
      }), p.branch || t('UAE', 'الإمارات'), " \xB7 ", t('Full time', 'دوام كامل')), React.createElement("span", {
        className: "hf-pos-card__open",
        style: {
          color: vm.fillLabelStyle.color
        }
      }, vm.openShort)), vm.hasJoining && React.createElement("div", {
        style: {
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          fontSize: '0.75rem',
          fontWeight: '600',
          color: '#7a4a55',
          marginTop: '8px'
        }
      }, React.createElement(Ic, {
        n: "Calendar",
        size: 13
      }), vm.joiningLine), React.createElement("div", {
        className: "hf-pos-card__foot"
      }, vm.isOpen ? React.createElement("span", {
        className: "hf-pos-card__cta"
      }, React.createElement("span", {
        className: "hf-cta-click"
      }, t('Click to apply', 'انقر للتقديم')), React.createElement("span", {
        className: "hf-cta-tap"
      }, t('Tap to apply', 'اضغط للتقديم')), React.createElement(Ic, {
        n: "ArrowRight",
        size: 15
      })) : React.createElement("span", {
        style: {
          fontSize: '0.8125rem',
          color: '#8a838c',
          fontWeight: '600'
        }
      }, t('Position filled', 'تم شغل الوظيفة'))))
    );
  }))), React.createElement("section", {
    style: {
      maxWidth: '1240px',
      margin: '0 auto',
      padding: '6px clamp(16px,4vw,48px) 18px'
    }
  }, React.createElement("div", {
    style: {
      textAlign: 'center',
      fontSize: '0.75rem',
      letterSpacing: '.18em',
      textTransform: 'uppercase',
      fontWeight: '700',
      color: '#a59b92',
      marginBottom: '16px'
    }
  }, L.entitiesLabel), React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '10px'
    }
  }, [{
    name: 'Accuracy Plus Medical Laboratory',
    logo: 'Accuracy%20Plus%20Medical%20Laboratory'
  }, {
    name: 'Herbal Park — Ayurveda',
    logo: 'Herbal%20Park%20Ayurvedic%20Health%20Center'
  }, {
    name: 'Atomic Drugstore',
    logo: 'Atomic%20Drugstore'
  }, {
    name: 'Pine Pharmacies',
    logo: ''
  }, {
    name: 'Al Jebal Opticals',
    logo: 'Al%20Jebal%20Opticals%20-%20Fujairah'
  }].map((b, i) => {
    const url = b.logo ? `https://hifive-id.sinusuresh.workers.dev/logos/${b.logo}/lockup` : '';
    return url && !badLogos[url] ? React.createElement("div", {
      key: i,
      className: "hf-unit-logo"
    }, React.createElement("img", {
      src: url,
      alt: b.name,
      width: "150",
      height: "50",
      loading: "lazy",
      decoding: "async",
      onError: () => setBadLogos(x => ({
        ...x,
        [url]: true
      }))
    })) : React.createElement("div", {
      key: i,
      className: "hf-unit-logo hf-unit-logo--text"
    }, b.name);
  }))), React.createElement("section", {
    id: "about",
    style: {
      padding: 'clamp(30px,4vw,50px) clamp(16px,4vw,48px)',
      scrollMarginTop: '90px',
      background: '#f7f3ee'
    }
  }, React.createElement("div", {
    style: {
      maxWidth: '1100px',
      margin: '0 auto'
    }
  }, React.createElement("div", {
    style: {
      borderRadius: '30px',
      overflow: 'hidden',
      background: 'linear-gradient(150deg,#2a0a18 0%,#5c0a24 50%,#3a0a18 100%)',
      boxShadow: '0 30px 70px -24px rgba(110,11,42,.5)',
      position: 'relative',
      padding: 'clamp(30px,4vw,52px) clamp(20px,4vw,48px)'
    }
  }, React.createElement("div", {
    style: {
      position: 'absolute',
      top: '-60px',
      right: '-40px',
      width: '280px',
      height: '280px',
      borderRadius: '50%',
      background: 'radial-gradient(circle,rgba(214,32,74,.35),transparent 65%)',
      filter: 'blur(12px)',
      pointerEvents: 'none'
    }
  }), React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: '-40px',
      left: '-30px',
      width: '220px',
      height: '220px',
      borderRadius: '50%',
      background: 'radial-gradient(circle,rgba(110,11,42,.3),transparent 65%)',
      filter: 'blur(10px)',
      pointerEvents: 'none'
    }
  }), React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2
    }
  }, React.createElement("div", {
    style: {
      position: 'relative',
      marginBottom: '28px',
      borderRadius: '20px',
      overflow: 'hidden',
      height: 'clamp(160px,22vw,260px)'
    }
  }, React.createElement("img", {
    src: TEAM_PHOTOS[photoIdx],
    alt: "HiFive Team",
    onError: e => {
      e.target.style.display = 'none';
    },
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      opacity: photoFade ? 1 : 0,
      transition: 'opacity .4s ease'
    }
  }), React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(90deg,transparent 30%,rgba(42,10,24,.85) 65%,rgba(42,10,24,1) 100%)'
    }
  }), React.createElement("div", {
    style: {
      position: 'absolute',
      top: 0,
      right: 0,
      bottom: 0,
      width: '55%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '20px 24px 20px 0',
      zIndex: 2
    }
  }, React.createElement("div", {
    style: {
      display: 'inline-block',
      padding: '3px 12px',
      borderRadius: '99px',
      background: 'rgba(255,255,255,.1)',
      color: 'rgba(255,255,255,.8)',
      fontSize: '0.75rem',
      fontWeight: '800',
      letterSpacing: '.1em',
      textTransform: 'uppercase',
      marginBottom: '10px',
      alignSelf: 'flex-start'
    }
  }, t('Who We Are', 'من نحن')), React.createElement("h2", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: 'clamp(1.125rem,2.5vw,1.75rem)',
      fontWeight: '700',
      color: '#fff',
      lineHeight: '1.25',
      margin: '0 0 8px'
    }
  }, t('Built on Purpose.', 'مبنيون على هدف.'), React.createElement("br", null), React.createElement("span", {
    style: {
      color: '#ff7a9a',
      fontStyle: 'italic'
    }
  }, t('Driven by People.', 'يقودنا الناس.'))), React.createElement("p", {
    style: {
      fontSize: '0.75rem',
      color: 'rgba(255,255,255,.65)',
      lineHeight: '1.7',
      margin: 0
    }
  }, t('HiFive Holdings is committed to driving healthcare innovation and accessibility across the UAE.', 'تلتزم هايفايف هولدينجز بدفع عجلة الابتكار في الرعاية الصحية عبر الإمارات.'))), React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: '10px',
      left: '14px',
      display: 'flex',
      gap: '5px',
      zIndex: 3
    }
  }, TEAM_PHOTOS.map((_, i) => React.createElement("button", {
    key: i,
    onClick: () => {
      setPhotoIdx(i);
      setPhotoFade(true);
    },
    style: {
      width: i === photoIdx ? 18 : 5,
      height: 5,
      borderRadius: 99,
      border: 'none',
      cursor: 'pointer',
      background: i === photoIdx ? '#fff' : 'rgba(255,255,255,.4)',
      transition: 'all .3s',
      padding: 0
    }
  })))), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '14px',
      marginBottom: '14px'
    }
  }, React.createElement("div", {
    style: {
      padding: '20px 22px',
      borderRadius: '16px',
      background: 'rgba(255,255,255,.07)',
      border: '1px solid rgba(255,255,255,.1)'
    }
  }, React.createElement("h3", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: '0.9375rem',
      fontWeight: '700',
      color: '#fff',
      marginBottom: '10px',
      marginTop: 0
    }
  }, t('Our Mission', 'مهمتنا')), React.createElement("p", {
    style: {
      fontSize: '0.75rem',
      color: 'rgba(255,255,255,.65)',
      lineHeight: '1.75',
      margin: 0
    }
  }, t('HiFive Holdings is committed to driving healthcare innovation and accessibility. By investing in cutting-edge diagnostics, personalized wellness, eye care, sustainable agriculture, and renewable energy solutions, we aim to enhance healthcare standards, reduce costs, and improve patient outcomes. Our mission is to foster a healthier, sustainable future through transformative healthcare solutions, benefiting individuals and communities alike.', 'تلتزم هايفايف هولدينجز بدفع عجلة الابتكار في الرعاية الصحية وتعزيز إمكانية الوصول إليها من خلال الاستثمار في التشخيص المتطور والعافية الشخصية والرعاية البصرية والزراعة المستدامة وحلول الطاقة المتجددة.'))), React.createElement("div", {
    style: {
      padding: '20px 22px',
      borderRadius: '16px',
      background: 'rgba(255,255,255,.07)',
      border: '1px solid rgba(255,255,255,.1)'
    }
  }, React.createElement("h3", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: '0.9375rem',
      fontWeight: '700',
      color: '#fff',
      marginBottom: '10px',
      marginTop: 0
    }
  }, t('Our Vision', 'رؤيتنا')), React.createElement("p", {
    style: {
      fontSize: '0.75rem',
      color: 'rgba(255,255,255,.65)',
      lineHeight: '1.75',
      margin: 0
    }
  }, t('To be a leader in healthcare innovation, recognized for sustainable and accessible solutions that empower communities and advance global wellness standards. Through strategic investments and collaborative partnerships, we envision a future where healthcare excellence and environmental stewardship are inseparable.', 'أن نكون رواداً في الابتكار الصحي، معروفين بحلولنا المستدامة والمتاحة التي تمكّن المجتمعات وترفع معايير العافية العالمية.')))), React.createElement("div", {
    style: {
      padding: '20px 24px',
      borderRadius: '16px',
      background: 'rgba(255,255,255,.07)',
      border: '1px solid rgba(255,255,255,.1)'
    }
  }, React.createElement("h3", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: '0.9375rem',
      fontWeight: '700',
      color: '#fff',
      marginBottom: '14px',
      marginTop: 0
    }
  }, t('Our Values', 'قيمنا')), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))',
      gap: '14px'
    }
  }, [['Innovation', 'ابتكار', 'We champion forward-thinking ideas, adopting advanced technology and sustainable practices to transform healthcare.', 'نتبنى الأفكار المتطورة وأحدث التقنيات والممارسات المستدامة.'], ['Integrity', 'نزاهة', 'Our commitment to ethical practices and transparency builds trust with our stakeholders and community.', 'التزامنا بالممارسات الأخلاقية والشفافية يبني الثقة مع المجتمع.'], ['Excellence', 'تميز', 'We strive to provide the highest standards of quality, driven by continual improvement and patient-focused outcomes.', 'نسعى لأعلى معايير الجودة مدفوعين بالتحسين المستمر.'], ['Sustainability', 'استدامة', 'We prioritize eco-friendly solutions across all our ventures, balancing progress with environmental responsibility.', 'نولي الأولوية للحلول الصديقة للبيئة في جميع مشاريعنا.'], ['Collaboration', 'تعاون', 'By fostering strong partnerships within and beyond healthcare, we build integrated solutions that create lasting positive impact.', 'نبني شراكات قوية لحلول متكاملة ذات أثر إيجابي دائم.']].map((_ref6, i) => {
    let [en, ar, desc_en, desc_ar] = _ref6;
    return React.createElement("div", {
      key: i
    }, React.createElement("div", {
      style: {
        fontSize: '0.75rem',
        fontWeight: '800',
        color: '#ff9ab5',
        marginBottom: '4px',
        letterSpacing: '.02em'
      }
    }, t(en, ar)), React.createElement("p", {
      style: {
        fontSize: '0.75rem',
        color: 'rgba(255,255,255,.55)',
        lineHeight: '1.65',
        margin: 0
      }
    }, t(desc_en, desc_ar)));
  }))))))), React.createElement("section", {
    style: {
      maxWidth: '1240px',
      margin: '0 auto',
      padding: 'clamp(30px,4vw,56px) clamp(16px,4vw,48px)'
    }
  }, React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: '34px'
    }
  }, React.createElement("h2", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: 'clamp(1.625rem,3.6vw,2.5rem)',
      fontWeight: '600',
      letterSpacing: '-.02em',
      color: '#23202b'
    }
  }, L.whyTitle), React.createElement("p", {
    style: {
      marginTop: '8px',
      fontSize: '0.9062rem',
      color: '#6b6670'
    }
  }, L.whySub)), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
      gap: '18px'
    }
  }, [{
    icon: 'MapPin',
    title: L.why2Title,
    desc: L.why2Desc
  }, {
    icon: 'GraduationCap',
    title: L.why3Title,
    desc: L.why3Desc
  }, {
    icon: 'Users',
    title: L.why4Title,
    desc: L.why4Desc
  }, {
    icon: 'ShieldCheck',
    title: L.whyHealthcareLeader,
    desc: L.whyHealthcareDesc
  }].map((card, i) => React.createElement("div", {
    key: i,
    className: "hf-why-card",
    style: {
      padding: '28px 24px',
      borderRadius: '24px',
      background: 'rgba(255,255,255,.6)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      border: '1px solid rgba(255,255,255,.78)',
      boxShadow: '0 12px 34px rgba(110,11,42,.09)',
      transition: 'transform .25s,box-shadow .25s'
    }
  }, React.createElement("div", {
    style: {
      width: '42px',
      height: '42px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(180,18,58,.08)',
      marginBottom: '14px'
    }
  }, React.createElement(Ic, {
    n: card.icon,
    size: 20,
    color: "#b4123a"
  })), React.createElement("div", {
    style: {
      fontWeight: '700',
      fontSize: '0.9375rem',
      color: '#23202b',
      marginBottom: '6px'
    }
  }, card.title), React.createElement("div", {
    style: {
      fontSize: '0.8125rem',
      color: '#6b6670',
      lineHeight: '1.55'
    }
  }, card.desc))))), lifePhotos.length > 0 && React.createElement("section", {
    id: "life",
    className: "hf-life",
    "aria-labelledby": "life-h"
  }, React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: '22px'
    }
  }, React.createElement("h2", {
    id: "life-h",
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: 'clamp(1.625rem,3.6vw,2.5rem)',
      fontWeight: '600',
      letterSpacing: '-.02em',
      color: '#23202b'
    }
  }, t('Life at HiFive', 'الحياة في هايفايف')), React.createElement("p", {
    style: {
      marginTop: '8px',
      fontSize: '0.9062rem',
      color: '#6b6670'
    }
  }, t('Our people, at work and together', 'فريقنا، في العمل ومعاً'))), lifePlaces.length > 1 && React.createElement("div", {
    className: "hf-life__pick",
    role: "group",
    "aria-label": t('Show photos of', 'عرض صور')
  }, ['', ...lifePlaces].map(b => React.createElement("button", {
    key: b || 'all',
    type: "button",
    "aria-pressed": lifeOf === b,
    onClick: () => setLifeOf(b)
  }, b || t('All', 'الكل')))), lifeNow.length > 2 ? React.createElement(LifeFan, {
    key: lifeOf,
    photos: lifeNow,
    t: t,
    rtl: ar,
    onGone: id => setLifePhotos(l => l.filter(x => x.id !== id))
  }) : React.createElement("div", {
    className: `hf-life__grid${lifeNow.length === 1 ? ' is-one' : ''}`,
    key: lifeOf,
    tabIndex: 0,
    role: "group",
    "aria-label": t('Photos', 'الصور')
  }, lifeNow.map(p => React.createElement("figure", {
    key: p.id,
    className: "is-wide"
  }, React.createElement("img", {
    src: `${WORKER}/life-photo/${encodeURIComponent(p.id)}`,
    alt: p.caption || p.business,
    loading: "lazy",
    decoding: "async",
    width: "1200",
    height: "800",
    onError: () => setLifePhotos(l => l.filter(x => x.id !== p.id))
  }), React.createElement("figcaption", null, p.caption && React.createElement("b", {
    dir: "auto"
  }, p.caption), React.createElement("span", null, p.business)))))), React.createElement("section", {
    id: "cvdrop",
    style: {
      maxWidth: '820px',
      margin: '0 auto',
      padding: 'clamp(30px,4vw,56px) clamp(16px,4vw,48px)'
    }
  }, React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: '28px'
    }
  }, React.createElement("h2", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: 'clamp(1.625rem,3.6vw,2.5rem)',
      fontWeight: '600',
      letterSpacing: '-.02em',
      color: '#23202b'
    }
  }, L.bulkTitle), React.createElement("p", {
    style: {
      marginTop: '8px',
      fontSize: '0.875rem',
      color: '#6b6670',
      maxWidth: '520px',
      marginLeft: 'auto',
      marginRight: 'auto',
      lineHeight: '1.6'
    }
  }, L.bulkSub)), React.createElement("div", {
    className: "hf-bulk-zone",
    role: "button",
    tabIndex: 0,
    "aria-label": t('Upload your CV — click or drop files', 'ارفع سيرتك الذاتية — انقر أو أفلت الملفات'),
    onClick: () => {
      var _bulkInputRef$current;
      return (_bulkInputRef$current = bulkInputRef.current) === null || _bulkInputRef$current === void 0 ? void 0 : _bulkInputRef$current.click();
    },
    onKeyDown: e => {
      if (e.key === 'Enter' || e.key === ' ') {
        var _bulkInputRef$current2;
        e.preventDefault();
        (_bulkInputRef$current2 = bulkInputRef.current) === null || _bulkInputRef$current2 === void 0 || _bulkInputRef$current2.click();
      }
    },
    onDragOver: e => e.preventDefault(),
    onDrop: e => {
      e.preventDefault();
      addBulk(e.dataTransfer.files);
    },
    style: {
      border: '2px dashed rgba(180,18,58,.3)',
      borderRadius: '26px',
      padding: '44px 24px',
      textAlign: 'center',
      cursor: 'pointer',
      background: 'rgba(255,255,255,.5)',
      backdropFilter: 'blur(14px)',
      WebkitBackdropFilter: 'blur(14px)',
      transition: 'all .25s'
    }
  }, React.createElement("input", {
    ref: bulkInputRef,
    type: "file",
    multiple: true,
    accept: ".pdf,.doc,.docx,image/*",
    "aria-label": t('Upload your CV files', 'ارفع ملفات سيرتك الذاتية'),
    onChange: e => addBulk(e.target.files),
    style: {
      display: 'none'
    }
  }), React.createElement("div", {
    style: {
      width: '70px',
      height: '70px',
      borderRadius: '22px',
      margin: '0 auto 16px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg,#d6204a,#6e0b2a)',
      boxShadow: '0 12px 26px rgba(110,11,42,.3)'
    }
  }, React.createElement(Ic, {
    n: "Upload",
    size: 30,
    color: "#fff"
  })), React.createElement("div", {
    style: {
      fontSize: '1.0625rem',
      fontWeight: '700',
      color: '#23202b',
      marginBottom: '6px'
    }
  }, L.dropTitle), React.createElement("div", {
    style: {
      fontSize: '0.7812rem',
      color: '#6f6a72'
    }
  }, L.dropHint)), React.createElement("p", {
    style: {
      marginTop: '10px',
      fontSize: '0.75rem',
      lineHeight: '1.6',
      color: '#8a6d1f',
      textAlign: 'center',
      maxWidth: '560px',
      marginLeft: 'auto',
      marginRight: 'auto'
    }
  }, L.scanNote), React.createElement("p", {
    style: {
      marginTop: '14px',
      fontSize: '0.75rem',
      lineHeight: '1.6',
      color: '#6b6670',
      textAlign: 'center',
      maxWidth: '560px',
      marginLeft: 'auto',
      marginRight: 'auto'
    }
  }, consentLine), bulkFiles.length > 0 && React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: '9px',
      marginTop: '16px'
    }
  }, bulkFiles.map((f, i) => {
    const stStyle = f.status === 'done' ? {
      marginLeft: '8px',
      color: '#1e8449',
      fontWeight: '700',
      fontSize: '0.75rem'
    } : f.status === 'error' ? {
      marginLeft: '8px',
      color: '#c0392b',
      fontWeight: '700',
      fontSize: '0.75rem'
    } : f.status === 'loading' ? {
      marginLeft: '8px',
      color: '#b4123a',
      fontSize: '0.75rem'
    } : {
      display: 'none'
    };
    const stText = f.status === 'done' ? t('✓ Done', '✓ تم') : f.status === 'error' ? t('✗ Failed', '✗ فشل') : f.status === 'loading' ? t('Uploading…', 'جاري الرفع…') : '';
    return React.createElement("div", {
      key: i,
      "data-r": "bulkrow",
      style: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr auto',
        gap: '9px',
        alignItems: 'center',
        padding: '12px 14px',
        borderRadius: '14px',
        background: 'rgba(255,255,255,.62)',
        border: '1px solid rgba(255,255,255,.8)'
      }
    }, React.createElement("div", {
      style: {
        gridColumn: '1/-1',
        fontSize: '0.7812rem',
        fontWeight: '600',
        color: '#3a3640',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }
    }, React.createElement(Ic, {
      n: "File",
      size: 15,
      color: "#b4123a"
    }), f.fileName, React.createElement("span", {
      style: stStyle
    }, stText)), f.scan && f.status === 'idle' && React.createElement("div", {
      style: {
        gridColumn: '1/-1',
        fontSize: '0.75rem',
        lineHeight: '1.5',
        color: '#8a6d1f',
        background: '#fff8e6',
        border: '1px solid #f3d98b',
        borderRadius: '9px',
        padding: '7px 10px'
      }
    }, L.scanWarn), React.createElement("input", {
      value: f.name,
      onInput: e => setBulkField(i, 'name', e.target.value),
      disabled: f.status !== 'idle',
      required: true,
      placeholder: L.candidateName,
      "aria-label": L.candidateName,
      autoComplete: "off",
      style: {
        border: `1px solid ${!f.name ? 'rgba(214,32,74,.4)' : 'rgba(180,18,58,.16)'}`,
        borderRadius: '9px',
        padding: '9px 11px',
        fontFamily: 'inherit',
        fontSize: '0.7812rem',
        outline: 'none',
        background: '#fff',
        color: '#1c1b22'
      }
    }), f.status === 'idle' ? React.createElement("select", {
      value: f.position,
      onChange: e => setBulkField(i, 'position', e.target.value),
      "aria-label": t('Position for this CV', 'الوظيفة لهذه السيرة الذاتية'),
      style: {
        border: `1px solid ${!f.position ? 'rgba(214,32,74,.4)' : 'rgba(180,18,58,.16)'}`,
        borderRadius: '9px',
        padding: '9px 11px',
        fontFamily: 'inherit',
        fontSize: '0.7812rem',
        outline: 'none',
        background: '#fff',
        color: f.position ? '#1c1b22' : '#6f6a72'
      }
    }, React.createElement("option", {
      value: ""
    }, t('Position *', 'المسمى الوظيفي *')), (masterPositions.length ? masterPositions : [...new Set(positions.map(p => p.customPosition || p.position))].filter(Boolean)).map(p => React.createElement("option", {
      key: p,
      value: p
    }, p)), React.createElement("option", {
      value: "__other__"
    }, t('Other (type below)', 'أخرى (اكتب أدناه)'))) : React.createElement("div", {
      style: {
        fontSize: '0.75rem',
        color: '#6f6a72',
        padding: '9px 11px'
      }
    }, f.position || '—'), f.status === 'idle' && f.position === '__other__' && React.createElement("input", {
      value: f.positionCustom || '',
      onInput: e => setBulkField(i, 'positionCustom', e.target.value),
      placeholder: t('Enter position title', 'أدخل المسمى الوظيفي'),
      style: {
        border: '1px solid rgba(180,18,58,.16)',
        borderRadius: '9px',
        padding: '8px 11px',
        fontFamily: 'inherit',
        fontSize: '0.7812rem',
        outline: 'none',
        background: '#fff',
        color: '#1c1b22',
        marginTop: '4px'
      }
    }), f.status === 'idle' && React.createElement("div", {
      style: {
        gridColumn: '1/-1',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(140px,1fr))',
        gap: '9px'
      }
    }, React.createElement("label", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: '3px',
        fontSize: '0.75rem',
        fontWeight: '600',
        color: '#6f6a72',
        minWidth: 0
      }
    }, L.nationality, React.createElement("input", {
      value: f.nationality || '',
      onInput: e => setBulkField(i, 'nationality', e.target.value),
      maxLength: "60",
      placeholder: "e.g. Indian",
      style: {
        border: `1px solid ${!(f.nationality || '').trim() ? 'rgba(214,32,74,.4)' : 'rgba(180,18,58,.16)'}`,
        borderRadius: '9px',
        padding: '9px 11px',
        fontFamily: 'inherit',
        fontSize: '0.7812rem',
        outline: 'none',
        background: '#fff',
        color: '#1c1b22',
        minWidth: 0,
        width: '100%',
        boxSizing: 'border-box'
      }
    })), React.createElement("label", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: '3px',
        fontSize: '0.75rem',
        fontWeight: '600',
        color: '#6f6a72',
        minWidth: 0
      }
    }, L.dob, React.createElement("input", {
      value: f.dob || '',
      onChange: e => setBulkField(i, 'dob', e.target.value),
      type: "date",
      max: new Date().toISOString().slice(0, 10),
      style: {
        border: `1px solid ${!f.dob ? 'rgba(214,32,74,.4)' : 'rgba(180,18,58,.16)'}`,
        borderRadius: '9px',
        padding: '8px 11px',
        fontFamily: 'inherit',
        fontSize: '0.7812rem',
        outline: 'none',
        background: '#fff',
        color: '#1c1b22',
        minWidth: 0,
        width: '100%',
        boxSizing: 'border-box'
      }
    }))), f.status === 'idle' && React.createElement("button", {
      type: "button",
      onClick: () => removeBulk(i),
      "aria-label": t(`Remove ${f.fileName}`, `إزالة ${f.fileName}`),
      style: {
        width: '44px',
        height: '44px',
        borderRadius: '9px',
        border: 'none',
        cursor: 'pointer',
        background: 'rgba(214,32,74,.1)',
        color: '#b4123a',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.875rem'
      }
    }, "\u2715"));
  })), bulkUploading && React.createElement(React.Fragment, null, React.createElement("div", {
    style: {
      height: '6px',
      borderRadius: '99px',
      background: 'rgba(28,27,34,.08)',
      overflow: 'hidden',
      margin: '14px 0 8px'
    }
  }, React.createElement("div", {
    style: {
      height: '100%',
      borderRadius: '99px',
      transition: 'width .4s',
      width: `${bulkProgress}%`,
      background: 'linear-gradient(90deg,#d6204a,#6e0b2a)'
    }
  })), React.createElement("div", {
    style: {
      fontSize: '0.7812rem',
      color: '#6b6670',
      textAlign: 'center'
    }
  }, bulkStatus)), bulkErr && React.createElement("div", {
    className: "hf-note hf-note--err",
    role: "alert",
    style: {
      marginTop: '14px'
    }
  }, bulkErr), bulkFiles.length > 0 && React.createElement("div", {
    style: {
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap',
      marginTop: '16px'
    }
  }, React.createElement("button", {
    onClick: uploadAllBulk,
    disabled: bulkUploading,
    style: {
      padding: '13px 26px',
      borderRadius: '14px',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.875rem',
      fontWeight: '700',
      color: '#fff',
      background: 'linear-gradient(135deg,#d6204a,#6e0b2a)',
      boxShadow: '0 10px 22px rgba(110,11,42,.28)'
    }
  }, L.uploadAll), React.createElement("button", {
    onClick: () => {
      var _bulkInputRef$current3;
      return (_bulkInputRef$current3 = bulkInputRef.current) === null || _bulkInputRef$current3 === void 0 ? void 0 : _bulkInputRef$current3.click();
    },
    style: {
      padding: '12px 22px',
      borderRadius: '14px',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.875rem',
      fontWeight: '600',
      color: '#b4123a',
      background: 'rgba(214,32,74,.08)',
      border: '1px solid rgba(180,18,58,.2)'
    }
  }, L.addMore)), bulkDone && React.createElement("div", {
    style: {
      textAlign: 'center',
      padding: '30px 0',
      marginTop: '16px'
    }
  }, React.createElement("div", {
    style: {
      width: '56px',
      height: '56px',
      borderRadius: '50%',
      margin: '0 auto 14px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg,#1e8449,#14663a)'
    }
  }, React.createElement(Ic, {
    n: "Check",
    size: 26,
    color: "#fff"
  })), React.createElement("div", {
    style: {
      fontSize: '1.125rem',
      fontWeight: '800',
      color: '#1e8449',
      marginBottom: '6px'
    }
  }, L.doneTitle), React.createElement("div", {
    style: {
      fontSize: '0.8125rem',
      color: '#6b6670'
    }
  }, L.doneSub))), React.createElement("section", {
    id: "tracker",
    style: {
      padding: 'clamp(16px,3vw,32px) clamp(16px,4vw,48px) clamp(34px,4vw,56px)',
      scrollMarginTop: '90px'
    }
  }, React.createElement("div", {
    style: {
      maxWidth: '640px',
      margin: '0 auto',
      borderRadius: '24px',
      overflow: 'hidden',
      position: 'relative',
      background: 'linear-gradient(150deg,#2a0a18 0%,#5c0a24 50%,#3a0a18 100%)',
      boxShadow: '0 30px 70px -24px rgba(110,11,42,.5)'
    }
  }, React.createElement("div", {
    style: {
      position: 'absolute',
      top: '-80px',
      right: '-60px',
      width: '300px',
      height: '300px',
      borderRadius: '50%',
      background: 'radial-gradient(circle,rgba(214,32,74,.4),transparent 65%)',
      filter: 'blur(10px)',
      pointerEvents: 'none'
    }
  }), React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2,
      padding: 'clamp(24px,3vw,36px) clamp(20px,3vw,36px)',
      textAlign: 'center'
    }
  }, React.createElement("h2", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: 'clamp(1.375rem,2.8vw,1.75rem)',
      fontWeight: '600',
      color: '#fff',
      letterSpacing: '-.01em'
    }
  }, L.trackTitle), React.createElement("p", {
    style: {
      margin: '12px auto 0',
      maxWidth: '480px',
      fontSize: '0.875rem',
      color: 'rgba(255,255,255,.66)',
      lineHeight: '1.6'
    }
  }, L.trackSub), React.createElement("div", {
    style: {
      display: 'flex',
      gap: '10px',
      maxWidth: '460px',
      margin: '26px auto 0',
      flexWrap: 'wrap'
    }
  }, React.createElement("input", {
    value: trackInput,
    onInput: e => {
      setTrackInput(e.target.value.toUpperCase());
      setTrackErr('');
      setTrackNotFound(false);
    },
    onKeyDown: onTrackKey,
    "aria-label": t('Application reference ID', 'رقم مرجع الطلب'),
    placeholder: "CVDB-0123",
    maxLength: 12,
    style: {
      flex: '1',
      minWidth: '180px',
      border: '1px solid rgba(255,255,255,.18)',
      borderRadius: '14px',
      padding: '15px 18px',
      fontFamily: 'inherit',
      fontSize: '0.9375rem',
      fontWeight: '600',
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: '#fff',
      background: 'rgba(255,255,255,.08)',
      outline: 'none'
    }
  }), React.createElement("input", {
    value: trackName,
    onInput: e => setTrackName(e.target.value),
    onKeyDown: onTrackKey,
    "aria-label": t('Your first name', 'اسمك الأول'),
    placeholder: t('Your first name', 'اسمك الأول'),
    style: {
      flex: '1',
      minWidth: '130px',
      border: '1px solid rgba(255,255,255,.18)',
      borderRadius: '14px',
      padding: '15px 18px',
      fontFamily: 'inherit',
      fontSize: '0.875rem',
      color: '#fff',
      background: 'rgba(255,255,255,.08)',
      outline: 'none'
    }
  }), React.createElement("button", {
    className: "hf-track-btn",
    onClick: doTrack,
    style: {
      padding: '15px 28px',
      borderRadius: '14px',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      fontSize: '0.9062rem',
      fontWeight: '700',
      color: '#fff',
      background: 'linear-gradient(135deg,#d6204a,#9a0f33)',
      boxShadow: '0 10px 22px rgba(214,32,74,.4)',
      whiteSpace: 'nowrap',
      transition: 'transform .2s'
    }
  }, trackLoading ? '…' : L.trackBtn)), trackErr && React.createElement("div", {
    style: {
      color: '#ff8aa0',
      fontSize: '0.8438rem',
      marginTop: '14px'
    }
  }, trackErr), trackNotFound && React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,.7)',
      fontSize: '0.875rem',
      marginTop: '18px'
    }
  }, L.trackNotFound), trackResult && React.createElement("div", {
    style: {
      marginTop: '26px',
      textAlign: 'left',
      borderRadius: '20px',
      padding: '26px',
      background: 'rgba(255,255,255,.06)',
      border: '1px solid rgba(255,255,255,.1)'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      flexWrap: 'wrap',
      gap: '10px',
      marginBottom: '20px'
    }
  }, React.createElement("div", null, React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '1.125rem',
      fontWeight: '700'
    }
  }, trackResult.name), React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,.72)',
      fontSize: '0.8125rem',
      marginTop: '3px'
    }
  }, trackResult.id)), React.createElement("span", {
    style: statusBadgeStyle(trackResult.status)
  }, statusLabel(trackResult.status))), React.createElement("div", {
    "data-r": "trackgrid",
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '16px'
    }
  }, React.createElement("div", null, React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,.72)',
      fontSize: '0.75rem',
      marginBottom: '3px'
    }
  }, L.posWord), React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '0.8438rem',
      fontWeight: '600'
    }
  }, trackResult.position)), React.createElement("div", null, React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,.72)',
      fontSize: '0.75rem',
      marginBottom: '3px'
    }
  }, L.entityWord), React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '0.8438rem',
      fontWeight: '600'
    }
  }, trackResult.entity)), React.createElement("div", null, React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,.72)',
      fontSize: '0.75rem',
      marginBottom: '3px'
    }
  }, L.appliedOn), React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '0.8438rem',
      fontWeight: '600'
    }
  }, trackResult.submittedDate ? dmy(trackResult.submittedDate) : '—')), React.createElement("div", null, React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,.72)',
      fontSize: '0.75rem',
      marginBottom: '3px'
    }
  }, L.interviewDate), React.createElement("div", {
    style: {
      color: '#fff',
      fontSize: '0.8438rem',
      fontWeight: '600'
    }
  }, trackResult.interviewDate ? dmy(trackResult.interviewDate) : '—'))), React.createElement("div", {
    style: {
      marginTop: '22px',
      paddingTop: '18px',
      borderTop: '1px solid rgba(255,255,255,.1)'
    }
  }, React.createElement("div", {
    style: {
      color: 'rgba(255,255,255,.72)',
      fontSize: '0.75rem',
      marginBottom: '14px'
    }
  }, L.progressLabel), React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'flex-start'
    }
  }, timelineNodes.map((n, i) => React.createElement(React.Fragment, {
    key: i
  }, n.isDot && React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '7px',
      flex: '0 0 auto',
      width: '64px'
    }
  }, React.createElement("div", {
    style: {
      width: '30px',
      height: '30px',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '0.7812rem',
      fontWeight: '700',
      background: n.dotBg,
      color: n.dotColor
    }
  }, n.dotText), React.createElement("div", {
    style: {
      fontSize: '0.75rem',
      textAlign: 'center',
      lineHeight: '1.3',
      color: n.labelColor,
      fontWeight: n.labelWeight
    }
  }, n.labelText)), n.isLine && React.createElement("div", {
    style: {
      flex: '1',
      height: '2px',
      marginTop: '14px',
      borderRadius: '2px',
      background: n.lineBg
    }
  }))))))))), shown('show.news') && newsItems.length > 0 && React.createElement("section", {
    id: "blog",
    style: {
      position: 'relative',
      overflow: 'hidden',
      background: 'linear-gradient(135deg,#1a0a12 0%,#2a0d1e 40%,#1c0b16 100%)',
      padding: 'clamp(50px,6vw,80px) clamp(16px,4vw,48px)',
      scrollMarginTop: '90px'
    }
  }, React.createElement("div", {
    style: {
      position: 'absolute',
      top: '-20%',
      right: '-10%',
      width: '55vw',
      height: '55vw',
      maxWidth: 500,
      maxHeight: 500,
      borderRadius: '50%',
      background: 'radial-gradient(circle,rgba(180,18,58,.24),transparent 65%)',
      filter: 'blur(30px)',
      animation: 'hf-drift 26s ease-in-out infinite reverse',
      pointerEvents: 'none'
    }
  }), React.createElement("div", {
    style: {
      position: 'absolute',
      bottom: '-15%',
      left: '-5%',
      width: '45vw',
      height: '45vw',
      maxWidth: 400,
      maxHeight: 400,
      borderRadius: '50%',
      background: 'radial-gradient(circle,rgba(110,11,42,.2),transparent 66%)',
      filter: 'blur(26px)',
      animation: 'hf-drift 32s ease-in-out infinite',
      pointerEvents: 'none'
    }
  }), React.createElement("div", {
    style: {
      maxWidth: '1100px',
      margin: '0 auto',
      position: 'relative',
      zIndex: 1
    }
  }, React.createElement("div", {
    style: {
      textAlign: 'center',
      marginBottom: '40px'
    }
  }, React.createElement("h2", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: 'clamp(1.75rem,4vw,2.375rem)',
      fontWeight: '700',
      color: '#fff',
      margin: '0 0 12px'
    }
  }, t('News & Insights', 'أخبار ورؤى')), React.createElement("p", {
    style: {
      fontSize: '0.875rem',
      color: 'rgba(255,255,255,.6)',
      margin: 0
    }
  }, t('Updates from HiFive Holdings — our growth, our people, our community.', 'تحديثات من هايفايف هولدينجز.'))), React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))',
      gap: '24px'
    }
  }, newsItems.map((post, i) => React.createElement("div", {
    key: i,
    style: {
      borderRadius: '18px',
      overflow: 'hidden',
      border: '1px solid rgba(28,27,34,.07)',
      background: '#faf9f8',
      transition: 'transform .2s,box-shadow .2s'
    },
    onMouseEnter: e => {
      e.currentTarget.style.transform = 'translateY(-4px)';
      e.currentTarget.style.boxShadow = '0 16px 40px rgba(110,11,42,.1)';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.boxShadow = 'none';
    }
  }, post.imageUrl ? React.createElement("div", {
    style: {
      height: '150px',
      overflow: 'hidden'
    }
  }, React.createElement("img", {
    src: post.imageUrl,
    alt: "",
    loading: "lazy",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  })) : React.createElement("div", {
    style: {
      height: '6px',
      background: 'linear-gradient(90deg,#d6204a,#6e0b2a)'
    }
  }), React.createElement("div", {
    style: {
      padding: '22px 24px'
    }
  }, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '12px'
    }
  }, React.createElement("span", {
    style: {
      padding: '3px 10px',
      borderRadius: '99px',
      background: 'rgba(180,18,58,.1)',
      color: '#b4123a',
      fontSize: '0.75rem',
      fontWeight: '700'
    }
  }, post.tag), React.createElement("span", {
    style: {
      fontSize: '0.75rem',
      color: '#6f6a72'
    }
  }, post.date)), React.createElement("h3", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: '1.0625rem',
      fontWeight: '700',
      color: '#1c1b22',
      lineHeight: '1.4',
      marginBottom: '10px'
    }
  }, post.title), React.createElement("p", {
    style: {
      fontSize: '0.8125rem',
      color: '#6b6670',
      lineHeight: '1.7',
      margin: '0 0 14px',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden',
      whiteSpace: 'pre-line'
    }
  }, post.body), React.createElement("button", {
    onClick: () => setNewsModal(post),
    style: {
      fontSize: '0.75rem',
      fontWeight: '700',
      color: '#b4123a',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontFamily: 'inherit',
      padding: 0,
      display: 'flex',
      alignItems: 'center',
      gap: '5px'
    }
  }, "\u2192 ", t('Read more', 'اقرأ المزيد'))))))))), React.createElement("footer", {
    style: {
      marginTop: '30px',
      padding: '40px clamp(16px,4vw,48px) 24px',
      background: 'linear-gradient(160deg,#23202b,#1a0a12)',
      textAlign: 'center'
    }
  }, React.createElement("img", {
    src: "https://hifive-id.sinusuresh.workers.dev/logos/HiFive%20Holdings/lockup",
    onError: e => {
      if (e.target.src.indexOf('/logo.png') < 0) e.target.src = '/logo.png';
    },
    alt: "HiFive Holdings",
    style: {
      height: '46px',
      width: 'auto',
      margin: '0 auto 14px',
      display: 'block',
      filter: 'brightness(0) invert(1)',
      opacity: '0.92'
    }
  }), React.createElement("div", {
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: '1.125rem',
      color: '#fff',
      fontWeight: '600',
      letterSpacing: '.02em',
      marginBottom: '10px'
    }
  }, "HiFive Holdings"), React.createElement("p", {
    style: {
      fontSize: '0.8125rem',
      color: 'rgba(255,255,255,.72)',
      lineHeight: '1.7'
    }
  }, "Abu Dhabi, UAE", React.createElement("br", null), React.createElement("a", {
    href: "mailto:career@hifiveholdings.ae",
    style: {
      color: 'rgba(255,255,255,.78)',
      textDecoration: 'none'
    }
  }, "career@hifiveholdings.ae"), " \xA0\xB7\xA0 ", L.footerNote), React.createElement("div", {
    style: {
      borderTop: '1px solid rgba(255,255,255,.08)',
      marginTop: '24px',
      paddingTop: '20px',
      maxWidth: '720px',
      margin: '24px auto 0'
    }
  }, React.createElement("p", {
    style: {
      fontSize: '0.75rem',
      color: 'rgba(255,255,255,.35)',
      lineHeight: '1.7',
      margin: 0
    }
  }, t('HiFive Holdings LLC and its subsidiaries are equal opportunity employers. All applications are treated with strict confidentiality. By submitting your CV, you consent to the processing of your personal data for recruitment purposes in accordance with UAE Federal Decree-Law No. 45 of 2021 on Personal Data Protection.', 'تتكافأ فرص العمل لدى هايفايف هولدينجز ذ.م.م. وشركاتها التابعة. تُعامَل جميع الطلبات بسرية تامة. بتقديم سيرتك الذاتية، توافق على معالجة بياناتك الشخصية لأغراض التوظيف وفقاً للمرسوم بقانون اتحادي رقم 45 لسنة 2021 بشأن حماية البيانات الشخصية.'))), React.createElement("nav", {
    className: "cr-legal",
    "aria-label": t('Legal', 'قانوني')
  }, React.createElement("p", {
    className: "cr-legal__copy"
  }, "\xA9 ", new Date().getFullYear(), " ", t('HiFive Holdings LLC', 'هايفايف هولدينجز ذ.م.م.'), React.createElement("span", {
    className: "cr-legal__dot cr-legal__dot--wide",
    "aria-hidden": "true"
  }, "\xB7")), React.createElement("ul", {
    className: "cr-legal__links"
  }, [['applicants', t('Privacy notice', 'إشعار الخصوصية')], ['disclaimer', t('Disclaimer', 'إخلاء المسؤولية')], ['copyright', t('Copyright', 'حقوق النشر')]].map((_ref7, i, all) => {
    let [k, l] = _ref7;
    return React.createElement("li", {
      key: k,
      className: "cr-legal__item"
    }, React.createElement("a", {
      href: LEGAL + k,
      target: "_blank",
      rel: "noopener noreferrer"
    }, l, React.createElement("span", {
      className: "cr-sr"
    }, " ", t('(opens in a new tab)', '(يفتح في علامة تبويب جديدة)'))), i < all.length - 1 && React.createElement("span", {
      className: "cr-legal__dot",
      "aria-hidden": "true"
    }, "\xB7"));
  }))))), newsModal && React.createElement("div", {
    onMouseDown: e => {
      newsDown.current = e.target === e.currentTarget;
    },
    onClick: e => {
      if (e.target === e.currentTarget && newsDown.current) {
        newsDown.current = false;
        setNewsModal(null);
      }
    },
    onKeyDown: e => {
      if (e.key === 'Escape') setNewsModal(null);
    },
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 200,
      background: 'rgba(28,27,34,.55)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }
  }, React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    "aria-labelledby": "hf-news-title",
    onClick: e => e.stopPropagation(),
    style: {
      background: '#fff',
      borderRadius: '24px',
      width: '100%',
      maxWidth: '660px',
      maxHeight: '82vh',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 30px 80px rgba(28,27,34,.3)'
    }
  }, React.createElement("div", {
    style: {
      padding: '22px 26px',
      borderBottom: '1px solid rgba(28,27,34,.08)',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: '16px',
      flexShrink: 0
    }
  }, React.createElement("div", null, React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      marginBottom: '8px'
    }
  }, React.createElement("span", {
    style: {
      padding: '3px 10px',
      borderRadius: '99px',
      background: 'rgba(180,18,58,.1)',
      color: '#b4123a',
      fontSize: '0.75rem',
      fontWeight: '700'
    }
  }, newsModal.tag), React.createElement("span", {
    style: {
      fontSize: '0.75rem',
      color: '#6f6a72'
    }
  }, newsModal.date)), React.createElement("h3", {
    id: "hf-news-title",
    style: {
      fontFamily: "'Playfair Display',serif",
      fontSize: '1.25rem',
      fontWeight: '700',
      color: '#23202b',
      margin: 0,
      lineHeight: '1.3'
    }
  }, newsModal.title)), React.createElement("button", {
    autoFocus: true,
    "aria-label": t('Close', 'إغلاق'),
    onClick: () => setNewsModal(null),
    style: {
      width: '44px',
      height: '44px',
      borderRadius: '50%',
      border: 'none',
      background: 'rgba(28,27,34,.06)',
      cursor: 'pointer',
      fontSize: '1rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#6b6670',
      flexShrink: 0
    }
  }, "\u2715")), newsModal.imageUrl && React.createElement("div", {
    style: {
      height: '200px',
      overflow: 'hidden',
      flexShrink: 0
    }
  }, React.createElement("img", {
    src: newsModal.imageUrl,
    alt: newsModal.title,
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover'
    }
  })), React.createElement("div", {
    style: {
      padding: '22px 26px',
      overflowY: 'auto',
      fontSize: '0.875rem',
      lineHeight: '1.85',
      color: '#3a3540',
      flexGrow: 1,
      whiteSpace: 'pre-line'
    }
  }, newsModal.body), React.createElement("div", {
    style: {
      padding: '14px 26px',
      borderTop: '1px solid rgba(28,27,34,.08)',
      flexShrink: 0
    }
  }, React.createElement("button", {
    onClick: () => setNewsModal(null),
    style: {
      padding: '10px 20px',
      borderRadius: '12px',
      border: '1px solid rgba(28,27,34,.12)',
      background: '#f3eee8',
      color: '#6b6670',
      fontFamily: 'inherit',
      fontSize: '0.8438rem',
      fontWeight: '600',
      cursor: 'pointer'
    }
  }, t('Close', 'إغلاق'))))), showBackTop && React.createElement("button", {
    onClick: () => window.scrollTo({
      top: 0,
      behavior: 'smooth'
    }),
    className: "hf-btt-btn",
    style: {
      position: 'fixed',
      bottom: 'clamp(80px,12vw,100px)',
      right: 'clamp(16px,3vw,28px)',
      zIndex: 80
    }
  }, React.createElement(Ic, {
    n: "ArrowUp",
    size: 16,
    color: "white",
    className: "arrow"
  }), React.createElement("span", {
    className: "hf-btt-text"
  }, "Back to top")));
}
ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(CareersPage, null));
