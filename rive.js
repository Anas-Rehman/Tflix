
module.exports = {
  id: 'rive',
  name: 'Rive',
  description: 'Rive TMDB movie and TV embed provider',

  async resolve(ctx, http) {
    var id = encodeURIComponent(ctx.tmdbId);

    if (!id || id === 'undefined') {
      throw new Error('TMDB ID is missing');
    }

    if (ctx.isTv) {
      if (!ctx.season || !ctx.episode) {
        throw new Error('Season or episode is missing');
      }

      return {
        embedUrl:
          'https://watch.rivestream.app/embed?type=tv&id=' +
          id +
          '&season=' + ctx.season +
          '&episode=' + ctx.episode,
        providerName: 'Rive'
      };
    }

    return {
      embedUrl:
        'https://watch.rivestream.app/embed?type=movie&id=' +
        id,
      providerName: 'Rive'
    };
  }
};
