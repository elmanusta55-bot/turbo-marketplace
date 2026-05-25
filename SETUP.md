# Turbo Marketplace - Quraşdırma Sənədi

## 🚀 Başlamaq

### Sistem Tələbləri

- Node.js 18+
- npm və ya yarn
- PostgreSQL 13+
- Git

### 1. Repository-i Klonlayın

```bash
git clone https://github.com/elmanusta55-bot/turbo-marketplace.git
cd turbo-marketplace
```

### 2. Backend Quraşdırması

```bash
cd backend

# Asılılıqları quraşdırın
npm install

# .env faylı yaradın
cp .env.example .env

# PostgreSQL bağlantı sətri daxil edin
# DATABASE_URL="postgresql://user:password@localhost:5432/turbo_marketplace"

# Database migrasiyası
npm run db:migrate

# Serverə başlayın
npm run dev
```

### 3. Frontend Quraşdırması

```bash
cd ../frontend

# Asılılıqları quraşdırın
npm install

# .env faylı yaradın
cp .env.example .env

# Backend API URL-i daxil edin
# NEXT_PUBLIC_API_URL="http://localhost:3001"

# Development serverini başlayın
npm run dev
```

### 4. İlk Qeydiyyat

- Frontend: http://localhost:3000
- Backend: http://localhost:3001
- Admin Paneli: http://localhost:3000/admin

## 📚 API Sənədləməsi

[Postman Collection](./api-docs.json) - Backend API-lərinin tam siyahısı

## 🛠️ Məhdudiyyətlər

- Maksimum şəkil ölçüsü: 5MB
- Maksimum elan şəkilləri: 10
- Maksimum elan başlığı: 100 simvol
- Maksimum təsviri: 5000 simvol

## 📦 Deployment

[Deployment Sənədi](./DEPLOYMENT.md)

## 🤝 Dəstək

Suallarınız varsa, issue açın!
