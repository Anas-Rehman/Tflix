
module.exports = {
  id: 'rive',
  name: 'Rive',
  description: 'Rive TMDB movie and TV provider',

  async resolve(ctx, http) {
    var id = encodeURIComponent(ctx.tmdbId);

    if (!id || id === 'undefined') {
      throw new Error('TMDB ID missing');
    }

    var url = 'https://watch.rivestream.app/watch?type=';

    if (ctx.isTv) {
      if (!ctx.season || !ctx.episode) {
        throw new Error('Season or episode missing');
      }

      url += 'tv&id=' + id +
        '&season=' + encodeURIComponent(ctx.season) +
        '&episode=' + encodeURIComponent(ctx.episode);
    } else {
      url += 'movie&id=' + id;
    }

    return {
      embedUrl: url,
      providerName: 'Rive'
    };
  }
};
