import { useState, useEffect, useRef, useCallback } from "react";

// ── DESIGN TOKENS ─────────────────────────────────────────────────
const C = {
  bg: "#FAFAF9",
  bg2: "#F3F4F6",
  card: "#FFFFFF",
  bd: "rgba(0,0,0,0.07)",
  bd2: "rgba(0,0,0,0.12)",
  green: "#059669",
  green2: "#047857",
  greenL: "#D1FAE5",
  orange: "#F97316",
  orangeL: "#FFF7ED",
  red: "#EF4444",
  tx: "#111827",
  mu: "#6B7280",
  mu2: "#9CA3AF",
  gold: "#F59E0B",
  white: "#FFFFFF",
};

const fmt = n => Math.round(n).toLocaleString("fr-FR");
const LS = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

// ── PRODUITS CATALOGUE ────────────────────────────────────────────
const CATEGORIES = [
  { id: "all", label: "Tout", icon: "🛍️" },
  { id: "elec", label: "Électronique", icon: "📱" },
  { id: "mode", label: "Mode", icon: "👗" },
  { id: "maison", label: "Maison", icon: "🏠" },
  { id: "beaute", label: "Beauté", icon: "💄" },
  { id: "sport", label: "Sport", icon: "⚽" },
  { id: "enfant", label: "Enfants", icon: "🧸" },
];

const PRODUITS = [
  { id:1, nom:"Écouteurs Bluetooth TWS", cat:"elec", prix:8500, jumia:5500, img:"🎧", note:4.5, avis:128, badge:"Populaire", desc:"Son stéréo HD, autonomie 24h, étanche IPX5. Compatible iPhone & Android." },
  { id:2, nom:"Montre connectée Sport", cat:"elec", prix:15000, jumia:10000, img:"⌚", note:4.3, avis:89, badge:"Nouveau", desc:"Fréquence cardiaque, podomètre, notifications, 7 jours d'autonomie." },
  { id:3, nom:"Chargeur rapide 65W USB-C", cat:"elec", prix:6000, jumia:3800, img:"🔌", note:4.7, avis:203, badge:"Meilleure vente", desc:"Charge rapide universelle. Compatible Samsung, iPhone, Tecno, Infinix." },
  { id:4, nom:"Powerbank 20000mAh", cat:"elec", prix:12000, jumia:8000, img:"🔋", note:4.4, avis:156, badge:null, desc:"2 ports USB + USB-C. Charge votre téléphone 4 fois. LED indicateur." },
  { id:5, nom:"Casque sans fil ANC", cat:"elec", prix:25000, jumia:18000, img:"🎵", note:4.6, avis:67, badge:"Premium", desc:"Réduction de bruit active, 30h d'autonomie, pliable, avec étui." },
  { id:6, nom:"Robe Wax Moderne", cat:"mode", prix:9500, jumia:6000, img:"👗", note:4.8, avis:234, badge:"Populaire", desc:"Tissu wax 100% coton. Disponible en plusieurs tailles et coloris." },
  { id:7, nom:"Baskets Homme Running", cat:"mode", prix:18000, jumia:12000, img:"👟", note:4.2, avis:98, badge:null, desc:"Semelle amortissante, respirante, tailles 39-46." },
  { id:8, nom:"Sac à main Femme Cuir", cat:"mode", prix:14000, jumia:9000, img:"👜", note:4.5, avis:145, badge:"Tendance", desc:"Cuir synthétique premium, plusieurs compartiments, bandoulière réglable." },
  { id:9, nom:"Ensemble Pyjama Satin", cat:"mode", prix:7500, jumia:4500, img:"🩱", note:4.3, avis:78, badge:null, desc:"Tissu satin doux, disponible en 5 couleurs, tailles S à XXL." },
  { id:10, nom:"Ventilateur de Table USB", cat:"maison", prix:5500, jumia:3200, img:"🌀", note:4.4, avis:189, badge:"Meilleure vente", desc:"3 vitesses, silencieux, 360° rotation, alimentation USB." },
  { id:11, nom:"Bouilloire Électrique 1.8L", cat:"maison", prix:8000, jumia:5000, img:"🫖", note:4.6, avis:112, badge:null, desc:"Ébullition rapide 3 minutes, arrêt automatique, acier inoxydable." },
  { id:12, nom:"Mixeur Blender 2L", cat:"maison", prix:16000, jumia:11000, img:"🥤", note:4.3, avis:76, badge:null, desc:"6 vitesses + pulse, lames en acier inox, lave-vaisselle safe." },
  { id:13, nom:"Lampe LED Solaire", cat:"maison", prix:4500, jumia:2800, img:"💡", note:4.7, avis:267, badge:"Populaire", desc:"Éclairage solaire extérieur/intérieur. Autonomie 8h. Étanche." },
  { id:14, nom:"Crème éclaircissante Visage", cat:"beaute", prix:5000, jumia:3000, img:"✨", note:4.4, avis:312, badge:"Populaire", desc:"Soin hydratant quotidien. Résultats visibles en 2 semaines. SPF15." },
  { id:15, nom:"Perruque Lisse Naturelle", cat:"beaute", prix:22000, jumia:15000, img:"💆", note:4.5, avis:189, badge:"Tendance", desc:"Cheveux synthétiques premium, 26 pouces, avec filet de protection." },
  { id:16, nom:"Kit Maquillage Complet", cat:"beaute", prix:12000, jumia:7500, img:"💄", note:4.2, avis:98, badge:null, desc:"16 pièces : fond de teint, fard, mascara, rouge à lèvres, pinceaux." },
  { id:17, nom:"Tapis de Yoga Épais", cat:"sport", prix:8500, jumia:5500, img:"🧘", note:4.6, avis:143, badge:null, desc:"6mm d'épaisseur, antidérapant, avec sangle de transport." },
  { id:18, nom:"Haltères Réglables 10kg", cat:"sport", prix:18000, jumia:12000, img:"🏋️", note:4.4, avis:67, badge:null, desc:"Set 2 haltères réglables de 1 à 10kg. Revêtement caoutchouc." },
  { id:19, nom:"Vélo Stationnaire", cat:"sport", prix:75000, jumia:55000, img:"🚴", note:4.3, avis:34, badge:"Premium", desc:"8 niveaux de résistance, écran LCD, siège ajustable, silencieux." },
  { id:20, nom:"Poupée Interactive Parlante", cat:"enfant", prix:8000, jumia:5000, img:"🧸", note:4.7, avis:201, badge:"Populaire", desc:"Parle français, chante, rit. Piles incluses. Dès 3 ans." },
  { id:21, nom:"Vélo Enfant 16 pouces", cat:"enfant", prix:35000, jumia:25000, img:"🚲", note:4.5, avis:88, badge:null, desc:"Avec roulettes stabilisatrices, frein, sonnette. Pour 4-8 ans." },
  { id:22, nom:"Tablette Enfant Éducative", cat:"enfant", prix:28000, jumia:20000, img:"📟", note:4.4, avis:134, badge:"Nouveau", desc:"Écran 7 pouces, applications éducatives préinstallées, coque robuste." },
  { id:23, nom:"Smartphone Tecno Spark", cat:"elec", prix:65000, jumia:45000, img:"📱", note:4.3, avis:445, badge:"Meilleure vente", desc:"6.6 pouces, 4GB RAM, 128GB, double SIM, batterie 5000mAh." },
  { id:24, nom:"Fer à Repasser Vapeur", cat:"maison", prix:9000, jumia:6000, img:"🧺", note:4.5, avis:167, badge:null, desc:"2400W, semelle anti-adhésive, réservoir 300ml, départ vapeur." },
];

// ── PANIER STORE ─────────────────────────────────────────────────
const CART = {
  items: LS.get("mm_cart", []),
  listeners: [],
  add(prod) {
    const ex = this.items.find(i => i.id === prod.id);
    if (ex) ex.qty = (ex.qty || 1) + 1;
    else this.items.push({ ...prod, qty: 1 });
    LS.set("mm_cart", this.items);
    this.notify();
  },
  remove(id) {
    this.items = this.items.filter(i => i.id !== id);
    LS.set("mm_cart", this.items);
    this.notify();
  },
  updateQty(id, qty) {
    if (qty < 1) { this.remove(id); return; }
    const item = this.items.find(i => i.id === id);
    if (item) item.qty = qty;
    LS.set("mm_cart", this.items);
    this.notify();
  },
  clear() { this.items = []; LS.set("mm_cart", []); this.notify(); },
  total() { return this.items.reduce((s, i) => s + i.prix * (i.qty || 1), 0); },
  count() { return this.items.reduce((s, i) => s + (i.qty || 1), 0); },
  subscribe(fn) { this.listeners.push(fn); return () => { this.listeners = this.listeners.filter(l => l !== fn); }; },
  notify() { this.listeners.forEach(fn => fn([...this.items])); },
};

// ── TOAST ─────────────────────────────────────────────────────────
function useToast() {
  const [items, setItems] = useState([]);
  const add = useCallback((msg, type = "ok") => {
    const id = Date.now() + Math.random();
    setItems(p => [...p, { id, msg, type }]);
    setTimeout(() => setItems(p => p.filter(x => x.id !== id)), 3000);
  }, []);
  return { items, add };
}
function Toasts({ items }) {
  return (
    <div style={{ position: "fixed", bottom: 80, left: "50%", transform: "translateX(-50%)", zIndex: 999, display: "flex", flexDirection: "column", gap: 8, alignItems: "center", pointerEvents: "none" }}>
      {items.map(t => (
        <div key={t.id} style={{ background: t.type === "ok" ? C.green : C.red, color: "#fff", padding: "10px 22px", borderRadius: 100, fontWeight: 700, fontSize: ".82rem", boxShadow: "0 8px 32px rgba(0,0,0,.2)", animation: "slideUp .3s ease" }}>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

// ── ÉTOILES ───────────────────────────────────────────────────────
function Stars({ note }) {
  return (
    <span style={{ color: C.gold, fontSize: ".8rem" }}>
      {"★".repeat(Math.floor(note))}{"☆".repeat(5 - Math.floor(note))}
    </span>
  );
}

// ── CARTE PRODUIT ─────────────────────────────────────────────────
function ProdCard({ prod, onAdd, onClick }) {
  const [hov, setHov] = useState(false);
  const marge = Math.round(((prod.prix - prod.jumia) / prod.jumia) * 100);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: C.card, borderRadius: 16,
        border: `1.5px solid ${hov ? C.green + "55" : C.bd}`,
        overflow: "hidden", cursor: "pointer",
        transition: "all .22s",
        transform: hov ? "translateY(-4px)" : "none",
        boxShadow: hov ? `0 12px 40px rgba(5,150,105,.12)` : "0 2px 8px rgba(0,0,0,.06)",
      }}
    >
      {/* Image */}
      <div onClick={onClick} style={{ background: `linear-gradient(135deg,${C.greenL},${C.orangeL})`, padding: "28px 20px", textAlign: "center", fontSize: "3.5rem", position: "relative" }}>
        {prod.img}
        {prod.badge && (
          <div style={{ position: "absolute", top: 10, left: 10, background: prod.badge === "Premium" ? C.gold : prod.badge === "Nouveau" ? C.orange : C.green, color: "#fff", fontSize: ".6rem", fontWeight: 800, padding: "3px 9px", borderRadius: 100, letterSpacing: ".5px" }}>
            {prod.badge}
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: "14px 14px 12px" }}>
        <div onClick={onClick} style={{ fontWeight: 700, color: C.tx, fontSize: ".88rem", marginBottom: 4, lineHeight: 1.3 }}>{prod.nom}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
          <Stars note={prod.note} />
          <span style={{ fontSize: ".7rem", color: C.mu2 }}>({prod.avis})</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 800, color: C.tx, fontSize: "1.05rem" }}>{fmt(prod.prix)} F</div>
            <div style={{ fontSize: ".68rem", color: C.green, fontWeight: 600 }}>Livraison CI incluse</div>
          </div>
          <button
            onClick={e => { e.stopPropagation(); onAdd(prod); }}
            style={{ background: C.green, color: "#fff", border: "none", borderRadius: 10, padding: "9px 14px", fontWeight: 700, fontSize: ".78rem", cursor: "pointer", fontFamily: "inherit", transition: "all .15s", boxShadow: `0 4px 12px ${C.green}40` }}
            onMouseEnter={e => e.currentTarget.style.background = C.green2}
            onMouseLeave={e => e.currentTarget.style.background = C.green}
          >
            + Panier
          </button>
        </div>
      </div>
    </div>
  );
}

// ── MODAL PRODUIT ─────────────────────────────────────────────────
function ProdModal({ prod, onClose, onAdd }) {
  if (!prod) return null;
  const livraison = Math.round(prod.prix * 0.05);
  const total = prod.prix + livraison;

  return (
    <div onClick={e => e.target === e.currentTarget && onClose()} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 500, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, backdropFilter: "blur(8px)" }}>
      <div style={{ background: C.card, borderRadius: 22, maxWidth: 460, width: "100%", overflow: "hidden", animation: "pop .3s ease", boxShadow: "0 30px 80px rgba(0,0,0,.2)" }}>
        {/* Image */}
        <div style={{ background: `linear-gradient(135deg,${C.greenL},${C.orangeL})`, padding: "40px", textAlign: "center", fontSize: "5rem", position: "relative" }}>
          {prod.img}
          <button onClick={onClose} style={{ position: "absolute", top: 14, right: 14, background: "rgba(0,0,0,.1)", border: "none", borderRadius: "50%", width: 32, height: 32, cursor: "pointer", fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
          {prod.badge && (
            <div style={{ position: "absolute", top: 14, left: 14, background: prod.badge === "Premium" ? C.gold : C.green, color: "#fff", fontSize: ".65rem", fontWeight: 800, padding: "4px 10px", borderRadius: 100 }}>{prod.badge}</div>
          )}
        </div>

        <div style={{ padding: "20px 22px 22px" }}>
          <h2 style={{ fontWeight: 800, color: C.tx, fontSize: "1.1rem", marginBottom: 8 }}>{prod.nom}</h2>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <Stars note={prod.note} />
            <span style={{ fontSize: ".75rem", color: C.mu }}>{prod.note}/5 · {prod.avis} avis</span>
          </div>
          <p style={{ fontSize: ".83rem", color: C.mu, lineHeight: 1.7, marginBottom: 16 }}>{prod.desc}</p>

          {/* Prix détail */}
          <div style={{ background: C.bg2, borderRadius: 12, padding: "12px 16px", marginBottom: 16 }}>
            {[
              ["Prix produit", fmt(prod.prix) + " FCFA"],
              ["Livraison CI", fmt(livraison) + " FCFA"],
              ["Total", fmt(total) + " FCFA"],
            ].map(([l, v], i, a) => (
              <div key={l} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: i < a.length - 1 ? `1px solid ${C.bd}` : "none", fontSize: ".82rem", fontWeight: l === "Total" ? 800 : 400 }}>
                <span style={{ color: l === "Total" ? C.tx : C.mu }}>{l}</span>
                <strong style={{ color: l === "Total" ? C.green : C.tx }}>{v}</strong>
              </div>
            ))}
          </div>

          <button onClick={() => { onAdd(prod); onClose(); }}
            style={{ width: "100%", padding: "14px", background: C.green, color: "#fff", border: "none", borderRadius: 12, fontWeight: 800, fontSize: ".95rem", cursor: "pointer", fontFamily: "inherit", boxShadow: `0 4px 20px ${C.green}40` }}>
            Ajouter au panier
          </button>
        </div>
      </div>
    </div>
  );
}

// ── MODAL PAIEMENT ────────────────────────────────────────────────
function PayModal({ items, total, waNum, onClose, onSuccess }) {
  const livraison = Math.round(total * 0.05);
  const grandTotal = total + livraison;
  const [nom, setNom] = useState("");
  const [tel, setTel] = useState("");
  const [adresse, setAdresse] = useState("");
  const [step, setStep] = useState("form");

  const INP = { width: "100%", background: C.bg2, border: `1.5px solid ${C.bd2}`, color: C.tx, padding: "11px 14px", borderRadius: 10, fontFamily: "inherit", fontSize: ".87rem", outline: "none", marginBottom: 10 };

  const envoyer = () => {
    if (!nom || !tel || !adresse) return;
    const msg =
      "🛍️ *Nouvelle commande MyMarket*\n\n" +
      "*Client :* " + nom + "\n" +
      "*Téléphone :* " + tel + "\n" +
      "*Adresse :* " + adresse + "\n\n" +
      "*Produits commandés :*\n" +
      items.map(i => `• ${i.nom} x${i.qty || 1} — ${fmt(i.prix * (i.qty || 1))} FCFA`).join("\n") + "\n\n" +
      "*Sous-total :* " + fmt(total) + " FCFA\n" +
      "*Livraison :* " + fmt(livraison) + " FCFA\n" +
      "*Total à payer :* " + fmt(grandTotal) + " FCFA\n\n" +
      "💳 Je vais effectuer le paiement sur votre Wave/Orange Money.";

    window.open("https://wa.me/" + (waNum || "").replace(/\s/g, "") + "?text=" + encodeURIComponent(msg), "_blank");
    setStep("done");
    onSuccess();
  };

  return (
    <div onClick={e => e.target === e.currentTarget && step !== "done" && onClose()} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 600, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, backdropFilter: "blur(8px)" }}>
      <div style={{ background: C.card, borderRadius: 22, maxWidth: 460, width: "100%", overflow: "hidden", animation: "pop .3s ease", maxHeight: "90vh", overflowY: "auto" }}>
        <div style={{ padding: "18px 22px", borderBottom: `1px solid ${C.bd}`, display: "flex", justifyContent: "space-between", alignItems: "center", background: `linear-gradient(135deg,${C.green}10,transparent)` }}>
          <span style={{ fontWeight: 800, fontSize: "1rem", color: C.tx }}>{step === "done" ? "🎉 Commande envoyée !" : "Finaliser ma commande"}</span>
          {step !== "done" && <button onClick={onClose} style={{ background: C.bg2, border: "none", borderRadius: "50%", width: 30, height: 30, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>}
        </div>

        <div style={{ padding: 22 }}>
          {step === "form" && <>
            {/* Récap */}
            <div style={{ background: C.bg2, borderRadius: 12, padding: "12px 16px", marginBottom: 16 }}>
              <div style={{ fontSize: ".6rem", fontWeight: 700, color: C.mu2, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>Votre commande ({items.length} article{items.length > 1 ? "s" : ""})</div>
              {items.map(i => (
                <div key={i.id} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0", fontSize: ".8rem", borderBottom: `1px solid ${C.bd}` }}>
                  <span style={{ color: C.mu }}>{i.img} {i.nom} x{i.qty || 1}</span>
                  <strong style={{ color: C.tx }}>{fmt(i.prix * (i.qty || 1))} F</strong>
                </div>
              ))}
              <div style={{ display: "flex", justifyContent: "space-between", padding: "6px 0 0", fontSize: ".88rem", fontWeight: 800 }}>
                <span style={{ color: C.tx }}>Total à payer</span>
                <strong style={{ color: C.green }}>{fmt(grandTotal)} FCFA</strong>
              </div>
            </div>

            {/* Infos livraison */}
            <div style={{ fontSize: ".75rem", color: C.mu2, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, marginBottom: 10 }}>Vos informations</div>
            <input style={INP} placeholder="Votre nom complet *" value={nom} onChange={e => setNom(e.target.value)} />
            <input style={INP} type="tel" placeholder="Votre numéro de téléphone *" value={tel} onChange={e => setTel(e.target.value)} />
            <textarea style={{ ...INP, minHeight: 70, resize: "none" }} placeholder="Votre adresse de livraison complète (commune, quartier, repère) *" value={adresse} onChange={e => setAdresse(e.target.value)} />

            {/* Instructions paiement */}
            <div style={{ background: `${C.green}08`, border: `1px solid ${C.green}25`, borderRadius: 12, padding: "14px 16px", marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: C.green, marginBottom: 8, fontSize: ".88rem" }}>💳 Comment payer</div>
              {[
                ["1", "Cliquez le bouton WhatsApp ci-dessous"],
                ["2", "Envoyez votre paiement sur notre Wave/Orange Money"],
                ["3", "Joignez votre reçu dans le même message"],
                ["4", "Livraison sous 24-72h en CI"],
              ].map(([n, t]) => (
                <div key={n} style={{ display: "flex", gap: 10, marginBottom: 6, alignItems: "center" }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: `${C.green}20`, color: C.green, fontSize: ".65rem", fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</div>
                  <span style={{ fontSize: ".78rem", color: C.mu }}>{t}</span>
                </div>
              ))}
            </div>

            <button
              onClick={envoyer}
              disabled={!nom || !tel || !adresse}
              style={{ width: "100%", padding: "14px", background: !nom || !tel || !adresse ? C.mu2 : "#25D366", color: "#fff", border: "none", borderRadius: 12, fontWeight: 800, fontSize: ".95rem", cursor: !nom || !tel || !adresse ? "not-allowed" : "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: !nom || !tel || !adresse ? "none" : "0 4px 20px rgba(37,211,102,.4)" }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              Commander via WhatsApp
            </button>
          </>}

          {step === "done" && (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: "4rem", marginBottom: 16 }}>🎉</div>
              <div style={{ fontWeight: 800, color: C.green, fontSize: "1.1rem", marginBottom: 10 }}>Commande envoyée !</div>
              <div style={{ fontSize: ".85rem", color: C.mu, lineHeight: 1.75, marginBottom: 20 }}>
                Votre commande a été envoyée sur WhatsApp. Envoyez votre reçu de paiement pour confirmer. Livraison sous <strong>24 à 72h</strong> partout en CI.
              </div>
              <button onClick={onClose} style={{ width: "100%", padding: 13, background: C.green, color: "#fff", border: "none", borderRadius: 12, fontWeight: 800, fontSize: ".9rem", cursor: "pointer", fontFamily: "inherit" }}>
                Continuer mes achats
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── ADMIN ─────────────────────────────────────────────────────────
function Admin({ onClose }) {
  const [waNum, setWaNum] = useState(() => LS.get("mm_wa", ""));
  const [saved, setSaved] = useState(false);
  const save = () => { LS.set("mm_wa", waNum); setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div onClick={e => e.target === e.currentTarget && onClose()} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 700, display: "flex", alignItems: "center", justifyContent: "center", padding: 16, backdropFilter: "blur(8px)" }}>
      <div style={{ background: C.card, borderRadius: 22, maxWidth: 420, width: "100%", overflow: "hidden", animation: "pop .3s ease" }}>
        <div style={{ padding: "18px 22px", borderBottom: `1px solid ${C.bd}`, display: "flex", justifyContent: "space-between", alignItems: "center", background: `linear-gradient(135deg,${C.green}10,transparent)` }}>
          <span style={{ fontWeight: 800, fontSize: "1rem", color: C.tx }}>🔐 Admin MyMarket</span>
          <button onClick={onClose} style={{ background: C.bg2, border: "none", borderRadius: "50%", width: 30, height: 30, cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ padding: 22 }}>
          <div style={{ fontSize: ".75rem", fontWeight: 700, color: C.mu2, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Votre numéro WhatsApp</div>
          <input
            style={{ width: "100%", background: C.bg2, border: `1.5px solid ${C.bd2}`, color: C.tx, padding: "11px 14px", borderRadius: 10, fontFamily: "inherit", fontSize: ".87rem", outline: "none", marginBottom: 12 }}
            placeholder="+225 07 XX XX XX XX"
            value={waNum}
            onChange={e => setWaNum(e.target.value)}
          />
          <div style={{ fontSize: ".75rem", color: C.mu, marginBottom: 16, lineHeight: 1.7 }}>
            Ce numéro recevra toutes les commandes clients via WhatsApp. Configurez-le avant de lancer vos ventes.
          </div>
          <button onClick={save} style={{ width: "100%", padding: 13, background: saved ? C.green : `linear-gradient(135deg,${C.green},${C.green2})`, color: "#fff", border: "none", borderRadius: 12, fontWeight: 800, fontSize: ".9rem", cursor: "pointer", fontFamily: "inherit", transition: "all .2s" }}>
            {saved ? "✓ Sauvegardé !" : "Sauvegarder"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── APP PRINCIPALE ────────────────────────────────────────────────
export default function App() {
  const [cat, setCat] = useState("all");
  const [search, setSearch] = useState("");
  const [cartItems, setCartItems] = useState([...CART.items]);
  const [cartOpen, setCartOpen] = useState(false);
  const [payOpen, setPayOpen] = useState(false);
  const [selProd, setSelProd] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminClicks, setAdminClicks] = useState(0);
  const [waNum, setWaNum] = useState(() => LS.get("mm_wa", ""));
  const { items: toasts, add: toast } = useToast();

  useEffect(() => {
    const unsub = CART.subscribe(setCartItems);
    return unsub;
  }, []);

  // Rafraîchir waNum
  useEffect(() => {
    if (adminOpen === false) setWaNum(LS.get("mm_wa", ""));
  }, [adminOpen]);

  const addToCart = (prod) => {
    CART.add(prod);
    toast("✓ " + prod.nom + " ajouté au panier", "ok");
  };

  const filtered = PRODUITS.filter(p => {
    const matchCat = cat === "all" || p.cat === cat;
    const matchSearch = !search || p.nom.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const cartCount = cartItems.reduce((s, i) => s + (i.qty || 1), 0);
  const cartTotal = cartItems.reduce((s, i) => s + i.prix * (i.qty || 1), 0);

  return (
    <div style={{ minHeight: "100vh", background: C.bg, fontFamily: "'DM Sans','Segoe UI',sans-serif", color: C.tx }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        @keyframes pop{0%{transform:scale(.85);opacity:0}100%{transform:scale(1);opacity:1}}
        @keyframes slideUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-thumb{background:${C.green}40;border-radius:2px}
        input,textarea{outline:none}
        textarea{resize:vertical}
      `}</style>

      {/* ── NAV ── */}
      <nav style={{ position: "sticky", top: 0, zIndex: 300, background: "rgba(255,255,255,.97)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${C.bd}`, padding: "12px 5vw", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", flexShrink: 0 }}
          onClick={() => {
            const n = adminClicks + 1;
            setAdminClicks(n);
            if (n >= 5) { setAdminOpen(true); setAdminClicks(0); }
            setTimeout(() => setAdminClicks(0), 2000);
          }}>
          <div style={{ width: 36, height: 36, background: `linear-gradient(135deg,${C.green},${C.green2})`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", boxShadow: `0 4px 14px ${C.green}40` }}>🛍️</div>
          <div>
            <div style={{ fontWeight: 900, fontSize: "1.2rem", color: C.tx, lineHeight: 1 }}>My<span style={{ color: C.green }}>Market</span></div>
            <div style={{ fontSize: ".58rem", color: C.mu, fontWeight: 600, letterSpacing: ".5px" }}>CÔTE D'IVOIRE</div>
          </div>
        </div>

        {/* Barre de recherche */}
        <div style={{ flex: 1, maxWidth: 420, position: "relative" }}>
          <input
            placeholder="Rechercher un produit…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ width: "100%", background: C.bg2, border: `1.5px solid ${C.bd2}`, borderRadius: 100, padding: "9px 18px 9px 40px", fontSize: ".85rem", color: C.tx, fontFamily: "inherit" }}
          />
          <span style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)", color: C.mu, fontSize: "1rem" }}>🔍</span>
          {search && <button onClick={() => setSearch("")} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: C.mu, fontSize: "1rem" }}>✕</button>}
        </div>

        {/* Panier */}
        <button
          onClick={() => setCartOpen(true)}
          style={{ position: "relative", background: C.green, color: "#fff", border: "none", borderRadius: 12, padding: "10px 18px", fontWeight: 700, fontSize: ".85rem", cursor: "pointer", fontFamily: "inherit", display: "flex", alignItems: "center", gap: 8, boxShadow: `0 4px 14px ${C.green}40`, flexShrink: 0 }}>
          🛒 Panier
          {cartCount > 0 && <span style={{ background: C.orange, color: "#fff", borderRadius: 100, fontSize: ".65rem", fontWeight: 800, minWidth: 20, height: 20, display: "flex", alignItems: "center", justifyContent: "center", padding: "0 5px" }}>{cartCount}</span>}
        </button>
      </nav>

      {/* ── HERO BANNER ── */}
      <div style={{ background: `linear-gradient(135deg,${C.green}10,${C.orangeL})`, borderBottom: `1px solid ${C.bd}`, padding: "28px 5vw" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
          <div>
            <div style={{ fontSize: ".65rem", fontWeight: 800, color: C.green, letterSpacing: 2, textTransform: "uppercase", marginBottom: 6 }}>Marketplace CI</div>
            <h1 style={{ fontSize: "clamp(1.5rem,3vw,2.2rem)", fontWeight: 900, color: C.tx, lineHeight: 1.1, marginBottom: 8 }}>
              Tout ce dont vous avez<br />besoin, <span style={{ color: C.green }}>livré chez vous</span>
            </h1>
            <p style={{ color: C.mu, fontSize: ".88rem", lineHeight: 1.7 }}>Électronique · Mode · Maison · Beauté · Sport<br />Paiement Wave ou Orange Money · Livraison partout en CI</p>
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {[["🚚", "Livraison CI", "Partout en CI"], ["✅", "Paiement sécurisé", "Wave & Orange Money"], ["🔄", "Retours faciles", "7 jours garantis"]].map(([ic, t, d]) => (
              <div key={t} style={{ background: C.white, borderRadius: 14, padding: "14px 18px", border: `1px solid ${C.bd}`, minWidth: 130 }}>
                <div style={{ fontSize: "1.4rem", marginBottom: 4 }}>{ic}</div>
                <div style={{ fontWeight: 700, color: C.tx, fontSize: ".82rem" }}>{t}</div>
                <div style={{ fontSize: ".7rem", color: C.mu }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── CONTENU ── */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "28px 5vw 60px" }}>

        {/* Catégories */}
        <div style={{ display: "flex", gap: 8, marginBottom: 24, flexWrap: "wrap" }}>
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => { setCat(c.id); setSearch(""); }}
              style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", borderRadius: 100, background: cat === c.id ? C.green : C.card, color: cat === c.id ? "#fff" : C.mu, border: `1.5px solid ${cat === c.id ? C.green : C.bd2}`, fontSize: ".8rem", fontWeight: 700, cursor: "pointer", fontFamily: "inherit", transition: "all .18s", boxShadow: cat === c.id ? `0 4px 12px ${C.green}30` : "none" }}>
              <span>{c.icon}</span><span>{c.label}</span>
              <span style={{ fontSize: ".65rem", background: cat === c.id ? "rgba(255,255,255,.25)" : C.bg2, padding: "1px 7px", borderRadius: 100, color: cat === c.id ? "#fff" : C.mu2 }}>
                {c.id === "all" ? PRODUITS.length : PRODUITS.filter(p => p.cat === c.id).length}
              </span>
            </button>
          ))}
        </div>

        {/* Résultats */}
        {search && <div style={{ fontSize: ".82rem", color: C.mu, marginBottom: 16 }}>{filtered.length} résultat{filtered.length > 1 ? "s" : ""} pour « {search} »</div>}

        {/* Grille produits */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <div style={{ fontSize: "3rem", marginBottom: 16 }}>🔍</div>
            <div style={{ fontWeight: 700, color: C.mu, marginBottom: 8 }}>Aucun produit trouvé</div>
            <button onClick={() => { setSearch(""); setCat("all"); }} style={{ padding: "10px 20px", background: C.green, color: "#fff", border: "none", borderRadius: 100, cursor: "pointer", fontFamily: "inherit", fontWeight: 700 }}>Voir tout</button>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 14 }}>
            {filtered.map(p => (
              <ProdCard key={p.id} prod={p} onAdd={addToCart} onClick={() => setSelProd(p)} />
            ))}
          </div>
        )}
      </div>

      {/* ── MODAL PRODUIT ── */}
      {selProd && <ProdModal prod={selProd} onClose={() => setSelProd(null)} onAdd={addToCart} />}

      {/* ── MODAL PANIER ── */}
      {cartOpen && (
        <div onClick={e => e.target === e.currentTarget && setCartOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 500, display: "flex", alignItems: "flex-end", justifyContent: "center", backdropFilter: "blur(8px)" }}>
          <div style={{ background: C.card, borderRadius: "22px 22px 0 0", width: "100%", maxWidth: 500, maxHeight: "85vh", display: "flex", flexDirection: "column", animation: "slideUp .3s ease" }}>
            <div style={{ padding: "18px 22px", borderBottom: `1px solid ${C.bd}`, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontWeight: 800, fontSize: "1rem", color: C.tx }}>🛒 Mon panier ({cartCount} article{cartCount > 1 ? "s" : ""})</span>
              <button onClick={() => setCartOpen(false)} style={{ background: C.bg2, border: "none", borderRadius: "50%", width: 30, height: 30, cursor: "pointer" }}>✕</button>
            </div>

            <div style={{ overflowY: "auto", flex: 1, padding: "14px 22px" }}>
              {cartItems.length === 0 ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div style={{ fontSize: "3rem", marginBottom: 12 }}>🛒</div>
                  <div style={{ color: C.mu, fontWeight: 600 }}>Votre panier est vide</div>
                </div>
              ) : cartItems.map(item => (
                <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: `1px solid ${C.bd}` }}>
                  <div style={{ fontSize: "2rem", flexShrink: 0 }}>{item.img}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: ".85rem", color: C.tx, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{item.nom}</div>
                    <div style={{ fontWeight: 800, color: C.green, fontSize: ".9rem" }}>{fmt(item.prix)} F</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, flexShrink: 0 }}>
                    <button onClick={() => CART.updateQty(item.id, (item.qty || 1) - 1)} style={{ width: 28, height: 28, borderRadius: "50%", border: `1.5px solid ${C.bd2}`, background: C.bg2, cursor: "pointer", fontWeight: 800, fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                    <span style={{ fontWeight: 700, minWidth: 20, textAlign: "center" }}>{item.qty || 1}</span>
                    <button onClick={() => CART.updateQty(item.id, (item.qty || 1) + 1)} style={{ width: 28, height: 28, borderRadius: "50%", border: `1.5px solid ${C.bd2}`, background: C.bg2, cursor: "pointer", fontWeight: 800, fontSize: "1rem", display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                    <button onClick={() => CART.remove(item.id)} style={{ width: 28, height: 28, borderRadius: "50%", border: "none", background: `${C.red}15`, color: C.red, cursor: "pointer", fontWeight: 800, fontSize: ".8rem", display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
                  </div>
                </div>
              ))}
            </div>

            {cartItems.length > 0 && (
              <div style={{ padding: "14px 22px", borderTop: `1px solid ${C.bd}` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14, fontSize: ".9rem" }}>
                  <span style={{ color: C.mu }}>Sous-total</span>
                  <strong style={{ color: C.tx }}>{fmt(cartTotal)} FCFA</strong>
                </div>
                <button onClick={() => { setCartOpen(false); setPayOpen(true); }}
                  style={{ width: "100%", padding: 14, background: `linear-gradient(135deg,${C.green},${C.green2})`, color: "#fff", border: "none", borderRadius: 12, fontWeight: 800, fontSize: ".95rem", cursor: "pointer", fontFamily: "inherit", boxShadow: `0 4px 20px ${C.green}40` }}>
                  Commander — {fmt(cartTotal)} FCFA
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── MODAL PAIEMENT ── */}
      {payOpen && (
        <PayModal
          items={cartItems}
          total={cartTotal}
          waNum={waNum}
          onClose={() => setPayOpen(false)}
          onSuccess={() => { CART.clear(); setPayOpen(false); }}
        />
      )}

      {/* ── ADMIN ── */}
      {adminOpen && <Admin onClose={() => setAdminOpen(false)} />}

      {/* ── FOOTER ── */}
      <footer style={{ background: C.tx, color: "#fff", padding: "32px 5vw", textAlign: "center" }}>
        <div style={{ fontWeight: 900, fontSize: "1.3rem", marginBottom: 8 }}>My<span style={{ color: C.green }}>Market</span></div>
        <div style={{ color: "#9CA3AF", fontSize: ".8rem", marginBottom: 16 }}>Marketplace en ligne · Côte d'Ivoire · Livraison partout en CI</div>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
          {[["📱", "Wave CI"], ["🟠", "Orange Money"], ["📦", "Livraison CI"], ["🔒", "Paiement sécurisé"]].map(([ic, l]) => (
            <div key={l} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: ".78rem", color: "#9CA3AF" }}>
              <span>{ic}</span><span>{l}</span>
            </div>
          ))}
        </div>
        {waNum && (
          <a href={"https://wa.me/" + waNum.replace(/\s/g, "")} target="_blank" rel="noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 16, padding: "10px 20px", background: "#25D366", color: "#fff", borderRadius: 100, textDecoration: "none", fontWeight: 700, fontSize: ".82rem", boxShadow: "0 4px 14px rgba(37,211,102,.4)" }}>
            💬 Support WhatsApp
          </a>
        )}
      </footer>

      <Toasts items={toasts} />
    </div>
  );
}
