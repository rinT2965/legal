// アクセス解析（Cloudflare Web Analytics）
// Cookie を使わず、ページが何回見られたか、どこから来たかだけを数えます。
// Cloudflare の「Web Analytics」で hontabi.app を登録すると出てくる token を、下の "" の中に貼ります。
// 空のままなら、何も読み込みません。
const CF_TOKEN = "ac16df9cc4e940039c6bb2fb458fb7a9";

if (CF_TOKEN) {
  const s = document.createElement("script");
  s.defer = true;
  s.src = "https://static.cloudflareinsights.com/beacon.min.js";
  s.dataset.cfBeacon = JSON.stringify({ token: CF_TOKEN });
  document.head.appendChild(s);
}
