/**
 * Womanhood Hospital - Main Theme JavaScript
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // 1. Mobile Menu Drawer
  var mobileToggle = document.getElementById('mobileMenuToggle');
  var mobileDrawer = document.getElementById('mobileDrawer');
  var mobileClose = document.getElementById('mobileDrawerClose');
  var mobileOverlay = document.getElementById('mobileDrawerOverlay');
  var mobileLinks = document.querySelectorAll('.mobile-link');

  function openDrawer() {
    if (mobileDrawer && mobileOverlay) {
      mobileDrawer.classList.add('is-active');
      mobileOverlay.classList.add('is-active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeDrawer() {
    if (mobileDrawer && mobileOverlay) {
      mobileDrawer.classList.remove('is-active');
      mobileOverlay.classList.remove('is-active');
      document.body.style.overflow = '';
    }
  }

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (mobileClose) mobileClose.addEventListener('click', closeDrawer);
  if (mobileOverlay) mobileOverlay.addEventListener('click', closeDrawer);

  mobileLinks.forEach(function (link) {
    link.addEventListener('click', closeDrawer);
  });

  // Mobile Drawer Mega-Menu Accordions
  var mobileAccToggles = document.querySelectorAll('.mobile-acc-toggle');
  mobileAccToggles.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var item = btn.closest('.mobile-acc-item');
      if (!item) return;
      var panel = item.querySelector('.mobile-acc-panel');
      if (!panel) return;
      var isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Collapse sibling accordions smoothly
      mobileAccToggles.forEach(function (other) {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          var otherItem = other.closest('.mobile-acc-item');
          if (otherItem) {
            otherItem.classList.remove('is-expanded');
            var otherPanel = otherItem.querySelector('.mobile-acc-panel');
            if (otherPanel) otherPanel.hidden = true;
          }
        }
      });

      btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      item.classList.toggle('is-expanded', !isOpen);
      panel.hidden = isOpen;
    });
  });

  // 2. Motherhood Journey Step Accordion
  var stepPanes = document.querySelectorAll('.step-pane');
  if (stepPanes.length && window.matchMedia('(max-width: 767px)').matches) {
    stepPanes.forEach(function (p, idx) {
      p.classList.toggle('is-open', idx === 0);
      p.classList.toggle('is-collapsed', idx !== 0);
    });
  }
  stepPanes.forEach(function (pane) {
    pane.addEventListener('click', function () {
      if (pane.classList.contains('is-open')) return;

      stepPanes.forEach(function (p) {
        p.classList.remove('is-open');
        p.classList.add('is-collapsed');
      });

      pane.classList.remove('is-collapsed');
      pane.classList.add('is-open');
    });
  });

  // 3. Carousel Scroll Helper
  function setupCarousel(viewportId, prevBtnId, nextBtnId, dotsId, cardWidth) {
    var viewport = document.getElementById(viewportId);
    var prevBtn = document.getElementById(prevBtnId);
    var nextBtn = document.getElementById(nextBtnId);
    var dotsContainer = dotsId ? document.getElementById(dotsId) : null;

    if (!viewport) return;

    var step = cardWidth || 360;

    function updateArrows() {
      var maxScroll = viewport.scrollWidth - viewport.clientWidth;
      var atEnd = maxScroll > 0 && viewport.scrollLeft + 2 >= maxScroll;

      if (prevBtn) {
        prevBtn.classList.toggle('is-active', atEnd);
        prevBtn.classList.toggle('is-inactive', !atEnd);
      }
      if (nextBtn) {
        nextBtn.classList.toggle('is-active', !atEnd);
        nextBtn.classList.toggle('is-inactive', atEnd);
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        var maxScroll = viewport.scrollWidth - viewport.clientWidth;
        if (viewport.scrollLeft <= 2 && maxScroll > 0) {
          viewport.scrollTo({ left: maxScroll, behavior: 'smooth' });
        } else {
          viewport.scrollBy({ left: -step, behavior: 'smooth' });
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        var maxScroll = viewport.scrollWidth - viewport.clientWidth;
        if (viewport.scrollLeft + 2 >= maxScroll && maxScroll > 0) {
          viewport.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          viewport.scrollBy({ left: step, behavior: 'smooth' });
        }
      });
    }

    viewport.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    updateArrows();

    if (dotsContainer) {
      var dots = dotsContainer.querySelectorAll('.dot');
      viewport.addEventListener('scroll', function () {
        var maxScroll = viewport.scrollWidth - viewport.clientWidth;
        if (maxScroll <= 0) return;
        var ratio = viewport.scrollLeft / maxScroll;
        if (dots.length >= 2) {
          if (ratio > 0.5) {
            dots[0].classList.remove('is-active');
            dots[1].classList.add('is-active');
          } else {
            dots[0].classList.add('is-active');
            dots[1].classList.remove('is-active');
          }
        }
      });
    }
  }

  setupCarousel('facilityViewport', 'facilityPrev', 'facilityNext', 'facilityDots', 360);
  setupCarousel('videoViewport', 'videoPrev', 'videoNext', 'videoDots', 300);
  setupCarousel('reviewViewport', 'reviewPrev', 'reviewNext', 'reviewDots', 380);

  // Mobile-only Footer Accordion Dropdowns
  document.querySelectorAll('.footer-col:not(.footer-col-about) .footer-col-title').forEach(function (title) {
    title.addEventListener('click', function () {
      if (window.innerWidth > 767) return;
      var col = title.closest('.footer-col');
      if (col) {
        col.classList.toggle('is-open');
      }
    });
  });
  setupCarousel('blogViewport', 'blogPrev', 'blogNext', 'blogDots', 400);

  // 4. FAQ Accordion Toggle
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var btn = item.querySelector('.faq-question-btn');
    var panel = item.querySelector('.faq-answer-panel');

    if (btn && panel) {
      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('is-open');

        // Optional: close other FAQs
        faqItems.forEach(function (other) {
          if (other !== item) {
            other.classList.remove('is-open');
            var otherBtn = other.querySelector('.faq-question-btn');
            var otherPanel = other.querySelector('.faq-answer-panel');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
            if (otherPanel) otherPanel.style.display = 'none';
          }
        });

        if (isOpen) {
          item.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
          panel.style.display = 'none';
        } else {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          panel.style.display = 'block';
        }
      });
    }
  });

  // 5. Back to Top Button
  var backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', function () {
      if (window.pageYOffset > 400) {
        backToTopBtn.classList.add('is-visible');
      } else {
        backToTopBtn.classList.remove('is-visible');
      }
    });

    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 6. Appointment Form AJAX Submission
  var appForm = document.getElementById('womanhoodAppointmentForm');
  var appAlert = document.getElementById('appointmentAlert');
  var submitBtn = document.getElementById('submitAppointmentBtn');

  if (appForm) {
    appForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameInput = document.getElementById('patientName');
      var phoneInput = document.getElementById('patientPhone');
      var reasonInput = document.getElementById('visitReason');
      var timingInput = document.getElementById('preferredTime');

      if (!nameInput.value.trim() || !phoneInput.value.trim()) {
        showAlert('Please enter your name and phone number.', 'alert-error');
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Submitting...';
      }

      // Check if WordPress AJAX data is present
      if (typeof womanhoodData !== 'undefined' && womanhoodData.ajaxUrl) {
        var formData = new FormData();
        formData.append('action', 'womanhood_book_appointment');
        formData.append('nonce', womanhoodData.nonce);
        formData.append('name', nameInput.value.trim());
        formData.append('phone', phoneInput.value.trim());
        formData.append('reason', reasonInput ? reasonInput.value : '');
        formData.append('timing', timingInput ? timingInput.value : '');

        fetch(womanhoodData.ajaxUrl, {
          method: 'POST',
          body: formData,
        })
          .then(function (res) {
            return res.json();
          })
          .then(function (res) {
            if (res.success) {
              showAlert(res.data.message || 'Appointment request received!', 'alert-success');
              appForm.reset();
              if (res.data.wa_link) {
                setTimeout(function () {
                  window.open(res.data.wa_link, '_blank');
                }, 1000);
              }
            } else {
              showAlert(res.data.message || 'Something went wrong.', 'alert-error');
            }
          })
          .catch(function () {
            // Fallback direct WhatsApp redirect
            redirectToWhatsApp(nameInput.value, phoneInput.value, reasonInput ? reasonInput.value : '', timingInput ? timingInput.value : '');
          })
          .finally(function () {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = 'Request Appointment';
            }
          });
      } else {
        // Direct WhatsApp redirection fallback
        redirectToWhatsApp(nameInput.value, phoneInput.value, reasonInput ? reasonInput.value : '', timingInput ? timingInput.value : '');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Request Appointment';
        }
      }
    });
  }

  function showAlert(msg, className) {
    if (!appAlert) return;
    appAlert.textContent = msg;
    appAlert.className = 'form-alert ' + className;
    appAlert.style.display = 'block';
  }

  function redirectToWhatsApp(name, phone, reason, timing) {
    var text = 'Hi Dr. Karishma, I would like to book an appointment.\nName: ' + name + '\nPhone: ' + phone + '\nReason: ' + reason + '\nPreferred Time: ' + timing;
    var url = 'https://wa.me/919898122722?text=' + encodeURIComponent(text);
    showAlert('Redirecting to WhatsApp to confirm your appointment...', 'alert-success');
    window.open(url, '_blank');
  }

  // 7. Interactive Appointment Booking Form (Page Template)
  var fullAppForm = document.getElementById('fullAppointmentForm');
  if (fullAppForm) {
    // Patient status toggle (New vs Existing)
    var patientToggles = fullAppForm.querySelectorAll('.patient-status-toggle .pill-toggle');
    var patientStatusInput = document.getElementById('patientStatus');
    patientToggles.forEach(function (btn) {
      btn.addEventListener('click', function () {
        patientToggles.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        if (patientStatusInput) patientStatusInput.value = btn.getAttribute('data-val');
      });
    });

    // Reason chips selector
    var reasonChips = fullAppForm.querySelectorAll('#reasonChips .chip-select-btn');
    var selectedReasonInput = document.getElementById('selectedReason');
    reasonChips.forEach(function (btn) {
      btn.addEventListener('click', function () {
        reasonChips.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        if (selectedReasonInput) selectedReasonInput.value = btn.getAttribute('data-val');
      });
    });

    // Time chips selector
    var timeChips = fullAppForm.querySelectorAll('#timeChips .chip-select-btn');
    var selectedTimeInput = document.getElementById('selectedTime');
    timeChips.forEach(function (btn) {
      btn.addEventListener('click', function () {
        timeChips.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        if (selectedTimeInput) selectedTimeInput.value = btn.getAttribute('data-val');
      });
    });

    // Submission handler
    fullAppForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('patientName').value.trim();
      var phone = document.getElementById('patientMobile').value.trim();
      var age = document.getElementById('patientAge') ? document.getElementById('patientAge').value : '';
      var status = patientStatusInput ? patientStatusInput.value : 'new';
      var reason = selectedReasonInput ? selectedReasonInput.value : 'General';
      var date = document.getElementById('preferredDate') ? document.getElementById('preferredDate').value : '';
      var time = selectedTimeInput ? selectedTimeInput.value : 'Morning';

      var waText = 'Hi Dr. Karishma, I would like to request an appointment at Womanhood Hospital.\n' +
                   '• Name: ' + name + '\n' +
                   '• Phone: ' + phone + '\n' +
                   (age ? '• Age: ' + age + '\n' : '') +
                   '• Status: ' + (status === 'new' ? 'New Patient' : 'Existing Patient') + '\n' +
                   '• Reason: ' + reason + '\n' +
                   (date ? '• Date: ' + date + '\n' : '') +
                   '• Preferred Time: ' + time;

      var waUrl = 'https://wa.me/919898122722?text=' + encodeURIComponent(waText);
      var tyAppt = (typeof womanhoodData !== 'undefined' && womanhoodData.homeUrl)
        ? womanhoodData.homeUrl + 'thank-you-appointment/?name=' + encodeURIComponent(name)
        : 'thank-you-appointment.html?name=' + encodeURIComponent(name);
      window.location.href = tyAppt;
      setTimeout(function () {
        window.open(waUrl, '_blank');
      }, 600);
    });
  }

  // 8. Contact Form Message Handler
  var contactForm = document.getElementById('contactMessageForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var cName = document.getElementById('cName').value.trim();
      var cPhone = document.getElementById('cMobile').value.trim();
      var cReason = document.getElementById('cReason') ? document.getElementById('cReason').value : '';
      var cMsg = document.getElementById('cMessage') ? document.getElementById('cMessage').value.trim() : '';

      var waText = 'Hi Dr. Karishma, message from Womanhood Hospital website:\n' +
                   '• Name: ' + cName + '\n' +
                   '• Phone: ' + cPhone + '\n' +
                   '• Subject: ' + cReason + '\n' +
                   '• Message: ' + cMsg;

      var waUrl = 'https://wa.me/919898122722?text=' + encodeURIComponent(waText);
      var tyContact = (typeof womanhoodData !== 'undefined' && womanhoodData.homeUrl)
        ? womanhoodData.homeUrl + 'thank-you-contact/'
        : 'thank-you-contact.html';
      window.location.href = tyContact;
      setTimeout(function () {
        window.open(waUrl, '_blank');
      }, 600);
    });
  }

  // 9. FAQ Sidebar Navigation Tabs
  var faqTabs = document.querySelectorAll('#faqTabs li');
  if (faqTabs.length > 0) {
    faqTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        faqTabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        var targetId = tab.getAttribute('data-target');
        var targetEl = document.querySelector(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // 10. Blog Filter Pills
  var filterBtns = document.querySelectorAll('.article-filter-btn');
  var articleCards = document.querySelectorAll('.article-card-item');
  if (filterBtns.length > 0 && articleCards.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filterVal = btn.getAttribute('data-filter');

        articleCards.forEach(function (card) {
          if (filterVal === 'all') {
            card.style.display = 'flex';
          } else {
            var cat = card.getAttribute('data-cat');
            if (cat === filterVal) {
              card.style.display = 'flex';
            } else {
              card.style.display = 'none';
            }
          }
        });
      });
    });
  }

  // 11. Virtual Tour Navigation Pills
  var tourPills = document.querySelectorAll('.tour-nav-pill');
  if (tourPills.length > 0) {
    tourPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        tourPills.forEach(function (p) { p.classList.remove('active'); });
        pill.classList.add('active');
      });
    });
  }

});


// 12. Global Page Loading Screen & Smooth Page Transition
(function () {
  function hideLoader() {
    var loader = document.getElementById('whPageLoader');
    if (loader) {
      loader.classList.add('is-hidden');
    }
  }

  window.addEventListener('load', hideLoader);

  // Hide loader immediately on DOMContentLoaded so it does not delay LCP
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hideLoader);
  } else {
    hideLoader();
  }

  // Ensure loader hides when returning via browser back/forward cache
  window.addEventListener('pageshow', function (event) {
    if (event.persisted) {
      hideLoader();
    }
  });

  // Show loader when navigating to another page
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }

    var link = e.target.closest('a');
    if (!link) return;

    var rawHref = link.getAttribute('href');
    if (!rawHref) return;
    if (link.target === '_blank' || link.hasAttribute('download')) return;

    var trimmed = rawHref.trim();
    if (
      trimmed === '' ||
      trimmed.charAt(0) === '#' ||
      trimmed.indexOf('tel:') === 0 ||
      trimmed.indexOf('mailto:') === 0 ||
      trimmed.indexOf('javascript:') === 0 ||
      trimmed.indexOf('data:') === 0
    ) {
      return;
    }

    var targetUrl;
    try {
      targetUrl = new URL(trimmed, window.location.href);
    } catch (err) {
      return;
    }

    if (window.location.protocol === 'file:') {
      if (targetUrl.protocol !== 'file:' || targetUrl.pathname === window.location.pathname) {
        return;
      }
    } else {
      if (targetUrl.origin !== window.location.origin) {
        return;
      }
      if (
        targetUrl.pathname === window.location.pathname &&
        targetUrl.search === window.location.search &&
        targetUrl.hash
      ) {
        return;
      }
    }

    var loader = document.getElementById('whPageLoader');
    if (!loader) return;

    e.preventDefault();
    loader.classList.remove('is-hidden');
    setTimeout(function () {
      window.location.href = targetUrl.href;
    }, 220);
  });
})();

// 13. Website-Wide Search Modal & Live AJAX Search
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  var modal = document.getElementById('whSearchModal');
  var trigger = document.getElementById('headerSearchTrigger');
  if (!modal || !trigger) return;

  var backdrop = document.getElementById('whSearchBackdrop');
  var closeBtn = document.getElementById('whSearchClose');
  var form = document.getElementById('whSearchForm');
  var input = document.getElementById('whSearchInput');
  var clearBtn = document.getElementById('whSearchClear');
  var discoverPanel = document.getElementById('whSearchDiscover');
  var resultsPanel = document.getElementById('whSearchResultsPanel');
  var resultsStatus = document.getElementById('whResultsStatus');
  var resultsList = document.getElementById('whSearchResultsList');
  var loadingEl = document.getElementById('whSearchLoading');
  var emptyEl = document.getElementById('whSearchEmpty');
  var emptyTitle = document.getElementById('whSearchEmptyTitle');
  var backBtn = document.getElementById('whResultsBackBtn');
  var viewAllWrap = document.getElementById('whSearchViewAllWrap');
  var viewAllLink = document.getElementById('whSearchViewAllLink');
  var popularChips = document.querySelectorAll('#whPopularChips .wh-popular-chip');

  var debounceTimer = null;
  var activeController = null;
  var lastTriggerEl = null;

  function openSearchModal() {
    lastTriggerEl = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    trigger.classList.add('is-active');
    document.body.classList.add('wh-search-modal-open');

    setTimeout(function () {
      if (input) {
        input.focus();
        var len = input.value.length;
        if (len && typeof input.setSelectionRange === 'function') {
          input.setSelectionRange(len, len);
        }
      }
    }, 60);
  }

  function closeSearchModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    trigger.classList.remove('is-active');
    document.body.classList.remove('wh-search-modal-open');
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function highlightTerms(text, tokens) {
    var safe = escapeHtml(text);
    if (!tokens || !tokens.length) return safe;

    var cleanTokens = tokens
      .filter(function (t) { return t && t.length >= 2; })
      .sort(function (a, b) { return b.length - a.length; })
      .slice(0, 8)
      .map(function (t) {
        return escapeHtml(t).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      });

    if (!cleanTokens.length) return safe;
    var rx = new RegExp('(' + cleanTokens.join('|') + ')', 'gi');
    return safe.replace(rx, '<mark class="wh-search-hl">$1</mark>');
  }

  function showDiscoverView() {
    if (resultsPanel) resultsPanel.hidden = true;
    if (discoverPanel) discoverPanel.hidden = false;
    if (loadingEl) loadingEl.hidden = true;
    if (emptyEl) emptyEl.hidden = true;
    if (viewAllWrap) viewAllWrap.hidden = true;
    if (resultsList) resultsList.innerHTML = '';
    popularChips.forEach(function (c) { c.classList.remove('is-selected'); });
  }

  function toggleClearButton() {
    if (!clearBtn || !input) return;
    clearBtn.hidden = input.value.trim().length === 0;
  }

  function renderResults(payload) {
    if (!resultsList || !resultsStatus || !emptyEl || !viewAllWrap) return;

    var query = payload.query || '';
    var total = typeof payload.total === 'number' ? payload.total : 0;
    var items = Array.isArray(payload.results) ? payload.results : [];
    var tokens = Array.isArray(payload.tokens) && payload.tokens.length
      ? payload.tokens
      : query.trim().split(/\s+/);

    if (loadingEl) loadingEl.hidden = true;
    resultsList.innerHTML = '';

    if (!items.length) {
      resultsStatus.textContent = '0 results for "' + query + '"';
      if (emptyTitle) {
        emptyTitle.textContent = 'No results found for "' + query + '"';
      }
      emptyEl.hidden = false;
      viewAllWrap.hidden = true;
      return;
    }

    emptyEl.hidden = true;
    resultsStatus.textContent =
      'Showing ' + items.length + ' of ' + total + ' result' + (total === 1 ? '' : 's') + ' for "' + query + '"';

    var html = items.map(function (item) {
      var thumbHtml = item.image
        ? '<img class="wh-result-thumb" src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.title) + '" loading="lazy">'
        : '<div class="wh-result-thumb-fallback" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7-4.5-9-9.5C1.5 7.5 4.5 4 8 4c2 0 3.3 1 4 2.2C12.7 5 14 4 16 4c3.5 0 6.5 3.5 5 7.5-2 5-9 9.5-9 9.5z"/></svg></div>';

      return (
        '<a class="wh-result-item" href="' + escapeHtml(item.url) + '">' +
          thumbHtml +
          '<div class="wh-result-meta">' +
            '<div class="wh-result-top">' +
              '<span class="wh-result-cat">' + escapeHtml(item.category || 'Page') + '</span>' +
            '</div>' +
            '<h4 class="wh-result-title">' + highlightTerms(item.title, tokens) + '</h4>' +
            '<p class="wh-result-desc">' + highlightTerms(item.excerpt, tokens) + '</p>' +
          '</div>' +
          '<span class="wh-result-arrow" aria-hidden="true">&rsaquo;</span>' +
        '</a>'
      );
    }).join('');

    resultsList.innerHTML = html;

    if (viewAllLink && payload.view_all_url) {
      viewAllLink.setAttribute('href', payload.view_all_url);
      viewAllLink.innerHTML = 'View All ' + total + ' Result' + (total === 1 ? '' : 's') + ' &rarr;';
      viewAllWrap.hidden = false;
    } else {
      viewAllWrap.hidden = true;
    }
  }

  function runLiveSearch(query) {
    var trimmed = query.trim();
    if (!trimmed) {
      showDiscoverView();
      return;
    }

    if (discoverPanel) discoverPanel.hidden = true;
    if (resultsPanel) resultsPanel.hidden = false;
    if (emptyEl) emptyEl.hidden = true;
    if (viewAllWrap) viewAllWrap.hidden = true;
    if (resultsList) resultsList.innerHTML = '';
    if (loadingEl) loadingEl.hidden = false;
    if (resultsStatus) resultsStatus.textContent = 'Searching "' + trimmed + '"...';

    if (activeController && typeof activeController.abort === 'function') {
      activeController.abort();
    }

    if (typeof womanhoodData === 'undefined' || !womanhoodData.ajaxUrl) {
      if (loadingEl) loadingEl.hidden = true;
      if (emptyTitle) emptyTitle.textContent = 'Press Search to browse all website results';
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    activeController = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var url = new URL(womanhoodData.ajaxUrl, window.location.origin);
    url.searchParams.set('action', 'womanhood_live_search');
    url.searchParams.set('nonce', womanhoodData.nonce || '');
    url.searchParams.set('q', trimmed);

    fetch(url.toString(), {
      method: 'GET',
      credentials: 'same-origin',
      signal: activeController ? activeController.signal : undefined,
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Search request failed');
        return res.json();
      })
      .then(function (json) {
        if (json && json.success && json.data) {
          renderResults(json.data);
        } else {
          renderResults({ query: trimmed, total: 0, results: [] });
        }
      })
      .catch(function (err) {
        if (err && err.name === 'AbortError') return;
        renderResults({ query: trimmed, total: 0, results: [] });
      });
  }

  trigger.addEventListener('click', function (e) {
    e.preventDefault();
    if (modal.classList.contains('is-open')) {
      closeSearchModal();
    } else {
      openSearchModal();
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeSearchModal);
  if (backdrop) backdrop.addEventListener('click', closeSearchModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) {
      closeSearchModal();
    }
  });

  if (input) {
    toggleClearButton();
    input.addEventListener('input', function () {
      toggleClearButton();
      popularChips.forEach(function (c) { c.classList.remove('is-selected'); });
      clearTimeout(debounceTimer);
      var val = input.value;
      if (!val.trim()) {
        if (activeController && typeof activeController.abort === 'function') {
          activeController.abort();
        }
        showDiscoverView();
        return;
      }
      debounceTimer = setTimeout(function () {
        runLiveSearch(val);
      }, 220);
    });
  }

  if (clearBtn && input) {
    clearBtn.addEventListener('click', function () {
      input.value = '';
      toggleClearButton();
      showDiscoverView();
      input.focus();
    });
  }

  if (backBtn) {
    backBtn.addEventListener('click', function () {
      if (input) {
        input.value = '';
        toggleClearButton();
        input.focus();
      }
      showDiscoverView();
    });
  }

  popularChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var q = chip.getAttribute('data-query') || chip.textContent.trim();
      popularChips.forEach(function (c) { c.classList.remove('is-selected'); });
      chip.classList.add('is-selected');
      if (input) {
        input.value = q;
        toggleClearButton();
      }
      runLiveSearch(q);
    });
  });

  if (form && input) {
    form.addEventListener('submit', function (e) {
      if (!input.value.trim()) {
        e.preventDefault();
        input.focus();
      }
    });
  }
});

// Concern cards: all normal by default, click to toggle active card
document.addEventListener('DOMContentLoaded', function () {
  var concernCards = document.querySelectorAll('.concerns-cards-row .concern-card');
  if (!concernCards.length) return;
  concernCards.forEach(function (card) {
    card.addEventListener('click', function () {
      var wasActive = card.classList.contains('is-featured');
      concernCards.forEach(function (c) {
        c.classList.remove('is-featured');
        c.setAttribute('aria-pressed', 'false');
      });
      if (!wasActive) {
        card.classList.add('is-featured');
        card.setAttribute('aria-pressed', 'true');
      }
    });
  });
});

// Why Choose Us: default Woman Doctor selected, hover/click to highlight any card
document.addEventListener('DOMContentLoaded', function () {
  var reasonItems = document.querySelectorAll('.why-choose-strip .reason-item');
  if (!reasonItems.length) return;
  function selectReason(item) {
    reasonItems.forEach(function (r) {
      r.classList.remove('reason-item-featured');
      r.setAttribute('aria-pressed', 'false');
    });
    item.classList.add('reason-item-featured');
    item.setAttribute('aria-pressed', 'true');
  }
  reasonItems.forEach(function (item) {
    item.addEventListener('click', function () {
      selectReason(item);
    });
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectReason(item);
      }
    });
  });
});

// Navbar: highlight active top-level tab & active dropdown link matching current URL
document.addEventListener('DOMContentLoaded', function () {
  var navItems = document.querySelectorAll('#site-navigation .nav-menu > li');
  if (!navItems.length) return;
  function normalizePath(href) {
    try {
      var u = new URL(href, window.location.origin);
      return u.pathname.replace(/\/index\.html$/i, '/').replace(/\/$/, '') || '/';
    } catch (e) {
      return '';
    }
  }
  var currentPath = normalizePath(window.location.href);
  var currentHash = window.location.hash || '';
  navItems.forEach(function (li) {
    var subLinks = li.querySelectorAll('.sub-menu a[href]');
    subLinks.forEach(function (subLink) {
      var href = subLink.getAttribute('href');
      var u;
      try { u = new URL(href, window.location.origin); } catch (e) { return; }
      var linkPath = u.pathname.replace(/\/index\.html$/i, '/').replace(/\/$/, '') || '/';
      if (linkPath === currentPath && (!u.hash || u.hash === currentHash)) {
        var subLi = subLink.closest('li');
        if (subLi) subLi.classList.add('current-menu-item');
        subLink.classList.add('active');
        li.classList.add('current-menu-item');
      }
    });
    if (!li.classList.contains('current-menu-item') && !li.classList.contains('current-menu-ancestor')) {
      var topLink = li.querySelector(':scope > a[href]');
      if (topLink && normalizePath(topLink.getAttribute('href')) === currentPath) {
        li.classList.add('current-menu-item');
      }
    }
  });

  // Mobile Drawer: highlight active link & expand its parent accordion
  var mobileLinks = document.querySelectorAll('.mobile-nav .mobile-nav-list a.mobile-link[href]');
  mobileLinks.forEach(function (mLink) {
    var mHref = mLink.getAttribute('href');
    var mu;
    try { mu = new URL(mHref, window.location.origin); } catch (e) { return; }
    var mPath = mu.pathname.replace(/\/index\.html$/i, '/').replace(/\/$/, '') || '/';
    if (mPath === currentPath && (!mu.hash || mu.hash === currentHash)) {
      mLink.classList.add('is-active');
      var accItem = mLink.closest('.mobile-acc-item');
      if (accItem) {
        accItem.classList.add('is-expanded');
        var toggle = accItem.querySelector(':scope > .mobile-acc-row .mobile-acc-toggle');
        var panel = accItem.querySelector(':scope > .mobile-acc-panel');
        var parentLink = accItem.querySelector(':scope > .mobile-acc-row > a.mobile-link');
        if (toggle) toggle.setAttribute('aria-expanded', 'true');
        if (panel) panel.removeAttribute('hidden');
        if (parentLink && parentLink !== mLink) parentLink.classList.add('is-active');
      }
    }
  });
});

// Blog Article Single-Open FAQ Accordion (opening one closes the others)
document.addEventListener('DOMContentLoaded', function () {
  var blogFaqItems = document.querySelectorAll('.page-single-article-view .faq details');
  if (!blogFaqItems.length) return;
  blogFaqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      blogFaqItems.forEach(function (other) {
        if (other !== item && other.open) {
          other.open = false;
        }
      });
    });
  });
});

// 4. Mobile: scroll active journey card into view on step click
document.querySelectorAll('.journey-section button, .journey-section [data-step], .journey-section .milestone-btn').forEach(function(btn, idx) { btn.addEventListener('click', function() { if (window.innerWidth > 767) return; var cards = document.querySelectorAll('.journey-section .journey-card, .journey-section .milestone-card'); if (cards[idx]) cards[idx].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' }); }); });

// 5. Mobile: auto 3D hover on Why Women Choose Us scroll
(function(){
  var strip = document.querySelector('.why-choose-strip');
  if (!strip) return;
  var items = strip.querySelectorAll('.reason-item');
  if (!items.length) return;
  function updateActiveCard() {
    if (window.innerWidth > 767) return;
    var stripCenter = strip.getBoundingClientRect().left + strip.clientWidth / 2;
    var closest = null, minDist = Infinity;
    items.forEach(function(el) {
      var r = el.getBoundingClientRect();
      var dist = Math.abs((r.left + r.width / 2) - stripCenter);
      if (dist < minDist) { minDist = dist; closest = el; }
    });
    items.forEach(function(el) { el.classList.toggle('is-3d-active', el === closest); });
  }
  strip.addEventListener('scroll', updateActiveCard, { passive: true });
  window.addEventListener('scroll', updateActiveCard, { passive: true });
  updateActiveCard();
})();

// 6. Mobile: dot-dot scroll indicator for horizontal rows
(function(){ if (window.innerWidth > 767) return; ['.achievements-grid', '.concerns-cards-row', '.specialities-mosaic', '.about-values-row-5', '.timeline-stepper-grid', '.reels-grid-4', '.stages-grid-5', '.services-grid-2', '.services-blocks-grid'].forEach(function(sel){ var el = document.querySelector(sel); if (!el || el.nextElementSibling && el.nextElementSibling.classList.contains('wh-mobile-dots')) return; var count = el.querySelectorAll(':scope > *').length; if (sel === '.specialities-mosaic') count = el.querySelectorAll('.mosaic-tile').length; if (count < 2) return; var dotsWrap = document.createElement('div'); dotsWrap.className = 'wh-mobile-dots'; var dots = []; for (var i = 0; i < count; i++) { var d = document.createElement('span'); d.className = 'wh-dot' + (i === 0 ? ' is-active' : ''); (function(idx){ d.addEventListener('click', function(){ var max = el.scrollWidth - el.clientWidth; el.scrollTo({ left: (max / Math.max(1, count - 1)) * idx, behavior: 'smooth' }); }); })(i); dotsWrap.appendChild(d); dots.push(d); } el.parentNode.insertBefore(dotsWrap, el.nextSibling); el.addEventListener('scroll', function(){ var max = el.scrollWidth - el.clientWidth; if (max <= 0) return; var active = Math.round((el.scrollLeft / max) * (count - 1)); dots.forEach(function(d, idx){ d.classList.toggle('is-active', idx === active); }); }, { passive: true }); }); })();
