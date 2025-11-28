import { Router } from 'express';

const router = Router();

let users = [];

router.post('/register', (req, res) => {
  const { name, surName, login, createPassword, confirmPassword, Mail } = req.body;

  if (!name || !surName || !login || !createPassword || !confirmPassword || !Mail) {
    return res.status(400).json({ message: 'Все поля обязательны для заполнения' });
  }

  if (createPassword !== confirmPassword) {
    return res.status(400).json({ message: 'Пароли не совпадают' });
  }

  const newUser = { name, surName, login, Mail };
  users.push(newUser);

  console.log(`Новый пользователь зарегистрирован: ${name} ${surName}, Логин: ${login}`);

  res.status(201).json({ message: 'Пользователь успешно зарегистрирован' });
});

export default router;
