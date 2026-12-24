/* Real uploaded project screenshots for Maahi Patel's 4 main portfolio projects
   plus the generated studio workspace profile placeholder.
   Users can replace any image interactively via Customize (stored in localStorage). */
(function () {
  var GENERATED = {
    'maahi-profile': './src/assets/images/profile_placeholder_studio_1798092427058.jpg',

    /* 1. MN Engineering – Mechanical Engineering Company Website */
    'mn-full': './assets/aistudio/mnhero_99b1534d.png',

    /* 2. Rangrez Cafe – Cafe Website */
    'rangrez-hero': './assets/aistudio/rangrhero_61bc9cda.png',
    'rangrez-menu': './assets/aistudio/rangrmain_a1cd7892.png',
    'rangrez-story': './assets/aistudio/rangr3_120ca2c6.png',

    /* 3. Jobs – Job Search and Recruitment Platform */
    'jobs-splash': './assets/aistudio/jobshero_267078d9.png',
    'jobs-list': './assets/aistudio/job2_605f4e95.png',
    'jobs-detail': './assets/aistudio/job3_50d035e1.png',

    /* 4. TripMind – Travel Planning Product */
    'tripmind-splash': './assets/aistudio/trpmindhero_a90ca8ab.png',
    'tripmind-explore': './assets/aistudio/tripmind2_8aab5ee7.png',
    'tripmind-detail': './assets/aistudio/tripmind3_a9e725b2.png'
  };

  var USER_MEDIA_KEY = 'maahi_portfolio_media_v2';
  var userMedia = {};
  try {
    userMedia = JSON.parse(localStorage.getItem(USER_MEDIA_KEY) || '{}') || {};
  } catch (e) {
    userMedia = {};
  }

  window.PORTFOLIO_MEDIA = Object.assign({}, GENERATED, userMedia);
  window.DEFAULT_MEDIA = Object.assign({}, GENERATED);

  window.setPortfolioMedia = function (key, dataUrl) {
    if (!key) return false;
    if (dataUrl) {
      userMedia[key] = dataUrl;
      window.PORTFOLIO_MEDIA[key] = dataUrl;
    } else {
      delete userMedia[key];
      if (GENERATED[key]) window.PORTFOLIO_MEDIA[key] = GENERATED[key];
      else delete window.PORTFOLIO_MEDIA[key];
    }
    try {
      localStorage.setItem(USER_MEDIA_KEY, JSON.stringify(userMedia));
      return true;
    } catch (e) {
      return false;
    }
  };

  window.clearUserMedia = function () {
    userMedia = {};
    window.PORTFOLIO_MEDIA = Object.assign({}, GENERATED);
    try { localStorage.removeItem(USER_MEDIA_KEY); } catch (e) { /* noop */ }
  };

  window.getMediaUrl = function (key) {
    if (!key) return '';
    return window.PORTFOLIO_MEDIA[key] || GENERATED[key] || '';
  };

  if (window.MEDIA) {
    Object.keys(window.PORTFOLIO_MEDIA).forEach(function (k) {
      if (!window.MEDIA[k]) {
        window.MEDIA[k] = { id: k, scene: 'blocks', palette: 'blue', seed: 11, imageUrl: window.PORTFOLIO_MEDIA[k], alt: '' };
      } else {
        window.MEDIA[k].imageUrl = window.PORTFOLIO_MEDIA[k];
      }
    });
  }
})();
