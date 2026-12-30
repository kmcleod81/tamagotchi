# Digital Dude

[![GitHub repo size](https://img.shields.io/github/repo-size/kmcleod81/tamagotchi)](https://shields.io/)

## Table of Contents:
* [Description](#Description)
* [Getting Started Remotely](#Getting-Started-Remotely)
* [Getting Started Locally](#Getting-Started-Locally)
* [Technologies Used](#Technologies-Used)
* [Usage](#Usage)
* [Contributors](#Contributors)
* [Special Thanks](#Special-Thanks)
* [Deployed](#Deployed)

## Description
A retro full-stack clone of the original Tamagotchi game from the 80's. Create an account, add some pets & keep them alive as long as you can.

<p align="center">
   <img width="70%" height="300vh" src="./public/assets/readme-images/desktop.gif">
   <img width="20%" height="300vh" src="./public/assets/readme-images/mobile.gif">
</p>

## Getting Started Remotely
* [hosted site](http://www.digital-dude.com)
* [repo](https://github.com/megan-pg/tamagotchi)

## Getting Started Locally

1. Clone from the [Repo](https://github.com/kmcleod81/tamagotchi.git): 
  ```
  git clone https://github.com/kmcleod81/tamagotchi.git
  ```
2. Install dependencies:
  ```
  npm install
  ```
3. Create an empty MySQL database:
  ```
  CREATE DATABASE tamagotchi_db;
  ```
  * Need MySQL? See the [MySQL Install (Mac)](https://dev.mysql.com/doc/refman/8.4/en/macos-installation.html) guide. [MySQL Workbench](https://www.mysql.com/products/workbench/) isn't required, but it helps to see what's going on in the DB.

4. Copy `.env.example` to `.env` and fill in the values:
  ```
  cp .env.example .env
  ```
  * To make a value for `ACCESS_TOKEN_SECRET`, run `openssl rand -hex 32`
  * The app creates its own tables the first time it runs

5. Run application (needs Node.js 20.19 or newer, below 25):
  ```
  npm start
  ```

6. Open [localhost](http://localhost:8080/)
7. [Play](##Usage)

## Technologies Used
Project is created with:
* HTML5
* CSS3
* Materialize
* Pixelart.com
* Texture Packer (to create sprite sheets)
* Javascript
* MySql
* Vercel
* Node.js
    * bcryptjs
    * dotenv
    * express
    * jsonwebtoken
    * mysql2
    * sequelize

## Usage

### Create Your Pet
<p align="center">
   <img width="70%" height="300vh" src="./public/assets/readme-images/desktop-create.png"/>
</p>

* Give it a name
* Choose the species:
    * Turtle
    * Fish
    * Bird
    * Mammal
* Choose level of difficulty:
    * Easy - Starts off with meters near empty
    * Medium - Starts off with meters half full
    * Hard - Starts off with meters almost full

### Take Care of Your Pets
<p align="center">
   <img width="70%" height="300vh" src="./public/assets/readme-images/desktop-play.png"/>
</p>

Be sure to take note of how your pet is behaving before giving interacting with it. Even usually helpful interactions can be harmful or neglectful if other attributes are more in need of your attention.

* Feed - Keep your pet well fed, otherwise they'll get hungry  or tired.
* Clean - Keep your pet's surroundings clean, otherwise they'll get dirty or sick.
* Play - Keep your pet entertained, otherwise they'll get bored.
* Sleep - Give your pet some rest.
* Medicine - Give your pet some medicine.
* Love - Give your pet some love.

### Check on Your Pets' Status
<p align="center">
   <img width="19%" height="300vh" src="./public/assets/readme-images/menu.png"/>
   <img width="19%" height="300vh" src="./public/assets/readme-images/bathroom.png"/>
   <img width="19%" height="300vh" src="./public/assets/readme-images/feed.png"/>
   <img width="19%" height="300vh" src="./public/assets/readme-images/clean.png"/>
   <img width="19%" height="300vh" src="./public/assets/readme-images/bored.png"/>
</p>

* Open the menu to check on status of your pet:
    * Hunger / Fatigue
    * Bathroom / Cleanliness
    * Boredom / Love
    * Overall Health
    * Length of Unhealthiness

### Play Some Music
* Play/Pause
* Volume Up
* Volume Down

### Lay to Rest
<p align="center">
   <img width="70%" height="300vh" src="./public/assets/readme-images/desktop-bury.png"/>
</p>

* Bury - If your pet has grown ill and passed away, you may bury them from the pets list.

## Contributors
<p align="center">
  <a href="https://github.com/megan-pg">
  <img src="./public/assets/readme-images/cooldude1.png" title="Megan Pardy-Gokcu" width="10%"/>
  </a> 

  <a href="https://github.com/Spazcool">
  <img src="./public/assets/readme-images/cooldude2.png" title="Douglas Wright" width="10%"/>
  </a> 

  <a href="https://github.com/sehouse">
  <img src="./public/assets/readme-images/cooldude3.png" title="Scott House" width="10%"/>
  </a>

  <a href="https://github.com/kmcleod81">
  <img src="./public/assets/readme-images/cooldude4.png" title="Karla McLeod" width="10%"/>
  </a>
</p>

## Special Thanks
* Game Music: "Chubby Cat", from PlayOnLoop.com Licensed under Creative Commons by Attriution 4.0
* Additional sound effects from [Zap Splat](https://www.zapsplat.com)
* Cool bouncy animation found on codepen @champa720

## Deployed
* [Digital Dude](http://www.digital-dude.com)

