<template>
  <div class="aboutPage">
    <div class="content">
      <div class="headerSection">
        <h1>Почему доставка на алабаях — лучший выбор?</h1>
        <p class="subtitle">Серьёзные псы для серьёзных доставок!</p>
      </div>

      <div class="whyWeAreBest">
        <div class="reasonCard">
          <div class="reasonIcon">🚀</div>
          <h3>Скорость как у гепарда</h3>
          <p>Наши алабаи разгоняются до 40 км/ч на коротких дистанциях! Ваша пицца будет горячей, даже если вы заказали её из другого конца города.</p>
        </div>
        
        <div class="reasonCard">
          <div class="reasonIcon">🛡️</div>
          <h3>Безопасность превыше всего</h3>
          <p>Ни один голубь не посмеет клюнуть вашу еду! Наши псы охраняют заказ как зеницу ока. Проверено: 0 краж еды за всю историю!</p>
        </div>
        
        <div class="reasonCard">
          <div class="reasonIcon">❤️</div>
          <h3>Доставка с любовью</h3>
          <p>Каждый алабай проходит курс "Нежных носов" — они носят еду так аккуратно, что даже кремовый торт доедет в идеальном состоянии.</p>
        </div>
      </div>

      <div class="funFactSection">
        <h2>Забавные факты о нашей службе:</h2>
        <ul class="funFacts">
          <li>Алекс знает все 247 улиц Сургута наизусть (и 53 переулка!)</li>
          <li>Джек однажды доставил пиццу за 4 минуты 37 секунд — рекорд!</li>
          <li>Сэм обожает запах ванильных тортов — но ни разу не попробовал ни кусочка!</li>
          <li>Зимой SF работает в 2 раза быстрее — ему не страшен никакой мороз!</li>
          <li>Джонни обожает классическую музыку — Серега Пират делает его доставки особенно плавными</li>
        </ul>
      </div>

      <div class="contactSection">
        <h2>Свяжитесь с нами (ну почти):</h2>
        
        <div class="contactInfo">
          <div class="contactItem">
            <div class="contactIcon">📞</div>
            <div>
              <h4>Горячая линия</h4>
              <p>8-800-555-АЛАБАЙ (8-800-555-252-229)</p>
              <p class="smallNote">Звонки принимаются с 8:00 до 22:00 по времени алабая</p>
            </div>
          </div>
          
          <div class="contactItem">
            <div class="contactIcon">✉️</div>
            <div>
              <h4>Электронная почта</h4>
              <p>woof@alabai-delivery.ru</p>
              <p class="smallNote">На письма отвечает специально обученный почтовый пёс</p>
            </div>
          </div>
          
          <div class="contactItem">
            <div class="contactIcon">📍</div>
            <div>
              <h4>Наш главный офис</h4>
              <p>г. Сургут, ул. Собачья Радость, д. 15, вольер №3</p>
              <p class="smallNote">Вход только с угощением для охраны (предпочтительно: говяжьи косточки)</p>
            </div>
          </div>
          
          <div class="contactItem">
            <div class="contactIcon">⏰</div>
            <div>
              <h4>Время работы</h4>
              <p>Круглосуточно, 365 дней в году</p>
              <p class="smallNote">Даже в Новый год! Особенно в Новый год!</p>
            </div>
          </div>
        </div>
      </div>

      <div class="teamSection">
        <h2>Наша команда мечты:</h2>
        <div class="teamStats">
          <div class="stat">
            <div class="statNumber">5</div>
            <div class="statLabel">Великолепных алабаев</div>
          </div>
          <div class="stat">
            <div class="statNumber">247</div>
            <div class="statLabel">Довольных клиентов в день</div>
          </div>
          <div class="stat">
            <div class="statNumber">0</div>
            <div class="statLabel">Потерянных заказов за всё время</div>
          </div>
          <div class="stat">
            <div class="statNumber">∞</div>
            <div class="statLabel">Количество виляний хвостами</div>
          </div>
        </div>
      </div>

      <div class="finalNote">
        <p class="quote">"Мы не просто доставляем еду — мы доставляем счастье на четырёх лапах!"</p>
        <p class="signature">— Команда Alabai Delivery</p>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.aboutPage {
  position: relative;
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  overflow-y: auto; 
}

.content {
  position: relative;
  z-index: 2;
  max-width: 1200px;
  margin: 0 auto;
  color: #333;
}

.headerSection {
  text-align: center;
  margin-bottom: 60px;
}

.headerSection h1 {
  width: 100%;
    max-width: 10000px;
    height: 90px;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    font-size: 50px;
    font-weight: bold;
    text-shadow: 2px 2px 5px rgba(0, 0, 0, 0.7);
    color: #333;
}

.subtitle {
  font-size: 24px;
  color: #7f8c8d;
  font-style: italic;
}

.whyWeAreBest {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 60px;
}

.reasonCard {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  text-align: center;
  border: 2px solid #DBDFD0;
}

.reasonCard:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.reasonIcon {
  font-size: 50px;
  margin-bottom: 20px;
}

.reasonCard h3 {
  font-size: 24px;
  color: #27ae60;
  margin-bottom: 15px;
}

.reasonCard p {
  font-size: 18px;
  line-height: 1.6;
  color: #555;
}

.funFactSection {
  background: rgba(219, 223, 208, 0.9);
  border-radius: 20px;
  padding: 40px;
  margin-bottom: 60px;
  border: 2px solid #a8b89b;
}

.funFactSection h2 {
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 25px;
  text-align: center;
}

.funFacts {
  list-style: none;
  padding: 0;
}

.funFacts li {
  font-size: 20px;
  margin-bottom: 15px;
  padding-left: 40px;
  position: relative;
  line-height: 1.5;
}

.funFacts li:before {
  content: "🐾";
  position: absolute;
  left: 0;
  top: 0;
}

.contactSection {
  margin-bottom: 60px;
}

.contactSection h2 {
  font-size: 32px;
  color: #2c3e50;
  text-align: center;
  margin-bottom: 40px;
}

.contactInfo {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.contactItem {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 25px;
  display: flex;
  align-items: flex-start;
  gap: 20px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  border: 2px solid #DBDFD0;
}

.contactIcon {
  font-size: 40px;
  flex-shrink: 0;
}

.contactItem h4 {
  font-size: 20px;
  color: #e74c3c;
  margin-bottom: 8px;
}

.contactItem p {
  font-size: 18px;
  color: #333;
  margin-bottom: 5px;
}

.smallNote {
  font-size: 14px !important;
  color: #7f8c8d !important;
  font-style: italic;
  margin-top: 5px !important;
}

.teamSection {
  margin-bottom: 60px;
}

.teamSection h2 {
  font-size: 32px;
  color: #2c3e50;
  text-align: center;
  margin-bottom: 40px;
}

.teamStats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
  text-align: center;
}

.stat {
  background: rgba(52, 152, 219, 0.15);
  border-radius: 15px;
  padding: 30px 20px;
  transition: transform 0.3s ease;
  border: 2px solid #3498db;
}

.stat:hover {
  transform: scale(1.05);
}

.statNumber {
  font-size: 48px;
  font-weight: bold;
  color: #3498db;
  margin-bottom: 10px;
}

.statLabel {
  font-size: 18px;
  color: #2c3e50;
  font-weight: 500;
}

.finalNote {
  text-align: center;
  padding: 40px;
  background: rgba(46, 204, 113, 0.15);
  border-radius: 20px;
  border: 2px solid #2ecc71;
}

.quote {
  font-size: 28px;
  font-style: italic;
  color: #27ae60;
  margin-bottom: 20px;
  line-height: 1.4;
}

.signature {
  font-size: 22px;
  font-weight: bold;
  color: #2c3e50;
}


.aboutPage {
  padding-top: 120px; 
}

@media (max-width: 768px) {
  .headerSection h1 {
    font-size: 36px;
  }
  
  .subtitle {
    font-size: 20px;
  }
  
  .reasonCard h3 {
    font-size: 20px;
  }
  
  .reasonCard p {
    font-size: 16px;
  }
  
  .funFacts li {
    font-size: 18px;
  }
  
  .contactItem h4 {
    font-size: 18px;
  }
  
  .contactItem p {
    font-size: 16px;
  }
  
  .statNumber {
    font-size: 36px;
  }
  
  .quote {
    font-size: 22px;
  }
  
  .aboutPage {
    padding-top: 100px;
  }
}

html {
  scroll-behavior: smooth;
}
</style>