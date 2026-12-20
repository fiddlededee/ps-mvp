/**
 * Генератор JWT токена для AddMultiplayer (MVP)
 *
 * GWT-токен вшит в проект намертво (статическая авторизация)
 * Документы доступны по path-параметру /docs/:docName
 * Имя пользователя передаётся отдельно (не в JWT)
 *
 * === Перегенерация (когда токен протухнет) ===
 * 1. При необходимости обновить DOC_SERVER_SECRET и EXPIRES_IN_DAYS ниже
 * 2. deno run --allow-read --allow-write jwt.deno.ts
 * 3. npm run build
 * 4. Задеплоить
 */

import { SignJWT } from "https://esm.sh/jose@5.2.2";
import { existsSync } from "https://deno.land/std@0.220.0/fs/exists.ts";

// ============================================
// ЗАПОЛНИ ЭТУ ПЕРЕМЕННУЮ ПЕРЕД ЗАПУСКОМ
// ============================================

// Document Server Secret из дашборда addmultiplayer.eu
const DOC_SERVER_SECRET = "gF27ma9xA8stJ6ZEHsBiCm6eSUQbCEt4rtWKXCDxXH0";

// Срок действия токена в днях
const EXPIRES_IN_DAYS = 30;

// Имя документа: "*" для доступа ко всем документам (documentName динамический из URL /docs/:docName)
const DOCUMENT_NAME = "*";

// ============================================

async function generateJWT(): Promise<string> {
  if (DOC_SERVER_SECRET === "YOUR_SECRET_HERE") {
    console.error("❌ Ошибка: Заполни переменную DOC_SERVER_SECRET в скрипте!");
    Deno.exit(1);
  }

  const secret = new TextEncoder().encode(DOC_SERVER_SECRET);
  const exp = Math.floor(Date.now() / 1000) + EXPIRES_IN_DAYS * 24 * 60 * 60;

  const jwt = await new SignJWT({ documentName: DOCUMENT_NAME })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(exp)
    .sign(secret);

  return jwt;
}

async function updateEnvFile(jwt: string): Promise<void> {
  const envPath = ".env";
  const envVarName = "VITE_JWT_TOKEN";
  const envLine = `${envVarName}=${jwt}`;

  let content = "";

  if (existsSync(envPath)) {
    content = await Deno.readTextFile(envPath);

    const lines = content.split("\n");
    const existingIndex = lines.findIndex((line) =>
      line.startsWith(`${envVarName}=`),
    );

    if (existingIndex !== -1) {
      lines[existingIndex] = envLine;
      content = lines.join("\n");
    } else {
      content = content.trimEnd() + "\n" + envLine + "\n";
    }
  } else {
    content = envLine + "\n";
  }

  await Deno.writeTextFile(envPath, content);
}

async function main() {
  console.log("🔐 Генерация JWT токена для AddMultiplayer...\n");

  const jwt = await generateJWT();
  const expDate = new Date(Date.now() + EXPIRES_IN_DAYS * 24 * 60 * 60 * 1000);

  await updateEnvFile(jwt);

  console.log(`✅ JWT сгенерирован и записан в .env`);
  console.log(
    `📅 Срок действия: ${EXPIRES_IN_DAYS} дней (до ${expDate.toLocaleDateString("ru-RU")})`,
  );
  console.log(`📄 Документ: ${DOCUMENT_NAME}`);
  console.log(`📝 Переменная: VITE_JWT_TOKEN`);
}

main().catch((err) => {
  console.error("❌ Ошибка при генерации JWT:", err);
  Deno.exit(1);
});
