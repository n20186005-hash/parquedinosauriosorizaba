export default {
  fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === 'www.parquedinosauriosorizaba.com') {
      url.protocol = 'https:';
      url.host = 'parquedinosauriosorizaba.com';
      url.port = '';
      return Response.redirect(url, 301);
    }

    return env.ASSETS.fetch(request);
  },
};
