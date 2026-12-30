/* Rooms sans serveur : messages chiffrés, relayés par plusieurs brokers MQTT publics à la fois. */
const RELAIS = self.RELAIS_TEST || ['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://demo.tbmq.io:443/mqtt#demo','wss://test.mosquitto.org:8081/mqtt'];
const enc = new TextEncoder(), dec = new TextDecoder();
const lp = s => { const b = enc.encode(s); return [b.length >> 8, b.length & 255, ...b]; };

class Mqtt {
  constructor(adresse, sujet, surMsg, surEtat) {
    [this.url, this.nom] = adresse.split('#');
    Object.assign(this, { sujet, surMsg, surEtat, ok: false, fini: false, attente: 1000 });
    this.ouvre();
  }
  ouvre() {
    if (this.fini) return;
    this.buf = new Uint8Array(0);
    let ws;
    try { ws = this.ws = new WebSocket(this.url, 'mqtt'); } catch (e) { return; }
    ws.binaryType = 'arraybuffer';
    ws.onopen = () => {
      const id = 'gm' + Math.random().toString(36).slice(2, 14);
      this.paquet(0x10, [...lp('MQTT'), 4, this.nom ? 0x82 : 2, 0, 50, ...lp(id), ...(this.nom ? lp(this.nom) : [])]);
    };
    ws.onmessage = e => { if (ws === this.ws) { this.vu = Date.now(); this.recoit(new Uint8Array(e.data)); } };
    ws.onclose = () => { if (ws === this.ws) this.tombe(); };
    clearTimeout(this.garde);
    this.garde = setTimeout(() => { if (!this.ok && ws === this.ws) this.relance(); }, 9000);
  }
  tombe() {
    this.ok = false; clearInterval(this.bat); this.surEtat();
    if (this.fini) return;
    clearTimeout(this.rep);
    this.rep = setTimeout(() => this.ouvre(), this.attente);
    this.attente = Math.min(this.attente * 1.8, 20000);
  }
  relance() {
    const v = this.ws; this.ws = null; clearInterval(this.bat); clearTimeout(this.rep); this.ok = false;
    try { v && v.close(); } catch (e) {}
    this.attente = 1000; this.ouvre();
  }
  paquet(type, corps) {
    if (!this.ws || this.ws.readyState !== 1) return;
    const n = []; let l = corps.length;
    do { let o = l % 128; l = Math.floor(l / 128); if (l) o |= 128; n.push(o); } while (l);
    const p = new Uint8Array(1 + n.length + corps.length);
    p[0] = type; p.set(n, 1); p.set(corps, 1 + n.length);
    this.ws.send(p);
  }
  recoit(d) {
    let b = new Uint8Array(this.buf.length + d.length); b.set(this.buf); b.set(d, this.buf.length);
    for (;;) {
      let i = 1, l = 0, m = 1, o;
      do { if (i >= b.length) { this.buf = b; return; } o = b[i++]; l += (o & 127) * m; m *= 128; } while (o & 128);
      if (b.length < i + l) { this.buf = b; return; }
      const t = b[0] >> 4, c = b.subarray(i, i + l);
      if (t === 2) {
        if (c[1] === 0) this.paquet(0x82, [0, 1, ...lp(this.sujet), 0]); else this.ws.close();
      } else if (t === 9) {
        this.ok = true; this.attente = 1000; this.vu = Date.now();
        clearInterval(this.bat);
        this.bat = setInterval(() => { if (Date.now() - this.vu > 50000) this.relance(); else this.paquet(0xC0, []); }, 20000);
        this.surEtat(true);
      } else if (t === 3) {
        const s = (c[0] << 8) + c[1];
        this.surMsg(c.slice(2 + s + (((b[0] >> 1) & 3) ? 2 : 0)));
      }
      b = b.slice(i + l);
    }
  }
  publie(p) { if (this.ok) this.paquet(0x30, [...lp(this.sujet), ...p]); }
  ferme() { this.fini = true; clearInterval(this.bat); clearTimeout(this.rep); clearTimeout(this.garde); try { this.ws.close(); } catch (e) {} }
}

class Reseau {
  constructor(code, surMsg, surEtat) {
    this.code = code; this.surMsg = surMsg; this.surEtat = surEtat; this.vus = new Set(); this.liens = [];
    this.pret = this.demarre();
  }
  async demarre() {
    const h = s => crypto.subtle.digest('SHA-256', enc.encode(s));
    this.cle = await crypto.subtle.importKey('raw', await h('grand-monarque-cle-' + this.code), 'AES-GCM', false, ['encrypt', 'decrypt']);
    const s = [...new Uint8Array(await h('grand-monarque-sujet-' + this.code))].slice(0, 10).map(x => x.toString(16).padStart(2, '0')).join('');
    if (this.fini) return;
    this.liens = RELAIS.map(u => new Mqtt(u, 'grandmonarque/1/' + s, p => this.recoit(p), n => this.surEtat(this.connecte(), n)));
  }
  connecte() { return this.liens.some(l => l.ok); }
  async recoit(p) {
    try {
      const m = JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: p.slice(0, 12) }, this.cle, p.slice(12))));
      if (this.vus.has(m.i)) return;
      this.vus.add(m.i); if (this.vus.size > 3000) this.vus = new Set([...this.vus].slice(-1000));
      this.surMsg(m);
    } catch (e) {}
  }
  async envoie(m) {
    await this.pret; if (this.fini) return;
    m.i = Math.random().toString(36).slice(2) + Date.now().toString(36); this.vus.add(m.i);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, this.cle, enc.encode(JSON.stringify(m))));
    const p = new Uint8Array(12 + c.length); p.set(iv); p.set(c, 12);
    this.liens.forEach(l => l.publie(p));
  }
  reveille() { this.liens.forEach(l => l.relance()); }
  ferme() { this.fini = true; this.liens.forEach(l => l.ferme()); }
}
