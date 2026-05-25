const express = require('express');
const { getGoogleFormUrl } = require('../lib/googleForm');

module.exports = function () {
  const router = express.Router();

  router.get('/', (req, res) => {
    res.render('index', {
      title: 'Find My Coach | Home',
      activePage: 'home',
      googleFormUrl: getGoogleFormUrl()
    });
  });

  router.get('/thank-you', (req, res) => {
    res.render('thank-you', {
      title: 'Thank You | Find My Coach',
      activePage: ''
    });
  });

  router.get('/cookies', (req, res) => {
    res.render('cookies', {
      title: 'Cookies Policy - Find My Coach',
      activePage: ''
    });
  });

  router.get('/tos', (req, res) => {
    res.render('tos', {
      title: 'Terms of Service - Find My Coach',
      activePage: ''
    });
  });

  return router;
};
