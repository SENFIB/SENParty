async function iceServers(env) {
  const base = [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302'] }];

  // روش اول: نام کاربری و رمز ثابت
  if (env.TURN_HOST && env.TURN_USER && env.TURN_PASS) {
    const h = env.TURN_HOST;
    return [
      ...base,
      {
        urls: [
          `turn:${h}:80`,
          `turn:${h}:80?transport=tcp`,
          `turn:${h}:443`,
          `turns:${h}:443?transport=tcp`
        ],
        username: env.TURN_USER,
        credential: env.TURN_PASS
      }
    ];
  }

  // روش دوم: API قدیمی Metered
  if (env.METERED_APP && env.METERED_KEY) {
    try {
      const r = await fetch(
        `https://${env.METERED_APP}.metered.live/api/v1/turn/credentials?apiKey=${env.METERED_KEY}`
      );
      const j = await r.json();
      if (Array.isArray(j) && j.length) return [...base, ...j];
    } catch (e) {}
  }

  return base;
}
