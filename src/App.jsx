import { useState } from 'react';
import SpotCard from './SpotCard';
import './App.css';

// 1. 準備 6 筆旅遊景點資料，分成 3 類（北部、中部、南部）
const spotsData = [
  { id: 1, name: '九份老街', category: '北部', city: '新北市瑞芳區', description: '沿山坡建造的懷舊山城，夜晚紅燈籠亮起時非常有氣氛' },
  { id: 2, name: '象山親山步道', category: '北部', city: '台北市信義區', description: '交通便利的健行步道，登頂可近距離俯瞰台北 101 夜景' },
  { id: 3, name: '高美濕地', category: '中部', city: '台中市清水區', description: '擁有絕美夕陽與木棧道，能近距離觀察豐富的濕地生態' },
  { id: 4, name: '日月潭風景區', category: '中部', city: '南投縣魚池鄉', description: '台灣最大的天然淡水湖泊，適合騎單車環湖或搭船遊湖' },
  { id: 5, name: '駁二藝術特區', category: '南部', city: '高雄市鹽埕區', description: '由舊倉庫改建的文創園區，充滿大型裝置藝術與特色小店' },
  { id: 6, name: '安平古堡', category: '南部', city: '台南市安平區', description: '台灣歷史最悠久的城堡建築，周邊還有許多道地台南小吃' },
];

// 分類清單（包含一個沒有資料的「離島」用來測試第 5 點）
const categories = ['全部', '北部', '中部', '南部', '離島'];

function App() {
  // 記錄目前選中的分類，預設為 '全部'
  const [selectedCategory, setSelectedCategory] = useState('全部');

  // 根據選中的分類進行篩選
  const filteredSpots = selectedCategory === '全部'
    ? spotsData
    : spotsData.filter((spot) => spot.category === selectedCategory);

  return (
    <div className="container">
      <h1>台灣旅遊景點探索</h1>

      {/* 3. 分類按鈕區塊 */}
      <div className="filter-buttons">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={selectedCategory === category ? 'active' : ''}
          >
            {category}
          </button>
        ))}
      </div>

      {/* 4. 顯示目前有幾項 */}
      <p className="count-text">共 {filteredSpots.length} 項</p>

      {/* 5. 判斷是否有資料：長度為 0 顯示提示文字，否則用 map 渲染卡片 */}
      {filteredSpots.length === 0 ? (
        <p className="empty-text">目前沒有資料</p>
      ) : (
        <div className="card-grid">
          {filteredSpots.map((spot) => (
            // 2. 使用卡片元件，key 使用 id
            <SpotCard key={spot.id} spot={spot} />
          ))}
        </div>
      )}
    </div>
  );
}

export default App;