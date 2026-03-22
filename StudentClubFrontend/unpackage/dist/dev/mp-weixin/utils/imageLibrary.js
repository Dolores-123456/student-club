"use strict";
const imageCategories = {
  // 社团相关图片
  club: [
    "https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1560416313-0481c6839f93?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=400&h=300&fit=crop"
  ],
  // 活动相关图片
  activity: [
    "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1504194569532-6a1989268054?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?w=400&h=300&fit=crop"
  ],
  // 体育类活动
  sports: [
    "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1552674605-469523f44a73?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1574629810360-7efbbe195016?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=300&fit=crop"
  ],
  // 学术类活动
  academic: [
    "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1544531586-fde5298cdd40?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop"
  ],
  // 艺术类活动
  arts: [
    "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1515041219749-b934d9d77c28?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1501084817091-a4f3d1d19e07?w=400&h=300&fit=crop"
  ],
  // 音乐类活动
  music: [
    "https://images.unsplash.com/photo-1501612780327-45045538702b?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1507838153414-b4b713384ebd?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1459749411177-0473ef716175?w=400&h=300&fit=crop"
  ],
  // 社交类活动
  social: [
    "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1560416313-0481c6839f93?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=300&fit=crop"
  ]
};
function getRandomImage(category = "activity") {
  const images = imageCategories[category] || imageCategories.activity;
  const randomIndex = Math.floor(Math.random() * images.length);
  return images[randomIndex];
}
function getImageByKeyword(keyword) {
  if (!keyword)
    return getRandomImage("activity");
  const lowerKeyword = keyword.toLowerCase();
  if (lowerKeyword.includes("体育") || lowerKeyword.includes("运动") || lowerKeyword.includes("跑") || lowerKeyword.includes("球")) {
    return getRandomImage("sports");
  } else if (lowerKeyword.includes("学术") || lowerKeyword.includes("讲座") || lowerKeyword.includes("会议")) {
    return getRandomImage("academic");
  } else if (lowerKeyword.includes("艺术") || lowerKeyword.includes("画") || lowerKeyword.includes("设计")) {
    return getRandomImage("arts");
  } else if (lowerKeyword.includes("音乐") || lowerKeyword.includes("唱歌") || lowerKeyword.includes("演唱会")) {
    return getRandomImage("music");
  } else if (lowerKeyword.includes("社交") || lowerKeyword.includes("聚会") || lowerKeyword.includes("联谊")) {
    return getRandomImage("social");
  }
  return getRandomImage("activity");
}
function getStableImage(title, category = "activity") {
  const images = imageCategories[category] || imageCategories.activity;
  const hash = title.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const index = hash % images.length;
  return images[index];
}
exports.getImageByKeyword = getImageByKeyword;
exports.getRandomImage = getRandomImage;
exports.getStableImage = getStableImage;
//# sourceMappingURL=../../.sourcemap/mp-weixin/utils/imageLibrary.js.map
