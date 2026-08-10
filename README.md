<<<<<<< HEAD
# Spotify API

This is an API for querying a database with songs and artists from Spotify. This dataset covers the songs and artists from 2019, 2020 and 2021.

## Run Locally

Clone the project

```bash
  git clone https://github.com/WebEng-RUG/2022-Group-44.git
```

Go to the project directory

```bash
  cd 2022-Group-44
```

Change the environmental variables if needed

Run using docker

```bash
  docker-compose up --build -d
```

# Report

## Efforts documentation + milestone outcome

The initial milestone for this project was to establish the specifications for the API. This was achieved by evaluating the requirements and determining:

- The necessary endpoint types and corresponding request methods (GET, PUT, POST, DELETE)
- The required parameters for each endpoint and their parameter types (body, query or header)
- The response object's structure, potential errors, and their corresponding HTTP status codes.

The next milestone was to implement the specifications established in the first milestone. Because I already have experience in developing full-stack applications using MEVN-stack. The choice for an Express.js and MongoDB backend was easily made. I started of by examining the folder structure of the example project provided on Github and attempted to replicate a similar structure for my own project. Subsequently, I created the schema for the database and API. However, I underestimated the complexity of modeling relational data for a non-relational database. In hindsight, going for a relational database may have been a more suitable choice.

Completing the rest of the backend proved to be pretty straightforward as most of the complex logic had already been handled by the hooks implemented while creating the database portion of the project.

The final milestone was to develop a frontend for the backend created in the previous milestone which implemented all features and making it deployable using Docker. This part was the most fun as everything came together. Initially I wanted to go for a docker container running a MongDB instance, but I ran in some persistence issues so dropped this idea all together and went for MongoDB Atlas instead.

I believe I have successfully implemented all of the requirements.

## Work distribution

Despite being a group project, I ended up being the sole developer due to lack of participation from my team members. I regret not realizing this sooner and having to complete the project on my own. Better luck next time.


## Deployed project

API: http://95.179.148.117:3000 \
Client: http://95.179.148.117/ \
API Specifications: http://95.179.148.117:81
=======
# WebEngineering-2022
>>>>>>> f8ee51805bac600cf3bf7fd05366ebc5bdbbb827
