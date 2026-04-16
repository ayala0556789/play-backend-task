# --- שלב 1: שלב הבנייה (Build Stage) ---
FROM node:20-alpine AS builder

# התקנת openssl וספריות נחוצות עבור Prisma ב-Alpine
RUN apk add --no-cache openssl libc6-compat

WORKDIR /usr/src/app

# ביטול הגנות SSL עבור npm ו-node
ENV NODE_TLS_REJECT_UNAUTHORIZED=0

COPY package*.json ./

# התקנה כפויה של גרסה 6.0.0
RUN npm install prisma@6.0.0 @prisma/client@6.0.0 --save-exact
RUN npm install

COPY prisma ./prisma/

# הוספת דגל שמאלץ את פריזמה להוריד את המנוע כבר בשלב ה-Build
RUN npx prisma generate --schema=./prisma/schema.prisma

COPY . .

# --- שלב 2: שלב ההרצה (Runner Stage) ---
FROM node:20-alpine AS runner

# גם כאן צריך openssl כדי שפריזמה יעבוד מול בסיס הנתונים
RUN apk add --no-cache openssl libc6-compat

WORKDIR /usr/src/app

# העתקת כל מה שצריך מה-Builder
COPY --from=builder /usr/src/app .

# הגדרת משתנה סביבה שמבטל בדיקת SSL גם ל-Prisma בזמן ריצה
ENV PRISMA_SKIP_POSTINSTALL_GENERATE=true
ENV NODE_TLS_REJECT_UNAUTHORIZED=0

# פקודת ההרצה
CMD npx prisma db push && node main.js