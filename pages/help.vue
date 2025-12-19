<template>
  <div class="donationPage">
    <div class="content">
      <div class="headerSection">
        <h1>Помогите нашим алабаям</h1>
        <p class="subtitle">Ваши пожертвования помогают кормить, лечить и заботиться о наших верных курьерах</p>
      </div>

      <div class="totalStats">
        <div class="statCard">
          <div class="statInfo">
            <div class="statValue">{{ formatCurrency(totalRaised) }}</div>
            <div class="statLabel">Собрано всего</div>
          </div>
        </div>
        <div class="statCard">
          <div class="statInfo">
            <div class="statValue">{{ formatCurrency(monthlyGoal) }}</div>
            <div class="statLabel">Цель на месяц</div>
          </div>
        </div>
        <div class="statCard">
          <div class="statInfo">
            <div class="statValue">{{ happyDogs }}</div>
            <div class="statLabel">Счастливых собак</div>
          </div>
        </div>
        <div class="statCard">
          <div class="statInfo">
            <div class="statValue">{{ donorsCount }}</div>
            <div class="statLabel">Щедрых доноров</div>
          </div>
        </div>
      </div>

      <div class="progressSection">
        <h2>Прогресс сбора на месяц</h2>
        <div class="progressContainer">
          <div class="progressBar">
            <div 
              class="progressFill" 
              :style="{ width: monthlyProgress + '%' }"
            ></div>
          </div>
          <div class="progressInfo">
            <span class="progressText">{{ monthlyProgress }}%</span>
            <span class="progressAmount">{{ formatCurrency(totalRaised) }} из {{ formatCurrency(monthlyGoal) }}</span>
          </div>
        </div>
        <p class="progressNote">Осталось собрать: {{ formatCurrency(monthlyGoal - totalRaised) }}</p>
      </div>

      <div class="dogsSection">
        <h2>Наши хвостатые герои</h2>
        <p class="sectionSubtitle">Выберите, кому из алабаев вы хотите помочь</p>
        
        <div class="dogsGrid">
          <div 
            v-for="dog in dogs" 
            :key="dog.id" 
            class="dogCard"
            :class="{ selected: selectedDog?.id === dog.id }"
            @click="selectDog(dog)"
          >
            <div class="dogImage">
              <img :src="dog.image" :alt="dog.name" />
              <div class="dogStatus" :class="dog.status">
                {{ dog.status === 'healthy' ? 'Здоров' : 'Лечится' }}
              </div>
            </div>
            <div class="dogInfo">
              <h3>{{ dog.name }}</h3>
              <p class="dogRole">{{ dog.role }}</p>
              <p class="dogDescription">{{ dog.description }}</p>
              
              <div class="dogProgress">
                <div class="dogProgressInfo">
                  <span>Собрано для {{ dog.name }}:</span>
                  <span class="dogAmount">{{ formatCurrency(dog.raised) }}</span>
                </div>
                <div class="dogProgressBar">
                  <div 
                    class="dogProgressFill" 
                    :style="{ width: (dog.raised / dog.goal * 100) + '%' }"
                  ></div>
                </div>
                <div class="dogGoal">
                  Цель: {{ formatCurrency(dog.goal) }}
                </div>
              </div>
              
              <div class="dogNeeds">
                <h4>Что нужно:</h4>
                <ul>
                  <li v-for="need in dog.needs" :key="need">
                    {{ need }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="donationFormSection" v-if="selectedDog">
        <div class="donationFormHeader">
          <h2>Пожертвование для {{ selectedDog.name }}</h2>
          <div class="selectedDogPreview">
            <img :src="selectedDog.image" :alt="selectedDog.name" />
            <div class="selectedDogInfo">
              <h3>{{ selectedDog.name }}</h3>
              <p>{{ selectedDog.role }}</p>
            </div>
          </div>
        </div>
        
        <div class="donationForm">
          <div class="formGroup">
            <label>Сумма пожертвования (₽)</label>
            <div class="amountOptions">
              <button 
                v-for="amount in quickAmounts" 
                :key="amount"
                class="amountBtn"
                :class="{ active: donationAmount === amount }"
                @click="donationAmount = amount"
              >
                {{ amount }} ₽
              </button>
            </div>
            <div class="customAmount">
              <input 
                type="number" 
                v-model="donationAmount" 
                placeholder="Другая сумма"
                min="10"
                @input="validateAmount"
              />
              <span class="currency">₽</span>
            </div>
          </div>
          
          <div class="formGroup">
            <label>Тип пожертвования</label>
            <div class="donationType">
              <label class="typeOption">
                <input 
                  type="radio" 
                  v-model="donationType" 
                  value="one-time"
                />
                <span class="typeLabel">
                  <span class="typeIcon">💫</span>
                  <span class="typeText">
                    <strong>Разовое</strong>
                    <small>Пожертвовать один раз</small>
                  </span>
                </span>
              </label>
              <label class="typeOption">
                <input 
                  type="radio" 
                  v-model="donationType" 
                  value="monthly"
                />
                <span class="typeLabel">
                  <span class="typeIcon">📅</span>
                  <span class="typeText">
                    <strong>Ежемесячное</strong>
                    <small>Автоматически каждый месяц</small>
                  </span>
                </span>
              </label>
            </div>
          </div>
          
          <div class="formGroup">
            <label>Сообщение для {{ selectedDog.name }} (необязательно)</label>
            <textarea 
              v-model="donationMessage" 
              placeholder="Напишите пожелание для собаки..."
              rows="3"
              maxlength="200"
            ></textarea>
            <div class="charCounter">
              {{ donationMessage.length }}/200 символов
            </div>
          </div>
          
          <div class="formGroup">
            <label class="checkboxLabel">
              <input type="checkbox" v-model="showNamePublicly" />
              <span>Показывать мое имя публично в списке доноров</span>
            </label>
            <label class="checkboxLabel">
              <input type="checkbox" v-model="agreeToTerms" />
              <span>Я согласен с <a href="#" @click.prevent="showTerms = true">условиями пожертвования</a></span>
            </label>
          </div>
          
          <button 
            class="donateButton"
            @click="processDonation"
            :disabled="!canDonate"
            :class="{ loading: isProcessing }"
          >
            <span v-if="!isProcessing">
              Пожертвовать {{ donationAmount }} ₽
            </span>
            <span v-else>
              <span class="spinner"></span> Обработка...
            </span>
          </button>
          
          <p class="donationNote">
            Каждое пожертвование помогает нашим алабаям быть счастливыми и здоровыми
          </p>
        </div>
      </div>

      <div class="donorsSection">
        <h2>Последние пожертвования</h2>
        <div class="donorsList">
          <div v-for="donor in recentDonors" :key="donor.id" class="donorCard">
            <div class="donorAvatar">
              {{ donor.avatar }}
            </div>
            <div class="donorInfo">
              <div class="donorName">
                {{ donor.anonymous ? 'Анонимный донор' : donor.name }}
                <span class="donorBadge" v-if="donor.monthly">Ежемесячно</span>
              </div>
              <div class="donorDog">Для: {{ donor.dog }}</div>
              <div class="donorAmount">{{ formatCurrency(donor.amount) }}</div>
              <div class="donorTime">{{ donor.time }}</div>
              <div class="donorMessage" v-if="donor.message">
                "{{ donor.message }}"
              </div>
            </div>
          </div>
        </div>
        <button class="loadMoreBtn" @click="loadMoreDonors">
          Показать еще
        </button>
      </div>

      <div class="usageSection">
        <h2>Как используются пожертвования</h2>
        <div class="usageGrid">
          <div class="usageCard">
            <h3>Качественное питание</h3>
            <p>Премиальные корма, витамины и лакомства для наших алабаев</p>
            <div class="usagePercent">40%</div>
          </div>
          <div class="usageCard">
            <h3>Ветеринарная помощь</h3>
            <p>Регулярные осмотры, вакцинация и лечение при необходимости</p>
            <div class="usagePercent">30%</div>
          </div>
          <div class="usageCard">
            <h3>Комфортные условия</h3>
            <p>Теплые будки, мягкие подстилки и игровые площадки</p>
            <div class="usagePercent">20%</div>
          </div>
          <div class="usageCard">
            <h3>Игрушки и развлечения</h3>
            <p>Мячики, игрушки и тренажеры для активного отдыха</p>
            <div class="usagePercent">10%</div>
          </div>
        </div>
      </div>

      <div class="modalOverlay" v-if="showSuccessModal" @click="showSuccessModal = false">
        <div class="modalContent" @click.stop>
          <button class="closeModal" @click="showSuccessModal = false">×</button>
          <div class="modalIcon">✓</div>
          <h2>Спасибо за ваше пожертвование</h2>
          <p>Вы только что помогли {{ selectedDog?.name }} стать немного счастливее</p>
          
          <div class="donationReceipt">
            <div class="receiptRow">
              <span>Сумма:</span>
              <strong>{{ formatCurrency(donationAmount) }}</strong>
            </div>
            <div class="receiptRow">
              <span>Для:</span>
              <strong>{{ selectedDog?.name }}</strong>
            </div>
            <div class="receiptRow">
              <span>Тип:</span>
              <strong>{{ donationType === 'one-time' ? 'Разовое' : 'Ежемесячное' }}</strong>
            </div>
            <div class="receiptRow">
              <span>ID транзакции:</span>
              <code>{{ transactionId }}</code>
            </div>
            <div class="receiptRow" v-if="donationMessage">
              <span>Ваше сообщение:</span>
              <em>"{{ donationMessage }}"</em>
            </div>
          </div>
          
          <div class="modalActions">
            <button class="modalBtn secondary" @click="showSuccessModal = false">
              Закрыть
            </button>
            <button class="modalBtn primary" @click="shareDonation">
              Поделиться
            </button>
          </div>
          
          <p class="modalNote">
            Квитанция отправлена на вашу электронную почту
          </p>
        </div>
      </div>

      <div class="modalOverlay" v-if="showTerms" @click="showTerms = false">
        <div class="modalContent termsModal" @click.stop>
          <button class="closeModal" @click="showTerms = false">×</button>
          <h2>Условия пожертвования</h2>
          <div class="termsContent">
            <p>Благодарим вас за желание помочь нашим алабаям. Пожалуйста, ознакомьтесь с условиями:</p>
            <ul>
              <li>Все пожертвования идут на содержание, питание и ветеринарную помощь нашим собакам-курьерам</li>
              <li>Мы ежемесячно публикуем финансовый отчет на нашем сайте</li>
              <li>Вы можете запросить информацию о том, как были использованы ваши средства</li>
              <li>Ежемесячные пожертвования могут быть отменены в любой момент</li>
              <li>Мы гарантируем, что не менее 90% средств идут непосредственно на нужды собак</li>
            </ul>
          </div>
          <button class="modalBtn primary" @click="showTerms = false">
            Понятно
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

const totalRaised = ref(125430)
const monthlyGoal = ref(200000)
const happyDogs = ref(5)
const donorsCount = ref(342)

const monthlyProgress = computed(() => {
  return Math.min(100, Math.round((totalRaised.value / monthlyGoal.value) * 100))
})

const dogs = ref([
  {
    id: 1,
    name: 'Алекс',
    role: 'Вожак стаи',
    description: 'Самый опытный курьер, знает все маршруты. Нуждается в специальном питании для суставов.',
    image: '/_nuxt/assets/images/Alex.svg',
    raised: 45000,
    goal: 60000,
    needs: ['Витамины для суставов', 'Ортопедическая подстилка', 'Специальный корм'],
    status: 'healthy'
  },
  {
    id: 2,
    name: 'Джек',
    role: 'Скоростной курьер',
    description: 'Самый быстрый в стае. Тратит много энергии, нуждается в высококалорийном питании.',
    image: '/_nuxt/assets/images/Jack.svg',
    raised: 38000,
    goal: 50000,
    needs: ['Энергетические добавки', 'Защитные ботинки', 'GPS-трекер'],
    status: 'healthy'
  },
  {
    id: 3,
    name: 'Сф',
    role: 'Упрямый курьер',
    description: 'Молодой и перспективный. Нуждается в дополнительном обучении и социализации.',
    image: '/_nuxt/assets/images/SF.svg',
    raised: 28000,
    goal: 40000,
    needs: ['Курсы дрессировки', 'Игрушки для развития', 'Витаминный комплекс'],
    status: 'healthy'
  },
  {
    id: 4,
    name: 'Джонни',
    role: 'Силовой курьер',
    description: 'Перевозит тяжелые заказы. Нуждается в особом уходе за лапами и контроле веса.',
    image: '/_nuxt/assets/images/Jonny.svg',
    raised: 32000,
    goal: 45000,
    needs: ['Диетический корм', 'Массажер для лап', 'Регулярные осмотры'],
    status: 'treatment'
  },
  {
    id: 5,
    name: 'Сэм',
    role: 'Добрый курьер',
    description: 'Ласковый и общительный. Нуждается в эмоциональной поддержке и игрушках для комфорта.',
    image: '/_nuxt/assets/images/Sam.svg',
    raised: 21000,
    goal: 35000,
    needs: ['Мягкие игрушки', 'Уютная будка', 'Регулярные прогулки'],
    status: 'healthy'
  }
])

const selectedDog = ref(dogs.value[0])
const donationAmount = ref(500)
const donationType = ref('one-time')
const donationMessage = ref('')
const showNamePublicly = ref(true)
const agreeToTerms = ref(false)
const isProcessing = ref(false)
const quickAmounts = [100, 300, 500, 1000, 2000]
const showSuccessModal = ref(false)
const showTerms = ref(false)
const transactionId = ref('')

const recentDonors = ref([
  {
    id: 1,
    name: 'Анна Петрова',
    avatar: 'АП',
    dog: 'Алекс',
    amount: 2000,
    time: '2 часа назад',
    message: 'За теплую зиму',
    monthly: true,
    anonymous: false
  },
  {
    id: 2,
    name: 'Сергей Иванов',
    avatar: 'СИ',
    dog: 'Джек',
    amount: 500,
    time: '5 часов назад',
    message: 'За скорость',
    monthly: false,
    anonymous: false
  },
  {
    id: 3,
    name: '',
    avatar: 'А',
    dog: 'Сэм',
    amount: 1000,
    time: 'Вчера',
    message: 'Чтобы был самый ласковый',
    monthly: false,
    anonymous: true
  },
  {
    id: 4,
    name: 'Мария Сидорова',
    avatar: 'МС',
    dog: 'Джонни',
    amount: 1500,
    time: '2 дня назад',
    message: 'Выздоравливай скорее',
    monthly: true,
    anonymous: false
  },
  {
    id: 5,
    name: 'Владимир',
    avatar: 'В',
    dog: 'Сф',
    amount: 750,
    time: '3 дня назад',
    message: 'Учись хорошо',
    monthly: false,
    anonymous: false
  }
])

const canDonate = computed(() => {
  return donationAmount.value >= 10 && agreeToTerms.value
})

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: 0
  }).format(amount)
}

const selectDog = (dog) => {
  selectedDog.value = dog
  setTimeout(() => {
    document.querySelector('.donationFormSection')?.scrollIntoView({ behavior: 'smooth' })
  }, 100)
}

const validateAmount = () => {
  if (donationAmount.value < 10) {
    donationAmount.value = 10
  }
}

const processDonation = () => {
  if (!canDonate.value || isProcessing.value) return
  
  isProcessing.value = true
  
  setTimeout(() => {
    totalRaised.value += donationAmount.value
    donorsCount.value += 1
    
    const dogIndex = dogs.value.findIndex(d => d.id === selectedDog.value.id)
    if (dogIndex !== -1) {
      dogs.value[dogIndex].raised += donationAmount.value
    }
    
    const newDonor = {
      id: recentDonors.value.length + 1,
      name: showNamePublicly.value ? 'Вы' : '',
      avatar: showNamePublicly.value ? 'В' : 'А',
      dog: selectedDog.value.name,
      amount: donationAmount.value,
      time: 'Только что',
      message: donationMessage.value || 'Спасибо за вашу работу',
      monthly: donationType.value === 'monthly',
      anonymous: !showNamePublicly.value
    }
    
    recentDonors.value.unshift(newDonor)
    
    transactionId.value = 'DON-' + Date.now().toString().slice(-8)
    
    showSuccessModal.value = true
    isProcessing.value = false
    
    donationMessage.value = ''
    agreeToTerms.value = false
  }, 1500)
}

const shareDonation = () => {
  const text = `Я только что пожертвовал ${donationAmount.value}₽ для ${selectedDog.value.name} через Alabai Delivery`
  
  if (navigator.share) {
    navigator.share({
      title: 'Я помог алабаю',
      text: text,
      url: window.location.href
    })
  } else {
    navigator.clipboard.writeText(text)
    alert('Текст скопирован в буфер обмена')
  }
}

const loadMoreDonors = () => {
  const newDonors = [
    {
      id: recentDonors.value.length + 1,
      name: 'Елена',
      avatar: 'Е',
      dog: 'Все собаки',
      amount: 2500,
      time: 'Неделю назад',
      message: 'За ваши улыбки',
      monthly: true,
      anonymous: false
    },
    {
      id: recentDonors.value.length + 2,
      name: '',
      avatar: 'А',
      dog: 'Джек',
      amount: 100,
      time: 'Неделю назад',
      message: 'Маленький вклад в большое дело',
      monthly: false,
      anonymous: true
    }
  ]
  
  recentDonors.value.push(...newDonors)
}

onMounted(() => {
  setTimeout(() => {
  }, 500)
})
</script>

<style scoped>
.donationPage {
  width: 100%;
  min-height: 100vh;
  background: linear-gradient(135deg, #f0fff4 0%, #e6fff0 100%);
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
}

.headerSection {
  text-align: center;
  margin-bottom: 50px;
  padding: 40px;
  background: white;
  border-radius: 25px;
  box-shadow: 0 15px 35px rgba(39, 251, 110, 0.1);
  border: 4px solid #28FB6E;
  position: relative;
  overflow: hidden;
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
  font-size: 22px;
  color: #27ae60;
  position: relative;
  z-index: 1;
}

.totalStats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 25px;
  margin-bottom: 50px;
}

.statCard {
  background: white;
  border-radius: 20px;
  padding: 25px;
  display: flex;
  align-items: center;
  gap: 20px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
  transition: transform 0.3s ease;
  border: 2px solid #DBDFD0;
}

.statCard:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.12);
}

.statIcon {
  font-size: 50px;
  width: 80px;
  height: 80px;
  background: #e8f5e9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.statInfo {
  flex: 1;
}

.statValue {
  font-size: 36px;
  font-weight: bold;
  color: #27ae60;
  margin-bottom: 5px;
}

.statLabel {
  font-size: 16px;
  color: #666;
}

.progressSection {
  background: white;
  border-radius: 20px;
  padding: 40px;
  margin-bottom: 50px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 3px solid #DBDFD0;
}

.progressSection h2 {
  text-align: center;
  font-size: 28px;
  color: #2c3e50;
  margin-bottom: 30px;
}

.progressContainer {
  margin-bottom: 20px;
}

.progressBar {
  height: 30px;
  background: #f0f0f0;
  border-radius: 15px;
  overflow: hidden;
  margin-bottom: 15px;
  position: relative;
}

.progressFill {
  height: 100%;
  background: linear-gradient(90deg, #28FB6E, #2ecc71);
  border-radius: 15px;
  transition: width 1.5s ease-in-out;
  position: relative;
  overflow: hidden;
}

.progressFill::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, 
    transparent 0%, 
    rgba(255, 255, 255, 0.3) 50%, 
    transparent 100%);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

.progressInfo {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.progressText {
  font-size: 24px;
  font-weight: bold;
  color: #27ae60;
}

.progressAmount {
  font-size: 18px;
  color: #666;
}

.progressNote {
  text-align: center;
  font-size: 18px;
  color: #e74c3c;
  font-weight: bold;
  padding: 15px;
  background: #fff8f8;
  border-radius: 10px;
  border: 2px solid #ffeaea;
}

.dogsSection {
  margin-bottom: 50px;
}

.dogsSection h2 {
  text-align: center;
  font-size: 36px;
  color: #2c3e50;
  margin-bottom: 15px;
}

.sectionSubtitle {
  text-align: center;
  font-size: 18px;
  color: #666;
  margin-bottom: 40px;
}

.dogsGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 30px;
}

.dogCard {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  border: 3px solid transparent;
}

.dogCard:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  border-color: #28FB6E;
}

.dogCard.selected {
  border-color: #28FB6E;
  box-shadow: 0 0 0 3px rgba(40, 251, 110, 0.3);
}

.dogImage {
  position: relative;
  height: 250px;
  overflow: hidden;
}

.dogImage img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #f8f9fa;
  padding: 20px;
  transition: transform 0.5s ease;
}

.dogCard:hover .dogImage img {
  transform: scale(1.05);
}

.dogStatus {
  position: absolute;
  top: 15px;
  right: 15px;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: bold;
  color: white;
}

.dogStatus.healthy {
  background: #28FB6E;
}

.dogStatus.treatment {
  background: #e74c3c;
}

.dogInfo {
  padding: 25px;
}

.dogInfo h3 {
  font-size: 24px;
  color: #2c3e50;
  margin-bottom: 5px;
}

.dogRole {
  color: #27ae60;
  font-weight: 500;
  margin-bottom: 15px;
}

.dogDescription {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
}

.dogProgress {
  margin-bottom: 20px;
}

.dogProgressInfo {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  font-size: 14px;
  color: #666;
}

.dogAmount {
  font-weight: bold;
  color: #27ae60;
}

.dogProgressBar {
  height: 10px;
  background: #f0f0f0;
  border-radius: 5px;
  overflow: hidden;
  margin-bottom: 8px;
}

.dogProgressFill {
  height: 100%;
  background: linear-gradient(90deg, #28FB6E, #2ecc71);
  border-radius: 5px;
  transition: width 1s ease;
}

.dogGoal {
  text-align: right;
  font-size: 14px;
  color: #999;
}

.dogNeeds h4 {
  font-size: 16px;
  color: #2c3e50;
  margin-bottom: 10px;
}

.dogNeeds ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.dogNeeds li {
  padding: 8px 0;
  color: #666;
  border-bottom: 1px solid #f0f0f0;
  position: relative;
  padding-left: 25px;
}

.dogNeeds li:last-child {
  border-bottom: none;
}

.dogNeeds li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #28FB6E;
  font-weight: bold;
}

.donationFormSection {
  background: white;
  border-radius: 20px;
  padding: 40px;
  margin-bottom: 50px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 3px solid #DBDFD0;
}

.donationFormHeader {
  text-align: center;
  margin-bottom: 40px;
}

.donationFormHeader h2 {
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 20px;
}

.selectedDogPreview {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  background: #f8f9fa;
  padding: 15px 30px;
  border-radius: 15px;
  border: 2px solid #28FB6E;
}

.selectedDogPreview img {
  width: 100px;
  height: 100px;
  object-fit: contain;
  background: #f8f9fa;
  padding: 10px;
  border-radius: 10px;
}

.selectedDogInfo h3 {
  margin: 0;
  font-size: 22px;
  color: #2c3e50;
}

.selectedDogInfo p {
  margin: 5px 0 0;
  color: #27ae60;
  font-weight: 500;
}

.donationForm {
  max-width: 600px;
  margin: 0 auto;
}

.formGroup {
  margin-bottom: 30px;
}

.formGroup label {
  display: block;
  font-size: 16px;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 15px;
}

.amountOptions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 20px;
}

.amountBtn {
  padding: 15px 25px;
  background: white;
  border: 2px solid #DBDFD0;
  border-radius: 10px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  flex: 1;
  min-width: 100px;
}

.amountBtn:hover {
  border-color: #28FB6E;
  background: #f8fff9;
}

.amountBtn.active {
  background: #28FB6E;
  color: white;
  border-color: #28FB6E;
}

.customAmount {
  position: relative;
}

.customAmount input {
  width: 100%;
  padding: 18px 20px;
  padding-right: 60px;
  border: 2px solid #DBDFD0;
  border-radius: 10px;
  font-size: 24px;
  font-weight: bold;
  text-align: center;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
}

.customAmount input:focus {
  outline: none;
  border-color: #28FB6E;
}

.currency {
  position: absolute;
  right: 20px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 24px;
  font-weight: bold;
  color: #27ae60;
}

.donationType {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}

.typeOption {
  cursor: pointer;
}

.typeOption input {
  display: none;
}

.typeLabel {
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 20px;
  background: white;
  border: 2px solid #DBDFD0;
  border-radius: 10px;
  transition: all 0.3s ease;
  height: 100%;
}

.typeOption input:checked + .typeLabel {
  border-color: #28FB6E;
  background: #f8fff9;
  box-shadow: 0 5px 15px rgba(40, 251, 110, 0.1);
}

.typeIcon {
  font-size: 30px;
}

.typeText {
  display: flex;
  flex-direction: column;
}

.typeText strong {
  font-size: 18px;
  color: #2c3e50;
}

.typeText small {
  font-size: 14px;
  color: #666;
  margin-top: 5px;
}

textarea {
  width: 100%;
  padding: 15px;
  border: 2px solid #DBDFD0;
  border-radius: 10px;
  font-size: 16px;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
  resize: vertical;
}

textarea:focus {
  outline: none;
  border-color: #28FB6E;
}

.charCounter {
  text-align: right;
  font-size: 14px;
  color: #999;
  margin-top: 5px;
}

.checkboxLabel {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  margin-bottom: 15px;
  font-size: 16px;
}

.checkboxLabel input {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.checkboxLabel a {
  color: #27ae60;
  text-decoration: underline;
}

.donateButton {
  width: 100%;
  padding: 25px;
  background: linear-gradient(135deg, #28FB6E, #2ecc71);
  color: white;
  border: none;
  border-radius: 15px;
  font-size: 22px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.donateButton:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(40, 251, 110, 0.3);
  background: linear-gradient(135deg, #25d96b, #27ae60);
}

.donateButton:disabled {
  background: #ccc;
  cursor: not-allowed;
  transform: none;
}

.donateButton.loading {
  opacity: 0.8;
}

.spinner {
  width: 24px;
  height: 24px;
  border: 3px solid rgba(255, 255, 255, 0.3);
  border-top: 3px solid white;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.donationNote {
  text-align: center;
  font-size: 16px;
  color: #666;
  margin-top: 20px;
  padding: 15px;
  background: #f8fff9;
  border-radius: 10px;
}

.donorsSection {
  background: white;
  border-radius: 20px;
  padding: 40px;
  margin-bottom: 50px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 3px solid #DBDFD0;
}

.donorsSection h2 {
  text-align: center;
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 40px;
}

.donorsList {
  margin-bottom: 30px;
}

.donorCard {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 25px;
  border-bottom: 2px solid #f0f0f0;
  transition: background 0.3s ease;
}

.donorCard:last-child {
  border-bottom: none;
}

.donorCard:hover {
  background: #f8fff9;
  border-radius: 10px;
}

.donorAvatar {
  width: 70px;
  height: 70px;
  background: #e8f5e9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
  color: #27ae60;
  flex-shrink: 0;
}

.donorInfo {
  flex: 1;
}

.donorName {
  font-size: 18px;
  font-weight: bold;
  color: #2c3e50;
  margin-bottom: 5px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.donorBadge {
  font-size: 12px;
  padding: 3px 10px;
  background: #ffeaa7;
  border-radius: 12px;
  color: #d35400;
}

.donorDog {
  color: #27ae60;
  font-weight: 500;
  margin-bottom: 5px;
}

.donorAmount {
  font-size: 24px;
  font-weight: bold;
  color: #27ae60;
  margin-bottom: 5px;
}

.donorTime {
  font-size: 14px;
  color: #999;
  margin-bottom: 10px;
}

.donorMessage {
  font-style: italic;
  color: #666;
  padding: 10px;
  background: #f8f9fa;
  border-radius: 8px;
  border-left: 3px solid #28FB6E;
}

.loadMoreBtn {
  display: block;
  margin: 0 auto;
  padding: 15px 40px;
  background: white;
  border: 2px solid #28FB6E;
  border-radius: 10px;
  color: #27ae60;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
}

.loadMoreBtn:hover {
  background: #28FB6E;
  color: white;
  transform: translateY(-3px);
}

.usageSection {
  background: white;
  border-radius: 20px;
  padding: 40px;
  margin-bottom: 50px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  border: 3px solid #DBDFD0;
}

.usageSection h2 {
  text-align: center;
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 40px;
}

.usageGrid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.usageCard {
  text-align: center;
  padding: 30px;
  background: #f8fff9;
  border-radius: 15px;
  transition: transform 0.3s ease;
  border: 2px solid transparent;
}

.usageCard:hover {
  transform: translateY(-10px);
  border-color: #28FB6E;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.usageIcon {
  font-size: 50px;
  margin-bottom: 20px;
}

.usageCard h3 {
  font-size: 22px;
  color: #2c3e50;
  margin-bottom: 15px;
}

.usageCard p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 20px;
}

.usagePercent {
  font-size: 36px;
  font-weight: bold;
  color: #28FB6E;
}

.modalOverlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.modalContent {
  background: white;
  border-radius: 25px;
  padding: 40px;
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  animation: slideUp 0.3s ease;
}

@keyframes slideUp {
  from { transform: translateY(50px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.closeModal {
  position: absolute;
  top: 20px;
  right: 20px;
  background: none;
  border: none;
  font-size: 30px;
  cursor: pointer;
  color: #999;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.closeModal:hover {
  background: #f0f0f0;
  color: #333;
}

.modalIcon {
  font-size: 80px;
  text-align: center;
  margin-bottom: 20px;
  color: #28FB6E;
  font-weight: bold;
}

.modalContent h2 {
  text-align: center;
  font-size: 28px;
  color: #2c3e50;
  margin-bottom: 20px;
}

.modalContent p {
  text-align: center;
  color: #666;
  margin-bottom: 30px;
  line-height: 1.6;
}

.donationReceipt {
  background: #f8f9fa;
  border-radius: 15px;
  padding: 25px;
  margin-bottom: 30px;
  border: 2px solid #DBDFD0;
}

.receiptRow {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.receiptRow:last-child {
  border-bottom: none;
}

.receiptRow code {
  background: #e8f5e9;
  padding: 5px 10px;
  border-radius: 5px;
  font-family: monospace;
  color: #27ae60;
}

.modalActions {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
}

.modalBtn {
  flex: 1;
  padding: 18px;
  border-radius: 10px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  border: none;
}

.modalBtn.primary {
  background: #28FB6E;
  color: white;
}

.modalBtn.primary:hover {
  background: #25d96b;
  transform: translateY(-3px);
}

.modalBtn.secondary {
  background: white;
  color: #333;
  border: 2px solid #DBDFD0;
}

.modalBtn.secondary:hover {
  border-color: #28FB6E;
  background: #f8fff9;
}

.modalNote {
  font-size: 14px;
  color: #999;
  text-align: center;
}

.termsModal {
  max-width: 600px;
}

.termsContent {
  margin-bottom: 30px;
}

.termsContent p {
  text-align: left;
  margin-bottom: 20px;
}

.termsContent ul {
  padding-left: 20px;
  margin-bottom: 20px;
}

.termsContent li {
  margin-bottom: 15px;
  color: #666;
  line-height: 1.6;
}

@media (max-width: 768px) {
  .content {
    padding: 80px 10px 30px;
  }
  
  .headerSection {
    padding: 30px 20px;
  }
  
  .headerSection h1 {
    font-size: 32px;
  }
  
  .subtitle {
    font-size: 18px;
  }
  
  .totalStats {
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
  
  .statIcon {
    width: 60px;
    height: 60px;
    font-size: 30px;
  }
  
  .statValue {
    font-size: 28px;
  }
  
  .progressSection {
    padding: 30px 20px;
  }
  
  .dogsGrid {
    grid-template-columns: 1fr;
  }
  
  .donationType {
    grid-template-columns: 1fr;
  }
  
  .donationFormSection {
    padding: 30px 20px;
  }
  
  .selectedDogPreview {
    flex-direction: column;
    text-align: center;
    padding: 20px;
  }
  
  .selectedDogPreview img {
    width: 80px;
    height: 80px;
  }
  
  .amountBtn {
    min-width: 80px;
    padding: 12px 20px;
  }
  
  .customAmount input {
    font-size: 20px;
    padding: 15px;
  }
  
  .donateButton {
    padding: 20px;
    font-size: 18px;
  }
  
  .donorsSection,
  .usageSection {
    padding: 30px 20px;
  }
  
  .donorCard {
    flex-direction: column;
    text-align: center;
    padding: 20px;
  }
  
  .donorAvatar {
    width: 60px;
    height: 60px;
    font-size: 20px;
  }
  
  .usageGrid {
    grid-template-columns: 1fr;
  }
  
  .modalContent {
    padding: 30px 20px;
  }
  
  .modalActions {
    flex-direction: column;
  }
}

@media (max-width: 480px) {
  .totalStats {
    grid-template-columns: 1fr;
  }
  
  .headerSection h1 {
    font-size: 28px;
  }
  
  .amountOptions {
    flex-direction: column;
  }
  
  .amountBtn {
    width: 100%;
  }
  
  .progressInfo {
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
}
</style>