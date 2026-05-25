# Turbo Marketplace 🚗

Avtomobil satışı üçün tam fəaliyyətli e-commerce platforması.

## Xüsusiyyətlər

- ✅ Avtomobil elanlarının dərc edilməsi
- ✅ Fotoşəkil yükləməsi (maksimum 10 şəkil)
- ✅ Axtarış və filtrləmə
- ✅ İstifadəçi profili və elan idarəçiliyi
- ✅ Mesajlaşma sistemi
- ✅ Admin paneli
- ✅ Responsive dizayn

## Texnologiya Stakı

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Query** - Data fetching
- **Zustand** - State management

### Backend
- **Node.js + Express** - Server
- **PostgreSQL** - Database
- **Prisma ORM** - Database layer
- **JWT** - Authentication
- **Multer** - File uploads
- **Nodemailer** - Email notifications

### DevOps
- **Docker** - Containerization
- **GitHub Actions** - CI/CD
- **AWS/Vercel** - Deployment

## Layihə Strukturu

```
turbo-marketplace/
├── backend/                 # Node.js + Express
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── models/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── server.ts
│   ├── prisma/
│   │   └── schema.prisma
│   ├── .env.example
│   └── package.json
├── frontend/                # Next.js
│   ├── app/
│   │   ├── components/
│   │   ├── pages/
│   │   └── layout.tsx
│   ├── public/
│   ├── .env.example
│   └── package.json
├── docker-compose.yml
└── README.md
```

## Quraşdırma

[Quraşdırma sənədinə baxın](./SETUP.md)

## Lisenziya

MIT
