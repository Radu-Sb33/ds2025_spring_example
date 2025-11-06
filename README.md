# Energy Management System (DS Assignment 1)

Acest proiect reprezintă o implementare a unui sistem de management al energiei (Energy Management System) sub formă de microservicii, conform cerințelor temei 1 de la materia "Distributed Systems". Sistemul permite utilizatorilor autentificați să monitorizeze și să gestioneze dispozitive inteligente de contorizare a energiei.

## Arhitectura Sistemului

Soluția este construită ca un set de microservicii containerizate, cuplate slab, orchestrate printr-un API Gateway (Traefik) care acționează și ca Reverse Proxy.

Componentele principale sunt:

1.  **Frontend Application (Web Client)**: O interfață web bazată pe React (Next.js) care gestionează interacțiunile utilizatorilor și restricționează accesul pe bază de roluri.
2.  **API Gateway (Traefik)**: Punctul de intrare în sistem. Acesta rutează cererile către microserviciul corespunzător și aplică politici de securitate. Gateway-ul validează token-ul JWT și, în caz de succes, atașează headerele `UserId` și `Role` cererii, pe care microserviciile le folosesc pentru autorizare.
3.  **Microservices Layer**:
    * **Authorization Service (`auth-microservice`)**: Gestionează înregistrarea și autentificarea utilizatorilor. La înregistrare, apelează intern `user-microservice` pentru a crea entitatea de utilizator, apoi stochează credențialele. La autentificare, generează un token JWT.
    * **User Management Microservice (`user-microservice`)**: Oferă operații CRUD pentru gestionarea conturilor de utilizator.
    * **Device Management Microservice (`device-microservice`)**: Oferă operații CRUD pentru dispozitive și gestionează maparea acestora către utilizatori.

Fiecare microserviciu utilizează propria sa bază de date PostgreSQL, asigurând o decuplare completă a datelor.

## Tehnologii Folosite

* **Backend**: Java 25, Spring Boot (inclusiv Spring Web, Spring Data JPA, Spring Security).
* **Frontend**: React (Next.js), TypeScript.
* **Bază de date**: PostgreSQL.
* **Securitate**: JSON Web Tokens (JWT) pentru autentificare și autorizare bazată pe roluri.
* **Orchestrare & Deployment**: Docker (obligatoriu), Traefik (recomandat pentru API Gateway).
* **Documentație API**: SpringDoc (Swagger).

---

## Roluri Utilizatori

Platforma suportă două roluri distincte:

### 1. Administrator
Utilizatorii cu rolul `ADMIN` au acces la panoul de administrare și pot:
* Executa operații **CRUD** asupra conturilor de utilizator (creare, vizualizare, actualizare, ștergere).
* Executa operații **CRUD** asupra dispozitivelor (creare, vizualizare, actualizare, ștergere).
* Asocia și disocia dispozitive către și de la utilizatori (clienți).

### 2. Client
Utilizatorii cu rolul `CLIENT` (rolul implicit la înregistrare):
* Se pot autentifica în sistem.
* Pot vizualiza o listă a tuturor dispozitivelor care au fost asignate contului lor.

---

## Structura Proiectului

.
├── app/                  # Frontend-ul Next.js (React)
│   ├── api/
│   │   ├── admin/        # Pagina panoului de administrare
│   │   ├── dashboard/    # Pagina panoului pentru client
│   │   ├── login/
│   │   └── register/
│   ├── utils/
│   │   ├── API_ROUTES.js # Centralizarea endpoint-urilor API
│   │   └── fetchFunction.js # Helper pentru request-uri autentificate
│   └── page.tsx          # Pagina de pornire (Landing Page)
│
├── components/           # Componente React reutilizabile
│   ├── admin/            # Componente pentru panoul de admin (management useri/device-uri)
│   ├── auth/             # Formularele de Login si Register
│   ├── dashboard/        # Layout-ul principal al aplicatiei (cu navigare)
│   ├── devices/          # Componenta pentru listarea dispozitivelor clientului
│   └── ui/               # Componente de baza (Button, Card, Input, etc.)
│
├── auth-microservice/    # Microserviciul de Autentificare (Java Spring)
│   ├── demo/
│   │   ├── src/main/java/com/example/demo/
│   │   │   ├── controller/ (AuthController)
│   │   │   ├── service/    (AuthService)
│   │   │   ├── config/     (JWTUtil, SecurityConfig)
│   │   │   └── repository/
│   │   ├── Dockerfile
│   │   └── pom.xml
│
├── device-microservice/  # Microserviciul de Gestionare a Dispozitivelor (Java Spring)
│   ├── demo/
│   │   ├── src/main/java/com/example/demo/
│   │   │   ├── controller/ (DeviceController)
│   │   │   ├── service/    (DeviceService)
│   │   │   ├── entity/     (Device)
│   │   │   └── repository/ (DeviceRepository)
│   │   ├── Dockerfile
│   │   └── pom.xml
│
└── user-microservice/    # Microserviciul de Gestionare a Utilizatorilor (Java Spring)
    ├── demo/
    │   ├── src/main/java/com/example/user/
    │   │   ├── controllers/ (UserController)
    │   │   ├── services/    (UserService)
    │   │   ├── entities/    (User)
    │   │   └── repositories/ (UserRepository)
    │   ├── Dockerfile
    │   └── pom.xml

---

## Build și Execuție

Acest proiect este conceput pentru a fi rulat folosind Docker.

### Cerințe preliminare

* **Java 25** (sau JDK compatibil)
* **Maven**
* **Node.js** și **npm** 
* **Docker** și **Docker Compose**

### 1. Build local (Opțional, pentru testare)

Puteți construi fiecare componentă individual:
- rulam fiecare microserviciu in parte din IntelliJ sau din bash, si testam endpointurile in Postman

**Backend (Microservicii):**

### 2. Executie cu Docker (Recomandat)

Metoda preferata de executie este prin Docker, folosind fisierele Dockerfile furnizate pentru fiecare microserviciu.

Construiti imaginile Docker: (Presupunand ca aveti un docker-compose.yml care defineste serviciile si build-urile)
**Creare de imagini:
docker exec -t numele_imaginii . (. pentru a include toate fisierele din root-ul respectiv)

# Porniti sistemul:
docker compose up --build

Frontend (React): Navigati in directorul radacina al aplicatiei (presupunand ca este la radacina proiectului) si rulati:

# Instaleaza dependentele
npm install

# Ruleaza serverul de dezvoltare
npm run dev

## Porturi si Acces
Odata ce sistemul este pornit, serviciile vor fi accesibile astfel (presupunand o configurare standard docker-compose si Traefik):

* Frontend Application: http://localhost:3000

* API Gateway (Traefik): http://localhost:80 (sau http://localhost:8080 pentru dashboard-ul Traefik)

* API-ul public va fi la http://localhost/api

* Microservicii (expuse intern, accesibile prin Gateway):

auth-microservice: Port 8083

user-microservice: Port 8081

device-microservice: Port 8082

* Documentatie API (Swagger)
Documentatia Swagger/OpenAPI este generata automat pentru fiecare microserviciu si poate fi accesata direct (daca porturile sunt expuse local) sau prin gateway:

Auth Service: http://localhost:8083/auth/v3/api-docs sau http://localhost:8083/swagger-ui.html

User Service: http://localhost:8081/users/v3/api-docs sau http://localhost:8081/swagger-ui.html

Device Service: http://localhost:8082/devices/v3/api-docs sau http://localhost:8082/swagger-ui.html