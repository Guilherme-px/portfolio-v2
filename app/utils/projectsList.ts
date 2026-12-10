import schedifyLandingImg from "/imgs/schedifyLandingPage.png";
import coffeePageImg from "/imgs/coffeePage.png";
import textConvertImg from "/imgs/projectTextConvert.png";
import burgPageImg from "/imgs/burguerMenu.png";
import schedifyB2b from "/imgs/schedifyB2B.png";
import schedifyB2c from "/imgs/schedifyB2C.png";
import petClinixImg from "/imgs/petclinix.png";
import petClinixAppointmentImg from "/imgs/petclinixAppointment.png";

export type ProjectGallery = {
    key: string;
    image?: string;
    youtubeId?: string;
    demo?: string;
    apiDemo?: string;
    github?: string;
    tags: string[];
    mermaidCode?: string;
    swaggerUrl?: string;
};

export type Project = {
    key: string;
    image: string;
    tags: string[];
    color: "yellow" | "red" | "blue" | "green";
    github?: string;
    demo?: string;
    youtubeId?: string;
    gallery?: ProjectGallery[];
};

export const projects: Project[] = [
    {
        key: "schedify",
        image: schedifyLandingImg,
        tags: [
            "NODE",
            "MONGODB",
            "STRIPE",
            "TYPESCRIPT",
            "NEXT",
            "REACT",
            "NUXT",
            "SERVERLESS",
            "AWS",
        ],
        color: "yellow",
        gallery: [
            {
                key: "architecture",
                image: schedifyLandingImg,
                mermaidCode: `graph TD
                    subgraph Frontends
                        LP[Landing Page Next.js]
                        AD[Painel Admin Vue.js]
                        MK[Marketplace Nuxt.js]
                    end

                    subgraph Servicos Externos
                        ST[Stripe API\nConnect]
                        GM[Google Places API]
                    end

                    subgraph "AWS Cloud"
                        APIGateway[API Gateway]

                        subgraph "Lambda Functions - Node/Express"
                            MW[Middlewares\nHelmet, RateLimit, JWT]
                            CTRL[Controllers / Celebrate]
                            SRV[Services / Domain]
                            REPO[Repositories / Prisma]
                        end

                        S3[(AWS S3\nUploads)]
                        SES[(AWS SES\nEmails)]
                    end

                    subgraph Database
                        DB[(MongoDB\nMulti-tenant)]
                    end

                    LP -- Assinatura SaaS --> ST
                    ST -- Webhooks --> APIGateway
                    LP -- Cria Conta --> APIGateway
                    AD -- JWT Auth --> APIGateway
                    MK -- Agendamento / Checkout --> APIGateway

                    APIGateway --> MW
                    MW --> CTRL
                    CTRL --> SRV
                    SRV --> REPO
                    REPO --> DB

                    CTRL -- Upload de Imagem --> S3
                    SRV -- Recuperar Senha --> SES
                    SRV -- Geocode no Cadastro --> GM
                    SRV -- Split de Pagamento --> ST`,
                tags: [
                    "ARQUITETURA",
                    "MULTI-TENANT",
                    "JWT",
                    "WEBHOOKS",
                    "STRIPE CONNECT",
                ],
            },
            {
                key: "api",
                swaggerUrl: "/swagger.json",
                tags: [
                    "NODE",
                    "MONGODB",
                    "PRISMA",
                    "AWS LAMBDA",
                    "AWS S3",
                    "AWS SES",
                    "CLEAN ARCH",
                    "DDD",
                    "JEST",
                    "HELMET",
                    "SWAGGER",
                    "STRIPE CONNECT",
                ],
            },
            {
                key: "landing",
                image: schedifyLandingImg,
                youtubeId: "https://www.youtube.com/watch?v=XmQWo_4kMJI",
                tags: [
                    "NEXT",
                    "NODEMAILER",
                    "ZUSTAND",
                    "ZOD",
                    "REACT HOOK FORM",
                ],
            },
            {
                key: "admin",
                image: schedifyB2b,
                youtubeId: "https://www.youtube.com/watch?v=Xf1h8FSNoP4",
                tags: [
                    "VUE 3",
                    "PINIA",
                    "VITEST",
                    "CYPRESS",
                    "QUASAR",
                    "STRIPE",
                    "AXIOS",
                    "FULLCALENDAR",
                    "APEXCHARTS",
                ],
            },
            {
                key: "marketplace",
                image: schedifyB2c,
                // youtubeId: "https://www.youtube.com/watch?v=XmQWo_4kMJI",
                tags: [
                    "NUXT",
                    "PINIA",
                    "VITEST",
                    "CYPRESS",
                    "QUASAR",
                    "STRIPE",
                    "AXIOS",
                    "NUXT UI",
                    "GOOGLE OAUTH",
                    "BIOME",
                    "GOOGLE PLACES",
                ],
            },
        ],
    },
    {
        key: "petclinix",
        image: petClinixImg,
        tags: [
            "C#",
            ".NET 10",
            "POSTGRESQL",
            "CLEAN ARCH",
            "VUE",
            "STRIPE",
            "RBAC",
            "XUNIT",
            "DOCKER",
        ],
        color: "blue",
        gallery: [
            {
                key: "architecture",
                mermaidCode: `graph TD
                subgraph Frontends
                    LP[Landing Page Vue.js\nFuturo]
                    AD[Painel Admin Vue.js\nFuturo]
                end

                subgraph "PetClinix API - .NET 10"
                    APIGateway[API Controllers / Auth / RBAC]

                    subgraph "Modular Monolith - DDD"
                        subgraph "Identity Module"
                            IApp[Application\nHandlers, Validators]
                            IDom[Domain\nUsers, Clinics]
                            IInfra[Infrastructure\nEF Core, Repos]
                        end

                        subgraph "Billing Module"
                            BApp[Application\nBilling Handlers]
                            BDom[Domain\nSubscription Entities]
                            BInfra[Infrastructure\nStripe SDK, Idempotency]
                        end

                        subgraph "Pets & Catalog Modules"
                            PApp[Application\nPets & Services]
                            PDom[Domain\nTutors, Pets, Services]
                            PInfra[Infrastructure\nEF Core]
                        end

                        subgraph "Appointments Module"
                            AApp[Application\nScheduling, Slots]
                            ADom[Domain\nAppointment, Status]
                            AInfra[Infrastructure\nRowVersion Concurrency]
                        end

                        BB[Building Blocks\nCQRS, Result, Entity, UoW]
                    end

                    EmailSvc[Email Service\nResend Integration]
                end

                subgraph Data & Services
                    DB[(PostgreSQL)]
                    ST[Stripe API\nCheckout & Webhooks]
                    RE[Resend API\nEmails]
                end

                LP -- Onboarding & Checkout --> APIGateway
                AD -- JWT Auth & RBAC --> APIGateway
                ST -- Webhooks --> APIGateway

                APIGateway --> IApp
                APIGateway --> BApp
                APIGateway --> PApp
                APIGateway --> AApp

                IApp --> IDom
                IInfra --> DB
                BInfra --> ST
                PInfra --> DB
                AInfra --> DB

                IApp -- Welcome / Reset --> EmailSvc
                EmailSvc --> RE`,
                tags: [
                    "MODULAR MONOLITH",
                    "CLEAN ARCH",
                    "DDD",
                    "CQRS",
                    "SOLID",
                    "JWT",
                    "RBAC",
                    "TESTCONTAINERS",
                ],
            },
            {
                key: "api",
                swaggerUrl: "/petClinixSwagger.json",
                tags: [
                    ".NET 10",
                    "C#",
                    "POSTGRESQL",
                    "EF CORE",
                    "FLUENTVALIDATION",
                    "JWT",
                    "RESEND",
                    "XUNIT",
                    "STRIPE",
                ],
                github: "https://github.com/Guilherme-px/petClinix-API",
                apiDemo:
                    "https://petclinix.onrender.com/swagger/v1/swagger.json",
            },
            {
                key: "admin",
                image: petClinixAppointmentImg,
                github: "https://github.com/Guilherme-px/petClinix-Admin",
                demo: "https://pet-clinix-admin.vercel.app/",
                tags: [
                    "VUE 3",
                    "TYPESCRIPT",
                    "QUASAR",
                    "PINIA",
                    "VUE ROUTER",
                    "AXIOS",
                    "JWT",
                    "VITEST",
                    "CLEAN ARCH",
                    "Cypress",
                    "FULLCALENDAR",
                ],
            },
        ],
    },
    {
        key: "textConvert",
        image: textConvertImg,
        tags: ["VUE", "VITEST", "TAILWINDCSS", "CYPRESS", "CI/CD"],
        color: "green",
        github: "https://github.com/Guilherme-px/vue-text-convert",
        demo: "https://vue-text-convert.vercel.app/",
    },
    {
        key: "coffeeAube",
        image: coffeePageImg,
        tags: ["NUXT", "TYPESCRIPT", "NUXT-UI", "VITEST", "NUXTJS-SEO"],
        color: "yellow",
        github: "https://github.com/Guilherme-px/coffee-page-v2",
        demo: "https://aube-coffee.vercel.app/",
    },
    // {
    //     key: "burgerPage",
    //     image: burgPageImg,
    //     tags: ["VUE", "CSS"],
    //     color: "red",
    //     github: "https://github.com/Guilherme-px/burguer-page",
    //     demo: "https://guilherme-px.github.io/burg/",
    // },
];
