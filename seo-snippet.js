// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.johneglitisdesign.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.johneglitisdesign.com/","title_tag":"Building Designer South Coast | John Eglitis Design","meta_description":"Experienced building designer on the South Coast offering architectural design, development applications and environmental design across Shoalhaven, Eurobodalla, Bega and Queanbeyan."},{"page_url":"https://www.johneglitisdesign.com/home","title_tag":"Architectural Design Shoalhaven | John Eglitis Design","meta_description":"Architectural design and development applications in Shoalhaven. New homes, extensions and project management across Eurobodalla, Bega and Queanbeyan."},{"page_url":"https://www.johneglitisdesign.com/folio","title_tag":"Home Renovations Eurobodalla | John Eglitis Design","meta_description":"Portfolio of home renovations, extensions and development applications. Residential design and 3D concept models for clients in Eurobodalla, Bega and Shoalhaven."},{"page_url":"https://www.johneglitisdesign.com/design-concepts","title_tag":"Concept Designs Shoalhaven | John Eglitis Design","meta_description":"Concept designs and renderings for homes and commercial projects. Versatile architectural concepts and environmental design across the South Coast."},{"page_url":"https://www.johneglitisdesign.com/residential","title_tag":"Residential Design Bega | John Eglitis Design","meta_description":"Residential design, new homes and extensions from concept to development application and working drawings for clients across Bega, Shoalhaven and Eurobodalla."},{"page_url":"https://www.johneglitisdesign.com/contact","title_tag":"Contact Building Designer South Coast | John Eglitis Design","meta_description":"Contact John Eglitis Design for architectural design, development applications and project management across the South Coast, Eurobodalla, Bega and Queanbeyan."}],"keywords":["Building Designer South Coast","Architectural Design Shoalhaven","Commercial Projects Eurobodalla","Residential Design Bega","Home Extensions Queanbeyan","Concept Designs Shoalhaven","Development Applications South Coast","Home Renovations Eurobodalla","Project Management Bega","Environmental Design South Coast"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "John Eglitis Design",
  "url": "https://www.johneglitisdesign.com/",
  "logo": "https://static.wixstatic.com/media/0c62d8_935d8a0f4907460d995378fcaf724807%7Emv2.jpg/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/0c62d8_935d8a0f4907460d995378fcaf724807%7Emv2.jpg",
  "image": [
    "https://static.wixstatic.com/media/0c62d8_935d8a0f4907460d995378fcaf724807~mv2.jpg/v1/fill/w_132,h_128,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/0c62d8_935d8a0f4907460d995378fcaf724807~mv2.jpg",
    "https://static.wixstatic.com/media/0c62d8_9498e4ce38194bb4b9de8388247ce078~mv2.jpg/v1/fill/w_147,h_65,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/0c62d8_9498e4ce38194bb4b9de8388247ce078~mv2.jpg",
    "https://static.wixstatic.com/media/0c62d8_c579d2df6a5e4af3a2136a58ad493e28~mv2.jpg/v1/fill/w_147,h_66,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/0c62d8_c579d2df6a5e4af3a2136a58ad493e28~mv2.jpg"
  ],
  "description": "I have been designing new homes and commercial developments for over 20 years. From concept to all the requirements up to and including lodging the Development Application. Working with you and your budget to produce designs for new homes, extensions, subdivisions, dual occupancies, town house developments, decks, bush fire reports, and BASIX reports. I also supply project management for owner builders. I work in the Shoalhaven, Eurobodalla, Bega and Queanbeyan/Palerang Shires.",
  "telephone": "0418482341",
  "email": "johneglitisdesign@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "2 Hector McWilliam Drive",
    "addressLocality": "Tuross Head",
    "addressRegion": "NSW",
    "postalCode": "2537",
    "addressCountry": "AU"
  },
  "areaServed": [
    "Shoalhaven",
    "Eurobodalla",
    "Bega",
    "Queanbeyan/Palerang Shires"
  ],
  "service": [
    {
      "@type": "Service",
      "name": "Residential building design",
      "description": "Designs for new homes, extensions and small residential projects including working drawings and development applications."
    },
    {
      "@type": "Service",
      "name": "Commercial building design",
      "description": "Design for cafes, storage units, apartment buildings and shops; plans prepared and development applications submitted."
    },
    {
      "@type": "Service",
      "name": "Project management",
      "description": "Project management services for owner builders."
    },
    {
      "@type": "Service",
      "name": "Reports and compliance",
      "description": "Preparation of bush fire reports and BASIX reports."
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
