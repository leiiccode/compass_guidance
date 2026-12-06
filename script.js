(function () {
  var b = document.querySelector(".menu-btn"),
    m = document.getElementById("menu");
  b.addEventListener("click", function () {
    var o = m.classList.toggle("open");
    b.setAttribute("aria-expanded", o);
  });
  var hd = document.querySelector("header");
  function onScroll() {
    hd.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (
    "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion:reduce)").matches
  ) {
    var sel =
      ".hero-copy>.kicker,.hero-copy>h1,.hero-copy>.lead,.hero-actions,.hero-trust,.hm-st,.intro-photo,.intro .wrap>div,.story-photo,.story-copy,#what .what-heading,#what .what-service-card,.checkband .wrap,.hm-nc,.hm-vp,.hm-vi";
    var io = new IntersectionObserver(
      function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting) return;
          var el = en.target;
          io.unobserve(el);
          el.classList.add("in");
          setTimeout(function () {
            el.classList.remove("rv", "in");
            el.style.transitionDelay = "";
          }, 1500);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" },
    );
    document.querySelectorAll(sel).forEach(function (el) {
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.transitionDelay = Math.min(i, 6) * 90 + "ms";
      el.classList.add("rv");
      io.observe(el);
    });
  }
  function route() {
    var h = location.hash.slice(1),
      t = h ? document.getElementById(h) : null,
      isv = !!(t && t.classList.contains("sview"));
    document.querySelectorAll(".sview").forEach(function (v) {
      v.hidden = !(isv && v === t);
    });
    document.getElementById("main-view").hidden = isv;
    if (isv) {
      window.scrollTo(0, 0);
    } else if (t) {
      t.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", route);
  route();
  var toast = document.getElementById("toast"),
    tt;
  document.querySelectorAll(".dd-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var li = btn.parentNode,
        o = !li.classList.contains("open");
      document.querySelectorAll(".has-dd.open").forEach(function (x) {
        x.classList.remove("open");
        x.querySelector(".dd-btn").setAttribute("aria-expanded", "false");
      });
      if (o) {
        li.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-dd"))
      document.querySelectorAll(".has-dd.open").forEach(function (x) {
        x.classList.remove("open");
        x.querySelector(".dd-btn").setAttribute("aria-expanded", "false");
      });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape")
      document.querySelectorAll(".has-dd.open").forEach(function (x) {
        x.classList.remove("open");
      });
  });
  document.querySelectorAll("a[data-soon]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      toast.textContent = "Coming soon — this page is being prepared.";
      toast.classList.add("show");
      clearTimeout(tt);
      tt = setTimeout(function () {
        toast.classList.remove("show");
      }, 2400);
    });
  });
  m.addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      m.classList.remove("open");
      b.setAttribute("aria-expanded", "false");
    }
  });
})();

(function () {
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var timers = [];
  var transitionTimers = [];

  function stop() {
    timers.forEach(function (timer) {
      window.clearInterval(timer);
    });
    transitionTimers.forEach(function (timer) {
      window.clearTimeout(timer);
    });
    timers = [];
    transitionTimers = [];
  }

  function startRotator(rotator, interval) {
    var items = Array.prototype.slice.call(
      rotator.querySelectorAll(".hero-rotator__item"),
    );
    var active = 0;

    if (motion.matches) {
      items.forEach(function (item, index) {
        item.classList.toggle("is-active", index === 0);
        item.classList.remove("is-leaving");
        item.setAttribute("aria-hidden", index === 0 ? "false" : "true");
      });
      return;
    }

    var timer = window.setInterval(function () {
      var previous = active;
      active = (active + 1) % items.length;

      items[previous].classList.remove("is-active");
      items[previous].classList.add("is-leaving");
      items[previous].setAttribute("aria-hidden", "true");

      items[active].classList.remove("is-leaving");
      items[active].classList.add("is-active");
      items[active].setAttribute("aria-hidden", "false");
      rotator.setAttribute("aria-label", items[active].textContent);

      transitionTimers.push(window.setTimeout(function () {
        items[previous].classList.remove("is-leaving");
      }, 650));
    }, interval);

    timers.push(timer);
  }

  function init() {
    stop();
    var outcome = document.querySelector(".hero-rotator--outcome");
    if (!outcome) return;
    startRotator(outcome, 3800);
  }

  init();
  motion.addEventListener
    ? motion.addEventListener("change", init)
    : motion.addListener(init);
})();

(function () {
  var P = [
    {
      id: "marital-therapy",
      kick: "Marital Therapy",
      title:
        "Strengthening relationships through communication and understanding.",
      intro:
        "Every couple faces hard seasons. Marital therapy offers a supportive space to talk, understand one another, and work through conflict. Here is what scientific research says about whether it helps.",
      why: "Does couple therapy work?",
      stats: [
        [
          "58 studies",
          "Couple therapy meta-analysis (2020)",
          "A review of 58 studies covering 2,092 couples found that couple therapy had large effects on relationship satisfaction, communication, and emotional intimacy, and that gains generally held at follow-up. Couples on waitlists did not improve significantly. [1]",
        ],
        [
          "33 trials",
          "Randomized controlled trials (2019)",
          "A meta-analysis of 33 randomized trials with 2,730 participants found medium improvements in relationship satisfaction right after emotionally focused and behavioral couples therapy, and smaller improvements six months later. [2]",
        ],
        [
          "Higher distress",
          "Greater benefit",
          "In the 2020 review, couples who started therapy with more relationship distress tended to gain the most. [1]",
        ],
      ],
      says: [
        "Both reviews point the same way: couples who take part in structured therapy tend to report better relationships than couples who wait or receive no treatment. [1][2]",
        "Therapy can also change how partners interact, not only how they feel, including how they communicate and how emotionally close they feel. [1]",
      ],
      limits:
        "These results are averages across many couples, so they cannot promise what will happen for any one couple. The 2019 review noted possible publication bias, and for behavioral couple therapy the gains were no longer seen at 12 months. The 2020 review included only opposite-sex couples, so more research is needed on other couples. [1][2]",
      refs: [
        [
          "Roddy MK, Walsh LM, Rothman K, Hatch SG, Doss BD. Meta-analysis of couple therapy: Effects across outcomes, designs, timeframes, and other moderators. J Consult Clin Psychol. 2020;88(7):583-596.",
          "https://pubmed.ncbi.nlm.nih.gov/32551734/",
        ],
        [
          "Rathgeber M, Bürkner PC, Schiller EM, Holling H. The efficacy of emotionally focused couples therapy and behavioral couples therapy: A meta-analysis. J Marital Fam Ther. 2019;45(3):447-463.",
          "https://pubmed.ncbi.nlm.nih.gov/29781200/",
        ],
      ],
    },
    {
      id: "family-counseling",
      kick: "Family Counseling",
      title: "Creating healthier connections within the family.",
      intro:
        "Family counseling helps family members understand one another, improve communication, and face challenges together. Here is what research says about how well it works.",
      why: "Does family counseling work?",
      stats: [
        [
          "44 trials",
          "Systemic therapy for young people (2025)",
          "A 2025 meta-analysis of 44 randomized studies with 4,617 families compared systemic (family-focused) therapy with other psychosocial treatments for children and adolescents with a diagnosed problem. It found improvements in family functioning, caregivers’ mental health, and the young person’s symptoms. [1]",
        ],
        [
          "g = 0.12–0.19",
          "Size of the effects",
          "The improvements in that review were small, and they were measured against other active treatments rather than against no treatment. Most outcomes relied on self-report questionnaires. [1]",
        ],
        [
          "Many concerns",
          "Child-focused problems",
          "A research review by Alan Carr found support for family-based approaches, alone or as part of wider programs, for problems such as sleep, feeding, and attachment difficulties in infancy, child abuse and neglect, and conduct problems. [2]",
        ],
      ],
      says: [
        "Family-focused therapy tends to help the family as a whole, not only the person with the diagnosis, by improving how the family functions and the mental health of caregivers. [1]",
        "Because the comparison groups in these trials also received treatment, small effects are expected. They suggest family-focused therapy performs slightly better than other psychosocial treatments on these measures. [1]",
      ],
      limits:
        "Most of the evidence here is about children and adolescents. In a 2025 review, intensive programs such as multisystemic therapy and functional family therapy showed limited evidence of being better than usual care for reducing delinquent behavior, so not every family-based program has the same strength of evidence. [3]",
      refs: [
        [
          "Braus N, Flückinger C, Wichmann J, et al. Who determines the outcome? A three-level meta-analysis on systemic therapy in children and adolescents. Psychotherapy Research. 2025.",
          "https://ucrisportal.univie.ac.at/en/publications/who-determines-the-outcome-a-three-level-meta-analysis-on-systemi/",
        ],
        [
          "Carr A. The evidence base for family therapy and systemic interventions for child-focused problems. Journal of Family Therapy.",
          "https://metatoc.com/papers/27178-the-evidence-base-for-family-therapy-and-systemic-interventions-for-child-focused-problems",
        ],
        [
          "Hunkin H, Malvaso CG, Chittleborough CR, et al. Systematic review and meta-analysis: Multisystemic therapy and functional family therapy targeting antisocial behavior in adolescence. J Am Acad Child Adolesc Psychiatry. 2025.",
          "https://www.em-consulte.com/article/1732715/systematic-review-and-meta-analysis-multisystemic-",
        ],
      ],
    },
    {
      id: "trauma-therapy",
      kick: "Psychological Trauma Therapy",
      title: "Supporting healing, resilience, and emotional recovery.",
      intro:
        "Traumatic experiences can leave a lasting mark. Psychological trauma therapy offers structured, supportive care. Here is what international guidelines and research say.",
      why: "Is trauma therapy supported by evidence?",
      stats: [
        [
          "3.6%",
          "Of people worldwide",
          "In a WHO study of 21 countries, an estimated 3.6% of the world’s population had post-traumatic stress disorder (PTSD) in the previous year. Traumatic events are common: about 1 in 5 respondents had witnessed violence. [1]",
        ],
        [
          "2 therapies",
          "Recommended by WHO",
          "WHO guidelines recommend trauma-focused cognitive behavioral therapy (CBT) and eye movement desensitization and reprocessing (EMDR) for children, adolescents, and adults with PTSD. [1][2]",
        ],
        [
          "Strong",
          "WHO recommendation",
          "For women who are no longer experiencing violence but have PTSD, WHO strongly recommends CBT or EMDR delivered by professionals who understand violence against women. [3]",
        ],
      ],
      says: [
        "Trauma-focused therapies aim to reduce the distress linked to the memory of the event and to strengthen healthier ways of thinking about it. [2]",
        "WHO also advises that benzodiazepines should not be offered to reduce acute traumatic stress symptoms in the first month after a potentially traumatic event, and points instead to support such as psychological first aid. [1]",
      ],
      limits:
        "These recommendations refer to specific, structured therapies delivered by trained professionals. Not everyone who experiences a traumatic event develops PTSD, and a diagnosis can only be made by a qualified clinician. If you are in crisis or in danger, please call 911 or the NCMH Crisis Hotline at 1553.",
      refs: [
        [
          "World Health Organization. WHO releases guidance on mental health care after trauma (news release, 6 August 2013).",
          "https://who.int/news/item/06-08-2013-who-releases-guidance-on-mental-health-care-after-trauma",
        ],
        [
          "World Health Organization (2013). Guidelines for the management of conditions specifically related to stress. Geneva: WHO.",
          "https://francineshapirolibrary.omeka.net/items/show/22197",
        ],
        [
          "World Health Organization (2013). Responding to intimate partner violence and sexual violence against women: WHO clinical and policy guidelines.",
          "https://bigg-rec.bvsalud.org/en/recommendations/e9962ea2c723559c913a7c19a43aa3dcb07241d6",
        ],
      ],
    },
    {
      id: "acupuncture",
      kick: "Acupuncture for Stress Relief",
      title: "A supportive approach to relaxation and stress management.",
      intro:
        "Acupuncture is sometimes used to help people relax and manage stress and anxiety. The research is still developing, so here is an honest look at what we know.",
      why: "What does research say about acupuncture and anxiety?",
      stats: [
        [
          "37 trials",
          "Electroacupuncture and anxiety (2023)",
          "A 2023 meta-analysis of 37 randomized trials concluded that electroacupuncture may relieve anxiety, and rated the quality of evidence for its main outcomes as moderate. The authors called for more research on its effect when combined with other treatments. [1]",
        ],
        [
          "Promising",
          "Manual acupuncture vs. sham (2026)",
          "A 2026 meta-analysis reported that manual acupuncture reduced anxiety more than sham acupuncture, and more than usual care or waitlist, at the end of treatment. Results differed widely from study to study. [2]",
        ],
        [
          "Low quality",
          "Overview of earlier reviews (2019)",
          "An overview of 10 systematic reviews found that most favored acupuncture, but the methodological quality of the reviews was rated critically low and the quality of evidence was mostly low. [3]",
        ],
      ],
      says: [
        "Taken together, acupuncture looks promising as a way to support relaxation and ease anxiety, but the research is not yet strong enough to say it works better than established treatments. [1][2][3]",
        "For PTSD, a systematic review prepared for the US Department of Defense found only low or very low quality evidence on needle acupuncture, so it should not be used in place of trauma-focused therapy. [4]",
      ],
      limits:
        "Acupuncture is offered at COMPASS as a wellness service for stress relief. It is not a replacement for counseling, medical care, or medication. Please tell your practitioner about your health conditions and any medicines you take before treatment.",
      refs: [
        [
          "Hong WK, Kim YJ, Lee YR, Jeong HI, Kim KH, Ko SG. Effectiveness of electroacupuncture on anxiety: a systematic review and meta-analysis of randomized controlled trials. Front Psychol. 2023;14:1196177.",
          "https://www.frontiersin.org/articles/10.3389/fpsyg.2023.1196177/full",
        ],
        [
          "Acupuncture for anxiety: A systematic review and meta-analysis of randomized controlled trials. J Clin Psychol. 2026;82(4):479-494.",
          "https://pubmed.ncbi.nlm.nih.gov/41460176/",
        ],
        [
          "Acupuncture for treatment of anxiety, an overview of systematic reviews. Complement Ther Med. 2019;43:247-252.",
          "https://www.pubmed.gov/30935538/",
        ],
        [
          "Grant S, Colaiaco B, Motala A, et al. Needle acupuncture for posttraumatic stress disorder (PTSD): A systematic review. RAND Corporation, RR1433.",
          "https://www.rand.org/content/dam/rand/pubs/research_reports/RR1400/RR1433/RAND_RR1433.pdf",
        ],
      ],
    },
    {
      id: "personal-development",
      kick: "Personal & Emotional Development",
      title: "Discover your strengths and find direction.",
      intro:
        "Personal and emotional development is about building skills like resilience and self-understanding, not only treating problems. Here is what research says about how well these approaches work.",
      why: "Can personal development programs make a difference?",
      stats: [
        [
          "g = 0.48",
          "Resilience interventions (2020)",
          "A comprehensive meta-analysis found that resilience interventions have a small but practically meaningful overall effect (g = 0.48). [1]",
        ],
        [
          "Well-being",
          "Positive psychology (2013)",
          "A meta-analysis of randomized studies found that positive psychology interventions can improve subjective and psychological well-being and help reduce depressive symptoms, in the general public and in people with specific problems. [2]",
        ],
        [
          "29 trials",
          "Students in higher education",
          "A meta-analysis of 29 randomized trials found that resilience programs for college and university students improved resilience and modestly reduced depressive symptoms and stress (effects of g = 0.22 to 0.32). [3]",
        ],
      ],
      says: [
        "The research suggests that skills like coping and resilience can be learned, and that learning them can improve how people feel. [1][2]",
        "For students, programs that taught social skills tended to show larger effects than programs without them. [3]",
      ],
      limits:
        "Effects in this area are modest. A 2019 analysis reported that the benefits of positive psychology interventions are much smaller than earlier studies suggested, and personal development programs are not a substitute for treatment when someone is living with depression, anxiety, or trauma. [4]",
      refs: [
        [
          "Liu JJW, Ein N, Gervasio J, Battaion M, Reed M, Vickers K. Comprehensive meta-analysis of resilience interventions. Clin Psychol Rev. 2020;82:101919.",
          "https://doi.org/10.1016/j.cpr.2020.101919",
        ],
        [
          "Bolier L, Haverman M, Westerhof GJ, Riper H, Smit F, Bohlmeijer E. Positive psychology interventions: a meta-analysis of randomized controlled studies. BMC Public Health. 2013;13:119.",
          "https://www.ncbi.nlm.nih.gov/pmc/articles/PMC3599475/",
        ],
        [
          "Ang WHD, Lau ST, Cheng LJ, Chew HSJ, Tan JH. Effectiveness of resilience interventions for higher education students: A meta-analysis and metaregression.",
          "https://searchworks.jioinstitute.edu.in/articles/asx__161848826",
        ],
        [
          "White CA, Uttl B, Holder MD. Meta-analyses of positive psychology interventions: The effects are much smaller than previously reported. PLoS One. 2019;14:e0216588.",
          "https://doi.org/10.1371/journal.pone.0216588",
        ],
      ],
    },
  ];
  P.forEach(function (p) {
    (window.__P = window.__P || []).push(p);
    return;
    var m;
    var h =
      '<section class="cg-hero"><div class="wrap"><div style="text-align:left"><a class="back" href="#home">&larr; Back to Home</a></div><p class="kick">' +
      p.kick +
      "</p><h2>" +
      p.title +
      "</h2><p>" +
      p.intro +
      "</p></div></section>";
    h +=
      '<section class="cg-center"><div class="wrap"><p class="kick">What the research shows</p><h2>' +
      p.why +
      '</h2><div class="ev-grid">' +
      p.stats
        .map(function (s) {
          return (
            '<div class="ev"><b>' +
            s[0] +
            '</b><div class="cap">' +
            s[1] +
            "</div><p>" +
            s[2] +
            "</p></div>"
          );
        })
        .join("") +
      "</div></div></section>";
    h +=
      '<section class="cg-center"><div class="wrap ev-text"><h2>What this means for you</h2>' +
      p.says
        .map(function (t) {
          return "<p>" + t + "</p>";
        })
        .join("") +
      '<div class="note"><h4>Good to know</h4><p>' +
      p.limits +
      "</p></div></div></section>";
    h +=
      '<section class="cg-center refs"><div class="wrap"><h2>References</h2><ol>' +
      p.refs
        .map(function (r) {
          return (
            "<li>" +
            r[0] +
            ' <a href="' +
            r[1] +
            '" target="_blank" rel="noopener">View source</a></li>'
          );
        })
        .join("") +
      '</ol><p class="fine">Numbers in brackets match the references above. Sources were reviewed in November 2026. This page is general information, not medical advice or a diagnosis.</p><a class="btn" href="#contact">BOOK A SESSION</a></div></section>';
    m.innerHTML = h;
  });
})();

(function () {
  var P = window.__P || [];
  var IC = {
    couple:
      '<circle cx="22" cy="24" r="6"/><circle cx="42" cy="24" r="6"/><path d="M10 52c0-8 5-13 12-13s12 5 12 13M30 52c0-8 5-13 12-13s12 5 12 13"/><path d="M32 8c-2-3-6-1-5 2 1 2 5 5 5 5s4-3 5-5c1-3-3-5-5-2z"/>',
    family:
      '<circle cx="20" cy="20" r="5"/><circle cx="44" cy="20" r="5"/><circle cx="32" cy="38" r="4"/><path d="M10 46c0-6 4-10 10-10M54 46c0-6-4-10-10-10M24 56c0-5 3-8 8-8s8 3 8 8"/>',
    heart:
      '<path d="M32 52S10 38 10 24a11 11 0 0 1 22-3 11 11 0 0 1 22 3c0 14-22 28-22 28z"/>',
    shield:
      '<path d="M32 8l18 6v14c0 12-8 20-18 26-10-6-18-14-18-26V14z"/><path d="M24 30l6 6 11-12"/>',
    lotus:
      '<path d="M32 52c-10-4-16-12-16-22 8 2 13 8 16 16 3-8 8-14 16-16 0 10-6 18-16 22z"/><path d="M32 46V20"/>',
    leaf: '<path d="M12 50C12 28 28 14 52 12c0 24-14 40-34 40"/><path d="M12 52C22 40 32 30 44 22"/>',
    sprout:
      '<path d="M32 54V30M32 30c0-9-6-14-16-14 0 9 6 14 16 14zM32 38c0-8 6-12 16-12 0 8-6 12-16 12z"/>',
    chat: '<path d="M10 14h44v28H30l-10 10V42H10z"/><path d="M20 24h24M20 32h14"/>',
    chart: '<path d="M10 54h44M16 44V34M28 44V26M40 44V18M52 44V10"/>',
    book: '<path d="M8 14h20a6 6 0 0 1 4 2 6 6 0 0 1 4-2h20v34H36a6 6 0 0 0-4 2 6 6 0 0 0-4-2H8z"/><path d="M32 16v34"/>',
    up: '<path d="M32 54V14M18 28l14-14 14 14"/>',
    globe:
      '<circle cx="32" cy="32" r="20"/><path d="M12 32h40M32 12c-8 8-8 32 0 40M32 12c8 8 8 32 0 40"/>',
    person:
      '<circle cx="32" cy="22" r="9"/><path d="M14 54c0-10 8-17 18-17s18 7 18 17"/>',
    target:
      '<circle cx="32" cy="32" r="20"/><circle cx="32" cy="32" r="11"/><circle cx="32" cy="32" r="3"/>',
  };
  function vi(n, s) {
    return (
      '<div class="vi ' +
      s +
      '"><svg viewBox="0 0 64 64" aria-hidden="true">' +
      IC[n] +
      "</svg></div>"
    );
  }
  window.__vi = vi;
  window.__IC = IC;
  function cl(t) {
    return t.replace(/\s*\[\d\]/g, "");
  }
  var X = {
    "marital-therapy": {
      ac: "#1b9e4b",
      bg: "rgba(27,158,75,.14)",
      hero: ["split", "couple"],
      wh: "Why is marital therapy important?",
      wt: "nl",
      why: [
        [
          "Communication can be learned",
          "Research found that couple therapy improves how partners communicate and how emotionally close they feel.",
        ],
        [
          "Getting help beats waiting",
          "In studies, couples who joined therapy improved, while couples on a waitlist did not improve significantly.",
        ],
        [
          "Hard seasons can be turning points",
          "Couples who started with more distress tended to gain the most from therapy.",
        ],
      ],
      fk: "Facts from research",
      fh: "cards",
      ic: ["chart", "couple", "up"],
      ov: { 2: ["Bigger gains", "When distress is higher"] },
    },
    "family-counseling": {
      ac: "#e0a800",
      bg: "rgba(224,168,0,.16)",
      hero: ["center", "family"],
      wh: "Why is family counseling important?",
      wt: "g2",
      why: [
        [
          "The whole family benefits",
          "Family-focused therapy has been found to improve how the family functions, not only the symptoms of one person.",
          "family",
        ],
        [
          "Caregivers matter too",
          "Research also found improvements in the mental health of parents and caregivers.",
          "heart",
        ],
        [
          "Support for many concerns",
          "Family-based approaches have research support for sleep, feeding, attachment, and behavior difficulties in children.",
          "book",
        ],
        [
          "More than symptom relief",
          "Better communication and stronger connections are valuable outcomes in their own right.",
          "chat",
        ],
      ],
      fk: "The facts",
      fh: "zz",
      ic: ["family", "chart", "book"],
      ov: { 1: ["Small but positive", "Compared with other treatments"] },
    },
    "trauma-therapy": {
      ac: "#f08a00",
      bg: "rgba(255,159,28,.16)",
      hero: ["split rev", "shield"],
      wh: "Why is trauma therapy important?",
      wt: "st",
      q: "Traumatic events are common, and recovery is possible with the right care.",
      why: [
        [
          "Common experiences",
          "About 1 in 5 people in a WHO study had witnessed violence.",
        ],
        [
          "Recognized treatments",
          "WHO recommends trauma-focused CBT and EMDR for PTSD.",
        ],
        [
          "Support after trauma",
          "WHO points to psychological first aid as basic support after a traumatic event.",
        ],
      ],
      fk: "Facts worth knowing",
      fh: "fs",
      ic: ["globe", "shield", "heart"],
    },
    acupuncture: {
      ac: "#e0454b",
      bg: "rgba(224,69,75,.13)",
      hero: ["center", "lotus"],
      wh: "Why is acupuncture for stress relief important?",
      wt: "c3",
      why: [
        [
          "A non-drug option",
          "Researchers are studying acupuncture as a way to ease anxiety without medication.",
          "leaf",
        ],
        [
          "Whole-person wellbeing",
          "It supports a wider focus on relaxation, balance, and caring for yourself.",
          "lotus",
        ],
        [
          "Works best alongside care",
          "Researchers want to learn more about how it works with other treatments, so it complements care rather than replacing it.",
          "chat",
        ],
      ],
      fk: "What we know so far",
      fh: "fb",
      ic: ["leaf", "lotus", "book"],
      badges: [
        ["Moderate-quality evidence", "#e6f4ea", "#1b7a3d"],
        ["Promising, mixed results", "#fff4d6", "#8a6500"],
        ["Low-quality evidence", "#fde7e8", "#b3262d"],
      ],
    },
    "personal-development": {
      ac: "#8a3ffc",
      bg: "rgba(138,63,252,.13)",
      hero: ["split rev", "sprout"],
      wh: "Why is personal and emotional development important?",
      wt: "sp",
      why: [
        [
          "Know your strengths",
          "Understanding yourself is the first step toward direction and growth.",
        ],
        [
          "Skills can be learned",
          "Resilience and coping skills improved in randomized trials of resilience programs.",
        ],
        [
          "Support helps you grow",
          "Student programs that taught social skills showed larger effects.",
        ],
      ],
      fk: "By the numbers",
      fh: "ft",
      ic: ["target", "heart", "book"],
    },
  };
  function renderMaritalPage() {
    var benefits = [
      [
        "Improves Communication",
        "Encourages open, honest, and respectful conversations between partners.",
      ],
      [
        "Strengthens Emotional Connection",
        "Helps couples rebuild closeness, trust, and mutual understanding.",
      ],
      [
        "Resolves Relationship Conflicts",
        "Provides guidance in addressing disagreements and recurring misunderstandings.",
      ],
      [
        "Builds Trust and Respect",
        "Encourages honesty, accountability, and appreciation for each partner.",
      ],
      [
        "Supports Life Transitions",
        "Helps couples navigate changes, responsibilities, and relationship challenges.",
      ],
      [
        "Promotes Healthier Partnerships",
        "Develops positive communication patterns and stronger relationship foundations.",
      ],
    ];
    var concerns = [
      [
        "Communication Difficulties",
        "Struggles with expressing feelings, listening, and understanding one another.",
      ],
      [
        "Trust and Commitment Issues",
        "Concerns involving honesty, emotional security, and rebuilding trust.",
      ],
      [
        "Recurring Conflicts",
        "Frequent disagreements and unresolved relationship concerns.",
      ],
      [
        "Emotional Disconnection",
        "Feelings of distance, loneliness, or reduced intimacy between partners.",
      ],
      [
        "Family and Parenting Concerns",
        "Challenges involving family responsibilities, parenting, and shared decisions.",
      ],
      [
        "Major Life Changes",
        "Adjusting to marriage, financial pressures, parenthood, and other significant transitions.",
      ],
    ];
    var steps = [
      [
        "Understanding Each Other",
        "Explore individual perspectives, emotions, and relationship expectations.",
      ],
      [
        "Improving Communication",
        "Learn healthier ways to express concerns and listen without judgment.",
      ],
      [
        "Working Through Conflicts",
        "Identify recurring issues and develop constructive solutions.",
      ],
      [
        "Rebuilding Connection",
        "Strengthen emotional intimacy, trust, and mutual respect.",
      ],
      [
        "Moving Forward Together",
        "Establish shared goals and healthier relationship practices.",
      ],
    ];
    var mapTopics = [
      "Communication",
      "Trust",
      "Connection",
      "Life changes",
      "Family",
      "Conflict",
    ];
    return (
      '<div class="marital-page">' +
      '<section class="marital-hero"><div class="marital-hero__inner">' +
      '<div class="marital-hero__copy"><a class="marital-back" href="#home">&larr; Back to Home</a>' +
      '<p class="marital-eyebrow">Couples counseling at COMPASS</p>' +
      "<h1>Building Stronger Marriages Through Understanding and Communication</h1>" +
      "<p>Marriage comes with challenges that can affect communication, trust, and emotional connection. Marital therapy provides couples with a supportive space to understand their concerns, address conflicts, and develop healthier ways of relating to one another.</p>" +
      '<a class="marital-button" href="#contact">Inquire About Marital Therapy <span aria-hidden="true">&rarr;</span></a>' +
      "</div>" +
      '<figure class="marital-map"><figcaption class="marital-map__caption">A relationship has many connected parts</figcaption>' +
      '<div class="marital-map__graphic" role="img" aria-label="Illustrative relationship map linking communication, trust, connection, life changes, family, and conflict">' +
      '<svg viewBox="0 0 360 360" aria-hidden="true"><circle class="marital-map__orbit" cx="180" cy="180" r="118"/><path class="marital-map__links" d="M180 180L180 62M180 180L282 121M180 180L282 239M180 180L180 298M180 180L78 239M180 180L78 121"/></svg>' +
      '<div class="marital-map__center"><span>Shared</span><strong>understanding</strong></div>' +
      mapTopics
        .map(function (topic, i) {
          return (
            '<span class="marital-map__point marital-map__point--' +
            (i + 1) +
            '">' +
            topic +
            "</span>"
          );
        })
        .join("") +
      "</div>" +
      '<p class="marital-map__note">An illustrative relationship map—not a score or measure.</p></figure>' +
      "</div></section>" +
      '<section class="marital-benefits"><div class="marital-wrap">' +
      '<p class="marital-eyebrow">Understanding the value</p>' +
      "<h2>Why Is Marital Therapy Important?</h2>" +
      '<div class="marital-benefits__list">' +
      benefits
        .map(function (item, i) {
          return (
            '<article class="marital-benefit"><span class="marital-index">0' +
            (i + 1) +
            "</span><div><h3>" +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></div></article>"
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="marital-concerns"><div class="marital-wrap">' +
      '<p class="marital-eyebrow">A place to start the conversation</p>' +
      "<h2>Understanding Relationship Challenges</h2>" +
      '<p class="marital-section-lead">Common Concerns Addressed in Marital Therapy</p>' +
      '<div class="marital-concerns__list">' +
      concerns
        .map(function (item) {
          return (
            "<article><h3>" +
            item[0] +
            '</h3><p>' +
            item[1] +
            "</p></article>"
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="marital-process"><div class="marital-wrap">' +
      '<p class="marital-eyebrow">A path you shape together</p>' +
      "<h2>How Marital Therapy Helps</h2>" +
      '<ol class="marital-steps">' +
      steps
        .map(function (item, i) {
          return (
            '<li><span class="marital-step-number">0' +
            (i + 1) +
            '</span><h3>' +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></li>"
          );
        })
        .join("") +
      "</ol></div></section>" +
      '<section class="marital-ending"><div class="marital-ending__inner">' +
      '<p class="marital-eyebrow">Begin Your Journey Together</p>' +
      "<h2>Every relationship deserves understanding, care, and effort.</h2>" +
      "<p>COMPASS provides a supportive environment where couples can work through challenges, strengthen their connection, and build a healthier partnership.</p>" +
      "<strong>Take the first step toward a stronger relationship.</strong>" +
      '<a class="marital-button" href="#contact">Inquire About Marital Therapy <span aria-hidden="true">&rarr;</span></a>' +
      "</div></section></div>"
    );
  }
  function renderFamilyPage() {
    var benefits = [
      [
        "Improves Family Communication",
        "Encourages open conversations, active listening, and mutual understanding among family members.",
      ],
      [
        "Strengthens Family Relationships",
        "Builds trust, respect, and stronger emotional connections within the family.",
      ],
      [
        "Resolves Family Conflicts",
        "Helps address misunderstandings, disagreements, and recurring family concerns.",
      ],
      [
        "Supports Emotional Wellbeing",
        "Provides guidance in managing emotions, stress, and family-related challenges.",
      ],
      [
        "Encourages Healthy Parenting",
        "Supports parents in understanding their children's needs and developing positive parenting approaches.",
      ],
      [
        "Creates a Supportive Home Environment",
        "Promotes cooperation, acceptance, and a healthier family atmosphere.",
      ],
    ];
    var concerns = [
      [
        "Parent-Child Relationship Concerns",
        "Difficulties involving communication, understanding, and connection between parents and children.",
      ],
      [
        "Family Conflicts and Misunderstandings",
        "Recurring disagreements, unresolved issues, and differences in perspectives.",
      ],
      [
        "Parenting Challenges",
        "Concerns involving discipline, child development, and parenting responsibilities.",
      ],
      [
        "Family Transitions",
        "Adjusting to separation, relocation, loss, new family arrangements, and major life changes.",
      ],
      [
        "Emotional and Behavioral Concerns",
        "Supporting family members experiencing emotional difficulties or behavioral challenges.",
      ],
      [
        "Family Relationship Difficulties",
        "Addressing strained relationships, boundaries, and difficulties in maintaining healthy connections.",
      ],
    ];
    var steps = [
      [
        "Understanding Family Dynamics",
        "Explore family relationships, individual perspectives, and shared concerns.",
      ],
      [
        "Improving Communication",
        "Develop healthier ways of expressing feelings and listening to one another.",
      ],
      [
        "Addressing Family Conflicts",
        "Identify concerns and work toward constructive solutions.",
      ],
      [
        "Strengthening Family Connections",
        "Encourage trust, empathy, respect, and emotional support.",
      ],
      [
        "Building Healthier Family Relationships",
        "Develop positive practices that support long-term family wellbeing.",
      ],
    ];
    return (
      '<div class="family-page">' +
      '<section class="family-hero"><div class="family-hero__inner">' +
      '<a class="family-back" href="#home">&larr; Back to Home</a>' +
      '<p class="family-eyebrow">Family counseling at COMPASS</p>' +
      "<h1>Building Stronger Families Through Understanding, Communication, and Support</h1>" +
      "<p>Every family experiences challenges that can affect relationships, communication, and emotional wellbeing. Family counseling provides a safe and supportive space for family members to understand one another, address concerns, resolve conflicts, and develop healthier ways of connecting.</p>" +
      '<a class="family-button" href="#contact">Inquire About Family Counseling <span aria-hidden="true">&rarr;</span></a>' +
      "</div></section>" +
      '<section class="family-map-section"><div class="family-wrap family-map-layout">' +
      '<div class="family-map-copy"><p class="family-eyebrow">A family is a system of connections</p><h2>Every voice can be part of the conversation.</h2><p>Families bring different experiences, concerns, and strengths. Counseling offers room to hear one another and work toward shared understanding.</p></div>' +
      '<figure class="family-flow"><figcaption>How family understanding can grow</figcaption>' +
      '<div class="family-flow__chart" role="img" aria-label="Illustrative family connection chart: individual experiences and shared concerns connect through understanding and communication to trust, cooperation, and emotional support">' +
      '<svg viewBox="0 0 600 200" preserveAspectRatio="none" aria-hidden="true"><path d="M100 25C100 65 300 55 300 100M300 25V100M500 25C500 65 300 55 300 100M300 100C300 135 100 135 100 175M300 100V175M300 100C300 135 500 135 500 175"/></svg>' +
      '<div class="family-flow__tier family-flow__tier--top"><span>Individual experiences</span><span>Shared concerns</span><span>Family strengths</span></div>' +
      '<div class="family-flow__root">Understanding &amp; communication</div>' +
      '<div class="family-flow__tier family-flow__tier--bottom"><span>Trust &amp; respect</span><span>Cooperation</span><span>Emotional support</span></div>' +
      "</div><p class=\"family-flow__note\">An illustrative connection map—not a score or measure.</p></figure>" +
      "</div></section>" +
      '<section class="family-benefits"><div class="family-wrap"><p class="family-eyebrow">Understanding the value</p><h2>Why Is Family Counseling Important?</h2>' +
      '<div class="family-benefits__grid">' +
      benefits
        .map(function (item, i) {
          return (
            '<article><span class="family-index">0' +
            (i + 1) +
            '</span><h3>' +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></article>"
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="family-challenges"><div class="family-wrap"><p class="family-eyebrow">Understanding Family Challenges</p><h2>Common Concerns Addressed in Family Counseling</h2>' +
      '<div class="family-challenges__list">' +
      concerns
        .map(function (item) {
          return (
            '<article><span aria-hidden="true">+</span><div><h3>' +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></div></article>"
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="family-process"><div class="family-wrap"><p class="family-eyebrow">Working toward a stronger connection</p><h2>How Family Counseling Helps</h2>' +
      '<ol class="family-steps">' +
      steps
        .map(function (item, i) {
          return (
            '<li><span class="family-step-number">0' +
            (i + 1) +
            "</span><div><h3>" +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></div></li>"
          );
        })
        .join("") +
      "</ol></div></section>" +
      '<section class="family-ending"><div class="family-ending__inner"><p class="family-eyebrow">A Stronger Family Starts with Understanding</p>' +
      "<h2>Every family deserves a space where concerns can be heard and relationships can grow.</h2>" +
      "<p>COMPASS provides compassionate guidance and support to help families navigate challenges, strengthen connections, and create a healthier environment for everyone.</p>" +
      "<strong>Take the first step toward a stronger and more connected family.</strong>" +
      '<a class="family-button" href="#contact">Inquire About Family Counseling <span aria-hidden="true">&rarr;</span></a>' +
      "</div></section></div>"
    );
  }
  function renderTraumaPage() {
    var benefits = [
      [
        "Supports Emotional Healing",
        "Helps individuals process difficult emotions associated with distressing experiences.",
      ],
      [
        "Develops Healthy Coping Skills",
        "Encourages practical strategies for managing stress, emotional distress, and trauma-related reactions.",
      ],
      [
        "Restores a Sense of Safety",
        "Supports individuals in rebuilding emotional security, trust, and stability.",
      ],
      [
        "Strengthens Emotional Resilience",
        "Helps individuals recognize their strengths and develop healthier responses to challenges.",
      ],
      [
        "Improves Personal Relationships",
        "Addresses how traumatic experiences may affect trust, communication, and relationships.",
      ],
      [
        "Promotes Personal Growth",
        "Encourages self-understanding, recovery, and gradual movement toward wellbeing.",
      ],
    ];
    var concerns = [
      [
        "Distressing Life Experiences",
        "Emotional difficulties following painful, frightening, or overwhelming experiences.",
      ],
      [
        "Childhood Trauma",
        "Emotional effects of adverse or distressing experiences during childhood.",
      ],
      [
        "Grief and Loss",
        "Difficulties coping with the emotional impact of losing someone or experiencing significant loss.",
      ],
      [
        "Abuse and Neglect",
        "Psychological effects associated with experiences of abuse, neglect, or mistreatment.",
      ],
      [
        "Accidents and Traumatic Events",
        "Emotional and psychological responses following accidents, violence, or other distressing events.",
      ],
      [
        "Trauma-Related Stress",
        "Persistent fear, anxiety, distressing memories, or difficulty feeling safe following traumatic experiences.",
      ],
    ];
    var steps = [
      [
        "Establishing Safety and Trust",
        "Create a supportive environment where individuals feel respected and understood.",
      ],
      [
        "Understanding Emotional Responses",
        "Explore how difficult experiences may influence thoughts, feelings, and behavior.",
      ],
      [
        "Developing Coping Strategies",
        "Learn healthier ways to manage emotional distress and trauma-related reactions.",
      ],
      [
        "Processing Difficult Experiences",
        "Work through painful memories and emotions using appropriate therapeutic approaches.",
      ],
      [
        "Supporting Long-Term Wellbeing",
        "Build resilience, restore confidence, and encourage personal growth.",
      ],
    ];
    return (
      '<div class="trauma-page">' +
      '<section class="trauma-hero"><div class="trauma-hero__inner">' +
      '<div class="trauma-hero__copy"><a class="trauma-back" href="#home">&larr; Back to Home</a>' +
      '<p class="trauma-eyebrow">Psychological Trauma Therapy</p>' +
      "<h1>Supporting Healing Through Understanding, Compassion, and Care</h1>" +
      "<p>Traumatic experiences can affect how individuals think, feel, and relate to others. Psychological Trauma Therapy provides a safe and supportive space to process difficult experiences, understand emotional responses, and develop healthier ways of coping — at a pace that respects each individual's journey.</p>" +
      '<a class="trauma-button" href="#contact">Inquire About Psychological Trauma Therapy <span aria-hidden="true">&rarr;</span></a></div>' +
      '<aside class="trauma-promise" aria-label="Therapy that respects your pace"><svg viewBox="0 0 240 240" aria-hidden="true"><path d="M26 156c28-72 49-93 84-68s49 65 104 8M28 188c31-52 56-67 88-47s48 47 98 0"/></svg><span>Care that honors</span><strong>your pace</strong><small>Every healing journey is personal.</small></aside>' +
      "</div></section>" +
      '<section class="trauma-benefits"><div class="trauma-wrap"><p class="trauma-eyebrow">Understanding the value</p><h2>Why Is Psychological Trauma Therapy Important?</h2>' +
      '<div class="trauma-benefits__grid">' +
      benefits
        .map(function (item, i) {
          return (
            '<article><span class="trauma-index">0' +
            (i + 1) +
            '</span><h3>' +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></article>"
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="trauma-concerns"><div class="trauma-wrap"><div class="trauma-concerns__heading"><p class="trauma-eyebrow">Understanding Psychological Trauma</p><h2>Common Concerns Addressed in Trauma Therapy</h2></div>' +
      '<div class="trauma-concerns__list">' +
      concerns
        .map(function (item, i) {
          return (
            '<article><span class="trauma-concern-index">0' +
            (i + 1) +
            '</span><div><h3>' +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></div></article>"
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="trauma-care"><div class="trauma-wrap"><p class="trauma-eyebrow">A flexible way forward</p><h2>How Trauma Therapy Helps</h2>' +
      '<figure class="trauma-chart"><figcaption>Support can take different shapes, at your pace</figcaption><div class="trauma-chart__track"><svg viewBox="0 0 800 180" preserveAspectRatio="none" aria-hidden="true"><path d="M80 90C80 30 180 30 240 90S320 150 400 90 480 30 560 90 640 150 720 90"/></svg>' +
      '<ol class="trauma-chart__steps">' +
      steps
        .map(function (item, i) {
          return (
            '<li><span class="trauma-step-node">0' +
            (i + 1) +
            '</span><h3>' +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></li>"
          );
        })
        .join("") +
      "</ol></div><p class=\"trauma-chart__note\">An illustrative guide, not a required sequence. Therapy can follow each individual's needs and pace.</p></figure>" +
      "</div></section>" +
      '<section class="trauma-ending"><div class="trauma-ending__inner"><p class="trauma-eyebrow">Healing Begins with Understanding</p>' +
      "<h2>Healing is a personal journey, and no two experiences are exactly alike.</h2>" +
      "<p>At COMPASS, we believe that everyone deserves compassionate support and a safe space to work through difficult experiences without judgment.</p>" +
      "<strong>You do not have to navigate the journey alone. Take the first step toward healing with COMPASS.</strong>" +
      '<a class="trauma-button" href="#contact">Inquire About Psychological Trauma Therapy <span aria-hidden="true">&rarr;</span></a>' +
      "</div></section></div>"
    );
  }
  function renderAcupuncturePage() {
    var benefits = [
      [
        "Promotes Relaxation",
        "Provides an opportunity to unwind and reduce everyday tension.",
      ],
      [
        "Supports Stress Management",
        "May help individuals manage stress and improve their sense of wellbeing.",
      ],
      [
        "Encourages Better Sleep",
        "May support relaxation and healthier sleep routines.",
      ],
      [
        "Relieves Muscle Tension",
        "May help ease certain forms of muscle tightness and physical discomfort.",
      ],
      [
        "Supports Emotional Wellbeing",
        "Encourages individuals to prioritize self-care and relaxation.",
      ],
      [
        "Promotes Overall Wellness",
        "Complements healthy lifestyle practices and personal wellbeing routines.",
      ],
    ];
    var concerns = [
      [
        "Daily Stress and Tension",
        "Physical and emotional strain associated with everyday responsibilities and challenges.",
      ],
      [
        "Muscle Tightness",
        "Neck, shoulder, and body tension that may accompany stressful experiences.",
      ],
      [
        "Sleep Difficulties",
        "Trouble relaxing or maintaining healthy sleep routines.",
      ],
      [
        "Mental Fatigue",
        "Feeling overwhelmed, mentally exhausted, or having difficulty relaxing.",
      ],
      [
        "Work-Related Stress",
        "Physical and emotional strain associated with professional responsibilities.",
      ],
      [
        "Lifestyle-Related Stress",
        "Stress arising from personal responsibilities, environmental factors, and major life changes.",
      ],
    ];
    var phases = [
      {
        title: "Before the session",
        steps: [
          [
            "Initial Consultation",
            "Discuss your concerns, health background, and wellness goals.",
          ],
          [
            "Preparation and Assessment",
            "The practitioner evaluates your needs and explains the procedure.",
          ],
        ],
      },
      {
        title: "During the session",
        steps: [
          [
            "Acupuncture Treatment",
            "Fine, sterile, single-use needles are carefully placed at selected acupuncture points by a qualified practitioner.",
          ],
          [
            "Relaxation Period",
            "You are given time to rest during the treatment session.",
          ],
        ],
      },
      {
        title: "After the session",
        steps: [
          [
            "Aftercare and Recommendations",
            "Receive appropriate guidance and recommendations based on your individual needs.",
          ],
        ],
      },
    ];
    return (
      '<div class="acupuncture-page">' +
      '<section class="acu-hero"><div class="acu-hero__inner">' +
      '<div class="acu-hero__copy"><a class="acu-back" href="#home">&larr; Back to Home</a>' +
      '<p class="acu-eyebrow">Acupuncture for Stress Relief</p>' +
      "<h1>Finding Balance Through Relaxation, Care, and Wellness</h1>" +
      "<p>Everyday stress can affect our physical comfort, emotional wellbeing, and overall quality of life. Acupuncture for Stress Relief offers a supportive wellness approach that uses fine, sterile needles inserted at specific points of the body to promote relaxation and support stress management.</p>" +
      '<a class="acu-button" href="#contact">Inquire About Acupuncture for Stress Relief <span aria-hidden="true">&rarr;</span></a></div>' +
      '<div class="acu-sunrise" aria-hidden="true"><div class="acu-sunrise__sun"></div><svg viewBox="0 0 480 240"><path d="M0 166c64-28 92-26 144 0s80 24 136 0 92-24 200 3M0 198c70-20 114-20 170 0s97 20 154 0 91-18 156 0M0 226c76-14 112-14 183 0s91 14 150 0 89-12 147 0"/></svg><span>Make space to pause</span></div>' +
      "</div></section>" +
      '<section class="acu-benefits"><div class="acu-wrap"><div class="acu-section-heading"><p class="acu-eyebrow">Small moments of care</p><h2>Why Is Acupuncture for Stress Relief Important?</h2></div>' +
      '<div class="acu-benefits__grid">' +
      benefits
        .map(function (item, i) {
          return (
            '<article><span class="acu-index">0' +
            (i + 1) +
            '</span><div><h3>' +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></div></article>"
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="acu-concerns"><div class="acu-wrap"><p class="acu-eyebrow">Understanding Stress and Physical Wellness</p><h2>Common Concerns Related to Stress</h2>' +
      '<div class="acu-concerns__grid">' +
      concerns
        .map(function (item) {
          return (
            "<article><h3>" +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></article>"
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="acu-session"><div class="acu-wrap"><p class="acu-eyebrow">A gentle, guided experience</p><h2>What to Expect During an Acupuncture Session</h2>' +
      '<figure class="acu-agenda"><figcaption>A session at a glance</figcaption><ol class="acu-agenda__phases">' +
      phases
        .map(function (phase, i) {
          return (
            '<li><span class="acu-phase-number">0' +
            (i + 1) +
            '</span><h3>' +
            phase.title +
            "</h3><ol>" +
            phase.steps
              .map(function (step) {
                return (
                  "<li><b>" +
                  step[0] +
                  "</b><p>" +
                  step[1] +
                  "</p></li>"
                );
              })
              .join("") +
            "</ol></li>"
          );
        })
        .join("") +
      '</ol><p class="acu-agenda__note">Your practitioner will tailor guidance and recommendations to your individual needs.</p></figure></div></section>' +
      '<section class="acu-ending"><div class="acu-ending__inner"><p class="acu-eyebrow">Make Time for Your Wellbeing</p>' +
      "<h2>Taking care of yourself is an important part of maintaining a balanced lifestyle.</h2>" +
      "<p>COMPASS encourages individuals to prioritize relaxation, manage everyday stress, and explore supportive wellness services.</p>" +
      "<strong>Give yourself the time and care you deserve. Start your wellness journey with COMPASS.</strong>" +
      '<a class="acu-button" href="#contact">Inquire About Acupuncture for Stress Relief <span aria-hidden="true">&rarr;</span></a>' +
      "</div></section></div>"
    );
  }
  function renderPersonalDevelopmentPage() {
    var benefits = [
      [
        "Builds Self-Awareness",
        "Helps individuals understand their emotions, thoughts, strengths, and personal values.",
      ],
      [
        "Strengthens Emotional Intelligence",
        "Encourages better understanding, management, and expression of emotions.",
      ],
      [
        "Develops Self-Confidence",
        "Helps individuals recognize their abilities and build confidence in their decisions.",
      ],
      [
        "Improves Decision-Making",
        "Promotes thoughtful choices and responsible responses to life's challenges.",
      ],
      [
        "Builds Emotional Resilience",
        "Encourages healthier coping strategies when facing stress, setbacks, and difficulties.",
      ],
      [
        "Encourages Personal Growth",
        "Inspires individuals to discover their potential and work toward meaningful life goals.",
      ],
    ];
    var areas = [
      [
        "Self-Awareness",
        "Understanding personal thoughts, emotions, behaviors, and values.",
      ],
      [
        "Emotional Regulation",
        "Learning healthy ways to recognize and manage emotional responses.",
      ],
      [
        "Self-Esteem and Confidence",
        "Developing a positive sense of self-worth and belief in personal abilities.",
      ],
      [
        "Stress Management",
        "Building practical strategies for handling everyday pressures and responsibilities.",
      ],
      [
        "Interpersonal Skills",
        "Improving communication, empathy, and relationships with others.",
      ],
      [
        "Personal Goals and Direction",
        "Identifying strengths, setting meaningful goals, and developing a sense of purpose.",
      ],
    ];
    var steps = [
      [
        "Understanding Yourself",
        "Explore your strengths, values, emotions, and areas for improvement.",
      ],
      [
        "Managing Your Emotions",
        "Develop healthier ways to express and respond to different emotions.",
      ],
      [
        "Building Confidence",
        "Recognize your potential and strengthen your belief in yourself.",
      ],
      [
        "Developing Healthy Relationships",
        "Practice empathy, communication, and positive interpersonal skills.",
      ],
      [
        "Creating Meaningful Goals",
        "Build a clearer direction toward personal growth and wellbeing.",
      ],
    ];
    return (
      '<div class="growth-page">' +
      '<section class="growth-hero"><div class="growth-hero__inner"><div class="growth-hero__copy"><a class="growth-back" href="#home">&larr; Back to Home</a>' +
      '<p class="growth-eyebrow">Personal &amp; Emotional Development</p>' +
      "<h1>Discover Your Strengths, Build Confidence, and Grow with Purpose</h1>" +
      "<p>Personal and emotional development is an ongoing journey of understanding yourself, managing emotions, and discovering your potential. COMPASS encourages individuals to develop self-awareness, strengthen emotional resilience, and build healthier ways of responding to life's challenges through compassionate guidance and support.</p>" +
      '<a class="growth-button" href="#contact">Inquire About Personal &amp; Emotional Development <span aria-hidden="true">&rarr;</span></a></div>' +
      '<aside class="growth-hero__note"><span>There is no single way to grow.</span><strong>Find your direction.</strong><i aria-hidden="true">&nearr;</i><small>Strengths · Confidence · Purpose</small></aside></div></section>' +
      '<section class="growth-benefits"><div class="growth-wrap"><div class="growth-heading"><p class="growth-eyebrow">Understanding your potential</p><h2>Why Is Personal &amp; Emotional Development Important?</h2></div>' +
      '<div class="growth-benefits__list">' +
      benefits
        .map(function (item, i) {
          return (
            '<article><span class="growth-number">0' +
            (i + 1) +
            '</span><div><h3>' +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></div></article>"
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="growth-areas"><div class="growth-wrap"><p class="growth-eyebrow">Understanding Personal &amp; Emotional Growth</p><h2>Common Areas of Personal Development</h2>' +
      '<div class="growth-areas__list">' +
      areas
        .map(function (item, i) {
          return (
            '<article><span>0' +
            (i + 1) +
            '</span><h3>' +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></article>"
          );
        })
        .join("") +
      "</div></div></section>" +
      '<section class="growth-steps"><div class="growth-wrap"><p class="growth-eyebrow">Your development, your direction</p><h2>How Personal &amp; Emotional Development Helps</h2>' +
      '<figure class="growth-staircase"><figcaption>A set of steps toward growth—not a score or a required pace</figcaption><ol>' +
      steps
        .map(function (item, i) {
          return (
            '<li><span class="growth-step-number">0' +
            (i + 1) +
            '</span><h3>' +
            item[0] +
            "</h3><p>" +
            item[1] +
            "</p></li>"
          );
        })
        .join("") +
      "</ol><p class=\"growth-staircase__note\">These steps can look different for everyone. Personal growth takes time, patience, and self-understanding.</p></figure></div></section>" +
      '<section class="growth-ending"><div class="growth-ending__inner"><p class="growth-eyebrow">Your Growth Begins with You</p>' +
      "<h2>Take the next step toward becoming a stronger, more confident, and self-aware version of yourself.</h2>" +
      "<p>Personal growth takes time, patience, and self-understanding. At COMPASS, we encourage every individual to recognize their strengths, embrace their journey, and discover opportunities for positive change.</p>" +
      '<a class="growth-button" href="#contact">Inquire About Personal &amp; Emotional Development <span aria-hidden="true">&rarr;</span></a>' +
      "</div></section></div>"
    );
  }
  function cell(s, o) {
    var b = o || [s[0], s[1]];
    return (
      '<div class="big">' +
      b[0] +
      '</div><div class="cp">' +
      b[1] +
      "</div><p>" +
      cl(s[2]) +
      "</p>"
    );
  }
  P.forEach(function (p) {
    var x = X[p.id],
      m = document.getElementById(p.id);
    if (!x || !m) return;
    if (p.id === "marital-therapy") {
      m.innerHTML = renderMaritalPage();
      return;
    }
    if (p.id === "family-counseling") {
      m.innerHTML = renderFamilyPage();
      return;
    }
    if (p.id === "trauma-therapy") {
      m.innerHTML = renderTraumaPage();
      return;
    }
    if (p.id === "acupuncture") {
      m.innerHTML = renderAcupuncturePage();
      return;
    }
    if (p.id === "personal-development") {
      m.innerHTML = renderPersonalDevelopmentPage();
      return;
    }
    m.style.setProperty("--ac", x.ac);
    m.style.setProperty("--bgc", x.bg);
    var h =
      '<section class="vhero ' +
      x.hero[0] +
      '"><a class="back vb" href="#home">&larr; Back to Home</a><div class="wrap"><div class="vtxt"><p class="vk">' +
      p.kick +
      "</p><h2>" +
      p.title +
      "</h2><p>" +
      p.intro +
      '</p></div><div class="vill">' +
      vi(x.hero[1], "l") +
      "</div></div></section>";
    var w =
      '<section class="vsec"><div class="wrap"><p class="vk">Why it matters</p><h2>' +
      x.wh +
      "</h2>";
    if (x.wt === "nl")
      w +=
        '<div class="nl">' +
        x.why
          .map(function (i, k) {
            return (
              '<div class="wi"><div class="n">0' +
              (k + 1) +
              "</div><div><h3>" +
              i[0] +
              "</h3><p>" +
              i[1] +
              "</p></div></div>"
            );
          })
          .join("") +
        "</div>";
    if (x.wt === "g2")
      w +=
        '<div class="g2">' +
        x.why
          .map(function (i) {
            return (
              '<div class="c">' +
              vi(i[2], "s") +
              "<div><h3>" +
              i[0] +
              "</h3><p>" +
              i[1] +
              "</p></div></div>"
            );
          })
          .join("") +
        "</div>";
    if (x.wt === "st")
      w +=
        '<p class="st">' +
        x.q +
        '</p><div class="pl">' +
        x.why
          .map(function (i) {
            return "<div><h3>" + i[0] + "</h3><p>" + i[1] + "</p></div>";
          })
          .join("") +
        "</div>";
    if (x.wt === "c3")
      w +=
        '<div class="c3">' +
        x.why
          .map(function (i) {
            return (
              "<div>" +
              vi(i[2], "m") +
              "<h3>" +
              i[0] +
              "</h3><p>" +
              i[1] +
              "</p></div>"
            );
          })
          .join("") +
        "</div>";
    if (x.wt === "sp")
      w +=
        '<div class="sp">' +
        x.why
          .map(function (i, k) {
            return (
              '<div><div class="sn">' +
              (k + 1) +
              "</div><h3>" +
              i[0] +
              "</h3><p>" +
              i[1] +
              "</p></div>"
            );
          })
          .join("") +
        "</div>";
    w += "</div></section>";
    var f =
      '<section class="vsec"><div class="wrap"><p class="vk">Did you know?</p><h2>' +
      x.fk +
      '</h2><div class="' +
      x.fh +
      '">' +
      p.stats
        .map(function (s, k) {
          var c = cell(s, x.ov && x.ov[k]),
            ic = vi(x.ic[k], "m");
          if (x.fh === "zz")
            return '<div class="r">' + ic + "<div>" + c + "</div></div>";
          if (x.fh === "fb") {
            var b = x.badges[k];
            return (
              '<div class="r">' +
              ic +
              "<div>" +
              c +
              '</div><span class="bd" style="background:' +
              b[1] +
              ";color:" +
              b[2] +
              '">' +
              b[0] +
              "</span></div>"
            );
          }
          return '<div class="f">' + ic + c + "</div>";
        })
        .join("") +
      "</div></div></section>";
    var t =
      '<section class="vsec"><div class="wrap" style="max-width:780px"><div class="note"><h4>Good to know</h4><p>' +
      cl(p.limits) +
      '</p></div><p class="fine tc">General information, not medical advice or a diagnosis.</p><div class="tc"><a class="btn" href="#contact">CONTACT US</a></div></div></section>';
    m.innerHTML = h + w + f + t;
  });
})();

(function () {
  var vi = window.__vi;
  Object.assign(window.__IC, {
    pin: '<path d="M32 56S14 40 14 26a18 18 0 0 1 36 0c0 14-18 30-18 30z"/><circle cx="32" cy="26" r="6"/>',
    card: '<rect x="8" y="16" width="48" height="32" rx="5"/><path d="M8 26h48M16 40h12"/>',
    cal: '<rect x="10" y="14" width="44" height="40" rx="5"/><path d="M10 26h44M22 8v10M42 8v10"/>',
    play: '<rect x="8" y="14" width="48" height="36" rx="5"/><path d="M27 24l14 8-14 8z"/>',
    ask: '<circle cx="32" cy="32" r="22"/><path d="M25 26c0-4 3-7 7-7s7 3 7 7c0 5-7 5-7 11M32 44v1"/>',
    pen: '<path d="M12 52l4-14L42 12l10 10-26 26z"/><path d="M36 18l10 10"/>',
  });
  function ico(n) {
    return (
      '<svg viewBox="0 0 64 64" aria-hidden="true">' + window.__IC[n] + "</svg>"
    );
  }
  function hero(p) {
    return (
      '<section class="vhero ' +
      p.h +
      '"><a class="back vb" href="#home">&larr; Back to Home</a><div class="wrap"><div class="vtxt"><p class="vk">' +
      p.k +
      "</p><h2>" +
      p.t +
      "</h2><p>" +
      p.i +
      '</p></div><div class="vill">' +
      vi(p.ic, "l") +
      "</div></div></section>"
    );
  }
  function sec(h, b, w) {
    return (
      '<section class="vsec"><div class="wrap"' +
      (w ? ' style="max-width:' + w + 'px"' : "") +
      ">" +
      (h ? "<h2>" + h + "</h2>" : "") +
      b +
      "</div></section>"
    );
  }
  var CTA =
    '<div class="cta"><a class="btn" href="#contact">CONTACT US</a><a class="btn ghost" href="#free-check">Free Mood Check-In</a></div>';
  var POSTS = [
    [
      "Mental Health",
      "Five signs it may be time to talk to someone",
      "Feeling low, anxious, or worn out for a while? Here are common signs that support could help.",
      [
        "Everyone has hard days. When difficult feelings stay for weeks, talking to a professional can help.",
        "Common signs include feeling down or hopeless, losing interest in things you usually enjoy, feeling anxious or on edge, having trouble sleeping or concentrating, and pulling away from family and friends.",
        'These signs do not mean something is wrong with you. They are signals that you may need support. You can try our <a href="#free-check">Free Mood Check-In</a> or contact us. If you are having thoughts of hurting yourself, please call 911 or the NCMH Crisis Hotline at 1553 right away.',
      ],
    ],
    [
      "Relationships",
      "Can couples therapy really help? What research says",
      "A large review of 58 studies looked at what happens to couples after therapy.",
      [
        "A 2020 meta-analysis combined 58 studies covering 2,092 couples. It found that couple therapy had large effects on relationship satisfaction, communication, and emotional closeness.",
        "Couples placed on a waitlist did not improve significantly, while couples who received therapy did. Couples who started with more distress tended to gain the most.",
        'These results are averages and cannot promise the outcome for any one couple, but they show that structured therapy can make a real difference. Learn more on our <a href="#counseling-guidance">Marital Therapy</a> page.',
      ],
    ],
    [
      "Wellbeing",
      "Mental health is more than the absence of illness",
      "The four mental health states: flourishing, struggling, languishing, and floundering.",
      [
        "Our approach is guided by Keyes’ (2002) Dual-Continua Model, which says that mental wellbeing and mental illness are separate but related dimensions.",
        "A person can live with a mental health condition and still have positive wellbeing, or have poor wellbeing without a diagnosed illness. The four states are flourishing, struggling, languishing, and floundering.",
        'This is why counseling is not only for moments of crisis. It can also help you build wellbeing. See the full framework on our <a href="#counseling-guidance">Counseling &amp; Guidance</a> page.',
      ],
    ],
    [
      "Wellness",
      "Acupuncture and stress: what we know so far",
      "Promising, but still limited. An honest look at the research.",
      [
        "Researchers have studied acupuncture as a non-drug way to ease anxiety. A 2023 review of 37 randomized trials of electroacupuncture concluded it may relieve anxiety, and a 2026 meta-analysis found that manual acupuncture reduced anxiety more than sham acupuncture.",
        "However, an overview of earlier reviews rated their methodological quality as critically low, and results varied widely between studies.",
        'For this reason, acupuncture is best seen as a supportive wellness option alongside counseling, not a replacement for it. See our <a href="#healing-wellness">Acupuncture</a> page for details.',
      ],
    ],
  ];
  var SFAQ = [
    [
      "What services does COMPASS offer?",
      "COMPASS offers guidance and counseling, marital therapy, family counseling, psychological trauma therapy, acupuncture for stress relief, and personal and emotional development support.",
    ],
    [
      "Are services available online?",
      "Yes. Services are available in-clinic and online.",
    ],
    [
      "How do I know which service is right for me?",
      'If you are not sure, our <a href="#free-check">Free Mood Check-In</a> can help you reflect on how you have been feeling. You can also <a href="#contact">contact us</a> to ask where to begin.',
    ],
    [
      "Who can join marital therapy and family counseling?",
      "Marital therapy is for couples who want to work on their relationship. Family counseling is for family members who want to improve communication and connection.",
    ],
    [
      "Is trauma therapy only for people with PTSD?",
      "No. Trauma therapy supports people dealing with the emotional effects of distressing experiences. Not everyone who experiences trauma develops PTSD, and a diagnosis can only be made by a qualified clinician.",
    ],
    [
      "Does acupuncture replace counseling?",
      "No. At COMPASS, acupuncture is a wellness service for stress relief. Research on acupuncture for anxiety is promising but still limited, so it is best seen as a supportive option alongside counseling.",
    ],
    [
      "Can students and young adults get support?",
      "Yes. We offer personal guidance, emotional and behavioral support, and personal development and wellbeing support for students and young adults.",
    ],
    [
      "Is what I share confidential?",
      "Confidential and ethical care is part of how COMPASS works. Please ask your counselor to explain how confidentiality works at your first session.",
    ],
  ];
  var CFAQ = [
    [
      "How do I book a session?",
      'Please see our <a href="#booking-guide">Booking Guide</a>, or reach out through our <a href="#contact">Contact page</a>.',
    ],
    [
      "What are your office hours?",
      "Monday to Friday [8:00 AM – 5:00 PM], Saturday by appointment, and closed on Sundays and holidays.",
    ],
    [
      "How can I pay?",
      'You can find the available options on our <a href="#payment-channels">Payment Channels</a> page.',
    ],
    [
      "Where is the clinic?",
      'See <a href="#clinic-directions">Directions to the Clinic</a>. Online sessions are also available.',
    ],
    [
      "What happens in the first session?",
      "Every counselor works a little differently. In general, a first session is a chance to share what brings you in, ask questions, and talk about what you hope to get from support.",
    ],
    [
      "How long is a session and how much does it cost?",
      "[Session length and rates to be added.]",
    ],
    [
      "Can I reschedule or cancel?",
      "[Reschedule and cancellation policy to be added.]",
    ],
    [
      "What if I am in crisis?",
      "COMPASS’s regular services are not an emergency service. If you are in immediate danger, call 911. You can also call the NCMH Crisis Hotline at 1553 (toll-free from a landline).",
    ],
  ];
  function faq(a) {
    return (
      '<div class="acc">' +
      a
        .map(function (q) {
          return (
            "<details><summary>" +
            q[0] +
            '</summary><div class="ans">' +
            q[1] +
            "</div></details>"
          );
        })
        .join("") +
      "</div>" +
      CTA
    );
  }
  var PG = [
    {
      id: "wellness-blog",
      ac: "#14532d",
      bg: "rgba(20,83,45,.10)",
      h: "center",
      ic: "pen",
      k: "Wellness Blog",
      t: "Insights for your wellbeing.",
      i: "Short, research-based reads on relationships, emotions, and everyday wellbeing from the COMPASS team.",
      body: function () {
        return sec(
          "Latest from our wellness blog",
          '<div class="bl">' +
            POSTS.map(function (p) {
              return (
                '<details class="bc"><summary><div class="bimg">' +
                ico("pen") +
                '</div><div class="bsum"><span class="tag">' +
                p[0] +
                "</span><h3>" +
                p[1] +
                "</h3><p>" +
                p[2] +
                '</p><p class="rm">Read more</p></div></summary><div class="bt">' +
                p[3]
                  .map(function (t) {
                    return "<p>" + t + "</p>";
                  })
                  .join("") +
                "</div></details>"
              );
            }).join("") +
            "</div>",
        );
      },
    },
    {
      id: "media-features",
      ac: "#8a3ffc",
      bg: "rgba(138,63,252,.12)",
      h: "split",
      ic: "play",
      k: "Media Features",
      t: "COMPASS in the spotlight.",
      i: "Watch and read featured videos and articles about our work and our team.",
      body: function () {
        var c = "";
        for (var n = 1; n <= 3; n++)
          c +=
            '<div class="f"><div class="vi m" style="width:100%;border-radius:16px;height:150px;margin:0 0 16px">' +
            ico("play") +
            "</div><h3>[Feature title " +
            n +
            "]</h3><p>[Outlet or channel] · [Date]</p></div>";
        return sec(
          "Videos &amp; articles featuring COMPASS",
          '<div class="fc">' + c + "</div>",
        );
      },
    },
    {
      id: "payment-channels",
      ac: "#1b9e4b",
      bg: "rgba(27,158,75,.13)",
      h: "split rev",
      ic: "card",
      k: "Payment Channels",
      t: "Simple, convenient ways to pay.",
      i: "At COMPASS, we aim to make the administrative side of care as simple as possible. This page lists our accepted payment channels so you can focus on your wellbeing. If you have questions about payments, our team is here to help.",
      body: function () {
        var A = [
          [
            "Online Banking and Over-the-Counter Deposit",
            "You may pay through online banking or by depositing over the counter at the bank.<br><b>Bank:</b> [Bank name]<br><b>Account name:</b> [Account name]<br><b>Account number:</b> [Account number]<br>Please keep your confirmation or deposit slip.",
          ],
          [
            "Maya (formerly PayMaya)",
            "Pay using Maya.<br><b>Account name:</b> [Account name]<br><b>Number or QR code:</b> [Mobile number / QR]",
          ],
          [
            "PayMongo (online payment platform)",
            "Pay securely online through our PayMongo payment link.<br>[Payment link or instructions]",
          ],
          [
            "Credit Card Installment",
            "Installment options may be available with participating credit cards.<br>[Participating banks, terms, and how to request]",
          ],
        ];
        return (
          sec(
            "Accepted Payment Methods",
            '<div class="acc">' +
              A.map(function (q) {
                return (
                  "<details><summary>" +
                  q[0] +
                  '</summary><div class="ans">' +
                  q[1] +
                  "</div></details>"
                );
              }).join("") +
              "</div>",
          ) +
          sec(
            "Important Reminders",
            '<ul class="rem"><li>Please pay only through official COMPASS channels and accounts.</li><li>Avoid sending payments to personal accounts.</li><li>Keep a copy of your payment confirmation, receipt, or deposit slip.</li><li>Your payment information is handled with confidentiality.</li><li>For questions about payment methods, confirmation, or special arrangements, our administrative team will gladly help. Email [finance email] or call or message us at [phone number].</li></ul>' +
              CTA,
          )
        );
      },
    },
    {
      id: "booking-guide",
      ac: "#f08a00",
      bg: "rgba(255,159,28,.16)",
      h: "center",
      ic: "cal",
      k: "Booking Guide",
      t: "How to book your session.",
      i: "Getting started takes just a few steps.",
      body: function () {
        var s = [
          [
            "Choose a service",
            "Browse our services, or take the Free Mood Check-In if you are not sure where to begin.",
          ],
          [
            "Send an inquiry",
            "Reach us at [phone number / email], or visit our Contact page.",
          ],
          [
            "Confirm your schedule",
            "Office hours are Monday to Friday [8:00 AM – 5:00 PM], Saturday by appointment, and closed on Sundays and holidays.",
          ],
          [
            "Attend your session",
            "Sessions are available in-clinic and online.",
          ],
        ];
        return sec(
          "Four simple steps",
          '<div class="sp four">' +
            s
              .map(function (x, k) {
                return (
                  '<div><div class="sn">' +
                  (k + 1) +
                  "</div><h3>" +
                  x[0] +
                  "</h3><p>" +
                  x[1] +
                  "</p></div>"
                );
              })
              .join("") +
            "</div>" +
            CTA,
        );
      },
    },
    {
      id: "clinic-directions",
      ac: "#e0454b",
      bg: "rgba(224,69,75,.13)",
      h: "split",
      ic: "pin",
      k: "Directions to the Clinic",
      t: "Find us easily.",
      i: "Visit us at the clinic, or join online. Here is how to reach us.",
      body: function () {
        return sec(
          "Getting here",
          '<div class="dg"><div class="dl"><h3>Address</h3><p>[Clinic address]</p><h3>Landmarks</h3><p>[Nearby landmark]</p><h3>By public transport</h3><p>[Directions]</p><h3>By car</h3><p>[Directions and parking]</p><h3>Office hours</h3><p>Monday – Friday: [8:00 AM – 5:00 PM]<br>Saturday: [By Appointment]<br>Sunday &amp; Holidays: Closed</p></div><div class="mapbox" role="img" aria-label="Map placeholder">Map here</div></div><div class="cta"><a class="btn" href="#contact">CONTACT US</a></div>',
        );
      },
    },
    {
      id: "service-faqs",
      ac: "#e0a800",
      bg: "rgba(224,168,0,.16)",
      h: "center",
      ic: "ask",
      k: "Service FAQs",
      t: "Questions about our services.",
      i: "Answers to common questions about counseling, therapy, and wellness services.",
      body: function () {
        return sec("", faq(SFAQ));
      },
    },
    {
      id: "client-faqs",
      ac: "#1b9e4b",
      bg: "rgba(27,158,75,.13)",
      h: "split rev",
      ic: "ask",
      k: "Client FAQs",
      t: "Before your first visit.",
      i: "Practical answers about booking, payment, schedules, and what to expect.",
      body: function () {
        return sec("", faq(CFAQ));
      },
    },
  ];
  PG.forEach(function (p) {
    var m = document.getElementById(p.id);
    if (!m) return;
    m.style.setProperty("--ac", p.ac);
    m.style.setProperty("--bgc", p.bg);
    m.innerHTML = hero(p) + p.body();
  });
})();

(function () {
  var $ = function (i) {
    return document.getElementById(i);
  };
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  }
  var SV = {
    gc: [
      "Guidance & Counseling",
      "Support for personal growth, understanding, and wellbeing.",
    ],
    mt: [
      "Marital Therapy",
      "Strengthening relationships through communication and understanding.",
    ],
    fc: [
      "Family Counseling",
      "Creating healthier connections within the family.",
    ],
    pt: [
      "Psychological Trauma Therapy",
      "Supporting healing, resilience, and emotional recovery.",
    ],
    ac: [
      "Acupuncture for Stress Relief",
      "A supportive approach to relaxation and stress management.",
    ],
    pd: [
      "Personal & Emotional Development",
      "Discover your strengths and find direction.",
    ],
  };
  var PRICE = "\u20b1[Price]";
  var BIO =
    "[Add a short bio here: education, years of experience, approach to counseling, and who this counselor works best with.]";
  var CO = [
    {
      n: "[Counselor Name 1]",
      t: "[Professional title]",
      sp: ["gc", "pd"],
      c: ["#14532d", "#4f9a68"],
    },
    {
      n: "[Counselor Name 2]",
      t: "[Professional title]",
      sp: ["mt", "fc"],
      c: ["#1b9e4b", "#5fd08a"],
    },
    {
      n: "[Counselor Name 3]",
      t: "[Professional title]",
      sp: ["pt", "gc"],
      c: ["#f08a00", "#ffc266"],
    },
    {
      n: "[Counselor Name 4]",
      t: "[Professional title]",
      sp: ["ac"],
      c: ["#e0454b", "#ff8a8e"],
    },
    {
      n: "[Counselor Name 5]",
      t: "[Professional title]",
      sp: ["fc", "pd"],
      c: ["#8a3ffc", "#b98bff"],
    },
    {
      n: "[Counselor Name 6]",
      t: "[Professional title]",
      sp: ["mt", "pt"],
      c: ["#e0a800", "#ffd24d"],
    },
  ];
  var sel = { c: -1, s: "" },
    filter = "",
    FORM = $("bk3").innerHTML,
    person = window.__IC.person;
  function pr(c, s) {
    var p = CO[c].pr && CO[c].pr[s];
    return p || PRICE;
  }
  function av(i) {
    var k = CO[i];
    return (
      '<div class="av" style="--c1:' +
      k.c[0] +
      ";--c2:" +
      k.c[1] +
      '"><svg viewBox="0 0 64 64" aria-hidden="true">' +
      person +
      "</svg></div>"
    );
  }
  function tags(k) {
    return k.sp
      .map(function (s) {
        return '<span class="tg">' + esc(SV[s][0]) + "</span>";
      })
      .join("");
  }
  function chips() {
    var h =
      '<button type="button" class="chip' +
      (filter ? "" : " on") +
      '" data-f="">All</button>';
    Object.keys(SV).forEach(function (s) {
      h +=
        '<button type="button" class="chip' +
        (filter === s ? " on" : "") +
        '" data-f="' +
        s +
        '">' +
        esc(SV[s][0]) +
        "</button>";
    });
    $("chips").innerHTML = h;
  }
  function grid() {
    var h = "";
    CO.forEach(function (k, i) {
      if (filter && k.sp.indexOf(filter) < 0) return;
      h +=
        '<div class="cc' +
        (sel.c === i ? " sel" : "") +
        '"><div class="cc-top">' +
        av(i) +
        "<div><h4>" +
        esc(k.n) +
        '</h4><p class="tt">' +
        esc(k.t) +
        '</p></div></div><div class="tags">' +
        tags(k) +
        '</div><div class="cc-act"><button type="button" class="b-prof" data-p="' +
        i +
        '">View profile</button><button type="button" class="b-sel" data-c="' +
        i +
        '">' +
        (sel.c === i ? "Selected" : "Select") +
        "</button></div></div>";
    });
    $("cgrid").innerHTML =
      h || '<div class="empty2">No counselor found for this filter.</div>';
  }
  function svs() {
    var b = $("svlist");
    if (sel.c < 0) {
      b.innerHTML =
        '<div class="empty2">Please choose a counselor first. The services you can book depend on their specializations.</div>';
      return;
    }
    var k = CO[sel.c],
      h =
        '<p class="sub">Booking with <b>' +
        esc(k.n) +
        "</b>. These are the services within their specializations.</p>";
    k.sp.forEach(function (s) {
      h +=
        '<button type="button" class="svo' +
        (sel.s === s ? " sel" : "") +
        '" data-s="' +
        s +
        '"><span class="rd"></span><span class="tx"><b>' +
        esc(SV[s][0]) +
        "</b><small>" +
        esc(SV[s][1]) +
        '</small></span><span class="pr">' +
        esc(pr(sel.c, s)) +
        "</span></button>";
    });
    b.innerHTML = h;
  }
  function sum() {
    var k = sel.c >= 0 ? CO[sel.c] : null,
      m = document.querySelector("input[name=mode]:checked");
    $("s-co").textContent = k ? k.n : "Not selected yet";
    $("s-sv").textContent = sel.s ? SV[sel.s][0] : "Not selected yet";
    $("s-pr").textContent = k && sel.s ? pr(sel.c, sel.s) : "\u2014";
    $("s-md").textContent = m ? m.value : "In-clinic";
    document.querySelector('[data-st="2"]').classList.toggle("on", !!k);
    document.querySelector('[data-st="3"]').classList.toggle("on", !!sel.s);
  }
  function all() {
    chips();
    grid();
    svs();
    sum();
  }
  function pick(i) {
    sel.c = i;
    if (sel.s && CO[i].sp.indexOf(sel.s) < 0) sel.s = "";
    all();
    if (!sel.s) $("bk2").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function openP(i) {
    var k = CO[i],
      d = $("prof");
    d.innerHTML =
      '<button type="button" class="pf-x" aria-label="Close" data-x="1">\u2715</button><div class="pf-h">' +
      av(i) +
      "<div><h3>" +
      esc(k.n) +
      '</h3><p class="tt" style="margin:4px 0 0">' +
      esc(k.t) +
      '</p></div></div><div class="pf-b"><h5>Specializations</h5><div class="tags">' +
      tags(k) +
      "</div><h5>About</h5><p>" +
      esc(k.bio || BIO) +
      "</p><h5>Services &amp; rates</h5>" +
      k.sp
        .map(function (s) {
          return (
            '<div class="pf-sv"><span>' +
            esc(SV[s][0]) +
            "</span><span>" +
            esc(pr(i, s)) +
            "</span></div>"
          );
        })
        .join("") +
      '</div><div class="pf-f"><button type="button" class="btn" data-c2="' +
      i +
      '">BOOK WITH THIS COUNSELOR</button><button type="button" class="btn ghost" data-x="1">Close</button></div>';
    d.showModal();
  }
  function initForm() {
    var d = new Date(),
      m = ("0" + (d.getMonth() + 1)).slice(-2),
      dd = ("0" + d.getDate()).slice(-2);
    $("bk-date").min = d.getFullYear() + "-" + m + "-" + dd;
  }
  function submit() {
    var n = $("bk-name").value.trim(),
      em = $("bk-email").value.trim(),
      ph = $("bk-phone").value.trim(),
      er = $("bk-err");
    if (sel.c < 0 || !sel.s) {
      er.textContent = "Please choose a counselor and a service first.";
      return;
    }
    if (!n) {
      er.textContent = "Please enter your full name.";
      return;
    }
    if (!em && !ph) {
      er.textContent =
        "Please enter an email or phone number so we can reach you.";
      return;
    }
    if (em && !/^\S+@\S+\.\S+$/.test(em)) {
      er.textContent = "Please enter a valid email address.";
      return;
    }
    if (!$("bk-agree").checked) {
      er.textContent = "Please agree to be contacted about your request.";
      return;
    }
    var k = CO[sel.c],
      d = $("bk-date").value,
      t = $("bk-time").value,
      m = document.querySelector("input[name=mode]:checked").value;
    $("bk3").innerHTML =
      '<div class="thanks2" role="status"><div class="ok">\u2713</div><h3>Thank you, ' +
      esc(n) +
      "!</h3><p>Here is a summary of your booking request. Our team will reach out to confirm your schedule.</p><dl><dt>Counselor</dt><dd>" +
      esc(k.n) +
      "</dd><dt>Service</dt><dd>" +
      esc(SV[sel.s][0]) +
      "</dd><dt>Rate</dt><dd>" +
      esc(pr(sel.c, sel.s)) +
      "</dd><dt>Session type</dt><dd>" +
      esc(m) +
      "</dd><dt>Preferred schedule</dt><dd>" +
      esc((d || "Any date") + (t ? " at " + t : "")) +
      '</dd></dl><button type="button" class="btn ghost" id="bk-again">Make another request</button></div>';
    $("bk3").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function again() {
    sel = { c: -1, s: "" };
    filter = "";
    $("bk3").innerHTML = FORM;
    initForm();
    all();
    $("bk1").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  $("contact").addEventListener("click", function (e) {
    var t = e.target.closest("button");
    if (!t) return;
    if (t.dataset.d) {
      filter = t.dataset.d;
      chips();
      grid();
      $("bk1").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (t.dataset.go) {
      $(t.dataset.go).scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (t.classList.contains("chip")) {
      filter = t.dataset.f;
      chips();
      grid();
      return;
    }
    if (t.dataset.p !== undefined) {
      openP(+t.dataset.p);
      return;
    }
    if (t.dataset.c !== undefined) {
      pick(+t.dataset.c);
      return;
    }
    if (t.dataset.c2 !== undefined) {
      $("prof").close();
      pick(+t.dataset.c2);
      return;
    }
    if (t.dataset.x) {
      $("prof").close();
      return;
    }
    if (t.classList.contains("svo")) {
      sel.s = t.dataset.s;
      svs();
      sum();
      $("bk3").scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (t.id === "bk-send") {
      submit();
      return;
    }
    if (t.id === "bk-again") {
      again();
    }
  });
  $("prof").addEventListener("click", function (e) {
    if (e.target === $("prof")) $("prof").close();
  });
  $("contact").addEventListener("change", function (e) {
    if (e.target.name === "mode") sum();
  });
  initForm();
  all();
})();

(function () {
  var els = document.querySelectorAll(".hm-st b"),
    rm = window.matchMedia("(prefers-reduced-motion:reduce)").matches;
  function run(el) {
    var n = +el.dataset.n;
    if (rm) {
      el.textContent = n;
      return;
    }
    el.classList.add("counting");
    var s = null;
    function step(t) {
      if (!s) s = t;
      var p = Math.min((t - s) / 1500, 1);
      el.textContent = Math.round(n * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
      else {
        el.classList.remove("counting");
        el.classList.add("counted");
      }
    }
    requestAnimationFrame(step);
  }
  if (!("IntersectionObserver" in window)) {
    els.forEach(function (e) {
      e.textContent = e.dataset.n;
    });
    return;
  }
  var io = new IntersectionObserver(
    function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) {
          io.unobserve(en.target);
          run(en.target);
        }
      });
    },
    { threshold: 0.6 },
  );
  els.forEach(function (e) {
    io.observe(e);
  });
})();

(function () {
  var p = document.getElementById("prog");
  function u() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    p.style.transform =
      "scaleX(" + (h > 0 ? Math.min(window.scrollY / h, 1) : 0) + ")";
  }
  window.addEventListener("scroll", u, { passive: true });
  window.addEventListener("hashchange", function () {
    setTimeout(u, 60);
  });
  u();
})();

(function () {
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(pointer: fine)");
  var hero = document.querySelector(".hero");
  var image = document.querySelector(".hero-visual img");
  var frame = 0;
  var scheduled = false;

  function update() {
    if (!hero || !image) return;
    var rect = hero.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) {
      scheduled = false;
      return;
    }
    var progress = Math.max(-1, Math.min(1,
      (window.innerHeight * 0.5 - rect.top) / window.innerHeight
    ));
    image.style.transform = "translate3d(0," + (progress * -8).toFixed(2) + "px,0)";
    scheduled = false;
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    frame = window.requestAnimationFrame(update);
  }

  function sync() {
    window.removeEventListener("scroll", schedule);
    if (!motion.matches && finePointer.matches) {
      window.addEventListener("scroll", schedule, { passive: true });
      schedule();
    } else if (image) {
      image.style.transform = "";
    }
  }

  sync();
  motion.addEventListener
    ? motion.addEventListener("change", sync)
    : motion.addListener(sync);
  finePointer.addEventListener
    ? finePointer.addEventListener("change", sync)
    : finePointer.addListener(sync);
})();

(function () {
  var motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(pointer: fine)");
  var cards = document.querySelectorAll(
    "#what .what-service-card, .hm-nc",
  );
  cards.forEach(function (card, index) {
    card.style.setProperty("--motion-index", String(index % 6));
  });

  function reset(card) {
    card.style.transform = "";
  }

  function attach(card) {
    if (card.dataset.tiltAttached === "true") return;
    card.dataset.tiltAttached = "true";
    var frame = 0;

    card.addEventListener("pointermove", function (event) {
      if (motion.matches || !finePointer.matches) return;
      var rect = card.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;

      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(function () {
        card.style.transform =
          "perspective(900px) rotateX(" +
          (-y * 3).toFixed(2) +
          "deg) rotateY(" +
          (x * 3).toFixed(2) +
          "deg) translateY(-2px)";
      });
    });

    card.addEventListener("pointerleave", function () {
      window.cancelAnimationFrame(frame);
      reset(card);
    });
  }

  function sync() {
    cards.forEach(function (card) {
      reset(card);
      if (!motion.matches && finePointer.matches) attach(card);
    });
  }

  sync();
  motion.addEventListener
    ? motion.addEventListener("change", sync)
    : motion.addListener(sync);
})();

(function () {
  var Q = [
    "I have felt down, sad, or hopeless.",
    "I have lost interest or enjoyment in things I usually like to do.",
    "I have felt nervous, anxious, or on edge.",
    "I have not been able to stop or control my worrying.",
    "I have had trouble sleeping, or I have been sleeping too much.",
    "I have felt tired or low on energy.",
    "I have found it hard to concentrate or make decisions.",
    "I have felt irritable, angry, or overwhelmed by small things.",
    "I have felt distant from, or have been avoiding, family and friends.",
    "I have had thoughts that I would be better off dead, or of hurting myself.",
  ];
  var O = [
    "Not at all",
    "Several days",
    "More than half the days",
    "Nearly every day",
  ];
  var ans = [],
    i = 0;
  function g(id) {
    return document.getElementById(id);
  }
  var intro = g("qz-intro"),
    qs = g("qz-q"),
    res = g("qz-res");
  function show(s) {
    [intro, qs, res].forEach(function (x) {
      x.hidden = x !== s;
    });
    var t = document.querySelector("#free-check .qz");
    if (t) t.scrollIntoView({ block: "start" });
  }
  function renderQ() {
    g("qz-n").textContent = "Question " + (i + 1) + " of " + Q.length;
    g("qz-bar").style.width = (i / Q.length) * 100 + "%";
    g("qz-t").textContent = Q[i];
    var box = g("qz-o");
    box.innerHTML = "";
    O.forEach(function (label, v) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "opt" + (ans[i] === v ? " sel" : "");
      b.textContent = label;
      b.addEventListener("click", function () {
        ans[i] = v;
        if (i < Q.length - 1) {
          i++;
          renderQ();
        } else {
          finish();
        }
      });
      box.appendChild(b);
    });
    g("qz-back").hidden = i === 0;
  }
  var HOT =
    '<ul><li><b>NCMH Crisis Hotline:</b> <a href="tel:1553">1553</a> (toll-free from a landline), <a href="tel:09190571553">0919-057-1553</a> (Smart/TNT), <a href="tel:09178998727">0917-899-8727</a> (Globe/TM)</li><li><b>Hopeline Philippines:</b> <a href="tel:09175584673">0917-558-4673</a>, <a href="tel:0288044673">(02) 8804-4673</a>, or 2919 (Globe/TM)</li><li><b>Emergency:</b> <a href="tel:911">911</a></li></ul><p class="fine" style="margin:0">Please confirm hours and availability when you call.</p>';
  var MSG = [
    [
      "You seem to be coping okay right now",
      "Your answers suggest that, for the most part, things feel manageable at the moment. Keep doing what supports you, like rest, movement, and time with people you trust. If things change, you can take this check-in again or talk to someone.",
    ],
    [
      "Some things seem to be weighing on you",
      "Your answers suggest you have been under some strain lately. This is common, and you do not have to carry it alone. Talking with a counselor can help you sort through what you are feeling and find ways to cope. Consider reaching out to us.",
    ],
    [
      "Talking to a professional could really help",
      "Your answers suggest that a lot has been weighing on you. We encourage you to reach out to a counselor or mental health professional soon. Taking this step takes courage, and support is available.",
    ],
  ];
  function finish() {
    var total = ans.reduce(function (a, b) {
        return a + b;
      }, 0),
      self = ans[9] > 0,
      lvl = 2;
    if (!self) {
      lvl = total <= 7 ? 0 : total <= 15 ? 1 : 2;
    }
    g("qz-bar").style.width = "100%";
    var h =
      "<h3>" +
      MSG[lvl][0] +
      '</h3><p class="score">Your score: ' +
      total +
      " out of 30</p>";
    if (self) {
      h +=
        '<div class="crisis" role="alert"><h4>You are not alone</h4><p>You said you have had thoughts of death or of hurting yourself. Please reach out to someone right now. You deserve support, and you do not have to go through this alone. If you are in immediate danger, call 911 or go to the nearest emergency room.</p>' +
        HOT +
        "</div>";
    }
    h += "<p>" + MSG[lvl][1] + "</p>";
    if (!self && lvl >= 1) {
      h +=
        '<div class="crisis"><h4>Need someone to talk to right away?</h4>' +
        HOT +
        "</div>";
    }
    h +=
      '<p class="fine">This check-in is not a diagnosis and does not replace professional advice.</p><div class="res-actions"><a class="btn" href="#contact">CONTACT US</a><button type="button" class="btn ghost" id="qz-retake">Take it again</button></div>';
    res.innerHTML = h;
    g("qz-retake").addEventListener("click", reset);
    show(res);
  }
  function reset() {
    ans = [];
    i = 0;
    show(intro);
  }
  g("qz-start").addEventListener("click", function () {
    ans = [];
    i = 0;
    renderQ();
    show(qs);
  });
  g("qz-back").addEventListener("click", function () {
    if (i > 0) {
      i--;
      renderQ();
    }
  });
  window.addEventListener("hashchange", function () {
    if (location.hash !== "#free-check") {
      ans = [];
      i = 0;
      intro.hidden = false;
      qs.hidden = true;
      res.hidden = true;
    }
  });
})();
