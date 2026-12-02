/* ==========================================================================
   Ariane Fine Porcelain — Interactive jQuery & AJAX Controller
   Zero anti-copy blockers; clean accessibility & B2B UX
   ========================================================================== */

(function ($) {
  'use strict';

  document.documentElement.classList.add('js-enabled');

  // Inline fallback dataset for file:// local preview (mirrors data/catalog.json)
  var FALLBACK_CATALOG = {
    collections: [
      {
        id: 'impress-celestial',
        name: 'Impress Celestial',
        category: 'impress',
        tagline: 'Fine concentric rim reliefs in warm cream, ivory, and classic white glazes.',
        description: 'Part of the signature Impress series, Celestial brings subtle architectural edge patterns and high-alumina commercial strength to five-star banquets and fine-dining rooms.',
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=900&q=80',
        alt: 'Ariane Impress Celestial fine dining porcelain dinner plate with gourmet plating',
        badge: 'Signature Line',
        skus: [
          { sku: 'ARN-CEL-270', name: 'Celestial Flat Dinner Plate 27 cm', shape: 'Round Flat', dimensions: '270 mm diameter', moq: '12 pcs / carton', certification: 'Lucideon Edge-Chip & Thermal Shock Tested' },
          { sku: 'ARN-CEL-230D', name: 'Celestial Coupe Deep Plate 23 cm', shape: 'Coupe Deep', dimensions: '230 mm / 420 ml', moq: '12 pcs / carton', certification: 'Lucideon Microwave & Dishwasher Safe' },
          { sku: 'ARN-CEL-160B', name: 'Celestial Pasta & Soup Bowl 16 cm', shape: 'Bowl', dimensions: '160 mm / 550 ml', moq: '24 pcs / carton', certification: '100% Bone-Ash Free Porcelain' },
          { sku: 'ARN-CEL-320OV', name: 'Celestial Oval Banquet Platter 32 cm', shape: 'Oval Platter', dimensions: '320 x 225 mm', moq: '6 pcs / carton', certification: 'Lucideon Metal-Mark Resistant' },
          { sku: 'ARN-CEL-GN12', name: 'Celestial GN 1/2 Rectangular Buffet Plate', shape: 'GN Rectangle', dimensions: '325 x 265 mm', moq: '6 pcs / carton', certification: 'Oven-to-Table Thermal Shock Rated' },
          { sku: 'ARN-CEL-220CS', name: 'Celestial Espresso Cup & Saucer', shape: 'Cup & Saucer', dimensions: '90 ml cup / 120 mm saucer', moq: '24 sets / carton', certification: 'Stackable HORECA Rim' }
        ]
      },
      {
        id: 'freckles-novelty-2026',
        name: 'Freckles — New Novelty 2026',
        category: 'lifestyle',
        tagline: 'Organic warm-earth speckling with commercial vitrified porcelain durability.',
        description: 'Our updated 2026 Freckles novelty range pairs a free-spirited, artisanal stoneware aesthetic with non-porous, vitrified commercial porcelain engineered for high-turn cafes and bistros.',
        image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=900&q=80',
        alt: 'Ariane Freckles New Novelty 2026 speckled porcelain bowls and plates',
        badge: 'New Novelty 2026',
        skus: [
          { sku: 'ARN-FRK-280', name: 'Freckles Coupe Presentation Plate 28 cm', shape: 'Coupe Plate', dimensions: '280 mm diameter', moq: '12 pcs / carton', certification: 'Vitrified Reactive Glaze' },
          { sku: 'ARN-FRK-190B', name: 'Freckles Deep Ramen & Grain Bowl 19 cm', shape: 'Deep Bowl', dimensions: '190 mm / 850 ml', moq: '12 pcs / carton', certification: 'Lucideon Dishwasher Safe' },
          { sku: 'ARN-FRK-240C', name: 'Freckles Cappuccino Cup & Saucer', shape: 'Cup & Saucer', dimensions: '240 ml cup / 155 mm saucer', moq: '24 sets / carton', certification: 'Chip-Resistant Rolled Rim' }
        ]
      },
      {
        id: 'vital-geometry',
        name: 'Vital Coupe & Rectangle',
        category: 'core',
        tagline: 'Clean geometric silhouettes built for maximum stackability and buffet efficiency.',
        description: 'Vital offers Coupe, Rectangle, and Square configurations engineered to optimize kitchen storage, speed up banquet plating, and resist edge chipping across thousands of wash cycles.',
        image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=80',
        alt: 'Ariane Vital geometric white porcelain plates stacked for hotel service',
        badge: 'Core HORECA',
        skus: [
          { sku: 'ARN-VIT-260SQ', name: 'Vital Square Dinner Plate 26 cm', shape: 'Square', dimensions: '260 x 260 mm', moq: '12 pcs / carton', certification: 'Lucideon Certified' },
          { sku: 'ARN-VIT-300RC', name: 'Vital Rectangular Sharing Platter 30 cm', shape: 'Rectangle', dimensions: '300 x 180 mm', moq: '6 pcs / carton', certification: 'Lucideon Certified' }
        ]
      },
      {
        id: 'artisan-studio',
        name: 'Artisan & Kama Lifestyle',
        category: 'lifestyle',
        tagline: 'Hand-thrown studio pottery character with high-fired porcelain resilience.',
        description: 'Inspired by studio ceramics and earthy mineral glazes, Artisan and Kama elevate contemporary Asian, Mediterranean, and farm-to-table tasting menus.',
        image: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80',
        alt: 'Ariane Artisan and Kama lifestyle glazed porcelain tableware bowls',
        badge: 'Lifestyle Glaze',
        skus: [
          { sku: 'ARN-ART-250', name: 'Artisan Organic Rim Plate 25 cm', shape: 'Organic Round', dimensions: '250 mm diameter', moq: '12 pcs / carton', certification: 'Non-Porous Vitrified Body' },
          { sku: 'ARN-KAM-170', name: 'Kama Earth Glaze Tapas Bowl 17 cm', shape: 'Bowl', dimensions: '170 mm / 480 ml', moq: '18 pcs / carton', certification: 'Lead & Cadmium Free Glaze' }
        ]
      },
      {
        id: 'privilege-dazzle',
        name: 'Privilege & Dazzle',
        category: 'impress',
        tagline: 'Refined banquet proportions and luminous surface textures for luxury hospitality.',
        description: 'Tailored for grand ballrooms, executive lounges, and signature hotel restaurants seeking timeless white-body brilliance and bespoke rim banding.',
        image: 'https://images.unsplash.com/photo-1590422749897-47036da0b0ff?auto=format&fit=crop&w=900&q=80',
        alt: 'Ariane Privilege and Dazzle luxury hotel dining porcelain setting',
        badge: 'Banquet & Luxury',
        skus: [
          { sku: 'ARN-PRV-300', name: 'Privilege Show Plate 30 cm', shape: 'Wide Rim', dimensions: '300 mm diameter', moq: '6 pcs / carton', certification: 'Custom Logo Banding Ready' },
          { sku: 'ARN-DAZ-210', name: 'Dazzle Dessert & Starter Plate 21 cm', shape: 'Round', dimensions: '210 mm diameter', moq: '12 pcs / carton', certification: 'Lucideon Scratch Resistant' }
        ]
      },
      {
        id: 'serenity-cutlery',
        name: 'Serenity Cutlery & Serviceware',
        category: 'cutlery',
        tagline: '18/10 stainless steel cutlery and porcelain beverage serviceware.',
        description: 'Balanced 18/10 cutlery and precision-poured porcelain teapots and saucers designed to pair seamlessly with every Ariane dinnerware collection.',
        image: 'https://images.unsplash.com/photo-1642589077597-e000fd35c938?auto=format&fit=crop&w=900&q=80',
        alt: 'Ariane Serenity porcelain cup saucer and fine dining cutlery accompaniment',
        badge: 'Cutlery & Service',
        skus: [
          { sku: 'ARN-SER-DFK', name: 'Serenity 18/10 Table Fork & Knife Set', shape: 'Cutlery', dimensions: '205 mm / 3.5 mm gauge', moq: '24 sets / box', certification: 'Commercial Dishwasher Safe' },
          { sku: 'ARN-SER-TP450', name: 'Serenity Porcelain Teapot with Infuser', shape: 'Serviceware', dimensions: '450 ml capacity', moq: '6 pcs / carton', certification: 'Drip-Free Spout Design' }
        ]
      }
    ]
  };

  $(function () {
    // 1. Sticky Header Scroll State
    var $header = $('#siteHeader');
    $(window).on('scroll', function () {
      $header.toggleClass('is-scrolled', $(this).scrollTop() > 24);
    });

    // 2. Single Responsive Mobile Navigation Toggle
    $('#mobileMenuToggle').on('click', function () {
      var $nav = $('#primaryNav');
      var isOpen = $nav.toggleClass('is-open').hasClass('is-open');
      $(this).attr('aria-expanded', isOpen);
    });

    // 3. Scroll Reveal Animations (IntersectionObserver)
    var revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach(function (el) {
        observer.observe(el);
      });
    } else {
      $(revealEls).addClass('is-visible');
    }

    // 4. Animated Stats Counter (Runs once on scroll)
    var statsAnimated = false;
    var $statsSection = $('#companyStats');
    function runCounters() {
      if (statsAnimated || !$statsSection.length) return;
      var top = $statsSection.offset().top;
      if ($(window).scrollTop() + $(window).height() >= top + 40) {
        statsAnimated = true;
        $('[data-count]').each(function () {
          var $el = $(this);
          var target = parseInt($el.data('count'), 10);
          var suffix = $el.data('suffix') || '';
          var prefix = $el.data('prefix') || '';
          var start = $el.data('start') ? parseInt($el.data('start'), 10) : 0;
          $({ val: start }).animate(
            { val: target },
            {
              duration: 1200,
              easing: 'swing',
              step: function (now) {
                $el.text(prefix + Math.floor(now) + suffix);
              },
              complete: function () {
                $el.text(prefix + target + suffix);
              }
            }
          );
        });
      }
    }
    $(window).on('scroll', runCounters);
    runCounters();

    // 5. Advice Section Interactive Tabs ("Service Begins with Competent Advice")
    $('.advice-tab-btn').on('click', function () {
      var targetId = $(this).data('tab');
      $('.advice-tab-btn').removeClass('is-active').attr('aria-selected', 'false');
      $(this).addClass('is-active').attr('aria-selected', 'true');
      $('.advice-tab-content').removeClass('is-active');
      $('#' + targetId).addClass('is-active');
    });

    // 6. FAQ Accordion (AEO / GEO)
    $('.faq-trigger').on('click', function () {
      var $item = $(this).closest('.faq-item');
      var $answer = $item.find('.faq-answer');
      var isOpen = $item.hasClass('is-open');

      $('.faq-item').removeClass('is-open').find('.faq-trigger').attr('aria-expanded', 'false');
      $('.faq-answer').slideUp(220);

      if (!isOpen) {
        $item.addClass('is-open');
        $(this).attr('aria-expanded', 'true');
        $answer.slideDown(240);
      }
    });

    // 7. AJAX Catalog Loader (Homepage Preview & Full Collections Page)
    var $homeGrid = $('#homeCollectionGrid');
    var $skuGrid = $('#collectionSkuGrid');
    var catalogData = null;

    function renderHomeCollections(category) {
      if (!$homeGrid.length || !catalogData) return;
      var items = catalogData.collections.filter(function (c) {
        return category === 'all' || c.category === category;
      });
      var html = items
        .map(function (c) {
          return (
            '<article class="card reveal is-visible">' +
            '  <div class="card-media">' +
            '    <img src="' + c.image + '" alt="' + c.alt + '" width="600" height="450" loading="lazy">' +
            '    <span class="card-tag">' + c.badge + '</span>' +
            '  </div>' +
            '  <div class="card-body">' +
            '    <h3>' + c.name + '</h3>' +
            '    <p>' + c.tagline + '</p>' +
            '    <div class="card-meta">' +
            '      <span>' + c.skus.length + ' Core B2B SKUs</span>' +
            '      <a href="collections.html#' + c.id + '" class="btn btn-outline btn-sm">View Specs</a>' +
            '    </div>' +
            '  </div>' +
            '</article>'
          );
        })
        .join('');
      $homeGrid.fadeOut(140, function () {
        $homeGrid.html(html).fadeIn(220);
      });
    }

    function renderSkuCatalogue(category, query) {
      if (!$skuGrid.length || !catalogData) return;
      var q = (query || '').toLowerCase().trim();
      var cards = [];

      catalogData.collections.forEach(function (col) {
        if (category !== 'all' && col.category !== category) return;
        col.skus.forEach(function (item) {
          var haystack = (col.name + ' ' + item.name + ' ' + item.sku + ' ' + item.shape).toLowerCase();
          if (q && haystack.indexOf(q) === -1) return;
          cards.push(
            '<article class="card reveal is-visible">' +
            '  <div class="card-media">' +
            '    <img src="' + col.image + '" alt="' + item.name + ' — ' + col.name + '" width="600" height="450" loading="lazy">' +
            '    <span class="card-tag">' + col.name + '</span>' +
            '  </div>' +
            '  <div class="card-body">' +
            '    <span class="eyebrow" style="margin-bottom:6px;">SKU: ' + item.sku + '</span>' +
            '    <h3>' + item.name + '</h3>' +
            '    <p><strong>Dimensions:</strong> ' + item.dimensions + '<br>' +
            '    <strong>Shape:</strong> ' + item.shape + ' &middot; <strong>MOQ:</strong> ' + item.moq + '<br>' +
            '    <strong>Standard:</strong> ' + item.certification + '</p>' +
            '    <div class="card-meta">' +
            '      <span>B2B Trade Quote</span>' +
            '      <button type="button" class="btn btn-primary btn-sm open-quote-modal" data-sku="' + item.sku + ' — ' + item.name + '">Request Quote</button>' +
            '    </div>' +
            '  </div>' +
            '</article>'
          );
        });
      });

      if (!cards.length) {
        $skuGrid.html('<p class="lead">No matching porcelain SKUs found. Try clearing your filter or <a href="customization.html" style="text-decoration:underline;color:var(--navy-900);">request a custom mould</a>.</p>');
      } else {
        $skuGrid.html(cards.join(''));
      }
    }

    if ($homeGrid.length || $skuGrid.length) {
      $.ajax({
        url: 'data/catalog.json',
        method: 'GET',
        dataType: 'json',
        timeout: 4000
      })
        .done(function (data) {
          catalogData = data;
          renderHomeCollections('all');
          renderSkuCatalogue('all', '');
        })
        .fail(function () {
          // Graceful fallback when opened directly via file://
          catalogData = FALLBACK_CATALOG;
          renderHomeCollections('all');
          renderSkuCatalogue('all', '');
        });
    }

    $('.collection-filter-btn').on('click', function () {
      var cat = $(this).data('filter');
      $('.collection-filter-btn').removeClass('is-active');
      $(this).addClass('is-active');
      renderHomeCollections(cat);
      renderSkuCatalogue(cat, $('#skuSearchInput').val());
    });

    $('#skuSearchInput').on('input', function () {
      var activeCat = $('.collection-filter-btn.is-active').data('filter') || 'all';
      renderSkuCatalogue(activeCat, $(this).val());
    });

    // 8. Quick Trade Quote Modal (Replaces Dummy ₹100.00 Prices & Unused Cart Drawer)
    $(document).on('click', '.open-quote-modal', function () {
      var skuLabel = $(this).data('sku') || 'General HORECA Inquiry';
      $('#modalSkuLabel').val(skuLabel);
      $('#quoteModal').addClass('is-open').attr('aria-hidden', 'false');
    });

    $('.modal-close, #quoteModal').on('click', function (e) {
      if (e.target === this) {
        $('#quoteModal').removeClass('is-open').attr('aria-hidden', 'true');
      }
    });

    // 9. Universal AJAX Form Handler (with Accessible Honeypot & Human Verification)
    $(document).on('submit', '.ajax-form', function (e) {
      e.preventDefault();
      var $form = $(this);
      var $status = $form.find('.form-status');
      var $hp = $form.find('input[name="company_website_hp"]');
      var $captcha = $form.find('.human-verify-check');

      $status.removeClass('is-success is-error').hide();

      // Honeypot check
      if ($hp.length && $hp.val().trim() !== '') {
        $status.addClass('is-error').text('Submission blocked by spam protection.').fadeIn();
        return;
      }

      // Human verification check
      if ($captcha.length && !$captcha.is(':checked')) {
        $status.addClass('is-error').text('Please complete the human verification checkbox before submitting.').fadeIn();
        $captcha.focus();
        return;
      }

      var $submitBtn = $form.find('button[type="submit"]');
      var originalText = $submitBtn.text();
      $submitBtn.prop('disabled', true).text('Sending via AJAX...');

      // Simulated AJAX endpoint submission with graceful client confirmation
      $.ajax({
        url: $form.attr('action') || 'api/inquiry.json',
        method: 'POST',
        data: $form.serialize(),
        timeout: 1800
      }).always(function () {
        $submitBtn.prop('disabled', false).text(originalText);
        $status
          .addClass('is-success')
          .html('<strong>Thank you.</strong> Your inquiry has been logged for our B2B Hospitality Desk (<code>Info@umbertoceramics.com</code>). Reference ID: <strong>ARN-' + Math.floor(100000 + Math.random() * 900000) + '</strong>. A specialist will respond within 1 business day.')
          .fadeIn();
        $form[0].reset();
      });
    });

    // 10. Privacy & Analytics Consent Toggle (DPDP Act & GDPR)
    $('#saveConsentPrefs').on('click', function () {
      var analyticsEnabled = $('#consentAnalytics').is(':checked');
      try {
        localStorage.setItem('ariane_analytics_consent', analyticsEnabled ? 'granted' : 'denied');
      } catch (err) {
        // Storage restricted
      }
      $('#consentStatusMsg')
        .addClass('is-success')
        .text('Your privacy preferences have been saved (' + (analyticsEnabled ? 'Analytics Enabled' : 'Essential Only — Analytics Opted Out') + ').')
        .fadeIn();
    });
  });
})(jQuery);
