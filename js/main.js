(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CFG = window.SITE_CONFIG || {};

  /* ---------- Liens configurables ---------- */
  $$("[data-config]").forEach((a) => {
    const key = a.dataset.config;
    if (key === "email" && CFG.email) a.href = `mailto:${CFG.email}`;
    else if (CFG[key]) a.href = CFG[key];
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Loader ---------- */
  const loader = $("#loader");
  const hideLoader = () => {
    loader.classList.add("done");
    setTimeout(() => loader.remove(), 1000);
  };
  if (document.readyState === "complete") setTimeout(hideLoader, reduce ? 0 : 1300);
  else window.addEventListener("load", () => setTimeout(hideLoader, reduce ? 0 : 1300));

  /* ---------- Thème clair / sombre ---------- */
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) root.dataset.theme = savedTheme;
  else if (matchMedia("(prefers-color-scheme: dark)").matches) root.dataset.theme = "dark";
  $("#themeToggle").addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
  });

  /* ---------- Titre animé lettre par lettre ---------- */
  $$(".split").forEach((el) => {
    const text = el.dataset.text || el.textContent;
    el.setAttribute("aria-label", text);
    el.innerHTML = [...text]
      .map((ch, i) => `<span aria-hidden="true" style="--i:${i}">${ch}</span>`)
      .join("");
  });

  /* ---------- Machine à écrire (rôles) ---------- */
  const roles = [
    "Développeuse web",
    "Systèmes distribués",
    "IoT & électronique embarquée",
    "Réseaux & cloud",
  ];
  const typed = $("#typed");
  let r = 0, c = 0, deleting = false;
  const typeLoop = () => {
    const word = roles[r];
    if (!deleting) {
      c++;
      typed.textContent = word.slice(0, c);
      if (c === word.length) { deleting = true; return setTimeout(typeLoop, 1800); }
    } else {
      c--;
      typed.textContent = word.slice(0, c);
      if (c === 0) { deleting = false; r = (r + 1) % roles.length; return setTimeout(typeLoop, 400); }
    }
    setTimeout(typeLoop, deleting ? 40 : 90);
  };
  if (reduce) typed.textContent = roles[0];
  else setTimeout(typeLoop, 1500);

  /* ---------- Apparitions au défilement ---------- */
  const revealIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); revealIO.unobserve(e.target); }
    }),
    { threshold: 0.15 }
  );
  $$("[data-reveal]").forEach((el) => revealIO.observe(el));

  /* Photos masquées (clip-path) : on observe le conteneur, pas l'image elle-même,
     sinon le navigateur ne la considère jamais visible et elle reste cachée. */
  const imgIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll(".img-reveal").forEach((img) => img.classList.add("in"));
      imgIO.unobserve(e.target);
    }),
    { threshold: 0.05 }
  );
  $$(".img-reveal").forEach((img) => imgIO.observe(img.parentElement));

  /* ---------- Navigation : état scroll, liens actifs, progression ---------- */
  const nav = $("#nav");
  const progress = $("#progress");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = `${(scrollY / max) * 100}%`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const links = $$(".nav-links a");
  const navIO = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === `#${e.target.id}`));
    }),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  $$("main section[id]").forEach((s) => navIO.observe(s));

  /* Menu mobile */
  const burger = $("#burger");
  const navLinks = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", String(open));
    navLinks.classList.toggle("open", open);
  });
  links.forEach((l) => l.addEventListener("click", () => {
    burger.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  }));

  /* ---------- Effets souris (tilt, magnétique, halo) ---------- */
  if (!reduce && matchMedia("(pointer: fine)").matches) {
    $$(".project-card, .skill-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = card.classList.contains("project-card")
          ? `perspective(1000px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-6px)`
          : "";
        card.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
        card.style.setProperty("--my", `${(y + 0.5) * 100}%`);
      });
      card.addEventListener("mouseleave", () => { card.style.transform = ""; });
    });

    $$(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });

    const glow = $("#cursorGlow");
    addEventListener("mousemove", (e) => {
      glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    }, { passive: true });
  }

  /* ---------- Données des projets ---------- */
  const PROJECTS = {
    emergency: {
      gallery: [],
      tag: "Master 2 RSID · Systèmes distribués",
      title: "Emergency Response System",
      desc: "Système distribué de gestion des interventions d'urgence, fondé sur une architecture client-serveur : les citoyens signalent un incident, le serveur central le traite et l'affecte à une équipe de pompiers disponible.",
      problem: "Coordonner rapidement les signalements d'urgence, l'affectation des équipes et le suivi des interventions, avec une communication fiable entre plusieurs machines.",
      features: [
        "Interface citoyen pour signaler une urgence",
        "Serveur central : réception, traitement et affectation des alertes",
        "Cycle de vie d'une alerte et disponibilité des équipes",
        "Espaces pompier et administration (tableaux de bord, comptes et rôles)",
        "Déploiement sur deux machines et tests de connectivité"
      ],
      tech: ["Java", "Python", "CORBA", "JacORB", "IDL", "MongoDB", "HTTP", "Multithreading"],
      contrib: [
        "Conception de l'architecture distribuée en binôme",
        "Mise en place du serveur central et de la communication CORBA",
        "Modélisation des données et tests de déploiement sur deux PC"
      ],
      repo: "https://github.com/votre-pseudo/emergency-response-system",
      demo: ""
    },
    waldisafe: {
      gallery: [
        { src: "assets/projects/waldisafe-1.jpg", alt: "Écran d'accueil de l'application parent" },
        { src: "assets/projects/waldisafe-2.jpg", alt: "Tableau de bord parent : enfants et alertes" },
        { src: "assets/projects/waldisafe-3.jpg", alt: "Tableau de bord administrateur" },
        { src: "assets/projects/waldisafe-4.jpg", alt: "Fiche enfant et historique des scans" }
      ],
      tag: "Option RSID · IoT & électronique embarquée",
      title: "WaldiSafe",
      desc: "Système IoT de suivi de présence et de sécurité pour les élèves : un bracelet et un boîtier RFID basés sur ESP32 envoient présences et positions GPS vers une base cloud, avec un tableau de bord web et des alertes locales.",
      problem: "Les présences sont saisies manuellement, les parents n'ont aucune information en temps réel sur l'arrivée, la sortie ou la position de leur enfant.",
      features: [
        "Identification RFID de chaque élève (entrées et sorties)",
        "Localisation GPS et transmission vers Firebase",
        "Alertes visuelles (LED) et sonores (buzzer)",
        "Tableau de bord administrateur et application parent",
        "Détection de sortie de zone et SMS d'urgence (SIM800L) étudiés"
      ],
      tech: ["ESP32", "Arduino C/C++", "RFID RC522", "GPS NEO-6M", "TinyGPS++", "Firebase", "SIM800L"],
      contrib: [
        "Travail en équipe de quatre étudiantes",
        "Programmation de l'ESP32 : lecture RFID et envoi vers Firebase",
        "Intégration matériel-logiciel et tests des modules"
      ],
      repo: "https://github.com/votre-pseudo/waldisafe",
      demo: ""
    },
    servelio: {
      gallery: [
        { src: "assets/projects/servelio-1.jpg", alt: "Logo SERVELIO" },
        { src: "assets/projects/servelio-2.jpg", alt: "Publications d'offres et de demandes" },
        { src: "assets/projects/servelio-3.jpg", alt: "Calendrier des dates de disponibilité" },
        { src: "assets/projects/servelio-4.jpg", alt: "Confirmation de réservation par e-mail" },
        { src: "assets/projects/servelio-5.jpg", alt: "Page des services disponibles" }
      ],
      tag: "Licence · Application web",
      title: "SERVELIO",
      desc: "Plateforme web d'échange de services entre particuliers. Les membres publient des offres et des demandes, recherchent par catégorie, ville ou mots-clés, réservent via un calendrier et reçoivent des notifications par e-mail.",
      problem: "Les plateformes existantes manquent souvent de notation fiable, de gestion des réservations et de recherche précise.",
      features: [
        "Profils utilisateurs et publications d'offres ou de demandes",
        "Recherche multicritère et filtrage dynamique",
        "Réservation par calendrier avec confirmation par e-mail",
        "Avis, notes par étoiles et espace de feedback",
        "Espace administrateur : catégories, utilisateurs et statistiques"
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Tailwind CSS", "Supabase", "PostgreSQL", "EmailJS", "Figma"],
      contrib: [
        "Réalisation en binôme (mémoire de Licence)",
        "Interface utilisateur et intégration des pages",
        "Connexion à la base de données et système de filtrage"
      ],
      repo: "https://github.com/votre-pseudo/servelio",
      demo: ""
    }
  };

  /* ---------- Modal projet ---------- */
  const dialog = $("#projectDialog");
  const fill = (el, items, render) => { el.innerHTML = items.map(render).join(""); };
  $$("[data-project]").forEach((btn) =>
    btn.addEventListener("click", () => openProject(btn.dataset.project))
  );
  function openProject(key) {
    const p = PROJECTS[key];
    if (!p) return;
    $("#pdTag").textContent = p.tag;
    $("#pdTitle").textContent = p.title;
    $("#pdDesc").textContent = p.desc;
    $("#pdProblem").textContent = p.problem;
    fill($("#pdFeatures"), p.features, (f) => `<li>${f}</li>`);
    fill($("#pdTech"), p.tech, (t) => `<span>${t}</span>`);
    fill($("#pdContrib"), p.contrib, (c) => `<li>${c}</li>`);
    const gal = $("#pdGallery");
    gal.innerHTML = (p.gallery || []).map((g) =>
      `<figure><img src="${g.src}" alt="${g.alt}" loading="lazy"><figcaption class="mono">${g.alt}</figcaption></figure>`
    ).join("");
    gal.hidden = !(p.gallery && p.gallery.length);
    const repo = $("#pdRepo"), demo = $("#pdDemo");
    repo.href = p.repo || "#";
    repo.style.display = p.repo ? "" : "none";
    demo.href = p.demo || "#";
    demo.style.display = p.demo ? "" : "none";
    dialog.showModal();
    document.body.style.overflow = "hidden";
  }
  const closeDialog = () => dialog.close();
  $("#pdClose").addEventListener("click", closeDialog);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) closeDialog(); });
  dialog.addEventListener("close", () => { document.body.style.overflow = ""; });

  /* ---------- Formulaire de contact (EmailJS configurable) ---------- */
  const form = $("#contactForm");
  const status = $("#formStatus");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.name || !data.email || !data.message) {
      status.textContent = "Merci de remplir tous les champs.";
      return;
    }
    const ej = CFG.emailjs || {};
    const submitBtn = form.querySelector("button[type=submit]");

    // Sans configuration EmailJS : ouverture de la messagerie
    if (!ej.publicKey || !ej.serviceId || !ej.templateId || !window.emailjs) {
      const subject = encodeURIComponent(`Contact depuis le portfolio — ${data.name}`);
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
      location.href = `mailto:${CFG.email}?subject=${subject}&body=${body}`;
      status.textContent = "Votre messagerie s'ouvre avec le message prêt à envoyer.";
      return;
    }

    try {
      submitBtn.disabled = true;
      status.textContent = "Envoi en cours…";
      emailjs.init({ publicKey: ej.publicKey });
      await emailjs.send(ej.serviceId, ej.templateId, {
        from_name: data.name,
        reply_to: data.email,
        message: data.message,
      });
      status.textContent = "Merci ! Votre message a bien été envoyé ✦";
      form.reset();
    } catch (err) {
      status.textContent = "Oups, l'envoi a échoué. Réessayez ou écrivez-moi directement par email.";
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
