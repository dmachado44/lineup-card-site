// Team Pass launch switch for the web: app.html, pricing.html and
// success.html all read this one file.
//
// live:   false until launch day. While it is false every page shows the
//         copy it had before the Team Pass. Flip it to true in the same push
//         that follows turning the server on (config/teamPass enabled), so
//         the web never promises coverage the server isn't writing yet.
// season: true once the Stripe season price exists and STRIPE_SEASON_PRICE_ID
//         is set in Netlify. Until then the season option stays hidden.
//
// Preview before launch: add ?teampass=1 to a page's address
// (?teampass=season also shows the season option). Reading a covered team is
// separate from this switch: a team with a pass on it unlocks either way.
window.LEADOFF_TEAM_PASS = {
  live: false,
  season: false,
  teamLimit: 5,
  prices: { monthly: '$2.99', season: '$5.99', yearly: '$12.99' }
};
(function () {
  var m = /[?&]teampass=(1|season)(&|$)/.exec(location.search);
  if (!m) return;
  window.LEADOFF_TEAM_PASS.live = true;
  if (m[1] === 'season') window.LEADOFF_TEAM_PASS.season = true;
})();
