// 使用localStorage作为数据存储方式

const STORAGE_KEYS = {
  words: 'words',
  progress: 'progress'
};

function createMemoryStorage() {
  const data = {};
  return {
    getItem(key) {
      return Object.prototype.hasOwnProperty.call(data, key) ? data[key] : null;
    },
    setItem(key, value) {
      data[key] = String(value);
    },
    removeItem(key) {
      delete data[key];
    }
  };
}

function getStorage() {
  if (typeof localStorage !== 'undefined') {
    return localStorage;
  }

  if (typeof global !== 'undefined') {
    if (!global.__wordStarMemoryStorage) {
      global.__wordStarMemoryStorage = createMemoryStorage();
    }
    return global.__wordStarMemoryStorage;
  }

  return createMemoryStorage();
}

function readJSON(key, fallback) {
  const storage = getStorage();
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function writeJSON(key, value) {
  const storage = getStorage();
  storage.setItem(key, JSON.stringify(value));
}

function ensureProgressShape(progress) {
  const normalized = {};
  Object.entries(progress || {}).forEach(([wordId, value]) => {
    if (value && typeof value === 'object') {
      normalized[wordId] = {
        status: Number(value.status) || 0,
        lastReviewed: Number(value.lastReviewed) || Date.now()
      };
    }
  });
  return normalized;
}

// 初始化数据
function initData() {
  // 初始化单词数据
  if (!readJSON(STORAGE_KEYS.words, null)) {
    const words = [
      // 一年级单词（一起点）
      // 上册（基础认知）
      // 数字 1-10
      { id: 1, grade: 1, unit: 1, english: 'one', chinese: '一', part_of_speech: 'num', category: '数字' },
      { id: 2, grade: 1, unit: 1, english: 'two', chinese: '二', part_of_speech: 'num', category: '数字' },
      { id: 3, grade: 1, unit: 1, english: 'three', chinese: '三', part_of_speech: 'num', category: '数字' },
      { id: 4, grade: 1, unit: 1, english: 'four', chinese: '四', part_of_speech: 'num', category: '数字' },
      { id: 5, grade: 1, unit: 1, english: 'five', chinese: '五', part_of_speech: 'num', category: '数字' },
      { id: 6, grade: 1, unit: 1, english: 'six', chinese: '六', part_of_speech: 'num', category: '数字' },
      { id: 7, grade: 1, unit: 1, english: 'seven', chinese: '七', part_of_speech: 'num', category: '数字' },
      { id: 8, grade: 1, unit: 1, english: 'eight', chinese: '八', part_of_speech: 'num', category: '数字' },
      { id: 9, grade: 1, unit: 1, english: 'nine', chinese: '九', part_of_speech: 'num', category: '数字' },
      { id: 10, grade: 1, unit: 1, english: 'ten', chinese: '十', part_of_speech: 'num', category: '数字' },
      // 颜色
      { id: 11, grade: 1, unit: 1, english: 'red', chinese: '红色', part_of_speech: 'adj', category: '颜色' },
      { id: 12, grade: 1, unit: 1, english: 'blue', chinese: '蓝色', part_of_speech: 'adj', category: '颜色' },
      { id: 13, grade: 1, unit: 1, english: 'yellow', chinese: '黄色', part_of_speech: 'adj', category: '颜色' },
      { id: 14, grade: 1, unit: 1, english: 'green', chinese: '绿色', part_of_speech: 'adj', category: '颜色' },
      { id: 15, grade: 1, unit: 1, english: 'black', chinese: '黑色', part_of_speech: 'adj', category: '颜色' },
      { id: 16, grade: 1, unit: 1, english: 'white', chinese: '白色', part_of_speech: 'adj', category: '颜色' },
      { id: 17, grade: 1, unit: 1, english: 'orange', chinese: '橙色', part_of_speech: 'adj', category: '颜色' },
      { id: 18, grade: 1, unit: 1, english: 'pink', chinese: '粉色', part_of_speech: 'adj', category: '颜色' },
      // 动物
      { id: 19, grade: 1, unit: 1, english: 'cat', chinese: '猫', part_of_speech: 'n', category: '动物' },
      { id: 20, grade: 1, unit: 1, english: 'dog', chinese: '狗', part_of_speech: 'n', category: '动物' },
      { id: 21, grade: 1, unit: 1, english: 'bird', chinese: '鸟', part_of_speech: 'n', category: '动物' },
      { id: 22, grade: 1, unit: 1, english: 'fish', chinese: '鱼', part_of_speech: 'n', category: '动物' },
      { id: 23, grade: 1, unit: 1, english: 'pig', chinese: '猪', part_of_speech: 'n', category: '动物' },
      { id: 24, grade: 1, unit: 1, english: 'duck', chinese: '鸭子', part_of_speech: 'n', category: '动物' },
      { id: 25, grade: 1, unit: 1, english: 'cow', chinese: '牛', part_of_speech: 'n', category: '动物' },
      { id: 26, grade: 1, unit: 1, english: 'rabbit', chinese: '兔子', part_of_speech: 'n', category: '动物' },
      // 家庭成员
      { id: 27, grade: 1, unit: 1, english: 'dad', chinese: '爸爸', part_of_speech: 'n', category: '家庭成员' },
      { id: 28, grade: 1, unit: 1, english: 'mum', chinese: '妈妈', part_of_speech: 'n', category: '家庭成员' },
      { id: 29, grade: 1, unit: 1, english: 'grandpa', chinese: '爷爷', part_of_speech: 'n', category: '家庭成员' },
      { id: 30, grade: 1, unit: 1, english: 'grandma', chinese: '奶奶', part_of_speech: 'n', category: '家庭成员' },
      { id: 31, grade: 1, unit: 1, english: 'brother', chinese: '兄弟', part_of_speech: 'n', category: '家庭成员' },
      { id: 32, grade: 1, unit: 1, english: 'sister', chinese: '姐妹', part_of_speech: 'n', category: '家庭成员' },
      // 学习用品
      { id: 33, grade: 1, unit: 1, english: 'book', chinese: '书', part_of_speech: 'n', category: '学习用品' },
      { id: 34, grade: 1, unit: 1, english: 'ruler', chinese: '尺子', part_of_speech: 'n', category: '学习用品' },
      { id: 35, grade: 1, unit: 1, english: 'pencil', chinese: '铅笔', part_of_speech: 'n', category: '学习用品' },
      { id: 36, grade: 1, unit: 1, english: 'schoolbag', chinese: '书包', part_of_speech: 'n', category: '学习用品' },
      { id: 37, grade: 1, unit: 1, english: 'pen', chinese: '钢笔', part_of_speech: 'n', category: '学习用品' },
      { id: 38, grade: 1, unit: 1, english: 'eraser', chinese: '橡皮', part_of_speech: 'n', category: '学习用品' },
      // 身体部位
      { id: 39, grade: 1, unit: 1, english: 'face', chinese: '脸', part_of_speech: 'n', category: '身体部位' },
      { id: 40, grade: 1, unit: 1, english: 'ear', chinese: '耳朵', part_of_speech: 'n', category: '身体部位' },
      { id: 41, grade: 1, unit: 1, english: 'eye', chinese: '眼睛', part_of_speech: 'n', category: '身体部位' },
      { id: 42, grade: 1, unit: 1, english: 'nose', chinese: '鼻子', part_of_speech: 'n', category: '身体部位' },
      { id: 43, grade: 1, unit: 1, english: 'mouth', chinese: '嘴巴', part_of_speech: 'n', category: '身体部位' },
      { id: 44, grade: 1, unit: 1, english: 'hand', chinese: '手', part_of_speech: 'n', category: '身体部位' },
      { id: 45, grade: 1, unit: 1, english: 'foot', chinese: '脚', part_of_speech: 'n', category: '身体部位' },
      // 下册（场景拓展）
      // 日常物品
      { id: 46, grade: 1, unit: 2, english: 'chair', chinese: '椅子', part_of_speech: 'n', category: '日常物品' },
      { id: 47, grade: 1, unit: 2, english: 'desk', chinese: '书桌', part_of_speech: 'n', category: '日常物品' },
      { id: 48, grade: 1, unit: 2, english: 'door', chinese: '门', part_of_speech: 'n', category: '日常物品' },
      { id: 49, grade: 1, unit: 2, english: 'window', chinese: '窗户', part_of_speech: 'n', category: '日常物品' },
      { id: 50, grade: 1, unit: 2, english: 'bed', chinese: '床', part_of_speech: 'n', category: '日常物品' },
      { id: 51, grade: 1, unit: 2, english: 'table', chinese: '桌子', part_of_speech: 'n', category: '日常物品' },
      { id: 52, grade: 1, unit: 2, english: 'lamp', chinese: '灯', part_of_speech: 'n', category: '日常物品' },
      { id: 53, grade: 1, unit: 2, english: 'clock', chinese: '时钟', part_of_speech: 'n', category: '日常物品' },
      // 食物饮料
      { id: 54, grade: 1, unit: 2, english: 'apple', chinese: '苹果', part_of_speech: 'n', category: '食物饮料' },
      { id: 55, grade: 1, unit: 2, english: 'banana', chinese: '香蕉', part_of_speech: 'n', category: '食物饮料' },
      { id: 56, grade: 1, unit: 2, english: 'pear', chinese: '梨', part_of_speech: 'n', category: '食物饮料' },
      { id: 57, grade: 1, unit: 2, english: 'orange', chinese: '橙子', part_of_speech: 'n', category: '食物饮料' },
      { id: 58, grade: 1, unit: 2, english: 'milk', chinese: '牛奶', part_of_speech: 'n', category: '食物饮料' },
      { id: 59, grade: 1, unit: 2, english: 'water', chinese: '水', part_of_speech: 'n', category: '食物饮料' },
      { id: 60, grade: 1, unit: 2, english: 'bread', chinese: '面包', part_of_speech: 'n', category: '食物饮料' },
      { id: 61, grade: 1, unit: 2, english: 'egg', chinese: '鸡蛋', part_of_speech: 'n', category: '食物饮料' },
      // 动作
      { id: 62, grade: 1, unit: 2, english: 'run', chinese: '跑', part_of_speech: 'v', category: '动作' },
      { id: 63, grade: 1, unit: 2, english: 'jump', chinese: '跳', part_of_speech: 'v', category: '动作' },
      { id: 64, grade: 1, unit: 2, english: 'walk', chinese: '走', part_of_speech: 'v', category: '动作' },
      { id: 65, grade: 1, unit: 2, english: 'sit', chinese: '坐', part_of_speech: 'v', category: '动作' },
      { id: 66, grade: 1, unit: 2, english: 'stand', chinese: '站', part_of_speech: 'v', category: '动作' },
      { id: 67, grade: 1, unit: 2, english: 'sing', chinese: '唱歌', part_of_speech: 'v', category: '动作' },
      { id: 68, grade: 1, unit: 2, english: 'dance', chinese: '跳舞', part_of_speech: 'v', category: '动作' },
      { id: 69, grade: 1, unit: 2, english: 'draw', chinese: '画画', part_of_speech: 'v', category: '动作' },
      // 天气
      { id: 70, grade: 1, unit: 2, english: 'sunny', chinese: '晴天', part_of_speech: 'adj', category: '天气' },
      { id: 71, grade: 1, unit: 2, english: 'rainy', chinese: '雨天', part_of_speech: 'adj', category: '天气' },
      { id: 72, grade: 1, unit: 2, english: 'cloudy', chinese: '多云', part_of_speech: 'adj', category: '天气' },
      { id: 73, grade: 1, unit: 2, english: 'windy', chinese: ' windy', part_of_speech: 'adj', category: '天气' },
      { id: 74, grade: 1, unit: 2, english: 'snowy', chinese: ' snowy', part_of_speech: 'adj', category: '天气' },
      // 交通工具
      { id: 75, grade: 1, unit: 2, english: 'car', chinese: '汽车', part_of_speech: 'n', category: '交通工具' },
      { id: 76, grade: 1, unit: 2, english: 'bus', chinese: '公共汽车', part_of_speech: 'n', category: '交通工具' },
      { id: 77, grade: 1, unit: 2, english: 'bike', chinese: '自行车', part_of_speech: 'n', category: '交通工具' },
      { id: 78, grade: 1, unit: 2, english: 'plane', chinese: '飞机', part_of_speech: 'n', category: '交通工具' },
      { id: 79, grade: 1, unit: 2, english: 'ship', chinese: '船', part_of_speech: 'n', category: '交通工具' },
      { id: 80, grade: 1, unit: 2, english: 'train', chinese: '火车', part_of_speech: 'n', category: '交通工具' },
      
      // 二年级单词（一起点）
      // 上册
      // 学校生活
      { id: 81, grade: 2, unit: 1, english: 'classroom', chinese: '教室', part_of_speech: 'n', category: '学校生活' },
      { id: 82, grade: 2, unit: 1, english: 'teacher', chinese: '老师', part_of_speech: 'n', category: '学校生活' },
      { id: 83, grade: 2, unit: 1, english: 'student', chinese: '学生', part_of_speech: 'n', category: '学校生活' },
      { id: 84, grade: 2, unit: 1, english: 'blackboard', chinese: '黑板', part_of_speech: 'n', category: '学校生活' },
      { id: 85, grade: 2, unit: 1, english: 'desk', chinese: '书桌', part_of_speech: 'n', category: '学校生活' },
      { id: 86, grade: 2, unit: 1, english: 'chair', chinese: '椅子', part_of_speech: 'n', category: '学校生活' },
      { id: 87, grade: 2, unit: 1, english: 'book', chinese: '书', part_of_speech: 'n', category: '学校生活' },
      { id: 88, grade: 2, unit: 1, english: 'pencil', chinese: '铅笔', part_of_speech: 'n', category: '学校生活' },
      // 时间
      { id: 89, grade: 2, unit: 1, english: 'morning', chinese: '早上', part_of_speech: 'n', category: '时间' },
      { id: 90, grade: 2, unit: 1, english: 'afternoon', chinese: '下午', part_of_speech: 'n', category: '时间' },
      { id: 91, grade: 2, unit: 1, english: 'evening', chinese: '晚上', part_of_speech: 'n', category: '时间' },
      { id: 92, grade: 2, unit: 1, english: 'night', chinese: '夜晚', part_of_speech: 'n', category: '时间' },
      { id: 93, grade: 2, unit: 1, english: 'clock', chinese: '时钟', part_of_speech: 'n', category: '时间' },
      { id: 94, grade: 2, unit: 1, english: 'hour', chinese: '小时', part_of_speech: 'n', category: '时间' },
      { id: 95, grade: 2, unit: 1, english: 'minute', chinese: '分钟', part_of_speech: 'n', category: '时间' },
      // 季节
      { id: 96, grade: 2, unit: 1, english: 'spring', chinese: '春天', part_of_speech: 'n', category: '季节' },
      { id: 97, grade: 2, unit: 1, english: 'summer', chinese: '夏天', part_of_speech: 'n', category: '季节' },
      { id: 98, grade: 2, unit: 1, english: 'autumn', chinese: '秋天', part_of_speech: 'n', category: '季节' },
      { id: 99, grade: 2, unit: 1, english: 'winter', chinese: '冬天', part_of_speech: 'n', category: '季节' },
      // 衣服
      { id: 100, grade: 2, unit: 1, english: 'shirt', chinese: '衬衫', part_of_speech: 'n', category: '衣服' },
      { id: 101, grade: 2, unit: 1, english: 'T-shirt', chinese: 'T恤', part_of_speech: 'n', category: '衣服' },
      { id: 102, grade: 2, unit: 1, english: 'skirt', chinese: '裙子', part_of_speech: 'n', category: '衣服' },
      { id: 103, grade: 2, unit: 1, english: 'dress', chinese: '连衣裙', part_of_speech: 'n', category: '衣服' },
      { id: 104, grade: 2, unit: 1, english: 'pants', chinese: '裤子', part_of_speech: 'n', category: '衣服' },
      { id: 105, grade: 2, unit: 1, english: 'shorts', chinese: '短裤', part_of_speech: 'n', category: '衣服' },
      { id: 106, grade: 2, unit: 1, english: 'shoes', chinese: '鞋子', part_of_speech: 'n', category: '衣服' },
      { id: 107, grade: 2, unit: 1, english: 'socks', chinese: '袜子', part_of_speech: 'n', category: '衣服' },
      // 动作
      { id: 108, grade: 2, unit: 1, english: 'read', chinese: '读', part_of_speech: 'v', category: '动作' },
      { id: 109, grade: 2, unit: 1, english: 'write', chinese: '写', part_of_speech: 'v', category: '动作' },
      { id: 110, grade: 2, unit: 1, english: 'draw', chinese: '画', part_of_speech: 'v', category: '动作' },
      { id: 111, grade: 2, unit: 1, english: 'sing', chinese: '唱歌', part_of_speech: 'v', category: '动作' },
      { id: 112, grade: 2, unit: 1, english: 'dance', chinese: '跳舞', part_of_speech: 'v', category: '动作' },
      { id: 113, grade: 2, unit: 1, english: 'swim', chinese: '游泳', part_of_speech: 'v', category: '动作' },
      { id: 114, grade: 2, unit: 1, english: 'run', chinese: '跑', part_of_speech: 'v', category: '动作' },
      { id: 115, grade: 2, unit: 1, english: 'play', chinese: '玩', part_of_speech: 'v', category: '动作' },
      // 下册
      // 食物
      { id: 116, grade: 2, unit: 2, english: 'rice', chinese: '米饭', part_of_speech: 'n', category: '食物' },
      { id: 117, grade: 2, unit: 2, english: 'noodles', chinese: '面条', part_of_speech: 'n', category: '食物' },
      { id: 118, grade: 2, unit: 2, english: 'dumpling', chinese: '饺子', part_of_speech: 'n', category: '食物' },
      { id: 119, grade: 2, unit: 2, english: 'soup', chinese: '汤', part_of_speech: 'n', category: '食物' },
      { id: 120, grade: 2, unit: 2, english: 'chicken', chinese: '鸡肉', part_of_speech: 'n', category: '食物' },
      { id: 121, grade: 2, unit: 2, english: 'fish', chinese: '鱼', part_of_speech: 'n', category: '食物' },
      { id: 122, grade: 2, unit: 2, english: 'vegetable', chinese: '蔬菜', part_of_speech: 'n', category: '食物' },
      { id: 123, grade: 2, unit: 2, english: 'fruit', chinese: '水果', part_of_speech: 'n', category: '食物' },
      // 职业
      { id: 124, grade: 2, unit: 2, english: 'doctor', chinese: '医生', part_of_speech: 'n', category: '职业' },
      { id: 125, grade: 2, unit: 2, english: 'nurse', chinese: '护士', part_of_speech: 'n', category: '职业' },
      { id: 126, grade: 2, unit: 2, english: 'teacher', chinese: '老师', part_of_speech: 'n', category: '职业' },
      { id: 127, grade: 2, unit: 2, english: 'driver', chinese: '司机', part_of_speech: 'n', category: '职业' },
      { id: 128, grade: 2, unit: 2, english: 'farmer', chinese: '农民', part_of_speech: 'n', category: '职业' },
      { id: 129, grade: 2, unit: 2, english: 'worker', chinese: '工人', part_of_speech: 'n', category: '职业' },
      { id: 130, grade: 2, unit: 2, english: 'cook', chinese: '厨师', part_of_speech: 'n', category: '职业' },
      { id: 131, grade: 2, unit: 2, english: 'policeman', chinese: '警察', part_of_speech: 'n', category: '职业' },
      // 地点
      { id: 132, grade: 2, unit: 2, english: 'school', chinese: '学校', part_of_speech: 'n', category: '地点' },
      { id: 133, grade: 2, unit: 2, english: 'hospital', chinese: '医院', part_of_speech: 'n', category: '地点' },
      { id: 134, grade: 2, unit: 2, english: 'park', chinese: '公园', part_of_speech: 'n', category: '地点' },
      { id: 135, grade: 2, unit: 2, english: 'zoo', chinese: '动物园', part_of_speech: 'n', category: '地点' },
      { id: 136, grade: 2, unit: 2, english: 'supermarket', chinese: '超市', part_of_speech: 'n', category: '地点' },
      { id: 137, grade: 2, unit: 2, english: 'library', chinese: '图书馆', part_of_speech: 'n', category: '地点' },
      { id: 138, grade: 2, unit: 2, english: 'cinema', chinese: '电影院', part_of_speech: 'n', category: '地点' },
      { id: 139, grade: 2, unit: 2, english: 'bookstore', chinese: '书店', part_of_speech: 'n', category: '地点' },
      // 数字 11-20
      { id: 140, grade: 2, unit: 2, english: 'eleven', chinese: '十一', part_of_speech: 'num', category: '数字' },
      { id: 141, grade: 2, unit: 2, english: 'twelve', chinese: '十二', part_of_speech: 'num', category: '数字' },
      { id: 142, grade: 2, unit: 2, english: 'thirteen', chinese: '十三', part_of_speech: 'num', category: '数字' },
      { id: 143, grade: 2, unit: 2, english: 'fourteen', chinese: '十四', part_of_speech: 'num', category: '数字' },
      { id: 144, grade: 2, unit: 2, english: 'fifteen', chinese: '十五', part_of_speech: 'num', category: '数字' },
      { id: 145, grade: 2, unit: 2, english: 'sixteen', chinese: '十六', part_of_speech: 'num', category: '数字' },
      { id: 146, grade: 2, unit: 2, english: 'seventeen', chinese: '十七', part_of_speech: 'num', category: '数字' },
      { id: 147, grade: 2, unit: 2, english: 'eighteen', chinese: '十八', part_of_speech: 'num', category: '数字' },
      { id: 148, grade: 2, unit: 2, english: 'nineteen', chinese: '十九', part_of_speech: 'num', category: '数字' },
      { id: 149, grade: 2, unit: 2, english: 'twenty', chinese: '二十', part_of_speech: 'num', category: '数字' },
      // 形容词
      { id: 150, grade: 2, unit: 2, english: 'big', chinese: '大的', part_of_speech: 'adj', category: '形容词' },
      { id: 151, grade: 2, unit: 2, english: 'small', chinese: '小的', part_of_speech: 'adj', category: '形容词' },
      { id: 152, grade: 2, unit: 2, english: 'tall', chinese: '高的', part_of_speech: 'adj', category: '形容词' },
      { id: 153, grade: 2, unit: 2, english: 'short', chinese: '矮的', part_of_speech: 'adj', category: '形容词' },
      { id: 154, grade: 2, unit: 2, english: 'long', chinese: '长的', part_of_speech: 'adj', category: '形容词' },
      { id: 155, grade: 2, unit: 2, english: 'fat', chinese: '胖的', part_of_speech: 'adj', category: '形容词' },
      { id: 156, grade: 2, unit: 2, english: 'thin', chinese: '瘦的', part_of_speech: 'adj', category: '形容词' },
      { id: 157, grade: 2, unit: 2, english: 'happy', chinese: '开心的', part_of_speech: 'adj', category: '形容词' },
      { id: 158, grade: 2, unit: 2, english: 'sad', chinese: '伤心的', part_of_speech: 'adj', category: '形容词' },
      
      // 三年级单词（三起点 / 一起点通用）
      // 上册
      // Unit 1 文具
      { id: 159, grade: 3, unit: 1, english: 'ruler', chinese: '尺子', part_of_speech: 'n', category: '文具' },
      { id: 160, grade: 3, unit: 1, english: 'pencil', chinese: '铅笔', part_of_speech: 'n', category: '文具' },
      { id: 161, grade: 3, unit: 1, english: 'eraser', chinese: '橡皮', part_of_speech: 'n', category: '文具' },
      { id: 162, grade: 3, unit: 1, english: 'crayon', chinese: '蜡笔', part_of_speech: 'n', category: '文具' },
      { id: 163, grade: 3, unit: 1, english: 'bag', chinese: '书包', part_of_speech: 'n', category: '文具' },
      { id: 164, grade: 3, unit: 1, english: 'pen', chinese: '钢笔', part_of_speech: 'n', category: '文具' },
      { id: 165, grade: 3, unit: 1, english: 'pencil box', chinese: '铅笔盒', part_of_speech: 'n', category: '文具' },
      { id: 166, grade: 3, unit: 1, english: 'book', chinese: '书', part_of_speech: 'n', category: '文具' },
      { id: 167, grade: 3, unit: 1, english: 'school', chinese: '学校', part_of_speech: 'n', category: '文具' },
      // Unit 2 颜色
      { id: 168, grade: 3, unit: 2, english: 'red', chinese: '红色', part_of_speech: 'adj', category: '颜色' },
      { id: 169, grade: 3, unit: 2, english: 'green', chinese: '绿色', part_of_speech: 'adj', category: '颜色' },
      { id: 170, grade: 3, unit: 2, english: 'yellow', chinese: '黄色', part_of_speech: 'adj', category: '颜色' },
      { id: 171, grade: 3, unit: 2, english: 'blue', chinese: '蓝色', part_of_speech: 'adj', category: '颜色' },
      { id: 172, grade: 3, unit: 2, english: 'black', chinese: '黑色', part_of_speech: 'adj', category: '颜色' },
      { id: 173, grade: 3, unit: 2, english: 'brown', chinese: '棕色', part_of_speech: 'adj', category: '颜色' },
      { id: 174, grade: 3, unit: 2, english: 'white', chinese: '白色', part_of_speech: 'adj', category: '颜色' },
      { id: 175, grade: 3, unit: 2, english: 'orange', chinese: '橙色', part_of_speech: 'adj', category: '颜色' },
      // Unit 3 身体部位
      { id: 176, grade: 3, unit: 3, english: 'face', chinese: '脸', part_of_speech: 'n', category: '身体部位' },
      { id: 177, grade: 3, unit: 3, english: 'ear', chinese: '耳朵', part_of_speech: 'n', category: '身体部位' },
      { id: 178, grade: 3, unit: 3, english: 'eye', chinese: '眼睛', part_of_speech: 'n', category: '身体部位' },
      { id: 179, grade: 3, unit: 3, english: 'nose', chinese: '鼻子', part_of_speech: 'n', category: '身体部位' },
      { id: 180, grade: 3, unit: 3, english: 'mouth', chinese: '嘴巴', part_of_speech: 'n', category: '身体部位' },
      { id: 181, grade: 3, unit: 3, english: 'arm', chinese: '胳膊', part_of_speech: 'n', category: '身体部位' },
      { id: 182, grade: 3, unit: 3, english: 'hand', chinese: '手', part_of_speech: 'n', category: '身体部位' },
      { id: 183, grade: 3, unit: 3, english: 'head', chinese: '头', part_of_speech: 'n', category: '身体部位' },
      { id: 184, grade: 3, unit: 3, english: 'body', chinese: '身体', part_of_speech: 'n', category: '身体部位' },
      { id: 185, grade: 3, unit: 3, english: 'leg', chinese: '腿', part_of_speech: 'n', category: '身体部位' },
      { id: 186, grade: 3, unit: 3, english: 'foot', chinese: '脚', part_of_speech: 'n', category: '身体部位' },
      // Unit 4 动物
      { id: 187, grade: 3, unit: 4, english: 'cat', chinese: '猫', part_of_speech: 'n', category: '动物' },
      { id: 188, grade: 3, unit: 4, english: 'dog', chinese: '狗', part_of_speech: 'n', category: '动物' },
      { id: 189, grade: 3, unit: 4, english: 'monkey', chinese: '猴子', part_of_speech: 'n', category: '动物' },
      { id: 190, grade: 3, unit: 4, english: 'panda', chinese: '熊猫', part_of_speech: 'n', category: '动物' },
      { id: 191, grade: 3, unit: 4, english: 'bird', chinese: '鸟', part_of_speech: 'n', category: '动物' },
      { id: 192, grade: 3, unit: 4, english: 'tiger', chinese: '老虎', part_of_speech: 'n', category: '动物' },
      { id: 193, grade: 3, unit: 4, english: 'elephant', chinese: '大象', part_of_speech: 'n', category: '动物' },
      { id: 194, grade: 3, unit: 4, english: 'fish', chinese: '鱼', part_of_speech: 'n', category: '动物' },
      { id: 195, grade: 3, unit: 4, english: 'bear', chinese: '熊', part_of_speech: 'n', category: '动物' },
      { id: 196, grade: 3, unit: 4, english: 'duck', chinese: '鸭子', part_of_speech: 'n', category: '动物' },
      { id: 197, grade: 3, unit: 4, english: 'pig', chinese: '猪', part_of_speech: 'n', category: '动物' },
      // Unit 5 食物
      { id: 198, grade: 3, unit: 5, english: 'bread', chinese: '面包', part_of_speech: 'n', category: '食物' },
      { id: 199, grade: 3, unit: 5, english: 'juice', chinese: '果汁', part_of_speech: 'n', category: '食物' },
      { id: 200, grade: 3, unit: 5, english: 'egg', chinese: '鸡蛋', part_of_speech: 'n', category: '食物' },
      { id: 201, grade: 3, unit: 5, english: 'milk', chinese: '牛奶', part_of_speech: 'n', category: '食物' },
      { id: 202, grade: 3, unit: 5, english: 'water', chinese: '水', part_of_speech: 'n', category: '食物' },
      { id: 203, grade: 3, unit: 5, english: 'cake', chinese: '蛋糕', part_of_speech: 'n', category: '食物' },
      { id: 204, grade: 3, unit: 5, english: 'fish', chinese: '鱼', part_of_speech: 'n', category: '食物' },
      { id: 205, grade: 3, unit: 5, english: 'rice', chinese: '米饭', part_of_speech: 'n', category: '食物' },
      // Unit 6 数字
      { id: 206, grade: 3, unit: 6, english: 'one', chinese: '一', part_of_speech: 'num', category: '数字' },
      { id: 207, grade: 3, unit: 6, english: 'two', chinese: '二', part_of_speech: 'num', category: '数字' },
      { id: 208, grade: 3, unit: 6, english: 'three', chinese: '三', part_of_speech: 'num', category: '数字' },
      { id: 209, grade: 3, unit: 6, english: 'four', chinese: '四', part_of_speech: 'num', category: '数字' },
      { id: 210, grade: 3, unit: 6, english: 'five', chinese: '五', part_of_speech: 'num', category: '数字' },
      { id: 211, grade: 3, unit: 6, english: 'six', chinese: '六', part_of_speech: 'num', category: '数字' },
      { id: 212, grade: 3, unit: 6, english: 'seven', chinese: '七', part_of_speech: 'num', category: '数字' },
      { id: 213, grade: 3, unit: 6, english: 'eight', chinese: '八', part_of_speech: 'num', category: '数字' },
      { id: 214, grade: 3, unit: 6, english: 'nine', chinese: '九', part_of_speech: 'num', category: '数字' },
      { id: 215, grade: 3, unit: 6, english: 'ten', chinese: '十', part_of_speech: 'num', category: '数字' },
      // 下册
      // Unit 1 国家与国籍
      { id: 216, grade: 3, unit: 7, english: 'UK', chinese: '英国', part_of_speech: 'n', category: '国家与国籍' },
      { id: 217, grade: 3, unit: 7, english: 'Canada', chinese: '加拿大', part_of_speech: 'n', category: '国家与国籍' },
      { id: 218, grade: 3, unit: 7, english: 'USA', chinese: '美国', part_of_speech: 'n', category: '国家与国籍' },
      { id: 219, grade: 3, unit: 7, english: 'China', chinese: '中国', part_of_speech: 'n', category: '国家与国籍' },
      { id: 220, grade: 3, unit: 7, english: 'she', chinese: '她', part_of_speech: 'pron', category: '国家与国籍' },
      { id: 221, grade: 3, unit: 7, english: 'he', chinese: '他', part_of_speech: 'pron', category: '国家与国籍' },
      { id: 222, grade: 3, unit: 7, english: 'student', chinese: '学生', part_of_speech: 'n', category: '国家与国籍' },
      { id: 223, grade: 3, unit: 7, english: 'teacher', chinese: '老师', part_of_speech: 'n', category: '国家与国籍' },
      { id: 224, grade: 3, unit: 7, english: 'boy', chinese: '男孩', part_of_speech: 'n', category: '国家与国籍' },
      { id: 225, grade: 3, unit: 7, english: 'girl', chinese: '女孩', part_of_speech: 'n', category: '国家与国籍' },
      // Unit 2 家庭成员
      { id: 226, grade: 3, unit: 8, english: 'father', chinese: '父亲', part_of_speech: 'n', category: '家庭成员' },
      { id: 227, grade: 3, unit: 8, english: 'mother', chinese: '母亲', part_of_speech: 'n', category: '家庭成员' },
      { id: 228, grade: 3, unit: 8, english: 'dad', chinese: '爸爸', part_of_speech: 'n', category: '家庭成员' },
      { id: 229, grade: 3, unit: 8, english: 'mom', chinese: '妈妈', part_of_speech: 'n', category: '家庭成员' },
      { id: 230, grade: 3, unit: 8, english: 'man', chinese: '男人', part_of_speech: 'n', category: '家庭成员' },
      { id: 231, grade: 3, unit: 8, english: 'woman', chinese: '女人', part_of_speech: 'n', category: '家庭成员' },
      { id: 232, grade: 3, unit: 8, english: 'grandmother', chinese: '祖母', part_of_speech: 'n', category: '家庭成员' },
      { id: 233, grade: 3, unit: 8, english: 'grandfather', chinese: '祖父', part_of_speech: 'n', category: '家庭成员' },
      { id: 234, grade: 3, unit: 8, english: 'sister', chinese: '姐妹', part_of_speech: 'n', category: '家庭成员' },
      { id: 235, grade: 3, unit: 8, english: 'brother', chinese: '兄弟', part_of_speech: 'n', category: '家庭成员' },
      // Unit 3 形容词
      { id: 236, grade: 3, unit: 9, english: 'thin', chinese: '瘦的', part_of_speech: 'adj', category: '形容词' },
      { id: 237, grade: 3, unit: 9, english: 'fat', chinese: '胖的', part_of_speech: 'adj', category: '形容词' },
      { id: 238, grade: 3, unit: 9, english: 'tall', chinese: '高的', part_of_speech: 'adj', category: '形容词' },
      { id: 239, grade: 3, unit: 9, english: 'short', chinese: '矮的', part_of_speech: 'adj', category: '形容词' },
      { id: 240, grade: 3, unit: 9, english: 'long', chinese: '长的', part_of_speech: 'adj', category: '形容词' },
      { id: 241, grade: 3, unit: 9, english: 'small', chinese: '小的', part_of_speech: 'adj', category: '形容词' },
      { id: 242, grade: 3, unit: 9, english: 'big', chinese: '大的', part_of_speech: 'adj', category: '形容词' },
      { id: 243, grade: 3, unit: 9, english: 'giraffe', chinese: '长颈鹿', part_of_speech: 'n', category: '形容词' },
      { id: 244, grade: 3, unit: 9, english: 'so', chinese: '如此', part_of_speech: 'adv', category: '形容词' },
      { id: 245, grade: 3, unit: 9, english: 'children', chinese: '孩子们', part_of_speech: 'n', category: '形容词' },
      { id: 246, grade: 3, unit: 9, english: 'tail', chinese: '尾巴', part_of_speech: 'n', category: '形容词' },
      // Unit 4 位置
      { id: 247, grade: 3, unit: 10, english: 'on', chinese: '在...上面', part_of_speech: 'prep', category: '位置' },
      { id: 248, grade: 3, unit: 10, english: 'in', chinese: '在...里面', part_of_speech: 'prep', category: '位置' },
      { id: 249, grade: 3, unit: 10, english: 'under', chinese: '在...下面', part_of_speech: 'prep', category: '位置' },
      { id: 250, grade: 3, unit: 10, english: 'chair', chinese: '椅子', part_of_speech: 'n', category: '位置' },
      { id: 251, grade: 3, unit: 10, english: 'desk', chinese: '书桌', part_of_speech: 'n', category: '位置' },
      { id: 252, grade: 3, unit: 10, english: 'cap', chinese: '帽子', part_of_speech: 'n', category: '位置' },
      { id: 253, grade: 3, unit: 10, english: 'ball', chinese: '球', part_of_speech: 'n', category: '位置' },
      { id: 254, grade: 3, unit: 10, english: 'car', chinese: '汽车', part_of_speech: 'n', category: '位置' },
      { id: 255, grade: 3, unit: 10, english: 'boat', chinese: '船', part_of_speech: 'n', category: '位置' },
      { id: 256, grade: 3, unit: 10, english: 'map', chinese: '地图', part_of_speech: 'n', category: '位置' },
      { id: 257, grade: 3, unit: 10, english: 'toy', chinese: '玩具', part_of_speech: 'n', category: '位置' },
      { id: 258, grade: 3, unit: 10, english: 'box', chinese: '盒子', part_of_speech: 'n', category: '位置' },
      // Unit 5 水果
      { id: 259, grade: 3, unit: 11, english: 'pear', chinese: '梨', part_of_speech: 'n', category: '水果' },
      { id: 260, grade: 3, unit: 11, english: 'apple', chinese: '苹果', part_of_speech: 'n', category: '水果' },
      { id: 261, grade: 3, unit: 11, english: 'orange', chinese: '橙子', part_of_speech: 'n', category: '水果' },
      { id: 262, grade: 3, unit: 11, english: 'banana', chinese: '香蕉', part_of_speech: 'n', category: '水果' },
      { id: 263, grade: 3, unit: 11, english: 'watermelon', chinese: '西瓜', part_of_speech: 'n', category: '水果' },
      { id: 264, grade: 3, unit: 11, english: 'strawberry', chinese: '草莓', part_of_speech: 'n', category: '水果' },
      { id: 265, grade: 3, unit: 11, english: 'grape', chinese: '葡萄', part_of_speech: 'n', category: '水果' },
      { id: 266, grade: 3, unit: 11, english: 'buy', chinese: '买', part_of_speech: 'v', category: '水果' },
      { id: 267, grade: 3, unit: 11, english: 'fruit', chinese: '水果', part_of_speech: 'n', category: '水果' },
      // Unit 6 数字 11-20
      { id: 268, grade: 3, unit: 12, english: 'eleven', chinese: '十一', part_of_speech: 'num', category: '数字' },
      { id: 269, grade: 3, unit: 12, english: 'twelve', chinese: '十二', part_of_speech: 'num', category: '数字' },
      { id: 270, grade: 3, unit: 12, english: 'thirteen', chinese: '十三', part_of_speech: 'num', category: '数字' },
      { id: 271, grade: 3, unit: 12, english: 'fourteen', chinese: '十四', part_of_speech: 'num', category: '数字' },
      { id: 272, grade: 3, unit: 12, english: 'fifteen', chinese: '十五', part_of_speech: 'num', category: '数字' },
      { id: 273, grade: 3, unit: 12, english: 'sixteen', chinese: '十六', part_of_speech: 'num', category: '数字' },
      { id: 274, grade: 3, unit: 12, english: 'seventeen', chinese: '十七', part_of_speech: 'num', category: '数字' },
      { id: 275, grade: 3, unit: 12, english: 'eighteen', chinese: '十八', part_of_speech: 'num', category: '数字' },
      { id: 276, grade: 3, unit: 12, english: 'nineteen', chinese: '十九', part_of_speech: 'num', category: '数字' },
      { id: 277, grade: 3, unit: 12, english: 'twenty', chinese: '二十', part_of_speech: 'num', category: '数字' },
      
      // 四年级单词
      // 上册
      // Unit 1 教室
      { id: 278, grade: 4, unit: 1, english: 'classroom', chinese: '教室', part_of_speech: 'n', category: '教室' },
      { id: 279, grade: 4, unit: 1, english: 'window', chinese: '窗户', part_of_speech: 'n', category: '教室' },
      { id: 280, grade: 4, unit: 1, english: 'door', chinese: '门', part_of_speech: 'n', category: '教室' },
      { id: 281, grade: 4, unit: 1, english: 'picture', chinese: '图片', part_of_speech: 'n', category: '教室' },
      { id: 282, grade: 4, unit: 1, english: 'light', chinese: '灯', part_of_speech: 'n', category: '教室' },
      { id: 283, grade: 4, unit: 1, english: 'blackboard', chinese: '黑板', part_of_speech: 'n', category: '教室' },
      { id: 284, grade: 4, unit: 1, english: 'computer', chinese: '电脑', part_of_speech: 'n', category: '教室' },
      { id: 285, grade: 4, unit: 1, english: 'fan', chinese: '风扇', part_of_speech: 'n', category: '教室' },
      { id: 286, grade: 4, unit: 1, english: 'wall', chinese: '墙', part_of_speech: 'n', category: '教室' },
      { id: 287, grade: 4, unit: 1, english: 'floor', chinese: '地板', part_of_speech: 'n', category: '教室' },
      { id: 288, grade: 4, unit: 1, english: 'teacher\'s desk', chinese: '讲台', part_of_speech: 'n', category: '教室' },
      // Unit 2 书包
      { id: 289, grade: 4, unit: 2, english: 'schoolbag', chinese: '书包', part_of_speech: 'n', category: '书包' },
      { id: 290, grade: 4, unit: 2, english: 'maths book', chinese: '数学书', part_of_speech: 'n', category: '书包' },
      { id: 291, grade: 4, unit: 2, english: 'English book', chinese: '英语书', part_of_speech: 'n', category: '书包' },
      { id: 292, grade: 4, unit: 2, english: 'Chinese book', chinese: '语文书', part_of_speech: 'n', category: '书包' },
      { id: 293, grade: 4, unit: 2, english: 'storybook', chinese: '故事书', part_of_speech: 'n', category: '书包' },
      { id: 294, grade: 4, unit: 2, english: 'notebook', chinese: '笔记本', part_of_speech: 'n', category: '书包' },
      { id: 295, grade: 4, unit: 2, english: 'toy', chinese: '玩具', part_of_speech: 'n', category: '书包' },
      { id: 296, grade: 4, unit: 2, english: 'key', chinese: '钥匙', part_of_speech: 'n', category: '书包' },
      { id: 297, grade: 4, unit: 2, english: 'candy', chinese: '糖果', part_of_speech: 'n', category: '书包' },
      // Unit 3 人物
      { id: 298, grade: 4, unit: 3, english: 'strong', chinese: '强壮的', part_of_speech: 'adj', category: '人物' },
      { id: 299, grade: 4, unit: 3, english: 'friendly', chinese: '友好的', part_of_speech: 'adj', category: '人物' },
      { id: 300, grade: 4, unit: 3, english: 'quiet', chinese: '安静的', part_of_speech: 'adj', category: '人物' },
      { id: 301, grade: 4, unit: 3, english: 'hair', chinese: '头发', part_of_speech: 'n', category: '人物' },
      { id: 302, grade: 4, unit: 3, english: 'shoe', chinese: '鞋子', part_of_speech: 'n', category: '人物' },
      { id: 303, grade: 4, unit: 3, english: 'glasses', chinese: '眼镜', part_of_speech: 'n', category: '人物' },
      { id: 304, grade: 4, unit: 3, english: 'his', chinese: '他的', part_of_speech: 'pron', category: '人物' },
      { id: 305, grade: 4, unit: 3, english: 'her', chinese: '她的', part_of_speech: 'pron', category: '人物' },
      { id: 306, grade: 4, unit: 3, english: 'right', chinese: '正确的', part_of_speech: 'adj', category: '人物' },
      { id: 307, grade: 4, unit: 3, english: 'or', chinese: '或者', part_of_speech: 'conj', category: '人物' },
      // Unit 4 家
      { id: 308, grade: 4, unit: 4, english: 'bedroom', chinese: '卧室', part_of_speech: 'n', category: '家' },
      { id: 309, grade: 4, unit: 4, english: 'living room', chinese: '客厅', part_of_speech: 'n', category: '家' },
      { id: 310, grade: 4, unit: 4, english: 'study', chinese: '书房', part_of_speech: 'n', category: '家' },
      { id: 311, grade: 4, unit: 4, english: 'kitchen', chinese: '厨房', part_of_speech: 'n', category: '家' },
      { id: 312, grade: 4, unit: 4, english: 'bathroom', chinese: '浴室', part_of_speech: 'n', category: '家' },
      { id: 313, grade: 4, unit: 4, english: 'bed', chinese: '床', part_of_speech: 'n', category: '家' },
      { id: 314, grade: 4, unit: 4, english: 'phone', chinese: '电话', part_of_speech: 'n', category: '家' },
      { id: 315, grade: 4, unit: 4, english: 'table', chinese: '桌子', part_of_speech: 'n', category: '家' },
      { id: 316, grade: 4, unit: 4, english: 'sofa', chinese: '沙发', part_of_speech: 'n', category: '家' },
      { id: 317, grade: 4, unit: 4, english: 'fridge', chinese: '冰箱', part_of_speech: 'n', category: '家' },
      // Unit 5 食物
      { id: 318, grade: 4, unit: 5, english: 'beef', chinese: '牛肉', part_of_speech: 'n', category: '食物' },
      { id: 319, grade: 4, unit: 5, english: 'chicken', chinese: '鸡肉', part_of_speech: 'n', category: '食物' },
      { id: 320, grade: 4, unit: 5, english: 'noodles', chinese: '面条', part_of_speech: 'n', category: '食物' },
      { id: 321, grade: 4, unit: 5, english: 'soup', chinese: '汤', part_of_speech: 'n', category: '食物' },
      { id: 322, grade: 4, unit: 5, english: 'vegetable', chinese: '蔬菜', part_of_speech: 'n', category: '食物' },
      { id: 323, grade: 4, unit: 5, english: 'chopsticks', chinese: '筷子', part_of_speech: 'n', category: '食物' },
      { id: 324, grade: 4, unit: 5, english: 'bowl', chinese: '碗', part_of_speech: 'n', category: '食物' },
      { id: 325, grade: 4, unit: 5, english: 'fork', chinese: '叉子', part_of_speech: 'n', category: '食物' },
      { id: 326, grade: 4, unit: 5, english: 'knife', chinese: '刀', part_of_speech: 'n', category: '食物' },
      { id: 327, grade: 4, unit: 5, english: 'spoon', chinese: '勺子', part_of_speech: 'n', category: '食物' },
      { id: 328, grade: 4, unit: 5, english: 'dinner', chinese: '晚餐', part_of_speech: 'n', category: '食物' },
      // Unit 6 家庭
      { id: 329, grade: 4, unit: 6, english: 'parents', chinese: '父母', part_of_speech: 'n', category: '家庭' },
      { id: 330, grade: 4, unit: 6, english: 'cousin', chinese: '堂兄弟姐妹', part_of_speech: 'n', category: '家庭' },
      { id: 331, grade: 4, unit: 6, english: 'uncle', chinese: '叔叔', part_of_speech: 'n', category: '家庭' },
      { id: 332, grade: 4, unit: 6, english: 'aunt', chinese: '阿姨', part_of_speech: 'n', category: '家庭' },
      { id: 333, grade: 4, unit: 6, english: 'baby brother', chinese: '小弟弟', part_of_speech: 'n', category: '家庭' },
      { id: 334, grade: 4, unit: 6, english: 'doctor', chinese: '医生', part_of_speech: 'n', category: '家庭' },
      { id: 335, grade: 4, unit: 6, english: 'cook', chinese: '厨师', part_of_speech: 'n', category: '家庭' },
      { id: 336, grade: 4, unit: 6, english: 'driver', chinese: '司机', part_of_speech: 'n', category: '家庭' },
      { id: 337, grade: 4, unit: 6, english: 'farmer', chinese: '农民', part_of_speech: 'n', category: '家庭' },
      { id: 338, grade: 4, unit: 6, english: 'nurse', chinese: '护士', part_of_speech: 'n', category: '家庭' },
      
      // 四年级下册
      // Unit 1 学校
      { id: 339, grade: 4, unit: 7, english: 'first floor', chinese: '一楼', part_of_speech: 'n', category: '学校' },
      { id: 340, grade: 4, unit: 7, english: 'second floor', chinese: '二楼', part_of_speech: 'n', category: '学校' },
      { id: 341, grade: 4, unit: 7, english: "teachers' office", chinese: '教师办公室', part_of_speech: 'n', category: '学校' },
      { id: 342, grade: 4, unit: 7, english: 'library', chinese: '图书馆', part_of_speech: 'n', category: '学校' },
      { id: 343, grade: 4, unit: 7, english: 'playground', chinese: '操场', part_of_speech: 'n', category: '学校' },
      { id: 344, grade: 4, unit: 7, english: 'computer room', chinese: '计算机房', part_of_speech: 'n', category: '学校' },
      { id: 345, grade: 4, unit: 7, english: 'art room', chinese: '美术教室', part_of_speech: 'n', category: '学校' },
      { id: 346, grade: 4, unit: 7, english: 'music room', chinese: '音乐教室', part_of_speech: 'n', category: '学校' },
      // Unit 2 时间
      { id: 347, grade: 4, unit: 8, english: 'breakfast', chinese: '早餐', part_of_speech: 'n', category: '时间' },
      { id: 348, grade: 4, unit: 8, english: 'lunch', chinese: '午餐', part_of_speech: 'n', category: '时间' },
      { id: 349, grade: 4, unit: 8, english: 'dinner', chinese: '晚餐', part_of_speech: 'n', category: '时间' },
      { id: 350, grade: 4, unit: 8, english: 'English class', chinese: '英语课', part_of_speech: 'n', category: '时间' },
      { id: 351, grade: 4, unit: 8, english: 'music class', chinese: '音乐课', part_of_speech: 'n', category: '时间' },
      { id: 352, grade: 4, unit: 8, english: 'PE class', chinese: '体育课', part_of_speech: 'n', category: '时间' },
      { id: 353, grade: 4, unit: 8, english: 'get up', chinese: '起床', part_of_speech: 'v', category: '时间' },
      { id: 354, grade: 4, unit: 8, english: 'go to school', chinese: '去上学', part_of_speech: 'v', category: '时间' },
      { id: 355, grade: 4, unit: 8, english: 'go home', chinese: '回家', part_of_speech: 'v', category: '时间' },
      { id: 356, grade: 4, unit: 8, english: 'go to bed', chinese: '上床睡觉', part_of_speech: 'v', category: '时间' },
      // Unit 3 天气
      { id: 357, grade: 4, unit: 9, english: 'cold', chinese: '冷的', part_of_speech: 'adj', category: '天气' },
      { id: 358, grade: 4, unit: 9, english: 'cool', chinese: '凉爽的', part_of_speech: 'adj', category: '天气' },
      { id: 359, grade: 4, unit: 9, english: 'warm', chinese: '温暖的', part_of_speech: 'adj', category: '天气' },
      { id: 360, grade: 4, unit: 9, english: 'hot', chinese: '热的', part_of_speech: 'adj', category: '天气' },
      { id: 361, grade: 4, unit: 9, english: 'sunny', chinese: '晴朗的', part_of_speech: 'adj', category: '天气' },
      { id: 362, grade: 4, unit: 9, english: 'windy', chinese: '有风的', part_of_speech: 'adj', category: '天气' },
      { id: 363, grade: 4, unit: 9, english: 'cloudy', chinese: '多云的', part_of_speech: 'adj', category: '天气' },
      { id: 364, grade: 4, unit: 9, english: 'rainy', chinese: '下雨的', part_of_speech: 'adj', category: '天气' },
      { id: 365, grade: 4, unit: 9, english: 'snowy', chinese: '下雪的', part_of_speech: 'adj', category: '天气' },
      { id: 366, grade: 4, unit: 9, english: 'outside', chinese: '在外面', part_of_speech: 'adv', category: '天气' },
      { id: 367, grade: 4, unit: 9, english: 'weather', chinese: '天气', part_of_speech: 'n', category: '天气' },
      // Unit 4 农场
      { id: 368, grade: 4, unit: 10, english: 'tomato', chinese: '西红柿', part_of_speech: 'n', category: '农场' },
      { id: 369, grade: 4, unit: 10, english: 'potato', chinese: '土豆', part_of_speech: 'n', category: '农场' },
      { id: 370, grade: 4, unit: 10, english: 'green beans', chinese: '四季豆', part_of_speech: 'n', category: '农场' },
      { id: 371, grade: 4, unit: 10, english: 'carrot', chinese: '胡萝卜', part_of_speech: 'n', category: '农场' },
      { id: 372, grade: 4, unit: 10, english: 'horse', chinese: '马', part_of_speech: 'n', category: '农场' },
      { id: 373, grade: 4, unit: 10, english: 'cow', chinese: '奶牛', part_of_speech: 'n', category: '农场' },
      { id: 374, grade: 4, unit: 10, english: 'sheep', chinese: '绵羊', part_of_speech: 'n', category: '农场' },
      { id: 375, grade: 4, unit: 10, english: 'hen', chinese: '母鸡', part_of_speech: 'n', category: '农场' },
      { id: 376, grade: 4, unit: 10, english: 'these', chinese: '这些', part_of_speech: 'pron', category: '农场' },
      { id: 377, grade: 4, unit: 10, english: 'those', chinese: '那些', part_of_speech: 'pron', category: '农场' },
      { id: 378, grade: 4, unit: 10, english: 'animal', chinese: '动物', part_of_speech: 'n', category: '农场' },
      // Unit 5 衣服
      { id: 379, grade: 4, unit: 11, english: 'clothes', chinese: '衣服', part_of_speech: 'n', category: '衣服' },
      { id: 380, grade: 4, unit: 11, english: 'pants', chinese: '裤子', part_of_speech: 'n', category: '衣服' },
      { id: 381, grade: 4, unit: 11, english: 'hat', chinese: '帽子', part_of_speech: 'n', category: '衣服' },
      { id: 382, grade: 4, unit: 11, english: 'dress', chinese: '连衣裙', part_of_speech: 'n', category: '衣服' },
      { id: 383, grade: 4, unit: 11, english: 'skirt', chinese: '短裙', part_of_speech: 'n', category: '衣服' },
      { id: 384, grade: 4, unit: 11, english: 'coat', chinese: '外套', part_of_speech: 'n', category: '衣服' },
      { id: 385, grade: 4, unit: 11, english: 'sweater', chinese: '毛衣', part_of_speech: 'n', category: '衣服' },
      { id: 386, grade: 4, unit: 11, english: 'sock', chinese: '袜子', part_of_speech: 'n', category: '衣服' },
      { id: 387, grade: 4, unit: 11, english: 'shorts', chinese: '短裤', part_of_speech: 'n', category: '衣服' },
      { id: 388, grade: 4, unit: 11, english: 'jacket', chinese: '夹克衫', part_of_speech: 'n', category: '衣服' },
      { id: 389, grade: 4, unit: 11, english: 'shirt', chinese: '衬衫', part_of_speech: 'n', category: '衣服' },
      // Unit 6 购物
      { id: 390, grade: 4, unit: 12, english: 'glove', chinese: '手套', part_of_speech: 'n', category: '购物' },
      { id: 391, grade: 4, unit: 12, english: 'scarf', chinese: '围巾', part_of_speech: 'n', category: '购物' },
      { id: 392, grade: 4, unit: 12, english: 'umbrella', chinese: '雨伞', part_of_speech: 'n', category: '购物' },
      { id: 393, grade: 4, unit: 12, english: 'sunglasses', chinese: '太阳镜', part_of_speech: 'n', category: '购物' },
      { id: 394, grade: 4, unit: 12, english: 'pretty', chinese: '美观的', part_of_speech: 'adj', category: '购物' },
      { id: 395, grade: 4, unit: 12, english: 'expensive', chinese: '昂贵的', part_of_speech: 'adj', category: '购物' },
      { id: 396, grade: 4, unit: 12, english: 'cheap', chinese: '便宜的', part_of_speech: 'adj', category: '购物' },
      { id: 397, grade: 4, unit: 12, english: 'nice', chinese: '好的', part_of_speech: 'adj', category: '购物' },
      { id: 398, grade: 4, unit: 12, english: 'size', chinese: '尺码', part_of_speech: 'n', category: '购物' },
      { id: 399, grade: 4, unit: 12, english: 'dollar', chinese: '美元', part_of_speech: 'n', category: '购物' },
      
      // 五年级单词
      // 上册
      { id: 400, grade: 5, unit: 1, english: 'old', chinese: '年老的', part_of_speech: 'adj', category: '人物性格' },
      { id: 401, grade: 5, unit: 1, english: 'young', chinese: '年轻的', part_of_speech: 'adj', category: '人物性格' },
      { id: 402, grade: 5, unit: 1, english: 'funny', chinese: '有趣的', part_of_speech: 'adj', category: '人物性格' },
      { id: 403, grade: 5, unit: 1, english: 'kind', chinese: '和蔼的', part_of_speech: 'adj', category: '人物性格' },
      { id: 404, grade: 5, unit: 1, english: 'strict', chinese: '严厉的', part_of_speech: 'adj', category: '人物性格' },
      { id: 405, grade: 5, unit: 1, english: 'polite', chinese: '有礼貌的', part_of_speech: 'adj', category: '人物性格' },
      { id: 406, grade: 5, unit: 1, english: 'hard-working', chinese: '勤奋的', part_of_speech: 'adj', category: '人物性格' },
      { id: 407, grade: 5, unit: 1, english: 'helpful', chinese: '有帮助的', part_of_speech: 'adj', category: '人物性格' },
      { id: 408, grade: 5, unit: 1, english: 'clever', chinese: '聪明的', part_of_speech: 'adj', category: '人物性格' },
      { id: 409, grade: 5, unit: 1, english: 'shy', chinese: '害羞的', part_of_speech: 'adj', category: '人物性格' },
      { id: 410, grade: 5, unit: 1, english: 'know', chinese: '知道', part_of_speech: 'v', category: '人物性格' },
      { id: 411, grade: 5, unit: 1, english: 'our', chinese: '我们的', part_of_speech: 'pron', category: '人物性格' },
      { id: 412, grade: 5, unit: 1, english: 'Ms', chinese: '女士', part_of_speech: 'n', category: '人物性格' },
      // 下册
      { id: 413, grade: 5, unit: 7, english: 'eat breakfast', chinese: '吃早餐', part_of_speech: 'v', category: '日常活动' },
      { id: 414, grade: 5, unit: 7, english: 'have class', chinese: '上课', part_of_speech: 'v', category: '日常活动' },
      { id: 415, grade: 5, unit: 7, english: 'play sports', chinese: '做运动', part_of_speech: 'v', category: '日常活动' },
      { id: 416, grade: 5, unit: 7, english: 'exercise', chinese: '锻炼', part_of_speech: 'v', category: '日常活动' },
      { id: 417, grade: 5, unit: 7, english: 'do morning exercises', chinese: '做早操', part_of_speech: 'v', category: '日常活动' },
      { id: 418, grade: 5, unit: 7, english: 'eat dinner', chinese: '吃晚餐', part_of_speech: 'v', category: '日常活动' },
      { id: 419, grade: 5, unit: 7, english: 'get up', chinese: '起床', part_of_speech: 'v', category: '日常活动' },
      { id: 420, grade: 5, unit: 7, english: 'go to bed', chinese: '上床睡觉', part_of_speech: 'v', category: '日常活动' },
      { id: 421, grade: 5, unit: 7, english: 'go to work', chinese: '去上班', part_of_speech: 'v', category: '日常活动' },
      { id: 422, grade: 5, unit: 7, english: 'go shopping', chinese: '去购物', part_of_speech: 'v', category: '日常活动' },
      { id: 423, grade: 5, unit: 7, english: 'take a dancing class', chinese: '上舞蹈课', part_of_speech: 'v', category: '日常活动' },
      // Unit 2 季节
      { id: 424, grade: 5, unit: 8, english: 'spring', chinese: '春天', part_of_speech: 'n', category: '季节' },
      { id: 425, grade: 5, unit: 8, english: 'summer', chinese: '夏天', part_of_speech: 'n', category: '季节' },
      { id: 426, grade: 5, unit: 8, english: 'autumn', chinese: '秋天', part_of_speech: 'n', category: '季节' },
      { id: 427, grade: 5, unit: 8, english: 'winter', chinese: '冬天', part_of_speech: 'n', category: '季节' },
      { id: 428, grade: 5, unit: 8, english: 'season', chinese: '季节', part_of_speech: 'n', category: '季节' },
      { id: 429, grade: 5, unit: 8, english: 'picnic', chinese: '野餐', part_of_speech: 'n', category: '季节' },
      { id: 430, grade: 5, unit: 8, english: 'go on a picnic', chinese: '去野餐', part_of_speech: 'v', category: '季节' },
      { id: 431, grade: 5, unit: 8, english: 'pick apples', chinese: '摘苹果', part_of_speech: 'v', category: '季节' },
      { id: 432, grade: 5, unit: 8, english: 'make a snowman', chinese: '堆雪人', part_of_speech: 'v', category: '季节' },
      { id: 433, grade: 5, unit: 8, english: 'go swimming', chinese: '去游泳', part_of_speech: 'v', category: '季节' },
      { id: 434, grade: 5, unit: 8, english: 'which', chinese: '哪一个', part_of_speech: 'pron', category: '季节' },
      { id: 435, grade: 5, unit: 8, english: 'best', chinese: '最', part_of_speech: 'adv', category: '季节' },
      { id: 436, grade: 5, unit: 8, english: 'snow', chinese: '雪', part_of_speech: 'n', category: '季节' },
      // Unit 3 月份
      { id: 437, grade: 5, unit: 9, english: 'January', chinese: '一月', part_of_speech: 'n', category: '月份' },
      { id: 438, grade: 5, unit: 9, english: 'February', chinese: '二月', part_of_speech: 'n', category: '月份' },
      { id: 439, grade: 5, unit: 9, english: 'March', chinese: '三月', part_of_speech: 'n', category: '月份' },
      { id: 440, grade: 5, unit: 9, english: 'April', chinese: '四月', part_of_speech: 'n', category: '月份' },
      { id: 441, grade: 5, unit: 9, english: 'May', chinese: '五月', part_of_speech: 'n', category: '月份' },
      { id: 442, grade: 5, unit: 9, english: 'June', chinese: '六月', part_of_speech: 'n', category: '月份' },
      { id: 443, grade: 5, unit: 9, english: 'July', chinese: '七月', part_of_speech: 'n', category: '月份' },
      { id: 444, grade: 5, unit: 9, english: 'August', chinese: '八月', part_of_speech: 'n', category: '月份' },
      { id: 445, grade: 5, unit: 9, english: 'September', chinese: '九月', part_of_speech: 'n', category: '月份' },
      { id: 446, grade: 5, unit: 9, english: 'October', chinese: '十月', part_of_speech: 'n', category: '月份' },
      { id: 447, grade: 5, unit: 9, english: 'November', chinese: '十一月', part_of_speech: 'n', category: '月份' },
      { id: 448, grade: 5, unit: 9, english: 'December', chinese: '十二月', part_of_speech: 'n', category: '月份' },
      { id: 449, grade: 5, unit: 9, english: 'few', chinese: '很少的', part_of_speech: 'adj', category: '月份' },
      { id: 450, grade: 5, unit: 9, english: 'a few', chinese: '一些', part_of_speech: 'det', category: '月份' },
      { id: 451, grade: 5, unit: 9, english: 'thing', chinese: '事情', part_of_speech: 'n', category: '月份' },
      { id: 452, grade: 5, unit: 9, english: 'meet', chinese: '遇见', part_of_speech: 'v', category: '月份' },
      { id: 453, grade: 5, unit: 9, english: 'sports meet', chinese: '运动会', part_of_speech: 'n', category: '月份' },
      { id: 454, grade: 5, unit: 9, english: 'trip', chinese: '旅行', part_of_speech: 'n', category: '月份' },
      { id: 455, grade: 5, unit: 9, english: 'year', chinese: '年', part_of_speech: 'n', category: '月份' },
      // Unit 4 序数词
      { id: 456, grade: 5, unit: 10, english: 'first', chinese: '第一', part_of_speech: 'num', category: '序数词' },
      { id: 457, grade: 5, unit: 10, english: 'second', chinese: '第二', part_of_speech: 'num', category: '序数词' },
      { id: 458, grade: 5, unit: 10, english: 'third', chinese: '第三', part_of_speech: 'num', category: '序数词' },
      { id: 459, grade: 5, unit: 10, english: 'fourth', chinese: '第四', part_of_speech: 'num', category: '序数词' },
      { id: 460, grade: 5, unit: 10, english: 'fifth', chinese: '第五', part_of_speech: 'num', category: '序数词' },
      { id: 461, grade: 5, unit: 10, english: 'twelfth', chinese: '第十二', part_of_speech: 'num', category: '序数词' },
      { id: 462, grade: 5, unit: 10, english: 'twentieth', chinese: '第二十', part_of_speech: 'num', category: '序数词' },
      { id: 463, grade: 5, unit: 10, english: 'twenty-first', chinese: '第二十一', part_of_speech: 'num', category: '序数词' },
      { id: 464, grade: 5, unit: 10, english: 'twenty-third', chinese: '第二十三', part_of_speech: 'num', category: '序数词' },
      { id: 465, grade: 5, unit: 10, english: 'thirtieth', chinese: '第三十', part_of_speech: 'num', category: '序数词' },
      { id: 466, grade: 5, unit: 10, english: 'special', chinese: '特殊的', part_of_speech: 'adj', category: '序数词' },
      { id: 467, grade: 5, unit: 10, english: 'fool', chinese: '傻瓜', part_of_speech: 'n', category: '序数词' },
      { id: 468, grade: 5, unit: 10, english: 'diary', chinese: '日记', part_of_speech: 'n', category: '序数词' },
      // Unit 5 物主代词
      { id: 469, grade: 5, unit: 11, english: 'mine', chinese: '我的', part_of_speech: 'pron', category: '物主代词' },
      { id: 470, grade: 5, unit: 11, english: 'yours', chinese: '你的', part_of_speech: 'pron', category: '物主代词' },
      { id: 471, grade: 5, unit: 11, english: 'his', chinese: '他的', part_of_speech: 'pron', category: '物主代词' },
      { id: 472, grade: 5, unit: 11, english: 'hers', chinese: '她的', part_of_speech: 'pron', category: '物主代词' },
      { id: 473, grade: 5, unit: 11, english: 'theirs', chinese: '他们的', part_of_speech: 'pron', category: '物主代词' },
      { id: 474, grade: 5, unit: 11, english: 'ours', chinese: '我们的', part_of_speech: 'pron', category: '物主代词' },
      { id: 475, grade: 5, unit: 11, english: 'climbing', chinese: '攀登', part_of_speech: 'v', category: '物主代词' },
      { id: 476, grade: 5, unit: 11, english: 'eating', chinese: '吃', part_of_speech: 'v', category: '物主代词' },
      { id: 477, grade: 5, unit: 11, english: 'playing', chinese: '玩', part_of_speech: 'v', category: '物主代词' },
      { id: 478, grade: 5, unit: 11, english: 'jumping', chinese: '跳跃', part_of_speech: 'v', category: '物主代词' },
      { id: 479, grade: 5, unit: 11, english: 'drinking', chinese: '喝', part_of_speech: 'v', category: '物主代词' },
      { id: 480, grade: 5, unit: 11, english: 'sleeping', chinese: '睡觉', part_of_speech: 'v', category: '物主代词' },
      { id: 481, grade: 5, unit: 11, english: 'each', chinese: '每个', part_of_speech: 'det', category: '物主代词' },
      { id: 482, grade: 5, unit: 11, english: 'other', chinese: '其他', part_of_speech: 'adj', category: '物主代词' },
      { id: 483, grade: 5, unit: 11, english: 'each other', chinese: '互相', part_of_speech: 'pron', category: '物主代词' },
      // Unit 6 现在进行时
      { id: 484, grade: 5, unit: 12, english: 'doing morning exercises', chinese: '做早操', part_of_speech: 'v', category: '现在进行时' },
      { id: 485, grade: 5, unit: 12, english: 'having class', chinese: '上课', part_of_speech: 'v', category: '现在进行时' },
      { id: 486, grade: 5, unit: 12, english: 'eating lunch', chinese: '吃午餐', part_of_speech: 'v', category: '现在进行时' },
      { id: 487, grade: 5, unit: 12, english: 'reading a book', chinese: '读书', part_of_speech: 'v', category: '现在进行时' },
      { id: 488, grade: 5, unit: 12, english: 'listening to music', chinese: '听音乐', part_of_speech: 'v', category: '现在进行时' },
      { id: 489, grade: 5, unit: 12, english: 'keep', chinese: '保持', part_of_speech: 'v', category: '现在进行时' },
      { id: 490, grade: 5, unit: 12, english: 'keep to the right', chinese: '靠右行', part_of_speech: 'v', category: '现在进行时' },
      { id: 491, grade: 5, unit: 12, english: 'keep your desk clean', chinese: '保持你的桌面整洁', part_of_speech: 'v', category: '现在进行时' },
      { id: 492, grade: 5, unit: 12, english: 'talk quietly', chinese: '小声讲话', part_of_speech: 'v', category: '现在进行时' },
      { id: 493, grade: 5, unit: 12, english: 'turn', chinese: '转弯', part_of_speech: 'v', category: '现在进行时' },
      { id: 494, grade: 5, unit: 12, english: 'take turns', chinese: '轮流', part_of_speech: 'v', category: '现在进行时' },
      
      // 六年级单词
      // 上册
      { id: 495, grade: 6, unit: 1, english: 'by bus', chinese: '乘公共汽车', part_of_speech: 'prep', category: '交通方式' },
      { id: 496, grade: 6, unit: 1, english: 'by train', chinese: '乘火车', part_of_speech: 'prep', category: '交通方式' },
      { id: 497, grade: 6, unit: 1, english: 'by ship', chinese: '乘轮船', part_of_speech: 'prep', category: '交通方式' },
      { id: 498, grade: 6, unit: 1, english: 'by plane', chinese: '乘飞机', part_of_speech: 'prep', category: '交通方式' },
      { id: 499, grade: 6, unit: 1, english: 'on foot', chinese: '步行', part_of_speech: 'prep', category: '交通方式' },
      { id: 500, grade: 6, unit: 1, english: 'slow down', chinese: '减速', part_of_speech: 'v', category: '交通方式' },
      { id: 501, grade: 6, unit: 1, english: 'stop', chinese: '停下', part_of_speech: 'v', category: '交通方式' },
      { id: 502, grade: 6, unit: 1, english: 'traffic light', chinese: '交通灯', part_of_speech: 'n', category: '交通方式' },
      { id: 503, grade: 6, unit: 1, english: 'traffic rule', chinese: '交通规则', part_of_speech: 'n', category: '交通方式' },
      { id: 504, grade: 6, unit: 1, english: 'get to', chinese: '到达', part_of_speech: 'v', category: '交通方式' },
      // Unit 2 地点
      { id: 505, grade: 6, unit: 2, english: 'science museum', chinese: '科学博物馆', part_of_speech: 'n', category: '地点' },
      { id: 506, grade: 6, unit: 2, english: 'post office', chinese: '邮局', part_of_speech: 'n', category: '地点' },
      { id: 507, grade: 6, unit: 2, english: 'bookstore', chinese: '书店', part_of_speech: 'n', category: '地点' },
      { id: 508, grade: 6, unit: 2, english: 'hospital', chinese: '医院', part_of_speech: 'n', category: '地点' },
      { id: 509, grade: 6, unit: 2, english: 'cinema', chinese: '电影院', part_of_speech: 'n', category: '地点' },
      { id: 510, grade: 6, unit: 2, english: 'crossing', chinese: '十字路口', part_of_speech: 'n', category: '地点' },
      { id: 511, grade: 6, unit: 2, english: 'turn left', chinese: '向左转', part_of_speech: 'v', category: '地点' },
      { id: 512, grade: 6, unit: 2, english: 'turn right', chinese: '向右转', part_of_speech: 'v', category: '地点' },
      { id: 513, grade: 6, unit: 2, english: 'go straight', chinese: '直走', part_of_speech: 'v', category: '地点' },
      { id: 514, grade: 6, unit: 2, english: 'north', chinese: '北方', part_of_speech: 'n', category: '地点' },
      { id: 515, grade: 6, unit: 2, english: 'south', chinese: '南方', part_of_speech: 'n', category: '地点' },
      { id: 516, grade: 6, unit: 2, english: 'east', chinese: '东方', part_of_speech: 'n', category: '地点' },
      { id: 517, grade: 6, unit: 2, english: 'west', chinese: '西方', part_of_speech: 'n', category: '地点' },
      // Unit 3 周末计划
      { id: 518, grade: 6, unit: 3, english: 'visit grandparents', chinese: '看望祖父母', part_of_speech: 'v', category: '周末计划' },
      { id: 519, grade: 6, unit: 3, english: 'see a film', chinese: '看电影', part_of_speech: 'v', category: '周末计划' },
      { id: 520, grade: 6, unit: 3, english: 'take a trip', chinese: '去旅行', part_of_speech: 'v', category: '周末计划' },
      { id: 521, grade: 6, unit: 3, english: 'go to the supermarket', chinese: '去超市', part_of_speech: 'v', category: '周末计划' },
      { id: 522, grade: 6, unit: 3, english: 'evening', chinese: '晚上', part_of_speech: 'n', category: '周末计划' },
      { id: 523, grade: 6, unit: 3, english: 'tonight', chinese: '今晚', part_of_speech: 'adv', category: '周末计划' },
      { id: 524, grade: 6, unit: 3, english: 'tomorrow', chinese: '明天', part_of_speech: 'adv', category: '周末计划' },
      { id: 525, grade: 6, unit: 3, english: 'next week', chinese: '下周', part_of_speech: 'n', category: '周末计划' },
      { id: 526, grade: 6, unit: 3, english: 'comic book', chinese: '漫画书', part_of_speech: 'n', category: '周末计划' },
      { id: 527, grade: 6, unit: 3, english: 'word book', chinese: '单词书', part_of_speech: 'n', category: '周末计划' },
      { id: 528, grade: 6, unit: 3, english: 'dictionary', chinese: '词典', part_of_speech: 'n', category: '周末计划' },
      { id: 529, grade: 6, unit: 3, english: 'postcard', chinese: '明信片', part_of_speech: 'n', category: '周末计划' },
      // Unit 4 爱好
      { id: 530, grade: 6, unit: 4, english: 'dancing', chinese: '跳舞', part_of_speech: 'v', category: '爱好' },
      { id: 531, grade: 6, unit: 4, english: 'singing', chinese: '唱歌', part_of_speech: 'v', category: '爱好' },
      { id: 532, grade: 6, unit: 4, english: 'reading stories', chinese: '读故事', part_of_speech: 'v', category: '爱好' },
      { id: 533, grade: 6, unit: 4, english: 'playing football', chinese: '踢足球', part_of_speech: 'v', category: '爱好' },
      { id: 534, grade: 6, unit: 4, english: 'doing kung fu', chinese: '练武术', part_of_speech: 'v', category: '爱好' },
      { id: 535, grade: 6, unit: 4, english: 'cooking', chinese: '烹饪', part_of_speech: 'v', category: '爱好' },
      { id: 536, grade: 6, unit: 4, english: 'studying Chinese', chinese: '学中文', part_of_speech: 'v', category: '爱好' },
      { id: 537, grade: 6, unit: 4, english: 'doing word puzzles', chinese: '猜字谜', part_of_speech: 'v', category: '爱好' },
      { id: 538, grade: 6, unit: 4, english: 'going hiking', chinese: '去远足', part_of_speech: 'v', category: '爱好' },
      { id: 539, grade: 6, unit: 4, english: 'pen pal', chinese: '笔友', part_of_speech: 'n', category: '爱好' },
      { id: 540, grade: 6, unit: 4, english: 'hobby', chinese: '爱好', part_of_speech: 'n', category: '爱好' },
      // Unit 5 职业
      { id: 541, grade: 6, unit: 5, english: 'factory worker', chinese: '工厂工人', part_of_speech: 'n', category: '职业' },
      { id: 542, grade: 6, unit: 5, english: 'postman', chinese: '邮递员', part_of_speech: 'n', category: '职业' },
      { id: 543, grade: 6, unit: 5, english: 'businessman', chinese: '商人', part_of_speech: 'n', category: '职业' },
      { id: 544, grade: 6, unit: 5, english: 'police officer', chinese: '警察', part_of_speech: 'n', category: '职业' },
      { id: 545, grade: 6, unit: 5, english: 'fisherman', chinese: '渔民', part_of_speech: 'n', category: '职业' },
      { id: 546, grade: 6, unit: 5, english: 'scientist', chinese: '科学家', part_of_speech: 'n', category: '职业' },
      { id: 547, grade: 6, unit: 5, english: 'pilot', chinese: '飞行员', part_of_speech: 'n', category: '职业' },
      { id: 548, grade: 6, unit: 5, english: 'coach', chinese: '教练', part_of_speech: 'n', category: '职业' },
      { id: 549, grade: 6, unit: 5, english: 'country', chinese: '国家', part_of_speech: 'n', category: '职业' },
      { id: 550, grade: 6, unit: 5, english: 'head teacher', chinese: '校长', part_of_speech: 'n', category: '职业' },
      { id: 551, grade: 6, unit: 5, english: 'sea', chinese: '海', part_of_speech: 'n', category: '职业' },
      { id: 552, grade: 6, unit: 5, english: 'stay', chinese: '停留', part_of_speech: 'v', category: '职业' },
      { id: 553, grade: 6, unit: 5, english: 'university', chinese: '大学', part_of_speech: 'n', category: '职业' },
      // Unit 6 情绪
      { id: 554, grade: 6, unit: 6, english: 'angry', chinese: '生气的', part_of_speech: 'adj', category: '情绪' },
      { id: 555, grade: 6, unit: 6, english: 'afraid', chinese: '害怕的', part_of_speech: 'adj', category: '情绪' },
      { id: 556, grade: 6, unit: 6, english: 'sad', chinese: '伤心的', part_of_speech: 'adj', category: '情绪' },
      { id: 557, grade: 6, unit: 6, english: 'worried', chinese: '担心的', part_of_speech: 'adj', category: '情绪' },
      { id: 558, grade: 6, unit: 6, english: 'happy', chinese: '高兴的', part_of_speech: 'adj', category: '情绪' },
      { id: 559, grade: 6, unit: 6, english: 'see a doctor', chinese: '看医生', part_of_speech: 'v', category: '情绪' },
      { id: 560, grade: 6, unit: 6, english: 'wear', chinese: '穿', part_of_speech: 'v', category: '情绪' },
      { id: 561, grade: 6, unit: 6, english: 'more', chinese: '更多的', part_of_speech: 'adj', category: '情绪' },
      { id: 562, grade: 6, unit: 6, english: 'deep', chinese: '深的', part_of_speech: 'adj', category: '情绪' },
      { id: 563, grade: 6, unit: 6, english: 'breath', chinese: '呼吸', part_of_speech: 'n', category: '情绪' },
      { id: 564, grade: 6, unit: 6, english: 'take a deep breath', chinese: '深呼吸', part_of_speech: 'v', category: '情绪' },
      { id: 565, grade: 6, unit: 6, english: 'count to ten', chinese: '数到十', part_of_speech: 'v', category: '情绪' }
    ];
    writeJSON(STORAGE_KEYS.words, words);
  }
}


// 获取单词数据
function getWords(grade) {
  initData();
  const words = readJSON(STORAGE_KEYS.words, []);
  if (grade) {
    return words.filter(word => word.grade === grade);
  }
  return words;
}

// 获取学习进度
function getProgress() {
  initData();
  return ensureProgressShape(readJSON(STORAGE_KEYS.progress, {}));
}

// 更新学习进度
function updateProgress(wordId, status) {
  const progress = getProgress();
  progress[wordId] = {
    status,
    lastReviewed: Date.now()
  };
  writeJSON(STORAGE_KEYS.progress, progress);
}

// 获取需要复习的单词
function getReviewWords(grade) {
  const words = getWords(grade);
  const progress = getProgress();
  return words.filter(word => {
    const wordProgress = progress[word.id];
    return wordProgress && (wordProgress.status === 2 || wordProgress.status === 4) && 
           (Date.now() - wordProgress.lastReviewed) > 7 * 24 * 60 * 60 * 1000; // 7天未复习
  });
}

// 重置学习进度
function resetProgress() {
  const storage = getStorage();
  storage.removeItem(STORAGE_KEYS.progress);
}

// 导出函数
module.exports = {
  getWords,
  getProgress,
  updateProgress,
  getReviewWords,
  resetProgress
};
};