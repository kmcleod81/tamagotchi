# Digital Dude

A retro remake of the original Tamagotchi. Create an account, hatch some pets and keep them alive as long as you can.

**Play it:** https://tamagotchi-jade.vercel.app

<p align="center">
  <img width="70%" alt="Playing Digital Dude on a computer" src="./public/assets/readme-images/desktop.gif">
  <img width="20%" alt="Playing Digital Dude on a phone" src="./public/assets/readme-images/mobile.gif">
</p>

Digital Dude was built in 2020 as a [team project by four developers](#the-team). In December 2026, Karla McLeod updated and secured it [on her own](#karlas-solo-updates) in this fork, keeping the original design and gameplay.

## Contents

- [How to play](#how-to-play)
- [The team](#the-team)
- [Karla's solo updates](#karlas-solo-updates)
- [Built with](#built-with)
- [Run it locally](#run-it-locally)
- [Credits](#credits)

## How to play

### 1. Create your pet

<p align="center">
  <img width="70%" alt="The form for creating a pet" src="./public/assets/readme-images/desktop-create.png">
</p>

Give your pet a name, then choose:

- **A species:** turtle, fish, bird or mammal
- **A difficulty:**

| Level | Meters start |
|---|---|
| Easy | Near empty |
| Medium | Half full |
| Hard | Almost full |

Lower meters are better: a full hunger meter means a very hungry pet.

### 2. Take care of it

<p align="center">
  <img width="70%" alt="A pet on the play screen" src="./public/assets/readme-images/desktop-play.png">
</p>

Watch how your pet is behaving before you press a button. Even a helpful action can do harm if your pet needs something else more.

| Button | What it does |
|---|---|
| Feed | Keeps your pet from getting hungry or tired |
| Clean | Keeps your pet from getting dirty or sick |
| Play | Keeps your pet from getting bored |
| Sleep | Gives your pet some rest |
| Medicine | Helps a sick pet |
| Love | Cheers your pet up |

Sleep, Medicine and Love are power-ups. They appear now and then, and work twice as hard.

### 3. Check on it

<p align="center">
  <img width="19%" alt="The status menu" src="./public/assets/readme-images/menu.png">
  <img width="19%" alt="A pet that needs cleaning" src="./public/assets/readme-images/bathroom.png">
  <img width="19%" alt="A pet being fed" src="./public/assets/readme-images/feed.png">
  <img width="19%" alt="A pet being cleaned" src="./public/assets/readme-images/clean.png">
  <img width="19%" alt="A bored pet" src="./public/assets/readme-images/bored.png">
</p>

Open the info menu to see your pet's hunger, bathroom, boredom and health, and how long it has been unhealthy. You can also play music and change the volume.

### 4. Lay it to rest

<p align="center">
  <img width="70%" alt="The pet list, with a Bury button beside a pet that has died" src="./public/assets/readme-images/desktop-bury.png">
</p>

If your pet falls ill and dies, you can bury it from the pet list.

## The team

The four of us designed and built the original game together: [megan-pg/tamagotchi](https://github.com/megan-pg/tamagotchi).

| [<img src="./public/assets/readme-images/cooldude1.png" width="90" alt="">](https://github.com/megan-pg) | [<img src="./public/assets/readme-images/cooldude2.png" width="90" alt="">](https://github.com/Spazcool) | [<img src="./public/assets/readme-images/cooldude3.png" width="90" alt="">](https://github.com/sehouse) | [<img src="./public/assets/readme-images/cooldude4.png" width="90" alt="">](https://github.com/kmcleod81) |
|:---:|:---:|:---:|:---:|
| [Megan Pardy-Gokcu](https://github.com/megan-pg) | [Doug Wright](https://github.com/Spazcool) | [Scott House](https://github.com/sehouse) | [Karla McLeod](https://github.com/kmcleod81) |

## Karla's solo updates

Everything below was done after the team project, in this fork. The design and gameplay are unchanged.

- **Security:** required a login for every pet request, limited users to their own pets, removed the public user list, and kept password hashes out of login tokens
- **Packages:** upgraded Express, Sequelize and the other server packages, and removed unused ones
- **Hosting:** moved the game from Heroku to Vercel, with its data in TiDB Cloud

## Built with

- **Frontend:** HTML, CSS, JavaScript, jQuery, Materialize
- **Backend:** Node.js, Express, Sequelize, JSON Web Tokens, bcrypt
- **Database:** MySQL (TiDB Cloud in production)
- **Art:** Pixilart, and Texture Packer for the sprite sheets
- **Hosting:** Vercel

## Run it locally

You need Node.js 20.19 or newer (below 25) and a MySQL server. [MySQL Workbench](https://www.mysql.com/products/workbench/) isn't required, but it helps to see what's in the database.

1. Download the project and install its packages:
   ```
   git clone https://github.com/kmcleod81/tamagotchi.git
   cd tamagotchi
   npm install
   ```
2. Create an empty MySQL database:
   ```sql
   CREATE DATABASE tamagotchi_db;
   ```
3. Copy `.env.example` to `.env` and fill in the values. To make a value for `ACCESS_TOKEN_SECRET`, run `openssl rand -hex 32`.
4. Start the game with `npm start`, then open http://localhost:8080

The game creates its own tables the first time it runs.

## Credits

- Music: "Chubby Cat" from PlayOnLoop.com, licensed under Creative Commons by Attribution 4.0
- Additional sound effects from [Zapsplat](https://www.zapsplat.com)
- Bouncy animation by @champa720 on CodePen
