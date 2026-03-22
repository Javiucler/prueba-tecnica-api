## How to run the repo
To start running this repo we will need to have all dependencies and database ready.
To install the dependencies, make sure you are on the root of this project and run:
```
npm install
```
Now we need to spin up the database. There is an ``env.example`` file, you should copy its contents and create a new ``.env`` file, you can use the command 
``
cp .env.example .env
``
 and fill out the user and password, as those values will be used to create the MongoDB Docker container. Once that's done we can simply run up 
 ``
 docker compose up -d
 ``
  to create the container in detached mode.
Now that we have our database up and running we can 
``
npm run dev
``
 to run up the server with **nodemon** or just 
 ``
 npm run start
 ``
to execute the main **app.js**.

### Testing
For testing I've decided to use **Jest**, and to execute the tests we have the command 
``
npm run test
``
which will run all the test suites in the repository.
We also have swagger installed, which will be in whichever port you have specified to run the server, the default being [http://localhost:3000/api-docs](http://localhost:3000/api-docs)