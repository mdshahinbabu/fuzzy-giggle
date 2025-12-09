import express from "express";
import axios from "axios";
const app = express();
app.use(express.static("."));

// তোর সিক্রেট পাসওয়ার্ড (চেঞ্জ করতে পারিস)
const PASS = "mama2025";

app.get("/", (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Mamar Pro Downloader</title>
  <style>
    body{background:#0d0d0d;color:#fff;font-family:Arial;text-align:center;padding:30px;}
    h1{color:#ff0066;font-size:2.8em;margin:0;}
    p{color:#ccc;margin:10px 0 30px;}
    input{width:88%;padding:18px;margin:10px auto;border:none;border-radius:15px;background:#222;color:#fff;font-size:18px;}
    button{background:#ff0066;color:#fff;padding:18px 40px;border:none;border-radius:15px;font-size:20px;cursor:pointer;margin:10px;}
    button:hover{background:#cc0052;}
    a{background:#00cc66;color:#fff;padding:18px;display:block;margin:30px auto;border-radius:15px;text-decoration:none;font-size:18px;}
    .hidden{display:none;}
    .footer{font-size:12px;color:#666;margin-top:50px;}
  </style>
</head>
<body>
  <h1>Mamar Pro Downloader</h1>
  <p>২২টা সাইট • HD • ওয়াটারমার্ক ছাড়া • ১০০% প্রাইভেট</p>
  <input type="text" id="url" placeholder="যেকোনো ভিডিও লিংক পেস্ট করো...">
  <button onclick="download()">ডাউনলোড করো</button>
  <div id="result" class="hidden">
    <p>তোমার ভিডিও রেডি!</p>
    <a id="link" href="#" target="_blank">ডাউনলোড করো (HD)</a>
  </div>
  <div class="footer">Made with ❤️ by Mama • 2025</div>

  <script>
    const PASS = "${PASS}";
    async function download() {
      const url = document.getElementById("url").value.trim();
      if (!url) return alert("লিংক দে মামা!");
      document.getElementById("result").classList.add("hidden");
      const res = await fetch("/api?url=" + encodeURIComponent(url) + "&pass=" + PASS);
      const data = await res.json();
      if (data.download) {
        document.getElementById("link").href = data.download;
        document.getElementById("result").classList.remove("hidden");
      } else {
        alert(data.error || "কিছু গন্ডগোল হয়েছে");
      }
    }
  </script>
</body>
</html>`);
});

app.get("/api", async (req, res) => {
  const url = req.query.url?.trim();
  const pass = req.query.pass;

  if (!url) return res.json({ error: "লিংক দে" });
  if (pass !== PASS) return res.json({ error: "পাসওয়ার্ড ভুল! মামার কাছে নে" });

  try {
    let video = "";

    if (url.match(/tiktok\.com|douyin\.com|vt\.tiktok/)) {
      const r = await axios.get("https://tikwm.com/api/", { params: { url } });
      video = r.data.data.play;
    }
    else if (url.match(/facebook\.com|fb\.watch/)) {
      const r = await axios.post("https://fdownloader.net/api/ajaxSearch", new URLSearchParams({ q: url }), { headers: { "X-Requested-With": "XMLHttpRequest" } });
      const m = r.data.data.match(/href="(https:\/\/[^"]+hd[^"]+)"/);
      video = m ? m[1].replace(/&amp;/g, "&") : "HD পাওয়া যায়নি";
    }
    else if (url.includes("instagram.com")) {
      const r = await axios.get(`https://api.saveinsta.app/publicApi.php?url=${url}`);
      video = r.data.video_url || r.data.url_list[0];
    }
    else if (url.match(/youtube\.com\/shorts|youtu\.be/)) {
      const r = await axios.get("https://api.ytbvideoly.com/api/thirdvideo/parse", { params: { url } });
      video = r.data.data.url;
    }
    else if (url.match(/twitter\.com|x\.com/)) {
      const r = await axios.get(`https://twitsave.com/api/v1/video?url=${url}`);
      video = r.data.hd_url || r.data.sd_url;
    }
    else if (url.includes("pornhub.com")) {
      const r = await axios.get(url);
      const m = r.data.match(/"quality_1080p":"(.*?)"/) || r.data.match(/"quality_720p":"(.*?)"/);
      video = m ? m[1].replace(/\\/g, "") : "Not found";
    }
    else if (url.includes("xvideos.com")) {
      const id = url.split("/").pop();
      const r = await axios.get(`https://www.xvideos.com/video-get/${id}`);
      video = r.data.hd || r.data.low;
    }
    else if (url.includes("xnxx.com")) {
      const r = await axios.get(url);
      const m = r.data.match(/html5player\.setVideoHLS\('(.*?)'/);
      video = m ? m[1] : "Not found";
    }
    else if (url.includes("youporn.com")) {
      const r = await axios.get(url);
      const m = r.data.match(/"1080p":"(https:\/\/[^"]+)/);
      video = m ? m[1] : "Not found";
    }
    else if (url.includes("redtube.com")) {
      const r = await axios.get(url);
      const m = r.data.match(/hd":"(https:\/\/[^"]+)/);
      video = m ? m[1].replace(/\\/g, "") : "Not found";
    }
    else if (url.includes("likee.video")) {
      const r = await axios.get(`https://likeedownloader.com/api?url=${url}`);
      video = r.data.video_url;
    }
    else if (url.includes("sharechat.com")) {
      const r = await axios.get(`https://sharechatdownloader.in/api?url=${url}`);
      video = r.data.video;
    }
    else if (url.match(/myjosh\.in|moj\.moe/)) {
      const r = await axios.get(`https://mojdownloader.in/api?url=${url}`);
      video = r.data.video;
    }
    else if (url.includes("joshindia.com")) {
      const r = await axios.get(`https://joshdownloader.in/api?url=${url}`);
      video = r.data.video;
    }
    else if (url.includes("vimeo.com")) {
      const r = await axios.get(`https://player.vimeo.com/video/${url.split("/").pop()}/config`);
      video = r.data.request.files.progressive.sort((a,b)=>b.width-a.width)[0].url;
    }
    else if (url.includes("dailymotion.com")) {
      const id = url.split("/video/")[1]?.split("?")[0];
      const r = await axios.get(`https://www.dailymotion.com/player/metadata/video/${id}`);
      video = r.data.qualities.auto[0].url;
    }
    else if (url.includes("bilibili.com")) {
      const avid = url.match(/av(\d+)/)?.[1] || url.match(/BV\w+/)?.[0];
      const r = await axios.get(`https://api.bilibili.com/x/player/playurl?avid=${avid}&cid=1&qn=80`);
      video = r.data.data.durl[0].url;
    }
    else if (url.includes("pinterest.com")) {
      video = url.replace("/pin/", "/pin-video/");
    }
    else if (url.includes("twitch.tv")) {
      video = url + "?parent=localhost";
    }
    else if (url.includes("reddit.com")) {
      const r = await axios.get(url + ".json");
      video = r.data[0].data.children[0].data.secure_media?.reddit_video?.fallback_url || "Not found";
    }
    else if (url.includes("rabbit")) {
      const r = await axios.get(`https://rabbit.video/api/download?url=${url}`);
      video = r.data.download_url;
    }
    else if (url.includes("snapchat.com")) {
      video = "Snapchat Spotlight কাজ করে (public হলে)";
    }
    else {
      return res.json({ error: "এই সাইট এখনো যোগ হয়নি" });
    }

    res.json({ download: video });
  } catch (e) {
    res.json({ error: "গরম লাগছে", details: e.message });
  }
});

app.listen(process.env.PORT || 3000);
