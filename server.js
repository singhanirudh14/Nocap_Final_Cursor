const path = require('path');
const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve CSS/JS/images
app.use('/assets', express.static(path.join(__dirname, 'assets')));
// Also serve legacy static HTML files so links like *.html keep working
app.use(express.static(__dirname));

function page(routes, view) {
  const list = Array.isArray(routes) ? routes : [routes];
  list.forEach(route => app.get(route, (req, res) => res.render(view)));
}

// Clean routes
page('/', 'index');
page(['/signup', '/signup.html'], 'signup');
page(['/brand-login', '/brand-login.html', '/login.html'], 'brand-login');
page(['/creator-login', '/creator-login.html'], 'creator-login');
page(['/influencer-dashboard', '/influencer-dashboard.html'], 'influencer-dashboard');
page(['/influencer-profile', '/influencer-profile.html'], 'influencer-profile');
page(['/brand-dashboard', '/brand-dashboard.html'], 'brand-dashboard');
page(['/marketplace', '/marketplace.html'], 'marketplace');
page(['/campaign-detail', '/campaign-detail.html'], 'campaign-detail');
page(['/proposal', '/proposal.html'], 'proposal');
page(['/applications', '/applications.html'], 'applications');
page(['/chat', '/chat.html'], 'chat');
page(['/payment', '/payment.html'], 'payment');
page(['/reviews', '/reviews.html'], 'reviews');
page(['/ai-recommendations', '/ai-recommendations.html'], 'ai-recommendations');
page(['/coins', '/coins.html'], 'coins');
page(['/marketing-finance', '/marketing-finance.html'], 'marketing-finance');
page(['/admin', '/admin.html'], 'admin');

app.listen(PORT, () => {
  console.log(`FYUTR.AI app running at http://localhost:${PORT}`);
});

