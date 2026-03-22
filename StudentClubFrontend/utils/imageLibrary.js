/**
 * 图片库工具模块
 * 提供随机图片生成和图片库管理功能
 */

// 图片分类库
const imageCategories = {
  // 社团相关图片
  club: [
    'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1560416313-0481c6839f93?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=400&h=300&fit=crop'
  ],
  
  // 活动相关图片
  activity: [
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1511578314322-379afb476865?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1504194569532-6a1989268054?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?w=400&h=300&fit=crop'
  ],
  
  // 体育类活动
  sports: [
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1552674605-469523f44a73?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1574629810360-7efbbe195016?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=400&h=300&fit=crop'
  ],
  
  // 学术类活动
  academic: [
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1544531586-fde5298cdd40?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=300&fit=crop'
  ],
  
  // 艺术类活动
  arts: [
    'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1515041219749-b934d9d77c28?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1501084817091-a4f3d1d19e07?w=400&h=300&fit=crop'
  ],
  
  // 音乐类活动
  music: [
    'https://images.unsplash.com/photo-1501612780327-45045538702b?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1507838153414-b4b713384ebd?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1459749411177-0473ef716175?w=400&h=300&fit=crop'
  ],
  
  // 社交类活动
  social: [
    'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1560416313-0481c6839f93?w=400&h=300&fit=crop',
    'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=400&h=300&fit=crop'
  ]
}

// 渐变色背景库
const gradientBackgrounds = [
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
  'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
  'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
  'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
  'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
  'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
  'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
  'linear-gradient(135deg, #ff6e7f 0%, #bfe9ff 100%)',
  'linear-gradient(135deg, #e0c3fc 0%, #8ec5fc 100%)',
  'linear-gradient(135deg, #f8b500 0%, #fceabb 100%)',
  'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
  'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
  'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)'
]

/**
 * 获取随机图片
 * @param {string} category - 图片分类：club, activity, sports, academic, arts, music, social
 * @returns {string} 图片 URL
 */
export function getRandomImage(category = 'activity') {
  const images = imageCategories[category] || imageCategories.activity
  const randomIndex = Math.floor(Math.random() * images.length)
  return images[randomIndex]
}

/**
 * 根据关键词获取相关图片
 * @param {string} keyword - 关键词
 * @returns {string} 图片 URL
 */
export function getImageByKeyword(keyword) {
  if (!keyword) return getRandomImage('activity')
  
  const lowerKeyword = keyword.toLowerCase()
  
  // 根据关键词匹配分类
  if (lowerKeyword.includes('体育') || lowerKeyword.includes('运动') || lowerKeyword.includes('跑') || lowerKeyword.includes('球')) {
    return getRandomImage('sports')
  } else if (lowerKeyword.includes('学术') || lowerKeyword.includes('讲座') || lowerKeyword.includes('会议')) {
    return getRandomImage('academic')
  } else if (lowerKeyword.includes('艺术') || lowerKeyword.includes('画') || lowerKeyword.includes('设计')) {
    return getRandomImage('arts')
  } else if (lowerKeyword.includes('音乐') || lowerKeyword.includes('唱歌') || lowerKeyword.includes('演唱会')) {
    return getRandomImage('music')
  } else if (lowerKeyword.includes('社交') || lowerKeyword.includes('聚会') || lowerKeyword.includes('联谊')) {
    return getRandomImage('social')
  }
  
  return getRandomImage('activity')
}

/**
 * 获取随机渐变背景
 * @returns {string} CSS 渐变样式
 */
export function getRandomGradient() {
  const randomIndex = Math.floor(Math.random() * gradientBackgrounds.length)
  return gradientBackgrounds[randomIndex]
}

/**
 * 根据标题生成稳定的图片 URL（相同标题总是返回相同图片）
 * @param {string} title - 标题
 * @param {string} category - 分类
 * @returns {string} 图片 URL
 */
export function getStableImage(title, category = 'activity') {
  const images = imageCategories[category] || imageCategories.activity
  const hash = title.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)
  const index = hash % images.length
  return images[index]
}

/**
 * 生成图片库 HTML（用于浏览器预览）
 * @returns {string} HTML 字符串
 */
export function generateImageLibraryHTML() {
  let html = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>社团活动图片库</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      background: #f5f5f5;
      padding: 20px;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
    }
    h1 {
      text-align: center;
      color: #333;
      margin-bottom: 40px;
      font-size: 32px;
    }
    .category {
      margin-bottom: 40px;
    }
    .category-title {
      font-size: 24px;
      color: #667eea;
      margin-bottom: 20px;
      padding-left: 10px;
      border-left: 4px solid #667eea;
    }
    .image-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }
    .image-card {
      background: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      transition: transform 0.3s ease;
    }
    .image-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    }
    .image-card img {
      width: 100%;
      height: 200px;
      object-fit: cover;
    }
    .image-url {
      padding: 12px;
      font-size: 12px;
      color: #666;
      word-break: break-all;
      background: #f9f9f9;
    }
    .copy-btn {
      display: block;
      width: 100%;
      padding: 8px;
      background: #667eea;
      color: #fff;
      border: none;
      cursor: pointer;
      font-size: 14px;
      transition: background 0.3s;
    }
    .copy-btn:hover {
      background: #5568d3;
    }
    .gradient-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 15px;
    }
    .gradient-card {
      height: 100px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-size: 12px;
      text-shadow: 0 1px 2px rgba(0,0,0,0.2);
      cursor: pointer;
      transition: transform 0.3s;
    }
    .gradient-card:hover {
      transform: scale(1.05);
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>📸 社团活动图片库</h1>
  `
  
  // 添加图片分类
  for (const [category, images] of Object.entries(imageCategories)) {
    html += `
      <div class="category">
        <h2 class="category-title">${getCategoryName(category)}</h2>
        <div class="image-grid">
    `
    
    images.forEach((imageUrl, index) => {
      html += `
        <div class="image-card">
          <img src="${imageUrl}" alt="${category}-${index}">
          <div class="image-url">${imageUrl}</div>
          <button class="copy-btn" onclick="copyUrl('${imageUrl}')">复制 URL</button>
        </div>
      `
    })
    
    html += `
        </div>
      </div>
    `
  }
  
  // 添加渐变背景
  html += `
    <div class="category">
      <h2 class="category-title">🎨 渐变背景库</h2>
      <div class="gradient-grid">
  `
  
  gradientBackgrounds.forEach((gradient, index) => {
    html += `
      <div class="gradient-card" style="background: ${gradient}" onclick="copyGradient('${gradient}')">
        渐变 ${index + 1}
      </div>
    `
  })
  
  html += `
      </div>
    </div>
  </div>
  
  <script>
    function copyUrl(url) {
      navigator.clipboard.writeText(url).then(() => {
        alert('URL 已复制到剪贴板！')
      }).catch(err => {
        prompt('请手动复制 URL:', url)
      })
    }
    
    function copyGradient(gradient) {
      navigator.clipboard.writeText(gradient).then(() => {
        alert('渐变样式已复制到剪贴板！')
      }).catch(err => {
        prompt('请手动复制渐变样式:', gradient)
      })
    }
  <\/script>
</body>
</html>
  `
  
  return html
}

/**
 * 获取分类中文名
 */
function getCategoryName(category) {
  const names = {
    club: '社团相关',
    activity: '活动相关',
    sports: '体育运动',
    academic: '学术讲座',
    arts: '艺术创作',
    music: '音乐表演',
    social: '社交聚会'
  }
  return names[category] || category
}

export default {
  getRandomImage,
  getImageByKeyword,
  getRandomGradient,
  getStableImage,
  generateImageLibraryHTML
}
