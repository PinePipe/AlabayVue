<template>
  <div class="supportPage">
    <div class="content">
      <div class="headerSection">
        <h1>🐾 Центр поддержки "Алабай-помощь"</h1>
        <p class="subtitle">Наша команда готова помочь вам с любым вопросом, как алабай готов защитить ваш заказ!</p>
      </div>

      <div class="supportOptions">
        <div class="optionCard" @click="openChat">
          <div class="optionIcon">💬</div>
          <h3>Живой чат с кинологом</h3>
          <p>Поговорите с нашим специалистом по собачьим доставкам. Среднее время ответа: 2 минуты!</p>
          <div class="statusBadge online">Онлайн сейчас</div>
        </div>
        
        <div class="optionCard" @click="scrollToFAQ">
          <div class="optionIcon">❓</div>
          <h3>Частые вопросы (FAQ)</h3>
          <p>Ответы на самые популярные вопросы о доставке, собаках и заказах</p>
          <div class="countBadge">{{ faqQuestions.length }} вопросов</div>
        </div>
        
        <div class="optionCard" @click="showContactInfo = !showContactInfo">
          <div class="optionIcon">📞</div>
          <h3>Экстренная связь</h3>
          <p>Если алабай потерялся с вашим заказом (никогда не случалось, но вдруг!)</p>
          <div class="alertBadge">Только для срочных случаев!</div>
        </div>
      </div>

      <div class="chatContainer" :class="{ active: chatActive }">
        <div class="chatHeader" @click="toggleChat">
          <div class="chatTitle">
            <span class="chatIcon">💬</span>
            Чат поддержки
            <span class="chatStatus" :class="{ online: isOnline }">
              {{ isOnline ? 'Онлайн' : 'Оффлайн' }}
            </span>
          </div>
          <div class="chatToggle">
            {{ chatActive ? '−' : '+' }}
          </div>
        </div>
        
        <div class="chatBody" v-if="chatActive">
          <div class="chatMessages">
            <div v-for="(message, index) in chatMessages" 
                 :key="index" 
                 :class="['message', message.sender]">
              <div class="messageContent">
                {{ message.text }}
              </div>
              <div class="messageTime">
                {{ message.time }}
              </div>
            </div>
          </div>
          
          <div class="chatInput">
            <input 
              type="text" 
              v-model="newMessage" 
              placeholder="Напишите ваш вопрос..."
              @keyup.enter="sendMessage"
              :disabled="!isOnline"
            />
            <button 
              class="sendButton" 
              @click="sendMessage"
              :disabled="!isOnline || !newMessage.trim()"
            >
              🐕
            </button>
          </div>
          
          <div class="quickQuestions">
            <p>Быстрые вопросы:</p>
            <div class="quickButtons">
              <button v-for="question in quickQuestions" 
                      :key="question.id"
                      @click="selectQuickQuestion(question)"
                      class="quickBtn">
                {{ question.text }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="faqSection" ref="faqSection">
        <h2>📋 Часто задаваемые вопросы</h2>
        <div class="faqList">
          <div v-for="(item, index) in faqQuestions" 
               :key="index" 
               class="faqItem"
               @click="toggleFAQ(index)">
            <div class="faqQuestion">
              <span class="faqIcon">{{ item.open ? '−' : '+' }}</span>
              {{ item.question }}
            </div>
            <div class="faqAnswer" v-if="item.open">
              {{ item.answer }}
            </div>
          </div>
        </div>
      </div>

      <div class="contactInfoSection" v-if="showContactInfo">
        <div class="emergencyHeader">
          <span class="emergencyIcon">🚨</span>
          <h3>Экстренные контакты</h3>
        </div>
        <div class="emergencyContacts">
          <div class="emergencyCard">
            <div class="emergencyIcon">🐕</div>
            <h4>Поисковая служба</h4>
            <p>Если алабай не прибыл в течение 2 часов</p>
            <div class="emergencyPhone">8-800-555-ПОИСК</div>
            <p class="emergencyNote">Работает 24/7, выезд поисковой команды в течение 15 минут</p>
          </div>
          
          <div class="emergencyCard">
            <div class="emergencyIcon">🍕</div>
            <h4>Пищевой инцидент</h4>
            <p>Если еда повреждена, холодная или не та</p>
            <div class="emergencyPhone">8-800-555-ЕДА</div>
            <p class="emergencyNote">Бесплатная повторная доставка или полный возврат</p>
          </div>
          
          <div class="emergencyCard">
            <div class="emergencyIcon">🏥</div>
            <h4>Ветеринарная служба</h4>
            <p>Если алабай выглядит уставшим или больным</p>
            <div class="emergencyPhone">8-800-555-ВЕТ</div>
            <p class="emergencyNote">Наши ветеринары всегда на связи</p>
          </div>
        </div>
        
        <button class="closeEmergency" @click="showContactInfo = false">
          Скрыть экстренные контакты
        </button>
      </div>

      <div class="statsSection">
        <h2>📊 Наша поддержка в цифрах</h2>
        <div class="statsGrid">
          <div class="statItem">
            <div class="statValue">2 мин</div>
            <div class="statLabel">Среднее время ответа в чате</div>
          </div>
          <div class="statItem">
            <div class="statValue">98%</div>
            <div class="statLabel">Довольных клиентов</div>
          </div>
          <div class="statItem">
            <div class="statValue">24/7</div>
            <div class="statLabel">Работаем круглосуточно</div>
          </div>
          <div class="statItem">
            <div class="statValue">5 звёзд</div>
            <div class="statLabel">Рейтинг на TrustPaws</div>
          </div>
        </div>
      </div>

      <div class="feedbackSection">
        <h2>✉️ Не нашли ответа?</h2>
        <p>Отправьте нам сообщение, и мы свяжемся с вами в течение 1 часа</p>
        
        <div class="feedbackForm">
          <div class="formGroup">
            <label>Ваше имя</label>
            <input type="text" v-model="feedback.name" placeholder="Как к вам обращаться?" />
          </div>
          
          <div class="formGroup">
            <label>Электронная почта</label>
            <input type="email" v-model="feedback.email" placeholder="для ответа" />
          </div>
          
          <div class="formGroup">
            <label>Тема вопроса</label>
            <select v-model="feedback.topic">
              <option value="">Выберите тему</option>
              <option value="delivery">Проблемы с доставкой</option>
              <option value="order">Вопросы по заказу</option>
              <option value="dogs">Вопросы об алабаях</option>
              <option value="payment">Оплата и возвраты</option>
              <option value="other">Другое</option>
            </select>
          </div>
          
          <div class="formGroup">
            <label>Сообщение</label>
            <textarea 
              v-model="feedback.message" 
              placeholder="Опишите вашу проблему подробно..."
              rows="4"
            ></textarea>
          </div>
          
          <div class="formGroup">
            <label class="checkboxLabel">
              <input type="checkbox" v-model="feedback.agree" />
              <span>Я согласен на обработку моих данных (включая возможность получить виртуальную похвалу для алабая)</span>
            </label>
          </div>
          
          <button 
            class="submitButton" 
            @click="submitFeedback"
            :disabled="!canSubmitFeedback"
          >
            🐾 Отправить запрос
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const chatActive = ref(false)
const isOnline = ref(true)
const newMessage = ref('')
const chatMessages = ref([
  { sender: 'bot', text: 'Привет! Я виртуальный помощник службы поддержки Алабай-доставки. Чем могу помочь?', time: '10:00' },
  { sender: 'bot', text: 'Вы можете задать вопрос о доставке, наших алабаях или заказах.', time: '10:01' },
])

const quickQuestions = ref([
  { id: 1, text: 'Сколько стоит доставка?' },
  { id: 2, text: 'Как отследить заказ?' },
  { id: 3, text: 'Можно ли покормить алабая?' },
  { id: 4, text: 'Есть ли вегетарианское меню?' },
])

const faqQuestions = ref([
  { 
    question: 'Сколько времени занимает доставка?', 
    answer: 'В среднем 30-45 минут в черте города. Наши алабаи очень быстрые!',
    open: false 
  },
  { 
    question: 'Можно ли покормить алабая при доставке?', 
    answer: 'Мы не рекомендуем кормить наших курьеров — они на специальной диете. Но можно дать лакомство из нашего специального набора за 50₽.',
    open: false 
  },
  { 
    question: 'Что делать, если еда остыла по дороге?', 
    answer: 'Такое случается крайне редко! Если это произошло, позвоните на горячую линию — мы бесплатно передоставим заказ или вернём деньги.',
    open: false 
  },
  { 
    question: 'Как выбрать алабая для доставки?', 
    answer: 'Алабай выбирается автоматически в зависимости от размера заказа и расстояния. Хотите конкретного пса? Оставьте пожелание в комментариях к заказу!',
    open: false 
  },
  { 
    question: 'Работаете ли вы в плохую погоду?', 
    answer: 'Да! Наши алабаи обожают снег и дождь. Только в случае урагана или грозы доставка может быть отложена.',
    open: false 
  },
])

const feedback = ref({
  name: '',
  email: '',
  topic: '',
  message: '',
  agree: false
})

const showContactInfo = ref(false)
const faqSection = ref(null)

const toggleChat = () => {
  chatActive.value = !chatActive.value
  if (chatActive.value) {
    setTimeout(() => {
      addBotMessage('Чем я могу помочь? Задайте вопрос или выберите один из быстрых вопросов ниже!')
    }, 300)
  }
}

const openChat = () => {
  chatActive.value = true
}

const sendMessage = () => {
  if (!newMessage.value.trim() || !isOnline.value) return
  
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  chatMessages.value.push({
    sender: 'user',
    text: newMessage.value,
    time: time
  })
  
  setTimeout(() => {
    addBotMessage(getBotResponse(newMessage.value))
  }, 1000)
  
  newMessage.value = ''
}

const addBotMessage = (text) => {
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  chatMessages.value.push({
    sender: 'bot',
    text: text,
    time: time
  })
}

const getBotResponse = (userMessage) => {
  const lowerMessage = userMessage.toLowerCase()
  
  if (lowerMessage.includes('доставк') || lowerMessage.includes('время')) {
    return 'Доставка занимает 30-45 минут в черте города. За городом — до 90 минут.'
  } else if (lowerMessage.includes('цена') || lowerMessage.includes('стоимость')) {
    return 'Стоимость доставки — 149₽. При заказе от 1000₽ — доставка бесплатно!'
  } else if (lowerMessage.includes('алабай') || lowerMessage.includes('собака')) {
    return 'Наши алабаи проходят специальную подготовку и регулярные медосмотры. Все здоровы и счастливы!'
  } else if (lowerMessage.includes('отслеж')) {
    return 'Отследить заказ можно в личном кабинете. Наш алабай отправляет GPS-координаты каждые 5 минут!'
  } else {
    const responses = [
      'Понял ваш вопрос! Перевожу на живого оператора... (шутка, я сам живой(почти))',
      'Интересный вопрос! Уточните, пожалуйста?',
      'Сейчас проверю эту информацию в нашей базе данных...',
      'Для решения этого вопроса рекомендую связаться через форму обратной связи ниже.',
      'Наши алабаи уже бегут с ответом! (Обычно они быстрее с доставкой еды)'
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }
}

const selectQuickQuestion = (question) => {
  newMessage.value = question.text
  sendMessage()
}

const toggleFAQ = (index) => {
  faqQuestions.value[index].open = !faqQuestions.value[index].open
}

const scrollToFAQ = () => {
  if (faqSection.value) {
    faqSection.value.scrollIntoView({ behavior: 'smooth' })
    if (!faqQuestions.value[0].open) {
      faqQuestions.value[0].open = true
    }
  }
}

const submitFeedback = () => {
  if (!canSubmitFeedback.value) return
  
  alert('Спасибо за обращение! Наши алабаи уже несутся с ответом. Мы свяжемся с вами в течение часа.')
  
  feedback.value = {
    name: '',
    email: '',
    topic: '',
    message: '',
    agree: false
  }
}

const canSubmitFeedback = computed(() => {
  return feedback.value.name && 
         feedback.value.email && 
         feedback.value.topic && 
         feedback.value.message && 
         feedback.value.agree
})
</script>

<style scoped>
.supportPage {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #f0f7ff 0%, #e6f2ff 100%);
  overflow-y: auto;
  overflow-x: hidden;
  padding: 20px;
  box-sizing: border-box;
}

.content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 100px 20px 50px;
  color: #333;
  position: relative;
  z-index: 1;
}

.headerSection {
  text-align: center;
  margin-bottom: 50px;
  padding: 30px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 3px solid #DBDFD0;
  position: relative;
  z-index: 2;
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
  font-size: 20px;
  color: #7f8c8d;
}

.supportOptions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 50px;
}

.optionCard {
  background: white;
  border-radius: 20px;
  padding: 30px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  border: 2px solid transparent;
  position: relative;
  overflow: hidden;
}

.optionCard:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
  border-color: #28FB6E;
}

.optionCard:nth-child(2):hover {
  border-color: #3498db;
}

.optionCard:nth-child(3):hover {
  border-color: #e74c3c;
}

.optionIcon {
  font-size: 60px;
  margin-bottom: 20px;
}

.optionCard h3 {
  font-size: 24px;
  color: #2c3e50;
  margin-bottom: 15px;
}

.optionCard p {
  font-size: 16px;
  color: #666;
  line-height: 1.5;
  margin-bottom: 20px;
}

.statusBadge, .countBadge, .alertBadge {
  display: inline-block;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: bold;
}

.statusBadge.online {
  background: #28FB6E;
  color: white;
}

.countBadge {
  background: #3498db;
  color: white;
}

.alertBadge {
  background: #e74c3c;
  color: white;
}

.chatContainer {
  background: white;
  border-radius: 20px;
  margin-bottom: 50px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  border: 3px solid #DBDFD0;
  position: relative;
  z-index: 3;
}

.chatContainer.active {
  border-color: #28FB6E;
}

.chatHeader {
  background: #2c3e50;
  color: white;
  padding: 20px 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
  transition: background 0.3s ease;
}

.chatHeader:hover {
  background: #34495e;
}

.chatTitle {
  font-size: 22px;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 10px;
}

.chatIcon {
  font-size: 24px;
}

.chatStatus {
  font-size: 14px;
  padding: 4px 12px;
  border-radius: 12px;
  background: #28FB6E;
}

.chatStatus.online {
  background: #28FB6E;
}

.chatToggle {
  font-size: 24px;
  font-weight: bold;
}

.chatBody {
  padding: 30px;
}

.chatMessages {
  height: 300px;
  overflow-y: auto;
  margin-bottom: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 10px;
  border: 1px solid #eee;
}

.message {
  margin-bottom: 20px;
  max-width: 70%;
}

.message.user {
  margin-left: auto;
  text-align: right;
}

.message.bot {
  margin-right: auto;
}

.messageContent {
  padding: 15px;
  border-radius: 15px;
  display: inline-block;
  font-size: 16px;
  line-height: 1.4;
}

.message.user .messageContent {
  background: #28FB6E;
  color: white;
  border-bottom-right-radius: 5px;
}

.message.bot .messageContent {
  background: white;
  color: #333;
  border: 1px solid #DBDFD0;
  border-bottom-left-radius: 5px;
}

.messageTime {
  font-size: 12px;
  color: #999;
  margin-top: 5px;
}

.chatInput {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}

.chatInput input {
  flex: 1;
  padding: 15px 20px;
  border: 2px solid #DBDFD0;
  border-radius: 10px;
  font-size: 16px;
  outline: none;
  transition: border-color 0.3s ease;
}

.chatInput input:focus {
  border-color: #28FB6E;
}

.chatInput input:disabled {
  background: #f5f5f5;
  cursor: not-allowed;
}

.sendButton {
  padding: 15px 25px;
  background: #28FB6E;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 24px;
  cursor: pointer;
  transition: background 0.3s ease;
  min-width: 70px;
}

.sendButton:hover:not(:disabled) {
  background: #25d96b;
}

.sendButton:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.quickQuestions {
  background: #f8f9fa;
  padding: 20px;
  border-radius: 10px;
  border: 1px solid #eee;
}

.quickQuestions p {
  margin-bottom: 15px;
  font-weight: bold;
  color: #2c3e50;
}

.quickButtons {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.quickBtn {
  padding: 10px 20px;
  background: white;
  border: 1px solid #DBDFD0;
  border-radius: 20px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
}

.quickBtn:hover {
  background: #28FB6E;
  color: white;
  border-color: #28FB6E;
}

/* FAQ секция */
.faqSection {
  background: white;
  border-radius: 20px;
  padding: 40px;
  margin-bottom: 50px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 3px solid #DBDFD0;
  position: relative;
  z-index: 2;
}

.faqSection h2 {
  text-align: center;
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 40px;
}

.faqList {
  max-width: 800px;
  margin: 0 auto;
}

.faqItem {
  border-bottom: 2px solid #f0f0f0;
  margin-bottom: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.faqItem:last-child {
  border-bottom: none;
}

.faqItem:hover {
  background: #f8f9fa;
  border-radius: 10px;
}

.faqQuestion {
  padding: 25px;
  font-size: 20px;
  font-weight: bold;
  color: #2c3e50;
  display: flex;
  align-items: center;
  gap: 15px;
}

.faqIcon {
  font-size: 24px;
  font-weight: bold;
  color: #28FB6E;
  width: 30px;
  text-align: center;
}

.faqAnswer {
  padding: 0 25px 25px 70px;
  font-size: 18px;
  color: #666;
  line-height: 1.6;
}

/* Экстренные контакты */
.contactInfoSection {
  background: #fff8f8;
  border-radius: 20px;
  padding: 40px;
  margin-bottom: 50px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 3px solid #e74c3c;
  position: relative;
  z-index: 2;
}

.emergencyHeader {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;
  justify-content: center;
}

.emergencyIcon {
  font-size: 40px;
}

.emergencyHeader h3 {
  font-size: 28px;
  color: #e74c3c;
  margin: 0;
}

.emergencyContacts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
  margin-bottom: 30px;
}

.emergencyCard {
  background: white;
  border-radius: 15px;
  padding: 25px;
  text-align: center;
  border: 2px solid #e74c3c;
  transition: transform 0.3s ease;
}

.emergencyCard:hover {
  transform: translateY(-5px);
}

.emergencyCard .emergencyIcon {
  font-size: 50px;
  margin-bottom: 15px;
}

.emergencyCard h4 {
  font-size: 22px;
  color: #2c3e50;
  margin-bottom: 10px;
}

.emergencyCard p {
  font-size: 16px;
  color: #666;
  margin-bottom: 15px;
  line-height: 1.4;
}

.emergencyPhone {
  font-size: 24px;
  font-weight: bold;
  color: #e74c3c;
  margin: 15px 0;
}

.emergencyNote {
  font-size: 14px;
  color: #999;
  font-style: italic;
  margin-top: 10px;
}

.closeEmergency {
  display: block;
  margin: 0 auto;
  padding: 15px 30px;
  background: #e74c3c;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.3s ease;
}

.closeEmergency:hover {
  background: #c0392b;
}

/* Статистика */
.statsSection {
  background: white;
  border-radius: 20px;
  padding: 40px;
  margin-bottom: 50px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 3px solid #DBDFD0;
  position: relative;
  z-index: 2;
}

.statsSection h2 {
  text-align: center;
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 40px;
}

.statsGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 30px;
  max-width: 900px;
  margin: 0 auto;
}

.statItem {
  text-align: center;
  padding: 30px 20px;
  background: #f8f9fa;
  border-radius: 15px;
  transition: transform 0.3s ease;
}

.statItem:hover {
  transform: translateY(-10px);
  background: white;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

.statValue {
  font-size: 48px;
  font-weight: bold;
  color: #28FB6E;
  margin-bottom: 15px;
}

.statLabel {
  font-size: 18px;
  color: #666;
  line-height: 1.4;
}

.feedbackSection {
  background: white;
  border-radius: 20px;
  padding: 40px;
  margin-bottom: 50px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 3px solid #DBDFD0;
  position: relative;
  z-index: 2;
}

.feedbackSection h2 {
  text-align: center;
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 20px;
}

.feedbackSection > p {
  text-align: center;
  font-size: 18px;
  color: #666;
  margin-bottom: 40px;
}

.feedbackForm {
  max-width: 600px;
  margin: 0 auto;
}

.formGroup {
  margin-bottom: 25px;
}

.formGroup label {
  display: block;
  font-size: 16px;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 8px;
}

.formGroup input,
.formGroup select,
.formGroup textarea {
  width: 100%;
  padding: 15px;
  border: 2px solid #DBDFD0;
  border-radius: 10px;
  font-size: 16px;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
}

.formGroup input:focus,
.formGroup select:focus,
.formGroup textarea:focus {
  outline: none;
  border-color: #28FB6E;
}

.formGroup textarea {
  resize: vertical;
  min-height: 120px;
}

.checkboxLabel {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-weight: normal;
  cursor: pointer;
}

.checkboxLabel input {
  width: auto;
  margin-top: 5px;
  cursor: pointer;
}

.submitButton {
  display: block;
  width: 100%;
  padding: 20px;
  background: #28FB6E;
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.3s ease;
  margin-top: 30px;
}

.submitButton:hover:not(:disabled) {
  background: #25d96b;
}

.submitButton:disabled {
  background: #ccc;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .supportPage {
    padding: 10px;
  }
  
  .content {
    padding: 80px 10px 30px;
  }
  
  .headerSection h1 {
    font-size: 28px;
  }
  
  .subtitle {
    font-size: 16px;
  }
  
  .supportOptions {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .optionCard {
    padding: 20px;
  }
  
  .optionIcon {
    font-size: 50px;
  }
  
  .optionCard h3 {
    font-size: 20px;
  }
  
  .chatHeader {
    padding: 15px 20px;
  }
  
  .chatTitle {
    font-size: 18px;
  }
  
  .chatBody {
    padding: 20px;
  }
  
  .chatMessages {
    height: 250px;
    padding: 15px;
  }
  
  .messageContent {
    font-size: 14px;
    padding: 12px;
  }
  
  .faqSection,
  .contactInfoSection,
  .statsSection,
  .feedbackSection {
    padding: 25px 20px;
    margin-bottom: 30px;
  }
  
  .faqQuestion {
    font-size: 18px;
    padding: 20px;
  }
  
  .faqAnswer {
    font-size: 16px;
    padding: 0 20px 20px 60px;
  }
  
  .emergencyContacts {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .statsGrid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  
  .statValue {
    font-size: 36px;
  }
}

@media (max-width: 480px) {
  .headerSection h1 {
    font-size: 24px;
  }
  
  .content {
    padding: 70px 5px 20px;
  }
  
  .statsGrid {
    grid-template-columns: 1fr;
  }
  
  .quickButtons {
    flex-direction: column;
  }
  
  .quickBtn {
    width: 100%;
  }
  
  .chatInput {
    flex-direction: column;
  }
  
  .sendButton {
    width: 100%;
  }
}


.chatMessages::-webkit-scrollbar {
  width: 8px;
}

.chatMessages::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.chatMessages::-webkit-scrollbar-thumb {
  background: #28FB6E;
  border-radius: 4px;
}

.chatMessages::-webkit-scrollbar-thumb:hover {
  background: #25d96b;
}

.supportPage::-webkit-scrollbar {
  width: 10px;
}

.supportPage::-webkit-scrollbar-track {
  background: #f1f1f1;
}

.supportPage::-webkit-scrollbar-thumb {
  background: #28FB6E;
  border-radius: 5px;
}

.supportPage::-webkit-scrollbar-thumb:hover {
  background: #25d96b;
}
</style>