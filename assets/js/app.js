/*
 * THE CARUSO NEWS — app.js
 * Não é preciso editar este arquivo para publicar edições.
 * O conteúdo fica em edicoes/ e as configurações em config.js.
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ */
  /* Configuração                                                        */
  /* ------------------------------------------------------------------ */

  var CONFIG = window.CARUSO_CONFIG || {};
  var LISTA = (window.CARUSO_EDICOES || []).slice();
  var CAPA_PADRAO = Object.assign({
    rotulo: 'Comunicação interna',
    subtitulo: '',
    frase: 'Impacto positivo começa com informação.'
  }, CONFIG.capa || {});
  var TEMPO_CAPA = (Number(CONFIG.tempoCapa) || 8) * 1000;
  var TEMPO_FOTO = (Number(CONFIG.tempoFoto) || 6) * 1000;
  var PPM = Number(CONFIG.palavrasPorMinuto) || 180;
  var TEMPO_MIN = (Number(CONFIG.tempoMinimo) || 12) * 1000;
  var TEMPO_MAX = (Number(CONFIG.tempoMaximo) || 45) * 1000;
  var MESES = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
  var reduzido = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------ */
  /* Contador de visualizações (opcional; grava numa planilha Google)    */
  /* ------------------------------------------------------------------ */

  var Contador = (function () {
    var url = String(CONFIG.contador || '').trim();
    var sites = Array.isArray(CONFIG.contadorSites) ? CONFIG.contadorSites : ['github.io'];
    var CH_LEITOR = 'caruso-news-leitor', CH_FORA = 'caruso-news-nao-contar';
    function guardar(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
    function lerChave(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

    var busca = new URLSearchParams(location.search);
    if (busca.has('naocontar')) guardar(CH_FORA, '1');   // ?naocontar → este navegador deixa de ser contado
    if (busca.has('contar')) guardar(CH_FORA, null);     // ?contar → volta a contar
    var host = location.hostname.toLowerCase();
    var noSite = !sites.length || sites.some(function (s) {
      s = String(s).toLowerCase().replace(/^\./, '');
      return host === s || host.slice(-(s.length + 1)) === '.' + s;
    });
    var ativo = /^https?:\/\//.test(url) && location.protocol !== 'file:' && noSite && lerChave(CH_FORA) !== '1';
    if (!ativo) return { abertura: function () {}, pagina: function () {}, evento: function () {} };

    // Código aleatório guardado no navegador: serve só para estimar quantas pessoas diferentes leram
    var leitor = lerChave(CH_LEITOR);
    if (!leitor) { leitor = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4); guardar(CH_LEITOR, leitor); }

    var dispositivo = (function () {
      var toque = window.matchMedia('(pointer: coarse)').matches;
      var menor = Math.min(screen.width || 0, screen.height || 0);
      if (toque && menor && menor < 600) return 'Celular';
      return toque ? 'Tablet' : 'Computador';
    })();

    var origem = (function () {
      // Links de divulgação: ?origem=email ou ?origem=whatsapp
      var o = (busca.get('origem') || '').trim();
      if (o) {
        var simples = o.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
        if (/^(email|mail|newsletter)$/.test(simples)) return 'E-mail';
        if (/^(whatsapp|whats|wpp|zap|wa)$/.test(simples)) return 'WhatsApp';
        return (o.charAt(0).toUpperCase() + o.slice(1)).slice(0, 60);
      }
      // Sem a marcação, tenta descobrir pelo site de onde a pessoa veio
      var h = '';
      try { h = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
      if (!h || h === host) return 'Direto';
      if (/whatsapp/.test(h)) return 'WhatsApp';
      if (/outlook|office|mail\.|live\.com/.test(h)) return 'E-mail';
      return h.replace(/^www\./, '');
    })();

    var fila = [], timer = null, visto = {};
    function enviar() {
      clearTimeout(timer); timer = null;
      while (fila.length) {
        var corpo = JSON.stringify({ registros: fila.splice(0, 40) });
        try {
          fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: corpo })
            .catch(function () {});
        } catch (e) {}
      }
    }
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') enviar(); });
    window.addEventListener('pagehide', enviar);

    function rotulo(ed) { return (ed.numero != null ? 'Nº ' + ed.numero + ' – ' : '') + (ed.nome || ed.id); }
    // Cada acontecimento é contado uma vez por visita (recarregar a página conta de novo)
    function registrar(evento, ed, pagina, titulo) {
      if (!ed) return;
      var chave = evento + '|' + ed.id + '|' + pagina + '|' + titulo;
      if (visto[chave]) return;
      visto[chave] = 1;
      fila.push({ evento: evento, edicao: rotulo(ed), pagina: pagina || '', titulo: titulo || '', dispositivo: dispositivo, leitor: leitor, origem: origem });
      if (!timer) timer = setTimeout(enviar, 2000);
    }
    return {
      abertura: function (ed) { registrar('Abertura', ed, '', ''); },
      pagina: function (ed, p) {
        if (!p) return;
        registrar('Página', ed, p.tipo === 'materia' ? p.m.slug : (p.slug || p.tipo), p.tipo === 'materia' ? p.m.titulo : p.titulo);
      },
      evento: registrar
    };
  })();

  var $ = function (id) { return document.getElementById(id); };
  var jornal = $('jornal');
  var paginasEl = $('paginas');
  var progressoEl = $('progresso');
  var btnAnterior = $('btn-anterior');
  var btnProxima = $('btn-proxima');
  var btnPlay = $('btn-play');
  var painel = $('painel');

  var edicoes = {};
  var carregando = {};

  // Estado da apresentação
  var E = {
    edicao: null,
    paginas: [],
    atual: 0,
    decorrido: 0,       // ms na página atual
    decorridoFoto: 0,   // ms na foto atual
    tocando: true,      // botão play/pausa
    fim: false,         // chegou ao fim da última página
    lendo: false,       // matéria inteira aberta
    painel: false       // lista de edições aberta
  };

  /* ------------------------------------------------------------------ */
  /* Edições                                                             */
  /* ------------------------------------------------------------------ */

  window.CARUSO = {
    registrarEdicao: function (dados) {
      if (!dados || !dados.id) { console.error('[CARUSO News] registrarEdicao sem "id".'); return; }
      edicoes[dados.id] = normalizar(dados);
    }
  };

  function infoLista(id) {
    for (var i = 0; i < LISTA.length; i++) if (LISTA[i].id === id) return LISTA[i];
    return null;
  }

  function normalizar(d) {
    var info = infoLista(d.id) || {};
    var usados = {};
    var materias = (d.materias || []).map(function (m, i) {
      var slug = m.slug || slugify(m.titulo || 'materia-' + (i + 1));
      while (usados[slug]) slug += '-' + (i + 1);
      usados[slug] = true;
      var fotos = (m.fotos || []).map(function (f) { return normalizarFoto(d.id, f); }).filter(function (f) { return f.src; });
      var ind = m.indicador && m.indicador.valor != null && String(m.indicador.valor) !== ''
        ? { valor: String(m.indicador.valor), texto: m.indicador.texto || '' } : null;
      return {
        slug: slug,
        titulo: m.titulo || 'Sem título',
        resumo: m.resumo || '',
        topicos: (m.topicos || []).filter(Boolean),
        indicador: ind,
        fotos: fotos,
        autor: m.autor || (m.autores || []).map(function (a) { return a && a.nome; }).filter(Boolean).join(' e '),
        funcao: m.funcao || '',
        autores: Array.isArray(m.autores) && m.autores.length
          ? m.autores.filter(function (a) { return a && a.nome; }).map(function (a) { return { nome: a.nome, funcao: a.funcao || '' }; })
          : (m.autor ? [{ nome: m.autor, funcao: m.funcao || '' }] : []),
        projeto: m.projeto || '',
        texto: m.texto || '',
        video: m.video || '',
        quadro: m.quadro || '',
        abertura: !!m.aberturaQuadro,
        tempo: Number(m.tempo) || 0,
        tempoFoto: Number(m.tempoFoto) || 0,
        corte: m.transicaoFotos === 'corte',
        confete: !!m.confete,
        noFim: !!m.noFimDaEdicao
      };
    });
    return {
      id: d.id,
      numero: d.numero != null ? d.numero : info.numero,
      nome: d.nome || info.nome || d.id,
      capa: Object.assign({}, CAPA_PADRAO, d.capa || {}),
      materias: materias,
      aniversariantes: normalizarAniversariantes(d),
      numeros: normalizarNumeros(d),
      dicas: normalizarDicas(d),
      despedidas: normalizarDespedidas(d),
      vendas: normalizarVendas(d),
      depoimentos: normalizarDepoimentos(d)
    };
  }

  // Foto ou trecho de vídeo da lista "fotos". Vídeo: { video: "fotos/x.mp4" } usa como capa
  // a imagem de mesmo nome em .jpg (ou a indicada em "capa"); "tempo" = segundos na tela.
  function normalizarFoto(id, f) {
    if (typeof f === 'string') f = /\.(mp4|webm|mov)$/i.test(f) ? { video: f } : { arquivo: f };
    var video = f.video ? caminho(id, f.video) : '';
    var capa = f.capa || f.arquivo || f.src || (f.video ? String(f.video).replace(/\.(mp4|webm|mov)$/i, '.jpg') : '');
    return { src: caminho(id, capa), video: video, tempo: Number(f.tempo) || 0,
      credito: f.credito || '', legenda: f.legenda || '', descricao: f.descricao || '', foco: f.foco || 'center', inteira: f.ajuste === 'inteira',
      focoCelular: f.focoCelular || '', inteiraCelular: f.ajusteCelular === 'inteira', faixaCelular: faixa(f.mostrarCelular) };
  }

  // Slide de foto (com fundo desfocado quando for "inteira") ou de vídeo, para o carrossel das páginas
  function slideDeFoto(p, f, k, carregar) {
    var estilo = '--foco:' + f.foco + (f.focoCelular ? ';--foco-cel:' + f.focoCelular : '');
    var filhos;
    if (f.video) {
      var v = el('video', { class: 'foto__video', src: f.video, poster: f.src, muted: '', playsinline: '', loop: '', preload: 'none',
                            disablepictureinpicture: '', 'aria-hidden': 'true', style: estilo });
      v.muted = true;
      v.addEventListener('loadedmetadata', function () { if (!f.tempo && v.duration) p.temposFoto[k] = Math.round(v.duration * 1000); });
      p.videos[k] = v;
      filhos = [v];
    } else {
      var img = el('img', { src: f.src, alt: '', decoding: 'async', draggable: 'false', loading: carregar, style: estilo });
      filhos = [img];
      if (f.inteira || f.inteiraCelular || f.faixaCelular) {
        img.className = 'foto__principal';
        filhos.unshift(el('img', { class: 'foto__fundo', src: f.src, alt: '', decoding: 'async', loading: carregar, 'aria-hidden': 'true' }));
      }
    }
    p.temposFoto[k] = f.video ? (f.tempo ? f.tempo * 1000 : 6000) : (f.tempo ? f.tempo * 1000 : p.tempoFoto);
    return el('figure', {
      class: 'foto__slide' + (f.video ? ' foto__slide--video' : '') + (f.inteira ? ' foto__slide--inteira' : '') + (f.inteiraCelular ? ' foto__slide--inteira-cel' : '') +
        (f.faixaCelular ? ' foto__slide--faixa-cel' : '') + (k === 0 ? ' is-ativa' : ''),
      style: f.faixaCelular ? '--faixa-ini:' + f.faixaCelular.ini + ';--faixa-esc:' + f.faixaCelular.esc : null
    }, filhos);
  }

  function caminho(id, c) {
    if (!c) return '';
    if (/^(https?:)?\/\//.test(c) || c.charAt(0) === '/' || /^data:/.test(c)) return c;
    return 'edicoes/' + id + '/' + c.replace(/^\.\//, '');
  }

  function carregarEdicao(id) {
    if (edicoes[id]) return Promise.resolve(edicoes[id]);
    if (carregando[id]) return carregando[id];
    carregando[id] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'edicoes/' + encodeURIComponent(id) + '/edicao.js';
      s.onload = function () {
        if (edicoes[id]) resolve(edicoes[id]);
        else { delete carregando[id]; reject(new Error('O arquivo edicoes/' + id + '/edicao.js tem um erro de digitação ou o "id" dentro dele não é "' + id + '".')); }
      };
      s.onerror = function () { delete carregando[id]; reject(new Error('Não encontramos o arquivo edicoes/' + id + '/edicao.js.')); };
      document.head.appendChild(s);
    });
    return carregando[id];
  }

  /* ------------------------------------------------------------------ */
  /* Utilidades                                                          */
  /* ------------------------------------------------------------------ */

  function slugify(t) {
    return String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
  }
  function dois(n) { return String(n).padStart(2, '0'); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  function el(tag, attrs, filhos) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k === 'html') n.innerHTML = v;
      else n.setAttribute(k, v === true ? '' : v);
    });
    (filhos || []).forEach(function (f) { if (f) n.appendChild(typeof f === 'string' ? document.createTextNode(f) : f); });
    return n;
  }

  function botaoVideo(url, classe, estilo) {
    var a = el('a', {
      class: 'ver-video' + (classe ? ' ' + classe : ''), href: url, target: '_blank', rel: 'noopener',
      html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg> Assistir vídeo'
    });
    if (estilo) a.setAttribute('style', estilo);
    a.setAttribute('aria-label', 'Assistir vídeo (abre em outra aba)');
    a.addEventListener('click', function () {
      var p = paginaAtual();
      if (p && p.tipo === 'materia') Contador.evento('Vídeo', E.edicao, p.m.slug, p.m.titulo);
    });
    return a;
  }

  // Marca dos quadros (seções fixas, como o Café Social)
  var ICONE_XICARA = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h12v4.5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M16 11h1.4a2.6 2.6 0 0 1 0 5.2H16"/><path d="M8.2 3.6c-.7.9-.7 1.9 0 2.8M12.2 3.6c-.7.9-.7 1.9 0 2.8"/></svg>';
  function marcaQuadro(nome, classe, estilo) {
    var e = el('p', { class: 'quadro-marca' + (classe ? ' ' + classe : ''), html: ICONE_XICARA });
    e.appendChild(el('span', { text: nome }));
    if (estilo) e.setAttribute('style', estilo);
    return e;
  }

  function seta(dir) {
    var d = dir === 'esq' ? 'M19 12H5M11 6l-6 6 6 6' : 'M5 12h14M13 6l6 6-6 6';
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  }

  function inline(t) {
    return esc(t)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<em>$2</em>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, txt, url) {
        return '<a href="' + url + '"' + (/^https?:/.test(url) ? ' target="_blank" rel="noopener"' : '') + '>' + txt + '</a>';
      });
  }

  // Texto simples → HTML: parágrafos, ## intertítulos, > citações, - listas
  function textoParaHtml(texto) {
    var out = [], par = [], lista = [], cit = [];
    function fechar() {
      if (par.length) { out.push('<p>' + inline(par.join(' ')) + '</p>'); par = []; }
      if (lista.length) { out.push('<ul>' + lista.map(function (l) { return '<li>' + inline(l) + '</li>'; }).join('') + '</ul>'); lista = []; }
      if (cit.length) { out.push('<blockquote><p>' + inline(cit.join(' ')) + '</p></blockquote>'); cit = []; }
    }
    String(texto).replace(/\r/g, '').split('\n').forEach(function (bruta) {
      var l = bruta.trim();
      if (!l) { fechar(); return; }
      if (/^#{2,3}\s+/.test(l)) { fechar(); out.push('<h3>' + inline(l.replace(/^#{2,3}\s+/, '')) + '</h3>'); return; }
      if (/^[-•]\s+/.test(l)) { if (par.length || cit.length) fechar(); lista.push(l.replace(/^[-•]\s+/, '')); return; }
      if (/^>\s?/.test(l)) { if (par.length || lista.length) fechar(); cit.push(l.replace(/^>\s?/, '')); return; }
      if (lista.length || cit.length) fechar();
      par.push(l);
    });
    fechar();
    return out.join('\n');
  }

  function contarPalavras(t) { return String(t).split(/\s+/).filter(Boolean).length; }

  function duracaoMateria(m) {
    if (m.tempo) return m.tempo * 1000;
    var visivel = [m.titulo, m.resumo].concat(m.topicos);
    if (m.indicador) visivel.push(m.indicador.valor, m.indicador.texto);
    var ms = 5000 + contarPalavras(visivel.join(' ')) / PPM * 60000;
    return Math.max(TEMPO_MIN, Math.min(TEMPO_MAX, ms));
  }

  function sigla(ed) {
    var m = /^(\d{4})-(\d{2})/.exec(ed.id);
    return m ? MESES[Number(m[2]) - 1] + ' ' + m[1] : ed.nome;
  }

  function atraso(ms) { return '--d:' + ms + 'ms'; }

  /* ------------------------------------------------------------------ */
  /* Montagem das páginas                                                */
  /* ------------------------------------------------------------------ */

  function paginador(n, total) {
    return el('div', { class: 'paginador anim-fade', style: atraso(700), 'aria-hidden': 'true' }, [
      el('span', { text: dois(n) }), el('i'), el('span', { text: dois(total) })
    ]);
  }

  // Contorno da marca CARUSO (montanha) usado como linhas na capa
  var MONTE_CARUSO = '<svg class="capa__monte" viewBox="80 85 780 306" preserveAspectRatio="xMidYMax meet" aria-hidden="true">' +
    '<path d="M397.897 298.901 L450.311 279.702 L401.992 192.089 C389.019 207.507 368.268 229.889 340.784 252.244 C318.451 270.408 289.335 288.591 265.941 303.201 C247.378 314.79 231.348 324.801 224.326 331.258 C195.573 357.723 133.81 379.948 109.455 388.022 C113.888 387.244 195.717 372.766 243.142 355.441 L264.071 347.798 C300.087 334.636 352.881 315.348 397.897 298.901" pathLength="1" style="--k:0"/>' +
    '<polygon points="512.392,260.081 455.019,281.449 489.117,343.284 579.481,331.555" pathLength="1" style="--k:1"/>' +
    '<path d="M451.913 282.605 L444.146 285.499 C394.92 303.478 314.4 332.893 265.195 350.88 L244.266 358.521 C209.008 371.402 154.946 382.699 127.351 388.034 L151.072 388.034 C153.58 387.713 200.074 381.769 247.467 374.645 L485.628 343.737 Z" pathLength="1" style="--k:2"/>' +
    '<path d="M338.715 249.7 C366.585 227.029 387.48 204.337 400.296 189.011 L384.298 160.016 L311.597 91.427 C302.723 100.523 243.627 162.993 230.408 225.715 C224.777 252.43 207.411 273.216 194.732 288.394 C188.992 295.263 184.034 301.197 181.445 306.087 C160.91 344.829 104.961 377.995 86.765 388.03 L98.681 388.03 C103.719 386.481 188.04 360.195 222.107 328.845 C229.351 322.181 245.501 312.095 264.201 300.419 C287.519 285.857 316.539 267.735 338.715 249.7" pathLength="1" style="--k:3"/>' +
    '<path d="M486.381 232.378 C455.37 198.249 422.793 178.239 416.042 174.273 C414.375 176.577 410.363 181.988 404.248 189.386 L453.415 278.547 L509.96 257.491 Z" pathLength="1" style="--k:4"/>' +
    '<path d="M629.476 301.69 C590.296 272.621 538.047 254.669 532.187 252.708 L515.723 258.842 L583.493 331.035 L655.919 321.636 Z" pathLength="1" style="--k:5"/>' +
    '<path d="M765.862 347.872 C722.33 329.416 682.095 322.538 678.704 321.98 L664.308 323.852 L749.413 388.032 L855.225 388.032 C843.926 382.456 818.019 369.98 784.381 355.719 Z" pathLength="1" style="--k:6"/>' +
    '<path d="M659.66 324.453 L586.255 333.982 L636.994 388.034 L655.578 388.034 C697.232 388.034 731.618 388.027 743.956 388.025 Z" pathLength="1" style="--k:7"/>' +
    '<polygon points="582.248,334.502 490.824,346.368 513.801,388.031 632.499,388.031" pathLength="1" style="--k:8"/>' +
    '<path d="M487.327 346.821 L247.925 377.89 C221.168 381.913 194.693 385.561 176.252 388.032 L510.059 388.032 Z" pathLength="1" style="--k:9"/>' +
    '</svg>';

  function criarCapa(ed, total) {
    var c = ed.capa;
    var comecar = el('button', { class: 'capa__comecar', type: 'button', html: 'Começar ' + seta('dir') });
    comecar.addEventListener('click', function () { ir(1, { manual: true }); });

    var sec = el('section', { class: 'pagina pagina--capa', 'aria-roledescription': 'página', 'aria-label': 'Capa, página 1 de ' + total }, [
      el('div', { class: 'capa__grade anim-fade', style: atraso(0) }),
      el('div', { class: 'capa__linhas', html: MONTE_CARUSO }),
      el('div', { class: 'capa__conteudo' }, [
        c.rotulo ? el('p', { class: 'rotulo capa__rotulo anim', style: atraso(200), text: c.rotulo }) : null,
        el('h1', { class: 'capa__titulo', 'aria-label': 'The CARUSO News' }, [
          el('span', { class: 'linha', 'aria-hidden': 'true' }, [el('span', { style: atraso(320), text: 'The' })]),
          el('span', { class: 'linha', 'aria-hidden': 'true' }, [el('span', { style: atraso(450), text: 'CARUSO' })]),
          el('span', { class: 'linha linha--recuo', 'aria-hidden': 'true' }, [el('span', { style: atraso(580), text: 'News' })])
        ]),
        el('div', { class: 'capa__edicao anim', style: atraso(900) }, [
          el('div', { class: 'capa__edicao-bloco' }, [
            el('p', { class: 'capa__edicao-rotulo', text: ed.numero != null ? 'Edição ' + dois(ed.numero) : 'Edição' }),
            el('p', { class: 'capa__edicao-nome', text: ed.nome })
          ]),
          c.subtitulo ? el('span', { class: 'capa__divisor' }) : null,
          c.subtitulo ? el('p', { class: 'capa__subtitulo', text: c.subtitulo }) : null
        ]),
        el('div', { class: 'capa__base anim', style: atraso(1150) }, [
          el('p', { class: 'capa__frase', text: c.frase || '' }),
          total > 1 ? comecar : null
        ])
      ]),
      paginador(1, total)
    ]);
    return { tipo: 'capa', el: sec, duracao: TEMPO_CAPA, titulo: 'Capa' };
  }

  /* ------------------------------------------------------------------ */
  /* Página de aniversariantes                                           */
  /* ------------------------------------------------------------------ */

  function normalizarAniversariantes(d) {
    var a = d.aniversariantes;
    if (!a || !(a.pessoas || []).length) return null;
    return {
      titulo: a.titulo || 'Aniversariantes do mês',
      texto: a.texto || '',
      pessoas: a.pessoas.map(function (x) {
        return { nome: x.nome || '', data: x.data || '', foto: x.foto ? caminho(d.id, x.foto) : '' };
      })
    };
  }

  function normalizarDespedidas(d) {
    var a = d.despedidas;
    if (!a || !(a.pessoas || []).length) return null;
    return {
      titulo: a.titulo || 'Despedidas',
      texto: a.texto || '',
      pessoas: a.pessoas.map(function (x) {
        return { nome: x.nome || '', foto: x.foto ? caminho(d.id, x.foto) : '' };
      })
    };
  }

  function normalizarDepoimentos(d) {
    var c = d.depoimentos;
    if (!c || !((c.itens || []).length || c.texto)) return null;
    var itens = (c.itens || []).filter(function (x) { return x && x.texto; }).map(function (x) {
      return { texto: String(x.texto).trim(), autor: x.autor || '' };
    });
    return {
      titulo: c.titulo || 'Depoimentos',
      slug: c.slug || 'depoimentos',
      texto: c.texto || '',
      botao: c.botao || 'Veja o que o pessoal achou!',
      tituloFrases: c.tituloFrases || 'O que o pessoal achou',
      tempo: Number(c.tempo) || 0,
      natal: !!c.natal,
      depoisDaMateria: c.depoisDaMateria != null && c.depoisDaMateria !== '' ? Number(c.depoisDaMateria) : null,
      autores: (c.autores || (c.autor ? [{ nome: c.autor, funcao: c.funcao || '' }] : []))
        .filter(function (a) { return a && a.nome; }).map(function (a) { return { nome: a.nome, funcao: a.funcao || '' }; }),
      fotos: (c.fotos || (c.foto ? [c.foto] : [])).map(function (f) { var x = normalizarFoto(d.id, f); x.legenda = ''; x.descricao = ''; return x; })
        .filter(function (f) { return f.src; }),
      tempoFoto: Number(c.tempoFoto) || 0,
      itens: itens
    };
  }

  function normalizarVendas(d) {
    var v = d.vendas;
    if (!v || !(v.itens || []).length) return null;
    return {
      titulo: v.titulo || 'Vendas do mês',
      texto: v.texto || '',
      itens: v.itens.map(function (x) { return { cliente: x.cliente || '', descricao: x.descricao || '' }; }),
      junto: !!v.juntoComDespedidas
    };
  }

  /* ------------------------------------------------------------------ */
  /* Página de depoimentos (ex.: amigo secreto): fotos e texto inteiro    */
  /* no slide; o botão abre as frases do pessoal, escritas letra a letra. */
  /* ------------------------------------------------------------------ */

  var MS_LETRA = 15;          // tempo entre uma letra e a próxima
  var LETRA_FADE = 450;       // quanto cada letra leva para aparecer (igual ao CSS)

  function criarDepoimentos(ed, c, n, total) {
    var p = { tipo: 'depoimentos', slug: c.slug, titulo: c.titulo, fotoAtual: 0, slides: [],
              m: { corte: false, fotos: c.fotos, titulo: c.titulo, slug: c.slug },
              tempoFoto: c.tempoFoto ? c.tempoFoto * 1000 : TEMPO_FOTO, temposFoto: [], videos: [] };
    var palavras = contarPalavras(c.titulo + ' ' + c.texto);
    p.duracao = c.tempo ? c.tempo * 1000 : Math.max(TEMPO_MIN, Math.min(90000, 5000 + palavras / PPM * 60000));

    // Fotos: mesma troca automática das matérias, com o botão de ampliar (galeria)
    var palco = el('div', { class: 'foto__palco' });
    c.fotos.forEach(function (f, k) {
      var fig = slideDeFoto(p, f, k, 'lazy');
      p.slides.push(fig);
      palco.appendChild(fig);
    });
    p.credito = el('span'); p.legenda = el('p');
    var foto = el('div', {
      class: 'materia__foto depo__foto' + (c.fotos.length ? '' : ' materia__foto--vazia'),
      style: '--foto-dur:' + (p.tempoFoto + 1600) + 'ms',
      role: c.fotos.length ? 'img' : null, 'aria-label': c.fotos.length ? 'Fotos: ' + c.titulo : null
    }, [palco, c.natal ? enfeitesNatal() : null, c.fotos.length ? botaoAmpliar() : null]);

    // Texto inteiro no próprio slide
    var relato = el('div', { class: 'depo__relato corpo anim', style: atraso(560), html: textoParaHtml(c.texto) });
    var botao = null;
    if (c.itens.length) {
      botao = el('button', { class: 'ler-mais depo__botao anim', type: 'button', style: atraso(900), html: esc(c.botao) + ' ' + seta('dir') });
      botao.addEventListener('click', function () { abrirFrases(p, c); });
      p.lerMais = botao;
    }
    p.resumo = el('div', { class: 'materia__resumo depo__resumo' }, [
      el('header', { class: 'cabeca anim-fade', style: atraso(80) }, [
        el('img', { class: 'cabeca__logo', src: 'assets/img/logo-caruso-horizontal.png', alt: 'CARUSO', width: 854, height: 120 }),
        el('p', { class: 'cabeca__jornal', text: 'The CARUSO News · ' + sigla(ed) })
      ]),
      el('h2', { class: 'materia__titulo depo__titulo anim', style: atraso(380), text: c.titulo }),
      c.autores.length ? el('p', { class: 'materia__autor anim', style: atraso(480) }, ['Por '].concat(assinatura(c))) : null,
      relato,
      botao ? el('div', { class: 'materia__base' }, [el('div', { class: 'materia__acoes' }, [botao])]) : null
    ]);
    p.leitura = el('div', { class: 'leitura depo__painel', hidden: true, tabindex: '-1', role: 'region', 'aria-label': c.tituloFrases });

    p.el = el('section', {
      class: 'pagina pagina--materia pagina--depo',
      'aria-roledescription': 'página',
      'aria-label': 'Página ' + n + ' de ' + total + ': ' + c.titulo
    }, [foto, el('div', { class: 'materia__conteudo' }, [p.resumo, p.leitura, paginador(n, total)])]);

    // Letra do maior tamanho em que o texto inteiro cabe; se nem no mínimo couber, o texto rola
    function ajustarTexto() {
      if (!relato.clientHeight) return;
      relato.classList.remove('depo__relato--rola');
      relato.style.removeProperty('--t');
      var sobra = function () { return relato.scrollHeight > relato.clientHeight + 1 || relato.scrollWidth > relato.clientWidth + 1; };
      var t = parseFloat(getComputedStyle(relato).fontSize), min = 12;
      for (var i = 0; i < 30 && sobra() && t > min; i++) {
        t = Math.max(min, t * 0.96);
        relato.style.setProperty('--t', t.toFixed(1) + 'px');
      }
      // se nem assim couber, volta à letra confortável e o texto rola numa coluna só
      if (sobra()) { relato.style.removeProperty('--t'); relato.classList.add('depo__relato--rola'); }
    }
    p.ajustar = ajustarTexto;
    p.contar = function () { ajustarTexto(); relato.scrollTop = 0; reiniciarFotos(p); };
    return p;
  }

  // Enfeites de Natal pendurados no alto da foto, balançando de leve
  function enfeitesNatal() {
    var cores = {
      vermelho: ['#F0675F', '#C42F2B', '#7E1414'],
      dourado: ['#FBE3A1', '#D9A93E', '#8C6517'],
      azul: ['#8CC7FF', '#2F80E0', '#123F86']
    };
    function bola(id, cor, faixa) {
      var c = cores[cor];
      return '<svg viewBox="0 0 40 54" aria-hidden="true"><defs>' +
        '<radialGradient id="' + id + '" cx="35%" cy="32%" r="75%"><stop offset="0" stop-color="' + c[0] + '"/><stop offset=".55" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></radialGradient>' +
        '<linearGradient id="' + id + 'g" x1="0" x2="1"><stop offset="0" stop-color="#8C6517"/><stop offset=".45" stop-color="#F6DC93"/><stop offset="1" stop-color="#8C6517"/></linearGradient></defs>' +
        '<circle cx="20" cy="4.2" r="3" fill="none" stroke="#E9C977" stroke-width="1.3"/>' +
        '<rect x="14.5" y="7" width="11" height="7" rx="1.6" fill="url(#' + id + 'g)"/>' +
        '<circle cx="20" cy="34" r="18.5" fill="url(#' + id + ')"/>' +
        (faixa ? '<path d="M2.2 31.5c5.6 3.4 11.6 5 17.8 5s12.2-1.6 17.8-5" fill="none" stroke="#FFF3D1" stroke-opacity=".75" stroke-width="1.6"/>' +
                 '<path d="M3.6 39.5c5.1 2.7 10.6 4 16.4 4s11.3-1.3 16.4-4" fill="none" stroke="#FFF3D1" stroke-opacity=".45" stroke-width="1"/>' : '') +
        '<ellipse cx="13" cy="25.5" rx="4.6" ry="3" transform="rotate(-32 13 25.5)" fill="#fff" fill-opacity=".55"/></svg>';
    }
    var lista = [
      { cor: 'dourado', fio: 'curto', faixa: false },
      { cor: 'vermelho', fio: 'longo', faixa: true },
      { cor: 'azul', fio: 'medio', faixa: true }
    ];
    var uid = 'natal' + Math.random().toString(36).slice(2, 7);
    return el('div', { class: 'natal', 'aria-hidden': 'true' }, lista.map(function (e, k) {
      return el('div', { class: 'natal__enfeite natal__enfeite--' + e.fio }, [
        el('div', { class: 'natal__balanco', html: '<i class="natal__fio"></i>' + bola(uid + k, e.cor, e.faixa) })
      ]);
    }));
  }

  // Uma frase montada letra por letra (cada letra num <span>, as palavras não quebram no meio)
  function montarFrase(x, k) {
    var letras = [];
    var texto = el('blockquote', { class: 'frase__texto', 'aria-hidden': 'true' });
    var ultima = null;
    x.texto.split(/(\s+)/).forEach(function (parte) {
      if (!parte) return;
      if (/^\s+$/.test(parte)) { texto.appendChild(document.createTextNode(' ')); return; }
      var pal = el('span', { class: 'frase__pal' });
      Array.from(parte).forEach(function (ch) { var l = el('span', { class: 'frase__l', text: ch }); pal.appendChild(l); letras.push(l); });
      texto.appendChild(pal);
      ultima = pal;
    });
    // fecha aspas grudado na última palavra (não pula sozinho para a linha de baixo)
    if (ultima) ultima.appendChild(el('span', { class: 'frase__fecha', text: '\u201D' }));
    var fig = el('figure', { class: 'frase' + (k === 0 ? ' frase--destaque' : '') + (x.texto.length < 110 ? ' frase--curta' : '') }, [
      el('span', { class: 'frase__aspas', 'aria-hidden': 'true', text: '\u201C' }),
      texto,
      el('span', { class: 'visualmente-oculto', text: x.texto }),
      x.autor ? el('figcaption', { class: 'frase__autor' }, [el('i', { 'aria-hidden': 'true' }), el('span', { text: x.autor })]) : null
    ]);
    return { el: fig, letras: letras, mostradas: 0 };
  }

  // Botão "Veja o que o pessoal achou!": as frases aparecem uma de cada vez, letra a letra,
  // cada uma no seu lugar, e ficam todas na tela
  function abrirFrases(p, c) {
    if (E.lendo || p !== paginaAtual()) return;
    var painel = p.leitura;
    painel.innerHTML = '';
    var voltar = el('button', { class: 'leitura__voltar', type: 'button', html: seta('esq') + ' Voltar ao texto' });
    voltar.addEventListener('click', function () { fecharLeitura(); });

    var frases = c.itens.map(montarFrase);
    var area = el('div', { class: 'frases' }, [
      el('h3', { class: 'frases__titulo', text: c.tituloFrases }),
      el('div', { class: 'frases__lista' }, frases.map(function (f) { return f.el; }))
    ]);
    painel.appendChild(el('div', { class: 'leitura__barra' }, [voltar]));
    painel.appendChild(area);

    // letra do maior tamanho em que todas as frases cabem juntas; se nem no mínimo couber, a lista rola
    function ajustarFrases() {
      if (!area.isConnected || !area.clientHeight) return;
      area.classList.remove('frases--rola');
      area.style.removeProperty('--t');
      var t = parseFloat(getComputedStyle(area).fontSize), min = 11.5;
      for (var i = 0; i < 30 && area.scrollHeight > area.clientHeight + 1 && t > min; i++) {
        t = Math.max(min, t * 0.96);
        area.style.setProperty('--t', t.toFixed(1) + 'px');
      }
      if (area.scrollHeight > area.clientHeight + 1) { area.style.removeProperty('--t'); area.classList.add('frases--rola'); }
    }
    p.ajustarFrases = ajustarFrases;

    // Linha do tempo: escreve uma frase; meio segundo depois de ela aparecer inteira, começa a próxima
    var S = { k: -1, f: null, fase: 'espera', t: 0, ate: 600, antes: null, quadro: 0 };
    function comecar(k) {
      var f = frases[k];
      f.el.classList.add('is-ativa');
      if (reduzido.matches) { f.letras.forEach(function (l) { l.classList.add('is-on'); }); f.mostradas = f.letras.length; }
      if (area.classList.contains('frases--rola')) {        // telas pequenas: a lista rola até a frase que está entrando
        var ra = area.getBoundingClientRect(), rf = f.el.getBoundingClientRect();
        if (rf.bottom > ra.bottom) area.scrollBy({ top: rf.bottom - ra.bottom + 16, behavior: 'smooth' });
        else if (rf.top < ra.top) area.scrollBy({ top: rf.top - ra.top - 16, behavior: 'smooth' });
      }
      S.k = k; S.f = f; S.fase = 'escreve'; S.t = 0;
      S.ate = reduzido.matches ? 1200 : (f.letras.length - 1) * MS_LETRA + LETRA_FADE;
    }
    function passo(agora) {
      S.quadro = 0;
      if (!E.lendo || p !== paginaAtual() || !area.isConnected) return;
      var dt = S.antes == null ? 0 : Math.min(100, agora - S.antes);
      S.antes = agora;
      if (fotosRodando()) S.t += dt;
      if (S.fase === 'escreve') {
        var f = S.f, alvo = Math.min(f.letras.length, Math.floor(S.t / MS_LETRA) + 1);
        while (f.mostradas < alvo) f.letras[f.mostradas++].classList.add('is-on');
        if (S.t >= S.ate) { f.el.classList.add('is-completa'); S.fase = 'espera'; S.t = 0; S.ate = 500; }
      } else if (S.fase === 'espera' && S.t >= S.ate) {
        if (S.k + 1 < frases.length) comecar(S.k + 1); else S.fase = 'fim';
      }
      if (S.fase !== 'fim') S.quadro = requestAnimationFrame(passo);
    }
    p.aoFechar = function () { if (S.quadro) cancelAnimationFrame(S.quadro); S.quadro = 0; p.ajustarFrases = null; };

    E.lendo = true;
    painel.hidden = false;
    painel.scrollTop = 0;
    void painel.offsetWidth;
    ajustarFrases();
    painel.classList.add('is-aberta');
    p.el.classList.add('materia--lendo');
    p.resumo.setAttribute('inert', '');
    voltar.focus({ preventScroll: true });
    atualizarControles();
    atualizarHash();
    S.quadro = requestAnimationFrame(passo);
  }

  function listaVendas(v, espera) {
    return el('ol', { class: 'vendas__lista' }, v.itens.map(function (x, k) {
      return el('li', { class: 'venda anim', style: atraso(espera + k * 160) }, [
        el('p', { class: 'venda__cliente' }, [
          el('span', { text: x.cliente }),
          el('span', { class: 'venda__x', 'aria-label': 'e', text: '×' }),
          el('span', { text: 'CARUSO' })
        ]),
        el('p', { class: 'venda__descricao', text: x.descricao })
      ]);
    }));
  }

  function listaDespedidas(a, espera) {
    return el('ul', { class: 'aniv__lista desp__lista' }, a.pessoas.map(function (x, k) {
      return el('li', { class: 'aniv__pessoa anim', style: atraso(espera + k * 90) }, [
        el('div', { class: 'aniv__foto' + (x.foto ? '' : ' aniv__foto--vazia') }, [
          x.foto ? el('img', { src: x.foto, alt: '', loading: 'lazy', decoding: 'async', draggable: 'false' })
                 : el('span', { 'aria-hidden': 'true', text: iniciais(x.nome) })
        ]),
        el('p', { class: 'aniv__nome', text: x.nome })
      ]);
    }));
  }

  // Despedidas e vendas do mês na mesma página (vendas: { juntoComDespedidas: true })
  function criarDespedidasEVendas(ed, a, v, n, total) {
    var titulo = a.titulo + ' e ' + v.titulo.charAt(0).toLowerCase() + v.titulo.slice(1);
    var sec = el('section', {
      class: 'pagina pagina--numeros pagina--desp pagina--vendas pagina--dv',
      'aria-roledescription': 'página',
      'aria-label': 'Página ' + n + ' de ' + total + ': ' + titulo
    }, [
      el('div', { class: 'aniv__conteudo' }, [
        el('header', { class: 'cabeca anim-fade', style: atraso(80) }, [
          el('img', { class: 'cabeca__logo', src: 'assets/img/logo-caruso-horizontal-branco.png', alt: 'CARUSO', width: 854, height: 120 }),
          el('p', { class: 'cabeca__jornal', text: 'The CARUSO News · ' + sigla(ed) })
        ]),
        el('div', { class: 'dv__corpo' }, [
          el('div', { class: 'dv__bloco dv__bloco--desp' }, [
            el('h2', { class: 'aniv__titulo anim', style: atraso(260), text: a.titulo }),
            a.texto ? el('p', { class: 'aniv__texto anim', style: atraso(380), text: a.texto }) : null,
            listaDespedidas(a, 520)
          ]),
          el('div', { class: 'dv__bloco dv__bloco--vendas' }, [
            el('h2', { class: 'aniv__titulo anim', style: atraso(700), text: v.titulo }),
            v.texto ? el('p', { class: 'aniv__texto anim', style: atraso(800), text: v.texto }) : null,
            listaVendas(v, 900)
          ])
        ])
      ]),
      paginador(n, total)
    ]);
    var palavras = contarPalavras(v.itens.map(function (x) { return x.cliente + ' ' + x.descricao; }).join(' '));
    return { tipo: 'despedidas-vendas', slug: 'despedidas-e-vendas', el: sec,
             duracao: Math.max(TEMPO_MIN, Math.min(TEMPO_MAX, 7000 + a.pessoas.length * 1200 + palavras / PPM * 60000)), titulo: titulo };
  }

  function criarVendas(ed, v, n, total) {
    var lista = listaVendas(v, 520);
    var sec = el('section', {
      class: 'pagina pagina--numeros pagina--vendas',
      'aria-roledescription': 'página',
      'aria-label': 'Página ' + n + ' de ' + total + ': ' + v.titulo
    }, [
      el('div', { class: 'aniv__conteudo' }, [
        el('header', { class: 'cabeca anim-fade', style: atraso(80) }, [
          el('img', { class: 'cabeca__logo', src: 'assets/img/logo-caruso-horizontal-branco.png', alt: 'CARUSO', width: 854, height: 120 }),
          el('p', { class: 'cabeca__jornal', text: 'The CARUSO News · ' + sigla(ed) })
        ]),
        el('div', { class: 'aniv__corpo' }, [
          el('div', { class: 'aniv__topo' }, [
            el('h2', { class: 'aniv__titulo anim', style: atraso(260), text: v.titulo }),
            v.texto ? el('p', { class: 'aniv__texto anim', style: atraso(380), text: v.texto }) : null
          ]),
          lista
        ])
      ]),
      paginador(n, total)
    ]);
    var palavras = contarPalavras(v.itens.map(function (x) { return x.cliente + ' ' + x.descricao; }).join(' '));
    return { tipo: 'vendas', slug: 'vendas-do-mes', el: sec, duracao: Math.max(TEMPO_MIN, Math.min(TEMPO_MAX, 5000 + palavras / PPM * 60000)), titulo: v.titulo };
  }

  function criarDespedidas(ed, a, n, total) {
    var lista = listaDespedidas(a, 520);
    var sec = el('section', {
      class: 'pagina pagina--numeros pagina--desp',
      'aria-roledescription': 'página',
      'aria-label': 'Página ' + n + ' de ' + total + ': ' + a.titulo
    }, [
      el('div', { class: 'aniv__conteudo' }, [
        el('header', { class: 'cabeca anim-fade', style: atraso(80) }, [
          el('img', { class: 'cabeca__logo', src: 'assets/img/logo-caruso-horizontal-branco.png', alt: 'CARUSO', width: 854, height: 120 }),
          el('p', { class: 'cabeca__jornal', text: 'The CARUSO News · ' + sigla(ed) })
        ]),
        el('div', { class: 'aniv__corpo' }, [
          el('div', { class: 'aniv__topo' }, [
            el('h2', { class: 'aniv__titulo anim', style: atraso(260), text: a.titulo }),
            a.texto ? el('p', { class: 'aniv__texto anim', style: atraso(380), text: a.texto }) : null
          ]),
          lista
        ])
      ]),
      paginador(n, total)
    ]);
    return { tipo: 'despedidas', slug: 'despedidas', el: sec, duracao: Math.max(TEMPO_MIN, 8000 + a.pessoas.length * 1200), titulo: a.titulo };
  }

  function iniciais(nome) {
    var partes = nome.trim().split(/\s+/);
    return ((partes[0] || '')[0] || '') + (partes.length > 1 ? partes[partes.length - 1][0] : '');
  }

  function criarAniversariantes(ed, a, n, total) {
    var lista = el('ul', { class: 'aniv__lista' + (a.pessoas.length > 6 ? ' aniv__lista--muitos' : ''), style: '--qtd:' + a.pessoas.length }, a.pessoas.map(function (x, k) {
      return el('li', { class: 'aniv__pessoa anim', style: atraso(520 + k * 110) }, [
        el('div', { class: 'aniv__foto' + (x.foto ? '' : ' aniv__foto--vazia') }, [
          x.foto ? el('img', { src: x.foto, alt: '', loading: 'lazy', decoding: 'async', draggable: 'false' })
                 : el('span', { 'aria-hidden': 'true', text: iniciais(x.nome) })
        ]),
        el('p', { class: 'aniv__nome', text: x.nome }),
        el('p', { class: 'aniv__data', text: x.data })
      ]);
    }));
    var sec = el('section', {
      class: 'pagina pagina--aniv',
      'aria-roledescription': 'página',
      'aria-label': 'Página ' + n + ' de ' + total + ': ' + a.titulo
    }, [
      el('div', { class: 'aniv__conteudo' }, [
        el('header', { class: 'cabeca anim-fade', style: atraso(80) }, [
          el('img', { class: 'cabeca__logo', src: 'assets/img/logo-caruso-horizontal.png', alt: 'CARUSO', width: 854, height: 120 }),
          el('p', { class: 'cabeca__jornal', text: 'The CARUSO News · ' + sigla(ed) })
        ]),
        el('div', { class: 'aniv__corpo' }, [
          el('div', { class: 'aniv__topo' }, [
            el('h2', { class: 'aniv__titulo anim', style: atraso(260), text: a.titulo }),
            a.texto ? el('p', { class: 'aniv__texto anim', style: atraso(380), text: a.texto }) : null
          ]),
          lista
        ])
      ]),
      paginador(n, total)
    ]);
    return { tipo: 'aniversariantes', slug: 'aniversariantes', el: sec, duracao: Math.max(TEMPO_MIN, 6000 + a.pessoas.length * 1800), titulo: a.titulo };
  }

  /* ------------------------------------------------------------------ */
  /* Página "Nossos números"                                             */
  /* ------------------------------------------------------------------ */

  function normalizarNumeros(d) {
    var n = d.numeros;
    if (!n || (!n.destaque && !(n.itens || []).length)) return null;
    var item = function (x) { return { valor: String(x.valor), texto: x.texto || '' }; };
    return {
      titulo: n.titulo || 'Nossos números',
      destaque: n.destaque ? Object.assign(item(n.destaque), { partes: (n.destaque.partes || []).map(item) }) : null,
      itens: (n.itens || []).map(item)
    };
  }

  function paraNumero(v) { return Number(String(v).replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '')) || 0; }

  function criarNumeros(ed, nm, n, total) {
    var contadores = [];
    function valor(v, classe, espera) {
      var e = el('p', { class: classe, text: v });
      contadores.push({ el: e, valor: v, espera: espera });
      return e;
    }
    var blocos = [];
    var d = nm.destaque;
    if (d) {
      var soma = d.partes.reduce(function (a, x) { return a + paraNumero(x.valor); }, 0) || 1;
      blocos.push(el('div', { class: 'num__destaque anim', style: atraso(420) }, [
        valor(d.valor, 'num__valor num__valor--grande', 700),
        el('p', { class: 'num__texto', text: d.texto }),
        d.partes.length ? el('div', { class: 'num__barra', 'aria-hidden': 'true' }, d.partes.map(function (x, k) {
          return el('span', { class: 'num__fatia num__fatia--' + (k % 3), style: 'flex-grow:' + paraNumero(x.valor) / soma + ';' + atraso(1100 + k * 150) });
        })) : null,
        d.partes.length ? el('ul', { class: 'num__partes' }, d.partes.map(function (x, k) {
          return el('li', { class: 'num__parte' }, [
            el('span', { class: 'num__ponto num__ponto--' + (k % 3), 'aria-hidden': 'true' }),
            valor(x.valor, 'num__valor num__valor--medio', 1000 + k * 150),
            el('p', { class: 'num__texto', text: x.texto })
          ]);
        })) : null
      ]));
    }
    if (nm.itens.length) {
      blocos.push(el('ul', { class: 'num__itens' }, nm.itens.map(function (x, k) {
        return el('li', { class: 'num__item anim', style: atraso(640 + k * 140) }, [
          valor(x.valor, 'num__valor num__valor--grande', 900 + k * 150),
          el('p', { class: 'num__texto', text: x.texto })
        ]);
      })));
    }
    var sec = el('section', {
      class: 'pagina pagina--numeros',
      'aria-roledescription': 'página',
      'aria-label': 'Página ' + n + ' de ' + total + ': ' + nm.titulo
    }, [
      el('div', { class: 'num__conteudo' }, [
        el('header', { class: 'cabeca anim-fade', style: atraso(80) }, [
          el('img', { class: 'cabeca__logo', src: 'assets/img/logo-caruso-horizontal-branco.png', alt: 'CARUSO', width: 854, height: 120 }),
          el('p', { class: 'cabeca__jornal', text: 'The CARUSO News · ' + sigla(ed) })
        ]),
        el('h2', { class: 'num__titulo anim', style: atraso(260), text: nm.titulo }),
        el('div', { class: 'num__corpo' + (blocos.length > 1 ? '' : ' num__corpo--unico') }, blocos)
      ]),
      paginador(n, total)
    ]);
    var p = { tipo: 'numeros', slug: 'nossos-numeros', el: sec, duracao: Math.max(TEMPO_MIN, 14000), titulo: nm.titulo };
    p.contar = function () {
      p.contagem = {};
      var token = p.contagem;
      contadores.forEach(function (c) { contarValor(c.el, c.valor, c.espera, token, function () { return p.contagem; }); });
    };
    return p;
  }

  /* ------------------------------------------------------------------ */
  /* Página de dicas culturais                                           */
  /* ------------------------------------------------------------------ */

  function normalizarDicas(d) {
    var c = d.dicas;
    if (!c || !(c.itens || []).length) return null;
    return {
      titulo: c.titulo || 'Dicas culturais',
      autor: c.autor || '', funcao: c.funcao || '',
      introducao: c.introducao || '', fechamento: c.fechamento || '',
      itens: c.itens.map(function (x) {
        return { tipo: x.tipo || '', titulo: x.titulo || '', meta: x.meta || '', texto: x.texto || '', capa: x.capa ? caminho(d.id, x.capa) : '' };
      })
    };
  }

  var dicaDialog = null, dicaAtual = null;
  function abrirDica(c, k) {
    if (!dicaDialog) {
      dicaDialog = el('dialog', { class: 'dica-painel', 'aria-labelledby': 'dica-titulo' });
      document.body.appendChild(dicaDialog);
      dicaDialog.addEventListener('close', function () {
        E.dica = false; ultimoT = null; atualizarControles();
        var b = dicaAtual && paginaAtual() && paginaAtual().el.querySelectorAll('.dica')[dicaAtual.k];
        if (b) b.focus({ preventScroll: true });
      });
      dicaDialog.addEventListener('click', function (e) { if (e.target === dicaDialog) dicaDialog.close(); });
      dicaDialog.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' && dicaAtual) { e.preventDefault(); mostrarDica(dicaAtual.c, dicaAtual.k + 1); }
        if (e.key === 'ArrowLeft' && dicaAtual) { e.preventDefault(); mostrarDica(dicaAtual.c, dicaAtual.k - 1); }
      });
    }
    mostrarDica(c, k);
    E.dica = true;
    if (typeof dicaDialog.showModal === 'function') dicaDialog.showModal(); else dicaDialog.setAttribute('open', '');
    atualizarControles();
  }
  function mostrarDica(c, k) {
    var n = c.itens.length;
    k = (k + n) % n;
    dicaAtual = { c: c, k: k };
    var x = c.itens[k];
    Contador.evento('Dica cultural', E.edicao, 'dicas-culturais', x.tipo + ': ' + x.titulo);
    var fechar = el('button', { class: 'dica-painel__fechar', type: 'button', 'aria-label': 'Fechar', html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' });
    fechar.addEventListener('click', function () { dicaDialog.close(); });
    var nav = null;
    if (n > 1) {
      var prox = c.itens[(k + 1) % n];
      var bProx = el('button', { class: 'dica-painel__proxima', type: 'button' }, [el('small', { text: 'Próxima dica' }), el('span', { text: prox.tipo + ': ' + prox.titulo })]);
      bProx.insertAdjacentHTML('beforeend', seta('dir'));
      bProx.addEventListener('click', function () { mostrarDica(c, k + 1); });
      nav = el('div', { class: 'dica-painel__nav' }, [bProx]);
    }
    dicaDialog.innerHTML = '';
    dicaDialog.appendChild(el('div', { class: 'dica-painel__caixa' }, [
      fechar,
      x.capa ? el('div', { class: 'dica-painel__capa' }, [el('img', { src: x.capa, alt: 'Capa de ' + x.titulo })]) : null,
      el('div', { class: 'dica-painel__texto' }, [
        el('p', { class: 'dica__tipo', text: x.tipo }),
        el('h2', { class: 'dica-painel__titulo', id: 'dica-titulo', text: x.titulo }),
        x.meta ? el('p', { class: 'dica__meta', text: x.meta }) : null,
        el('div', { class: 'corpo', html: textoParaHtml(x.texto) }),
        k === n - 1 && c.fechamento ? el('p', { class: 'dica-painel__fecho', text: c.fechamento }) : null,
        nav
      ])
    ]));
    var t = dicaDialog.querySelector('.dica-painel__texto'); if (t) t.scrollTop = 0;
  }

  function criarDicas(ed, c, n, total) {
    var lista = el('ul', { class: 'dicas__lista' }, c.itens.map(function (x, k) {
      var b = el('button', { class: 'dica', type: 'button', 'aria-label': x.tipo + ': ' + x.titulo + '. Ver indicação' }, [
        el('span', { class: 'dica__capa' }, [x.capa ? el('img', { src: x.capa, alt: '', loading: 'lazy', decoding: 'async', draggable: 'false' }) : null]),
        el('span', { class: 'dica__info' }, [
          el('span', { class: 'dica__tipo', text: x.tipo }),
          el('span', { class: 'dica__titulo', text: x.titulo }),
          x.meta ? el('span', { class: 'dica__meta', text: x.meta }) : null,
          el('span', { class: 'dica__mais', html: 'Saiba mais ' + seta('dir') })
        ])
      ]);
      b.addEventListener('click', function () { abrirDica(c, k); });
      return el('li', { class: 'anim', style: atraso(560 + k * 140) }, [b]);
    }));
    var sec = el('section', {
      class: 'pagina pagina--dicas',
      'aria-roledescription': 'página',
      'aria-label': 'Página ' + n + ' de ' + total + ': ' + c.titulo
    }, [
      el('div', { class: 'dicas__conteudo' }, [
        el('header', { class: 'cabeca anim-fade', style: atraso(80) }, [
          el('img', { class: 'cabeca__logo', src: 'assets/img/logo-caruso-horizontal.png', alt: 'CARUSO', width: 854, height: 120 }),
          el('p', { class: 'cabeca__jornal', text: 'The CARUSO News · ' + sigla(ed) })
        ]),
        el('div', { class: 'dicas__corpo' }, [
          el('div', { class: 'dicas__topo' }, [
            el('h2', { class: 'dicas__titulo anim', style: atraso(260), text: c.titulo }),
            c.autor ? el('p', { class: 'materia__autor dicas__autor anim', style: atraso(360) }, [
              'Neste mês por ', el('strong', { text: c.autor }), c.funcao ? el('span', { text: ', ' + c.funcao }) : null
            ]) : null,
            c.introducao ? el('p', { class: 'dicas__intro anim', style: atraso(440), text: c.introducao }) : null,
            c.fechamento ? el('p', { class: 'dicas__fecho anim', style: atraso(1000), text: c.fechamento }) : null
          ]),
          lista
        ])
      ]),
      paginador(n, total)
    ]);
    var palavras = contarPalavras([c.titulo, c.introducao].concat(c.itens.map(function (x) { return x.tipo + ' ' + x.titulo + ' ' + x.meta; })).join(' '));
    return { tipo: 'dicas', slug: 'dicas-culturais', el: sec, duracao: Math.max(TEMPO_MIN, Math.min(TEMPO_MAX, 6000 + palavras / PPM * 60000)), titulo: c.titulo };
  }

  // mostrarCelular: "0% 50%" → no celular, mostra só essa faixa vertical da foto (de cima para baixo)
  function faixa(v) {
    var r = /^\s*(\d+(?:\.\d+)?)%?\s+(\d+(?:\.\d+)?)%?\s*$/.exec(v || '');
    if (!r) return null;
    var ini = Number(r[1]) / 100, fim = Number(r[2]) / 100;
    return fim > ini ? { ini: ini, esc: 1 / (fim - ini) } : null;
  }

  function criarMateria(ed, m, i, total, n) {
    n = n || i + 2; // número da página (a capa é a 1)
    var p = { tipo: 'materia', m: m, indice: i, duracao: duracaoMateria(m), titulo: m.titulo, fotoAtual: 0, slides: [],
              tempoFoto: m.tempoFoto ? m.tempoFoto * 1000 : TEMPO_FOTO, temposFoto: [], videos: [] };

    // Foto(s) e trechos de vídeo
    var palco = el('div', { class: 'foto__palco' });
    m.fotos.forEach(function (f, k) {
      var fig = slideDeFoto(p, f, k, k === 0 && n <= 3 ? 'eager' : 'lazy');
      p.slides.push(fig);
      palco.appendChild(fig);
    });
    // Corte seco: a foto troca exatamente quando o movimento dela termina,
    // para o movimento de uma emendar no da próxima (o relógio fica só de reserva)
    if (m.corte) palco.addEventListener('animationend', function (e) {
      if (e.animationName !== 'zoom-vai-volta' || p !== paginaAtual()) return;
      if (e.target.closest('.foto__slide') !== p.slides[p.fotoAtual]) return;
      E.decorridoFoto = 0;
      trocarFoto(p, p.fotoAtual + 1);
    });
    p.credito = el('span', { class: 'foto__credito-texto' });
    p.legenda = el('p', { class: 'foto__legenda' });
    var credito = el('p', { class: 'foto__credito anim-fade', style: atraso(900) }, [p.credito]);
    var foto = el('div', {
      class: 'materia__foto' + (m.fotos.length ? '' : ' materia__foto--vazia') + (m.corte ? ' materia__foto--corte' : ''),
      style: '--foto-dur:' + (m.corte ? p.tempoFoto : p.tempoFoto + 1600) + 'ms',
      role: m.fotos.length ? 'img' : null,
      'aria-label': m.fotos.length ? (m.fotos[0].legenda || 'Fotos da matéria') : null
    }, [
      palco,
      credito,
      p.legenda,
      m.fotos.length ? botaoAmpliar() : null,
      el('p', { class: 'foto__numero anim', style: atraso(550), 'aria-hidden': 'true', text: dois(i + 1) })
    ]);
    atualizarCredito(p, 0, true);

    // Resumo da página
    var topicos = m.topicos.length ? el('ol', { class: 'topicos' }, m.topicos.map(function (t, k) {
      return el('li', { class: 'anim', style: atraso(720 + k * 130) }, [
        el('span', { class: 'topicos__n', 'aria-hidden': 'true', text: dois(k + 1) }),
        el('span', { class: 'topicos__t', text: t })
      ]);
    })) : null;

    var lerMais = null;
    if (m.texto) {
      lerMais = el('button', { class: 'ler-mais anim', type: 'button', style: atraso(1250), html: 'Ler matéria inteira ' + seta('dir') });
      lerMais.addEventListener('click', function () { abrirLeitura(); });
      p.lerMais = lerMais;
    }

    var video = m.video ? botaoVideo(m.video, 'anim', atraso(1350)) : null;
    var acoes = (lerMais || video) ? el('div', { class: 'materia__acoes' }, [lerMais, video]) : null;

    var indicador = null;
    if (m.indicador) {
      var valor = el('p', { class: 'indicador__valor', text: m.indicador.valor });
      p.valorEl = valor;
      indicador = el('div', { class: 'indicador anim', style: atraso(1000) }, [
        el('span', { class: 'indicador__barra anim-traco-v', style: atraso(1100) }),
        el('div', { class: 'indicador__dado' }, [valor, m.indicador.texto ? el('p', { class: 'indicador__texto', text: m.indicador.texto }) : null])
      ]);
    }

    var resumo = p.resumo = el('div', { class: 'materia__resumo' }, [
      el('header', { class: 'cabeca anim-fade', style: atraso(80) }, [
        el('img', { class: 'cabeca__logo', src: m.quadro ? 'assets/img/logo-caruso-horizontal-branco.png' : 'assets/img/logo-caruso-horizontal.png', alt: 'CARUSO', width: 854, height: 120 }),
        el('p', { class: 'cabeca__jornal', text: 'The CARUSO News · ' + sigla(ed) })
      ]),
      m.quadro ? marcaQuadro(m.quadro, 'anim' + (m.abertura ? ' quadro-marca--grande' : ''), atraso(260)) : null,
      el('h2', { class: 'materia__titulo anim' + (m.titulo.length > 75 ? ' materia__titulo--longo' : ''), style: atraso(380), id: 'titulo-' + m.slug, text: m.titulo }),
      m.resumo ? el('p', { class: 'materia__linha-apoio anim', style: atraso(540), text: m.resumo }) : null,
      m.autores.length ? el('p', { class: 'materia__autor anim', style: atraso(620) }, ['Por '].concat(assinatura(m))) : null,
      topicos && m.abertura ? el('p', { class: 'topicos__rotulo anim', style: atraso(660), text: 'Nesta edição da coluna' }) : null,
      topicos,
      (acoes || indicador) ? el('div', { class: 'materia__base' }, [acoes, indicador]) : null
    ]);

    p.leitura = el('div', { class: 'leitura', hidden: true, tabindex: '-1', role: 'region', 'aria-label': 'Matéria inteira' });

    p.el = el('section', {
      class: 'pagina pagina--materia' + (m.quadro ? ' materia--quadro' : '') + (m.abertura ? ' materia--abertura' : ''),
      'aria-roledescription': 'página',
      'aria-label': 'Página ' + n + ' de ' + total + ': ' + m.titulo
    }, [
      foto,
      el('div', { class: 'materia__conteudo' }, [resumo, p.leitura, paginador(n, total)])
    ]);
    if (m.confete) p.confete = criarConfete(p);
    return p;
  }

  // "Fulana, Função, e Beltrana, Função": um ou mais autores, nomes em negrito
  function assinatura(m) {
    var partes = [], n = m.autores.length;
    m.autores.forEach(function (a, i) {
      if (i > 0) partes.push(i === n - 1 ? (m.autores[i - 1].funcao ? ', e ' : ' e ') : ', ');
      partes.push(el('strong', { text: a.nome }));
      if (a.funcao) partes.push(el('span', { text: ', ' + a.funcao }));
    });
    return partes;
  }

  /* ------------------------------------------------------------------ */
  /* Confete: poucos papeizinhos caindo devagar do topo da página, só na */
  /* faixa da linha do cabeçalho. Podem passar pelo cabeçalho, mas somem */
  /* com fade antes de chegar à margem em volta do título e do subtítulo.*/
  /* ------------------------------------------------------------------ */

  function criarConfete(p) {
    var tela = el('canvas', { class: 'confete', 'aria-hidden': 'true' });
    p.el.appendChild(tela);
    var ctx = tela.getContext('2d');
    var cabeca = p.el.querySelector('.materia__resumo .cabeca');
    var textos = [].slice.call(p.el.querySelectorAll('.foto__numero, .foto__credito-texto, .materia__resumo .quadro-marca, .materia__resumo .materia__titulo, .materia__resumo .materia__linha-apoio'));
    var CORES = ['#ff5fa2', '#ffb627', '#2ec4b6', '#ff7a45', '#1f6fe0', '#a78bfa'];
    var pecas = [], quadro = 0, antes = null, W = 0, H = 0, dpr = 1;

    function medir() {
      var r = p.el.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (Math.round(r.width * dpr) !== tela.width || Math.round(r.height * dpr) !== tela.height) {
        tela.width = Math.round(r.width * dpr); tela.height = Math.round(r.height * dpr);
      }
      W = r.width; H = r.height;
      return r;
    }

    // Faixa do confete (largura da linha do cabeçalho) e as linhas de texto que ele não pode tocar,
    // cada uma já com a margem em volta
    function mapa(rp) {
      if (!cabeca) return null;
      var c = cabeca.getBoundingClientRect();
      var m = Math.max(12, Math.min(24, H * 0.026));
      var rets = [], fundo = -Infinity;
      textos.forEach(function (t) {
        var faixa = document.createRange();
        faixa.selectNodeContents(t);
        [].forEach.call(faixa.getClientRects(), function (r) {
          if (!r.width || !r.height) return;
          rets.push({ l: r.left - rp.left - m, t: r.top - rp.top - m, r: r.right - rp.left + m, b: r.bottom - rp.top + m });
          fundo = Math.max(fundo, r.bottom - rp.top + m);
        });
      });
      if (!rets.length) return null;
      return { l: c.left - rp.left, r: c.right - rp.left, rets: rets, fundo: fundo };
    }

    function distancia(z, x, y) {
      var d = Infinity;
      for (var k = 0; k < z.rets.length; k++) {
        var r = z.rets[k];
        var dx = Math.max(r.l - x, 0, x - r.r), dy = Math.max(r.t - y, 0, y - r.b);
        d = Math.min(d, Math.sqrt(dx * dx + dy * dy));
      }
      return d;
    }

    function nova(z, espera) {
      var u = Math.max(0.75, Math.min(1.3, H / 850));
      var larg = (5.5 + Math.random() * 3) * u, alt = (10 + Math.random() * 5) * u;
      var folga = alt / 2 + 2;
      return {
        x: z.l + folga + Math.random() * Math.max(0, z.r - z.l - 2 * folga), y: -14 * u,
        vy: H * (0.032 + Math.random() * 0.026),           // devagar: 3 a 6% da altura por segundo
        bal: (6 + Math.random() * 10) * u, w: 0.7 + Math.random() * 0.9, fase: Math.random() * 6.28,
        giro: Math.random() * 6.28, vg: (Math.random() - 0.5) * 2.2,
        vira: Math.random() * 6.28, vv: 1.6 + Math.random() * 2.2,
        larg: larg, alt: alt, folga: folga,
        redondo: Math.random() < 0.28,
        cor: CORES[(Math.random() * CORES.length) | 0],
        espera: espera, t: 0
      };
    }

    function quantas(z) { return Math.max(6, Math.min(12, Math.round((z.r - z.l) / 55))); }

    function passo(agora) {
      quadro = 0;
      if (p !== paginaAtual() || !p.el.classList.contains('is-ativa') || E.lendo) { parar(); return; }
      var dt = antes == null ? 0 : Math.min(0.05, (agora - antes) / 1000);
      antes = agora;
      if (jornal.classList.contains('fotos-pausadas')) dt = 0;  // pausa junto com o jornal
      var rp = medir(), z = mapa(rp);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (!z) { quadro = requestAnimationFrame(passo); return; }
      while (pecas.length < quantas(z)) pecas.push(nova(z, Math.random() * 1.6));
      var esmaece = Math.max(26, Math.min(48, H * 0.05));
      for (var k = 0; k < pecas.length; k++) {
        var c = pecas[k];
        if (c.espera > 0) { c.espera -= dt; continue; }
        c.t += dt;
        c.y += c.vy * dt;
        c.giro += c.vg * dt;
        c.vira += c.vv * dt;
        // balança, mas sem sair da faixa do cabeçalho
        var x = Math.min(z.r - c.folga, Math.max(z.l + c.folga, c.x + Math.sin(c.fase + c.t * c.w) * c.bal));
        var d = distancia(z, x, c.y) - c.folga;            // folga = meio confete: a borda do papel também não encosta
        var a = Math.min(1, d / esmaece, (z.fundo - c.y) / esmaece);   // quem passa ao lado some antes do fim do subtítulo
        a = Math.min(a, Math.max(0, (c.y + 14) / 24));                // entra suave pelo topo
        if (d <= 0 || (a <= 0.01 && c.y > 0)) { pecas[k] = nova(z, 0.2 + Math.random() * 1.4); continue; }
        ctx.save();
        ctx.globalAlpha = a * 0.92;
        ctx.translate(x, c.y);
        ctx.rotate(c.giro);
        ctx.fillStyle = c.cor;
        var vira = Math.max(0.18, Math.abs(Math.cos(c.vira)));
        if (c.redondo) { ctx.beginPath(); ctx.ellipse(0, 0, c.larg * 0.62, c.larg * 0.62 * vira, 0, 0, 6.2832); ctx.fill(); }
        else ctx.fillRect(-c.larg / 2, -c.alt * vira / 2, c.larg, c.alt * vira);
        ctx.restore();
      }
      quadro = requestAnimationFrame(passo);
    }

    function parar() {
      if (quadro) cancelAnimationFrame(quadro);
      quadro = 0; antes = null; pecas = [];
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, tela.width, tela.height);
    }

    return {
      iniciar: function () {
        parar();
        if (reduzido.matches) return;
        quadro = requestAnimationFrame(passo);
      }
    };
  }

  function atualizarCredito(p, k, imediato) {
    var f = p.m.fotos[k];
    var txt = f && f.credito ? (/^foto/i.test(f.credito) ? f.credito : 'Foto: ' + f.credito) : '';
    var leg = f && f.legenda ? f.legenda : '';
    p.legenda.textContent = leg;
    p.legenda.hidden = !leg;
    if (imediato || reduzido.matches) { p.credito.textContent = txt; return; }
    if (p.credito.textContent === txt) return;
    p.credito.style.opacity = '0';
    setTimeout(function () { p.credito.textContent = txt; p.credito.style.opacity = ''; }, 500);
  }

  function montar(ed) {
    sairLeituraSilenciosa();
    paginasEl.innerHTML = '';
    progressoEl.innerHTML = '';
    var juntas = !!(ed.despedidas && ed.vendas && ed.vendas.junto);
    var total = ed.materias.length + 1 + (ed.depoimentos ? 1 : 0) + (ed.aniversariantes ? 1 : 0) + (ed.numeros ? 1 : 0) + (ed.dicas ? 1 : 0) + (ed.despedidas ? 1 : 0) + (ed.vendas && !juntas ? 1 : 0);
    E.edicao = ed;
    Contador.abertura(ed);
    // depoimentos: logo depois da matéria indicada em depoisDaMateria (padrão: depois de todas)
    // matérias com noFimDaEdicao: true vão para depois das páginas extras (última página da edição)
    var principais = ed.materias.filter(function (m) { return !m.noFim; });
    var finais = ed.materias.filter(function (m) { return m.noFim; });
    var nMat = principais.length;
    var posDepo = !ed.depoimentos ? -1 : ed.depoimentos.depoisDaMateria == null || isNaN(ed.depoimentos.depoisDaMateria)
      ? nMat : Math.max(0, Math.min(nMat, ed.depoimentos.depoisDaMateria));
    E.paginas = [criarCapa(ed, total)];
    for (var i = 0; i <= nMat; i++) {
      if (i === posDepo) E.paginas.push(criarDepoimentos(ed, ed.depoimentos, E.paginas.length + 1, total));
      if (i < nMat) E.paginas.push(criarMateria(ed, principais[i], i, total, E.paginas.length + 1));
    }
    if (ed.aniversariantes) E.paginas.push(criarAniversariantes(ed, ed.aniversariantes, E.paginas.length + 1, total));
    if (ed.numeros) E.paginas.push(criarNumeros(ed, ed.numeros, E.paginas.length + 1, total));
    if (juntas) E.paginas.push(criarDespedidasEVendas(ed, ed.despedidas, ed.vendas, E.paginas.length + 1, total));
    else {
      if (ed.despedidas) E.paginas.push(criarDespedidas(ed, ed.despedidas, E.paginas.length + 1, total));
      if (ed.vendas) E.paginas.push(criarVendas(ed, ed.vendas, E.paginas.length + 1, total));
    }
    if (ed.dicas) E.paginas.push(criarDicas(ed, ed.dicas, E.paginas.length + 1, total));
    finais.forEach(function (m, k) { E.paginas.push(criarMateria(ed, m, nMat + k, total, E.paginas.length + 1)); });
    E.paginas.forEach(function (p, k) {
      p.el.setAttribute('inert', '');
      p.el.setAttribute('aria-hidden', 'true');
      paginasEl.appendChild(p.el);
      var seg = el('button', { class: 'segmento', type: 'button', 'aria-label': 'Ir para a página ' + (k + 1) + ': ' + p.titulo }, [el('span', null, [el('i')])]);
      seg.addEventListener('click', function () { ir(k, { manual: true }); });
      p.seg = seg.querySelector('i');
      p.ultimoProgresso = -1;
      progressoEl.appendChild(seg);
    });
    E.atual = -1;
    document.title = 'The CARUSO News | ' + ed.nome;
    ajustarPaginas();
    // As fontes podem terminar de carregar depois: recalcula o encaixe das páginas.
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajustarPaginas);
  }

  // Se o conteúdo de uma página não couber na tela, usa uma versão mais compacta
  // Quanto o conteúdo do resumo passa da altura disponível. Usa offsetTop/offsetHeight,
  // que ignoram o deslocamento das animações de entrada.
  function excesso(r) {
    var filhos = Array.prototype.filter.call(r.children, function (c) { return c.offsetParent !== null; });
    if (!filhos.length) return 0;
    var pri = filhos[0], ult = filhos[filhos.length - 1];
    var cs = getComputedStyle(r);
    var topo = pri.offsetTop - parseFloat(getComputedStyle(pri).marginTop);
    var fim = ult.offsetTop + ult.offsetHeight + parseFloat(getComputedStyle(ult).marginBottom);
    return fim - topo + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) - r.clientHeight;
  }

  // No computador, a base do contorno da marca fica alinhada à linha de base da palavra "News".
  var telaRetrato = window.matchMedia('(max-width: 760px), (max-aspect-ratio: 4/5)');
  function alinharMonte(capa) {
    var monte = capa.querySelector('.capa__monte');
    var linha = capa.querySelectorAll('.capa__titulo .linha')[2];
    if (!monte || !linha) return;
    monte.style.bottom = '';
    if (telaRetrato.matches) return;
    var marca = document.createElement('span');
    marca.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    linha.appendChild(marca);
    var base = marca.getBoundingClientRect().top;
    linha.removeChild(marca);
    var pr = capa.getBoundingClientRect();
    var mr = monte.getBoundingClientRect();
    if (!pr.height || !mr.height) return;
    var escala = pr.height / capa.offsetHeight || 1;
    // o traço da base fica 3 unidades acima do fim do desenho (viewBox 85–391, base em 388)
    var folga = mr.height * 3 / 306;
    monte.style.bottom = Math.round((pr.bottom - base - folga) / escala * 10) / 10 + 'px';
  }

  function ajustarPaginas() {
    var capa = E.paginas[0] && E.paginas[0].tipo === 'capa' ? E.paginas[0].el : null;
    if (capa) alinharMonte(capa);
    E.paginas.forEach(function (p) {
      if (p.ajustar) p.ajustar();
      if (p.ajustarFrases) p.ajustarFrases();
      if (p.tipo !== 'materia') return;
      p.el.classList.remove('materia--compacta', 'materia--mini', 'foto-cel-ampla');
      p.el.style.removeProperty('--foto-cel');
      if (excesso(p.resumo) > 2) p.el.classList.add('materia--compacta');
      if (excesso(p.resumo) > 2) p.el.classList.add('materia--mini');
      ampliarFotoCelular(p);
    });
  }
  // No celular, a foto fica no alto da página. Se o texto deixa espaço sobrando embaixo,
  // a foto cresce para ocupar esse espaço (até 42% da página): mais foto, enquadramento melhor.
  function ampliarFotoCelular(p) {
    if (!telaRetrato.matches || !p.m.fotos.length) return;
    var foto = p.el.querySelector('.materia__foto');
    var H = p.el.clientHeight, atual = foto.offsetHeight;
    if (!H || !atual) return;
    var folga = sobraNoResumo(p.resumo) - Math.max(14, H * 0.025);   // deixa um respiro antes do botão
    var alvo = Math.min(H * 0.42, atual + folga);
    if (alvo - atual < 8) return;
    p.el.style.setProperty('--foto-cel', Math.floor(alvo) + 'px');
    p.el.classList.add('foto-cel-ampla');
    var sobra = excesso(p.resumo);
    if (sobra > 0) p.el.style.setProperty('--foto-cel', Math.floor(alvo - sobra - 1) + 'px');
  }

  // Espaço vazio no resumo (a base com o botão fica presa embaixo por margin-top: auto)
  function sobraNoResumo(r) {
    var filhos = Array.prototype.filter.call(r.children, function (c) { return c.offsetParent !== null; });
    var k = filhos.findIndex(function (c) { return c.classList.contains('materia__base'); });
    if (k < 1) return -excesso(r);
    var ant = filhos[k - 1];
    return filhos[k].offsetTop - (ant.offsetTop + ant.offsetHeight + parseFloat(getComputedStyle(ant).marginBottom)) - Math.max(0, excesso(r));
  }

  var timerAjuste;
  window.addEventListener('resize', function () { clearTimeout(timerAjuste); timerAjuste = setTimeout(ajustarPaginas, 200); });

  /* ------------------------------------------------------------------ */
  /* Navegação entre páginas                                             */
  /* ------------------------------------------------------------------ */

  function paginaAtual() { return E.paginas[E.atual]; }

  function ir(i, op) {
    op = op || {};
    var n = E.paginas.length;
    if (!n) return;
    i = Math.max(0, Math.min(n - 1, i));
    if (E.lendo) fecharLeitura({ semFoco: true });
    var mudou = i !== E.atual;
    E.atual = i;
    E.decorrido = 0;
    E.decorridoFoto = 0;
    E.fim = false;

    E.paginas.forEach(function (p, k) {
      var ativa = k === i;
      if (ativa && !mudou) { p.el.classList.remove('is-ativa'); void p.el.offsetWidth; }
      p.el.classList.toggle('is-ativa', ativa);
      if (ativa) { p.el.removeAttribute('inert'); p.el.setAttribute('aria-hidden', 'false'); }
      else { p.el.setAttribute('inert', ''); p.el.setAttribute('aria-hidden', 'true'); }
    });

    var p = E.paginas[i];
    E.paginas.forEach(function (q) { if (q !== p) pararVideos(q); });
    Contador.pagina(E.edicao, p);
    if (p.tipo === 'materia') {
      reiniciarFotos(p);
      contarIndicador(p);
      if (p.confete) p.confete.iniciar();
    }
    if (p.contar) p.contar();
    carregarFotos(p);
    if (E.paginas[i + 1]) carregarFotos(E.paginas[i + 1]);
    if (op.manual) anunciar('Página ' + (i + 1) + ' de ' + n + ': ' + p.titulo);
    atualizarControles();
    atualizarHash();
  }

  function fimDaPagina() {
    if (E.atual < E.paginas.length - 1) ir(E.atual + 1);
    else {
      E.fim = true;
      Contador.evento('Fim da edição', E.edicao, '', '');
      E.decorrido = paginaAtual().duracao;
      atualizarControles();
      anunciar('Fim da edição.');
    }
  }

  function carregarFotos(p) {
    if (p && !p.slides) { p.el.querySelectorAll('img[loading="lazy"]').forEach(function (img) { img.loading = 'eager'; }); return; }
    if (!p) return;
    p.slides.forEach(function (s) { s.querySelectorAll('img').forEach(function (img) { if (img.loading === 'lazy') img.loading = 'eager'; }); });
    if (p.videos) p.videos.forEach(function (v) { if (v && v.preload === 'none') v.preload = 'metadata'; });
  }

  function reiniciarFotos(p) {
    if (!p.slides.length) return;
    p.fotoAtual = 0;
    p.passo = 0;
    p.slides.forEach(function (s) { s.classList.remove('is-ativa'); });
    void p.slides[0].offsetWidth;
    sentidoDoGiro(p, p.slides[0]);
    p.slides[0].classList.add('is-ativa');
    atualizarCredito(p, 0, true);
    if (p.videos && p.videos[0]) recomecarVideo(p.videos[0]);
  }

  // Trechos de vídeo no carrossel: tocam sem som só quando o slide está na tela e as fotos estão rodando
  function recomecarVideo(v) { try { v.currentTime = 0; } catch (e) {} }
  function sincronizarVideos(p) {
    var ativo = p === paginaAtual() && fotosRodando();
    p.videos.forEach(function (v, k) {
      if (!v) return;
      if (ativo && k === p.fotoAtual) {
        if (v.paused) { if (v.preload === 'none') v.preload = 'auto'; var r = v.play(); if (r && r.catch) r.catch(function () {}); }
      } else if (!v.paused) v.pause();
    });
  }
  function pararVideos(p) { if (p && p.videos) p.videos.forEach(function (v) { if (v && !v.paused) v.pause(); }); }

  function trocarFoto(p, k) {
    var n = p.slides.length;
    if (n < 2) return;
    k = ((k % n) + n) % n;
    p.slides[p.fotoAtual].classList.remove('is-ativa');
    p.fotoAtual = k;
    p.passo = (p.passo || 0) + 1;
    sentidoDoGiro(p, p.slides[k]);
    p.slides[k].classList.add('is-ativa');
    atualizarCredito(p, k);
    if (p.videos && p.videos[k]) recomecarVideo(p.videos[k]);
  }

  // Matérias com corte seco: o giro troca de sentido a cada foto que entra
  function sentidoDoGiro(p, slide) {
    if (p.m && p.m.corte) slide.style.setProperty('--giro', (p.passo || 0) % 2 ? '-1' : '1');
  }

  // Número em destaque "conta" até o valor final (ex.: 0 → 42%)
  function contarIndicador(p) {
    if (!p.valorEl) return;
    p.contagem = {};
    contarValor(p.valorEl, p.m.indicador.valor, 1050, p.contagem, function () { return p.contagem; });
  }

  // Anima um número de 0 até o valor final ("1.200", "30,7%", "166"...).
  function contarValor(alvoEl, final, espera, token, atual) {
    var r = /^(\D*?)(\d{1,3}(?:\.\d{3})+|\d+)(,\d+)?(.*)$/.exec(final);
    if (!r || reduzido.matches) { alvoEl.textContent = final; return; }
    var inteiro = Number(r[2].replace(/\./g, ''));
    var dec = r[3] ? r[3].length - 1 : 0;
    var alvo = inteiro + (dec ? Number('0.' + r[3].slice(1)) : 0);
    var fmt = new Intl.NumberFormat('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: r[2].indexOf('.') > -1 });
    alvoEl.textContent = r[1] + fmt.format(0) + r[4];
    var inicio = null, DUR = 1500;
    function passo(t) {
      if (atual() !== token) return;
      if (inicio == null) inicio = t;
      var x = (t - inicio - espera) / DUR;
      if (x < 0) { requestAnimationFrame(passo); return; }
      if (x >= 1) { alvoEl.textContent = final; return; }
      var e = 1 - Math.pow(1 - x, 3);
      alvoEl.textContent = r[1] + fmt.format(dec ? alvo * e : Math.round(alvo * e)) + r[4];
      requestAnimationFrame(passo);
    }
    requestAnimationFrame(passo);
  }

  function botaoAmpliar() {
    var b = el('button', {
      class: 'foto__ampliar', type: 'button', 'aria-label': 'Ver fotos ampliadas', title: 'Ver fotos ampliadas',
      html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>'
    });
    b.addEventListener('click', function () { var p = paginaAtual(); if (p && p.m && p.m.fotos && p.m.fotos.length) abrirGaleria(p, p.fotoAtual); });
    return b;
  }

  /* ------------------------------------------------------------------ */
  /* Galeria: fotos ampliadas com biblioteca de miniaturas               */
  /* ------------------------------------------------------------------ */

  var galeria = $('galeria');
  var G = { p: null, i: 0, miniaturas: [] };
  // trechos de vídeo aparecem na galeria com controles (dá para ligar o som)
  var galeriaVideo = el('video', { class: 'galeria__video', playsinline: '', loop: '', controls: '', preload: 'none', hidden: true });
  galeriaVideo.muted = true;
  $('galeria-img').parentNode.insertBefore(galeriaVideo, $('galeria-img'));

  function abrirGaleria(p, i) {
    G.p = p;
    var lista = $('galeria-miniaturas');
    lista.innerHTML = '';
    G.miniaturas = p.m.fotos.map(function (f, k) {
      var b = el('button', { class: 'galeria__mini' + (f.video ? ' galeria__mini--video' : ''), type: 'button', 'aria-label': 'Foto ' + (k + 1) + ' de ' + p.m.fotos.length + (f.legenda ? ': ' + f.legenda : '') }, [
        el('img', { src: f.src, alt: '', loading: 'lazy', decoding: 'async' })
      ]);
      b.addEventListener('click', function () { mostrarNaGaleria(k); });
      lista.appendChild(b);
      return b;
    });
    $('galeria-titulo').textContent = p.m.titulo;
    lista.hidden = p.m.fotos.length < 2;
    galeria.classList.toggle('galeria--unica', p.m.fotos.length < 2);
    E.galeria = true;
    atualizarControles();
    if (typeof galeria.showModal === 'function') galeria.showModal(); else galeria.setAttribute('open', '');
    mostrarNaGaleria(i || 0, true);
    $('galeria-fechar').focus({ preventScroll: true });
    Lupa.avisar();
  }

  function mostrarNaGaleria(k, imediato) {
    var fotos = G.p.m.fotos, n = fotos.length;
    k = ((k % n) + n) % n;
    G.i = k;
    var f = fotos[k];
    var img = $('galeria-img');
    Lupa.esconder();
    var trocar = function () {
      galeria.classList.toggle('galeria--video', !!f.video);
      if (f.video) {
        img.hidden = true;
        galeriaVideo.hidden = false;
        if (galeriaVideo.getAttribute('src') !== f.video) { galeriaVideo.poster = f.src; galeriaVideo.src = f.video; }
        var r = galeriaVideo.play(); if (r && r.catch) r.catch(function () {});
      } else {
        galeriaVideo.pause();
        galeriaVideo.hidden = true;
        img.hidden = false;
      }
      img.src = f.src;
      img.alt = f.legenda || ('Foto ' + (k + 1) + ' da matéria');
      $('galeria-legenda').textContent = f.descricao || f.legenda || '';
      $('galeria-credito').textContent = f.credito ? (/^foto/i.test(f.credito) ? f.credito : 'Foto: ' + f.credito) : '';
      $('galeria-contador').textContent = (k + 1) + ' / ' + n;
      img.classList.remove('is-saindo');
    };
    if (imediato || reduzido.matches) trocar();
    else { img.classList.add('is-saindo'); setTimeout(trocar, 220); }
    G.miniaturas.forEach(function (b, j) {
      if (j === k) { b.setAttribute('aria-current', 'true'); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduzido.matches ? 'auto' : 'smooth' }); }
      else b.removeAttribute('aria-current');
    });
    $('galeria-anterior').hidden = $('galeria-proxima').hidden = n < 2;
  }

  $('galeria-fechar').addEventListener('click', function () { galeria.close(); });
  $('galeria-anterior').addEventListener('click', function () { mostrarNaGaleria(G.i - 1); });
  $('galeria-proxima').addEventListener('click', function () { mostrarNaGaleria(G.i + 1); });
  galeria.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); mostrarNaGaleria(G.i + 1); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); mostrarNaGaleria(G.i - 1); }
  });
  galeria.addEventListener('click', function (e) { if (e.target === galeria || e.target.classList.contains('galeria__palco')) galeria.close(); });
  (function () {
    var t = null, palco = galeria.querySelector('.galeria__palco');
    palco.addEventListener('touchstart', function (e) { t = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }, { passive: true });
    palco.addEventListener('touchend', function (e) {
      if (!t) return;
      if (Lupa.usadaNoToque()) { t = null; return; }
      var dx = e.changedTouches[0].clientX - t.x, dy = e.changedTouches[0].clientY - t.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) mostrarNaGaleria(G.i + (dx < 0 ? 1 : -1));
      t = null;
    }, { passive: true });
  })();
  /* ------------------------------------------------------------------ */
  /* Lupa: círculo que amplia a foto da galeria, com leve distorção      */
  /* Computador: clique na foto liga/desliga (a rodinha muda o zoom).   */
  /* Celular: toque e segure a foto e arraste o dedo.                    */
  /* ------------------------------------------------------------------ */

  var Lupa = (function () {
    var img = $('galeria-img');
    var lente = el('div', { class: 'lupa__lente' });
    var tela = el('canvas');
    lente.appendChild(tela);
    var caixa = el('div', { class: 'lupa', 'aria-hidden': 'true' }, [lente]);
    galeria.appendChild(caixa);
    var ctx = tela.getContext('2d');
    var aux = document.createElement('canvas');
    var actx = aux.getContext('2d', { willReadFrequently: true });
    var mouse = window.matchMedia('(hover: hover) and (pointer: fine)');

    var DISTORCAO = 0.15;            // 0 = lente plana; maior = mais "bolha" no centro
    var ZOOM_MIN = 1.5, ZOOM_MAX = 4.5;
    var S = { d: 0, px: 0, ap: 0, mapa: null, saida: null, saida32: null, zoom: 2.2,
              visivel: false, ligada: false, tipo: '', alvo: null, quadro: 0, toque: null, usada: false, plana: false };

    // Mapa da distorção: calculado uma vez para cada tamanho de lente.
    function preparar() {
      var d = Math.round(caixa.offsetWidth) || 200;
      var px = Math.round(d * Math.min(window.devicePixelRatio || 1, 2));
      if (px === S.px) return;
      var A = 1 / (1 - DISTORCAO), ap = Math.ceil(px * A);
      S.d = d; S.px = px; S.ap = ap;
      tela.width = tela.height = px;
      aux.width = aux.height = ap;
      S.saida = ctx.createImageData(px, px);
      S.saida32 = new Uint32Array(S.saida.data.buffer);
      var mapa = new Int32Array(px * px), c = (px - 1) / 2, R = px / 2, ca = (ap - 1) / 2;
      for (var y = 0; y < px; y++) {
        for (var x = 0; x < px; x++) {
          var dx = x - c, dy = y - c, r = Math.sqrt(dx * dx + dy * dy) / R;
          if (r > 1) { mapa[y * px + x] = -1; continue; }
          var g = (1 - DISTORCAO + DISTORCAO * r * r) * A;
          var sx = Math.min(ap - 1, Math.max(0, Math.round(ca + dx * g)));
          var sy = Math.min(ap - 1, Math.max(0, Math.round(ca + dy * g)));
          mapa[y * px + x] = sy * ap + sx;
        }
      }
      S.mapa = mapa;
    }

    // Área em que a foto aparece de fato (a imagem usa object-fit: contain).
    function areaDaFoto() {
      var W = img.naturalWidth, H = img.naturalHeight;
      if (!W || !H || !img.complete || img.classList.contains('is-saindo')) return null;
      var b = img.getBoundingClientRect(), e = Math.min(b.width / W, b.height / H);
      var w = W * e, h = H * e;
      return { x: b.left + (b.width - w) / 2, y: b.top + (b.height - h) / 2, w: w, h: h, W: W, H: H };
    }

    function desenhar() {
      S.quadro = 0;
      var a = S.alvo && areaDaFoto();
      if (!a) { esconder(); return; }
      var t = S.alvo, escala = a.W / a.w;
      var lado = S.d / S.zoom * escala;                 // trecho da foto (px originais) dentro da lente
      var cx = (t.x - a.x) * escala, cy = (t.y - a.y) * escala;
      var destino = S.plana ? tela : aux, dctx = S.plana ? ctx : actx, n = S.plana ? S.px : S.ap;
      dctx.fillStyle = '#030d1e';
      dctx.fillRect(0, 0, n, n);
      // recorta o trecho aos limites da foto (alguns navegadores não aceitam recorte fora da imagem)
      var sx = cx - lado / 2, sy = cy - lado / 2, k = n / lado;
      var x0 = Math.max(0, sx), y0 = Math.max(0, sy), x1 = Math.min(a.W, sx + lado), y1 = Math.min(a.H, sy + lado);
      if (x1 > x0 && y1 > y0) {
        dctx.imageSmoothingEnabled = true;
        dctx.imageSmoothingQuality = 'high';
        dctx.drawImage(img, x0, y0, x1 - x0, y1 - y0, (x0 - sx) * k, (y0 - sy) * k, (x1 - x0) * k, (y1 - y0) * k);
      }
      if (S.plana) return;
      try {
        var fonte = new Uint32Array(actx.getImageData(0, 0, S.ap, S.ap).data.buffer);
        var mapa = S.mapa, out = S.saida32;
        for (var i = 0, m = mapa.length; i < m; i++) { var j = mapa[i]; out[i] = j < 0 ? 0 : fonte[j]; }
        ctx.putImageData(S.saida, 0, 0);
      } catch (erro) {
        S.plana = true;                                  // sem acesso aos pixels: lente sem distorção
        desenhar();
      }
    }

    function pedirDesenho() { if (!S.quadro) S.quadro = requestAnimationFrame(desenhar); }

    // (x, y): ponto da foto a ampliar. No toque, a lente fica acima do dedo.
    function mover(x, y, toque) {
      var a = areaDaFoto();
      if (!a) { esconder(); return; }
      if (!toque && (x < a.x || x > a.x + a.w || y < a.y || y > a.y + a.h)) { esconder(); return; }
      x = Math.min(a.x + a.w, Math.max(a.x, x));
      y = Math.min(a.y + a.h, Math.max(a.y, y));
      preparar();
      var r = S.d / 2, lx = x, ly = y;
      if (toque) {
        ly = y - r - 34;
        if (ly - r < 8) ly = y + r + 34;                 // sem espaço em cima: mostra embaixo
        lx = Math.min(window.innerWidth - r - 6, Math.max(r + 6, x));
      }
      caixa.style.transform = 'translate3d(' + (lx - r) + 'px,' + (ly - r) + 'px,0)';
      S.alvo = { x: x, y: y };
      if (!S.visivel) { S.visivel = true; caixa.classList.add('is-visivel'); galeria.classList.add('galeria--lupa'); }
      pedirDesenho();
    }

    function esconder() {
      S.alvo = null;
      if (!S.visivel) return;
      S.visivel = false;
      caixa.classList.remove('is-visivel');
      galeria.classList.remove('galeria--lupa');
    }

    // Mouse: sobre a foto o cursor vira uma lupinha; um clique liga a lupa, outro clique desliga
    function dentro(x, y) {
      var a = areaDaFoto();
      return !!a && x >= a.x && x <= a.x + a.w && y >= a.y && y <= a.y + a.h;
    }
    function cursor(x, y) { galeria.classList.toggle('galeria--zoom', !S.ligada && dentro(x, y)); }
    img.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      cursor(e.clientX, e.clientY);
      if (S.ligada) mover(e.clientX, e.clientY, false);
    });
    img.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'touch') return;
      galeria.classList.remove('galeria--zoom');
      esconder();
    });
    img.addEventListener('pointerdown', function (e) { S.tipo = e.pointerType; });
    img.addEventListener('click', function (e) {
      if (S.tipo === 'touch' || !dentro(e.clientX, e.clientY)) return;
      S.ligada = !S.ligada;
      if (S.ligada) mover(e.clientX, e.clientY, false);
      else esconder();
      cursor(e.clientX, e.clientY);
    });
    img.addEventListener('wheel', function (e) {
      if (!S.visivel || S.toque) return;
      e.preventDefault();
      S.zoom = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, S.zoom * (e.deltaY < 0 ? 1.12 : 1 / 1.12)));
      pedirDesenho();
    }, { passive: false });

    // Toque: segurar ~0,3 s ativa a lente; arrastar antes disso continua trocando de foto
    img.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'touch') return;
      cancelarToque();
      S.usada = false;
      var t = S.toque = { id: e.pointerId, x: e.clientX, y: e.clientY, ativa: false };
      t.timer = setTimeout(function () {
        t.ativa = true; S.usada = true;
        if (navigator.vibrate) { try { navigator.vibrate(8); } catch (erro) {} }
        mover(t.x, t.y, true);
      }, 300);
    });
    img.addEventListener('pointermove', function (e) {
      var t = S.toque;
      if (!t || e.pointerId !== t.id) return;
      if (!t.ativa) {
        if (Math.abs(e.clientX - t.x) > 10 || Math.abs(e.clientY - t.y) > 10) cancelarToque();
        return;
      }
      t.x = e.clientX; t.y = e.clientY;
      mover(t.x, t.y, true);
    });
    function cancelarToque() {
      if (S.toque) clearTimeout(S.toque.timer);
      if (S.toque && S.toque.ativa) esconder();
      S.toque = null;
    }
    img.addEventListener('pointerup', cancelarToque);
    img.addEventListener('pointercancel', cancelarToque);
    img.addEventListener('contextmenu', function (e) { if (S.toque || S.usada) e.preventDefault(); });

    window.addEventListener('resize', function () { S.px = 0; esconder(); });

    // Aviso discreto na primeira vez que a galeria abre
    var aviso = el('p', { class: 'galeria__aviso', 'aria-hidden': 'true' });
    galeria.querySelector('.galeria__palco').appendChild(aviso);
    var avisou = false;
    function avisar() {
      if (avisou) return;
      avisou = true;
      aviso.innerHTML = '<span class="galeria__aviso-lente"></span>' +
        (mouse.matches ? 'Clique na foto para usar a lupa' : 'Toque e segure a foto para usar a lupa');
      aviso.classList.add('is-visivel');
      setTimeout(function () { aviso.classList.remove('is-visivel'); }, 3600);
    }

    return {
      esconder: function () { cancelarToque(); S.ligada = false; galeria.classList.remove('galeria--zoom'); esconder(); },
      avisar: avisar,
      usadaNoToque: function () { var u = S.usada; S.usada = false; return u; }
    };
  })();

  galeria.addEventListener('close', function () {
    E.galeria = false;
    galeriaVideo.pause();
    Lupa.esconder();
    ultimoT = null;
    // a foto da matéria passa a ser a última vista na galeria
    var p = G.p;
    if (p && p === paginaAtual() && p.slides.length > 1 && G.i !== p.fotoAtual) { trocarFoto(p, G.i); E.decorridoFoto = 0; }
    atualizarControles();
    var b = p && p.el.querySelector('.foto__ampliar');
    if (b && E.lendo) b.focus({ preventScroll: true });
  });

  /* ------------------------------------------------------------------ */
  /* Clique na tela: direita avança, esquerda volta                      */
  /* ------------------------------------------------------------------ */

  var INTERATIVOS = 'a, button, input, textarea, select, label, summary, [role="button"], .leitura, .controles';
  paginasEl.addEventListener('click', function (e) {
    if (E.lendo || !E.paginas.length) return;
    if (e.target.closest(INTERATIVOS)) return;
    var sel = window.getSelection && window.getSelection();
    if (sel && String(sel).length) return;
    var r = paginasEl.getBoundingClientRect();
    ir(E.atual + (e.clientX - r.left > r.width / 2 ? 1 : -1), { manual: true });
  });
  // Dica visual (só com mouse): seta discreta no lado para onde o clique leva
  paginasEl.addEventListener('mousemove', function (e) {
    if (E.lendo || e.target.closest(INTERATIVOS)) { jornal.removeAttribute('data-lado'); return; }
    var r = paginasEl.getBoundingClientRect();
    var lado = e.clientX - r.left > r.width / 2 ? 'dir' : 'esq';
    if ((lado === 'esq' && E.atual <= 0) || (lado === 'dir' && E.atual >= E.paginas.length - 1)) lado = '';
    if (lado) jornal.setAttribute('data-lado', lado); else jornal.removeAttribute('data-lado');
  });
  paginasEl.addEventListener('mouseleave', function () { jornal.removeAttribute('data-lado'); });

  /* ------------------------------------------------------------------ */
  /* Matéria inteira                                                     */
  /* ------------------------------------------------------------------ */

  function abrirLeitura() {
    var p = paginaAtual();
    if (!p || p.tipo !== 'materia' || !p.m.texto) return;
    var m = p.m, c = p.leitura;
    Contador.evento('Matéria inteira', E.edicao, m.slug, m.titulo);
    c.innerHTML = '';

    var voltar = el('button', { class: 'leitura__voltar', type: 'button', html: seta('esq') + ' Voltar ao resumo' });
    voltar.addEventListener('click', function () { fecharLeitura(); });
    var minutos = Math.max(1, Math.round(contarPalavras(m.titulo + ' ' + m.resumo + ' ' + m.texto) / 200));

    var fim = el('div', { class: 'leitura__fim' });
    var seguinte = E.paginas[E.atual + 1];
    if (seguinte) {
      var b = el('button', { class: 'leitura__seguinte', type: 'button' }, [el('small', { text: 'Próxima matéria' }), el('span', { text: seguinte.titulo })]);
      b.addEventListener('click', function () { ir(E.atual + 1, { manual: true }); });
      fim.appendChild(b);
    }
    var voltar2 = el('button', { class: 'ler-mais', type: 'button', html: seta('esq') + ' Voltar ao resumo' });
    voltar2.addEventListener('click', function () { fecharLeitura(); });
    fim.appendChild(el('div', { class: 'materia__acoes' }, [m.video ? botaoVideo(m.video) : null, voltar2]));

    c.appendChild(el('div', { class: 'leitura__barra' }, [voltar, el('span', { class: 'leitura__tempo', text: 'Leitura de ' + minutos + ' min' })]));
    c.appendChild(el('article', { class: 'leitura__artigo', 'aria-labelledby': 'leitura-' + m.slug }, [
      m.quadro ? marcaQuadro(m.quadro, 'quadro-marca--leitura') : null,
      el('h2', { class: 'leitura__titulo', id: 'leitura-' + m.slug, text: m.titulo }),
      m.resumo ? el('p', { class: 'leitura__apoio', text: m.resumo }) : null,
      (m.autor || m.projeto) ? el('div', { class: 'leitura__autor' }, [
        m.autores.length ? el('p', null, assinatura(m)) : null,
        m.projeto ? el('p', { text: 'Projeto ' + m.projeto }) : null
      ]) : null,
      el('div', { class: 'corpo', html: textoParaHtml(m.texto) }),
      fim
    ]));

    E.lendo = true;
    c.hidden = false;
    c.scrollTop = 0;
    void c.offsetWidth;
    c.classList.add('is-aberta');
    p.el.classList.add('materia--lendo');
    p.resumo.setAttribute('inert', '');
    voltar.focus({ preventScroll: true });
    atualizarControles();
    atualizarHash();
  }

  function fecharLeitura(op) {
    op = op || {};
    var p = paginaAtual();
    if (!E.lendo || !p || !p.leitura) { E.lendo = false; return; }
    E.lendo = false;
    if (p.aoFechar) { p.aoFechar(); p.aoFechar = null; }
    var c = p.leitura;
    c.classList.remove('is-aberta');
    p.el.classList.remove('materia--lendo');
    p.resumo.removeAttribute('inert');
    setTimeout(function () { if (!c.classList.contains('is-aberta')) { c.hidden = true; c.innerHTML = ''; } }, 500);
    if (!op.semFoco && p.lerMais) p.lerMais.focus({ preventScroll: true });
    atualizarControles();
    atualizarHash();
  }

  function sairLeituraSilenciosa() {
    if (E.lendo) fecharLeitura({ semFoco: true });
  }

  /* ------------------------------------------------------------------ */
  /* Relógio: avanço automático, fotos e barra de progresso             */
  /* ------------------------------------------------------------------ */

  function paginaRodando() { return E.tocando && !E.fim && !E.lendo && !E.painel && !E.galeria && !E.dica && !document.hidden; }
  function fotosRodando() { return (E.tocando || E.lendo) && !E.painel && !E.galeria && !E.dica && !document.hidden; }

  var ultimoT = null;
  function relogio(t) {
    var dt = ultimoT == null ? 0 : Math.min(t - ultimoT, 120);
    ultimoT = t;
    var p = paginaAtual();
    if (p) {
      if (paginaRodando()) {
        E.decorrido += dt;
        if (E.decorrido >= p.duracao) fimDaPagina();
      }
      p = paginaAtual();
      if (fotosRodando() && p.slides && p.slides.length > 1) {
        E.decorridoFoto += dt;
        var lim = (p.temposFoto && p.temposFoto[p.fotoAtual]) || p.tempoFoto;
        if (E.decorridoFoto >= lim + (p.m.corte && !reduzido.matches ? 600 : 0)) { E.decorridoFoto = 0; trocarFoto(p, p.fotoAtual + 1); }
      }
      if (p.videos && p.videos.length) sincronizarVideos(p);
      desenharProgresso();
    }
    requestAnimationFrame(relogio);
  }

  function desenharProgresso() {
    E.paginas.forEach(function (p, k) {
      var v = k < E.atual ? 1 : k > E.atual ? 0 : Math.min(1, E.decorrido / p.duracao);
      v = Math.round(v * 1000) / 1000;
      if (v !== p.ultimoProgresso) { p.seg.style.transform = 'scaleX(' + v + ')'; p.ultimoProgresso = v; }
    });
  }

  function atualizarControles() {
    var n = E.paginas.length;
    btnAnterior.disabled = E.atual <= 0;
    btnProxima.disabled = E.atual >= n - 1;
    var parado = !E.tocando || E.lendo;
    jornal.classList.toggle('is-pausado', parado && !E.fim);
    jornal.classList.toggle('is-fim', E.fim);
    jornal.classList.toggle('fotos-pausadas', !(E.tocando || E.lendo));
    btnPlay.setAttribute('aria-label', E.fim ? 'Recomeçar a edição' : parado ? (E.lendo ? 'Continuar a apresentação' : 'Continuar') : 'Pausar');
    E.paginas.forEach(function (p, k) {
      var s = p.seg.parentNode.parentNode;
      if (k === E.atual) s.setAttribute('aria-current', 'step'); else s.removeAttribute('aria-current');
    });
  }

  function anunciar(t) { $('anuncio').textContent = t; }

  /* ------------------------------------------------------------------ */
  /* Controles                                                           */
  /* ------------------------------------------------------------------ */

  btnAnterior.addEventListener('click', function () { ir(E.atual - 1, { manual: true }); });
  btnProxima.addEventListener('click', function () { ir(E.atual + 1, { manual: true }); });
  btnPlay.addEventListener('click', function () {
    if (E.fim) { E.tocando = true; ir(0, { manual: true }); return; }
    if (E.lendo) { fecharLeitura({ semFoco: true }); E.tocando = true; }
    else E.tocando = !E.tocando;
    atualizarControles();
    anunciar(E.tocando ? 'Apresentação continuando.' : 'Apresentação pausada.');
  });

  document.addEventListener('keydown', function (e) {
    if (E.painel || E.galeria || E.dica || e.altKey || e.ctrlKey || e.metaKey) return;
    var alvo = e.target;
    var interativo = alvo && /^(BUTTON|A|INPUT|TEXTAREA|SELECT)$/.test(alvo.tagName);
    if (e.key === 'ArrowRight') { e.preventDefault(); ir(E.atual + 1, { manual: true }); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); ir(E.atual - 1, { manual: true }); }
    else if (e.key === 'Escape' && E.lendo) { e.preventDefault(); fecharLeitura(); }
    else if ((e.key === ' ' || e.key === 'k') && !interativo && !E.lendo) { e.preventDefault(); btnPlay.click(); }
  });

  // Arrastar para os lados no celular
  var toque = null;
  paginasEl.addEventListener('touchstart', function (e) {
    toque = E.lendo ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  paginasEl.addEventListener('touchend', function (e) {
    if (!toque) return;
    var dx = e.changedTouches[0].clientX - toque.x, dy = e.changedTouches[0].clientY - toque.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) ir(E.atual + (dx < 0 ? 1 : -1), { manual: true });
    toque = null;
  }, { passive: true });

  document.addEventListener('visibilitychange', function () { ultimoT = null; });

  /* ------------------------------------------------------------------ */
  /* Lista de edições                                                    */
  /* ------------------------------------------------------------------ */

  $('btn-edicoes').addEventListener('click', function () {
    var lista = $('painel-lista');
    lista.innerHTML = '';
    LISTA.forEach(function (info) {
      var atual = E.edicao && info.id === E.edicao.id;
      var manchete = el('span', { class: 'painel__manchete' });
      var nome = el('span', { class: 'painel__nome', text: info.nome });
      if (atual) nome.appendChild(el('em', { text: 'Atual' }));
      var a = el('a', { href: '#/' + info.id, 'aria-current': atual ? 'page' : null }, [
        el('span', { class: 'painel__n', 'aria-hidden': 'true', text: info.numero != null ? dois(info.numero) : '·' }),
        nome, manchete
      ]);
      a.addEventListener('click', function (e) {
        if (atual) { e.preventDefault(); painel.close(); ir(0, { manual: true }); }
        else painel.close();
      });
      lista.appendChild(el('li', null, [a]));
      carregarEdicao(info.id).then(function (ed) {
        manchete.textContent = ed.materias.map(function (m) { return m.titulo; }).slice(0, 3).join(' · ');
      }).catch(function () {});
    });
    E.painel = true;
    atualizarControles();
    if (typeof painel.showModal === 'function') painel.showModal(); else painel.setAttribute('open', '');
  });
  $('painel-fechar').addEventListener('click', function () { painel.close(); });
  painel.addEventListener('click', function (e) { if (e.target === painel) painel.close(); });
  painel.addEventListener('close', function () { E.painel = false; ultimoT = null; atualizarControles(); });

  (function contatos() {
    var ul = $('painel-contatos');
    [
      CONFIG.email && { t: CONFIG.email, h: 'mailto:' + CONFIG.email },
      CONFIG.site && { t: CONFIG.site.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), h: CONFIG.site },
      CONFIG.linkedin && { t: 'LinkedIn', h: CONFIG.linkedin },
      CONFIG.instagram && { t: 'Instagram', h: CONFIG.instagram }
    ].filter(Boolean).forEach(function (c) {
      ul.appendChild(el('li', null, [el('a', { href: c.h, target: /^https?:/.test(c.h) ? '_blank' : null, rel: 'noopener', text: c.t })]));
    });
  })();

  /* ------------------------------------------------------------------ */
  /* Endereço: #/AAAA-MM , #/AAAA-MM/materia , #/AAAA-MM/materia/ler     */
  /* ------------------------------------------------------------------ */

  function hashAtual() {
    if (!E.edicao) return '';
    var h = '#/' + E.edicao.id;
    var p = paginaAtual();
    if (p && p.tipo === 'materia') h += '/' + p.m.slug + (E.lendo ? '/ler' : '');
    else if (p && p.slug) h += '/' + p.slug;
    return h;
  }
  var hashEscrito = null;
  function atualizarHash() {
    var h = hashAtual();
    if (!h || h === location.hash) return;
    hashEscrito = h;
    try { history.replaceState(null, '', h); } catch (e) { /* ambiente sem histórico */ }
  }

  function lerRota() {
    var h = location.hash;
    if (h && h.indexOf('#/') !== 0) return null;
    var partes = h.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
    return { edicao: partes[0] || (LISTA[0] && LISTA[0].id), slug: partes[1] || null, ler: partes[2] === 'ler' };
  }

  var pedido = 0;
  function rota() {
    var r = lerRota();
    if (!r) return;
    if (location.hash && location.hash === hashEscrito) return;
    if (!r.edicao) { erro('Nenhuma edição cadastrada em edicoes/edicoes.js.'); return; }
    var meu = ++pedido;
    var trocou = !E.edicao || E.edicao.id !== r.edicao;
    if (trocou && !edicoes[r.edicao]) estadoCarregando();
    carregarEdicao(r.edicao).then(function (ed) {
      if (meu !== pedido) return;
      if (trocou) { montar(ed); E.tocando = true; }
      var alvo = 0;
      if (r.slug) E.paginas.forEach(function (p, k) { if ((p.tipo === 'materia' && p.m.slug === r.slug) || p.slug === r.slug) alvo = k; });
      ir(alvo);
      if (r.ler && alvo > 0) abrirLeitura();
      var v = vizinhas(ed.id);
      v.forEach(function (x) { carregarEdicao(x.id).catch(function () {}); });
    }).catch(function (err) {
      if (meu !== pedido) return;
      erro(err.message);
    });
  }

  function vizinhas(id) {
    var i = -1;
    LISTA.forEach(function (x, k) { if (x.id === id) i = k; });
    return [LISTA[i - 1], LISTA[i + 1]].filter(Boolean);
  }

  function estadoCarregando() {
    E.paginas = []; E.edicao = null;
    progressoEl.innerHTML = '';
    paginasEl.innerHTML = '<div class="estado">Carregando edição…</div>';
  }

  function erro(msg) {
    E.paginas = []; E.edicao = null; E.lendo = false;
    progressoEl.innerHTML = '';
    paginasEl.innerHTML = '';
    var ultima = LISTA[0];
    paginasEl.appendChild(el('div', { class: 'estado' }, [
      el('strong', { text: 'Esta edição não pôde ser aberta.' }),
      el('span', { text: msg }),
      ultima ? el('a', { href: '#/' + ultima.id, text: 'Abrir a edição mais recente' }) : null
    ]));
    btnAnterior.disabled = btnProxima.disabled = true;
    document.title = 'The CARUSO News';
  }

  window.addEventListener('hashchange', function () { hashEscrito = null; rota(); });

  rota();
  requestAnimationFrame(relogio);
})();
