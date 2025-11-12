import { PrismaClient } from '@prisma/client';
import { randomUUID } from 'crypto';

const prisma = new PrismaClient();

async function main() {
  const tenantId = randomUUID();
  const adminId = randomUUID();
  const formateurId = randomUUID();
  const apprenantId = randomUUID();
  const passwordHash = '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8'; // sha256("password")

  await prisma.tenants.create({
    data: {
      id: tenantId,
      name: 'Demo Campus',
      region: 'fr',
      users: {
        create: [
          {
            id: adminId,
            email: 'admin@demo.fr',
            hash: passwordHash,
            first_name: 'Admin',
            last_name: 'Demo',
            role: 'admin'
          },
          {
            id: formateurId,
            email: 'formateur@demo.fr',
            hash: passwordHash,
            first_name: 'Formateur',
            last_name: 'Demo',
            role: 'formateur'
          },
          {
            id: apprenantId,
            email: 'apprenant@demo.fr',
            hash: passwordHash,
            first_name: 'Apprenant',
            last_name: 'Demo',
            role: 'apprenant'
          }
        ]
      },
      courses: {
        create: [
          {
            title: 'Storytelling Data',
            summary: 'Concevez des narrations à impact',
            status: 'published',
            modules: {
              create: [
                {
                  type: 'theorie',
                  title: 'Fondamentaux',
                  duration_min: 45,
                  order_no: 1,
                  activities: {
                    create: [
                      {
                        kind: 'lecture',
                        title: 'Pourquoi raconter avec les données ?',
                        content: { body: '...' },
                        max_score: 20
                      }
                    ]
                  }
                }
              ]
            }
          }
        ]
      }
    }
  });

  console.log('Seed data created. Tenant ID:', tenantId);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
