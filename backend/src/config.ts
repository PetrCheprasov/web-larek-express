if (!process.env.DB_ADDRESS) {
  throw new Error('Переменная окружения DB_ADDRESS не задана');
}

export const PORT = Number(process.env.PORT) || 3000;
export const { DB_ADDRESS } = process.env;
